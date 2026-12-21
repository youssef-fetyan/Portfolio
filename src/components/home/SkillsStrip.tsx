'use client';

import { SKILLS_BY_STAGE } from '@/content/skills';
import { useDict, useT } from '@/context/hooks';

export function SkillsStrip() {
  const dict = useDict();
  const t = useT();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-b border-line pb-8"
    >
      <h2 id="skills-heading" className="mb-4 text-[13px] font-medium text-fg-subtle">
        {dict.skills.heading}
      </h2>

      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {SKILLS_BY_STAGE.map((group) => (
          <div
            key={group.id}
            className="flex flex-col gap-0.5 border-s border-line ps-3.5"
          >
            <dt className="text-[13px] font-medium text-accent-text">{t(group.label)}</dt>
            <dd className="text-[13px] leading-[1.6] text-fg-muted">
              <bdi dir="ltr">{group.skills.join(' · ')}</bdi>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
