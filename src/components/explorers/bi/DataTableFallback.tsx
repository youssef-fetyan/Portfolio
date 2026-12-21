'use client';

import { useDict } from '@/context/hooks';
import { formatBiValue, type CohortRow, type GroupedDatum } from '@/lib/bi-engine';
import type { MetricFormat } from '@/types/content';

export interface DataTableFallbackProps {
  readonly data: readonly GroupedDatum[];
  readonly measures: readonly string[];
  readonly format: MetricFormat;
  readonly cohortRows?: readonly CohortRow[];
}

export function DataTableFallback({
  data,
  measures,
  format,
  cohortRows,
}: DataTableFallbackProps) {
  const dict = useDict();

  if (cohortRows && cohortRows.length > 0) {
    const offsets = cohortRows[0]?.cells ?? [];
    return (
      <div className="max-h-[300px] overflow-auto rounded-[6px] border border-line">
        <table className="w-full border-collapse text-start text-xs">
          <thead className="sticky top-0 bg-surface-2 text-fg-subtle">
            <tr>
              <th className="border-b border-line px-2.5 py-2 text-start font-medium">
                {dict.bi.cohortLabel}
              </th>
              <th className="border-b border-line px-2.5 py-2 text-end font-medium">n</th>
              {offsets.map((c) => (
                <th key={c.offset} className="num border-b border-line px-2 py-2 text-end font-medium">
                  {c.offsetLabel}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {cohortRows.map((row) => (
              <tr key={row.cohort} className="hover:bg-surface-hover">
                <td className="num whitespace-nowrap px-2.5 py-1.5 font-medium text-fg">
                  <bdi dir="ltr">{row.cohort}</bdi>
                </td>
                <td className="num px-2.5 py-1.5 text-end text-fg-muted">
                  <bdi dir="ltr">{row.cohortSize}</bdi>
                </td>
                {row.cells.map((cell) => (
                  <td key={cell.offset} className="num px-2 py-1.5 text-end text-fg-muted">
                    <bdi dir="ltr">{cell.ratePct === null ? 'n/a' : `${cell.ratePct.toFixed(1)}%`}</bdi>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (data.length === 0) {
    return <p className="py-6 text-center text-xs text-fg-subtle">{dict.bi.emptyState}</p>;
  }

  return (
    <div className="max-h-[280px] overflow-auto rounded-[6px] border border-line">
      <table className="w-full border-collapse text-start text-xs">
        <thead className="sticky top-0 bg-surface-2 text-fg-subtle">
          <tr>
            <th className="border-b border-line px-3 py-2 text-start font-medium">
              {dict.bi.tableColumnLabel}
            </th>
            {measures.map((m) => (
              <th key={m} className="num border-b border-line px-3 py-2 text-end font-medium">
                <bdi dir="ltr">{m}</bdi>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {data.map((row) => (
            <tr key={row.group} className="hover:bg-surface-hover">
              <td className="px-3 py-2 font-medium text-fg">
                <bdi dir="ltr">{row.group}</bdi>
              </td>
              {measures.map((m) => (
                <td key={m} className="num px-3 py-2 text-end text-fg-muted">
                  <bdi dir="ltr">{formatBiValue(row.values[m] ?? 0, format)}</bdi>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
