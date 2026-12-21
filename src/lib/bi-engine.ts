import type { BiDataset, BiFactRow, FilterState, KpiSpec } from '@/types/bi';
import type { Metric, MetricFormat } from '@/types/content';

export interface GroupedDatum {
  readonly group: string;
  readonly values: Readonly<Record<string, number>>;
  readonly rowCount: number;
}

export interface CohortCell {
  readonly offset: number;
  readonly offsetLabel: string;
  readonly active: number | null;
  readonly ratePct: number | null;
}

export interface CohortRow {
  readonly cohort: string;
  readonly cohortSize: number;
  readonly isLeftCensored: boolean;
  readonly cells: readonly CohortCell[];
}

/**
 * Pure filter engine: returns rows matching every active dimension in `filters`.
 * An empty selection array or missing key means "no filter on this dimension".
 * Dimensions that a row does not declare are ignored so unrelated filters do not wipe rows.
 */
export function applyFilters(
  rows: readonly BiFactRow[],
  filters: FilterState,
  activeDims?: readonly string[],
): readonly BiFactRow[] {
  const entries = Object.entries(filters).filter(([key, selected]) => {
    if (selected.length === 0) return false;
    if (activeDims && !activeDims.includes(key)) return false;
    return true;
  });

  if (entries.length === 0) return rows;

  const lookup = entries.map(([key, selected]) => [key, new Set(selected)] as const);

  return rows.filter((row) =>
    lookup.every(([key, allowed]) => {
      const val = row.dims[key];
      if (val === undefined) return true;
      return allowed.has(val);
    }),
  );
}

/**
 * Pure KPI evaluator over filtered BI rows.
 * Returns `null` when a ratio denominator is 0 or a static metric is missing.
 */
export function computeKpi(
  rows: readonly BiFactRow[],
  spec: KpiSpec,
  projectMetrics?: readonly Metric[],
): number | null {
  switch (spec.kind) {
    case 'sum': {
      let total = 0;
      for (const row of rows) {
        total += row.measures[spec.measure] ?? 0;
      }
      return total;
    }

    case 'ratio': {
      let num = 0;
      let den = 0;
      for (const row of rows) {
        num += row.measures[spec.numerator] ?? 0;
        den += row.measures[spec.denominator] ?? 0;
      }
      if (den === 0) return null;
      const scale = spec.scale ?? 1;
      return (num / den) * scale;
    }

    case 'static': {
      const metric = projectMetrics?.find((m) => m.id === spec.metricId);
      return metric?.value ?? null;
    }
  }
}

/**
 * Groups filtered fact rows by `groupBy` dimension, summing requested `measures`.
 * Preserves first-seen group order for deterministic chart axes.
 */
export function groupForChart(
  rows: readonly BiFactRow[],
  groupBy: string,
  measures: readonly string[],
): readonly GroupedDatum[] {
  const order: string[] = [];
  const buckets = new Map<string, { sums: Record<string, number>; count: number }>();

  for (const row of rows) {
    const group = row.dims[groupBy];
    if (group === undefined) continue;

    let entry = buckets.get(group);
    if (!entry) {
      const sums: Record<string, number> = {};
      for (const m of measures) sums[m] = 0;
      entry = { sums, count: 0 };
      buckets.set(group, entry);
      order.push(group);
    }

    for (const m of measures) {
      entry.sums[m] = (entry.sums[m] ?? 0) + (row.measures[m] ?? 0);
    }
    entry.count += 1;
  }

  return order.map((group) => {
    const entry = buckets.get(group);
    return {
      group,
      values: entry ? entry.sums : {},
      rowCount: entry ? entry.count : 0,
    };
  });
}

/**
 * Extracts structured cohort matrix rows from a flat `BiFactRow[]` cohort dataset,
 * mapping negative sentinel values (`-1`) strictly to `null` (`n/a`) to honor `DimDate[IsObserved]`.
 */
export function buildCohortMatrix(rows: readonly BiFactRow[]): readonly CohortRow[] {
  const byCohort = new Map<
    string,
    { cohortSize: number; isLeftCensored: boolean; cells: CohortCell[] }
  >();

  for (const row of rows) {
    const cohort = row.dims.cohort;
    const offsetLabel = row.dims.offset;
    if (!cohort || !offsetLabel) continue;

    const offset = Number.parseInt(offsetLabel.replace(/^M/i, ''), 10);
    if (Number.isNaN(offset)) continue;

    let entry = byCohort.get(cohort);
    if (!entry) {
      entry = {
        cohortSize: row.measures.cohortSize ?? 0,
        isLeftCensored: row.dims.censored === 'yes',
        cells: [],
      };
      byCohort.set(cohort, entry);
    }

    const rawActive = row.measures.active ?? -1;
    const rawRate = row.measures.ratePct ?? -1;
    entry.cells.push({
      offset,
      offsetLabel,
      active: rawActive < 0 ? null : rawActive,
      ratePct: rawRate < 0 ? null : rawRate,
    });
  }

  return [...byCohort.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([cohort, data]) => ({
      cohort,
      cohortSize: data.cohortSize,
      isLeftCensored: data.isLeftCensored,
      cells: [...data.cells].sort((a, b) => a.offset - b.offset),
    }));
}

export function getDatasetById(
  datasets: readonly BiDataset[],
  id: string,
): BiDataset | undefined {
  return datasets.find((ds) => ds.id === id);
}

/**
 * Formats numbers using Latin digits with en-US grouping across both EN and AR
 * per portfolio-rules.md §1.4.
 */
export function formatBiValue(value: number | null, format: MetricFormat): string {
  if (value === null || !Number.isFinite(value)) return '—';

  switch (format) {
    case 'gbp':
      return `£${value.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    case 'usd':
      return `$${value.toLocaleString('en-US', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 2,
      })}`;
    case 'brl':
      return `R$${value.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    case 'percent':
      return `${value.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}%`;
    case 'duration':
      return `${value.toLocaleString('en-US', { maximumFractionDigits: 1 })}s`;
    case 'count':
      return Math.round(value).toLocaleString('en-US');
    case 'raw':
      return value.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }
}
