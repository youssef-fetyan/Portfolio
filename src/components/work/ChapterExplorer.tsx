'use client';

import dynamic from 'next/dynamic';
import { ArrowDown } from 'lucide-react';
import { useApp, useDict, useT } from '@/context/hooks';
import { RichText } from '@/components/primitives/RichText';
import { TechTabsExplorer } from '@/components/explorers/tech-tabs/TechTabsExplorer';
import type { ReceiptSelection } from '@/components/home/receipt-types';
import type { Project } from '@/types/content';

function ExplorerLoadingFallback() {
  const dict = useDict();
  return (
    <div className="flex h-[420px] items-center justify-center rounded-[10px] border border-line bg-surface text-xs text-fg-subtle">
      <span>{dict.chapter.loadingExplorer}</span>
    </div>
  );
}

const DynamicPipelineExplorer = dynamic(
  () => import('@/components/explorers/flow/PipelineExplorer'),
  {
    ssr: false,
    loading: () => <ExplorerLoadingFallback />,
  },
);

const DynamicBiSandboxExplorer = dynamic(
  () => import('@/components/explorers/bi/BiSandboxExplorer'),
  {
    ssr: false,
    loading: () => <ExplorerLoadingFallback />,
  },
);

const DynamicConcurrencyLabExplorer = dynamic(
  () => import('@/components/explorers/oracle/ConcurrencyLabExplorer'),
  {
    ssr: false,
    loading: () => <ExplorerLoadingFallback />,
  },
);

export interface ChapterExplorerProps {
  readonly project: Project;
  readonly onSelectReceipt: (receipt: ReceiptSelection) => void;
}

export function ChapterExplorer({ project, onSelectReceipt }: ChapterExplorerProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();
  const { explorer } = project;

  switch (explorer.kind) {
    case 'pipeline':
      return (
        <section
          id="chapter-explorer"
          aria-labelledby="explorer-heading"
          className="scroll-mt-20 space-y-4 border-t border-line pt-8 sm:pt-10"
        >
          <h2 id="explorer-heading" className="text-sm font-medium text-fg-subtle">
            {dict.chapter.explorerHeading}
          </h2>
          <DynamicPipelineExplorer graph={explorer.graph} onSelectReceipt={onSelectReceipt} />
        </section>
      );

    case 'tech-tabs':
      return (
        <section
          id="chapter-explorer"
          aria-labelledby="explorer-heading"
          className="scroll-mt-20 space-y-4 border-t border-line pt-8 sm:pt-10"
        >
          <h2 id="explorer-heading" className="text-sm font-medium text-fg-subtle">
            {dict.chapter.explorerHeading}
          </h2>
          <TechTabsExplorer tabs={explorer.tabs} onSelectReceipt={onSelectReceipt} />
        </section>
      );

    case 'bi-sandbox':
      return (
        <section
          id="chapter-explorer"
          aria-labelledby="explorer-heading"
          className="scroll-mt-20 space-y-4 border-t border-line pt-8 sm:pt-10"
        >
          <h2 id="explorer-heading" className="text-sm font-medium text-fg-subtle">
            {dict.chapter.explorerHeading}
          </h2>
          <DynamicBiSandboxExplorer
            config={explorer.config}
            projectMetrics={project.metrics}
            onSelectReceipt={onSelectReceipt}
          />
        </section>
      );

    case 'concurrency-lab':
      return (
        <section
          id="chapter-explorer"
          aria-labelledby="explorer-heading"
          className="scroll-mt-20 space-y-4 border-t border-line pt-8 sm:pt-10"
        >
          <h2 id="explorer-heading" className="text-sm font-medium text-fg-subtle">
            {dict.chapter.explorerHeading}
          </h2>
          <DynamicConcurrencyLabExplorer lab={explorer.lab} />
        </section>
      );

    case 'none': {
      const hasGallery = project.gallery.length > 0;
      if (explorer.kind === 'none' && !hasGallery) {
        return null;
      }

      const framing = project.framing[prefs.mode];

      return (
        <section
          id="chapter-explorer"
          aria-labelledby="explorer-heading"
          className="scroll-mt-20 space-y-4 border-t border-line pt-8 sm:pt-10"
        >
          <h2 id="explorer-heading" className="text-sm font-medium text-fg-subtle">
            {dict.chapter.architectureSummaryHeading}
          </h2>

          <div className="space-y-4 rounded-[10px] border border-line bg-surface p-5">
            <p className="text-sm font-medium text-fg text-pretty">
              <RichText text={t(framing.headline)} />
            </p>

            <div className="grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
              {project.stack.map((group) => (
                <div key={group.label.en} className="space-y-1 border-s-2 border-accent/70 ps-3">
                  <p className="text-xs font-semibold text-fg">{t(group.label)}</p>
                  <p className="text-xs leading-[1.6] text-fg-muted">
                    <bdi dir="ltr">{group.items.join(' · ')}</bdi>
                  </p>
                </div>
              ))}
            </div>

            {hasGallery ? (
              <div className="border-t border-line pt-4">
                <a
                  href="#specimen-gallery"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] bg-cta px-4 text-xs font-medium text-cta-fg transition-colors hover:bg-cta-hover sm:min-h-[36px]"
                >
                  <span>{dict.chapter.jumpToGallery}</span>
                  <span className="num opacity-80">
                    (<bdi dir="ltr">{project.gallery.length}</bdi>)
                  </span>
                  <ArrowDown size={13} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </div>
        </section>
      );
    }
  }
}
