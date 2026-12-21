'use client';

import { useMemo, useState } from 'react';
import {
  Background,
  Controls,
  MarkerType,
  ReactFlow,
  type EdgeTypes,
  type NodeTypes,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useApp, useDict, useT } from '@/context/hooks';
import { cn } from '@/lib/cn';
import { Ltr } from '@/components/primitives/Ltr';
import { MetricReceipt } from '@/components/home/MetricReceipt';
import type { ReceiptSelection } from '@/components/home/receipt-types';
import type { ArchitectureGraph, DataEdge } from '@/types/graph';
import { DataEdgeLine, edgeStrokeColor, type FlowDataEdge } from './DataEdgeLine';
import { FlowLegend } from './FlowLegend';
import { FlowListView } from './FlowListView';
import { InspectorPanel } from './InspectorPanel';
import { PipelineNodeCard, type FlowPipelineNode } from './PipelineNodeCard';

export interface PipelineExplorerProps {
  readonly graph: ArchitectureGraph;
  readonly onSelectReceipt?: (receipt: ReceiptSelection) => void;
}

const NODE_TYPES: NodeTypes = {
  pipeline: PipelineNodeCard,
};

const EDGE_TYPES: EdgeTypes = {
  data: DataEdgeLine,
};

function resolveEdgeHandles(
  edge: DataEdge,
  positions: ReadonlyMap<string, { readonly x: number; readonly y: number }>,
): { readonly sourceHandle?: string; readonly targetHandle?: string } {
  const src = positions.get(edge.source);
  const tgt = positions.get(edge.target);
  if (!src || !tgt) return { sourceHandle: 'right', targetHandle: 'left' };

  if (edge.data.kind === 'alert' && tgt.x < src.x) {
    return { sourceHandle: 'top-out', targetHandle: 'top' };
  }
  if (Math.abs(tgt.x - src.x) < 40) {
    return tgt.y > src.y
      ? { sourceHandle: 'bottom', targetHandle: 'top' }
      : { sourceHandle: 'top-out', targetHandle: 'bottom-in' };
  }
  return { sourceHandle: 'right', targetHandle: 'left' };
}

export default function PipelineExplorer({ graph, onSelectReceipt }: PipelineExplorerProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();

  const [selectedId, setSelectedId] = useState<string>(graph.defaultSelected);
  const [viewMode, setViewMode] = useState<'canvas' | 'list'>('canvas');
  const [mobileReceipt, setMobileReceipt] = useState<ReceiptSelection | null>(null);

  const selectedNode = graph.nodes.find((n) => n.id === selectedId) ?? graph.nodes[0];

  const handleSelectReceipt = (receipt: ReceiptSelection) => {
    onSelectReceipt?.(receipt);
    setMobileReceipt((prev) => (prev?.id === receipt.id ? null : receipt));
  };

  const incidentNodeIds = useMemo(() => {
    const ids = new Set<string>([selectedId]);
    for (const edge of graph.edges) {
      if (edge.source === selectedId) ids.add(edge.target);
      if (edge.target === selectedId) ids.add(edge.source);
    }
    return ids;
  }, [graph.edges, selectedId]);

  const positions = useMemo(
    () => new Map(graph.nodes.map((n) => [n.id, n.position])),
    [graph.nodes],
  );

  const flowNodes = useMemo<FlowPipelineNode[]>(
    () =>
      graph.nodes.map((n) => ({
        id: n.id,
        type: 'pipeline',
        position: { x: n.position.x, y: n.position.y },
        selected: n.id === selectedId,
        data: {
          ...n.data,
          isIncident: incidentNodeIds.has(n.id),
          isDimmed: Boolean(selectedId) && !incidentNodeIds.has(n.id),
        },
      })),
    [graph.nodes, incidentNodeIds, selectedId],
  );

  const flowEdges = useMemo<FlowDataEdge[]>(
    () =>
      graph.edges.map((e) => {
        const isHighlighted = e.source === selectedId || e.target === selectedId;
        const handles = resolveEdgeHandles(e, positions);
        return {
          id: e.id,
          source: e.source,
          target: e.target,
          type: 'data',
          ...handles,
          animated: isHighlighted && e.data.kind !== 'control',
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 14,
            height: 14,
            color: edgeStrokeColor(e.data.kind, isHighlighted),
          },
          data: {
            ...e.data,
            isHighlighted,
            isDimmed: Boolean(selectedId) && !isHighlighted,
          },
        };
      }),
    [graph.edges, positions, selectedId],
  );

  return (
    <div className="overflow-hidden rounded-[10px] border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-2/60 px-4 py-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs">
          {graph.headerStats?.map((stat, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() =>
                handleSelectReceipt({
                  id: `${graph.id}-stat-${idx}`,
                  display: stat.value,
                  label: stat.label,
                  evidence: stat.evidence,
                })
              }
              className="inline-flex min-h-[44px] cursor-pointer items-baseline gap-1.5 text-start sm:min-h-0"
            >
              <span className="num receipt-underline font-semibold text-fg hover:text-accent-text">
                <bdi dir="ltr">{stat.value}</bdi>
              </span>
              <span className="text-fg-subtle">{t(stat.label)}</span>
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-1 rounded-[6px] border border-line bg-surface p-0.5 sm:inline-flex">
          {(['canvas', 'list'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={viewMode === mode}
              onClick={() => setViewMode(mode)}
              className={cn(
                'min-h-[30px] cursor-pointer rounded-[4px] px-2.5 text-xs font-medium transition-colors',
                viewMode === mode ? 'bg-cta text-cta-fg' : 'text-fg-muted hover:text-fg',
              )}
            >
              {mode === 'canvas' ? dict.chapter.flowCanvasView : dict.chapter.flowListView}
            </button>
          ))}
        </div>
      </div>

      {graph.lanes && graph.lanes.length > 0 ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-line px-4 py-2 text-xs text-fg-subtle">
          {graph.lanes.map((lane) => (
            <span key={lane.id} className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>{t(lane.label)}</span>
            </span>
          ))}
        </div>
      ) : null}

      <div className="space-y-4 p-4">
        <div className="min-w-0">
          <div className="sm:hidden">
            <FlowListView graph={graph} selectedId={selectedId} onSelectNode={setSelectedId} />
          </div>

          <div className="hidden sm:block">
            {viewMode === 'list' ? (
              <FlowListView graph={graph} selectedId={selectedId} onSelectNode={setSelectedId} />
            ) : (
              <Ltr className="h-[460px] w-full overflow-hidden rounded-[8px] border border-line bg-surface">
                <ReactFlow
                  className={prefs.theme}
                  nodes={flowNodes}
                  edges={flowEdges}
                  nodeTypes={NODE_TYPES}
                  edgeTypes={EDGE_TYPES}
                  fitView
                  fitViewOptions={{ padding: 0.12 }}
                  minZoom={0.35}
                  maxZoom={1.5}
                  nodesDraggable={false}
                  nodesConnectable={false}
                  elementsSelectable
                  onNodeClick={(_, node) => setSelectedId(node.id)}
                  onSelectionChange={({ nodes }) => {
                    const first = nodes[0];
                    if (first) setSelectedId(first.id);
                  }}
                >
                  <Background gap={20} size={1} />
                  <Controls position="top-right" showInteractive={false} />
                </ReactFlow>
              </Ltr>
            )}
          </div>
        </div>

        {/* Inspector sits OUTSIDE <Ltr> so it follows page dir */}
        <InspectorPanel node={selectedNode} onSelectReceipt={handleSelectReceipt} />

        {mobileReceipt ? (
          <div className="lg:hidden">
            <MetricReceipt compact receipt={mobileReceipt} />
          </div>
        ) : null}
      </div>

      <FlowLegend />
    </div>
  );
}
