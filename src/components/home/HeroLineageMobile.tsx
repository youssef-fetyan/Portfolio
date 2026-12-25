'use client';

import { ArrowDown } from 'lucide-react';
import {
  LINEAGE_NODES,
  LINEAGE_STAGE_HEADERS,
  type LineageColumn,
  type LineageNode,
} from '@/content/lineage-hero';
import { cn } from '@/lib/cn';

export interface HeroLineageMobileProps {
  readonly activeNode: LineageNode;
  readonly onSelect: (node: LineageNode) => void;
}

const COLUMNS: readonly LineageColumn[] = [0, 1, 2, 3];

export function HeroLineageMobile({ activeNode, onSelect }: HeroLineageMobileProps) {
  return (
    <div className="sm:hidden">
      {COLUMNS.map((col, idx) => {
        const colNodes = LINEAGE_NODES.filter((n) => n.column === col);
        const stageHasActive = colNodes.some((n) => n.id === activeNode.id);

        return (
          <div key={col} className="flex flex-col">
            <div
              className={cn(
                'rounded-[10px] border p-3',
                stageHasActive
                  ? 'border-accent-border/70 bg-surface/90'
                  : 'border-line bg-code-bg/70',
              )}
            >
              <div className="mb-2.5 flex items-center justify-between text-xs font-medium text-fg-subtle">
                <span>{LINEAGE_STAGE_HEADERS[col]}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    stageHasActive ? 'bg-accent' : 'bg-line-strong',
                  )}
                />
              </div>

              <div className="grid gap-2">
                {colNodes.map((node) => {
                  const isActive = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => onSelect(node)}
                      aria-pressed={isActive}
                      className={cn(
                        'flex min-h-[44px] w-full cursor-pointer flex-col rounded-[8px] border p-3 text-start transition-colors duration-150',
                        isActive
                          ? 'border-accent-border bg-accent-soft ring-1 ring-accent-border'
                          : 'border-line bg-surface hover:border-line-strong',
                      )}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-fg">{node.title}</span>
                        <span
                          className={cn(
                            'text-xs',
                            isActive ? 'font-medium text-accent-text' : 'text-verified',
                          )}
                        >
                          {node.badge}
                        </span>
                      </div>
                      <span className="num mt-0.5 text-xs text-fg-subtle">{node.subtitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {idx < COLUMNS.length - 1 ? (
              <div
                aria-hidden="true"
                className="flex flex-col items-center py-1 text-line-strong"
              >
                <span
                  className={cn(
                    'h-3 w-[1.5px]',
                    stageHasActive ? 'bg-accent' : 'bg-line-strong',
                  )}
                />
                <ArrowDown
                  size={13}
                  strokeWidth={1.8}
                  className={stageHasActive ? 'text-accent-text' : 'text-line-strong'}
                />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
