'use client';

import { useDict, useT } from '@/context/hooks';
import { SqlBlock } from '@/components/explorers/SqlBlock';
import type { ReceiptSelection } from '@/components/home/receipt-types';
import type { PipelineNode } from '@/types/graph';

export interface InspectorPanelProps {
  readonly node: PipelineNode | undefined;
  readonly onSelectReceipt?: (receipt: ReceiptSelection) => void;
}

export function InspectorPanel({ node, onSelectReceipt }: InspectorPanelProps) {
  const dict = useDict();
  const t = useT();

  if (!node) {
    return (
      <div className="rounded-[8px] border border-line bg-surface-2/40 p-4 text-xs text-fg-muted">
        {dict.chapter.flowSelectNodeHint}
      </div>
    );
  }

  const { data } = node;

  return (
    <div className="space-y-4 rounded-[8px] border border-line bg-surface p-4">
      <div className="space-y-1 border-b border-line pb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-xs font-medium text-fg-subtle">{dict.chapter.flowInspectorHeading}</p>
          <span className="text-xs font-semibold text-accent-text">
            {dict.chapter.flowCategories[data.category]}
            {data.port ? (
              <>
                {' · '}
                <span className="num text-fg-subtle">
                  <bdi dir="ltr">{data.port}</bdi>
                </span>
              </>
            ) : null}
          </span>
        </div>

        <h4 className="num text-sm font-semibold text-fg">
          <bdi dir="ltr">{data.title}</bdi>
        </h4>
        <p className="text-xs text-fg-muted">{t(data.subtitle)}</p>
      </div>

      {data.chips.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {data.chips.map((chip) => (
            <span
              key={chip}
              className="num rounded-[4px] border border-line bg-surface-2 px-2 py-0.5 text-xs text-fg-muted"
            >
              <bdi dir="ltr">{chip}</bdi>
            </span>
          ))}
        </div>
      ) : null}

      <div className="space-y-4">
        {data.inspector.map((section, sIdx) => (
          <div key={sIdx} className="space-y-2">
            <p className="text-xs font-semibold text-fg">{t(section.title)}</p>
            <dl className="grid gap-x-6 gap-y-2.5 border-y border-line py-3 sm:grid-cols-2">
              {section.facts.map((fact, fIdx) => (
                <div key={fIdx} className="space-y-0.5 text-xs">
                  <dt className="text-fg-subtle">{t(fact.label)}</dt>
                  <dd>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectReceipt?.({
                          id: `${node.id}-${sIdx}-${fIdx}`,
                          display: fact.value,
                          label: fact.label,
                          evidence: fact.evidence,
                        })
                      }
                      onMouseEnter={() =>
                        onSelectReceipt?.({
                          id: `${node.id}-${sIdx}-${fIdx}`,
                          display: fact.value,
                          label: fact.label,
                          evidence: fact.evidence,
                        })
                      }
                      className="num receipt-underline cursor-pointer text-start text-xs font-semibold text-fg transition-colors hover:text-accent-text"
                    >
                      <bdi dir="ltr">{fact.value}</bdi>
                    </button>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      {data.snippet ? (
        <SqlBlock code={data.snippet.code} language={data.snippet.language} />
      ) : null}
    </div>
  );
}
