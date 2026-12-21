'use client';

import { LIFECYCLE_STAGES } from '@/content/lifecycle';
import { useDict, useT } from '@/context/hooks';
import { cn } from '@/lib/cn';
import type { Project } from '@/types/content';

export interface ChapterStackLifecycleProps {
  readonly project: Project;
}

export function ChapterStackLifecycle({ project }: ChapterStackLifecycleProps) {
  const dict = useDict();
  const t = useT();
  const coveredSet = new Set(project.lifecycle);

  return (
    <section
      id="chapter-stack"
      aria-labelledby="stack-heading"
      className="scroll-mt-20 space-y-8 border-t border-line pt-8 sm:pt-10"
    >
      <div className="space-y-3">
        <h2 className="text-sm font-medium text-fg-subtle">{dict.chapter.lifecycleHeading}</h2>
        <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {LIFECYCLE_STAGES.map((stage, idx) => {
            const active = coveredSet.has(stage.id);
            return (
              <li
                key={stage.id}
                className={cn(
                  'rounded-[6px] border px-3 py-2.5 text-xs',
                  active
                    ? 'border-accent/60 bg-surface text-fg'
                    : 'border-line bg-bg text-fg-subtle opacity-60',
                )}
              >
                <span className="num block text-xs text-fg-subtle">
                  <bdi dir="ltr">{String(idx + 1).padStart(2, '0')}</bdi>
                </span>
                <span className={cn('mt-0.5 block font-medium', active && 'text-accent-text')}>
                  {t(stage.label)}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="space-y-4">
        <h2 id="stack-heading" className="text-sm font-medium text-fg-subtle">
          {dict.chapter.stackHeading}
        </h2>
        <dl className="divide-y divide-line border-y border-line">
          {project.stack.map((group) => (
            <div
              key={group.label.en}
              className="grid gap-1.5 py-3.5 text-sm sm:grid-cols-[190px_minmax(0,1fr)] sm:items-baseline sm:gap-4"
            >
              <dt className="text-[13px] font-medium text-fg-subtle">{t(group.label)}</dt>
              <dd className="flex flex-wrap gap-x-2 gap-y-1.5 text-[13px] text-fg-muted">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-[4px] border border-line bg-surface px-2 py-0.5 text-[13px] text-fg"
                  >
                    <bdi dir="ltr">{item}</bdi>
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
