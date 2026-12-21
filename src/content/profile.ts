import type { Profile } from '@/types/content';

export const PROFILE = {
  name: {
    en: 'Youssef Fetyan Mohammed',
    ar: 'يوسف فتيان محمد',
  },
  location: {
    en: 'Greater Cairo / Giza, Egypt',
    ar: 'القاهرة الكبرى / الجيزة، مصر',
  },
  identity: {
    recruiter: {
      en: 'Data Engineer covering the complete Data Lifecycle',
      ar: 'مهندس بيانات يغطي دورة حياة البيانات الكاملة',
    },
    client: {
      en: 'Power BI & Data Warehouse Specialist',
      ar: 'متخصص Power BI ومستودعات البيانات',
    },
  },
  education: {
    institution: {
      en: 'Helwan University, Faculty of Computer Science & Artificial Intelligence',
      ar: 'جامعة حلوان، كلية الحاسبات والذكاء الاصطناعي',
    },
    degree: {
      en: 'B.Sc. Computer Science & Artificial Intelligence',
      ar: 'بكالوريوس علوم الحاسب والذكاء الاصطناعي',
    },
    graduation: '2028',
  },
  certifications: [
    {
      issuer: {
        en: 'Digital Egypt Pioneers Initiative (DEPI · MCIT)',
        ar: 'مبادرة رواد مصر الرقمية (DEPI · وزارة الاتصالات)',
      },
      program: {
        en: 'Data Engineering Track (Selective Scholarship)',
        ar: 'مسار هندسة البيانات (منحة تنافسية)',
      },
      period: '2025–2026',
      topics: [
        'Spark',
        'Kafka',
        'HDFS',
        'Airflow',
        'Azure Data Factory/SQL',
        'Advanced SQL',
        'DBA',
      ],
      evidence: {
        kind: 'resume',
        quote:
          'Digital Egypt Pioneers Initiative (DEPI) — Data Engineering Track (2025–2026, MCIT selective scholarship: Spark, Kafka, HDFS, Airflow, Azure Data Factory/SQL, Advanced SQL, DBA)',
      },
    },
    {
      issuer: {
        en: 'National Telecommunication Institute (NTI) & Huawei ETA',
        ar: 'المعهد القومي للاتصالات (NTI) وأكاديمية مواهب هواوي (ETA)',
      },
      program: {
        en: '80-Hour Big Data Analysis Track',
        ar: 'مسار تحليل البيانات الضخمة (80 ساعة)',
      },
      period: '2026',
      topics: ['Big Data Analysis', '80-Hour Track'],
      evidence: {
        kind: 'resume',
        quote:
          'National Telecommunication Institute (NTI) & Huawei Egyptian Talents Academy (ETA) — 80-Hour Big Data Analysis Track (2026)',
      },
    },
    {
      issuer: {
        en: 'AMIT Learning',
        ar: 'AMIT Learning',
      },
      program: {
        en: 'Data Analysis Track',
        ar: 'مسار تحليل البيانات',
      },
      period: '2025',
      topics: ['Power BI', 'DAX', 'Data Modeling', 'Executive KPIs'],
      evidence: {
        kind: 'resume',
        quote: 'AMIT Learning — Data Analysis Track (2025: Power BI, DAX, Data Modeling, Executive KPIs)',
      },
    },
    {
      issuer: {
        en: 'Orange Digital Center & Instant EG',
        ar: 'مركز أورانج الرقمي وInstant EG',
      },
      program: {
        en: 'AI Agent Developer Crash Course',
        ar: 'دورة مكثفة لتطوير وكلاء الذكاء الاصطناعي',
      },
      period: '2026',
      topics: ['LangChain', 'LLMs'],
      evidence: {
        kind: 'resume',
        quote:
          'Orange Digital Center & Instant EG — AI Agent Developer Crash Course (2026: LangChain, LLMs)',
      },
    },
  ],
} as const satisfies Profile;
