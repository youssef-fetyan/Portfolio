import type { Project } from '@/types/content';

export const bankLoanRisk = {
  slug: 'bank-loan-risk',
  tier: 'featured',
  title: {
    en: 'Bank Loan Portfolio & Risk Analytics',
    ar: 'محفظة القروض البنكية وتحليل المخاطر',
  },
  archetype: {
    en: 'Financial BI · Azure SQL & DAX',
    ar: 'ذكاء أعمال مالي · Azure SQL و DAX',
  },
  period: {
    en: 'Jan 2026 – Mar 2026',
    ar: 'يناير 2026 – مارس 2026',
  },
  rank: {
    recruiter: 5,
    client: 2,
  },
  lifecycle: ['ingest', 'process', 'store', 'model', 'serve'],
  framing: {
    recruiter: {
      question: {
        en: 'How do you model a cloud financial Star Schema and DAX risk layer across `38,600+` loans?',
        ar: 'كيف تبني نموذجاً نجمياً مالياً سحابياً وطبقة مخاطر `DAX` فوق `38,600+` قرض؟',
      },
      headline: {
        en: 'Airflow Star Schema ETL into Azure SQL powering optimized DAX financial risk KPIs',
        ar: 'خط ETL بنموذج Star Schema عبر Airflow إلى Azure SQL لتشغيل مؤشرات مخاطر مالية بـ DAX',
      },
      summary: {
        en: '`Airflow` Star Schema ETL loading `38,600+` loans into `Azure SQL` (`$435.8M` funded, `$65.5M` NPL), powering `Power BI` `DAX` measures for DTI, interest rates, and MTD growth.',
        ar: 'خط `Airflow` يحمّل `38,600+` قرض في نموذج `Star Schema` على `Azure SQL` (تمويل `$435.8M` ومتعثرة `$65.5M`) مع مقاييس `Power BI` لنسبة `DTI` والفائدة والنمو الشهري.',
      },
      highlights: [
        {
          en: 'Automated Apache Airflow Star Schema ETL loading `38,600+` loan records into Azure SQL.',
          ar: 'خط `Apache Airflow` آلي لتحميل `38,600+` سجل قرض في نموذج `Star Schema` داخل `Azure SQL`.',
        },
        {
          en: 'Surfaces `$65.5M` in non-performing loans across `$435.8M` funded capital (`86.2%` Good vs. `13.8%` Bad).',
          ar: 'يكشف `$65.5M` من القروض المتعثرة ضمن `$435.8M` رأس مال مموّل (`86.2%` منتظمة مقابل `13.8%` متعثرة).',
        },
        {
          en: 'Modeled executive DAX KPI architecture covering DTI, Interest Rates, and MTD growth.',
          ar: 'نمذجة مؤشرات `DAX` تنفيذية تغطي نسبة الدين للدخل (`DTI`) ومعدلات الفائدة والنمو الشهري (`MTD`).',
        },
      ],
      cardMetricIds: ['bank.loansCount', 'bank.fundedCapital'],
    },
    client: {
      question: {
        en: 'How do credit leaders isolate `$65.5M` in non-performing exposure across `$435.8M` in funded loans?',
        ar: 'كيف تعزل قيادات الائتمان `$65.5M` من القروض المتعثرة ضمن `$435.8M` إجمالي التمويل؟',
      },
      headline: {
        en: 'Executive lending risk visibility surfacing $65.5M in non-performing loans across $435.8M funded',
        ar: 'رؤية تنفيذية لمخاطر الإقراض تكشف $65.5M قروضاً متعثرة ضمن $435.8M إجمالي التمويل',
      },
      summary: {
        en: 'Turns `38,600+` loan records into an `Azure SQL` model and `Power BI` risk dashboard separating Good (`86.2%`) and Bad (`13.8%`) loans across `$435.8M` in funded capital.',
        ar: 'يحوّل `38,600+` قرض إلى نموذج `Azure SQL` ولوحة `Power BI` تفصل القروض المنتظمة (`86.2%`) عن المتعثرة (`13.8%`) ضمن تمويل بقيمة `$435.8M`.',
      },
      highlights: [
        {
          en: 'Full visibility across `$435.8M` funded capital and `$65.5M` non-performing loan exposure.',
          ar: 'رؤية كاملة عبر `$435.8M` من التمويل الممنوح وكشف `$65.5M` من التعرض للقروض المتعثرة.',
        },
        {
          en: 'Clear Good (`86.2%`) vs. Bad (`13.8%`) portfolio risk segmentation in Power BI.',
          ar: 'تصنيف واضح لمخاطر المحفظة بين القروض الجيدة (`86.2%`) والمتعثرة (`13.8%`) في `Power BI`.',
        },
        {
          en: 'Optimized DAX layer designed for executive DTI, Interest Rate, and MTD growth reporting.',
          ar: 'طبقة `DAX` محسّنة لتقارير `DTI` وأسعار الفائدة ونمو `MTD` التنفيذية.',
        },
      ],
      cardMetricIds: ['bank.fundedCapital', 'bank.nplExposure'],
    },
  },
  metrics: [
    {
      id: 'bank.loansCount',
      label: { en: 'Loans ingested', ar: 'إجمالي القروض' },
      display: '38,600+',
      value: 38600,
      format: 'count',
      evidence: {
        kind: 'resume',
        quote: 'ingesting 38,600+ loans into Azure SQL via Airflow Star Schema ETL',
      },
    },
    {
      id: 'bank.fundedCapital',
      label: { en: 'Funded capital', ar: 'إجمالي التمويل' },
      display: '$435.8M',
      value: 435.8,
      format: 'usd',
      evidence: {
        kind: 'resume',
        quote: 'across $435.8M funded capital with optimized Power BI DAX KPIs',
      },
    },
    {
      id: 'bank.nplExposure',
      label: { en: 'Non-performing loans (NPL)', ar: 'قروض متعثرة (NPL)' },
      display: '$65.5M',
      value: 65.5,
      format: 'usd',
      evidence: {
        kind: 'resume',
        quote: 'surfacing $65.5M in non-performing loans (Good 86.2% vs. Bad 13.8%)',
      },
    },
    {
      id: 'bank.goodShare',
      label: { en: 'Good loans', ar: 'قروض منتظمة' },
      display: '86.2%',
      value: 86.2,
      format: 'percent',
      evidence: {
        kind: 'resume',
        quote: 'Good 86.2% vs. Bad 13.8%',
      },
    },
    {
      id: 'bank.badShare',
      label: { en: 'Bad loans', ar: 'قروض متعثرة' },
      display: '13.8%',
      value: 13.8,
      format: 'percent',
      evidence: {
        kind: 'resume',
        quote: 'Good 86.2% vs. Bad 13.8%',
      },
    },
  ],
  stack: [
    {
      label: { en: 'ETL & Orchestration', ar: 'التكامل والجدولة' },
      items: ['Python', 'Apache Airflow', 'Star Schema ETL'],
    },
    {
      label: { en: 'Cloud Warehouse & BI', ar: 'المستودع السحابي وذكاء الأعمال' },
      items: ['Azure SQL', 'SQL', 'Power BI', 'DAX (DTI, Interest Rates, MTD)'],
    },
  ],
  engineeringHighlights: [
    {
      title: {
        en: 'Airflow Star Schema ETL into Azure SQL',
        ar: 'تحميل Star Schema عبر Airflow إلى Azure SQL',
      },
      body: {
        en: 'Automated Python and SQL ingestion workflow orchestrated by Apache Airflow to populate a clean Star Schema in Azure SQL across `38,600+` loan records.',
        ar: 'تدفق استيعاب آلي بـ `Python` و`SQL` منسّق عبر `Apache Airflow` لبناء نموذج `Star Schema` في `Azure SQL` عبر `38,600+` قرض.',
      },
      evidence: {
        kind: 'resume',
        quote: 'ingesting 38,600+ loans into Azure SQL via Airflow Star Schema ETL',
      },
    },
    {
      title: {
        en: 'Executive Risk Segmentation & Modeled DAX KPIs',
        ar: 'تصنيف مخاطر المحفظة ونمذجة مؤشرات DAX التنفيذية',
      },
      body: {
        en: 'Separates `$65.5M` in non-performing exposure (`13.8%` Bad vs. `86.2%` Good) across `$435.8M` funded capital, with dedicated DAX KPIs modeled for DTI, Interest Rates, and MTD growth.',
        ar: 'يفصل `$65.5M` من القروض المتعثرة (`13.8%` متعثرة مقابل `86.2%` منتظمة) ضمن `$435.8M` تمويل، مع مقاييس `DAX` لنسبة `DTI` والفائدة ونمو `MTD`.',
      },
      evidence: {
        kind: 'resume',
        quote:
          'surfacing $65.5M in non-performing loans (Good 86.2% vs. Bad 13.8%) across $435.8M funded capital with optimized Power BI DAX KPIs (DTI, Interest Rates, MTD growth).',
      },
    },
  ],
  explorer: {
    kind: 'tech-tabs',
    tabs: [
      {
        id: 'verified-portfolio',
        label: { en: 'Verified Portfolio Figures', ar: 'أرقام المحفظة الموثّقة' },
        summary: {
          en: 'Strictly scoped to owner-verified aggregate figures from the project brief — zero synthetic monthly breakdowns or unverified derivations.',
          ar: 'محصورة تماماً بالأرقام الإجمالية الموثّقة في ملخص المشروع — دون أي توزيعات شهرية مصطنعة أو تقديرات غير مثبتة.',
        },
        blocks: [
          {
            kind: 'facts',
            facts: [
              {
                label: { en: 'Loans ingested', ar: 'إجمالي القروض المستوعبة' },
                value: '38,600+',
                evidence: {
                  kind: 'resume',
                  quote: 'ingesting 38,600+ loans into Azure SQL via Airflow Star Schema ETL',
                },
              },
              {
                label: { en: 'Total funded capital', ar: 'إجمالي رأس المال المموّل' },
                value: '$435.8M',
                evidence: {
                  kind: 'resume',
                  quote: 'across $435.8M funded capital with optimized Power BI DAX KPIs',
                },
              },
              {
                label: { en: 'Non-performing loans (NPL)', ar: 'القروض المتعثرة (NPL)' },
                value: '$65.5M',
                evidence: {
                  kind: 'resume',
                  quote: 'surfacing $65.5M in non-performing loans (Good 86.2% vs. Bad 13.8%)',
                },
              },
              {
                label: { en: 'Portfolio split (Good / Bad)', ar: 'توزيع المحفظة (منتظمة / متعثرة)' },
                value: '86.2% / 13.8%',
                evidence: {
                  kind: 'resume',
                  quote: 'Good 86.2% vs. Bad 13.8%',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'cloud-etl',
        label: { en: 'Airflow & Azure SQL', ar: 'Airflow و Azure SQL' },
        summary: {
          en: 'Cloud warehouse ingestion flow moving raw loan extracts into a dimensional Star Schema on Azure SQL.',
          ar: 'تدفق الاستيعاب السحابي لتحميل بيانات القروض في نموذج نجمي منظم داخل Azure SQL.',
        },
        blocks: [
          {
            kind: 'facts',
            facts: [
              {
                label: { en: 'Delivery window', ar: 'فترة التنفيذ' },
                value: 'Jan 2026 – Mar 2026',
                evidence: {
                  kind: 'resume',
                  quote: 'Period: Jan 2026 – Mar 2026',
                },
              },
              {
                label: { en: 'Core pipeline stack', ar: 'تقنيات خط البيانات' },
                value: 'Python · SQL · Apache Airflow · Azure SQL',
                evidence: {
                  kind: 'resume',
                  quote: 'Stack: Python, SQL, Azure SQL, Power BI, Apache Airflow, DAX',
                },
              },
            ],
          },
          {
            kind: 'notes',
            body: {
              en: 'Orchestrated with `Apache Airflow` Star Schema ETL into `Azure SQL` so `Power BI` queries clean fact and dimension tables instead of raw flat files.',
              ar: 'مُجدول عبر `Apache Airflow` لبناء `Star Schema` في `Azure SQL` بحيث تستعلم لوحات `Power BI` من جداول حقائق وأبعاد نظيفة بدلاً من الملفات الخام.',
            },
            evidence: {
              kind: 'resume',
              quote: 'ingesting 38,600+ loans into Azure SQL via Airflow Star Schema ETL',
            },
          },
        ],
      },
      {
        id: 'dax-layer',
        label: { en: 'Modeled DAX KPIs', ar: 'مؤشرات DAX المنمذجة' },
        summary: {
          en: 'Executive credit-risk measures modeled in Power BI DAX — listed by verified KPI scope without fabricating granular figures.',
          ar: 'مقاييس مخاطر الائتمان المنمذجة في Power BI DAX — معروضة بنطاقها الموثّق دون اختلاق قيم تفصيلية.',
        },
        blocks: [
          {
            kind: 'facts',
            facts: [
              {
                label: { en: 'Modeled risk KPIs', ar: 'المؤشرات المنمذجة' },
                value: 'DTI · Interest Rates · MTD growth',
                evidence: {
                  kind: 'resume',
                  quote: 'with optimized Power BI DAX KPIs (DTI, Interest Rates, MTD growth)',
                },
              },
            ],
          },
          {
            kind: 'notes',
            body: {
              en: 'Granular `DTI`, `Interest Rates`, and `MTD growth` series are intentionally listed as modeled KPI capabilities only because this chapter stays strictly within owner-verified aggregate evidence.',
              ar: 'تُعرض مؤشرات `DTI` ومعدلات الفائدة ونمو `MTD` كنطاق قدرات منمذجة فقط التزاماً بعرض الأرقام الإجمالية الموثّقة دون أي أرقام تقديرية.',
            },
            evidence: {
              kind: 'resume',
              quote: 'DTI, Interest Rates, and MTD growth listed as modeled KPI names only.',
            },
          },
        ],
      },
    ],
  },
  cardVisual: 'kpi',
  gallery: [],
  assistantHints: {
    triggers: {
      en: ['bank', 'loan', 'finance', 'financial', 'credit', 'risk', 'azure sql', 'dax', 'npl', 'dti', 'power bi'],
      ar: ['بنك', 'قروض', 'قرض', 'مالي', 'مخاطر', 'تمويل', 'متعثرة', 'باور بي آي'],
    },
  },
} as const satisfies Project;
