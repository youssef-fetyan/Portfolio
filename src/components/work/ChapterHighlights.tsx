'use client';

import { useState } from 'react';
import { useDict, useT } from '@/context/hooks';
import { RichText } from '@/components/primitives/RichText';
import { MetricReceipt } from '@/components/home/MetricReceipt';
import type { ReceiptSelection } from '@/components/home/receipt-types';
import type { EngineeringHighlight, Project } from '@/types/content';

export interface ChapterHighlightsProps {
  readonly project: Project;
  readonly onSelectReceipt: (receipt: ReceiptSelection) => void;
}

export function ChapterHighlights({ project, onSelectReceipt }: ChapterHighlightsProps) {
  const dict = useDict();
  const t = useT();
  const [mobileIndex, setMobileIndex] = useState<number | null>(null);

  if (project.engineeringHighlights.length === 0) return null;

  const triggerHighlight = (hl: EngineeringHighlight, idx: number, toggleMobile: boolean) => {
    onSelectReceipt({
      id: `${project.slug}-hl-${idx}`,
      display: String(idx + 1).padStart(2, '0'),
      label: hl.title,
      contextTitle: project.title,
      evidence: hl.evidence,
    });
    if (toggleMobile) {
      setMobileIndex((prev) => (prev === idx ? null : idx));
    }
  };

  return (
    <section
      id="chapter-highlights"
      aria-labelledby="highlights-heading"
      className="scroll-mt-20 space-y-5 border-t border-line pt-8 sm:pt-10"
    >
      <h2 id="highlights-heading" className="text-sm font-medium text-fg-subtle">
        {dict.chapter.highlightsHeading}
      </h2>

      <ol className="divide-y divide-line border-t border-line">
        {project.engineeringHighlights.map((hl, idx) => (
          <li key={hl.title.en} className="space-y-2 py-5 first:pt-5 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[0.95rem] font-semibold text-fg">
                <span className="num me-2 text-xs text-fg-subtle">
                  <bdi dir="ltr">{String(idx + 1).padStart(2, '0')}</bdi>
                </span>
                {t(hl.title)}
              </h3>

              <button
                type="button"
                onMouseEnter={() => triggerHighlight(hl, idx, false)}
                onFocus={() => triggerHighlight(hl, idx, false)}
                onClick={() => triggerHighlight(hl, idx, true)}
                aria-expanded={mobileIndex === idx}
                className="receipt-underline min-h-[44px] cursor-pointer text-xs font-medium text-accent-text transition-colors hover:text-fg sm:min-h-0"
              >
                {dict.chapter.verifySource}
              </button>
            </div>

            <p className="max-w-[64ch] text-sm leading-[1.7] text-fg-muted text-pretty rtl:leading-[1.85]">
              <RichText text={t(hl.body)} />
            </p>

            {mobileIndex === idx ? (
              <div className="lg:hidden">
                <MetricReceipt
                  compact
                  receipt={{
                    id: `${project.slug}-hl-${idx}`,
                    display: String(idx + 1).padStart(2, '0'),
                    label: hl.title,
                    contextTitle: project.title,
                    evidence: hl.evidence,
                  }}
                />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
