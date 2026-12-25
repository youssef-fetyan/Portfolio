'use client';

import { SKILLS_BY_STAGE } from '@/content/skills';

export function SystemsStack() {
  return (
    <section
      id="systems"
      aria-labelledby="systems-heading"
      className="scroll-mt-20 border-t border-line py-14 sm:py-16"
    >
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        <div className="space-y-2">
          <h2 id="systems-heading" className="text-xl font-bold tracking-[-0.02em] text-fg">
            Systems &amp; stack
          </h2>
          <p className="text-[13.5px] leading-[1.68] text-fg-muted">
            Organized by data lifecycle stage rather than skill bars. Every tool is verified in
            production repositories or formal training records.
          </p>
        </div>

        <dl className="divide-y divide-line border-y border-line">
          {SKILLS_BY_STAGE.map((group) => (
            <div
              key={group.id}
              className="grid gap-3 py-4 sm:grid-cols-[120px_minmax(0,1fr)_minmax(0,0.95fr)] sm:items-center"
            >
              <dt className="text-[13px] font-semibold text-fg">{group.label.en}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-[4px] border border-line bg-surface px-2 py-0.5 text-xs text-fg-muted"
                  >
                    {skill}
                  </span>
                ))}
              </dd>
              <dd className="text-[13px] leading-[1.55] text-fg-subtle">{group.summary}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
