'use client';

import { useState } from 'react';
import { useDict } from '@/context/hooks';
import { cn } from '@/lib/cn';
import { Ltr } from '@/components/primitives/Ltr';
import type { CohortRow } from '@/lib/bi-engine';

export interface CohortHeatmapProps {
  readonly rows: readonly CohortRow[];
}

function cellBackground(ratePct: number | null, offset: number): string {
  if (ratePct === null) return 'transparent';
  if (offset === 0) return 'color-mix(in oklab, var(--accent) 26%, var(--surface))';
  if (ratePct <= 0) return 'var(--surface)';
  const intensity = Math.min(58, Math.max(10, Math.round(ratePct * 1.15)));
  return `color-mix(in oklab, var(--accent) ${intensity}%, var(--surface))`;
}

export function CohortHeatmap({ rows }: CohortHeatmapProps) {
  const dict = useDict();
  const [maxOffset, setMaxOffset] = useState<12 | 23>(12);

  if (rows.length === 0) {
    return <p className="py-6 text-center text-xs text-fg-subtle">{dict.bi.emptyState}</p>;
  }

  const visibleOffsets = Array.from({ length: maxOffset + 1 }, (_, i) => i);

  return (
    <div className="min-w-0 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="text-fg-subtle">{dict.bi.cohortHint}</p>
        <div className="inline-flex items-center gap-1 rounded-[6px] border border-line bg-surface-2 p-0.5">
          {([12, 23] as const).map((limit) => (
            <button
              key={limit}
              type="button"
              aria-pressed={maxOffset === limit}
              onClick={() => setMaxOffset(limit)}
              className={cn(
                'num min-h-[44px] cursor-pointer rounded-[4px] px-2.5 text-xs font-medium transition-colors sm:min-h-[28px]',
                maxOffset === limit ? 'bg-cta text-cta-fg' : 'text-fg-muted hover:text-fg',
              )}
            >
              M0–M{limit}
            </button>
          ))}
        </div>
      </div>

      <Ltr className="max-h-[360px] w-full max-w-full overflow-x-auto overflow-y-auto rounded-[6px] border border-line bg-surface">
        <table className="w-full border-collapse text-xs">
          <thead className="sticky top-0 z-10 bg-surface-2 text-fg-subtle">
            <tr>
              <th className="sticky start-0 z-20 border-b border-e border-line bg-surface-2 px-2.5 py-2 text-start font-medium">
                {dict.bi.cohortLabel}
              </th>
              <th className="num border-b border-e border-line px-2 py-2 text-end font-medium">n</th>
              {visibleOffsets.map((m) => (
                <th key={m} className="num border-b border-line px-1.5 py-2 text-center font-medium">
                  M{m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => (
              <tr key={row.cohort}>
                <td className="num sticky start-0 z-10 whitespace-nowrap border-e border-line bg-surface px-2.5 py-1.5 font-medium text-fg">
                  <span>{row.cohort}</span>
                  {row.isLeftCensored ? (
                    <span className="ms-1.5 text-danger" title={dict.bi.leftCensoredTitle}>
                      *
                    </span>
                  ) : null}
                </td>
                <td className="num border-e border-line px-2 py-1.5 text-end text-fg-muted">
                  {row.cohortSize}
                </td>
                {visibleOffsets.map((m) => {
                  const cell = row.cells[m];
                  const rate = cell?.ratePct ?? null;
                  const active = cell?.active ?? null;
                  return (
                    <td
                      key={m}
                      style={{ backgroundColor: cellBackground(rate, m) }}
                      title={
                        rate === null
                          ? `${row.cohort} M${m}: ${dict.bi.cohortNotObserved}`
                          : `${row.cohort} M${m}: ${active ?? 0}/${row.cohortSize} (${rate.toFixed(1)}%)`
                      }
                      className={cn(
                        'num whitespace-nowrap border-e border-line/50 px-1.5 py-1.5 text-center',
                        rate === null ? 'text-fg-subtle/70' : 'text-fg',
                      )}
                    >
                      {rate === null ? 'n/a' : `${Math.round(rate)}%`}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Ltr>
    </div>
  );
}
