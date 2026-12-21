'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { useApp, useDict, useT } from '@/context/hooks';
import { cn } from '@/lib/cn';
import { RichText } from '@/components/primitives/RichText';
import { MetricReceipt } from '@/components/home/MetricReceipt';
import { SqlBlock } from '@/components/explorers/SqlBlock';
import type { ReceiptSelection } from '@/components/home/receipt-types';
import type { Evidence } from '@/types/content';
import type { TechTab } from '@/types/tech-tabs';

export interface TechTabsExplorerProps {
  readonly tabs: readonly TechTab[];
  readonly onSelectReceipt?: (receipt: ReceiptSelection) => void;
}

export function TechTabsExplorer({ tabs, onSelectReceipt }: TechTabsExplorerProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileReceipt, setMobileReceipt] = useState<ReceiptSelection | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (tabs.length === 0) return null;
  const currentTab = tabs[activeIndex] ?? tabs[0];
  if (!currentTab) return null;

  const isRtl = prefs.dir === 'rtl';

  const selectAndFocusTab = (nextIdx: number) => {
    setActiveIndex(nextIdx);
    setMobileReceipt(null);
    tabRefs.current[nextIdx]?.focus();
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const nextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const prevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';

    if (event.key === nextKey) {
      event.preventDefault();
      selectAndFocusTab((idx + 1) % tabs.length);
    } else if (event.key === prevKey) {
      event.preventDefault();
      selectAndFocusTab((idx - 1 + tabs.length) % tabs.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectAndFocusTab(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectAndFocusTab(tabs.length - 1);
    }
  };

  const emitReceipt = (
    id: string,
    display: string,
    label: { readonly en: string; readonly ar: string },
    evidence: Evidence,
    toggleMobile: boolean,
  ) => {
    const next: ReceiptSelection = { id, display, label, evidence };
    onSelectReceipt?.(next);
    if (toggleMobile) {
      setMobileReceipt((prev) => (prev?.id === id ? null : next));
    }
  };

  return (
    <div className="rounded-[10px] border border-line bg-surface">
      <div
        role="tablist"
        aria-label={dict.chapter.explorerHeading}
        className="flex flex-wrap gap-1 border-b border-line bg-surface-2/60 p-2"
      >
        {tabs.map((tab, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`tech-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`tech-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => {
                setActiveIndex(idx);
                setMobileReceipt(null);
              }}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={cn(
                'inline-flex min-h-[44px] cursor-pointer items-center rounded-[6px] px-3.5 text-xs font-medium transition-colors duration-150 sm:min-h-[34px]',
                selected
                  ? 'bg-cta text-cta-fg'
                  : 'text-fg-muted hover:bg-surface-hover hover:text-fg',
              )}
            >
              {t(tab.label)}
            </button>
          );
        })}
      </div>

      <div
        id={`tech-panel-${currentTab.id}`}
        role="tabpanel"
        aria-labelledby={`tech-tab-${currentTab.id}`}
        className="space-y-5 p-4 sm:p-6"
      >
        {currentTab.summary ? (
          <p className="max-w-[62ch] text-sm leading-[1.7] text-fg-muted text-pretty rtl:leading-[1.85]">
            <RichText text={t(currentTab.summary)} />
          </p>
        ) : null}

        {currentTab.blocks.map((block, bIdx) => {
          if (block.kind === 'facts') {
            return (
              <dl key={bIdx} className="divide-y divide-line border-y border-line">
                {block.facts.map((fact, fIdx) => {
                  const factId = `${currentTab.id}-${bIdx}-${fIdx}`;
                  return (
                    <div
                      key={fIdx}
                      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 py-2.5 text-sm sm:py-3"
                    >
                      <dt className="text-xs font-medium text-fg-muted">{t(fact.label)}</dt>
                      <dd>
                        <button
                          type="button"
                          onMouseEnter={() => emitReceipt(factId, fact.value, fact.label, fact.evidence, false)}
                          onFocus={() => emitReceipt(factId, fact.value, fact.label, fact.evidence, false)}
                          onClick={() => emitReceipt(factId, fact.value, fact.label, fact.evidence, true)}
                          aria-expanded={mobileReceipt?.id === factId}
                          className="num receipt-underline min-h-[44px] cursor-pointer text-sm font-semibold text-fg transition-colors hover:text-accent-text sm:min-h-0"
                        >
                          <bdi dir="ltr">{fact.value}</bdi>
                        </button>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            );
          }

          if (block.kind === 'notes') {
            const noteEvidence = block.evidence;
            const noteId = `${currentTab.id}-note-${bIdx}`;
            return (
              <div
                key={bIdx}
                className="space-y-2 border-s-2 border-accent/70 ps-4 text-sm leading-[1.7] text-fg-muted text-pretty rtl:leading-[1.85]"
              >
                <p>
                  <RichText text={t(block.body)} />
                </p>
                {noteEvidence ? (
                  <button
                    type="button"
                    onClick={() => emitReceipt(noteId, t(currentTab.label), currentTab.label, noteEvidence, true)}
                    aria-expanded={mobileReceipt?.id === noteId}
                    className="receipt-underline min-h-[44px] cursor-pointer text-xs font-medium text-accent-text transition-colors hover:text-fg sm:min-h-0"
                  >
                    {dict.chapter.verifySource}
                  </button>
                ) : null}
              </div>
            );
          }

          return <SqlBlock key={bIdx} code={block.code} language={block.language} />;
        })}

        {mobileReceipt ? (
          <div className="lg:hidden">
            <MetricReceipt compact receipt={mobileReceipt} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
