'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp, useDict, useT } from '@/context/hooks';
import { getOrderedProjects, getSpotlightProjects } from '@/data/projects';
import { pathFor } from '@/i18n/config';

export interface ChapterNavProps {
  readonly currentSlug: string;
}

export function ChapterNav({ currentSlug }: ChapterNavProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();

  const sequence = [...getOrderedProjects(prefs.mode), ...getSpotlightProjects()];
  const currentIdx = sequence.findIndex((p) => p.slug === currentSlug);
  if (currentIdx === -1) return null;

  const prevProject = currentIdx > 0 ? sequence[currentIdx - 1] : undefined;
  const nextProject = currentIdx < sequence.length - 1 ? sequence[currentIdx + 1] : undefined;

  return (
    <nav
      aria-label={dict.chapter.chapterNavLabel}
      className="mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-2"
    >
      <div>
        {prevProject ? (
          <Link
            href={pathFor(prefs.lang, prefs.mode, prevProject.slug)}
            className="group flex min-h-[44px] flex-col gap-1 rounded-[8px] border border-line bg-surface p-4 text-start transition-colors hover:border-line-strong"
          >
            <span className="inline-flex items-center gap-1.5 text-xs text-fg-subtle">
              <ArrowLeft
                size={13}
                strokeWidth={1.6}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:translate-x-0.5"
              />
              <span>{dict.chapter.previousChapter}</span>
            </span>
            <span className="text-sm font-medium text-fg transition-colors group-hover:text-accent-text">
              {t(prevProject.title)}
            </span>
          </Link>
        ) : null}
      </div>

      <div>
        {nextProject ? (
          <Link
            href={pathFor(prefs.lang, prefs.mode, nextProject.slug)}
            className="group flex min-h-[44px] flex-col items-end gap-1 rounded-[8px] border border-line bg-surface p-4 text-end transition-colors hover:border-line-strong"
          >
            <span className="inline-flex items-center gap-1.5 text-xs text-fg-subtle">
              <span>{dict.chapter.nextChapter}</span>
              <ArrowRight
                size={13}
                strokeWidth={1.6}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
              />
            </span>
            <span className="text-sm font-medium text-fg transition-colors group-hover:text-accent-text">
              {t(nextProject.title)}
            </span>
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
