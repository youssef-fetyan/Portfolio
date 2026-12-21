'use client';

import { useDict, useT } from '@/context/hooks';
import { cn } from '@/lib/cn';
import type { ArchitectureGraph } from '@/types/graph';

export interface FlowListViewProps {
  readonly graph: ArchitectureGraph;
  readonly selectedId: string;
  readonly onSelectNode: (id: string) => void;
}

export function FlowListView({ graph, selectedId, onSelectNode }: FlowListViewProps) {
  const dict = useDict();
  const t = useT();
  const nodeTitleById = new Map(graph.nodes.map((n) => [n.id, n.data.title]));

  return (
    <ol className="divide-y divide-line rounded-[8px] border border-line bg-surface">
      {graph.nodes.map((node, idx) => {
        const selected = node.id === selectedId;
        const outgoing = graph.edges.filter((e) => e.source === node.id);
        const incoming = graph.edges.filter((e) => e.target === node.id);

        return (
          <li key={node.id}>
            <button
              type="button"
              onClick={() => onSelectNode(node.id)}
              aria-pressed={selected}
              className={cn(
                'flex w-full min-h-[44px] cursor-pointer flex-col gap-1.5 p-3.5 text-start transition-colors',
                selected ? 'bg-surface-2' : 'hover:bg-surface-hover',
              )}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="num text-xs font-semibold text-fg">
                  <bdi dir="ltr">
                    {String(idx + 1).padStart(2, '0')} · {node.data.title}
                  </bdi>
                </span>
                <span
                  className={cn(
                    'text-xs font-medium',
                    node.data.category === 'dlq' ? 'text-danger' : 'text-accent-text',
                  )}
                >
                  {dict.chapter.flowCategories[node.data.category]}
                  {node.data.port ? (
                    <>
                      {' '}
                      <span className="num text-fg-subtle">
                        <bdi dir="ltr">{node.data.port}</bdi>
                      </span>
                    </>
                  ) : null}
                </span>
              </div>

              <p className="text-xs text-fg-muted">{t(node.data.subtitle)}</p>

              {incoming.length > 0 || outgoing.length > 0 ? (
                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs text-fg-subtle">
                  {incoming.length > 0 ? (
                    <span>
                      {dict.chapter.flowIncoming}:{' '}
                      <bdi dir="ltr" className="num text-fg-muted">
                        {incoming.map((e) => nodeTitleById.get(e.source) ?? e.source).join(', ')}
                      </bdi>
                    </span>
                  ) : null}
                  {outgoing.length > 0 ? (
                    <span>
                      {dict.chapter.flowOutgoing}:{' '}
                      <bdi dir="ltr" className="num text-fg-muted">
                        {outgoing
                          .map((e) => {
                            const target = nodeTitleById.get(e.target) ?? e.target;
                            return e.data.label ? `${target} (${e.data.label})` : target;
                          })
                          .join(', ')}
                      </bdi>
                    </span>
                  ) : null}
                </div>
              ) : null}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
