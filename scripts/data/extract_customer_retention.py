"""Deterministic, reconciled data extractor for Beyond the First Purchase (BI Project).

Reads ONLY the real project input CSVs:
  - Raw_InvoiceLines.csv (170,078 staged rows)
  - Product_Category.csv (4,537 StockCode -> Category mappings)

Applies the exact SSIS cleaning contract (02_Transform_Load_And_Finalize.dtsx) and
SQL Server stored procedure logic (05_procedure_and_view.sql), asserts every audited
reconciliation invariant with zero tolerance on counts and <= £0.01 on currency, and
writes an ExtractedBundle-compliant JSON to src/content/extracted/customer-retention.json
that `npm run verify:claims` verifies automatically.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
from datetime import date, datetime, timezone
from pathlib import Path
from typing import Any

import pandas as pd

WORKSPACE_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_SOURCE_DIR = Path(
    os.environ.get(
        "CUSTOMER_RETENTION_SOURCE_DIR",
        str(WORKSPACE_ROOT / "data-sources" / "customer-retention"),
    )
)
DEFAULT_OUTPUT = WORKSPACE_ROOT / "src" / "content" / "extracted" / "customer-retention.json"

# Verbatim from ssis/02_Transform_Load_And_Finalize.dtsx (CS Check Business Rules)
NON_MERCH_CODES = frozenset(
    {
        "ADJUST",
        "ADJUST2",
        "AMAZONFEE",
        "B",
        "BANK CHARGES",
        "C2",
        "C3",
        "CRUK",
        "D",
        "DOT",
        "M",
        "PADS",
        "POST",
        "S",
        "TEST001",
    }
)

DATASET_END_DATE = date(2011, 12, 9)
LAST_OBSERVED_MONTH = (2011, 12)


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def month_diff(start_ym: tuple[int, int], end_ym: tuple[int, int]) -> int:
    return (end_ym[0] - start_ym[0]) * 12 + (end_ym[1] - start_ym[1])


def make_check(metric_id: str, expected: float, actual: float, tolerance: float) -> dict[str, Any]:
    passed = abs(actual - expected) <= tolerance
    if not passed:
        raise AssertionError(
            f"Reconciliation failed for {metric_id}: actual={actual}, expected={expected}, tol={tolerance}"
        )
    return {
        "metricId": metric_id,
        "expected": expected,
        "actual": round(actual, 4),
        "tolerance": tolerance,
        "pass": True,
    }


def extract(source_dir: Path, output_path: Path) -> dict[str, Any]:
    raw_csv = source_dir / "Raw_InvoiceLines.csv"
    cat_csv = source_dir / "Product_Category.csv"
    if not raw_csv.exists() or not cat_csv.exists():
        raise FileNotFoundError(f"Expected Raw_InvoiceLines.csv and Product_Category.csv in {source_dir}")

    raw = pd.read_csv(raw_csv, dtype=str, keep_default_na=False)
    cats = pd.read_csv(cat_csv, dtype=str, keep_default_na=False)

    cat_map: dict[str, str] = {}
    for _, row in cats.iterrows():
        code = row["StockCode"].strip().upper()
        cat_map[code] = row["Derived_Category"].strip()

    total_staged = len(raw)

    # Normalize strings exactly as SSIS DER Normalize and Audit Metadata does
    inv = raw["Invoice"].str.strip()
    norm_code = raw["StockCode"].str.strip().str.upper()

    # Step 1: CS Check CXL
    is_cxl = inv.str.upper().str.startswith("C")

    # Step 2: Type conversions (DCV Convert Types)
    qty_num = pd.to_numeric(raw["Quantity"].str.strip(), errors="coerce")
    price_num = pd.to_numeric(raw["Price"].str.strip(), errors="coerce")
    dt_parsed = pd.to_datetime(raw["InvoiceDate"].str.strip(), errors="coerce")
    is_convert_err = (~is_cxl) & (qty_num.isna() | price_num.isna() | dt_parsed.isna())

    # Step 3: CS Check Business Rules (Order 0: QTY_NONPOS, Order 1: PRICE_NONPOS, Order 2: NON_MERCH)
    rem = (~is_cxl) & (~is_convert_err)
    is_qty_nonpos = rem & (qty_num <= 0)
    rem = rem & (~is_qty_nonpos)
    is_price_nonpos = rem & (price_num <= 0)
    rem = rem & (~is_price_nonpos)
    is_non_merch = rem & norm_code.isin(NON_MERCH_CODES)
    rem = rem & (~is_non_merch)

    # Step 4: Category lookup
    mapped_cat = norm_code.map(cat_map)
    is_no_cat = rem & mapped_cat.isna()
    is_valid = rem & (~is_no_cat)

    cxl_n = int(is_cxl.sum())
    non_merch_n = int(is_non_merch.sum())
    qty_n = int(is_qty_nonpos.sum())
    price_n = int(is_price_nonpos.sum())
    conv_n = int(is_convert_err.sum())
    nocat_n = int(is_no_cat.sum())
    valid_n = int(is_valid.sum())
    rejected_n = cxl_n + non_merch_n + qty_n + price_n + conv_n + nocat_n

    # Build FactSales dataframe
    facts = pd.DataFrame(
        {
            "Invoice": inv[is_valid].values,
            "StockCode": norm_code[is_valid].values,
            "Quantity": qty_num[is_valid].astype(int).values,
            "UnitPrice": price_num[is_valid].astype(float).values,
            "InvoiceDate": dt_parsed[is_valid].values,
            "Category": mapped_cat[is_valid].values,
            "RawCustomerId": raw.loc[is_valid, "Customer ID"].str.strip().values,
        }
    )
    facts["LineTotal"] = (facts["Quantity"] * facts["UnitPrice"]).round(4)
    facts["CustomerId"] = facts["RawCustomerId"].apply(
        lambda s: str(int(float(s))) if s != "" else "-1"
    )
    facts["IsIdentified"] = facts["CustomerId"] != "-1"
    facts["PurchaseDate"] = pd.to_datetime(facts["InvoiceDate"]).dt.date
    facts["Year"] = pd.to_datetime(facts["InvoiceDate"]).dt.year
    facts["YearMonth"] = pd.to_datetime(facts["InvoiceDate"]).dt.strftime("%Y-%m")

    identified_n = int(facts["IsIdentified"].sum())
    unknown_n = int((~facts["IsIdentified"]).sum())
    total_sales = float(facts["LineTotal"].sum())
    identified_sales = float(facts.loc[facts["IsIdentified"], "LineTotal"].sum())
    unknown_sales = float(facts.loc[~facts["IsIdentified"], "LineTotal"].sum())

    # Customer-level retention matching sql/05_procedure_and_view.sql
    id_facts = facts[facts["IsIdentified"]].copy()
    cust_days = (
        id_facts.groupby(["CustomerId", "PurchaseDate"], as_index=False)
        .agg(DaySales=("LineTotal", "sum"))
        .sort_values(["CustomerId", "PurchaseDate"])
    )

    cust_records: list[dict[str, Any]] = []
    for cid, cgrp in cust_days.groupby("CustomerId", sort=False):
        dates = list(cgrp["PurchaseDate"])
        first_dt: date = dates[0]
        purchase_days = len(dates)
        days_observed = (DATASET_END_DATE - first_dt).days
        is_eligible_90 = days_observed >= 90
        is_repeat_life = purchase_days >= 2
        days_to_second = (dates[1] - first_dt).days if purchase_days >= 2 else None
        is_repeat_90 = bool(is_eligible_90 and days_to_second is not None and days_to_second <= 90)
        cohort_key = first_dt.year * 100 + first_dt.month
        cohort_ym = f"{first_dt.year:04d}-{first_dt.month:02d}"
        cust_records.append(
            {
                "CustomerId": cid,
                "FirstPurchaseDate": first_dt,
                "CohortKey": cohort_key,
                "CohortMonth": cohort_ym,
                "IsEligible90": is_eligible_90,
                "IsRepeatLifetime": is_repeat_life,
                "IsRepeat90": is_repeat_90,
                "TotalSales": float(cgrp["DaySales"].sum()),
                "FirstBasketSales": float(cgrp["DaySales"].iloc[0]),
            }
        )

    cust_df = pd.DataFrame(cust_records)
    eligible_total = len(cust_df)
    repeat_life_n = int(cust_df["IsRepeatLifetime"].sum())
    eligible_90_n = int(cust_df["IsEligible90"].sum())
    repeat_90_n = int(cust_df["IsRepeat90"].sum())

    # First-purchase category (top sales category on first purchase date, alphabetical tie-break)
    first_dt_map = dict(zip(cust_df["CustomerId"], cust_df["FirstPurchaseDate"]))
    id_facts["FirstPurchaseDate"] = id_facts["CustomerId"].map(first_dt_map)
    first_basket = id_facts[id_facts["PurchaseDate"] == id_facts["FirstPurchaseDate"]]
    cat_sales = (
        first_basket.groupby(["CustomerId", "Category"], as_index=False)["LineTotal"]
        .sum()
        .sort_values(["CustomerId", "LineTotal", "Category"], ascending=[True, False, True])
    )
    first_cat = cat_sales.drop_duplicates(subset=["CustomerId"], keep="first")[
        ["CustomerId", "Category"]
    ].rename(columns={"Category": "FirstCategory"})
    cust_df = cust_df.merge(first_cat, on="CustomerId", how="left")
    ml_primary_df = cust_df[cust_df["IsEligible90"] & (cust_df["CohortKey"] != 200912)]
    ml_primary_n = len(ml_primary_df)
    ml_primary_repeat_n = int(ml_primary_df["IsRepeat90"].sum())
    multi_cat_n = int((first_basket.groupby("CustomerId")["Category"].nunique() >= 2).sum())

    # Strict reconciliation array (verified automatically by npm run verify:claims)
    reconciliation = [
        make_check("cr.stagedRows", 170078, total_staged, 0),
        make_check("cr.factRows", 165479, valid_n, 0),
        make_check("cr.rejectedRows", 4599, rejected_n, 0),
        make_check("cr.reconciledTotal", 170078, valid_n + rejected_n, 0),
        make_check("cr.identifiedFacts", 128442, identified_n, 0),
        make_check("cr.unknownFacts", 37037, unknown_n, 0),
        make_check("cr.reject.CXL", 2948, cxl_n, 0),
        make_check("cr.reject.NON_MERCH", 699, non_merch_n, 0),
        make_check("cr.reject.QTY_NONPOS", 556, qty_n, 0),
        make_check("cr.reject.PRICE_NONPOS", 396, price_n, 0),
        make_check("cr.reject.CONVERT_ERROR", 0, conv_n, 0),
        make_check("cr.reject.NO_CATEGORY", 0, nocat_n, 0),
        make_check("cr.totalSales", 3302897.96, total_sales, 0.01),
        make_check("cr.identifiedSales", 2920360.60, identified_sales, 0.01),
        make_check("cr.unknownSales", 382537.36, unknown_sales, 0.01),
        make_check("cr.eligibleCustomers", 986, eligible_total, 0),
        make_check("cr.lifetimeRepeatRate", 71.10, repeat_life_n / eligible_total * 100.0, 0.01),
        make_check("cr.repeat90Day", 44.00, repeat_90_n / eligible_90_n * 100.0, 0.01),
        make_check("cr.mlPrimaryRepeatRate", 40.86, ml_primary_repeat_n / ml_primary_n * 100.0, 0.01),
        make_check("cr.multiCategoryFirstBaskets", 908, multi_cat_n, 0),
    ]

    extracted_ev = {
        "kind": "extracted",
        "script": "scripts/data/extract_customer_retention.py",
        "output": "src/content/extracted/customer-retention.json",
        "reconciledWith": ["cr.stagedRows", "cr.factRows", "cr.rejectedRows", "cr.totalSales"],
    }

    # Dataset 1: Monthly sales trend (filterable by year: 2009 / 2010 / 2011)
    monthly_fact_rows: list[dict[str, Any]] = []
    for ym, grp in facts.groupby("YearMonth", sort=True):
        id_grp = grp[grp["IsIdentified"]]
        monthly_fact_rows.append(
            {
                "dims": {"month": str(ym), "year": str(int(grp["Year"].iloc[0]))},
                "measures": {
                    "totalSales": round(float(grp["LineTotal"].sum()), 2),
                    "identifiedSales": round(float(id_grp["LineTotal"].sum()), 2),
                    "unknownSales": round(float(grp.loc[~grp["IsIdentified"], "LineTotal"].sum()), 2),
                    "lineCount": int(len(grp)),
                },
            }
        )

    # Dataset 2: Row reconciliation contract (for ReconciliationBar & Rejects Bar)
    reconciliation_rows = [
        {"dims": {"bucket": "FactSales (Identified)", "stage": "valid", "reason": "IDENTIFIED"}, "measures": {"rows": identified_n}},
        {"dims": {"bucket": "FactSales (Unknown -1)", "stage": "valid", "reason": "UNKNOWN"}, "measures": {"rows": unknown_n}},
        {"dims": {"bucket": "CXL", "stage": "rejected", "reason": "CXL"}, "measures": {"rows": cxl_n}},
        {"dims": {"bucket": "NON_MERCH", "stage": "rejected", "reason": "NON_MERCH"}, "measures": {"rows": non_merch_n}},
        {"dims": {"bucket": "QTY_NONPOS", "stage": "rejected", "reason": "QTY_NONPOS"}, "measures": {"rows": qty_n}},
        {"dims": {"bucket": "PRICE_NONPOS", "stage": "rejected", "reason": "PRICE_NONPOS"}, "measures": {"rows": price_n}},
        {"dims": {"bucket": "CONVERT_ERROR", "stage": "rejected", "reason": "CONVERT_ERROR"}, "measures": {"rows": conv_n}},
        {"dims": {"bucket": "NO_CATEGORY", "stage": "rejected", "reason": "NO_CATEGORY"}, "measures": {"rows": nocat_n}},
    ]

    # Dataset 3: Repeat scope comparison (filterable by scope: lifetime / 90d / ml_primary)
    def build_scope_rows(df: pd.DataFrame, repeat_col: str, scope_id: str) -> list[dict[str, Any]]:
        rep = df[df[repeat_col]]
        one = df[~df[repeat_col]]
        return [
            {
                "dims": {"scope": scope_id, "segment": "Repeat"},
                "measures": {
                    "customers": int(len(rep)),
                    "repeatCustomers": int(len(rep)),
                    "totalSales": round(float(rep["TotalSales"].sum()), 2),
                    "avgFirstBasket": round(float(rep["FirstBasketSales"].mean()), 2) if len(rep) else 0.0,
                },
            },
            {
                "dims": {"scope": scope_id, "segment": "One-Time"},
                "measures": {
                    "customers": int(len(one)),
                    "repeatCustomers": 0,
                    "totalSales": round(float(one["TotalSales"].sum()), 2),
                    "avgFirstBasket": round(float(one["FirstBasketSales"].mean()), 2) if len(one) else 0.0,
                },
            },
        ]

    scope_fact_rows = (
        build_scope_rows(cust_df, "IsRepeatLifetime", "lifetime")
        + build_scope_rows(cust_df[cust_df["IsEligible90"]], "IsRepeat90", "90d")
        + build_scope_rows(ml_primary_df, "IsRepeat90", "ml_primary")
    )

    # Dataset 4: First-category drivers across scopes (17 categories)
    category_fact_rows: list[dict[str, Any]] = []
    for scope_id, sdf, rcol in [
        ("lifetime", cust_df, "IsRepeatLifetime"),
        ("90d", cust_df[cust_df["IsEligible90"]], "IsRepeat90"),
        ("ml_primary", ml_primary_df, "IsRepeat90"),
    ]:
        for cat_name, cgrp in sdf.groupby("FirstCategory", sort=True):
            n_cust = int(len(cgrp))
            n_rep = int(cgrp[rcol].sum())
            category_fact_rows.append(
                {
                    "dims": {"scope": scope_id, "category": str(cat_name)},
                    "measures": {
                        "customers": n_cust,
                        "repeatCustomers": n_rep,
                        "repeatRatePct": round(n_rep / n_cust * 100.0, 2) if n_cust else 0.0,
                        "totalSales": round(float(cgrp["TotalSales"].sum()), 2),
                        "avgFirstBasket": round(float(cgrp["FirstBasketSales"].mean()), 2) if n_cust else 0.0,
                    },
                }
            )

    # Dataset 5: M0..M23 Cohort Retention Matrix (honoring DimDate[IsObserved])
    cohort_map = dict(zip(cust_df["CustomerId"], cust_df["CohortMonth"]))
    id_facts["CohortMonth"] = id_facts["CustomerId"].map(cohort_map)
    cohort_fact_rows: list[dict[str, Any]] = []
    for cm in sorted(cust_df["CohortMonth"].unique()):
        cy, cmo = int(cm[:4]), int(cm[5:7])
        max_obs_offset = month_diff((cy, cmo), LAST_OBSERVED_MONTH)
        c_members = set(cust_df.loc[cust_df["CohortMonth"] == cm, "CustomerId"])
        cohort_size = len(c_members)
        c_facts = id_facts[id_facts["CohortMonth"] == cm]
        for m_idx in range(0, 24):
            if m_idx > max_obs_offset:
                # Encode unobserved cells as -1 so CohortHeatmap renders n/a strictly
                cohort_fact_rows.append(
                    {
                        "dims": {
                            "cohort": cm,
                            "offset": f"M{m_idx}",
                            "year": str(cy),
                            "censored": "yes" if cm == "2009-12" else "no",
                        },
                        "measures": {"cohortSize": cohort_size, "active": -1, "ratePct": -1},
                    }
                )
            else:
                target_y = cy + (cmo - 1 + m_idx) // 12
                target_m = (cmo - 1 + m_idx) % 12 + 1
                target_ym = f"{target_y:04d}-{target_m:02d}"
                active_n = int(c_facts.loc[c_facts["YearMonth"] == target_ym, "CustomerId"].nunique())
                cohort_fact_rows.append(
                    {
                        "dims": {
                            "cohort": cm,
                            "offset": f"M{m_idx}",
                            "year": str(cy),
                            "censored": "yes" if cm == "2009-12" else "no",
                        },
                        "measures": {
                            "cohortSize": cohort_size,
                            "active": active_n,
                            "ratePct": round(active_n / cohort_size * 100.0, 1) if cohort_size else 0.0,
                        },
                    }
                )

    bundle: dict[str, Any] = {
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "script": "scripts/data/extract_customer_retention.py",
        "inputs": [
            {
                "file": "BI Project/sample_output/Raw_InvoiceLines.csv",
                "sha256": sha256_file(raw_csv),
                "rows": total_staged,
            },
            {
                "file": "BI Project/sample_output/Product_Category.csv",
                "sha256": sha256_file(cat_csv),
                "rows": len(cats),
            },
        ],
        "reconciliation": reconciliation,
        "datasets": [
            {"id": "cr_monthly_sales", "rows": monthly_fact_rows, "evidence": extracted_ev},
            {"id": "cr_reconciliation", "rows": reconciliation_rows, "evidence": extracted_ev},
            {"id": "cr_scopes", "rows": scope_fact_rows, "evidence": extracted_ev},
            {"id": "cr_first_categories", "rows": category_fact_rows, "evidence": extracted_ev},
            {"id": "cr_cohorts", "rows": cohort_fact_rows, "evidence": extracted_ev},
        ],
    }

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(bundle, indent=2) + "\n", encoding="utf-8")
    return bundle


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract and reconcile Customer Retention BI dataset.")
    parser.add_argument("--source-dir", type=Path, default=DEFAULT_SOURCE_DIR)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()

    bundle = extract(args.source_dir, args.output)
    print(
        f"Wrote ExtractedBundle ({len(bundle['reconciliation'])} reconciliation checks, "
        f"{len(bundle['datasets'])} datasets) to {args.output}"
    )


if __name__ == "__main__":
    main()
