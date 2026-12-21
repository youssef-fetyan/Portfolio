'use client';

import { useT } from '@/context/hooks';
import { Ltr } from '@/components/primitives/Ltr';
import {
  SCHEMATIC_MARGIN_X,
  SCHEMATIC_NODE_H,
  SCHEMATIC_NODE_W,
  SCHEMATIC_VIEWBOX_W,
  buildSchematicEdgePath,
  resolveCardSchematic,
  schematicNodeFill,
  schematicNodeRect,
  schematicSublabelFill,
  schematicToneStroke,
} from '@/lib/schematic-layout';
import { cn } from '@/lib/cn';
import type { Project, SchematicNode } from '@/types/content';

export interface GraphThumbnailProps {
  readonly project: Project;
  readonly compact?: boolean;
  readonly rail?: boolean;
}

export function GraphThumbnail({
  project,
  compact = false,
  rail = false,
}: GraphThumbnailProps) {
  const t = useT();
  const schematic = resolveCardSchematic(project);
  const hasSecondRow = schematic.nodes.some((node) => node.row === 1);
  const viewBoxHeight = hasSecondRow ? 250 : 122;
  const nodeById = new Map<string, SchematicNode>(
    schematic.nodes.map((node) => [node.id, node]),
  );

  return (
    <Ltr
      className={cn(
        'flex flex-col justify-between gap-3 rounded-[10px] border border-line bg-surface',
        rail ? 'p-3' : compact ? 'p-4 sm:p-5' : 'p-5',
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-line pb-2 text-xs">
        <span className="num font-medium text-fg-muted">{schematic.headerLeft}</span>
        <span className="num text-accent-text">{schematic.headerRight}</span>
      </div>

      <div className={rail ? 'overflow-hidden' : 'overflow-x-auto pb-1'}>
        <svg
          viewBox={`0 0 ${SCHEMATIC_VIEWBOX_W} ${viewBoxHeight}`}
          role="img"
          aria-label={t(schematic.ariaLabel)}
          className={cn(
            'w-full text-fg',
            rail ? 'min-w-0' : 'min-w-[620px] sm:min-w-0',
          )}
        >
          {schematic.lanes ? (
            <>
              <text
                x={SCHEMATIC_MARGIN_X}
                y={22}
                fill="var(--fg-subtle)"
                fontSize="14"
                fontFamily="var(--font-plex-mono)"
              >
                {schematic.lanes[0]}
              </text>
              {hasSecondRow ? (
                <>
                  <line
                    x1={SCHEMATIC_MARGIN_X}
                    y1={128}
                    x2={SCHEMATIC_VIEWBOX_W - SCHEMATIC_MARGIN_X}
                    y2={128}
                    stroke="var(--line)"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={SCHEMATIC_MARGIN_X}
                    y={152}
                    fill="var(--fg-subtle)"
                    fontSize="14"
                    fontFamily="var(--font-plex-mono)"
                  >
                    {schematic.lanes[1]}
                  </text>
                </>
              ) : null}
            </>
          ) : null}

          <g fill="none" strokeWidth="1.5">
            {schematic.edges.map((edge) => {
              const from = nodeById.get(edge.from);
              const to = nodeById.get(edge.to);
              if (!from || !to) return null;
              return (
                <path
                  key={`${edge.from}-${edge.to}`}
                  d={buildSchematicEdgePath(from, to)}
                  stroke={schematicToneStroke(edge.tone)}
                />
              );
            })}
          </g>

          <g>
            {schematic.nodes.map((node) => {
              const rect = schematicNodeRect(node);
              return (
                <g key={node.id}>
                  <rect
                    x={rect.x}
                    y={rect.y}
                    width={SCHEMATIC_NODE_W}
                    height={SCHEMATIC_NODE_H}
                    rx="5"
                    fill={schematicNodeFill(node.tone)}
                    stroke={schematicToneStroke(node.tone)}
                    strokeWidth="1.25"
                  />
                  <text
                    x={rect.x + 10}
                    y={rect.y + 24}
                    fill="var(--fg)"
                    fontSize="12.5"
                    fontWeight="600"
                    fontFamily="var(--font-plex-mono)"
                  >
                    {node.label}
                  </text>
                  <text
                    x={rect.x + 10}
                    y={rect.y + 44}
                    fill={schematicSublabelFill(node.tone)}
                    fontSize="12"
                    fontFamily="var(--font-active)"
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {schematic.footerLeft || schematic.footerRight ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5 text-xs text-fg-subtle">
          {schematic.footerLeft ? <span className="num">{schematic.footerLeft}</span> : null}
          {schematic.footerRight ? <span className="num">{schematic.footerRight}</span> : null}
        </div>
      ) : null}
    </Ltr>
  );
}
