import type { Project } from '@/types/content';

export const olistPipeline = {
  slug: 'olist-pipeline',
  tier: 'featured',
  title: {
    en: 'Retail Data Pipeline: Olist Warehouse & API',
    ar: 'مستودع بيانات Olist وواجهة REST API',
  },
  archetype: {
    en: 'Batch ETL · Airflow & REST Serving',
    ar: 'معالجة دفعية · Airflow و REST API',
  },
  rank: {
    recruiter: 4,
    client: 3,
  },
  lifecycle: ['ingest', 'process', 'store', 'model', 'serve'],
  framing: {
    recruiter: {
      question: {
        en: 'Why must a warehouse never refresh executive marts from a half-loaded staging layer across `99,441` orders?',
        ar: 'لماذا لا تُحدَّث جداول المستودع من مرحلة تحميل ناقصة عبر `99,441` طلب؟',
      },
      headline: {
        en: 'Two chained Airflow DAGs, 7 SQL quality gates, 12-table PostgreSQL warehouse & 12-endpoint Flask API',
        ar: 'سلسلة Airflow من DAGs مترابطة مع 7 فحوصات جودة SQL ومستودع PostgreSQL من 12 جدولاً و12 نقطة API',
      },
      summary: {
        en: 'Two chained `Airflow` DAGs transforming `99,441` Olist orders into a `12`-table `PostgreSQL` Star Schema with `7` `SQL` quality gates and `12` `Flask` endpoints, previously deployed on `Microsoft Azure`.',
        ar: 'مساران مترابطان في `Airflow` يحوّلان `99,441` طلب إلى مستودع `PostgreSQL` من `12` جدولاً مع `7` اختبارات جودة `SQL` و `12` نقطة `Flask API`، ونُشر سابقاً على `Microsoft Azure`.',
      },
      highlights: [
        {
          en: 'Decoupled 2-DAG Airflow orchestration (`staging_pipeline` → `dw_pipeline` via `TriggerDagRunOperator`, `*/5 * * * *` schedule, `7` total tasks) prevents warehouse races against partial loads.',
          ar: 'فصل جدولة `Airflow` إلى مسارين مترابطين عبر `TriggerDagRunOperator` (`7` مهام إجمالاً) يمنع بناء المستودع قبل اكتمال المرحلة الأولية.',
        },
        {
          en: 'Automated `task5_quality_checks` gate halts the DAG with `ValueError` if any of `7` SQL assertions detect empty tables, null keys, or negative prices.',
          ar: 'بوابة جودة آلية (`task5_quality_checks`) توقف التشغيل عبر `ValueError` إذا رصد أي من فحوصات `SQL` السبعة جداول فارغة أو مفاتيح مفقودة أو أسعاراً سالبة.',
        },
        {
          en: 'Pre-aggregates `5` serving marts (`agg_sales_daily`, `agg_sales_monthly`, `agg_inventory`, `agg_payment_methods`, `agg_reviews_monthly`) behind `12` Flask `GET` endpoints.',
          ar: 'إنشاء `5` جداول ملخصة مسبقاً تخدم `12` نقطة `Flask GET API` بسرعة عالية دون مسح جداول الحقائق في كل طلب.',
        },
      ],
      cardMetricIds: ['olist.orders', 'olist.dwTables'],
    },
    client: {
      question: {
        en: 'How do you turn `99,441` fragmented e-commerce orders into fast, reliable daily revenue and review dashboards?',
        ar: 'كيف تحوّل `99,441` طلب تجارة إلكترونية إلى لوحات إيرادات وتقييمات يومية سريعة؟',
      },
      headline: {
        en: 'End-to-end e-commerce warehouse, automated data hygiene, and 7-tab executive web dashboard',
        ar: 'مستودع متكامل للتجارة الإلكترونية مع تنظيف آلي للبيانات ولوحة ويب من 7 تبويبات',
      },
      summary: {
        en: 'Turns `8` raw e-commerce exports (`99,441` orders, `103,886` payments, `99,224` reviews) into a clean `PostgreSQL` warehouse feeding a `7`-tab dashboard via `12` REST endpoints; previously deployed on `Microsoft Azure`.',
        ar: 'يحوّل `8` ملفات تجارة إلكترونية (`99,441` طلب و `103,886` دفعة و `99,224` تقييم) إلى مستودع `PostgreSQL` يغذي لوحة من `7` تبويبات عبر `12` نقطة `REST`؛ نُشر سابقاً على `Microsoft Azure`.',
      },
      highlights: [
        {
          en: 'Cleans real-world data flaws automatically: fixes source typos (`lenght` → `length`), deduplicates reviews, translates Portuguese categories, and normalizes negative prices.',
          ar: 'معالجة تلقائية لأخطاء البيانات الواقعية: تصحيح أسماء الأعمدة وإزالة تكرار التقييمات وترجمة الفئات البرتغالية وتصحيح الأسعار السالبة.',
        },
        {
          en: '`7`-tab interactive dashboard (`Overview`, `Daily`, `Products`, `Payments`, `Reviews`, `Sellers`, `Sales Detail`) served by `12` pre-aggregated REST endpoints.',
          ar: 'لوحة تحكم تفاعلية من `7` تبويبات تغطي المبيعات والمنتجات والمدفوعات والتقييمات والبائعين عبر `12` نقطة `REST API`.',
        },
        {
          en: 'Previously deployed on Microsoft Azure (App Service + Azure PostgreSQL) with full Docker Compose local reproducibility (`4` services).',
          ar: 'نُشر سابقاً على `Microsoft Azure` (`App Service` و`Azure PostgreSQL`) مع إمكانية تشغيل محلية كاملة عبر `Docker Compose` (`4` خدمات).',
        },
      ],
      cardMetricIds: ['olist.orders', 'olist.apiEndpoints'],
    },
  },
  metrics: [
    {
      id: 'olist.orders',
      label: { en: 'Orders processed', ar: 'طلبات مسجّلة' },
      shortUnit: { en: 'orders', ar: 'طلب' },
      display: '99,441',
      value: 99441,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'retail-data-pipeline',
        quote: '99,441 orders, 112,650 order items, 103,886 payments, 99,224 reviews',
      },
    },
    {
      id: 'olist.orderItems',
      label: { en: 'Order line items', ar: 'بنود الطلبات' },
      display: '112,650',
      value: 112650,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'retail-data-pipeline',
        quote: '99,441 orders, 112,650 order items, 103,886 payments',
      },
    },
    {
      id: 'olist.dwTables',
      label: { en: 'Warehouse tables (dw)', ar: 'جداول المستودع (dw)' },
      display: '12',
      value: 12,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'retail-data-pipeline',
        quote: '12 `dw` tables (4 dims + 3 facts + 5 aggregates)',
      },
    },
    {
      id: 'olist.apiEndpoints',
      label: { en: 'Flask REST endpoints', ar: 'نقاط Flask API' },
      display: '12',
      value: 12,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'retail-data-pipeline',
        quote: '12 `GET` endpoints (`/api/sales`, `/api/products`, `/api/summary`',
      },
    },
    {
      id: 'olist.qualityAssertions',
      label: { en: 'Automated SQL quality assertions', ar: 'فحوصات جودة SQL آلية' },
      display: '7',
      value: 7,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'retail-data-pipeline',
        quote: '7 automated SQL assertions checking non-empty facts/dims and zero null keys or negative prices',
      },
    },
    {
      id: 'olist.airflowTasks',
      label: { en: 'Chained Airflow tasks (2 DAGs)', ar: 'مهام Airflow المترابطة (مساران)' },
      display: '7',
      value: 7,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'retail-data-pipeline',
        quote: '2 DAGs, 7 total tasks (`3` in `staging_pipeline`, `4` in `dw_pipeline`)',
      },
    },
    {
      id: 'olist.totalRevenueBrl',
      label: { en: 'Total revenue (BRL, pending M5-B CSV extraction)', ar: 'إجمالي الإيرادات بالريال البرازيلي (قيد الاستخراج في M5)' },
      display: 'Pending M5-B',
      format: 'brl',
      status: 'pending',
      evidence: {
        kind: 'extracted',
        script: 'scripts/data/extract_olist.py',
        output: 'src/content/extracted/olist-pipeline.json',
        reconciledWith: ['olist.orders', 'olist.orderItems'],
      },
    },
  ],
  stack: [
    {
      label: { en: 'ETL & Orchestration', ar: 'التكامل والجدولة' },
      items: ['Python 3.9+', 'pandas >= 2.0', 'SQLAlchemy >= 2.0', 'Apache Airflow 2.9.3 (LocalExecutor)'],
    },
    {
      label: { en: 'Warehouse & Cloud History', ar: 'المستودع والاستضافة' },
      items: ['PostgreSQL (staging & dw schemas)', 'Docker Compose (4 services)', 'Prior Azure App Service + Azure PostgreSQL'],
    },
    {
      label: { en: 'Serving & UI', ar: 'التقديم والواجهة' },
      items: ['Flask >= 3.0 (12 GET endpoints)', 'Chart.js 4.4.1 (7-tab dashboard)'],
    },
  ],
  engineeringHighlights: [
    {
      title: {
        en: 'Decoupled Two-DAG Orchestration',
        ar: 'جدولة مفصولة بمساري Airflow مترابطين',
      },
      body: {
        en: 'Separating `staging_pipeline` from `dw_pipeline` via `TriggerDagRunOperator` ensures warehouse dimension and fact builds never race against partial staging loads.',
        ar: 'فصل `staging_pipeline` عن `dw_pipeline` باستخدام `TriggerDagRunOperator` يضمن عدم بناء المستودع قبل اكتمال تحميل المرحلة الأولية.',
      },
      evidence: {
        kind: 'audit',
        section: 'retail-data-pipeline',
        quote:
          'Separating `staging_pipeline` from `dw_pipeline` via `TriggerDagRunOperator` guarantees warehouse dimension/fact builds never race against partial staging loads.',
      },
    },
    {
      title: {
        en: 'Automated SQL Data Quality Gate',
        ar: 'بوابة جودة بيانات آلية بـ SQL',
      },
      body: {
        en: '`quality_checks` executes `7` SQL assertions and halts the DAG with `ValueError` before refreshing aggregate marts if any fact/dimension table is empty or has null keys or negative prices.',
        ar: 'تنفّذ `quality_checks` سبعة اختبارات `SQL` وتوقف المسار بـ `ValueError` عند رصد أي جداول فارغة أو مفاتيح مفقودة أو أسعار سالبة.',
      },
      evidence: {
        kind: 'audit',
        section: 'retail-data-pipeline',
        quote:
          '`quality_checks` halts the DAG with `ValueError` before refreshing aggregate marts if any fact/dimension table is empty or contains null IDs or negative prices.',
      },
    },
    {
      title: {
        en: 'Pre-Aggregated Serving Layer',
        ar: 'طبقة تقديم مسبقة التجميع',
      },
      body: {
        en: 'Materializes `5` summary tables (`agg_sales_daily`, `agg_sales_monthly`, `agg_inventory`, `agg_payment_methods`, `agg_reviews_monthly`) so Flask endpoints avoid scanning `112,650` fact rows per chart request.',
        ar: 'تُنشئ `5` جداول ملخصة مسبقاً لتسريع استجابة واجهة `Flask` دون مسح `112,650` صف حقيقة مع كل رسم بياني.',
      },
      evidence: {
        kind: 'audit',
        section: 'retail-data-pipeline',
        quote:
          'Materializes 5 summary tables (`agg_sales_daily`, `agg_sales_monthly`, `agg_inventory`, `agg_payment_methods`, `agg_reviews_monthly`) so Flask endpoints return millisecond responses without scanning 112K+ fact rows per chart load.',
      },
    },
    {
      title: {
        en: 'Prior Microsoft Azure Deployment History',
        ar: 'تاريخ النشر السابق على Microsoft Azure',
      },
      body: {
        en: 'Previously deployed on Microsoft Azure (App Service + Azure PostgreSQL), with a `4`-service Docker Compose stack preserved in the repository for reproducible local execution.',
        ar: 'نُشر سابقاً على `Microsoft Azure` (`App Service` و`Azure PostgreSQL`)، مع الاحتفاظ بتكوين `Docker Compose` من `4` خدمات للتشغيل المحلي القابل للتكرار.',
      },
      evidence: {
        kind: 'resume',
        quote: 'Retail Data Pipeline (Olist): Previously deployed on Microsoft Azure (App Service + Azure PostgreSQL).',
      },
    },
  ],
  explorer: {
    kind: 'bi-sandbox',
    config: {
      currency: 'brl',
      scopeNote: {
        en: 'Verified Aggregate Mode: live audited views across `8` Olist source tables (`99,441` orders), `12` PostgreSQL `dw` warehouse tables, `2` chained Airflow DAGs (`7` SQL quality checks), and `12` Flask `GET` endpoints.',
        ar: 'وضع المجاميع الموثّقة: عروض تدقيق حية تغطي `8` جداول مصدرية لـ `Olist` (`99,441` طلب)، ومستودع `PostgreSQL dw` من `12` جدولاً، ومساري `Airflow` مترابطين (`7` فحوصات جودة `SQL`)، و`12` نقطة `Flask GET`.',
      },
      datasets: [
        {
          id: 'olist_entities',
          evidence: {
            kind: 'audit',
            section: 'retail-data-pipeline',
            quote: '99,441 orders, 112,650 order items, 103,886 payments, 99,224 reviews, 99,441 customers, 3,095 sellers, 32,951 products, 71 category translations',
          },
          rows: [
            { dims: { entity: 'order_items' }, measures: { rows: 112650 } },
            { dims: { entity: 'payments' }, measures: { rows: 103886 } },
            { dims: { entity: 'orders' }, measures: { rows: 99441 } },
            { dims: { entity: 'customers' }, measures: { rows: 99441 } },
            { dims: { entity: 'reviews' }, measures: { rows: 99224 } },
            { dims: { entity: 'products' }, measures: { rows: 32951 } },
            { dims: { entity: 'sellers' }, measures: { rows: 3095 } },
            { dims: { entity: 'cat_translations' }, measures: { rows: 71 } },
          ],
        },
        {
          id: 'olist_dw_layers',
          evidence: {
            kind: 'audit',
            section: 'retail-data-pipeline',
            quote: '12 `dw` tables (4 dims + 3 facts + 5 aggregates)',
          },
          rows: [
            { dims: { layer: 'Dimensions' }, measures: { tables: 4 } },
            { dims: { layer: 'Facts' }, measures: { tables: 3 } },
            { dims: { layer: 'Aggregates' }, measures: { tables: 5 } },
          ],
        },
      ],
      dimensions: [
        {
          key: 'layer',
          label: { en: 'Warehouse layer', ar: 'طبقة المستودع' },
          control: 'multiselect',
          options: [
            { id: 'Dimensions', label: { en: 'Dimensions (4)', ar: 'الأبعاد (4)' } },
            { id: 'Facts', label: { en: 'Facts (3)', ar: 'الحقائق (3)' } },
            { id: 'Aggregates', label: { en: 'Aggregates (5)', ar: 'الملخصات (5)' } },
          ],
          defaultSelected: [],
        },
      ],
      kpis: [
        {
          id: 'olist.kpi.orders',
          label: { en: 'Orders processed', ar: 'الطلبات المعالَجة' },
          datasetId: 'olist_entities',
          spec: { kind: 'static', metricId: 'olist.orders' },
          format: 'count',
        },
        {
          id: 'olist.kpi.items',
          label: { en: 'Order line items', ar: 'بنود الطلبات' },
          datasetId: 'olist_entities',
          spec: { kind: 'static', metricId: 'olist.orderItems' },
          format: 'count',
        },
        {
          id: 'olist.kpi.dwTables',
          label: { en: 'Selected dw tables', ar: 'جداول dw المختارة' },
          datasetId: 'olist_dw_layers',
          spec: { kind: 'sum', measure: 'tables' },
          format: 'count',
        },
        {
          id: 'olist.kpi.endpoints',
          label: { en: 'Flask GET endpoints', ar: 'نقاط Flask GET' },
          datasetId: 'olist_entities',
          spec: { kind: 'static', metricId: 'olist.apiEndpoints' },
          format: 'count',
        },
      ],
      charts: [
        {
          id: 'olist.chart.entities',
          kind: 'bar-h',
          title: {
            en: 'Audited Source Entity Row Volumes (8 Olist Tables)',
            ar: 'أحجام صفوف الجداول المصدرية الموثّقة (8 جداول Olist)',
          },
          datasetId: 'olist_entities',
          groupBy: 'entity',
          measures: ['rows'],
          respondsTo: [],
          note: {
            en: 'All `8` raw Olist CSV entities staged via `pandas.to_sql` before PostgreSQL deduplication and category translation.',
            ar: 'جميع ملفات `Olist` الثمانية تُحمّل إلى `staging.*` عبر `pandas.to_sql` قبل إزالة التكرار وترجمة الفئات.',
          },
        },
        {
          id: 'olist.chart.dwLayers',
          kind: 'bar',
          title: {
            en: 'PostgreSQL dw Schema Composition (12 Tables)',
            ar: 'تكوين مخطط المستودع dw في PostgreSQL (12 جدولاً)',
          },
          datasetId: 'olist_dw_layers',
          groupBy: 'layer',
          measures: ['tables'],
          respondsTo: ['layer'],
          note: {
            en: '`4` dimensions (`dim_customers`, `dim_products`, `dim_sellers`, `dim_date`), `3` facts, and `5` pre-aggregated serving marts.',
            ar: '`4` جداول أبعاد، و`3` جداول حقائق، و`5` جداول ملخصات مسبقة لتسريع استعلامات `Flask`.',
          },
        },
      ],
      dagStrip: {
        schedule: '*/5 * * * * · Airflow 2.9.3 (LocalExecutor)',
        linkLabel: 'TriggerDagRunOperator -> dw_pipeline',
        dags: [
          {
            id: 'staging_pipeline',
            tasks: ['load_raw_to_staging', 'clean_transform_staging', 'trigger_dw_pipeline'],
          },
          {
            id: 'dw_pipeline',
            tasks: [
              'build_dimensions',
              'build_fact_table',
              'quality_checks (7 SQL assertions)',
              'refresh_aggregates',
            ],
          },
        ],
      },
      endpointGroups: [
        { tab: 'Overview & Sales', endpoints: ['/api/summary', '/api/sales', '/api/region'] },
        { tab: 'Daily & Sellers', endpoints: ['/api/daily', '/api/sellers'] },
        { tab: 'Products', endpoints: ['/api/products', '/api/top_products'] },
        { tab: 'Payments', endpoints: ['/api/payments', '/api/payments/installments'] },
        { tab: 'Reviews', endpoints: ['/api/reviews', '/api/reviews/scores', '/api/reviews/comments'] },
      ],
    },
  },
  cardVisual: 'screenshot',
  gallery: [
    {
      assetId: 'olist-pipeline/dashboard_overview',
      caption: {
        en: 'Olist Chart.js dashboard — Overview tab served live from pre-aggregated PostgreSQL marts.',
        ar: 'لوحة Olist بـ Chart.js — تبويب النظرة العامة المغذّى من جداول الملخصات في PostgreSQL.',
      },
      sourcePath: 'retail-data-pipeline/docs/screenshots/dashboard_overview.jpg',
      role: 'cover',
      surface: 'dark',
      priority: 'P1',
    },
    {
      assetId: 'olist-pipeline/airflow_dags',
      caption: {
        en: 'Apache Airflow 2.9.3 UI displaying chained staging_pipeline and dw_pipeline DAG runs.',
        ar: 'واجهة Apache Airflow 2.9.3 تعرض المسارين المترابطين staging_pipeline وdw_pipeline.',
      },
      sourcePath: 'retail-data-pipeline/docs/screenshots/airflow_dags.jpg',
      role: 'gallery',
      surface: 'light',
      priority: 'P1',
    },
    {
      assetId: 'olist-pipeline/erd_preview',
      caption: {
        en: 'PostgreSQL dw Star Schema entity-relationship diagram (4 dimensions, 3 facts, 5 aggregates).',
        ar: 'مخطط العلاقات ERD لمستودع PostgreSQL dw (4 أبعاد و3 حقائق و5 ملخصات).',
      },
      sourcePath: 'retail-data-pipeline/docs/screenshots/erd_preview.jpg',
      role: 'gallery',
      surface: 'light',
      priority: 'P1',
    },
    {
      assetId: 'olist-pipeline/dashboard_products',
      caption: {
        en: 'Products tab displaying translated English categories and HASHTEXT stock-status breakdown.',
        ar: 'تبويب المنتجات يعرض الفئات المترجمة وحالة المخزون.',
      },
      sourcePath: 'retail-data-pipeline/docs/screenshots/dashboard_products.jpg',
      role: 'gallery',
      surface: 'dark',
      priority: 'P1',
    },
    {
      assetId: 'olist-pipeline/dashboard_payments',
      caption: {
        en: 'Payments tab analyzing payment methods and installment distributions across 103,886 payments.',
        ar: 'تبويب المدفوعات يحلل وسائل الدفع وتوزيع الأقساط عبر 103,886 عملية دفع.',
      },
      sourcePath: 'retail-data-pipeline/docs/screenshots/dashboard_payments.jpg',
      role: 'gallery',
      surface: 'dark',
      priority: 'P2',
    },
    {
      assetId: 'olist-pipeline/dashboard_reviews',
      caption: {
        en: 'Reviews tab tracking 1–5 review scores and monthly sentiment trends across 99,224 reviews.',
        ar: 'تبويب التقييمات يتتبع درجات التقييم من 1 إلى 5 والاتجاهات الشهرية عبر 99,224 تقييماً.',
      },
      sourcePath: 'retail-data-pipeline/docs/screenshots/dashboard_reviews.jpg',
      role: 'gallery',
      surface: 'dark',
      priority: 'P2',
    },
  ],
  docs: [
    {
      label: { en: 'Download Star Schema ERD (PDF)', ar: 'تحميل مخطط ERD الكامل (PDF)' },
      href: '/docs/olist-erd.pdf',
    },
  ],
  assistantHints: {
    triggers: {
      en: ['olist', 'retail', 'ecommerce', 'airflow', 'flask', 'rest api', 'postgresql', 'azure', 'chart.js'],
      ar: ['أوليست', 'تجارة', 'إيرفلو', 'فلاسك', 'بوستجرس', 'أزور'],
    },
  },
} as const satisfies Project;
