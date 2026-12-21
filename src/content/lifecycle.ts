import type { LifecycleStageSpec } from '@/types/content';

export const LIFECYCLE_STAGES = [
  {
    id: 'ingest',
    label: {
      en: 'Ingest',
      ar: 'الاستيعاب',
    },
    summary: {
      en: 'Replay producers, `Kafka KRaft` topics, `Apache NiFi` REST-deployed schema gates, and reproducible batch staging loads.',
      ar: 'منتجو البث وموضوعات `Kafka KRaft` وبوابات تحقق `Apache NiFi` وتحميل المراحل الأولية للبيانات الدفعية.',
    },
  },
  {
    id: 'process',
    label: {
      en: 'Process',
      ar: 'المعالجة',
    },
    summary: {
      en: '`Spark Structured Streaming` watermarks, `SSIS` zero-drop transforms, chained `Airflow` DAGs, and `SQL` quality assertions.',
      ar: 'معالجة البث في `Spark` بحدود زمنية، وتحويلات `SSIS` بدون فقدان، وسلاسل `Airflow DAGs` مع فحوصات جودة `SQL` آلية.',
    },
  },
  {
    id: 'store',
    label: {
      en: 'Store',
      ar: 'التخزين',
    },
    summary: {
      en: '`HDFS Parquet` lakes, `PostGIS` spatial tables, `PostgreSQL`/`SQL Server`/`Azure SQL` warehouses, and `Oracle` row-locking internals.',
      ar: 'بحيرات `HDFS Parquet` وقواعد `PostGIS` الجغرافية ومستودعات `PostgreSQL` و`SQL Server` و`Azure SQL` وأقفال `Oracle`.',
    },
  },
  {
    id: 'model',
    label: {
      en: 'Model',
      ar: 'النمذجة',
    },
    summary: {
      en: '`Star Schema` dimensions & facts, pre-aggregated serving marts, `DAX` risk & cohort logic, and leak-free ML feature sets.',
      ar: 'نماذج `Star Schema` وجداول الحقائق والأبعاد والملخصات المسبقة وحسابات `DAX` وميزات تعلم آلي خالية من التسرب.',
    },
  },
  {
    id: 'serve',
    label: {
      en: 'Serve',
      ar: 'التقديم والعرض',
    },
    summary: {
      en: '`Power BI` executive suites, `Apache Superset` geospatial maps, `Streamlit` live command centers, and `Flask` REST APIs.',
      ar: 'لوحات `Power BI` التنفيذية وخرائط `Apache Superset` ومراكز القيادة الحية في `Streamlit` وواجهات `Flask REST API`.',
    },
  },
] as const satisfies readonly LifecycleStageSpec[];
