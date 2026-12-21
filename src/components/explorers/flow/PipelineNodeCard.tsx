'use client';

import { Handle, Position, type Node, type NodeProps } from '@xyflow/react';
import { useT } from '@/context/hooks';
import { cn } from '@/lib/cn';
import type { NodeCategory, PipelineNodeData } from '@/types/graph';

export interface FlowNodeMeta extends PipelineNodeData {
  readonly isDimmed?: boolean;
  readonly isIncident?: boolean;
}

export type FlowPipelineNode = Node<FlowNodeMeta, 'pipeline'>;

const CATEGORY_STYLES: Readonly<
  Record<NodeCategory, { readonly border: string; readonly label: string }>
> = {
  dlq: { border: 'border-s-danger', label: 'text-danger' },
  processor: { border: 'border-s-accent', label: 'text-accent-text' },
  orchestrator: { border: 'border-s-accent', label: 'text-accent-text' },
  serving: { border: 'border-s-accent-2', label: 'text-accent-2' },
  storage: { border: 'border-s-accent-2', label: 'text-accent-2' },
  source: { border: 'border-s-line-strong', label: 'text-fg-muted' },
  broker: { border: 'border-s-line-strong', label: 'text-fg-muted' },
};

export function PipelineNodeCard({ data, selected }: NodeProps<FlowPipelineNode>) {
  const t = useT();
  const style = CATEGORY_STYLES[data.category];

  return (
    <div
      className={cn(
        'w-[218px] rounded-[8px] border border-s-[3px] bg-surface-2/90 px-3 py-2.5 text-start transition-all duration-150',
        style.border,
        selected
          ? 'border-accent bg-surface ring-2 ring-accent/45'
          : data.isIncident
            ? 'border-line-strong bg-surface'
            : 'border-line-strong/65',
        data.isDimmed && !selected && 'opacity-80',
      )}
    >
      <Handle
        type="target"
        position={Position.Left}
        id="left"
        className="!h-2 !w-2 !border-line-strong !bg-surface-2"
      />
      <Handle
        type="target"
        position={Position.Top}
        id="top"
        className="!h-2 !w-2 !border-line-strong !bg-surface-2"
      />
      <Handle
        type="target"
        position={Position.Bottom}
        id="bottom-in"
        className="!h-2 !w-2 !border-line-strong !bg-surface-2"
      />

      <div className="flex items-baseline justify-between gap-2">
        <span className={cn('num text-xs font-semibold', style.label)}>{data.category}</span>
        {data.port ? <span className="num text-xs text-fg-subtle">{data.port}</span> : null}
      </div>

      <p className="num mt-1 text-[0.8125rem] leading-[1.3] font-semibold text-fg">
        {data.title}
      </p>

      <p className="mt-1 text-xs leading-[1.45] text-fg-muted">{t(data.subtitle)}</p>

      {data.chips.length > 0 ? (
        <div className="mt-2 flex flex-wrap gap-1 border-t border-line pt-2">
          {data.chips.slice(0, 3).map((chip) => (
            <span
              key={chip}
              className="num rounded-[4px] border border-line bg-surface-2 px-1.5 py-0.5 text-xs text-fg-muted"
            >
              {chip}
            </span>
          ))}
        </div>
      ) : null}

      <Handle
        type="source"
        position={Position.Right}
        id="right"
        className="!h-2 !w-2 !border-line-strong !bg-surface-2"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        className="!h-2 !w-2 !border-line-strong !bg-surface-2"
      />
      <Handle
        type="source"
        position={Position.Top}
        id="top-out"
        className="!h-2 !w-2 !border-line-strong !bg-surface-2"
      />
    </div>
  );
}
