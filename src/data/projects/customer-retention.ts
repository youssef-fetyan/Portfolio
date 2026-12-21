import { CUSTOMER_RETENTION_EXTRACTED_DATASETS } from '@/content/extracted/customer-retention';
import type { Project } from '@/types/content';

export const customerRetention = {
  slug: 'customer-retention',
  tier: 'featured',
  title: {
    en: 'Beyond the First Purchase: Customer Retention BI & ML',
    ar: 'تحليل ولاء العملاء: مستودع SSIS ولوحة Power BI',
  },
  archetype: {
    en: 'SSIS Data Warehouse · Cohort BI & ML',
    ar: 'مستودع بيانات SSIS · تحليلات ولاء العملاء',
  },
  rank: {
    recruiter: 3,
    client: 1,
  },
  lifecycle: ['ingest', 'process', 'store', 'model', 'serve'],
  framing: {
    recruiter: {
      question: {
        en: 'How do you reconcile all `170,078` raw invoice rows into a Star Schema and leak-free ML with zero silent drops?',
        ar: 'كيف تطابق `170,078` صفاً خاماً في نموذج نجمي وتنبؤ بلا تسرب ودون أي فقدان صامت؟',
      },
      headline: {
        en: 'Zero-silent-drop SSIS Star Schema with T-SQL Day-1 features and leak-free ML evaluation',
        ar: 'مستودع SSIS Star Schema بقاعدة عدم الفقدان الصامت وميزات اليوم الأول وتقييم ML خالٍ من التسرب',
      },
      summary: {
        en: '`SQL Server` and `SSIS` Star Schema reconciling all `170,078` staged rows (`165,479` valid + `4,599` audited rejects), paired with Day-1 T-SQL features and leak-free ML (`58.62%` test vs. `59.31%` baseline).',
        ar: 'مستودع `SQL Server` و `SSIS` يطابق جميع الـ `170,078` صف (`165,479` صالحة + `4,599` مرفوضة بأسباب موثّقة)، مع ميزات اليوم الأول بـ `T-SQL` ونموذج تنبؤ بلا تسرب بيانات (`58.62%` مقابل خط أساس `59.31%`).',
      },
      highlights: [
        {
          en: 'Strict row-accounting contract: `165,479` valid `FactSales` + `4,599` `Audit_RejectedRows` (`CXL` `2,948`, `NON_MERCH` `699`, `QTY_NONPOS` `556`, `PRICE_NONPOS` `396`, `CONVERT_ERROR` `0`, `NO_CATEGORY` `0`) = `170,078` staged rows.',
          ar: 'عقد مطابقة صارم: `165,479` صف مبيعات صالح + `4,599` صف مرفوض بأسباب موثقة (`CONVERT_ERROR: 0` و`NO_CATEGORY: 0`) = `170,078` صف مرحلي.',
        },
        {
          en: 'Observability & left-censoring modeling: `DimDate[IsObserved]` renders partial Dec 2011 (`9/31` days) as `n/a` instead of false `0%`, and `2009-12` cohort exclusion isolates censoring bias.',
          ar: 'نمذجة قابلية الرصد عبر `DimDate[IsObserved]` لعرض ديسمبر 2011 الجزئي كـ `n/a` بدلاً من `0%` مضللة، مع استبعاد دفعة `2009-12` المبتورة يسارياً.',
        },
        {
          en: 'Honest ML methodology: `58.62%` test accuracy sits below the `59.31%` test baseline, demonstrating why Day-1 basket features alone have modest lift (`49.09%` precision, `45.76%` recall, `58.02% ± 5.98%` 5-fold CV).',
          ar: 'طرح علمي نزيه: دقة الاختبار `58.62%` أقل من خط الأساس `59.31%`، مما يثبت بوضوح حدود التنبؤ من سلة اليوم الأول وحدها دون أي تسرب للبيانات.',
        },
      ],
      cardMetricIds: ['cr.stagedRows', 'cr.totalSales'],
    },
    client: {
      question: {
        en: 'Which first-time buyers return within `90` days—and how do you measure retention without misleading partial-month dips?',
        ar: 'من يعود للشراء خلال `90` يوماً دون هبوط مضلّل في الشهور الناقصة؟',
      },
      headline: {
        en: 'Executive 5-page Power BI cohort retention suite backed by an audited £3,302,897.96 SQL warehouse',
        ar: 'لوحة `Power BI` تنفيذية من `5` صفحات لتحليل ولاء العملاء مبنية على مستودع `SQL` مدقق بقيمة `£3,302,897.96`',
      },
      summary: {
        en: 'Reconciles `£3,302,897.96` in store sales down to `£0.01`, tracking `71.10%` lifetime repeat buyers (`44.00%` within 90 days) and first-basket drivers across `5` `Power BI` pages.',
        ar: 'يطابق `£3,302,897.96` من المبيعات بدقة `£0.01`، ويعرض معدل تكرار الشراء `71.10%` (`44.00%` خلال 90 يوماً) ومحركات سلة الشراء الأولى في `5` صفحات `Power BI`.',
      },
      highlights: [
        {
          en: '`£3,302,897.96` total store sales validated down to `£0.01` with `0` silent data drops.',
          ar: 'إجمالي مبيعات `£3,302,897.96` مطابقة حتى `£0.01` مع `0` صفوف مفقودة بصمت.',
        },
        {
          en: '`92.09%` (`908 / 986`) of first baskets span multiple categories (average `6.81` categories, average first basket `£456.91`).',
          ar: '`92.09%` (`908 / 986`) من سلال الشراء الأولى تشمل عدة فئات بمتوسط `6.81` فئات وقيمة أول سلة `£456.91`.',
        },
        {
          en: 'Cohort retention matrix (`M0–M23`, `21.8%` Month-1 avg retention) flags partial months honestly as `n/a`.',
          ar: 'مصفوفة احتفاظ الدفعات (`M0–M23` بمتوسط `21.8%` في الشهر الأول) تميز الشهور الجزئية بوضوح كـ `n/a`.',
        },
      ],
      cardMetricIds: ['cr.totalSales', 'cr.repeat90Day'],
    },
  },
  metrics: [
    {
      id: 'cr.totalSales',
      label: { en: 'Total store sales', ar: 'إجمالي مبيعات المتجر' },
      display: '£3,302,897.96',
      value: 3302897.96,
      format: 'gbp',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: 'Total Store Sales `£3,302,897.96`, Identified Customer Sales `£2,920,360.60` (`88.42%`)',
      },
    },
    {
      id: 'cr.identifiedSales',
      label: { en: 'Identified customer sales', ar: 'مبيعات العملاء المعرّفين' },
      display: '£2,920,360.60',
      value: 2920360.6,
      format: 'gbp',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: 'Identified Customer Sales `£2,920,360.60` (`88.42%`), Unknown Sales `£382,537.36`',
      },
    },
    {
      id: 'cr.stagedRows',
      label: { en: 'Audited invoice lines (0 drops)', ar: 'إجمالي الصفوف (صفر فقدان)' },
      display: '170,078',
      value: 170078,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: '170,078 staged invoice lines -> 165,479 valid `FactSales` rows',
      },
    },
    {
      id: 'cr.factRows',
      label: { en: 'Valid FactSales rows', ar: 'صفوف FactSales الصالحة' },
      display: '165,479',
      value: 165479,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: '165,479 valid `FactSales` rows (128,442 identified + 37,037 `CustomerKey = -1` Unknown',
      },
    },
    {
      id: 'cr.rejectedRows',
      label: { en: 'Audited rejected rows', ar: 'الصفوف المرفوضة والمدققة' },
      display: '4,599',
      value: 4599,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: '4,599 rejected rows (`CXL`: 2,948, `NON_MERCH`: 699, `QTY_NONPOS`: 556, `PRICE_NONPOS`: 396',
      },
    },
    {
      id: 'cr.reconciledTotal',
      label: { en: 'Reconciled contract check', ar: 'التحقق الحسابي للعقد' },
      display: '170,078',
      value: 170078,
      format: 'count',
      evidence: {
        kind: 'derived',
        formula: 'cr.factRows + cr.rejectedRows',
        inputs: ['cr.factRows', 'cr.rejectedRows'],
      },
    },
    {
      id: 'cr.lifetimeRepeatRate',
      label: { en: 'Lifetime repeat rate', ar: 'معدل تكرار الشراء' },
      display: '71.10%',
      value: 71.1,
      format: 'percent',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: 'Lifetime Repeat Rate `71.10%` (`701 / 986`)',
      },
    },
    {
      id: 'cr.repeat90Day',
      label: { en: '90-day repeat rate', ar: 'تكرار الشراء خلال 90 يوماً' },
      display: '44.00%',
      value: 44,
      format: 'percent',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: '90-Day Repeat Rate `44.00%` (`392 / 891` complete-window customers)',
      },
    },
    {
      id: 'cr.mlTestAcc',
      label: { en: 'Decision Tree test acc (vs 59.31% baseline)', ar: 'دقة الاختبار (مقابل خط أساس 59.31%)' },
      display: '58.62%',
      value: 58.62,
      format: 'percent',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: 'Train Acc `68.80%`, Test Acc `58.62%` (vs. `59.31%` test baseline)',
      },
    },
  ],
  stack: [
    {
      label: { en: 'ETL & Warehouse', ar: 'التكامل ومستودع البيانات' },
      items: ['SQL Server Integration Services (SSIS)', 'Microsoft SQL Server (RetailBI)', 'T-SQL Stored Procedures & Views'],
    },
    {
      label: { en: 'BI & Analytics', ar: 'ذكاء الأعمال والتحليلات' },
      items: ['Power BI Desktop (5 pages)', 'DAX', 'Star Schema (FactSales + 3 Dims)'],
    },
    {
      label: { en: 'Predictive Modeling', ar: 'النمذجة التنبؤية' },
      items: ['Python 3.12.4', 'scikit-learn 1.9.1 (DecisionTreeClassifier)', 'pandas 3.1.2', 'pyodbc 5.5.0'],
    },
  ],
  engineeringHighlights: [
    {
      title: {
        en: 'Zero-Silent-Drop Audit Contract',
        ar: 'عقد تدقيق عدم الفقدان الصامت',
      },
      body: {
        en: 'Every row in `stg_InvoiceLines` (`170,078`) is strictly accounted for as `COUNT(FactSales) + COUNT(Audit_RejectedRows)` with a `CHECK` constraint on reason codes and SSIS `THROW 52001` safety nets.',
        ar: 'كل صف في `stg_InvoiceLines` (`170,078`) محسوب بدقة بين `FactSales` و`Audit_RejectedRows` مع قيود `CHECK` وحواجز `THROW 52001`.',
      },
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote:
          'Every row in `stg_InvoiceLines` (170,078) is strictly accounted for as `COUNT(FactSales) + COUNT(Audit_RejectedRows)` with a `CHECK` constraint enforcing exact reason codes and SSIS safety nets (`THROW 52001`).',
      },
    },
    {
      title: {
        en: 'Left-Censoring & Observability Modeling',
        ar: 'نمذجة البتر اليساري وقابلية الرصد',
      },
      body: {
        en: '`DimDate[IsObserved]` distinguishes partial months (Dec 2011 has `9/31` days → shown as `n/a` rather than false `0%`), and `HasComplete90DayWindow` plus `2009-12` cohort exclusion prevent biased ML labels.',
        ar: 'يميز `DimDate[IsObserved]` الشهور غير المكتملة (ديسمبر 2011 كـ `n/a` بدل `0%`) مع استبعاد دفعة `2009-12` المبتورة يسارياً لحماية دقة التسميات.',
      },
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote:
          '`DimDate[IsObserved]` distinguishes unobserved partial months (e.g., Dec 2011 has 9/31 days -> shown as `n/a` in Cohort Matrix rather than false `0%`), and `HasComplete90DayWindow` + D12 exclusion of the left-censored `2009-12` cohort prevent biased repeat-rate and ML labels.',
      },
    },
    {
      title: {
        en: 'Deterministic T-SQL Day-1 Feature Engineering',
        ar: 'هندسة ميزات اليوم الأول بحتمية كاملة في T-SQL',
      },
      body: {
        en: '`usp_PopulateCustomerAttributes` uses multi-CTE `ROW_NUMBER()` windowing and locale-independent weekday math (`DATEDIFF(DAY, \'19000101\', CalendarDate) % 7 + 1`) to eliminate leakage and server locale drift.',
        ar: 'تستخدم `usp_PopulateCustomerAttributes` دوال نوافذ `ROW_NUMBER()` وحساب أيام أسبوع مستقل عن إعدادات الخادم لمنع التسرب وتفاوت اللغة.',
      },
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote:
          "Uses multi-CTE windowing (`ROW_NUMBER()` over `PurchaseDate` and `InvoiceDateTime, Source_Row_ID`) and locale-independent `DATEDIFF(DAY, '19000101', CalendarDate) % 7 + 1` weekday calculation (`04_populate_dimdate.sql`) to eliminate leakage and server locale drift.",
      },
    },
    {
      title: {
        en: '10-Section Automated SQL Contract Gate',
        ar: 'بوابة تحقق آلية من 10 أقسام في SQL',
      },
      body: {
        en: '`06_validation_queries.sql` runs `10` assertion sections verifying row-count invariants, orphan foreign keys, Unknown member cleanliness, and store sales totals down to `£0.01`.',
        ar: 'يشغّل `06_validation_queries.sql` عشرة أقسام تحقق تفحص تطابق الصفوف والمفاتيح الأجنبية وإجمالي المبيعات بدقة `£0.01`.',
      },
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote:
          'Runs 10 assertion sections verifying row-count invariants, orphan foreign keys, Unknown member cleanliness, and sales totals down to `£0.01`.',
      },
    },
  ],
  explorer: {
    kind: 'bi-sandbox',
    config: {
      currency: 'gbp',
      scopeNote: {
        en: 'All monthly sales, `M0–M23` cohorts, first-basket category rates, and row reconciliation counts are extracted deterministically from `Raw_InvoiceLines.csv` (`170,078` rows) and reconciled to `0` silent drops (`£0.01` tolerance).',
        ar: 'جميع المبيعات الشهرية ومصفوفة الدفعات `M0–M23` ومعدلات الفئات الأولى وتوزيع الصفوف مستخرجة بحتمية كاملة من `Raw_InvoiceLines.csv` (`170,078` صفاً) ومطابَقة دون أي فقدان صامت (`£0.01`).',
      },
      datasets: [
        ...CUSTOMER_RETENTION_EXTRACTED_DATASETS,
        {
          id: 'cr_ml_comparison',
          evidence: {
            kind: 'audit',
            section: 'BI Project',
            quote: 'Train Acc `68.80%`, Test Acc `58.62%` (vs. `59.31%` test baseline)',
          },
          rows: [
            { dims: { metric: 'Test Acc (n=722)', tone: 'danger' }, measures: { scorePct: 58.62 } },
            { dims: { metric: 'Majority Baseline', tone: 'neutral' }, measures: { scorePct: 59.31 } },
            { dims: { metric: '5-Fold CV Mean', tone: 'neutral' }, measures: { scorePct: 58.02 } },
            { dims: { metric: 'Sens. Test (n=891)', tone: 'danger' }, measures: { scorePct: 51.96 } },
          ],
        },
        {
          id: 'cr_ml_importance',
          evidence: {
            kind: 'source-file',
            path: 'BI Project/machine_learning/repeat_purchase_model.ipynb',
          },
          rows: [
            { dims: { feature: 'AvgUnitPrice' }, measures: { importancePct: 27.01 } },
            { dims: { feature: 'FirstBasketQty' }, measures: { importancePct: 17.69 } },
            { dims: { feature: 'FirstBasketValue' }, measures: { importancePct: 13.88 } },
            { dims: { feature: 'TopCategoryShare' }, measures: { importancePct: 13.72 } },
            { dims: { feature: 'FirstPurchaseMonth' }, measures: { importancePct: 13.05 } },
            { dims: { feature: 'FirstPurchaseDOW' }, measures: { importancePct: 10.68 } },
            { dims: { feature: 'CategoryCount' }, measures: { importancePct: 3.96 } },
          ],
        },
      ],
      dimensions: [
        {
          key: 'scope',
          label: { en: 'Cohort scope', ar: 'نطاق الاحتساب' },
          control: 'segmented',
          options: [
            { id: '90d', label: { en: '90-Day Window (891)', ar: 'نافذة 90 يوماً (891)' } },
            { id: 'lifetime', label: { en: 'Lifetime (986)', ar: 'كامل الفترة (986)' } },
            { id: 'ml_primary', label: { en: 'ML Primary excl. 2009-12 (722)', ar: 'نطاق ML باستبعاد 2009-12 (722)' } },
          ],
          defaultSelected: ['90d'],
        },
        {
          key: 'year',
          label: { en: 'Calendar year', ar: 'السنة التقويمية' },
          control: 'multiselect',
          options: [
            { id: '2009', label: { en: '2009', ar: '2009' } },
            { id: '2010', label: { en: '2010', ar: '2010' } },
            { id: '2011', label: { en: '2011', ar: '2011' } },
          ],
          defaultSelected: [],
        },
      ],
      kpis: [
        {
          id: 'cr.kpi.sales',
          label: { en: 'Filtered store sales', ar: 'إجمالي المبيعات المفلترة' },
          datasetId: 'cr_monthly_sales',
          spec: { kind: 'sum', measure: 'totalSales' },
          format: 'gbp',
        },
        {
          id: 'cr.kpi.repeatRate',
          label: { en: 'Scope repeat rate', ar: 'معدل تكرار الشراء للنطاق' },
          datasetId: 'cr_scopes',
          spec: { kind: 'ratio', numerator: 'repeatCustomers', denominator: 'customers', scale: 100 },
          format: 'percent',
        },
        {
          id: 'cr.kpi.customers',
          label: { en: 'Eligible customers', ar: 'العملاء المؤهلون' },
          datasetId: 'cr_scopes',
          spec: { kind: 'sum', measure: 'customers' },
          format: 'count',
        },
        {
          id: 'cr.kpi.staged',
          label: { en: 'Staged rows (0 drops)', ar: 'الصفوف المرحلية (صفر فقدان)' },
          datasetId: 'cr_reconciliation',
          spec: { kind: 'static', metricId: 'cr.stagedRows' },
          format: 'count',
        },
      ],
      charts: [
        {
          id: 'cr.chart.reconciliation',
          kind: 'reconciliation',
          title: {
            en: 'Zero-Silent-Drop SSIS Row Contract (170,078 Staged Rows)',
            ar: 'عقد عدم الفقدان الصامت في SSIS (170,078 صفاً)',
          },
          datasetId: 'cr_reconciliation',
          groupBy: 'bucket',
          measures: ['rows'],
          respondsTo: [],
          note: {
            en: '`165,479` valid `FactSales` rows (`128,442` identified + `37,037` `CustomerKey = -1`) + `4,599` `Audit_RejectedRows` = `170,078` staged lines (`CONVERT_ERROR: 0`, `NO_CATEGORY: 0`).',
            ar: '`165,479` صفاً صالحاً (`128,442` معرّفاً + `37,037` غير معرّف) + `4,599` صفاً مرفوضاً بأسباب موثّقة = `170,078` صفاً (`CONVERT_ERROR: 0` و`NO_CATEGORY: 0`).',
          },
        },
        {
          id: 'cr.chart.monthly',
          kind: 'area',
          title: {
            en: 'Monthly Store Sales vs. Identified Customer Sales (£)',
            ar: 'المبيعات الشهرية الإجمالية مقابل مبيعات العملاء المعرّفين (£)',
          },
          datasetId: 'cr_monthly_sales',
          groupBy: 'month',
          measures: ['totalSales', 'identifiedSales'],
          respondsTo: ['year'],
          note: {
            en: 'Brass: Total Store Sales (`£3,302,897.96`). Slate: Identified Customer Sales (`£2,920,360.60`, `88.42%`). Note Dec 2011 closes on Dec 9.',
            ar: 'النحاسي: إجمالي مبيعات المتجر (`£3,302,897.96`). الأزرق الرمادي: مبيعات العملاء المعرّفين (`£2,920,360.60` بنسبة `88.42%`). ديسمبر 2011 ينتهي في 9 ديسمبر.',
          },
        },
        {
          id: 'cr.chart.repeatSplit',
          kind: 'bar',
          title: {
            en: 'Repeat vs. One-Time Customers by Selected Scope',
            ar: 'العملاء المتكررون مقابل ذوي الشراء الواحد حسب النطاق',
          },
          datasetId: 'cr_scopes',
          groupBy: 'segment',
          measures: ['customers'],
          respondsTo: ['scope'],
          note: {
            en: 'Switch Cohort scope above to compare Lifetime (`71.10%`), Complete 90-Day (`44.00%`), and ML Primary excluding left-censored `2009-12` (`40.86%`).',
            ar: 'بدّل نطاق الاحتساب أعلاه للمقارنة بين كامل الفترة (`71.10%`)، ونافذة 90 يوماً (`44.00%`)، ونطاق ML الأساسي (`40.86%`).',
          },
        },
        {
          id: 'cr.chart.categories',
          kind: 'bar-h',
          title: {
            en: 'First-Basket Category Repeat Rate (Top 10 Categories)',
            ar: 'معدل تكرار الشراء حسب فئة السلة الأولى (أعلى 10 فئات)',
          },
          datasetId: 'cr_first_categories',
          groupBy: 'category',
          measures: ['repeatRatePct'],
          respondsTo: ['scope'],
          note: {
            en: 'Derived from `17` mapped product categories (`92.09%` of first baskets span multiple categories).',
            ar: 'مشتقة من `17` فئة منتجات (`92.09%` من سلال الشراء الأولى تحتوي على أكثر من فئة).',
          },
        },
        {
          id: 'cr.chart.cohorts',
          kind: 'cohort-heatmap',
          title: {
            en: 'M0–M23 Monthly Cohort Retention Matrix',
            ar: 'مصفوفة احتفاظ الدفعات الشهرية M0–M23',
          },
          datasetId: 'cr_cohorts',
          groupBy: 'cohort',
          measures: ['ratePct'],
          respondsTo: ['year'],
          note: {
            en: '`2009-12*` is left-censored (pre-existing customers appear as first-time buyers). Cells after `2011-12` display `n/a` per `DimDate[IsObserved]`.',
            ar: 'دفعة `2009-12*` مبتورة يسارياً (عملاء سابقون يظهرون كمشتريات أولى). الخلايا بعد `2011-12` تظهر `n/a` التزاماً بـ `DimDate[IsObserved]`.',
          },
        },
        {
          id: 'cr.chart.mlCompare',
          kind: 'bar-h',
          title: {
            en: 'Honest ML Evaluation: Decision Tree vs. Majority Baseline (%)',
            ar: 'تقييم ML النزيه: شجرة القرار مقابل خط الأساس (%)',
          },
          datasetId: 'cr_ml_comparison',
          groupBy: 'metric',
          measures: ['scorePct'],
          respondsTo: [],
          note: {
            en: 'Test accuracy (`58.62%`) trails the `59.31%` majority baseline (`58.02%` 5-fold CV) — proving Day-1 basket features alone carry modest predictive lift without leakage.',
            ar: 'دقة الاختبار (`58.62%`) أقل من خط الأساس (`59.31%`) بمتوسط تحقق متقاطع `58.02%` — ما يثبت حدود ميزات اليوم الأول وحدها دون تسرب بيانات.',
          },
        },
        {
          id: 'cr.chart.mlImportance',
          kind: 'bar-h',
          title: {
            en: 'Primary Decision Tree Feature Importance (%)',
            ar: 'أهمية المتغيرات في شجرة القرار الأساسية (%)',
          },
          datasetId: 'cr_ml_importance',
          groupBy: 'feature',
          measures: ['importancePct'],
          respondsTo: [],
          note: {
            en: 'Verbatim non-zero importances from `repeat_purchase_model.ipynb` (`max_depth=4`, `min_samples_leaf=15`, `n = 722`).',
            ar: 'أهمية المتغيرات النصية من `repeat_purchase_model.ipynb` (`max_depth=4`، `min_samples_leaf=15`، `n = 722`).',
          },
        },
      ],
    },
  },
  cardVisual: 'screenshot',
  gallery: [
    {
      assetId: 'customer-retention/page1_overview',
      caption: {
        en: 'Power BI Page 1 — Executive Overview showing `£3,302,897.96` store sales and repeat purchase KPIs.',
        ar: 'صفحة `Power BI` 1 — النظرة التنفيذية العامة بمبيعات `£3,302,897.96` ومؤشرات تكرار الشراء.',
      },
      sourcePath: 'BI Project/docs/screenshots/page1_overview.png',
      role: 'cover',
      surface: 'light',
      priority: 'P1',
    },
    {
      assetId: 'customer-retention/page3_cohort_retention',
      caption: {
        en: 'Power BI Page 3 — `M0–M23` Cohort Retention Matrix honoring `DimDate[IsObserved]` (`n/a` for partial Dec 2011).',
        ar: 'صفحة `Power BI` 3 — مصفوفة احتفاظ الدفعات `M0–M23` مع تمييز الشهور الجزئية بـ `n/a`.',
      },
      sourcePath: 'BI Project/docs/screenshots/page3_cohort_retention.png',
      role: 'gallery',
      surface: 'light',
      priority: 'P1',
    },
    {
      assetId: 'customer-retention/page2_one_time_vs_repeat',
      caption: {
        en: 'Power BI Page 2 — One-time vs. Repeat customer purchase behavior and value distribution.',
        ar: 'صفحة Power BI 2 — مقارنة سلوك العملاء ذوي الشراء الواحد مقابل العملاء المتكررين.',
      },
      sourcePath: 'BI Project/docs/screenshots/page2_one_time_vs_repeat.png',
      role: 'gallery',
      surface: 'light',
      priority: 'P1',
    },
    {
      assetId: 'customer-retention/page4_first_category',
      caption: {
        en: 'Power BI Page 4 — First-basket category drivers across 17 mapped product categories.',
        ar: 'صفحة Power BI 4 — محركات فئات سلة الشراء الأولى عبر 17 فئة منتجات.',
      },
      sourcePath: 'BI Project/docs/screenshots/page4_first_category.png',
      role: 'gallery',
      surface: 'light',
      priority: 'P1',
    },
    {
      assetId: 'customer-retention/page5_ml_prediction',
      caption: {
        en: 'Power BI Page 5 — Decision Tree 90-day repeat prediction insights integrated into the BI report.',
        ar: 'صفحة Power BI 5 — عرض نتائج نموذج شجرة القرار للتنبؤ بالتكرار خلال 90 يوماً داخل التقرير.',
      },
      sourcePath: 'BI Project/docs/screenshots/page5_ml_prediction.png',
      role: 'gallery',
      surface: 'light',
      priority: 'P1',
    },
    {
      assetId: 'customer-retention/ml_feature_importance',
      caption: {
        en: 'Decision Tree feature importance led by AvgUnitPrice (27.0%) and FirstBasketQuantity (17.7%).',
        ar: 'أهمية المتغيرات في شجرة القرار بقيادة AvgUnitPrice (27.0%) وFirstBasketQuantity (17.7%).',
      },
      sourcePath: 'BI Project/docs/screenshots/ml_feature_importance.png',
      role: 'gallery',
      surface: 'light',
      priority: 'P1',
    },
    {
      assetId: 'customer-retention/ml_confusion_matrix',
      caption: {
        en: 'Primary test-set confusion matrix (n = 145) documenting honest 58.62% accuracy vs. 59.31% baseline.',
        ar: 'مصفوفة الالتباس لمجموعة الاختبار (n = 145) توثق دقة 58.62% بشفافية مقابل خط الأساس 59.31%.',
      },
      sourcePath: 'BI Project/docs/screenshots/ml_confusion_matrix.png',
      role: 'gallery',
      surface: 'light',
      priority: 'P2',
    },
    {
      assetId: 'customer-retention/ml_decision_tree',
      caption: {
        en: 'Trained DecisionTreeClassifier (max_depth=4, min_samples_leaf=15) split rules.',
        ar: 'قواعد التفرع في نموذج DecisionTreeClassifier المدرب بعمق أقصى 4.',
      },
      sourcePath: 'BI Project/docs/screenshots/ml_decision_tree.png',
      role: 'gallery',
      surface: 'light',
      priority: 'P2',
    },
  ],
  sidenote: {
    recruiter: {
      en: 'Test accuracy (`58.62%`) sits below the `59.31%` majority baseline — kept transparent to show zero-leakage Day-1 feature discipline, left-censoring exclusion (`2009-12`), and 5-fold CV (`58.02% ± 5.98%`).',
      ar: 'دقة الاختبار (`58.62%`) أقل من خط الأساس (`59.31%`) — أُبقيت بشفافية لإثبات منع تسرب البيانات في ميزات اليوم الأول، واستبعاد دفعة `2009-12` المبتورة، والتحقق المتقاطع (`58.02% ± 5.98%`).',
    },
    client: {
      en: 'Why `58.62%` vs. `59.31%` baseline? A first order alone rarely predicts whether a buyer will return — reporting this honestly keeps marketing budgets focused on proven cohort and category signals instead of noisy predictions.',
      ar: 'لماذا `58.62%` مقابل خط أساس `59.31%`؟ سلة الشراء الأولى وحدها لا تكفي للتنبؤ الدقيق بعودة العميل — وعرض هذه النتيجة بوضوح يوجّه قراراتك إلى إشارات الدفعات والفئات المثبتة بدلاً من وعود تنبؤ مبالغ فيها.',
    },
  },
  assistantHints: {
    triggers: {
      en: ['retention', 'ssis', 'sql server', 'power bi', 'cohort', 'zero drop', 'decision tree', 'retailbi'],
      ar: ['ولاء', 'احتفاظ', 'باور بي آي', 'دفعات', 'فقدان صامت', 'شجرة قرار'],
    },
  },
} as const satisfies Project;
