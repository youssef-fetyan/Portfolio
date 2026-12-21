'use client';

import { ArrowUpRight } from 'lucide-react';
import { getRepoUrl } from '@/config/links';
import { useApp, useDict, useT } from '@/context/hooks';
import { RichText } from '@/components/primitives/RichText';
import { MetricReceipt } from '@/components/home/MetricReceipt';
import type { ReceiptSelection } from '@/components/home/receipt-types';
import type { Project } from '@/types/content';

export interface ChapterMarginRailProps {
  readonly project: Project;
  readonly receipt: ReceiptSelection | null;
}

export function ChapterMarginRail({ project, receipt }: ChapterMarginRailProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();
  const projectNote = project.sidenote?.[prefs.mode];
  const repoUrl = getRepoUrl(project.slug);
  const topStack = project.stack.flatMap((group) => group.items).slice(0, 6);

  const isInteractiveExplorer = project.explorer.kind !== 'none';
  const showExplorerSection = isInteractiveExplorer || project.gallery.length > 0;

  const tocItems: readonly { readonly href: string; readonly label: string }[] = [
    { href: '#chapter-overview', label: dict.chapter.overviewHeading },
    ...(showExplorerSection
      ? [
          {
            href: '#chapter-explorer',
            label: isInteractiveExplorer
              ? dict.chapter.explorerHeading
              : dict.chapter.architectureSummaryHeading,
          },
        ]
      : []),
    ...(project.gallery.length > 0
      ? [{ href: '#specimen-gallery', label: dict.chapter.galleryHeading }]
      : []),
    ...(project.engineeringHighlights.length > 0
      ? [{ href: '#chapter-highlights', label: dict.chapter.highlightsHeading }]
      : []),
    { href: '#chapter-stack', label: dict.chapter.stackHeading },
  ];

  return (
    <aside
      aria-label={dict.margin.contextHeading}
      className="hidden lg:block lg:border-s lg:border-line lg:ps-6"
    >
      <div className="sticky top-20 space-y-6">
        {receipt ? <MetricReceipt receipt={receipt} /> : null}

        <nav
          aria-label={dict.chapter.tocHeading}
          className={receipt ? 'space-y-2 border-t border-line pt-6' : 'space-y-2'}
        >
          <p className="text-[13px] font-medium text-fg-subtle">{dict.chapter.tocHeading}</p>
          <ul className="space-y-1.5 text-[13px]">
            {tocItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-fg-muted transition-colors hover:text-accent-text"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-2 border-t border-line pt-5 text-[13px]">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-medium text-fg-subtle">{dict.margin.stackLabel}</span>
            {project.period ? (
              <span className="text-fg-subtle">
                <bdi dir="ltr">{t(project.period)}</bdi>
              </span>
            ) : null}
          </div>

          {topStack.length > 0 ? (
            <p className="leading-[1.6] text-fg-muted">
              <bdi dir="ltr">{topStack.join(' · ')}</bdi>
            </p>
          ) : null}

          {repoUrl ? (
            <div className="pt-1">
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-fg-muted transition-colors hover:text-accent-text"
              >
                <span>{dict.home.viewRepository}</span>
                <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
              </a>
            </div>
          ) : null}
        </div>

        {projectNote ? (
          <div className="space-y-1.5 border-t border-line pt-5">
            <p className="text-[13px] font-medium text-fg-subtle">{dict.margin.sidenoteHeading}</p>
            <p className="text-[13px] leading-[1.65] text-fg-muted text-pretty rtl:leading-[1.85]">
              <RichText text={t(projectNote)} />
            </p>
          </div>
        ) : null}
      </div>
    </aside>
  );
}
