'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useApp, useDict } from '@/context/hooks';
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
  const [spotlightExpanded, setSpotlightExpanded] = useState(false);

  const isClient = prefs.mode === 'client';
  const featured = getOrderedProjects(prefs.mode);
  const spotlights = getSpotlightProjects();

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
          className="mb-6 text-sm font-medium text-fg-subtle"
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
              showMobileClientSpecimen={isClient && index === 0}
              onActivateProject={(slug) => onHoverProject(slug)}
              onSelectReceipt={onSelectReceipt}
            />
          ))}
        </div>
      </div>

      {spotlights.length > 0 ? (
        <div
          id="spotlight"
          className={cn(
            'scroll-mt-20 border-t border-line',
            isClient && !spotlightExpanded ? 'pt-4' : 'pt-8',
          )}
        >
          {isClient ? (
            <div>
              <button
                type="button"
                aria-expanded={spotlightExpanded}
                onClick={() => setSpotlightExpanded((prev) => !prev)}
                className="flex w-full min-h-[44px] cursor-pointer items-center justify-between gap-4 text-start text-sm text-fg-muted transition-colors hover:text-fg"
              >
                <span className="inline-flex items-baseline gap-2.5 font-medium">
                  <span className="num text-xs text-fg-subtle">
                    <bdi dir="ltr">{formatIndex(featured.length + 1)}</bdi>
                  </span>
                  <span>{dict.spotlight.clientLabel}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-accent-text">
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
              <h2 className="mb-6 text-sm font-medium text-fg-subtle">
                {dict.spotlight.recruiterLabel}
              </h2>
              <div className="divide-y divide-line border-t border-line pt-7">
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
