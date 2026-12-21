'use client';

import { useCallback, useMemo, useState } from 'react';
import { useT } from '@/context/hooks';
import { getDatasetById } from '@/lib/bi-engine';
import { RichText } from '@/components/primitives/RichText';
import { MetricReceipt } from '@/components/home/MetricReceipt';
import type { ReceiptSelection } from '@/components/home/receipt-types';
import type { BiSandboxConfig, FilterState } from '@/types/bi';
import type { Metric } from '@/types/content';
import { ChartCard } from './ChartCard';
import { DagStrip } from './DagStrip';
import { EndpointList } from './EndpointList';
import { FilterBar } from './FilterBar';
import { KpiRow } from './KpiRow';

export interface BiSandboxExplorerProps {
  readonly config: BiSandboxConfig;
  readonly projectMetrics: readonly Metric[];
  readonly onSelectReceipt?: (receipt: ReceiptSelection) => void;
}

function buildDefaultFilters(config: BiSandboxConfig): FilterState {
  const init: Record<string, readonly string[]> = {};
  for (const dim of config.dimensions) {
    init[dim.key] = [...dim.defaultSelected];
  }
  return init;
}

export default function BiSandboxExplorer({
  config,
  projectMetrics,
  onSelectReceipt,
}: BiSandboxExplorerProps) {
  const t = useT();
  const defaultFilters = useMemo(() => buildDefaultFilters(config), [config]);
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [mobileReceipt, setMobileReceipt] = useState<ReceiptSelection | null>(null);

  const isModified = useMemo(
    () =>
      config.dimensions.some((dim) => {
        const current = filters[dim.key] ?? [];
        const def = dim.defaultSelected;
        if (current.length !== def.length) return true;
        return current.some((v, idx) => v !== def[idx]);
      }),
    [config.dimensions, filters],
  );

  const handleFilterChange = useCallback((dimKey: string, next: readonly string[]) => {
    setFilters((prev) => ({ ...prev, [dimKey]: next }));
  }, []);

  const handleReset = useCallback(() => {
    setFilters(defaultFilters);
  }, [defaultFilters]);

  const handleSelectReceipt = useCallback(
    (receipt: ReceiptSelection) => {
      onSelectReceipt?.(receipt);
      setMobileReceipt((prev) => (prev?.id === receipt.id ? null : receipt));
    },
    [onSelectReceipt],
  );

  return (
    <div className="overflow-hidden rounded-[10px] border border-line bg-surface">
      <FilterBar
        dimensions={config.dimensions}
        filters={filters}
        isModified={isModified}
        onChange={handleFilterChange}
        onReset={handleReset}
      />

      <div className="space-y-4 p-4">
        {config.scopeNote ? (
          <p className="border-s-2 border-accent/70 ps-3 text-xs leading-[1.65] text-fg-muted text-pretty rtl:leading-[1.8]">
            <RichText text={t(config.scopeNote)} />
          </p>
        ) : null}

        <KpiRow
          kpis={config.kpis}
          datasets={config.datasets}
          filters={filters}
          projectMetrics={projectMetrics}
          onSelectReceipt={handleSelectReceipt}
        />

        {mobileReceipt ? (
          <div className="lg:hidden">
            <MetricReceipt compact receipt={mobileReceipt} />
          </div>
        ) : null}

        <div className="grid min-w-0 gap-4 md:grid-cols-2">
          {config.charts.map((chart) => (
            <ChartCard
              key={chart.id}
              chart={chart}
              dataset={getDatasetById(config.datasets, chart.datasetId)}
              filters={filters}
              currency={config.currency}
            />
          ))}
        </div>

        {config.dagStrip ? <DagStrip config={config.dagStrip} /> : null}
        {config.endpointGroups && config.endpointGroups.length > 0 ? (
          <EndpointList groups={config.endpointGroups} />
        ) : null}
      </div>
    </div>
  );
}
