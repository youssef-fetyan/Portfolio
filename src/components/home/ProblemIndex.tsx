'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useApp, useDict, useT } from '@/context/hooks';
import { getOrderedProjects, getSpotlightProjects } from '@/data/projects';
import { cn } from '@/lib/cn';
import { ProblemRow } from './ProblemRow';
import type { ReceiptSelection } from './receipt-types';

export interface ProblemIndexProps {
  readonly activeSlug: string;
  readonly onHoverProject: (slug: string | null) => void;
  readonly onSelectReceipt: (receipt: ReceiptSelection) => void;
}

function formatIndex(n: number): string {
  return String(n).padStart(2, '0');
}

export function ProblemIndex({
  activeSlug,
  onHoverProject,
  onSelectReceipt,
}: ProblemIndexProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();
  const [spotlightExpanded, setSpotlightExpanded] = useState(false);

  const isClient = prefs.mode === 'client';
  const featured = getOrderedProjects(prefs.mode);
  const spotlights = getSpotlightProjects();
  const primarySpotlight = spotlights[0];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      onMouseLeave={() => onHoverProject(null)}
      className="scroll-mt-20 space-y-8"
    >
      <div>
        <h2
          id="work-heading"
          className="mb-6 text-[13px] font-medium text-fg-subtle"
        >
          {dict.home.featuredHeading}
        </h2>

        <div className="divide-y divide-line border-t border-line pt-7">
          {featured.map((project, index) => (
            <ProblemRow
              key={project.slug}
              project={project}
              indexLabel={formatIndex(index + 1)}
              isActive={activeSlug === project.slug}
              onActivateProject={(slug) => onHoverProject(slug)}
              onSelectReceipt={onSelectReceipt}
            />
          ))}
        </div>
      </div>

      {spotlights.length > 0 ? (
        <div
          id="spotlight"
          className="scroll-mt-20 border-t border-line-strong/60 pt-8"
        >
          {isClient ? (
            <div className="rounded-[10px] border border-line bg-surface px-5 py-4 transition-colors hover:border-line-strong">
              <button
                type="button"
                aria-expanded={spotlightExpanded}
                onClick={() => setSpotlightExpanded((prev) => !prev)}
                className="flex w-full min-h-[44px] cursor-pointer items-center justify-between gap-4 text-start transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-baseline gap-2 text-[13px]">
                    <span className="num font-semibold text-fg-subtle">
                      <bdi dir="ltr">{formatIndex(featured.length + 1)}</bdi>
                    </span>
                    <span aria-hidden="true" className="text-line-strong">
                      ·
                    </span>
                    <span className="font-medium text-accent-text">
                      {dict.spotlight.clientLabel}
                    </span>
                  </div>
                  {primarySpotlight ? (
                    <p className="text-[0.95rem] font-semibold text-fg">
                      {t(primarySpotlight.title)}
                    </p>
                  ) : null}
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-accent-text">
                  <span>{spotlightExpanded ? dict.spotlight.collapse : dict.spotlight.expand}</span>
                  <ChevronDown
                    size={15}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className={cn(
                      'transition-transform duration-150',
                      spotlightExpanded && 'rotate-180',
                    )}
                  />
                </span>
              </button>

              {spotlightExpanded ? (
                <div className="mt-5 divide-y divide-line border-t border-line pt-6">
                  {spotlights.map((project, idx) => (
                    <ProblemRow
                      key={project.slug}
                      project={project}
                      indexLabel={formatIndex(featured.length + idx + 1)}
                      isActive={activeSlug === project.slug}
                      onActivateProject={(slug) => onHoverProject(slug)}
                      onSelectReceipt={onSelectReceipt}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          ) : (
            <div>
              <h2 className="mb-6 text-[13px] font-medium text-fg-subtle">
                {dict.spotlight.recruiterLabel}
              </h2>
              <div className="divide-y divide-line">
                {spotlights.map((project, idx) => (
                  <ProblemRow
                    key={project.slug}
                    project={project}
                    indexLabel={formatIndex(featured.length + idx + 1)}
                    isActive={activeSlug === project.slug}
                    onActivateProject={(slug) => onHoverProject(slug)}
                    onSelectReceipt={onSelectReceipt}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : null}
    </section>
  );
}
