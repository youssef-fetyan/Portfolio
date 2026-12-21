'use client';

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
  const sidenoteText = projectNote ? t(projectNote) : dict.margin.chapterSidenoteFallback;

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
      aria-label={dict.margin.receiptHeading}
      className="hidden lg:block lg:border-s lg:border-line lg:ps-6"
    >
      <div className="sticky top-20 space-y-7">
        <MetricReceipt receipt={receipt} />

        <div className="space-y-1.5 border-t border-line pt-6">
          <p className="text-xs font-medium text-fg-subtle">{dict.margin.sidenoteHeading}</p>
          <p className="text-xs leading-[1.7] text-fg-muted text-pretty rtl:leading-[1.85]">
            <RichText text={sidenoteText} />
          </p>
        </div>

        <nav aria-label={dict.chapter.tocHeading} className="space-y-2 border-t border-line pt-6">
          <p className="text-xs font-medium text-fg-subtle">{dict.chapter.tocHeading}</p>
          <ul className="space-y-1.5 text-xs">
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
      </div>
    </aside>
  );
}
