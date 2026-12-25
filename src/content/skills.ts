import type { LocalizedString } from '@/types/app';

export interface SkillStageGroup {
  readonly id: 'ingest' | 'process' | 'store' | 'orchestrate' | 'serve' | 'bi';
  readonly label: LocalizedString;
  readonly summary: string;
  readonly skills: readonly string[];
}

/**
 * Verified technologies grounded strictly in `src/content/profile.ts` and `src/data/projects/*.ts`.
 * Verified mechanically by `src/content/__tests__/home-data.test.ts`.
 */
export const SKILLS_BY_STAGE: readonly SkillStageGroup[] = [
  {
    id: 'ingest',
    label: { en: 'Ingest', ar: 'الاستيعاب' },
    summary: 'Schema-validated event streams, Groovy gates, DLQ routing, and replay producers.',
    skills: ['Apache Kafka (KRaft)', 'Apache NiFi', 'Python'],
  },
  {
    id: 'process',
    label: { en: 'Process', ar: 'المعالجة' },
    summary: 'Watermarked streaming micro-batches and zero-drop ETL transformations.',
    skills: ['Apache Spark / PySpark', 'SSIS', 'pandas', 'SQLAlchemy'],
  },
  {
    id: 'store',
    label: { en: 'Store', ar: 'التخزين' },
    summary: 'Spatial tables, Star Schema warehouses, HDFS Parquet lakes, and Oracle row locks.',
    skills: ['PostgreSQL / PostGIS', 'SQL Server', 'Azure SQL', 'Oracle PL/SQL', 'Hadoop HDFS'],
  },
  {
    id: 'orchestrate',
    label: { en: 'Orchestrate', ar: 'التنسيق' },
    summary: 'Chained Airflow DAGs with automated SQL quality gates halting partial refreshes.',
    skills: ['Apache Airflow', 'Docker Compose', 'Azure Data Factory'],
  },
  {
    id: 'serve',
    label: { en: 'Serve', ar: 'التقديم' },
    summary: 'Pre-aggregated serving marts, live operational apps, and REST endpoints.',
    skills: ['Star Schema', 'Flask REST API', 'Streamlit', 'Chart.js'],
  },
  {
    id: 'bi',
    label: { en: 'BI', ar: 'ذكاء الأعمال' },
    summary: 'Reconciled executive dashboards, DAX financial/cohort models, and geospatial maps.',
    skills: ['Power BI', 'DAX', 'Apache Superset', 'Plotly'],
  },
] as const;
