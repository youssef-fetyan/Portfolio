'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getRepoUrl } from '@/config/links';
import { getMetricById } from '@/data/projects';
import { RichText } from '@/components/primitives/RichText';
import { MetricReceipt } from './MetricReceipt';
import { RailSchematic } from './RailSchematic';
import { SpecimenPreview } from './SpecimenPreview';
import type { Metric, Project } from '@/types/content';

export interface ProjectGridCardProps {
  readonly project: Project;
}

export function ProjectGridCard({ project }: ProjectGridCardProps) {
  const [openMetricId, setOpenMetricId] = useState<string | null>(null);
  const framing = project.framing.recruiter;
  const repoUrl = getRepoUrl(project.slug);
  const coverImage = project.gallery.find((img) => img.role === 'cover');
  const cardMetrics: readonly Metric[] = framing.cardMetricIds
    .map((id) => getMetricById(project, id))
    .filter((m): m is Metric => m !== undefined);
  const activeMetric = cardMetrics.find((m) => m.id === openMetricId);
  const stackSummary = project.stack
    .flatMap((g) => g.items)
    .slice(0, 3)
    .map((item) => item.split('(')[0]?.trim() ?? item);

  return (
    <article
      data-project-slug={project.slug}
      className="flex flex-col justify-between rounded-[12px] border border-line bg-surface p-6 transition-colors hover:border-line-strong"
    >
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
          <span className="font-medium text-accent-text">{project.archetype.en}</span>
          {project.period ? (
            <span className="text-fg-subtle">{project.period.en}</span>
          ) : null}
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

        <div className="pt-1">
          {coverImage ? (
            <SpecimenPreview project={project} image={coverImage} variant="row" />
          ) : (
            <RailSchematic project={project} />
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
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
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-[13px]">
        <div className="flex items-center gap-4">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-accent-text transition-colors hover:underline sm:min-h-0"
          >
            <span>Read case study</span>
            <ArrowRight size={13} strokeWidth={1.7} aria-hidden="true" />
          </Link>

          {repoUrl ? (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 text-fg-subtle transition-colors hover:text-fg sm:min-h-0"
            >
              <span>Code</span>
              <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <span className="text-xs text-fg-subtle">{stackSummary.join(' · ')}</span>
      </div>
    </article>
  );
}
