# Workspace Technical Audit (`PROJECTS_AUDIT.md`)

**Audit Date:** 2026-12-20  
**Scope:** Evidence-based technical audit of all 5 project subfolders in `c:\Users\user\Desktop\courses\projects`. Every stack component, pipeline stage, table/symbol name, metric, and asset path below is verified directly from codebase files, SQL scripts, configurations, notebooks, and documentation.

---

## Summary Table

| Folder Name | Official Title | Primary Domain | Best Audience | Has Visual Assets |
| :--- | :--- | :--- | :--- | :---: |
| `BI Project` | **Beyond the First Purchase** — Customer Retention, Repeat Purchase & Customer Behavior Analysis | BI, Analytics & Predictive Modeling | **Both** (Freelance BI Clients & Tech Recruiters) | Yes (8 PNGs) |
| `big data project` | **Project 17 — Real-time Outpatient Clinic & Pharmacy Queue** | Real-Time Data Engineering & Streaming | **Recruiter** (Tech Recruiters / Senior DE Roles) | Yes (2 PNGs) |
| `maritime-vessel-traffic-platform-main` | **Smart Maritime Vessel Traffic & Port Intelligence Platform** | Distributed Big Data (Lambda Architecture), Geospatial & ML | **Recruiter** (Tech Recruiters / Big Data & Platform Roles) | No (Mermaid diagram in README only) |
| `retail-data-pipeline` | **Retail Data Pipeline** (Olist Brazilian E-Commerce Warehouse & API) | Batch Data Engineering, Data Warehousing & Full-Stack Analytics | **Both** (Freelance BI/DE Clients & Tech Recruiters) | Yes (6 JPGs + ERD PDF) |
| `Warehouse-Inventory-System` | **Project 14: Warehouse Inventory System** | Database Engineering & Oracle PL/SQL Administration | **Recruiter** (Database Engineering / DBA / Backend Roles) | Yes (14 PNGs) |

---

## Beyond the First Purchase (`BI Project`)

- **Category & Audience Fit:** BI & Analytics + Data Warehousing + Applied ML — **Both** (strongly appeals to **Freelance BI Clients** via executive Power BI dashboards and cohort retention insights, and to **Tech Recruiters** via strict SSIS ETL auditing, SQL Server Star Schema modeling, and zero-leakage ML evaluation).
- **GitHub / Repo Info:** `https://github.com/youssef-fetyan/RetailBI-Customer-Retention` (extracted from `.git/config`).
- **One-Line Summary & Business/Technical Problem Solved:** Tracks e-commerce customers from their first purchase day to quantify lifetime vs. 90-day repeat purchasing, cohort retention decay, and first-basket category drivers using an audited SSIS-to-SQL Server Star Schema warehouse feeding a 5-page Power BI dashboard and a zero-leakage Decision Tree classifier.
- **Verified Tech Stack:**
  - **ETL & Ingestion:** SQL Server Integration Services / SSIS (`01_Load_Staging.dtsx`, `02_Transform_Load_And_Finalize.dtsx`, `BI_Project_ETL.dtproj`), Python (`make_sample.py`, `make_categories.py`)
  - **Database & Modeling:** Microsoft SQL Server (`RetailBI` database, T-SQL DDL/Stored Procedure/View/Validation scripts)
  - **BI & Visualization:** Power BI Desktop (`CustomerRetention_Dashboard.pbix`), DAX
  - **Machine Learning:** Python 3.12.4, `pandas` 3.1.2, `scikit-learn` 1.9.1 (`DecisionTreeClassifier`), `matplotlib` 3.11.2, `pyodbc` 5.5.0, Jupyter Notebook (`repeat_purchase_model.ipynb`)
- **Exact Architecture & Data Flow (Step-by-Step):**
  1. **Source Preparation:** UCI `online_retail_II.xlsx` (1,067,371 rows) sampled reproducibly (seed `42`) into `Raw_InvoiceLines.csv` (170,078 rows) and mapped via `Product_Category.csv` (4,537 StockCodes).
  2. **SSIS Package 1 (`01_Load_Staging.dtsx`):** Logs `Running` in `dbo.ETL_RunLog`, truncates and loads raw CSVs as `NVARCHAR(200)` into `dbo.stg_InvoiceLines` and `dbo.stg_ProductCategory`, updates `ETL_RunLog` to `Succeeded`.
  3. **SSIS Package 2 (`02_Transform_Load_And_Finalize.dtsx`):** Clears Star Schema in reverse-FK order (`FactSales` -> `DimCustomer` preserving `CustomerKey = -1`), loads `dbo.DimProduct` and `dbo.DimCustomer`, cleans/transforms `stg_InvoiceLines` into `dbo.FactSales` while routing rejected rows with reason codes (`CXL`, `QTY_NONPOS`, `PRICE_NONPOS`, `NON_MERCH`, `CONVERT_ERROR`, `NO_CATEGORY`) to `dbo.Audit_RejectedRows`.
  4. **Customer Modeling & Versioning:** Executes safety-net check (throws `52001` if `CONVERT_ERROR` or `NO_CATEGORY` > 0), prunes customers without facts, runs `dbo.usp_PopulateCustomerAttributes` (computes Day-1 basket features, `CohortMonthKey`, `IsLifetimeRepeat`, `HasComplete90DayWindow`, `IsRepeat90Day`), and stamps `dbo.ETL_CurrentVersion` (`2026-12-04-run4` per backup filename).
  5. **Consumption Layer:**
     - `RetailBI` Star Schema (`FactSales` -> `DimDate`, `DimProduct`, `DimCustomer`) -> Power BI `CustomerRetention_Dashboard.pbix` (5 pages).
     - `dbo.vw_ML_Dataset` (via `pyodbc`) -> `repeat_purchase_model.ipynb` verifying `dbo.ETL_CurrentVersion` before training `DecisionTreeClassifier`.
- **Verified Numbers & Concrete Facts:**
  - **Raw & Sampled Rows:** 1,067,371 raw Excel rows -> 170,078 staged invoice lines -> 165,479 valid `FactSales` rows (128,442 identified + 37,037 `CustomerKey = -1` Unknown; 1,821 extra duplicate copies retained with `DuplicateSeqNo > 1`).
  - **Audit Rejections (`Audit_RejectedRows`):** 4,599 rejected rows (`CXL`: 2,948, `NON_MERCH`: 699, `QTY_NONPOS`: 556, `PRICE_NONPOS`: 396, `CONVERT_ERROR`: 0, `NO_CATEGORY`: 0).
  - **Warehouse Dimensions:** `DimDate` = 1,095 rows (`2009-01-01` to `2011-12-31`, 739 `IsObserved = 1` days); `DimProduct` = 4,537 rows across 17 categories; `DimCustomer` = 987 rows (986 eligible + 1 Unknown `-1`).
  - **Verified Financial & Retention KPIs (`06_validation_queries.sql` & screenshots):** Total Store Sales `£3,302,897.96`, Identified Customer Sales `£2,920,360.60` (`88.42%`), Unknown Sales `£382,537.36`; Lifetime Repeat Rate `71.10%` (`701 / 986`); 90-Day Repeat Rate `44.00%` (`392 / 891` complete-window customers); Primary ML repeat rate `40.86%` (`295 / 722` excluding left-censored `200912` cohort); `92.09%` (`908 / 986`) of first baskets span multiple categories (avg `6.81` categories, avg 1st basket `£456.91`).
  - **ML Model Metrics (`DecisionTreeClassifier`, `max_depth=4`, `min_samples_leaf=15`, `random_state=42`):**
    - Primary (`n = 722`, 577 train / 145 test, 48 encoded features): Train Acc `68.80%`, Test Acc `58.62%` (vs. `59.31%` test baseline), Precision `49.09%`, Recall `45.76%`, F1-Score `47.37%`, 5-Fold CV Accuracy `58.02% ± 5.98%`.
    - Sensitivity (`n = 891`, incl. Dec 2009): Test Acc `51.96%`, Recall `26.58%`, 5-Fold CV `57.58%` (flags D12 >5 pp single-split difference of `6.66 pp`).
- **Key Engineering Highlights (Proof of Depth):**
  - **Zero-Silent-Drop Audit Contract:** Every row in `stg_InvoiceLines` (170,078) is strictly accounted for as `COUNT(FactSales) + COUNT(Audit_RejectedRows)` with a `CHECK` constraint enforcing exact reason codes and SSIS safety nets (`THROW 52001`).
  - **Left-Censoring & Observability Modeling:** `DimDate[IsObserved]` distinguishes unobserved partial months (e.g., Dec 2011 has 9/31 days -> shown as `n/a` in Cohort Matrix rather than false `0%`), and `HasComplete90DayWindow` + D12 exclusion of the left-censored `2009-12` cohort prevent biased repeat-rate and ML labels.
  - **Deterministic T-SQL Day-1 Feature Engineering (`usp_PopulateCustomerAttributes`):** Uses multi-CTE windowing (`ROW_NUMBER()` over `PurchaseDate` and `InvoiceDateTime, Source_Row_ID`) and locale-independent `DATEDIFF(DAY, '19000101', CalendarDate) % 7 + 1` weekday calculation (`04_populate_dimdate.sql`) to eliminate leakage and server locale drift.
  - **Automated Contract Gate (`06_validation_queries.sql`):** Runs 10 assertion sections verifying row-count invariants, orphan foreign keys, Unknown member cleanliness, and sales totals down to `£0.01`.
- **Existing Visual Assets Found:**
  - `BI Project/docs/screenshots/page1_overview.png`
  - `BI Project/docs/screenshots/page2_one_time_vs_repeat.png`
  - `BI Project/docs/screenshots/page3_cohort_retention.png`
  - `BI Project/docs/screenshots/page4_first_category.png`
  - `BI Project/docs/screenshots/page5_ml_prediction.png`
  - `BI Project/docs/screenshots/ml_confusion_matrix.png`
  - `BI Project/docs/screenshots/ml_decision_tree.png`
  - `BI Project/docs/screenshots/ml_feature_importance.png`
- **Portfolio Interactive Showcase Recommendation (Interactive Recharts BI Sandbox):**
  - **KPIs:** Total Store Sales (`£3,302,897.96`), Identified Customer Sales (`£2,920,360.60`), Eligible Customers (`986`), Lifetime Repeat Rate (`71.10%`), 90-Day Repeat Rate (`44.00%` / `40.86%` Primary ML), Avg First Basket Value (`£456.91`), Month-1 Avg Retention (`21.8%`).
  - **Dimensions / Filters:** `Year` (`2009–2011`), `CohortMonthKey` (`2009-12` to `2011-11`), `Country` (28 countries, UK = `93.88%`), `FirstPurchaseCategory` (17 categories), Scope Toggle (`Lifetime n=986` vs. `Complete 90-Day n=891` vs. `Primary ML excl. 2009-12 n=722`).
  - **Chart Types:**
    1. *Dual-Series Area Chart:* Monthly Merchandise Sales Trend (Total Store vs. Identified Customer Sales).
    2. *Cohort Retention Heatmap Table + Decay Line Chart:* `M0–M23` cohort grid honoring `IsObserved` (`n/a` cells).
    3. *Scatter / Bubble Chart:* First Basket Value (`£`) vs. 90-Day Repeat Rate (`%`), sized by Customer Count per `FirstPurchaseCategory`.
    4. *Horizontal Bar Chart:* Decision Tree Feature Importance (`AvgUnitPrice` 27.0%, `FirstBasketQuantity` 17.7%, `FirstBasketValue` 13.9%, `FirstBasketTopCategoryShare` 13.7%).

---

## Project 17 — Real-time Outpatient Clinic & Pharmacy Queue (`big data project`)

- **Category & Audience Fit:** Data Engineering & Streaming — **Recruiter** (demonstrates production-grade distributed streaming, NiFi REST automation, Kafka DLQ patterns, Spark event-time joins, and concurrency-safe PostgreSQL state machines).
- **GitHub / Repo Info:** `Not found` (no `.git/config` or remote URL in repository files).
- **One-Line Summary & Business/Technical Problem Solved:** End-to-end real-time hospital operations platform simulating outpatient clinic visits and pharmacy prescriptions, enforcing schema quality and Dead-Letter Queue routing in Apache NiFi before computing stateful queues, 1-minute tumbling-window KPIs, and live SLA delay alerts in Spark Structured Streaming and PostgreSQL 16.
- **Verified Tech Stack:**
  - **Ingestion & Simulation:** Python (`simulator.py`, `fault_injector.py`, `publisher.py`), `kafka-python-ng==2.2.3`, Apache Kafka `3.9.1` (KRaft mode, 6 topics × 3 partitions)
  - **Streaming ETL & Gatekeeping:** Apache NiFi `2.10.0` (`ExecuteGroovyScript`: `validate_clinic.groovy`, `validate_pharmacy.groovy`; `ConsumeKafka`, `PublishKafka`, `LogAttribute`, `Kafka3ConnectionService`), Python stdlib REST API deployer (`deploy_flow.py`)
  - **Stream Processing:** Apache Spark `3.5.7` (`apache/spark:3.5.7-scala2.12-java17-python3-ubuntu`), PySpark Structured Streaming (`clinic_job/job.py`, `pharmacy_job/job.py`), `psycopg2-binary==2.9.10` (`ThreadedConnectionPool`)
  - **Storage & Serving:** PostgreSQL 16 (`clinic_queue` database, 8 tables), Streamlit (`>=1.37.0`), Plotly (`>=5.22.0`), Pandas (`>=2.2.0`), custom CSS (`static/theme.css`)
  - **Infrastructure:** Docker Compose (`infra/docker-compose.yml`), PowerShell orchestration (`demo.ps1`)
- **Exact Architecture & Data Flow (Step-by-Step):**
  1. **Stateful Simulator (`generator/simulator.py`):** Emits 4 clinic event types (`CHECK_IN`, `CONSULT_START`, `CONSULT_END`, `ROOM_STATUS`) keyed by `visit_id`/`room_id` to Kafka topic `clinic-events-raw`, and 3 pharmacy event types (`RX_RECEIVED`, `DISPENSE_START`, `DISPENSED`) keyed by `prescription_id` to `pharmacy-events-raw` (with configurable normalizable dirtiness & invalid fault injection).
  2. **Apache NiFi ETL (`Clinic-Pharmacy-ETL` Process Group):** `ConsumeKafka` reads `*-raw` -> `ExecuteGroovyScript` validates UUIDs, ISO-8601 UTC timestamps, domain enums, required IDs, and PostgreSQL `VARCHAR(N)` column bounds, injects `ingested_at`, overwrites `kafka.key`, routes valid events via `PublishKafka` (`acks=all`) to `clinic-events-clean` / `pharmacy-events-clean` and invalid events to `clinic-events-dlq` / `pharmacy-events-dlq` + `LogAttribute` (`WARN`).
  3. **Spark Structured Streaming (`spark-clinic` on `:4040` & `spark-pharmacy` on `:4041`, 3s `processingTime` trigger):**
     - *Query 1 (`*_events_and_state`, `update` mode):* Writes idempotently via `psycopg2` `ThreadedConnectionPool` into `clinic_events`/`pharmacy_events`, `room_status`, `active_clinic_queue` (`WAITING -> IN_CONSULT -> COMPLETED`), `active_pharmacy_queue` (`WAITING -> DISPENSING -> DISPENSED`), and `operational_alerts`.
     - *Query 2 (`*_1m_windowed_metrics`, `append` mode):* Uses `5 seconds` watermark + bounded (`300s` default) 2-way stream-stream inner joins + `groupBy(window("event_time", "1 minute"), ...)` to upsert `clinic_metrics` and `pharmacy_metrics` (with point-in-time historical queue counts as of `window_end`).
     - *Background SLA Sweeper (`BackgroundAlertSweeper`):* Daemon thread every `5.0s` evaluates still-waiting SLA thresholds (`NOW() - check_in_time >= 10s`, `dept_queue >= 5`, `pharmacy_queue >= 8`, `counter_queue >= 4`) and auto-resolves cleared alerts in `operational_alerts`.
  4. **Dashboard (`dashboard/app.py` on `:8501`):** Pooled PostgreSQL reads with `st.fragment` auto-refresh (`3s`/`5s`/`10s`/`Off`) and lazy 5-view switcher (`Floor & Overview`, `Clinic Queue & Wait Times`, `Pharmacy Queue & Turnaround`, `SLA Alerts & Escalations`, `Live Event Log`).
- **Verified Numbers & Concrete Facts:**
  - **Docker Services:** 6 containers (`kafka`, `kafka-init`, `postgres`, `nifi`, `spark-clinic`, `spark-pharmacy`), tuned memory limits (`kafka`: 768m, `nifi`: 1792m, `spark-clinic`: 1280m, `spark-pharmacy`: 1280m, `postgres`: 384m, `kafka-init`: 256m).
  - **Kafka Topics:** 6 topics × 3 partitions (`clinic-events-raw`, `clinic-events-clean`, `clinic-events-dlq`, `pharmacy-events-raw`, `pharmacy-events-clean`, `pharmacy-events-dlq`), `maxOffsetsPerTrigger = 2000`, `shuffle.partitions = 3`.
  - **NiFi Topology:** 1 Process Group, 1 `Kafka3ConnectionService`, 10 processors (5 per branch), 12 connections (6 per branch).
  - **Database Schema (`01_schema.sql`):** 8 PostgreSQL tables (`clinic_events`, `pharmacy_events`, `active_clinic_queue`, `active_pharmacy_queue`, `room_status`, `clinic_metrics`, `pharmacy_metrics`, `operational_alerts`).
  - **Hospital Topology (`generator/models.py`):** 5 departments, 10 consultation rooms (`ROOM-101`–`ROOM-502`), 10 doctors (`DOC-01`–`DOC-10`), 4 kiosks (`KIOSK-01`–`KIOSK-04`), 3 pharmacy counters (`PHARM-C1`–`PHARM-C3`).
  - **Latencies & Intervals:** Spark trigger `3 seconds`, watermark `5 seconds`, stream-stream join bound `300s`, background SLA sweeper `5.0s`, wait SLA `10.0s` (`CRITICAL` at `2x` or `CRITICAL` priority).
- **Key Engineering Highlights (Proof of Depth):**
  - **Hybrid Streaming + Background Sweeper Architecture:** Solves the classic Kafka-streaming blind spot where `foreachBatch` never fires during quiet intervals by running a 5s daemon sweeper serialized with `pg_advisory_xact_lock` (`17001` / `17002`) so streaming batches and sweeper sweeps never race or deadlock.
  - **Monotonic State Machines & Out-of-Order Protection:** Uses `VISIT_STATUS_RANK` / `RX_STATUS_RANK`, `COALESCE`, `LEAST`/`GREATEST`, and `WHERE room_status.last_event_time <= EXCLUDED.last_event_time` so replayed or out-of-order Kafka messages cannot resurrect completed visits or overwrite newer room statuses.
  - **In-Pass NiFi Schema Gatekeeping & DLQ:** `deploy_flow.py` provisions the entire NiFi 2.10.0 canvas via REST API (zero manual XML templates), and Groovy scripts validate PostgreSQL `VARCHAR(N)` bounds before Spark ingestion to prevent `StringDataRightTruncation`.
  - **Transient DB Resilience:** Custom `execute_in_transaction` retries PostgreSQL SQLSTATE codes (`40001`, `40P01`, `55P03`, `08*`, `57P*`) with exponential backoff and broken-connection pool eviction.
- **Existing Visual Assets Found:**
  - `big data project/report/screenshots/dashboard_overview.png`
  - `big data project/report/screenshots/terminals_live.png`
- **Portfolio Interactive Showcase Recommendation (Interactive React Flow Architecture Diagram):**
  - **Nodes:**
    1. `generator` (*Python Stateful Simulator* — normal/busy modes, fault injector)
    2. `kafka-raw` (*Kafka Raw Topics* — `clinic-events-raw`, `pharmacy-events-raw`)
    3. `nifi` (*Apache NiFi 2.10.0 ETL* — Groovy validation, normalization, `ingested_at`)
    4. `kafka-dlq` (*Kafka DLQ Topics* — `clinic-events-dlq`, `pharmacy-events-dlq`)
    5. `kafka-clean` (*Kafka Clean Topics* — `clinic-events-clean`, `pharmacy-events-clean`)
    6. `spark-clinic` (*Spark Clinic Job :4040* — dual query + 5s SLA sweeper)
    7. `spark-pharmacy` (*Spark Pharmacy Job :4041* — dual query + 5s SLA sweeper)
    8. `postgres` (*PostgreSQL 16 `clinic_queue`* — 8 tables, advisory locks)
    9. `streamlit` (*Streamlit Command Center :8501* — 5 lazy-loaded views)
  - **Edges:** `generator -> kafka-raw -> nifi`; `nifi -> kafka-dlq` (invalid/schema reject); `nifi -> kafka-clean` (valid + enriched); `kafka-clean -> spark-clinic` & `spark-pharmacy`; `spark-clinic -> postgres` & `spark-pharmacy -> postgres`; `postgres -> streamlit`.
  - **Click-Inspector Content:** Each node displays its container/port, exact Kafka topics or PG tables owned, trigger/SLA intervals (`3s` micro-batch, `5s` sweeper), idempotency mechanism (`event_id` UUID PK, `pg_advisory_xact_lock`), and sample JSON event payload.

---

## Smart Maritime Vessel Traffic & Port Intelligence Platform (`maritime-vessel-traffic-platform-main`)

- **Category & Audience Fit:** Big Data Engineering (Lambda Architecture), Spatial Analytics & ML — **Recruiter** (showcases multi-service distributed systems engineering across Kafka, Spark Streaming/Batch/MLlib, Hadoop HDFS, Airflow, PostGIS, and Superset).
- **GitHub / Repo Info:** `Not found` (no `.git/config` or remote URL in repository files).
- **One-Line Summary & Business/Technical Problem Solved:** Containerized Lambda-architecture maritime analytics platform that replays NOAA MarineCadastre AIS vessel archives through Kafka and Spark Structured Streaming (with a 3-sink fan-out to PostGIS, Kafka speed alerts, and HDFS Parquet), orchestrated daily by Apache Airflow for Spark batch port-dwell/density KPIs and PySpark MLlib K-Means behavioral anomaly detection served in Apache Superset.
- **Verified Tech Stack:**
  - **Ingestion:** Python 3.11 (`ais_stream_producer.py` with `multiprocessing`, `orjson`, `lz4`), Apache Kafka `3.9.2` (KRaft mode, `kafka-ui`)
  - **Stream, Batch & ML Processing:** Apache Spark `3.3.0` (1 master + 1 worker, 6 GB RAM / 6 cores), PySpark Structured Streaming, PySpark MLlib (`VectorAssembler`, `StandardScaler`, `KMeans`), `pg8000`
  - **Data Lake & Notebooks:** Hadoop HDFS `3.2.1` (`namenode`, `datanode`), Apache Zeppelin (`apache/mahout-zeppelin:14.1`), JupyterLab
  - **Orchestration:** Apache Airflow `2.9.3` (`LocalExecutor`, PostgreSQL 13 metadata DB)
  - **Spatial Serving & BI:** PostgreSQL 15 + PostGIS `3.3` (`maritime` DB), Apache Superset `3.1.3` (Deck.gl maps, Carto Voyager/Positron basemaps)
  - **Infrastructure:** Docker Compose (`docker-compose.yml`), PowerShell/Bash runners (`setup_and_run.ps1`, `run_clean_demo.ps1`)
- **Exact Architecture & Data Flow (Step-by-Step):**
  1. **Replay Ingestion (`ais-producer`):** Multiprocessing Python producer reads 7 NOAA AIS CSVs (`AIS_2024_12_25.csv`–`AIS_2024_12_31.csv`) partitioned by `MMSI` into Kafka topic `raw_ais_positions` (3 partitions).
  2. **Speed Layer (`streaming_maritime_processor.py`):** Single `readStream` from `raw_ais_positions` parses JSON (`PERMISSIVE` mode), routes corrupt JSON and MMSI/timestamp/lat-lon validation failures to HDFS `/rejected/ais_streaming`, nulls ITU-R M.1371 sentinel values (`Heading=511`, `SOG>=102.2`, `COG>=360`), deduplicates with a `10 minutes` watermark on `BaseDateTime`, and fans out to 3 primary sinks + 2 reject sinks (5 independent checkpoints under `/checkpoints/ais_streaming_v2`):
     - *Sink A (PostGIS):* Repartitions by `MMSI`, sorts deterministically, and upserts `active_fleet_state` (`ST_SetSRID(ST_MakePoint(lon, lat), 4326)`).
     - *Sink B (Alerts):* Vessels with `SOG > 20.0` knots emit to Kafka topic `vessel_speed_alerts` and PostGIS `vessel_speed_alerts`.
     - *Sink C (HDFS Data Lake):* Archives cleaned pings as date-partitioned Parquet under `hdfs://namenode:9000/raw/ais_historical/date=YYYY-MM-DD/`.
  3. **Batch & ML Layer (Airflow DAG `maritime_batch_kpi_pipeline`):**
     - `check_hdfs_partition_exists` -> `run_batch_kpi_job` (`batch_port_kpi_processor.py`: Haversine port dwell sessions with 2-hour/7200s gap & midnight-boundary deferral against `port_reference`, fleet speed KPIs by vessel type, `0.05°` `route_density_grid`, speed violations -> atomic staged upserts into `port_dwell_times`, `fleet_daily_kpis`, `route_density_grid`, `vessel_speed_alerts`) -> `run_vessel_clustering_job` (`vessel_clustering.py`: circular `sin`/`cos` COG encoding + `[sog_knots, cog_sin, cog_cos, lat, lon]`, `StandardScaler`, `KMeans(k=5, seed=42)`, 95th-percentile Euclidean distance anomaly detection, HDFS model registry `/models/vessel_clustering/`, writes `vessel_behavior_clusters`) -> `verify_postgres_rows_written` -> `pipeline_health_check`.
  4. **BI Visualization (`superset/setup_superset.py`):** Auto-provisions `Maritime PostGIS`, 8 datasets (including `v_active_fleet_state`), and 4 dashboards (led by *Maritime Fleet Operations & AI Analytics*).
- **Verified Numbers & Concrete Facts:**
  - **Docker Compose Services:** 18 services (`namenode`, `datanode`, `zeppelin`, `hdfs-init`, `spark-master`, `spark-worker`, `jupyter`, `kafka`, `kafka-ui`, `kafka-topics-init`, `postgis`, `superset-init`, `superset`, `ais-producer`, `postgres` [Airflow], `airflow-init`, `airflow-webserver`, `airflow-scheduler`).
  - **Dataset Scale (per README & code comments):** 7 daily NOAA CSVs (~18 GB uncompressed, ~6–8M AIS pings/day, ~46.5M-row replay dataset); `MAX_OFFSETS_PER_TRIGGER = 500000`, `LIVE_TRIGGER_SECONDS = 2`, `availableNow` backfill mode.
  - **Kafka Topics:** 4 provisioned (`raw_ais_positions` [3 partitions], `vessel_speed_alerts` [1], plus roadmap topics `port_geofence_events` [1] and `collision_risk_telemetry` [1]).
  - **PostGIS Schema:** 14 tables + 1 view (`v_active_fleet_state`): 7 active tables (`active_fleet_state`, `port_dwell_times`, `fleet_daily_kpis`, `route_density_grid`, `vessel_speed_alerts`, `port_reference` seeded with 10 US/Egyptian ports, `vessel_behavior_clusters`), 3 atomic staging tables (`stg_*`), and 4 roadmap tables (`geofence_boundaries`, `collision_risk_alerts`, `port_congestion`, `port_geofence_events`).
  - **ML & Batch Parameters:** `k = 5` K-Means clusters, `95.0`th percentile anomaly threshold, `3.0 NM` default port catchment radius, `0.05°` density grid, `20.0` knots speed violation threshold.
  - **Superset Dashboards:** 4 provisioned dashboards across 8 registered PostGIS datasets.
- **Key Engineering Highlights (Proof of Depth):**
  - **Single-Read Three-Sink Streaming with Isolated Checkpoints:** Reads `raw_ais_positions` once and fans out to 5 independent streaming queries (PostGIS, Kafka+PostGIS alerts, HDFS Parquet, validation rejects, JSON rejects), each with its own HDFS checkpoint directory and deterministic `MMSI` sorting/repartitioning to prevent PostgreSQL `40P01` deadlocks.
  - **Zero-Downtime Scoped Staging Upserts (`upsert_via_staging`):** Batch Spark writes via JDBC to execution-date-scoped staging tables (`stg_*_YYYYMMDD`), executes atomic `INSERT ... ON CONFLICT DO UPDATE`, then drops the temporary staging table.
  - **Midnight-Crossing Dwell Session Deferral:** `compute_port_dwell_times` unions day `T-1` Parquet data and filters out open-ended sessions within 2 hours of `23:59:59` so multi-day port visits are never double-counted.
  - **Circular Feature Encoding & Reference Model Persistence:** `vessel_clustering.py` converts `COG` degrees to `(sin, cos)` to eliminate `0°/360°` Euclidean wrap-around distortion and reuses a persisted HDFS reference `StandardScalerModel` + `KMeansModel` across days for consistent cluster IDs.
- **Existing Visual Assets Found:**
  - `None` (architecture is documented via a Mermaid flowchart in `README.md`; no static image files in repository).
- **Portfolio Interactive Showcase Recommendation (Interactive React Flow Lambda Architecture Diagram):**
  - **Nodes:**
    1. `ais-producer` (*NOAA AIS Producer* — 7 CSVs, ~46.5M rows, `orjson`+`lz4`)
    2. `kafka` (*Apache Kafka KRaft* — `raw_ais_positions`, `vessel_speed_alerts`)
    3. `spark-stream` (*Spark Structured Streaming* — 3-sink fan-out, 5 checkpoints)
    4. `hdfs` (*Hadoop HDFS Data Lake* — `/raw/ais_historical/date=...`, `/rejected/`, `/models/`)
    5. `airflow` (*Airflow DAG `maritime_batch_kpi_pipeline`* — 5 sequential tasks)
    6. `spark-batch` (*Spark Batch & MLlib* — Haversine dwell, `0.05°` grid, K-Means `k=5`)
    7. `postgis` (*PostGIS 3.3 Spatial DB* — GIST-indexed `SRID 4326` tables)
    8. `superset` (*Apache Superset 3.1* — 4 geospatial & AI dashboards)
  - **Edges:** `ais-producer -> kafka -> spark-stream`; `spark-stream -> postgis` (`active_fleet_state`); `spark-stream -> kafka` (`vessel_speed_alerts`); `spark-stream -> hdfs` (Parquet + rejects); `hdfs -> spark-batch` (orchestrated by `airflow`); `spark-batch -> postgis` (KPIs + clusters); `postgis -> superset`.
  - **Click-Inspector Content:** Show exact Spark/Airflow task names, memory/core tuning (`1536m` executor, `768m` driver, `3` cores), spatial formulas (Haversine `3440.065 NM`, `ST_MakePoint(lon, lat)`), and PostGIS table schemas.

---

## Retail Data Pipeline (`retail-data-pipeline`)

- **Category & Audience Fit:** Batch Data Engineering, Data Warehousing & Full-Stack Analytics — **Both** (clear end-to-end value for **Freelance Clients** with a ready-to-run API + 7-tab dark dashboard, and solid engineering fundamentals for **Tech Recruiters** with chained Airflow DAGs, Star Schema DDL, and SQL quality gates).
- **GitHub / Repo Info:** `https://github.com/youssef-fetyan/retail-data-pipeline.git` (extracted from `.git/config`).
- **One-Line Summary & Business/Technical Problem Solved:** End-to-end batch data engineering pipeline transforming ~100K Brazilian e-commerce orders (Olist dataset) from raw CSVs through PostgreSQL staging deduplication and cleansing into a Star Schema warehouse (`dw`) with pre-computed aggregate tables, orchestrated by two chained Airflow DAGs and served via a 12-endpoint Flask REST API to a 7-tab Chart.js dashboard.
- **Verified Tech Stack:**
  - **Language & Processing:** Python 3.9+, `pandas>=2.0`, `SQLAlchemy>=2.0`, `psycopg2-binary>=2.9`, `python-dotenv>=1.0`
  - **Database:** PostgreSQL (`staging` and `dw` schemas; note `sql/01_dw_schema.sql` and `sql/02_staging_transform.sql` also include MySQL-dialect reference DDL/SQL while live `src/etl_pipeline.py`, `src/api.py`, and Airflow DAGs target PostgreSQL)
  - **Orchestration:** Apache Airflow `2.9.3` (`LocalExecutor`), Docker Compose (`airflow/docker-compose.yml`, PostgreSQL 13 metadata DB)
  - **Backend API:** Flask `>=3.0`, `flask-cors>=4.0` (`src/api.py`)
  - **Frontend Dashboard:** Vanilla HTML/CSS/JavaScript + Chart.js `4.4.1` (`dashboard/index.html`)
- **Exact Architecture & Data Flow (Step-by-Step):**
  1. **Raw Ingestion:** 8 Olist CSVs (`olist_customers`, `olist_orders`, `olist_order_items`, `olist_products`, `olist_sellers`, `olist_order_payments`, `olist_order_reviews`, `product_category_name_translation`) loaded into `staging.*` via `pandas.to_sql` (`src/etl_pipeline.py` or `staging_dag.py`).
  2. **Staging Clean & Transform:** Deduplicates orders (`ctid` / `ROW_NUMBER()`), removes null purchase timestamps, normalizes negative `price`/`freight_value` via `ABS()`, computes `total_amount = price + freight_value`, fixes source typos (`product_name_lenght` -> `product_name_length`, `product_description_lenght` -> `product_description_length`), and translates Portuguese categories (including manual patches for `pc_gamer` and `portateis_cozinha_e_preparadores_de_alimentos`).
  3. **Airflow Chaining (`staging_pipeline` -> `dw_pipeline`):** `staging_pipeline` runs every 5 minutes (`*/5 * * * *`: `load_raw_to_staging` >> `clean_transform_staging` >> `trigger_dw_pipeline` via `TriggerDagRunOperator`) and triggers `dw_pipeline` (`build_dimensions` >> `build_fact_table` >> `quality_checks` >> `refresh_aggregates`).
  4. **Data Warehouse (`dw` schema):** Loads 4 dimensions (`dim_customers`, `dim_products`, `dim_sellers`, `dim_date`), 3 fact tables (`fact_order_items`, `fact_order_payments`, `fact_order_reviews`), and 5 aggregate tables (`agg_sales_daily`, `agg_sales_monthly`, `agg_inventory` [deterministic stock simulation via `HASHTEXT`], `agg_payment_methods`, `agg_reviews_monthly`).
  5. **Serving & UI:** `src/api.py` (port `5000`) exposes 12 `GET` endpoints queried live by `dashboard/index.html`.
- **Verified Numbers & Concrete Facts:**
  - **Source Dataset Scale:** 99,441 orders, 112,650 order items, 103,886 payments, 99,224 reviews, 99,441 customers, 3,095 sellers, 32,951 products, 71 category translations.
  - **Docker Services (`airflow/docker-compose.yml`):** 4 services (`postgres`, `airflow-init`, `airflow-webserver` on `:8080`, `airflow-scheduler`).
  - **Airflow DAGs & Tasks:** 2 DAGs, 7 total tasks (`3` in `staging_pipeline`, `4` in `dw_pipeline`), `*/5 * * * *` schedule.
  - **Warehouse Tables:** 12 `dw` tables (4 dims + 3 facts + 5 aggregates).
  - **Quality Gates (`task5_quality_checks`):** 7 automated SQL assertions checking non-empty facts/dims and zero null keys or negative prices.
  - **REST API & UI:** 12 `GET` endpoints (`/api/sales`, `/api/products`, `/api/summary`, `/api/top_products`, `/api/daily`, `/api/sellers`, `/api/region`, `/api/payments`, `/api/payments/installments`, `/api/reviews`, `/api/reviews/scores`, `/api/reviews/comments`) feeding a 7-tab dashboard (`Overview`, `Daily`, `Products`, `Payments`, `Reviews`, `Sellers`, `Sales Detail`).
- **Key Engineering Highlights (Proof of Depth):**
  - **Decoupled Two-DAG Orchestration:** Separating `staging_pipeline` from `dw_pipeline` via `TriggerDagRunOperator` guarantees warehouse dimension/fact builds never race against partial staging loads.
  - **Automated Data Quality Gate:** `quality_checks` halts the DAG with `ValueError` before refreshing aggregate marts if any fact/dimension table is empty or contains null IDs or negative prices.
  - **Pre-Aggregated Serving Layer:** Materializes 5 summary tables (`agg_sales_daily`, `agg_sales_monthly`, `agg_inventory`, `agg_payment_methods`, `agg_reviews_monthly`) so Flask endpoints return millisecond responses without scanning 112K+ fact rows per chart load.
  - **Pragmatic Data Hygiene:** Handles real-world Olist quirks directly in SQL/Python (source column misspellings `lenght`, untranslated categories, `'not_defined'` payment types, and duplicate `review_id` deduplication via `DISTINCT ON ... ORDER BY review_creation_date DESC`).
- **Existing Visual Assets Found:**
  - `retail-data-pipeline/docs/screenshots/airflow_dags.jpg`
  - `retail-data-pipeline/docs/screenshots/dashboard_overview.jpg`
  - `retail-data-pipeline/docs/screenshots/dashboard_payments.jpg`
  - `retail-data-pipeline/docs/screenshots/dashboard_products.jpg`
  - `retail-data-pipeline/docs/screenshots/dashboard_reviews.jpg`
  - `retail-data-pipeline/docs/screenshots/erd_preview.jpg`
  - *(Also full ERD diagram at `retail-data-pipeline/docs/erd.pdf`)*
- **Portfolio Interactive Showcase Recommendation (Hybrid React Flow Pipeline + Recharts Olist Sandbox):**
  - *Best Primary Option (BI/API Sandbox via Recharts):*
    - **KPIs:** Total Revenue (`SUM(total_amount)`), Total Orders, Total Items Sold, Average Order Value (`total_revenue / total_orders`), Average Review Score (`1–5`).
    - **Dimensions / Filters:** `year` / `month` (`dim_date`), `customer_state` / `seller_state`, `product_category_name_english`, `payment_type`, `stock_status` (`In Stock`, `Low Stock`, `Out of Stock`).
    - **Chart Types:** Monthly Revenue & Orders Combo/Line Chart (`/api/summary`), Regional Revenue Bar Chart (`/api/region`), Top 10 Categories & Stock Status Stacked Bar (`/api/top_products`), Payment Method Donut & Installments Histogram (`/api/payments`, `/api/payments/installments`), Review Score 1–5 Distribution & Monthly Trend (`/api/reviews/scores`, `/api/reviews`).

---

## Project 14: Warehouse Inventory System (`Warehouse-Inventory-System`)

- **Category & Audience Fit:** Database Engineering & Oracle PL/SQL Administration — **Recruiter** (ideal proof of relational database internals, row-level locking, deadlock reproduction, RBAC privilege delegation, and PL/SQL transactional rigor).
- **GitHub / Repo Info:** `Not found` (no `.git/config` or remote URL in repository files).
- **One-Line Summary & Business/Technical Problem Solved:** Enterprise-style Oracle SQL & PL/SQL warehouse inventory database implementing atomic shipment registration, automatic audit-log triggers, role-based multi-user security (`WITH ADMIN OPTION` / `WITH GRANT OPTION`), and reproducible multi-session blocking and `ORA-00060` deadlock diagnostics.
- **Verified Tech Stack:**
  - **Database Engine:** Oracle Database (PDB execution via SQL*Plus / SQL Developer)
  - **Languages:** Oracle SQL, PL/SQL (`CREATE FUNCTION`, `CREATE PROCEDURE`, `CREATE TRIGGER`, `DBMS_OUTPUT`, `SYS.V_$SESSION` monitoring)
  - **Documentation & Reporting:** Markdown (`database-design.md`, `execution-guide.md`), PDF report (`Project14_Warehouse_Inventory_Report.pdf`)
- **Exact Architecture & Data Flow (Step-by-Step):**
  1. **Security & User Provisioning (`database/06_security/`):** DBA runs `01_dba_setup.sql` to create `MANAGER_ROLE` (with `SELECT ON SYS.V_$SESSION`) and `MANAGER_USER`; `MANAGER_USER` runs `02_manager_setup_users.sql` to create `USER1` (schema owner, `CREATE SESSION WITH ADMIN OPTION`, unlimited `USERS` quota) and `USER2` (operator, demonstrating `ACCOUNT LOCK`/`UNLOCK`).
  2. **Schema & Seed (`01_schema/`, `02_sample_data/`):** `USER1` installs 4 tables (`Items`, `Suppliers`, `Shipments`, `Shipments_LOG`) and 4 sequences (`Seq_Items`, `Seq_Suppliers`, `Seq_Shipments`, `Seq_Shipments_Log`), seeds historical data, and grants object privileges (`03_user1_object_grants.sql`, including `SELECT ON Items WITH GRANT OPTION` and `EXECUTE ON REGISTER_SHIPMENT` to `USER2`).
  3. **Programmatic Logic & Auditing (`03_program_units/`, `04_views/`, `05_triggers/`):**
     - `REGISTER_SHIPMENT(p_item_id, p_supplier_id, p_quantity)` locks the `Items` row with `SELECT ... FOR UPDATE`, validates item existence (`-20003`), supplier existence (`-20004`), positive quantity (`-20002`), and active status (`IsDiscontinued = 0`, else `-20001`), inserts into `Shipments`, and increments `Items.StockQuantity`.
     - `TRG_SHIPMENTS_AUDIT` (`AFTER INSERT OR UPDATE ON Shipments FOR EACH ROW`) logs `'INSERT'`/`'UPDATE'` events with `SYSTIMESTAMP` into `Shipments_LOG`.
     - Reporting layer exposes 3 PL/SQL functions (`FN_AVG_SHIPMENT_COST_BY_CATEGORY`, `FN_TOTAL_COST_BY_SUPPLIER`, `FN_MOST_SHIPPED_ITEM`), 2 views (`V_Shipments_DETAILS`, `V_Shipments_SUMMARY`), a PL/SQL cursor stock-status report (`03_cursor_report.sql`), and a supplier aggregation query (`04_additional_supplier_query.sql`).
  4. **Verification & Concurrency Testing (`scripts/run_all_tests.sql`, `tests/`):** Automated test scripts validate functions, views, triggers, privilege delegation, 3-session lock blocking (`V_$SESSION` monitor), and 2-session `ORA-00060` deadlock detection.
- **Verified Numbers & Concrete Facts:**
  - **Core Database Objects:** 4 tables, 4 sequences (`NOCACHE NOCYCLE`), 15 named constraints (`PK`, `FK`, `UQ`, `CK`), 3 PL/SQL functions, 1 stored procedure (4 custom error codes `-20001` to `-20004`), 1 row-level audit trigger, 2 views, 1 cursor report block, 1 supplier summary query.
  - **Security Principals:** 1 role (`MANAGER_ROLE`), 3 users (`MANAGER_USER`, `USER1`, `USER2`).
  - **Seed Dataset:** 6 Items (`ItemID` 100–105, 1 discontinued), 5 Suppliers (`SupplierID` 100–104), 6 historical Shipments + 5 direct `USER2` Shipments (`ShipmentID` 1000+).
  - **Test & Scenario Coverage:** 11 SQL test/scenario files under `tests/` (including 5 negative/positive test cases in `test_register_shipment.sql`, 5 function assertions in `test_functions.sql`, 3-session blocking lab, 2-session deadlock lab) + 14 execution screenshots.
- **Key Engineering Highlights (Proof of Depth):**
  - **Pessimistic Concurrency Control (`SELECT ... FOR UPDATE`):** `REGISTER_SHIPMENT` acquires an explicit row-level lock on `Items` before checking `IsDiscontinued` and updating `StockQuantity`, preventing lost updates under concurrent shipment registrations.
  - **Multi-Session Concurrency & Deadlock Labs:** Dedicated 3-session blocking (`USER1`, `USER2`, `MANAGER_USER` querying `SYS.V_$SESSION`) and inverse-lock-order 2-session `ORA-00060` deadlock reproduction scripts prove deep mastery of Oracle locking internals.
  - **Least-Privilege RBAC & Grant Delegation:** Separates DBA, manager, schema owner (`USER1`), and restricted operator (`USER2`), explicitly demonstrating `WITH ADMIN OPTION` vs. `WITH GRANT OPTION` and why direct `INSERT` on `Shipments` diverges from transactional `REGISTER_SHIPMENT`.
  - **Deterministic Audit Trail:** `TRG_SHIPMENTS_AUDIT` captures both `INSERT` and `UPDATE` mutations automatically at the engine level regardless of whether DML came from `REGISTER_SHIPMENT` or direct SQL.
- **Existing Visual Assets Found:**
  - `Warehouse-Inventory-System/screenshots/additional_query/01_additional_supplier_query.png`
  - `Warehouse-Inventory-System/screenshots/alter_user_and_session/01_alter_user_and_session_info.png`
  - `Warehouse-Inventory-System/screenshots/blocking/01_blocking_active.png`
  - `Warehouse-Inventory-System/screenshots/blocking/02_blocking_resolved.png`
  - `Warehouse-Inventory-System/screenshots/cursor_reports/01_cursor_report_output.png`
  - `Warehouse-Inventory-System/screenshots/deadlock/01_deadlock_ora00060.png`
  - `Warehouse-Inventory-System/screenshots/functions/01_functions_test_output.png`
  - `Warehouse-Inventory-System/screenshots/procedures/01_register_shipment_test.png`
  - `Warehouse-Inventory-System/screenshots/tables_and_data/01_tables_and_sample_data.png`
  - `Warehouse-Inventory-System/screenshots/triggers/01_trigger_and_log_output.png`
  - `Warehouse-Inventory-System/screenshots/users_and_privileges/01_dba_privileges.png`
  - `Warehouse-Inventory-System/screenshots/users_and_privileges/02_user1_privileges_made.png`
  - `Warehouse-Inventory-System/screenshots/users_and_privileges/03_user2_grant_option.png`
  - `Warehouse-Inventory-System/screenshots/views/01_views_output.png`
- **Portfolio Interactive Showcase Recommendation (Technical Code & Concurrency Inspector Tabs):**
  1. **Tab 1 — Atomic PL/SQL Transaction (`REGISTER_SHIPMENT` + `TRG_SHIPMENTS_AUDIT`):** Highlight `SELECT ... FOR UPDATE`, custom `ORA-20001`–`ORA-20004` business-rule guards, and automatic `Shipments_LOG` trigger capture.
  2. **Tab 2 — Interactive Deadlock & Lock Monitor Timeline (`ORA-00060`):** Step-through comparison of Session 1 (`USER1`: `Shipments -> Items`) vs. Session 2 (`USER2`: `Items -> Shipments`) alongside `SYS.V_$SESSION` blocking monitor output and screenshot proof.
  3. **Tab 3 — Oracle RBAC Privilege Matrix:** Visual breakdown of `MANAGER_ROLE` -> `MANAGER_USER` -> `USER1` (`ADMIN OPTION`) -> `USER2` (`GRANT OPTION` on `Items`), paired with `05_privilege_verification.sql` outputs.
