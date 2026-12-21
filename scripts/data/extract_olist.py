"""Deterministic, reconciled data extractor for Olist E-Commerce Retail Data Pipeline.

Reads the 8 audited Olist CSV files from data-sources/olist/ (or --source-dir),
asserts strict row-count reconciliation against PROJECTS_AUDIT.md, applies the documented
PostgreSQL staging transforms (ABS() negative price normalization, review deduplication,
Portuguese category translation), and writes an ExtractedBundle-compliant JSON to
src/content/extracted/olist-pipeline.json verified by `npm run verify:claims`.

When the raw Kaggle CSVs are absent on disk, exits cleanly without fabricating any figures.
"""

from __future__ import annotations

import argparse
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import pandas as pd

WORKSPACE_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_SOURCE_DIR = WORKSPACE_ROOT / "data-sources" / "olist"
DEFAULT_OUTPUT = WORKSPACE_ROOT / "src" / "content" / "extracted" / "olist-pipeline.json"

# Exact 8 audited CSV entities from PROJECTS_AUDIT.md
REQUIRED_FILES = {
    "orders": ("olist_orders_dataset.csv", 99441, "olist.orders"),
    "orderItems": ("olist_order_items_dataset.csv", 112650, "olist.orderItems"),
    "customers": ("olist_customers_dataset.csv", 99441, "olist.customers"),
    "products": ("olist_products_dataset.csv", 32951, "olist.products"),
    "sellers": ("olist_sellers_dataset.csv", 3095, "olist.sellers"),
    "payments": ("olist_order_payments_dataset.csv", 103886, "olist.payments"),
    "reviews": ("olist_order_reviews_dataset.csv", 99224, "olist.reviews"),
    "translations": ("product_category_name_translation.csv", 71, "olist.categoryTranslations"),
}

MANUAL_CATEGORY_PATCHES = {
    "pc_gamer": "pc_gamer",
    "portateis_cozinha_e_preparadores_de_alimentos": "portable_kitchen_food_preparers",
}


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def extract(source_dir: Path, output_path: Path) -> dict[str, Any] | None:
    missing = [fname for fname, _, _ in REQUIRED_FILES.values() if not (source_dir / fname).exists()]
    if missing:
        print(
            f"Olist raw CSVs not found in {source_dir} ({len(missing)}/8 missing). "
            "Skipping granular BRL extraction — portfolio stays in verified Aggregate Mode."
        )
        return None

    frames: dict[str, pd.DataFrame] = {}
    inputs: list[dict[str, Any]] = []
    reconciliation: list[dict[str, Any]] = []

    for key, (fname, expected_rows, metric_id) in REQUIRED_FILES.items():
        path = source_dir / fname
        df = pd.read_csv(path)
        actual_rows = int(len(df))
        if actual_rows != expected_rows:
            raise AssertionError(
                f"Olist reconciliation failed for {fname}: got {actual_rows}, expected {expected_rows}"
            )
        frames[key] = df
        inputs.append({"file": fname, "sha256": sha256_file(path), "rows": actual_rows})
        reconciliation.append(
            {
                "metricId": metric_id,
                "expected": expected_rows,
                "actual": actual_rows,
                "tolerance": 0,
                "pass": True,
            }
        )

    # Documented staging transforms from PROJECTS_AUDIT.md
    orders = frames["orders"].drop_duplicates(subset=["order_id"]).copy()
    orders["purchase_dt"] = pd.to_datetime(orders["order_purchase_timestamp"], errors="coerce")
    orders = orders[orders["purchase_dt"].notna()].copy()
    orders["year_month"] = orders["purchase_dt"].dt.strftime("%Y-%m")

    items = frames["orderItems"].copy()
    items["price"] = items["price"].fillna(0.0).abs()
    items["freight_value"] = items["freight_value"].fillna(0.0).abs()
    items["total_amount"] = (items["price"] + items["freight_value"]).round(2)

    translations = frames["translations"].copy()
    cat_map = dict(
        zip(
            translations["product_category_name"].astype(str),
            translations["product_category_name_english"].astype(str),
        )
    )
    cat_map.update(MANUAL_CATEGORY_PATCHES)

    products = frames["products"].copy()
    products["category_en"] = (
        products["product_category_name"].astype(str).map(cat_map).fillna("uncategorized")
    )

    reviews = frames["reviews"].copy()
    reviews["review_dt"] = pd.to_datetime(reviews["review_creation_date"], errors="coerce")
    reviews = (
        reviews.sort_values("review_dt", ascending=False)
        .drop_duplicates(subset=["review_id"], keep="first")
    )

    payments = frames["payments"].copy()
    payments["payment_type"] = payments["payment_type"].fillna("not_defined").replace("", "not_defined")

    order_gmv = items.groupby("order_id", as_index=False)["total_amount"].sum()
    orders_full = orders.merge(order_gmv, on="order_id", how="left").merge(
        frames["customers"][["customer_id", "customer_state"]], on="customer_id", how="left"
    )
    orders_full["total_amount"] = orders_full["total_amount"].fillna(0.0)

    extracted_ev = {
        "kind": "extracted",
        "script": "scripts/data/extract_olist.py",
        "output": "src/content/extracted/olist-pipeline.json",
        "reconciledWith": ["olist.orders", "olist.orderItems"],
    }

    monthly_rows = [
        {
            "dims": {"month": str(ym)},
            "measures": {
                "orders": int(len(grp)),
                "gmvBrl": round(float(grp["total_amount"].sum()), 2),
            },
        }
        for ym, grp in orders_full.groupby("year_month", sort=True)
    ]

    state_rows = sorted(
        [
            {
                "dims": {"state": str(st)},
                "measures": {
                    "orders": int(len(grp)),
                    "gmvBrl": round(float(grp["total_amount"].sum()), 2),
                },
            }
            for st, grp in orders_full.groupby("customer_state", sort=True)
        ],
        key=lambda r: -r["measures"]["gmvBrl"],
    )[:10]

    payment_rows = [
        {
            "dims": {"paymentType": str(pt)},
            "measures": {
                "payments": int(len(grp)),
                "valueBrl": round(float(grp["payment_value"].fillna(0.0).sum()), 2),
            },
        }
        for pt, grp in payments.groupby("payment_type", sort=True)
    ]

    review_rows = [
        {
            "dims": {"score": str(int(sc))},
            "measures": {"reviews": int(len(grp))},
        }
        for sc, grp in reviews.groupby("review_score", sort=True)
    ]

    bundle: dict[str, Any] = {
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "script": "scripts/data/extract_olist.py",
        "inputs": inputs,
        "reconciliation": reconciliation,
        "datasets": [
            {"id": "olist_monthly_gmv", "rows": monthly_rows, "evidence": extracted_ev},
            {"id": "olist_states", "rows": state_rows, "evidence": extracted_ev},
            {"id": "olist_payments", "rows": payment_rows, "evidence": extracted_ev},
            {"id": "olist_reviews", "rows": review_rows, "evidence": extracted_ev},
        ],
    }

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(bundle, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote ExtractedBundle ({len(reconciliation)} checks, 4 BRL datasets) to {output_path}")
    return bundle


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract and reconcile Olist Retail Data Pipeline CSVs.")
    parser.add_argument("--source-dir", type=Path, default=DEFAULT_SOURCE_DIR)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()
    extract(args.source_dir, args.output)


if __name__ == "__main__":
    main()
