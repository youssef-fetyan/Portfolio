'use client';

import { ArrowRight } from 'lucide-react';
import { useDict } from '@/context/hooks';
import type { DagStripConfig } from '@/types/bi';

export interface DagStripProps {
  readonly config: DagStripConfig;
}

export function DagStrip({ config }: DagStripProps) {
  const dict = useDict();
  const scheduleParts = config.schedule.split(' · ');

  return (
    <div className="space-y-3 rounded-[8px] border border-line bg-surface-2/40 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[13px] font-semibold text-fg">{dict.bi.dagHeading}</h3>
        <span className="num flex flex-wrap items-baseline gap-x-1.5 text-[13px] text-fg-subtle">
          {scheduleParts.map((part, idx) => (
            <span key={part} className="inline-flex items-baseline gap-1.5">
              {idx > 0 ? <span aria-hidden="true">·</span> : null}
              <bdi dir="ltr" className="whitespace-nowrap">
                {part}
              </bdi>
            </span>
          ))}
        </span>
      </div>

      <div className="space-y-3">
        {config.dags.map((dag, dIdx) => (
          <div key={dag.id} className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="num rounded-[4px] border border-accent/60 bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-text">
                <bdi dir="ltr">{dag.id}</bdi>
              </span>
              {dIdx === 0 && config.linkLabel ? (
                <span className="num text-xs text-fg-subtle">
                  <bdi dir="ltr">{config.linkLabel}</bdi>
                </span>
              ) : null}
            </div>

            <ol className="flex flex-wrap items-center gap-1.5">
              {dag.tasks.map((task, tIdx) => (
                <li key={task} className="inline-flex items-center gap-1.5">
                  <span className="num rounded-[4px] border border-line bg-surface px-2 py-1 text-xs text-fg-muted">
                    <bdi dir="ltr">{task}</bdi>
                  </span>
                  {tIdx < dag.tasks.length - 1 ? (
                    <ArrowRight
                      size={12}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="text-fg-subtle rtl:-scale-x-100"
                    />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
