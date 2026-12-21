'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CLIENT_SERVICES } from '@/content/services';
import { useApp, useDict, useT } from '@/context/hooks';
import { getOrderedProjects } from '@/data/projects';
import { pathFor } from '@/i18n/config';
import { shortProjectTitle } from '@/lib/project-helpers';
import { RichText } from '@/components/primitives/RichText';

export function ServicesStrip() {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();
  const clientOrdered = getOrderedProjects('client');

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 border-t border-line pt-8 sm:pt-10"
    >
      <h2 id="services-heading" className="mb-6 text-[13px] font-medium text-fg-subtle">
        {dict.services.heading}
      </h2>

      <div className="divide-y divide-line">
        {CLIENT_SERVICES.map((service) => {
          const proofProjects = clientOrdered
            .filter((project) => service.matchesProject(project))
            .slice(0, 3);

          return (
            <div key={service.id} className="space-y-2 py-5 first:pt-0 last:pb-0">
              <h3 className="font-display text-[1.5rem] leading-[1.2] font-semibold text-fg rtl:text-[1.55rem] rtl:leading-[1.3] rtl:font-bold">
                <RichText text={t(service.title)} variant="display" />
              </h3>
              <p className="max-w-[60ch] text-sm leading-[1.7] text-fg-muted text-pretty rtl:leading-[1.85]">
                <RichText text={t(service.summary)} />
              </p>

              {proofProjects.length > 0 ? (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[13px] text-fg-subtle">
                  {proofProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={pathFor(prefs.lang, 'client', project.slug)}
                      className="group inline-flex min-h-[44px] items-center gap-1 font-medium text-fg-muted transition-colors duration-150 hover:text-accent-text sm:min-h-0"
                    >
                      <span>{shortProjectTitle(t(project.title))}</span>
                      <ArrowRight
                        size={12}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                      />
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
