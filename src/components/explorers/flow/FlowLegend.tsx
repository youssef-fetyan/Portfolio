'use client';

import { useDict } from '@/context/hooks';

export function FlowLegend() {
  const dict = useDict();

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line bg-surface-2/40 px-4 py-2.5 text-xs text-fg-muted">
      <span className="inline-flex items-center gap-2">
        <span aria-hidden="true" className="inline-block h-0.5 w-5 bg-accent" />
        <span>{dict.chapter.flowEdgeData}</span>
      </span>
      <span className="inline-flex items-center gap-2">
        <span aria-hidden="true" className="inline-block h-0 w-5 border-t-2 border-dashed border-danger" />
        <span>{dict.chapter.flowEdgeReject}</span>
      </span>
      <span className="inline-flex items-center gap-2">
        <span aria-hidden="true" className="inline-block h-0 w-5 border-t-2 border-dashed border-accent-2" />
        <span>{dict.chapter.flowEdgeAlert}</span>
      </span>
      <span className="inline-flex items-center gap-2">
        <span aria-hidden="true" className="inline-block h-0 w-5 border-t-2 border-dotted border-fg-subtle" />
        <span>{dict.chapter.flowEdgeControl}</span>
      </span>
    </div>
  );
}
