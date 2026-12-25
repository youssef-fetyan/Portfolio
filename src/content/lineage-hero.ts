import type { Evidence } from '@/types/content';

export type LineageColumn = 0 | 1 | 2 | 3;

export interface LineageTelemetryItem {
  readonly label: string;
  readonly value: string;
  readonly tone?: 'default' | 'verified' | 'danger';
}

export interface LineageNode {
  readonly id: string;
  readonly column: LineageColumn;
  readonly badge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly projectSlug: string;
  readonly inspectorTitle: string;
  readonly sourceLabel: string;
  readonly telemetry: readonly [LineageTelemetryItem, LineageTelemetryItem, LineageTelemetryItem];
  readonly activePaths: readonly string[];
  readonly evidence: Evidence;
}

export const LINEAGE_STAGE_HEADERS = [
  '01 · Sources & Ingest',
  '02 · Stream & Orchestrate',
  '03 · Compute & Storage',
  '04 · Serving & BI',
] as const;

/**
 * Base orthogonal SVG connectors between the 4 columns of the 1136×276 canvas.
 * Col 0: 0..260 | Col 1: 292..552 | Col 2: 584..844 | Col 3: 876..1136
 */
export const LINEAGE_BASE_PATHS: readonly string[] = [
  'M 260 42 H 276 V 84 H 292',
  'M 260 138 H 276 V 84 H 292',
  'M 260 234 H 276 V 192 H 292',
  'M 552 84 H 584',
  'M 552 192 H 568 V 84 H 584',
  'M 552 192 H 584',
  'M 844 84 H 860 V 192 H 876',
  'M 844 192 H 860 V 84 H 876',
  'M 844 192 H 876',
] as const;

export const DEFAULT_LINEAGE_NODE_ID = 'spark';

export const LINEAGE_NODES: readonly LineageNode[] = [
  {
    id: 'ais',
    column: 0,
    badge: 'source · maritime',
    title: 'NOAA AIS Archive',
    subtitle: '~46.5M pings · ~18 GB',
    projectSlug: 'maritime-lambda',
    inspectorTitle: 'NOAA AIS Archive · Smart Maritime Vessel Traffic Platform',
    sourceLabel: 'PROJECTS_AUDIT.md · maritime-vessel-traffic-platform',
    telemetry: [
      { label: 'Volume', value: '~46.5M pings' },
      { label: 'Archive', value: '~18 GB raw' },
      { label: 'Serializer', value: 'orjson + lz4', tone: 'verified' },
    ],
    activePaths: ['M 260 42 H 276 V 84 H 292', 'M 552 84 H 584'],
    evidence: {
      kind: 'audit',
      section: 'maritime-vessel-traffic-platform-main',
      quote: '~46.5M AIS vessel positions (~18 GB uncompressed)',
    },
  },
  {
    id: 'nifi',
    column: 0,
    badge: 'gate · clinic',
    title: 'Apache NiFi + Groovy',
    subtitle: 'REST schema gate · DLQ',
    projectSlug: 'clinic-queue',
    inspectorTitle: 'Apache NiFi 2.10 + Groovy · Clinic & Pharmacy Queue',
    sourceLabel: 'PROJECTS_AUDIT.md · clinic-pharmacy-queue',
    telemetry: [
      { label: 'Validation', value: 'Groovy schema' },
      { label: 'Routing', value: 'Clean + DLQ' },
      { label: 'Deployment', value: 'REST API', tone: 'verified' },
    ],
    activePaths: ['M 260 138 H 276 V 84 H 292', 'M 552 84 H 584'],
    evidence: {
      kind: 'audit',
      section: 'big data project',
      quote: 'Apache NiFi 2.10.0',
    },
  },
  {
    id: 'staging',
    column: 0,
    badge: 'batch · retail & bank',
    title: 'Audited Staging Loads',
    subtitle: '170,078 rows · 99,441 orders',
    projectSlug: 'customer-retention',
    inspectorTitle: 'Audited Staging Loads · RetailBI, Olist & Bank Loan',
    sourceLabel: 'PROJECTS_AUDIT.md & resume-source.ts',
    telemetry: [
      { label: 'RetailBI', value: '170,078 lines' },
      { label: 'Olist', value: '99,441 orders' },
      { label: 'Bank Loan', value: '38,600+ loans', tone: 'verified' },
    ],
    activePaths: ['M 260 234 H 276 V 192 H 292', 'M 552 192 H 584'],
    evidence: {
      kind: 'audit',
      section: 'BI Project',
      quote: '170,078 staged invoice lines -> 165,479 valid `FactSales` rows',
    },
  },
  {
    id: 'kafka',
    column: 1,
    badge: 'stream · broker',
    title: 'Apache Kafka KRaft',
    subtitle: '6 topics × 3 partitions',
    projectSlug: 'clinic-queue',
    inspectorTitle: 'Apache Kafka 3.9 KRaft · Maritime & Clinic Event Backbone',
    sourceLabel: 'PROJECTS_AUDIT.md · clinic-pharmacy-queue',
    telemetry: [
      { label: 'Topology', value: '6 topics × 3' },
      { label: 'Spark Trigger', value: '3 seconds' },
      { label: 'Architecture', value: 'KRaft (no ZK)', tone: 'verified' },
    ],
    activePaths: [
      'M 260 42 H 276 V 84 H 292',
      'M 260 138 H 276 V 84 H 292',
      'M 552 84 H 584',
    ],
    evidence: {
      kind: 'audit',
      section: 'big data project',
      quote: '6 topics × 3 partitions',
    },
  },
  {
    id: 'airflow',
    column: 1,
    badge: 'orchestrate · DAGs',
    title: 'Apache Airflow 2.9',
    subtitle: '2 chained DAGs · 7 SQL gates',
    projectSlug: 'olist-pipeline',
    inspectorTitle: 'Apache Airflow 2.9.3 · Olist, Maritime ML & Bank Loan',
    sourceLabel: 'PROJECTS_AUDIT.md · retail-data-pipeline',
    telemetry: [
      { label: 'Orchestration', value: '2 chained DAGs' },
      { label: 'Schedule', value: '*/5 * * * *' },
      { label: 'Quality Gate', value: '7 SQL checks', tone: 'verified' },
    ],
    activePaths: [
      'M 260 234 H 276 V 192 H 292',
      'M 552 192 H 568 V 84 H 584',
      'M 552 192 H 584',
    ],
    evidence: {
      kind: 'audit',
      section: 'retail-data-pipeline',
      quote: '2 DAGs, 7 total tasks (`3` in `staging_pipeline`, `4` in `dw_pipeline`)',
    },
  },
  {
    id: 'spark',
    column: 2,
    badge: 'compute · lambda',
    title: 'Spark + PostGIS / HDFS',
    subtitle: '18 services · 14 spatial tables',
    projectSlug: 'maritime-lambda',
    inspectorTitle: 'Spark + PostGIS / HDFS · Smart Maritime Lambda Platform',
    sourceLabel: 'PROJECTS_AUDIT.md · maritime-vessel-traffic-platform',
    telemetry: [
      { label: 'Volume', value: '~46.5M pings' },
      { label: 'Topology', value: '18 services' },
      { label: 'Spatial Sink', value: '14 PostGIS tables', tone: 'verified' },
    ],
    activePaths: ['M 552 84 H 584', 'M 844 84 H 860 V 192 H 876'],
    evidence: {
      kind: 'audit',
      section: 'maritime-vessel-traffic-platform-main',
      quote: '18 Docker Compose services',
    },
  },
  {
    id: 'warehouses',
    column: 2,
    badge: 'warehouse · internals',
    title: 'SQL Server · Azure · Oracle',
    subtitle: '0 silent drops · ORA-00060',
    projectSlug: 'oracle-concurrency-lab',
    inspectorTitle: 'SQL Server · Azure SQL · Oracle PL/SQL Concurrency Lab',
    sourceLabel: 'PROJECTS_AUDIT.md · BI Project & Oracle Lab',
    telemetry: [
      { label: 'Valid Facts', value: '165,479 rows' },
      { label: 'Audited Rejects', value: '4,599 coded', tone: 'danger' },
      { label: 'Oracle Lab', value: 'ORA-00060 · 15 rules', tone: 'verified' },
    ],
    activePaths: [
      'M 552 192 H 584',
      'M 844 192 H 860 V 84 H 876',
      'M 844 192 H 876',
    ],
    evidence: {
      kind: 'audit',
      section: 'BI Project',
      quote: '4,599 rejected rows (`CXL`: 2,948, `NON_MERCH`: 699, `QTY_NONPOS`: 556, `PRICE_NONPOS`: 396',
    },
  },
  {
    id: 'powerbi',
    column: 3,
    badge: 'serving · executive BI',
    title: 'Power BI & DAX Models',
    subtitle: '£3,302,897.96 · $435.8M',
    projectSlug: 'customer-retention',
    inspectorTitle: 'Power BI Executive Suites · Customer Retention & Bank Loan',
    sourceLabel: 'PROJECTS_AUDIT.md & resume-source.ts',
    telemetry: [
      { label: 'Retail Sales', value: '£3,302,897.96' },
      { label: 'Loan Capital', value: '$435.8M funded' },
      { label: 'Reconciliation', value: '±£0.01 (10 SQL)', tone: 'verified' },
    ],
    activePaths: ['M 844 192 H 860 V 84 H 876'],
    evidence: {
      kind: 'audit',
      section: 'BI Project',
      quote: 'Total Store Sales `£3,302,897.96`',
    },
  },
  {
    id: 'serving',
    column: 3,
    badge: 'serving · live & API',
    title: 'Superset · Streamlit · Flask',
    subtitle: '12 endpoints · 5.0s SLA',
    projectSlug: 'olist-pipeline',
    inspectorTitle: 'Superset · Streamlit · Flask REST API Serving Layer',
    sourceLabel: 'PROJECTS_AUDIT.md · Olist, Clinic & Maritime',
    telemetry: [
      { label: 'Flask API', value: '12 GET endpoints' },
      { label: 'Clinic SLA', value: '5.0s sweeper' },
      { label: 'Olist Marts', value: '5 pre-agg tables', tone: 'verified' },
    ],
    activePaths: ['M 844 84 H 860 V 192 H 876', 'M 844 192 H 876'],
    evidence: {
      kind: 'audit',
      section: 'retail-data-pipeline',
      quote: '12 `GET` endpoints (`/api/sales`, `/api/products`, `/api/summary`',
    },
  },
] as const;
