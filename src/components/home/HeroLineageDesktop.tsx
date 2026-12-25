'use client';

import {
  LINEAGE_BASE_PATHS,
  LINEAGE_NODES,
  LINEAGE_STAGE_HEADERS,
  type LineageColumn,
  type LineageNode,
} from '@/content/lineage-hero';
import { cn } from '@/lib/cn';

export interface HeroLineageDesktopProps {
  readonly activeNode: LineageNode;
  readonly onSelect: (node: LineageNode) => void;
}

const COLUMNS: readonly LineageColumn[] = [0, 1, 2, 3];

const PORT_POINTS: readonly { readonly x: number; readonly y: number }[] = [
  { x: 260, y: 42 },
  { x: 260, y: 138 },
  { x: 260, y: 234 },
  { x: 292, y: 84 },
  { x: 292, y: 192 },
  { x: 552, y: 84 },
  { x: 552, y: 192 },
  { x: 584, y: 84 },
  { x: 584, y: 192 },
  { x: 844, y: 84 },
  { x: 844, y: 192 },
  { x: 876, y: 84 },
  { x: 876, y: 192 },
];

export function HeroLineageDesktop({ activeNode, onSelect }: HeroLineageDesktopProps) {
  return (
    <div className="hidden overflow-x-auto pb-2 sm:block">
      <div className="min-w-[880px]">
        <div className="mb-3 grid grid-cols-4 gap-8 text-[13px] font-medium text-fg-subtle">
          {LINEAGE_STAGE_HEADERS.map((header) => (
            <span key={header}>{header}</span>
          ))}
        </div>

        <div className="relative">
          <svg
            viewBox="0 0 1136 276"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g stroke="var(--line-strong)" strokeWidth="1.6" opacity="0.85">
              {LINEAGE_BASE_PATHS.map((d) => (
                <path key={d} d={d} strokeLinecap="round" strokeLinejoin="round" />
              ))}
            </g>
            <g stroke="var(--accent)" strokeWidth="2.3">
              {activeNode.activePaths.map((d) => (
                <path
                  key={`${activeNode.id}-${d}`}
                  d={d}
                  pathLength={1}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="ledger-branch-path"
                />
              ))}
            </g>
            <g fill="var(--line-strong)">
              {PORT_POINTS.map((pt) => (
                <circle key={`${pt.x}-${pt.y}`} cx={pt.x} cy={pt.y} r="3" />
              ))}
            </g>
          </svg>

          <div className="relative z-10 grid grid-cols-4 gap-8">
            {COLUMNS.map((col) => {
              const colNodes = LINEAGE_NODES.filter((n) => n.column === col);
              return (
                <div
                  key={col}
                  className={cn(
                    'flex flex-col',
                    col === 0 ? 'gap-3' : 'justify-center gap-5',
                  )}
                >
                  {colNodes.map((node) => {
                    const isActive = node.id === activeNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => onSelect(node)}
                        onMouseEnter={() => onSelect(node)}
                        onFocus={() => onSelect(node)}
                        aria-pressed={isActive}
                        className={cn(
                          'cursor-pointer rounded-[8px] border p-3.5 text-start transition-colors duration-150',
                          isActive
                            ? 'border-accent-border bg-accent-soft ring-1 ring-accent-border'
                            : 'border-line bg-surface hover:border-line-strong hover:bg-surface-hover',
                        )}
                      >
                        <div
                          className={cn(
                            'mb-1 flex items-center gap-1.5 text-xs',
                            isActive ? 'font-medium text-accent-text' : 'text-verified',
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              'h-1.5 w-1.5 shrink-0 rounded-full',
                              isActive ? 'bg-accent' : 'bg-verified',
                            )}
                          />
                          <span>{isActive ? `${node.badge} · selected` : node.badge}</span>
                        </div>
                        <div className="text-sm font-semibold text-fg">{node.title}</div>
                        <div
                          className={cn(
                            'num mt-1 text-xs',
                            isActive ? 'text-fg-muted' : 'text-fg-subtle',
                          )}
                        >
                          {node.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
