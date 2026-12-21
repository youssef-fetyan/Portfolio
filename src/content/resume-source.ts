/**
 * READ-ONLY GROUND TRUTH SOURCE (owner-verified brief & resolved attestations).
 * Used by `scripts/checks/verify-claims.ts` to verify all `kind: 'resume'` claims.
 * Never edit this file to make a verification check pass.
 */
export const RESUME_SOURCE = `
Name: Youssef Fetyan Mohammed
Location: Greater Cairo / Giza, Egypt
Contact: yousseffetyan47@gmail.com | +20 101 179 9055 | https://linkedin.com/in/youssef-fetyan | https://github.com/youssef-fetyan
Education: Helwan University — Faculty of Computer Science & Artificial Intelligence (B.Sc. CS & AI, Graduation: 2028)

Positioning & Identity:
- Recruiter Mode Identity: Data Engineer covering the complete Data Lifecycle — from distributed real-time streaming and batch warehousing down to analytics-ready semantic layers.
- Client Mode Identity: Power BI & Data Warehouse Specialist — transforming messy operational data into audited, executive-ready dashboards.

Certifications & Training:
- Digital Egypt Pioneers Initiative (DEPI) — Data Engineering Track (2025–2026, MCIT selective scholarship: Spark, Kafka, HDFS, Airflow, Azure Data Factory/SQL, Advanced SQL, DBA)
- National Telecommunication Institute (NTI) & Huawei Egyptian Talents Academy (ETA) — 80-Hour Big Data Analysis Track (2026)
- AMIT Learning — Data Analysis Track (2025: Power BI, DAX, Data Modeling, Executive KPIs)
- Orange Digital Center & Instant EG — AI Agent Developer Crash Course (2026: LangChain, LLMs)

Bank Loan Portfolio Pipeline & Risk Analytics Dashboard:
- Archetype: Executive Financial BI · Azure SQL & Risk DAX
- Summary: Cloud financial risk analytics ingesting 38,600+ loans into Azure SQL via Airflow Star Schema ETL, surfacing $65.5M in non-performing loans (Good 86.2% vs. Bad 13.8%) across $435.8M funded capital with optimized Power BI DAX KPIs (DTI, Interest Rates, MTD growth).
- Period: Jan 2026 – Mar 2026
- Stack: Python, SQL, Azure SQL, Power BI, Apache Airflow, DAX

Resolved Owner Attestations (2026-12-20):
- Retail Data Pipeline (Olist): Previously deployed on Microsoft Azure (App Service + Azure PostgreSQL).
- Bank Loan Portfolio: Strictly scoped to verified Resume figures (38,600+ loans, $435.8M funded capital, $65.5M non-performing loans, 86.2% Good vs. 13.8% Bad); DTI, Interest Rates, and MTD growth listed as modeled KPI names only.
` as const;
