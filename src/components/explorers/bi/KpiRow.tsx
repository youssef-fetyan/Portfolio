'use client';

import { useT } from '@/context/hooks';
import { applyFilters, computeKpi, formatBiValue, getDatasetById } from '@/lib/bi-engine';
import type { ReceiptSelection } from '@/components/home/receipt-types';
import type { BiDataset, BiKpi, FilterState } from '@/types/bi';
import type { Metric } from '@/types/content';

export interface KpiRowProps {
  readonly kpis: readonly BiKpi[];
  readonly datasets: readonly BiDataset[];
  readonly filters: FilterState;
  readonly projectMetrics: readonly Metric[];
  readonly onSelectReceipt: (receipt: ReceiptSelection) => void;
}

export function KpiRow({
  kpis,
  datasets,
  filters,
  projectMetrics,
  onSelectReceipt,
}: KpiRowProps) {
  const t = useT();

  if (kpis.length === 0) return null;

  return (
    <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi) => {
        const ds = getDatasetById(datasets, kpi.datasetId);
        const filteredRows = ds ? applyFilters(ds.rows, filters) : [];
        const value = computeKpi(filteredRows, kpi.spec, projectMetrics);
        const staticMetricId = kpi.spec.kind === 'static' ? kpi.spec.metricId : undefined;
        const staticMetric = staticMetricId
          ? projectMetrics.find((m) => m.id === staticMetricId)
          : undefined;
        const display = staticMetric ? staticMetric.display : formatBiValue(value, kpi.format);
        const evidence = staticMetric?.evidence ?? ds?.evidence;

        return (
          <div
            key={kpi.id}
            className="flex flex-col justify-between gap-1 rounded-[8px] border border-line bg-surface-2/40 px-3.5 py-3"
          >
            <dt className="text-xs text-fg-subtle">{t(kpi.label)}</dt>
            <dd>
              {evidence ? (
                <button
                  type="button"
                  onClick={() =>
                    onSelectReceipt({
                      id: `bi-kpi-${kpi.id}`,
                      display,
                      label: kpi.label,
                      evidence,
                    })
                  }
                  onMouseEnter={() =>
                    onSelectReceipt({
                      id: `bi-kpi-${kpi.id}`,
                      display,
                      label: kpi.label,
                      evidence,
                    })
                  }
                  className="num receipt-underline cursor-pointer text-start text-base font-semibold text-fg transition-colors hover:text-accent-text sm:text-[1.02rem]"
                >
                  <bdi dir="ltr">{display}</bdi>
                </button>
              ) : (
                <span className="num text-base font-semibold text-fg sm:text-[1.02rem]">
                  <bdi dir="ltr">{display}</bdi>
                </span>
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
