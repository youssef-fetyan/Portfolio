import type { LocalizedString } from '@/types/app';

export interface SkillStageGroup {
  readonly id: 'ingest' | 'process' | 'store' | 'orchestrate' | 'serve' | 'bi';
  readonly label: LocalizedString;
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
    skills: ['Apache Kafka (KRaft)', 'Apache NiFi', 'Python'],
  },
  {
    id: 'process',
    label: { en: 'Process', ar: 'المعالجة' },
    skills: ['Apache Spark / PySpark', 'SSIS', 'pandas', 'SQLAlchemy'],
  },
  {
    id: 'store',
    label: { en: 'Store', ar: 'التخزين' },
    skills: ['PostgreSQL / PostGIS', 'SQL Server', 'Azure SQL', 'Oracle PL/SQL', 'Hadoop HDFS'],
  },
  {
    id: 'orchestrate',
    label: { en: 'Orchestrate', ar: 'التنسيق' },
    skills: ['Apache Airflow', 'Docker Compose', 'Azure Data Factory'],
  },
  {
    id: 'serve',
    label: { en: 'Serve', ar: 'التقديم' },
    skills: ['Star Schema', 'Flask REST API', 'Streamlit', 'Chart.js'],
  },
  {
    id: 'bi',
    label: { en: 'BI', ar: 'ذكاء الأعمال' },
    skills: ['Power BI', 'DAX', 'Apache Superset', 'Plotly'],
  },
] as const;
