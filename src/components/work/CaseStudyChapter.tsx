'use client';

import { useState } from 'react';
import { useApp, useDict, useT } from '@/context/hooks';
import { RichText } from '@/components/primitives/RichText';
import type { ReceiptSelection } from '@/components/home/receipt-types';
import type { Project } from '@/types/content';
import { ChapterExplorer } from './ChapterExplorer';
import { ChapterHeader } from './ChapterHeader';
import { ChapterHighlights } from './ChapterHighlights';
import { ChapterMarginRail } from './ChapterMarginRail';
import { ChapterMetrics } from './ChapterMetrics';
import { ChapterNav } from './ChapterNav';
import { ChapterStackLifecycle } from './ChapterStackLifecycle';
import { SpecimenGallery } from './SpecimenGallery';

export interface CaseStudyChapterProps {
  readonly project: Project;
}

export function CaseStudyChapter({ project }: CaseStudyChapterProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();
  const [receipt, setReceipt] = useState<ReceiptSelection | null>(null);

  const framing = project.framing[prefs.mode];
  const mobileSidenote = project.sidenote?.[prefs.mode];

  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-[1100px] flex-1 px-5 pt-7 pb-20 sm:px-8 sm:pt-12 sm:pb-24"
    >
      <ChapterHeader project={project} />

      <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
        <div className="min-w-0 space-y-8">
          <ChapterMetrics project={project} onSelectReceipt={setReceipt} />

          <section
            id="chapter-overview"
            aria-labelledby="overview-heading"
            className="scroll-mt-20 space-y-4"
          >
            <h2 id="overview-heading" className="text-sm font-medium text-fg-subtle">
              {dict.chapter.overviewHeading}
            </h2>

            <p className="font-display text-[1.45rem] leading-[1.24] font-semibold text-fg text-pretty sm:text-[1.65rem] rtl:leading-[1.34] rtl:font-bold">
              <RichText text={t(framing.headline)} variant="display" />
            </p>

            <ul className="space-y-3 text-sm leading-[1.7] text-fg-muted rtl:leading-[1.85]">
              {framing.highlights.map((item) => (
                <li key={item.en} className="border-s-2 border-line-strong ps-4 text-pretty">
                  <RichText text={t(item)} />
                </li>
              ))}
            </ul>

            {mobileSidenote ? (
              <aside className="rounded-[8px] border border-line bg-surface p-4 text-xs leading-[1.7] text-fg-muted lg:hidden rtl:leading-[1.85]">
                <p className="mb-1 font-medium text-fg-subtle">{dict.margin.sidenoteHeading}</p>
                <p className="text-pretty">
                  <RichText text={t(mobileSidenote)} />
                </p>
              </aside>
            ) : null}
          </section>

          <ChapterExplorer project={project} onSelectReceipt={setReceipt} />

          <SpecimenGallery images={project.gallery} />

          <ChapterHighlights project={project} onSelectReceipt={setReceipt} />

          <ChapterStackLifecycle project={project} />

          <ChapterNav currentSlug={project.slug} />
        </div>

        <ChapterMarginRail project={project} receipt={receipt} />
      </div>
    </main>
  );
}
