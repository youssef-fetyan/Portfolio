'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getRepoUrl } from '@/config/links';
import { getRenderableMetrics } from '@/data/projects';
import { resolveCardSchematic } from '@/lib/schematic-layout';
import { RichText } from '@/components/primitives/RichText';
import { MetricReceipt } from './MetricReceipt';
import type { Metric, Project } from '@/types/content';

export interface FeaturedProjectCardProps {
  readonly project: Project;
}

export function FeaturedProjectCard({ project }: FeaturedProjectCardProps) {
  const [openMetricId, setOpenMetricId] = useState<string | null>(null);
  const framing = project.framing.recruiter;
  const repoUrl = getRepoUrl(project.slug);
  const metrics = getRenderableMetrics(project).slice(0, 3);
  const activeMetric = metrics.find((m) => m.id === openMetricId);
  const schematic = resolveCardSchematic(project);
  const topNodes = schematic.nodes.filter((n) => n.row === 0);
  const bottomNodes = schematic.nodes.filter((n) => n.row === 1);

  const toggleMetric = (metric: Metric) => {
    setOpenMetricId((prev) => (prev === metric.id ? null : metric.id));
  };

  return (
    <article className="rounded-[12px] border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-5">
        <div className="space-y-1.5">
          <p className="text-[13px] font-medium text-accent-text">{project.archetype.en}</p>
          <h3 className="text-xl font-bold tracking-[-0.015em] text-fg sm:text-2xl">
            <Link
              href={`/work/${project.slug}`}
              className="transition-colors hover:text-accent-text"
            >
              {project.title.en}
            </Link>
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {metrics.map((metric) => (
            <button
              key={metric.id}
              type="button"
              onClick={() => toggleMetric(metric)}
              aria-expanded={openMetricId === metric.id}
              className="min-h-[44px] cursor-pointer text-start sm:min-h-0"
            >
              <span className="num receipt-underline block whitespace-nowrap text-lg font-bold text-fg transition-colors hover:text-accent-text">
                {metric.display}
              </span>
              <span className="mt-0.5 block text-[13px] text-fg-subtle">{metric.label.en}</span>
            </button>
          ))}
        </div>
      </div>

      {activeMetric ? (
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
      ) : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
        <div className="flex flex-col justify-between space-y-5">
          <div className="space-y-4 text-sm leading-[1.68]">
            <div>
              <p className="mb-1 text-[13px] font-semibold text-fg">Problem</p>
              <p className="text-fg-muted text-pretty">
                <RichText text={framing.question.en} />
              </p>
            </div>
            <div>
              <p className="mb-1 text-[13px] font-semibold text-fg">Architecture</p>
              <p className="text-fg-muted text-pretty">
                <RichText text={framing.summary.en} />
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {topNodes.length > 0 ? (
              <div className="num flex flex-wrap items-center gap-x-2 gap-y-1 rounded-[6px] border border-line bg-code-bg px-3 py-2 text-xs text-fg-muted">
                {topNodes.map((node, idx) => (
                  <span key={node.id} className="inline-flex items-center gap-2">
                    {idx > 0 ? (
                      <span aria-hidden="true" className="text-accent-text">
                        →
                      </span>
                    ) : null}
                    <span className={idx === topNodes.length - 1 ? 'text-fg' : undefined}>
                      {node.label}
                    </span>
                  </span>
                ))}
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-5 text-[13px] font-semibold">
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-accent-text transition-colors hover:underline sm:min-h-0"
              >
                <span>Read architecture chapter</span>
                <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
              </Link>

              {repoUrl ? (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 font-medium text-fg-subtle transition-colors hover:text-fg sm:min-h-0"
                >
                  <span>GitHub repository</span>
                  <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[8px] border border-line bg-code-bg p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5 text-xs">
            <span className="num font-medium text-fg-muted">{schematic.headerLeft}</span>
            <span className="num text-verified">{schematic.headerRight}</span>
          </div>

          <div className="space-y-3">
            <ol className="space-y-1.5">
              {topNodes.map((node) => (
                <li
                  key={node.id}
                  className="flex items-baseline justify-between gap-3 border-s-2 border-accent-border ps-2.5 text-xs"
                >
                  <span className="num font-medium text-fg">{node.label}</span>
                  <span className="truncate text-fg-muted">{node.sublabel}</span>
                </li>
              ))}
            </ol>

            {bottomNodes.length > 0 ? (
              <ol className="space-y-1.5 border-t border-dashed border-line pt-2.5">
                {bottomNodes.map((node) => (
                  <li
                    key={node.id}
                    className="flex items-baseline justify-between gap-3 border-s-2 border-verified ps-2.5 text-xs"
                  >
                    <span className="num font-medium text-fg">{node.label}</span>
                    <span className="truncate text-fg-muted">{node.sublabel}</span>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>

          {schematic.footerRight ? (
            <p className="num mt-3 border-t border-line pt-2.5 text-xs text-fg-subtle">
              {schematic.footerRight}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
