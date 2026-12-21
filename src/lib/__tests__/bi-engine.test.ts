import { describe, expect, it } from 'vitest';
import extractedBundle from '@/content/extracted/customer-retention.json';
import {
  applyFilters,
  buildCohortMatrix,
  computeKpi,
  formatBiValue,
  getDatasetById,
  groupForChart,
} from '@/lib/bi-engine';
import type { BiDataset, BiFactRow } from '@/types/bi';
import type { Metric } from '@/types/content';

const SAMPLE_ROWS: readonly BiFactRow[] = [
  { dims: { scope: 'lifetime', category: 'Home', year: '2010' }, measures: { sales: 1200, customers: 100, repeats: 71 } },
  { dims: { scope: 'lifetime', category: 'Gift', year: '2010' }, measures: { sales: 800, customers: 50, repeats: 35 } },
  { dims: { scope: '90d', category: 'Home', year: '2011' }, measures: { sales: 600, customers: 80, repeats: 36 } },
  { dims: { scope: '90d', category: 'Gift', year: '2011' }, measures: { sales: 400, customers: 20, repeats: 8 } },
];

describe('bi-engine pure functions', () => {
  it('filters rows by active dimensions and ignores empty or undeclared dims', () => {
    expect(applyFilters(SAMPLE_ROWS, {})).toHaveLength(4);
    expect(applyFilters(SAMPLE_ROWS, { scope: [] })).toHaveLength(4);
    expect(applyFilters(SAMPLE_ROWS, { scope: ['90d'] })).toHaveLength(2);
    expect(applyFilters(SAMPLE_ROWS, { scope: ['90d'], category: ['Gift'] })).toHaveLength(1);
    // Undeclared dimension on rows does not wipe rows
    expect(applyFilters(SAMPLE_ROWS, { nonexistent: ['foo'] })).toHaveLength(4);
    // Restricting activeDims ignores filters outside activeDims
    expect(applyFilters(SAMPLE_ROWS, { scope: ['90d'], category: ['Gift'] }, ['scope'])).toHaveLength(2);
  });

  it('computes sum, ratio, static, and zero-denominator KPIs safely', () => {
    expect(computeKpi(SAMPLE_ROWS, { kind: 'sum', measure: 'sales' })).toBe(3000);
    expect(
      computeKpi(
        applyFilters(SAMPLE_ROWS, { scope: ['90d'] }),
        { kind: 'ratio', numerator: 'repeats', denominator: 'customers', scale: 100 },
      ),
    ).toBe(44);
    expect(
      computeKpi([], { kind: 'ratio', numerator: 'repeats', denominator: 'customers', scale: 100 }),
    ).toBeNull();
    expect(
      computeKpi(SAMPLE_ROWS, { kind: 'ratio', numerator: 'repeats', denominator: 'customers' }),
    ).toBeCloseTo(150 / 250, 6);

    const mockMetrics: readonly Metric[] = [
      {
        id: 'test.metric',
        label: { en: 'Test', ar: 'اختبار' },
        display: '42',
        value: 42,
        format: 'count',
        evidence: { kind: 'attested', source: 'unit-test' },
      },
    ];
    expect(computeKpi(SAMPLE_ROWS, { kind: 'static', metricId: 'test.metric' }, mockMetrics)).toBe(42);
    expect(computeKpi(SAMPLE_ROWS, { kind: 'static', metricId: 'missing' }, mockMetrics)).toBeNull();
  });

  it('groups rows deterministically and preserves insertion order', () => {
    const grouped = groupForChart(SAMPLE_ROWS, 'category', ['sales', 'customers']);
    expect(grouped).toEqual([
      { group: 'Home', values: { sales: 1800, customers: 180 }, rowCount: 2 },
      { group: 'Gift', values: { sales: 1200, customers: 70 }, rowCount: 2 },
    ]);
    expect(groupForChart(SAMPLE_ROWS, 'missingDim', ['sales'])).toEqual([]);
  });

  it('formats GBP, USD, BRL, percent, duration, count, raw, and null consistently', () => {
    expect(formatBiValue(3302897.96, 'gbp')).toBe('£3,302,897.96');
    expect(formatBiValue(435.8, 'usd')).toBe('$435.8');
    expect(formatBiValue(1234.5, 'brl')).toBe('R$1,234.50');
    expect(formatBiValue(71.1, 'percent')).toBe('71.10%');
    expect(formatBiValue(5, 'duration')).toBe('5s');
    expect(formatBiValue(170078, 'count')).toBe('170,078');
    expect(formatBiValue(3.456, 'raw')).toBe('3.46');
    expect(formatBiValue(null, 'gbp')).toBe('—');
  });

  it('reconciles the extracted Customer Retention bundle to every audited figure', () => {
    const datasets = extractedBundle.datasets as unknown as readonly BiDataset[];

    const reconciliation = getDatasetById(datasets, 'cr_reconciliation');
    if (!reconciliation) throw new Error('Missing cr_reconciliation dataset');
    const totalRows = computeKpi(reconciliation.rows, { kind: 'sum', measure: 'rows' });
    const validRows = computeKpi(
      applyFilters(reconciliation.rows, { stage: ['valid'] }),
      { kind: 'sum', measure: 'rows' },
    );
    const rejectedRows = computeKpi(
      applyFilters(reconciliation.rows, { stage: ['rejected'] }),
      { kind: 'sum', measure: 'rows' },
    );
    expect(totalRows).toBe(170078);
    expect(validRows).toBe(165479);
    expect(rejectedRows).toBe(4599);

    const monthly = getDatasetById(datasets, 'cr_monthly_sales');
    if (!monthly) throw new Error('Missing cr_monthly_sales dataset');
    expect(computeKpi(monthly.rows, { kind: 'sum', measure: 'totalSales' })).toBeCloseTo(3302897.96, 1);

    const scopes = getDatasetById(datasets, 'cr_scopes');
    if (!scopes) throw new Error('Missing cr_scopes dataset');
    const lifeRate = computeKpi(applyFilters(scopes.rows, { scope: ['lifetime'] }), {
      kind: 'ratio',
      numerator: 'repeatCustomers',
      denominator: 'customers',
      scale: 100,
    });
    const d90Rate = computeKpi(applyFilters(scopes.rows, { scope: ['90d'] }), {
      kind: 'ratio',
      numerator: 'repeatCustomers',
      denominator: 'customers',
      scale: 100,
    });
    const mlRate = computeKpi(applyFilters(scopes.rows, { scope: ['ml_primary'] }), {
      kind: 'ratio',
      numerator: 'repeatCustomers',
      denominator: 'customers',
      scale: 100,
    });
    expect(lifeRate).toBeCloseTo(71.1, 2);
    expect(d90Rate).toBeCloseTo(44.0, 2);
    expect(mlRate).toBeCloseTo(40.86, 2);

    const cohorts = getDatasetById(datasets, 'cr_cohorts');
    if (!cohorts) throw new Error('Missing cr_cohorts dataset');
    const matrix = buildCohortMatrix(cohorts.rows);
    expect(matrix).toHaveLength(25);
    expect(matrix[0]?.cohort).toBe('2009-12');
    expect(matrix[0]?.isLeftCensored).toBe(true);
    // Latest cohort 2011-12 has only M0 observed; M1..M23 are null (n/a)
    const lastCohort = matrix[matrix.length - 1];
    expect(lastCohort?.cohort).toBe('2011-12');
    expect(lastCohort?.cells[0]?.ratePct).toBe(100);
    expect(lastCohort?.cells[1]?.ratePct).toBeNull();
  });
});
