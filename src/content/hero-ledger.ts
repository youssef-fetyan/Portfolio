import type { LocalizedString } from '@/types/app';
import type { Evidence } from '@/types/content';

export interface LedgerEntry {
  readonly id: string;
  readonly code: string;
  readonly value: string;
  readonly label: LocalizedString;
  readonly detail: LocalizedString;
  readonly tone: 'neutral' | 'accent' | 'danger' | 'zero';
  readonly evidence: Evidence;
}

export interface RecruiterLedgerData {
  readonly master: LedgerEntry;
  readonly kept: LedgerEntry;
  readonly rejected: LedgerEntry;
  readonly reasons: readonly LedgerEntry[];
}

export interface ClientLedgerData {
  readonly master: LedgerEntry;
  readonly identified: LedgerEntry;
  readonly unknown: LedgerEntry;
  readonly precision: LedgerEntry;
}

export const RECRUITER_LEDGER: RecruiterLedgerData = {
  master: {
    id: 'ledger.staged',
    code: 'STAGED',
    value: '170,078',
    label: { en: 'staged invoice lines', ar: 'صف فاتورة مرحلي' },
    detail: {
      en: 'Every row entering `dbo.stg_InvoiceLines` is strictly accounted for as `COUNT(FactSales) + COUNT(Audit_RejectedRows)`.',
      ar: 'كل صف يدخل إلى `dbo.stg_InvoiceLines` يُطابق بدقة كمجموع صفوف `FactSales` وصفوف `Audit_RejectedRows`.',
    },
    tone: 'neutral',
    evidence: {
      kind: 'audit',
      section: 'BI Project',
      quote: '170,078 staged invoice lines -> 165,479 valid `FactSales` rows',
    },
  },
  kept: {
    id: 'ledger.facts',
    code: 'FACT_SALES',
    value: '165,479',
    label: { en: 'valid FactSales rows', ar: 'صف مبيعات صالح' },
    detail: {
      en: '`128,442` identified customer lines + `37,037` preserved under `CustomerKey = -1` so store totals never lose guest sales.',
      ar: '`128,442` صفاً لعملاء معرّفين + `37,037` محفوظة تحت `CustomerKey = -1` حتى لا تفقد المبيعات الإجمالية أي فاتورة.',
    },
    tone: 'accent',
    evidence: {
      kind: 'audit',
      section: 'BI Project',
      quote:
        '165,479 valid `FactSales` rows (128,442 identified + 37,037 `CustomerKey = -1` Unknown',
    },
  },
  rejected: {
    id: 'ledger.rejected',
    code: 'AUDIT_REJECTED',
    value: '4,599',
    label: { en: 'audited rejects', ar: 'صف مرفوض بأسباب' },
    detail: {
      en: 'Routed to `dbo.Audit_RejectedRows` with `CHECK`-enforced reason codes instead of silent drops.',
      ar: 'تُوجَّه إلى `dbo.Audit_RejectedRows` برموز سبب مضبوطة بقيود `CHECK` بدلاً من الحذف الصامت.',
    },
    tone: 'danger',
    evidence: {
      kind: 'audit',
      section: 'BI Project',
      quote:
        '4,599 rejected rows (`CXL`: 2,948, `NON_MERCH`: 699, `QTY_NONPOS`: 556, `PRICE_NONPOS`: 396, `CONVERT_ERROR`: 0, `NO_CATEGORY`: 0)',
    },
  },
  reasons: [
    {
      id: 'ledger.cxl',
      code: 'CXL',
      value: '2,948',
      label: { en: 'cancelled invoices', ar: 'فواتير ملغاة' },
      detail: {
        en: 'Cancellation credit lines (`Invoice` prefixed with `C`) isolated out of gross merchandise sales.',
        ar: 'سطور الإلغاء والمرتجعات معزولة عن مبيعات البضائع الصالحة.',
      },
      tone: 'danger',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: '`CXL`: 2,948, `NON_MERCH`: 699, `QTY_NONPOS`: 556, `PRICE_NONPOS`: 396',
      },
    },
    {
      id: 'ledger.nonmerch',
      code: 'NON_MERCH',
      value: '699',
      label: { en: 'non-merchandise lines', ar: 'بنود غير سلعية' },
      detail: {
        en: 'Postage, bank charges, and manual adjustments excluded from product cohort analytics.',
        ar: 'رسوم الشحن والبنوك والتسويات اليدوية مستبعدة من تحليلات المنتجات.',
      },
      tone: 'danger',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: '`CXL`: 2,948, `NON_MERCH`: 699, `QTY_NONPOS`: 556, `PRICE_NONPOS`: 396',
      },
    },
    {
      id: 'ledger.qty',
      code: 'QTY_NONPOS',
      value: '556',
      label: { en: 'non-positive quantity', ar: 'كمية غير موجبة' },
      detail: {
        en: 'Rows with `Quantity <= 0` caught and logged before entering the Star Schema.',
        ar: 'الصفوف ذات الكمية غير الموجبة (`<= 0`) تُسجَّل قبل دخول النموذج النجمي.',
      },
      tone: 'danger',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: '`QTY_NONPOS`: 556, `PRICE_NONPOS`: 396, `CONVERT_ERROR`: 0, `NO_CATEGORY`: 0',
      },
    },
    {
      id: 'ledger.price',
      code: 'PRICE_NONPOS',
      value: '396',
      label: { en: 'non-positive price', ar: 'سعر غير موجب' },
      detail: {
        en: 'Zero or negative unit prices routed to audit instead of distorting basket averages.',
        ar: 'الأسعار الصفرية أو السالبة تُحفظ في التدقيق حتى لا تشوّه متوسط السلة.',
      },
      tone: 'danger',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: '`QTY_NONPOS`: 556, `PRICE_NONPOS`: 396, `CONVERT_ERROR`: 0, `NO_CATEGORY`: 0',
      },
    },
    {
      id: 'ledger.convert',
      code: 'CONVERT_ERROR',
      value: '0',
      label: { en: 'type parse failures', ar: 'أخطاء تحويل الأنواع' },
      detail: {
        en: 'Safety-net contract throws SQL error `52001` if any `CONVERT_ERROR` ever exceeds `0`.',
        ar: 'شبكة الأمان توقف التحميل برمز الخطأ `52001` إذا تجاوزت أخطاء التحويل `0`.',
      },
      tone: 'zero',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: 'throws `52001` if `CONVERT_ERROR` or `NO_CATEGORY` > 0',
      },
    },
    {
      id: 'ledger.nocat',
      code: 'NO_CATEGORY',
      value: '0',
      label: { en: 'unmapped products', ar: 'منتجات بلا تصنيف' },
      detail: {
        en: 'All `4,537` product StockCodes resolve cleanly across `17` mapped categories (`0` orphans).',
        ar: 'جميع الـ `4,537` صنفاً مرتبطة بالكامل ضمن `17` فئة منتجات (`0` صفوف يتيمة).',
      },
      tone: 'zero',
      evidence: {
        kind: 'audit',
        section: 'BI Project',
        quote: '`QTY_NONPOS`: 556, `PRICE_NONPOS`: 396, `CONVERT_ERROR`: 0, `NO_CATEGORY`: 0',
      },
    },
  ],
};

export const CLIENT_LEDGER: ClientLedgerData = {
  master: {
    id: 'ledger.sales',
    code: 'Total Store Sales',
    value: '£3,302,897.96',
    label: { en: 'total store sales', ar: 'إجمالي مبيعات مطابَق' },
    detail: {
      en: 'Checked against raw source records across `10` automated quality checks down to `£0.01` before reaching your `Power BI` report.',
      ar: 'مُدقّق عبر `10` مجموعات اختبارات `SQL` آلية حتى دقة `£0.01` قبل الوصول إلى `Power BI`.',
    },
    tone: 'neutral',
    evidence: {
      kind: 'audit',
      section: 'BI Project',
      quote:
        'Total Store Sales `£3,302,897.96`, Identified Customer Sales `£2,920,360.60` (`88.42%`), Unknown Sales `£382,537.36`',
    },
  },
  identified: {
    id: 'ledger.identified',
    code: 'Tracked Customers · 88.42%',
    value: '£2,920,360.60',
    label: { en: 'tracked customer sales', ar: 'مبيعات العملاء المعرّفين' },
    detail: {
      en: 'Linked to `986` eligible customer accounts to measure lifetime (`71.10%`) and `90`-day (`44.00%`) repeat purchases accurately.',
      ar: 'منسوبة إلى `986` عميلاً مؤهلاً لحساب تكرار الشراء الكلي (`71.10%`) وتكرار `90` يوماً (`44.00%`).',
    },
    tone: 'accent',
    evidence: {
      kind: 'audit',
      section: 'BI Project',
      quote:
        'Identified Customer Sales `£2,920,360.60` (`88.42%`), Unknown Sales `£382,537.36`',
    },
  },
  unknown: {
    id: 'ledger.unknown',
    code: 'Guest Checkouts',
    value: '£382,537.36',
    label: { en: 'guest checkout sales', ar: 'مبيعات بلا معرّف عميل' },
    detail: {
      en: 'Separated cleanly from tracked customer accounts so total store revenue stays exact without distorting repeat-purchase rates.',
      ar: 'مفصولة بوضوح تحت `CustomerKey = -1` ليظل إجمالي الإيرادات دقيقاً وتظل مؤشرات الولاء غير مشوّهة.',
    },
    tone: 'neutral',
    evidence: {
      kind: 'audit',
      section: 'BI Project',
      quote:
        'Identified Customer Sales `£2,920,360.60` (`88.42%`), Unknown Sales `£382,537.36`',
    },
  },
  precision: {
    id: 'ledger.precision',
    code: 'Reconciliation Tolerance',
    value: '£0.01',
    label: { en: 'audit match tolerance', ar: 'حد المطابقة المالية' },
    detail: {
      en: 'Automated validation checks confirm reported dashboard totals match source files within `£0.01`.',
      ar: 'استعلامات تحقق آلية تؤكد تطابق مجاميع المستودع مع البيانات المصدرية حتى `£0.01`.',
    },
    tone: 'zero',
    evidence: {
      kind: 'audit',
      section: 'BI Project',
      quote:
        'Runs 10 assertion sections verifying row-count invariants, orphan foreign keys, Unknown member cleanliness, and sales totals down to `£0.01`.',
    },
  },
};
