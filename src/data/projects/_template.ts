/**
 * 2-MINUTE PROJECT BOILERPLATE (`_template.ts`)
 * ---------------------------------------------------------------------------
 * How to add a new project without touching ANY UI, Command Palette, or Assistant code:
 *   1. Copy this file to `src/data/projects/<your-slug>.ts`.
 *   2. Fill in the bilingual EN/AR strings, verified metrics (use `kind: 'attested'`
 *      with a real `source` note/URL for new post-launch projects), and pick one of
 *      the 5 strict `explorer` discriminated union variants below.
 *   3. Import and append it to `PROJECTS` in `src/data/projects/index.ts`.
 *   4. (Optional) Add repo / Power BI embed URLs under `<your-slug>` in `src/config/links.ts`.
 *   5. Run `npm run check` (`typecheck`, `lint`, `check:rtl`, `check:lines`, `verify:claims`, `test`, `build`).
 *
 * NOTE: This template is intentionally NOT imported in `src/data/projects/index.ts`,
 * yet stays type-checked by `tsc --noEmit` on every build.
 */
import type { Project, ProjectExplorer } from '@/types/content';

// Reference examples of all 5 supported ProjectExplorer discriminated union kinds:
export const EXPLORER_VARIANTS_REFERENCE: readonly ProjectExplorer[] = [
  { kind: 'none' },
  {
    kind: 'tech-tabs',
    tabs: [
      {
        id: 'sql-model',
        label: { en: 'SQL Model', ar: 'نموذج SQL' },
        summary: {
          en: 'Inspect key warehouse SQL and verified runtime facts.',
          ar: 'استعراض استعلامات SQL والحقائق الموثقة.',
        },
        blocks: [
          {
            kind: 'code',
            language: 'sql',
            code: 'SELECT order_date, SUM(net_amount) AS revenue FROM dw.fact_orders GROUP BY 1;',
          },
          {
            kind: 'facts',
            facts: [
              {
                label: { en: 'Refresh cadence', ar: 'دورية التحديث' },
                value: 'Hourly',
                evidence: { kind: 'attested', source: 'Project README — Architecture' },
              },
            ],
          },
          {
            kind: 'notes',
            body: {
              en: 'Partitioned by `order_date` with idempotent merge upserts.',
              ar: 'مقسّم حسب `order_date` مع تحديثات دمج متكررة آمنة.',
            },
          },
        ],
      },
    ],
  },
  {
    kind: 'pipeline',
    graph: {
      id: 'template-project',
      nodes: [],
      edges: [],
      defaultSelected: '',
    },
  },
  {
    kind: 'bi-sandbox',
    config: {
      currency: 'usd',
      datasets: [],
      dimensions: [],
      kpis: [],
      charts: [],
    },
  },
  {
    kind: 'concurrency-lab',
    lab: {
      deadlock: { sessions: [], steps: [] },
      blocking: { sessions: [], steps: [] },
      seedItems: [],
      seedSupplierIds: [],
      grants: [],
      snippets: {},
    },
  },
] as const;

export const templateProject = {
  slug: 'your-project-slug',
  tier: 'featured', // 'featured' | 'spotlight'
  title: {
    en: 'Project Title — Clear Domain Outcome',
    ar: 'عنوان المشروع — النتيجة الهندسية أو التحليلية',
  },
  archetype: {
    en: 'Batch Lakehouse · dbt & Snowflake Modeling',
    ar: 'بحيرة بيانات دفعية · نمذجة dbt و Snowflake',
  },
  period: {
    en: 'Month YYYY – Month YYYY',
    ar: 'شهر YYYY – شهر YYYY',
  },
  rank: {
    recruiter: 6,
    client: 6,
  },
  lifecycle: ['ingest', 'process', 'store', 'model', 'serve'],
  framing: {
    recruiter: {
      question: {
        en: 'What core engineering problem does this pipeline solve?',
        ar: 'ما المشكلة الهندسية الأساسية التي يحلها هذا النظام؟',
      },
      headline: {
        en: 'Concise engineering architecture headline',
        ar: 'عنوان مختصر يوضح العمق الهندسي للمشروع',
      },
      summary: {
        en: 'Two sentences describing data volume, orchestration, quality gates, and storage.',
        ar: 'جملتان تصفان حجم البيانات والجدولة وبوابات الجودة والتخزين.',
      },
      highlights: [
        {
          en: 'Verified engineering highlight #1 with `inline_identifier`.',
          ar: 'نقطة تميّز هندسية موثقة مع `inline_identifier`.',
        },
      ],
      cardMetricIds: ['template.rows', 'template.latency'],
    },
    client: {
      question: {
        en: 'What business decision does this dashboard or warehouse unlock?',
        ar: 'ما القرار التجاري الذي تتيحه هذه اللوحة أو هذا المستودع؟',
      },
      headline: {
        en: 'Concise executive & business delivery headline',
        ar: 'عنوان مختصر يوضح القيمة التنفيذية للعميل',
      },
      summary: {
        en: 'Two sentences describing the decision impact, data reliability, and reporting output.',
        ar: 'جملتان تصفان الأثر التجاري وموثوقية البيانات ولوحة التقارير.',
      },
      highlights: [
        {
          en: 'Verified client delivery outcome #1.',
          ar: 'نتيجة عمل موثقة للعميل.',
        },
      ],
      cardMetricIds: ['template.rows', 'template.latency'],
    },
  },
  metrics: [
    {
      id: 'template.rows',
      label: { en: 'Rows processed', ar: 'الصفوف المعالجة' },
      shortUnit: { en: 'rows', ar: 'صف' },
      display: '1,000,000',
      value: 1000000,
      format: 'count',
      evidence: {
        kind: 'attested',
        source: 'GitHub README — verified benchmark table',
      },
    },
    {
      id: 'template.latency',
      label: { en: 'Pipeline SLA', ar: 'زمن استجابة الخط' },
      display: '5m',
      format: 'duration',
      evidence: {
        kind: 'attested',
        source: 'GitHub README — Airflow SLA monitor',
      },
    },
  ],
  stack: [
    {
      label: { en: 'Data Stack', ar: 'التقنيات المستخدمة' },
      items: ['Python', 'SQL', 'Airflow'],
    },
  ],
  engineeringHighlights: [
    {
      title: { en: 'Key Engineering Pattern', ar: 'نمط هندسي رئيسي' },
      body: {
        en: 'Concise explanation of the core reliability or modeling pattern.',
        ar: 'شرح موجز لنمط الموثوقية أو النمذجة الرئيسي.',
      },
      evidence: {
        kind: 'attested',
        source: 'GitHub README — Architecture section',
      },
    },
  ],
  explorer: { kind: 'none' },
  cardVisual: 'kpi', // 'schematic' | 'screenshot' | 'kpi'
  // Optional: add curated WebP plates with `surface: 'light' | 'dark'` & `priority: 'P1' | 'P2'`
  gallery: [],
  // Optional: project-specific Tufte margin sidenotes per audience mode
  sidenote: {
    recruiter: {
      en: 'Optional technical method note shown in the chapter margin rail.',
      ar: 'ملاحظة منهجية تقنية اختيارية تظهر في هامش الفصل.',
    },
    client: {
      en: 'Optional plain-language clarification shown in Client mode.',
      ar: 'توضيح مبسط اختياري يظهر في وضع العملاء.',
    },
  },
  assistantHints: {
    triggers: {
      en: ['keyword1', 'keyword2'],
      ar: ['كلمة1', 'كلمة2'],
    },
  },
} as const satisfies Project;
