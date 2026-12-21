'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getRepoUrl } from '@/config/links';
import { useApp, useDict, useT } from '@/context/hooks';
import { getMetricById } from '@/data/projects';
import { pathFor } from '@/i18n/config';
import { shortProjectTitle } from '@/lib/project-helpers';
import { RichText } from '@/components/primitives/RichText';
import { MetricReceipt } from './MetricReceipt';
import { RailSchematic } from './RailSchematic';
import { SpecimenPreview } from './SpecimenPreview';
import type { Project } from '@/types/content';
import type { ReceiptSelection } from './receipt-types';

export interface MarginRailProps {
  readonly receipt: ReceiptSelection | null;
  readonly activeProject: Project | undefined;
}

export function MarginRail({ receipt, activeProject }: MarginRailProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();
  const isClient = prefs.mode === 'client';

  const coverImage = activeProject?.gallery.find((img) => img.role === 'cover');
  const showSpecimenInMargin = Boolean(
    activeProject && coverImage && (isClient || coverImage.surface === 'dark'),
  );
  const showSchematicInMargin = Boolean(
    activeProject && !showSpecimenInMargin && activeProject.schematic,
  );

  const repoUrl = activeProject ? getRepoUrl(activeProject.slug) : null;
  const projectSidenote = activeProject?.sidenote?.[prefs.mode];
  const topStack = activeProject
    ? activeProject.stack.flatMap((group) => group.items).slice(0, 6)
    : [];

  return (
    <aside
      aria-label={dict.margin.contextHeading}
      className="hidden lg:block lg:border-s lg:border-line lg:ps-6"
    >
      <div className="sticky top-20 space-y-6">
        {receipt ? <MetricReceipt receipt={receipt} /> : null}

        {activeProject ? (
          <div className={receipt ? 'space-y-3 border-t border-line pt-6' : 'space-y-3'}>
            <p className="text-[13px] font-medium text-fg-subtle">
              {showSpecimenInMargin
                ? dict.margin.previewHeadingClient
                : dict.margin.previewHeadingRecruiter}
            </p>

            {showSpecimenInMargin && coverImage ? (
              <SpecimenPreview project={activeProject} image={coverImage} />
            ) : showSchematicInMargin ? (
              <RailSchematic project={activeProject} />
            ) : (
              <Link
                href={pathFor(prefs.lang, prefs.mode, activeProject.slug)}
                className="group block space-y-2.5 rounded-[10px] border border-line bg-surface p-3.5 transition-colors hover:border-line-strong"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-medium text-fg">
                    {shortProjectTitle(t(activeProject.title))}
                  </span>
                  <ArrowRight
                    size={13}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="shrink-0 text-accent-text transition-transform duration-150 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 border-t border-line pt-2.5">
                  {activeProject.framing[prefs.mode].cardMetricIds.map((id) => {
                    const m = getMetricById(activeProject, id);
                    if (!m) return null;
                    return (
                      <div key={m.id} className="space-y-0.5">
                        <p className="num text-sm font-semibold text-accent-text">
                          <bdi dir="ltr">{m.display}</bdi>
                        </p>
                        <p className="text-[13px] leading-[1.4] text-fg-subtle">{t(m.label)}</p>
                      </div>
                    );
                  })}
                </div>
              </Link>
            )}

            <div className="space-y-2.5 border-t border-line pt-4 text-[13px]">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-medium text-fg-subtle">{dict.margin.stackLabel}</span>
                {activeProject.period ? (
                  <span className="text-fg-subtle">
                    <bdi dir="ltr">{t(activeProject.period)}</bdi>
                  </span>
                ) : null}
              </div>

              {topStack.length > 0 ? (
                <p className="leading-[1.6] text-fg-muted">
                  <bdi dir="ltr">{topStack.join(' · ')}</bdi>
                </p>
              ) : null}

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1">
                <Link
                  href={pathFor(prefs.lang, prefs.mode, activeProject.slug)}
                  className="inline-flex items-center gap-1 font-medium text-fg transition-colors hover:text-accent-text"
                >
                  <span>{dict.home.openCaseStudy}</span>
                  <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
                </Link>

                {repoUrl ? (
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-fg-subtle transition-colors hover:text-fg"
                  >
                    <span>{dict.home.viewRepository}</span>
                    <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        {projectSidenote ? (
          <div className="space-y-1.5 border-t border-line pt-5">
            <p className="text-[13px] font-medium text-fg-subtle">{dict.margin.sidenoteHeading}</p>
            <p className="text-[13px] leading-[1.65] text-fg-muted text-pretty rtl:leading-[1.85]">
              <RichText text={t(projectSidenote)} />
            </p>
          </div>
        ) : null}
      </div>
    </aside>
  );
}
