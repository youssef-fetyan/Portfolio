import type { LocalizedString } from '@/types/app';
import type { LifecycleStage, Project } from '@/types/content';

export interface ClientService {
  readonly id: string;
  readonly title: LocalizedString;
  readonly summary: LocalizedString;
  /**
   * Pure registry predicate (zero hardcoded slugs) used to pair each service
   * with real audited projects from `PROJECTS`.
   */
  readonly matchesProject: (project: Project) => boolean;
}

function hasStackKeyword(project: Project, keyword: string): boolean {
  const needle = keyword.toLowerCase();
  return project.stack.some((group) =>
    group.items.some((item) => item.toLowerCase().includes(needle)),
  );
}

function coversAllStages(project: Project, stages: readonly LifecycleStage[]): boolean {
  return stages.every((stage) => project.lifecycle.includes(stage));
}

export const CLIENT_SERVICES: readonly ClientService[] = [
  {
    id: 'powerbi-dashboards',
    title: {
      en: 'Power BI & DAX Reporting',
      ar: 'لوحات `Power BI` ومقاييس `DAX`',
    },
    summary: {
      en: 'Cohort retention matrices, credit risk views, and clean `DAX` KPIs built directly on reconciled numbers.',
      ar: 'تقارير ولاء العملاء ومخاطر المحافظ ومؤشرات `DAX` مبنية على أرقام مطابقة بدقة دون تزييف أو أصفار مضللة.',
    },
    matchesProject: (project) =>
      project.tier === 'featured' && hasStackKeyword(project, 'power bi'),
  },
  {
    id: 'audited-warehouses',
    title: {
      en: 'SQL Data Warehouses',
      ar: 'مستودعات بيانات `SQL`',
    },
    summary: {
      en: '`Star Schema` models on `SQL Server`, `Azure SQL`, and `PostgreSQL` with strict row accounting and automated `SQL` checks.',
      ar: 'تصميم `Star Schema` على `SQL Server` و `Azure SQL` و `PostgreSQL` مع مطابقة كاملة لعدد الصفوف واختبارات جودة آلية.',
    },
    matchesProject: (project) =>
      project.tier === 'featured' && coversAllStages(project, ['store', 'model', 'serve']),
  },
  {
    id: 'etl-data-hygiene',
    title: {
      en: 'Automated ETL Pipelines',
      ar: 'خطوط `ETL` وتنظيف البيانات',
    },
    summary: {
      en: 'Repeatable `SSIS`, `Airflow`, and `Python` pipelines that quarantine bad records instead of silently dropping revenue.',
      ar: 'خطوط `SSIS` و `Airflow` و `Python` تعزل السجلات التالفة في جداول مراجعة منفصلة بدلاً من ضياعها أثناء التحميل.',
    },
    matchesProject: (project) =>
      project.tier === 'featured' && coversAllStages(project, ['ingest', 'process', 'store']),
  },
];
