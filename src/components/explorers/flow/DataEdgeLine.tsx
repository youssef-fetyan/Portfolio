'use client';

import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  type Edge,
  type EdgeProps,
} from '@xyflow/react';
import type { DataEdgeData, EdgeKind } from '@/types/graph';

export interface FlowEdgeMeta extends DataEdgeData {
  readonly isHighlighted?: boolean;
  readonly isDimmed?: boolean;
}

export type FlowDataEdge = Edge<FlowEdgeMeta, 'data'>;

export function edgeStrokeColor(kind: EdgeKind, highlighted: boolean): string {
  if (kind === 'reject') return 'var(--danger)';
  if (kind === 'alert') return 'var(--accent-2)';
  if (kind === 'control') return 'var(--fg-subtle)';
  return highlighted ? 'var(--accent)' : 'var(--line-strong)';
}

function edgeDashArray(kind: EdgeKind): string | undefined {
  if (kind === 'reject' || kind === 'alert') return '6 4';
  if (kind === 'control') return '2 4';
  return undefined;
}

export function DataEdgeLine({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  markerEnd,
}: EdgeProps<FlowDataEdge>) {
  const kind: EdgeKind = data?.kind ?? 'data';
  const highlighted = Boolean(data?.isHighlighted);
  const dimmed = Boolean(data?.isDimmed);

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    curvature: kind === 'alert' ? 0.75 : 0.25,
  });

  const stroke = edgeStrokeColor(kind, highlighted);
  const dash = edgeDashArray(kind);
  const adjustedLabelY = kind === 'alert' ? labelY - 22 : labelY;

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        {...(markerEnd !== undefined ? { markerEnd } : {})}
        style={{
          stroke,
          strokeWidth: highlighted ? 2.2 : 1.6,
          strokeDasharray: dash,
          opacity: dimmed ? 0.65 : 1,
          transition: 'opacity 150ms ease, stroke 150ms ease',
        }}
      />
      {data?.label ? (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${adjustedLabelY}px)`,
              pointerEvents: 'none',
              opacity: dimmed ? 0.85 : 1,
              zIndex: highlighted ? 10 : 5,
            }}
            className="num whitespace-nowrap rounded-[4px] border border-line-strong/75 bg-surface px-2 py-0.5 text-xs font-medium text-fg shadow-xs"
          >
            {data.label}
          </div>
        </EdgeLabelRenderer>
      ) : null}
    </>
  );
}
