'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getRepoUrl } from '@/config/links';
import { useApp, useDict, useT } from '@/context/hooks';
import { getMetricById } from '@/data/projects';
import { pathFor } from '@/i18n/config';
import { cn } from '@/lib/cn';
import { RichText } from '@/components/primitives/RichText';
import { MetricReceipt } from './MetricReceipt';
import { SpecimenPreview } from './SpecimenPreview';
import type { Metric, Project } from '@/types/content';
import type { ReceiptSelection } from './receipt-types';

export interface ProblemRowProps {
  readonly project: Project;
  readonly indexLabel: string;
  readonly isActive: boolean;
  readonly onActivateProject: (slug: string) => void;
  readonly onSelectReceipt: (receipt: ReceiptSelection) => void;
}

export function ProblemRow({
  project,
  indexLabel,
  isActive,
  onActivateProject,
  onSelectReceipt,
}: ProblemRowProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();
  const [openMobileMetricId, setOpenMobileMetricId] = useState<string | null>(null);

  const isClient = prefs.mode === 'client';
  const framing = project.framing[prefs.mode];
  const chapterHref = pathFor(prefs.lang, prefs.mode, project.slug);
  const repoUrl = getRepoUrl(project.slug);
  const coverImage = project.gallery.find((img) => img.role === 'cover');
  const showInlineClientSpecimen = Boolean(isClient && coverImage);

  const cardMetrics: readonly Metric[] = framing.cardMetricIds
    .map((id) => getMetricById(project, id))
    .filter((m): m is Metric => m !== undefined);

  const activeMobileMetric = cardMetrics.find((m) => m.id === openMobileMetricId);

  const triggerReceipt = (metric: Metric, toggleMobile: boolean) => {
    onActivateProject(project.slug);
    onSelectReceipt({
      id: metric.id,
      display: metric.display,
      label: metric.label,
      contextTitle: project.title,
      evidence: metric.evidence,
    });
    if (toggleMobile) {
      setOpenMobileMetricId((prev) => (prev === metric.id ? null : metric.id));
    }
  };

  return (
    <article
      data-project-slug={project.slug}
      onMouseEnter={() => onActivateProject(project.slug)}
      onFocus={() => onActivateProject(project.slug)}
      className={cn(
        'group py-8 first:pt-0 last:pb-0 transition-colors duration-150 sm:py-9',
        isActive && 'text-fg',
      )}
    >
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[13px] text-fg-subtle">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="num font-semibold text-fg-subtle">
            <bdi dir="ltr">{indexLabel}</bdi>
          </span>
          <span aria-hidden="true" className="text-line-strong">
            ·
          </span>
          <span className="font-medium text-accent-text">{t(project.archetype)}</span>
        </div>
        {project.period ? (
          <span className="text-fg-subtle">
            <bdi dir="ltr">{t(project.period)}</bdi>
          </span>
        ) : null}
      </div>

      <div
        className={cn(
          showInlineClientSpecimen && 'grid gap-5 sm:grid-cols-[minmax(0,1fr)_224px] sm:items-start',
        )}
      >
        <div className="min-w-0">
          <h3 className="text-[1.15rem] leading-[1.3] font-semibold tracking-[-0.01em] text-fg text-pretty sm:text-[1.25rem]">
            <Link
              href={chapterHref}
              className="transition-colors duration-150 hover:text-accent-text"
            >
              {t(project.title)}
            </Link>
          </h3>

          <p className="mt-1.5 font-display text-[1.45rem] leading-[1.2] font-medium text-fg/85 text-pretty sm:text-[1.68rem] rtl:text-[1.48rem] rtl:leading-[1.3] sm:rtl:text-[1.75rem]">
            <Link
              href={chapterHref}
              className="transition-colors duration-150 hover:text-accent-text"
            >
              <RichText text={t(framing.question)} variant="display" />
            </Link>
          </p>

          <p className="mt-2.5 max-w-[62ch] text-[0.9375rem] leading-[1.68] text-fg-muted text-pretty rtl:leading-[1.85]">
            <RichText text={t(framing.summary)} />
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            {cardMetrics.map((metric) => (
              <button
                key={metric.id}
                type="button"
                onMouseEnter={() => triggerReceipt(metric, false)}
                onFocus={() => triggerReceipt(metric, false)}
                onClick={() => triggerReceipt(metric, true)}
                aria-expanded={openMobileMetricId === metric.id}
                className="inline-flex min-h-[44px] cursor-pointer items-baseline gap-2 text-start sm:min-h-0"
              >
                <span className="num receipt-underline whitespace-nowrap text-[0.95rem] font-semibold text-fg transition-colors hover:text-accent-text">
                  <bdi dir="ltr">{metric.display}</bdi>
                </span>
                <span className="text-[13px] text-fg-subtle">{t(metric.label)}</span>
              </button>
            ))}
          </div>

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

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <Link
              href={chapterHref}
              className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-fg transition-colors hover:text-accent-text sm:min-h-0"
            >
              <span>{dict.home.openCaseStudy}</span>
              <ArrowRight
                size={14}
                strokeWidth={1.6}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
              />
            </Link>

            {repoUrl ? (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 text-fg-subtle transition-colors hover:text-fg sm:min-h-0"
              >
                <span>{dict.home.viewRepository}</span>
                <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
              </a>
            ) : null}
          </div>
        </div>

        {showInlineClientSpecimen && coverImage ? (
          <div className="max-w-[360px] sm:max-w-none sm:pt-1">
            <SpecimenPreview project={project} image={coverImage} variant="row" />
          </div>
        ) : null}
      </div>
    </article>
  );
}
