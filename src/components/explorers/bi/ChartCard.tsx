'use client';

import { useMemo, useState } from 'react';
import { BarChart3, Table2 } from 'lucide-react';
import { useDict, useT } from '@/context/hooks';
import { applyFilters, buildCohortMatrix, groupForChart } from '@/lib/bi-engine';
import { cn } from '@/lib/cn';
import { RichText } from '@/components/primitives/RichText';
import type { BiChart, BiDataset, FilterState } from '@/types/bi';
import type { MetricFormat } from '@/types/content';
import { DataTableFallback } from './DataTableFallback';
import { BarChartView } from './charts/BarChartView';
import { BarHorizontal } from './charts/BarHorizontal';
import { CohortHeatmap } from './charts/CohortHeatmap';
import { ReconciliationBar } from './charts/ReconciliationBar';
import { ScatterBubble } from './charts/ScatterBubble';
import { TrendArea } from './charts/TrendArea';

export interface ChartCardProps {
  readonly chart: BiChart;
  readonly dataset: BiDataset | undefined;
  readonly filters: FilterState;
  readonly currency: 'gbp' | 'usd' | 'brl';
}

function inferChartFormat(chart: BiChart, currency: 'gbp' | 'usd' | 'brl'): MetricFormat {
  const firstMeasure = chart.measures[0] ?? '';
  if (/pct|rate|acc|share|importance/i.test(firstMeasure)) return 'percent';
  if (/sales|gmv|revenue|basket/i.test(firstMeasure)) return currency;
  return 'count';
}

export function ChartCard({ chart, dataset, filters, currency }: ChartCardProps) {
  const dict = useDict();
  const t = useT();
  const [asTable, setAsTable] = useState(false);

  const filteredRows = useMemo(
    () => (dataset ? applyFilters(dataset.rows, filters, chart.respondsTo) : []),
    [chart.respondsTo, dataset, filters],
  );

  const grouped = useMemo(
    () => groupForChart(filteredRows, chart.groupBy, chart.measures),
    [chart.groupBy, chart.measures, filteredRows],
  );

  const cohortRows = useMemo(
    () => (chart.kind === 'cohort-heatmap' ? buildCohortMatrix(filteredRows) : undefined),
    [chart.kind, filteredRows],
  );

  const format = inferChartFormat(chart, currency);
  const fullWidth =
    chart.kind === 'area' || chart.kind === 'reconciliation' || chart.kind === 'cohort-heatmap';

  const dangerKeys = useMemo(
    () =>
      filteredRows
        .filter((r) => r.dims.stage === 'rejected' || r.dims.tone === 'danger')
        .map((r) => r.dims[chart.groupBy])
        .filter((v): v is string => v !== undefined),
    [chart.groupBy, filteredRows],
  );

  return (
    <section
      className={cn(
        'flex min-w-0 flex-col justify-between gap-3 rounded-[8px] border border-line bg-surface p-4',
        fullWidth && 'md:col-span-2',
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xs font-semibold text-fg">{t(chart.title)}</h3>
        <button
          type="button"
          aria-pressed={asTable}
          onClick={() => setAsTable((prev) => !prev)}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[5px] border border-line bg-surface-2 px-2.5 text-xs font-medium text-fg-muted transition-colors hover:border-line-strong hover:text-fg sm:min-h-[28px]"
        >
          {asTable ? (
            <>
              <BarChart3 size={12} strokeWidth={1.6} aria-hidden="true" />
              <span>{dict.bi.viewChart}</span>
            </>
          ) : (
            <>
              <Table2 size={12} strokeWidth={1.6} aria-hidden="true" />
              <span>{dict.bi.viewTable}</span>
            </>
          )}
        </button>
      </div>

      {asTable ? (
        <DataTableFallback
          data={grouped}
          measures={chart.measures}
          format={format}
          {...(cohortRows ? { cohortRows } : {})}
        />
      ) : filteredRows.length === 0 ? (
        <p className="py-10 text-center text-xs text-fg-subtle">{dict.bi.emptyState}</p>
      ) : chart.kind === 'reconciliation' ? (
        <ReconciliationBar rows={filteredRows} measure={chart.measures[0] ?? 'rows'} />
      ) : chart.kind === 'cohort-heatmap' ? (
        <CohortHeatmap rows={cohortRows ?? []} />
      ) : chart.kind === 'area' ? (
        <TrendArea data={grouped} measures={chart.measures} format={format} />
      ) : chart.kind === 'bar' ? (
        <BarChartView
          data={grouped}
          measures={chart.measures}
          format={format}
          dangerKeys={dangerKeys}
        />
      ) : chart.kind === 'scatter' ? (
        <ScatterBubble data={grouped} measures={chart.measures} />
      ) : (
        <BarHorizontal
          data={grouped}
          measures={chart.measures}
          format={format}
          dangerKeys={dangerKeys}
        />
      )}

      {chart.note ? (
        <p className="border-t border-line pt-2.5 text-xs leading-[1.6] text-fg-subtle text-pretty">
          <RichText text={t(chart.note)} />
        </p>
      ) : null}
    </section>
  );
}
