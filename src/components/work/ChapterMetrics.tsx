'use client';

import { useState } from 'react';
import { useDict, useT } from '@/context/hooks';
import { getRenderableMetrics } from '@/data/projects';
import { MetricReceipt } from '@/components/home/MetricReceipt';
import type { ReceiptSelection } from '@/components/home/receipt-types';
import type { Metric, Project } from '@/types/content';

export interface ChapterMetricsProps {
  readonly project: Project;
  readonly onSelectReceipt: (receipt: ReceiptSelection) => void;
}

export function ChapterMetrics({ project, onSelectReceipt }: ChapterMetricsProps) {
  const dict = useDict();
  const t = useT();
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(null);

  const metrics = getRenderableMetrics(project);
  if (metrics.length === 0) return null;

  const activeMobileMetric = metrics.find((m) => m.id === mobileOpenId);

  const handleTrigger = (metric: Metric, toggleMobile: boolean) => {
    onSelectReceipt({
      id: metric.id,
      display: metric.display,
      label: metric.label,
      contextTitle: project.title,
      evidence: metric.evidence,
    });
    if (toggleMobile) {
      setMobileOpenId((prev) => (prev === metric.id ? null : metric.id));
    }
  };

  return (
    <section aria-labelledby="chapter-metrics-heading" className="border-b border-line py-7">
      <h2 id="chapter-metrics-heading" className="mb-4 text-[13px] font-medium text-fg-subtle">
        {dict.chapter.keyMetricsHeading}
      </h2>

      <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
        {metrics.map((metric) => (
          <div key={metric.id} className="space-y-1">
            <dd>
              <button
                type="button"
                onMouseEnter={() => handleTrigger(metric, false)}
                onFocus={() => handleTrigger(metric, false)}
                onClick={() => handleTrigger(metric, true)}
                aria-expanded={mobileOpenId === metric.id}
                className="num receipt-underline min-h-[44px] cursor-pointer whitespace-nowrap text-lg font-semibold text-fg transition-colors hover:text-accent-text sm:min-h-0"
              >
                <bdi dir="ltr">{metric.display}</bdi>
              </button>
            </dd>
            <dt className="text-[13px] leading-[1.45] text-fg-subtle">{t(metric.label)}</dt>
          </div>
        ))}
      </dl>

      {activeMobileMetric ? (
        <div className="lg:hidden">
          <MetricReceipt
            compact
            receipt={{
              id: activeMobileMetric.id,
              display: activeMobileMetric.display,
              label: activeMobileMetric.label,
              contextTitle: project.title,
              evidence: activeMobileMetric.evidence,
            }}
          />
        </div>
      ) : null}
    </section>
  );
}
