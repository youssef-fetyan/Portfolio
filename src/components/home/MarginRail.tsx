'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useApp, useDict, useT } from '@/context/hooks';
import { getMetricById } from '@/data/projects';
import { pathFor } from '@/i18n/config';
import { shortProjectTitle } from '@/lib/project-helpers';
import { RichText } from '@/components/primitives/RichText';
import { MetricReceipt } from './MetricReceipt';
import { RailSchematic } from './RailSchematic';
import { SpecimenPreview } from './SpecimenPreview';
import type { Project } from '@/types/content';
import type { ReceiptSelection } from './receipt-types';

export interface MarginRailProps {
  readonly receipt: ReceiptSelection | null;
  readonly activeProject: Project | undefined;
}

export function MarginRail({ receipt, activeProject }: MarginRailProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();
  const isClient = prefs.mode === 'client';

  const coverImage = activeProject?.gallery.find((img) => img.role === 'cover');
  const showSpecimenInMargin = Boolean(
    activeProject && coverImage && (isClient || coverImage.surface === 'dark'),
  );
  const showSchematicInMargin = Boolean(
    activeProject && !showSpecimenInMargin && activeProject.schematic,
  );

  return (
    <aside
      aria-label={dict.margin.receiptHeading}
      className="hidden lg:block lg:border-s lg:border-line lg:ps-6"
    >
      <div className="sticky top-20 space-y-8">
        <MetricReceipt receipt={receipt} />

        {activeProject ? (
          <div className="space-y-2.5 border-t border-line pt-6">
            <p className="text-xs font-medium text-fg-subtle">
              {showSpecimenInMargin
                ? dict.margin.previewHeadingClient
                : dict.margin.previewHeadingRecruiter}
            </p>

            {showSpecimenInMargin && coverImage ? (
              <SpecimenPreview project={activeProject} image={coverImage} />
            ) : showSchematicInMargin ? (
              <RailSchematic project={activeProject} />
            ) : (
              <Link
                href={pathFor(prefs.lang, prefs.mode, activeProject.slug)}
                className="group block space-y-2.5 rounded-[10px] border border-line bg-surface p-3.5 transition-colors hover:border-line-strong"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-medium text-fg">
                    {shortProjectTitle(t(activeProject.title))}
                  </span>
                  <ArrowRight
                    size={13}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="shrink-0 text-accent-text transition-transform duration-150 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 border-t border-line pt-2.5">
                  {activeProject.framing[prefs.mode].cardMetricIds.map((id) => {
                    const m = getMetricById(activeProject, id);
                    if (!m) return null;
                    return (
                      <div key={m.id} className="space-y-0.5">
                        <p className="num text-sm font-semibold text-accent-text">
                          <bdi dir="ltr">{m.display}</bdi>
                        </p>
                        <p className="text-xs leading-[1.4] text-fg-subtle">{t(m.label)}</p>
                      </div>
                    );
                  })}
                </div>
              </Link>
            )}
          </div>
        ) : null}

        <div className="space-y-1.5 border-t border-line pt-6">
          <p className="text-xs font-medium text-fg-subtle">{dict.margin.sidenoteHeading}</p>
          <p className="text-xs leading-[1.7] text-fg-muted text-pretty rtl:leading-[1.85]">
            <RichText text={isClient ? dict.margin.sidenoteClient : dict.margin.sidenoteRecruiter} />
          </p>
        </div>
      </div>
    </aside>
  );
}
