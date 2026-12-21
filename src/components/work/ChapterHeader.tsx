'use client';

import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import { getRepoUrl } from '@/config/links';
import { useApp, useDict, useT } from '@/context/hooks';
import { pathFor } from '@/i18n/config';
import { RichText } from '@/components/primitives/RichText';
import type { Project } from '@/types/content';

export interface ChapterHeaderProps {
  readonly project: Project;
}

export function ChapterHeader({ project }: ChapterHeaderProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();

  const framing = project.framing[prefs.mode];
  const repoUrl = getRepoUrl(project.slug);
  const hasGallery = project.gallery.length > 0;
  const hasDocs = Boolean(project.docs && project.docs.length > 0);

  return (
    <header className="space-y-4 border-b border-line pb-8">
      <nav
        aria-label={dict.chapter.breadcrumbLabel}
        className="flex flex-wrap items-center gap-2 text-[13px] text-fg-subtle"
      >
        <Link
          href={pathFor(prefs.lang, prefs.mode)}
          className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-fg-muted transition-colors hover:text-accent-text sm:min-h-0"
        >
          <ArrowLeft size={14} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
          <span>{dict.home.backToLedger}</span>
        </Link>
        <span aria-hidden="true" className="text-line-strong">
          /
        </span>
        <span>{prefs.mode === 'client' ? dict.modes.client : dict.modes.recruiter}</span>
      </nav>

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pt-1 text-[13px] text-fg-subtle">
        <span className="font-medium text-accent-text">{t(project.archetype)}</span>
        {project.period ? (
          <span>
            <bdi dir="ltr">{t(project.period)}</bdi>
          </span>
        ) : null}
      </div>

      <h1 className="font-display max-w-[30ch] text-[2.2rem] leading-[1.12] font-semibold text-fg text-pretty sm:text-[3rem] rtl:text-[2.1rem] rtl:leading-[1.26] rtl:font-bold sm:rtl:text-[3.05rem]">
        <RichText text={t(framing.question)} variant="display" />
      </h1>

      <p className="text-base font-semibold text-fg/90 sm:text-[1.0625rem]">{t(project.title)}</p>

      <p className="max-w-[64ch] text-[0.95rem] leading-[1.7] text-fg-muted text-pretty rtl:leading-[1.85]">
        <RichText text={t(framing.summary)} />
      </p>

      {repoUrl || hasDocs || hasGallery ? (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm">
          {repoUrl ? (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent-text hover:decoration-accent sm:min-h-0"
            >
              <span>{dict.home.viewRepository}</span>
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
            </a>
          ) : null}

          {project.docs?.map((doc) => (
            <a
              key={doc.href}
              href={doc.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-fg-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent-text hover:decoration-accent sm:min-h-0"
            >
              <FileText size={14} strokeWidth={1.6} aria-hidden="true" />
              <span>{t(doc.label)}</span>
              <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
            </a>
          ))}

          {hasGallery ? (
            <a
              href="#specimen-gallery"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-fg-muted transition-colors hover:text-accent-text sm:min-h-0"
            >
              <span>{dict.chapter.jumpToGallery}</span>
              <ArrowDown size={13} strokeWidth={1.6} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
