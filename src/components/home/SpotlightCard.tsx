'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getMetricById } from '@/data/projects';
import { RichText } from '@/components/primitives/RichText';
import { MetricReceipt } from './MetricReceipt';
import type { Metric, Project } from '@/types/content';

export interface SpotlightCardProps {
  readonly project: Project;
}

export function SpotlightCard({ project }: SpotlightCardProps) {
  const [openMetricId, setOpenMetricId] = useState<string | null>(null);
  const framing = project.framing.recruiter;
  const cardMetrics: readonly Metric[] = framing.cardMetricIds
    .map((id) => getMetricById(project, id))
    .filter((m): m is Metric => m !== undefined);
  const activeMetric = cardMetrics.find((m) => m.id === openMetricId);

  return (
    <article
      data-project-slug={project.slug}
      className="rounded-[12px] border border-line-strong bg-surface-2 p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-[68ch] space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-[13px]">
            <span className="font-semibold text-accent-text">Database Internals Spotlight</span>
            <span aria-hidden="true" className="text-line-strong">
              ·
            </span>
            <span className="text-fg-subtle">{project.archetype.en}</span>
          </div>

          <h3 className="text-lg font-bold tracking-[-0.015em] text-fg">
            <Link
              href={`/work/${project.slug}`}
              className="transition-colors hover:text-accent-text"
            >
              {project.title.en}
            </Link>
          </h3>

          <p className="text-[13.5px] leading-[1.65] text-fg-muted text-pretty">
            <RichText text={framing.summary.en} />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {cardMetrics.map((metric) => (
            <button
              key={metric.id}
              type="button"
              onClick={() =>
                setOpenMetricId((prev) => (prev === metric.id ? null : metric.id))
              }
              aria-expanded={openMetricId === metric.id}
              className="min-h-[44px] cursor-pointer text-start sm:min-h-0"
            >
              <span className="num receipt-underline block whitespace-nowrap text-base font-bold text-fg transition-colors hover:text-accent-text">
                {metric.display}
              </span>
              <span className="mt-0.5 block text-[13px] text-fg-subtle">{metric.label.en}</span>
            </button>
          ))}

          <Link
            href={`/work/${project.slug}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-line-strong bg-surface px-3.5 text-[13px] font-semibold text-fg transition-colors hover:border-accent hover:text-accent-text sm:min-h-[38px]"
          >
            <span>Open interactive lab</span>
            <ArrowRight size={13} strokeWidth={1.7} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {activeMetric ? (
        <div className="mt-4">
          <MetricReceipt
            compact
            receipt={{
              id: activeMetric.id,
              display: activeMetric.display,
              label: activeMetric.label,
              contextTitle: project.title,
              evidence: activeMetric.evidence,
            }}
          />
        </div>
      ) : null}
    </article>
  );
}
