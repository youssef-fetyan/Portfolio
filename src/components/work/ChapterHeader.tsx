'use client';

import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import { getRepoUrl } from '@/config/links';
import { useDict, useT } from '@/context/hooks';
import { RichText } from '@/components/primitives/RichText';
import type { Project } from '@/types/content';

export interface ChapterHeaderProps {
  readonly project: Project;
}

export function ChapterHeader({ project }: ChapterHeaderProps) {
  const dict = useDict();
  const t = useT();

  const framing = project.framing.recruiter;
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
          href="/"
          className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-accent-text transition-colors hover:underline sm:min-h-0"
        >
          <ArrowLeft size={14} strokeWidth={1.6} aria-hidden="true" />
          <span>Back to architecture</span>
        </Link>
        <span aria-hidden="true" className="text-line-strong">
          /
        </span>
        <span className="num text-xs text-fg-subtle">{project.slug}</span>
      </nav>

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pt-1 text-[13px] text-fg-subtle">
        <span className="font-medium text-accent-text">{t(project.archetype)}</span>
        {project.period ? <span>{t(project.period)}</span> : null}
      </div>

      <h1 className="max-w-[28ch] text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-fg text-pretty sm:text-[2.65rem]">
        {t(project.title)}
      </h1>

      <p className="max-w-[64ch] text-base leading-[1.55] font-medium text-fg/85 text-pretty sm:text-[1.125rem]">
        <RichText text={t(framing.question)} />
      </p>

      <p className="max-w-[66ch] text-[15px] leading-[1.68] text-fg-muted text-pretty">
        <RichText text={t(framing.summary)} />
      </p>

      {repoUrl || hasDocs || hasGallery ? (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-[13px] font-medium">
          {repoUrl ? (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 text-accent-text transition-colors hover:underline sm:min-h-0"
            >
              <span>GitHub repository</span>
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </a>
          ) : null}

          {project.docs?.map((doc) => (
            <a
              key={doc.href}
              href={doc.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-fg-muted transition-colors hover:text-accent-text sm:min-h-0"
            >
              <FileText size={14} strokeWidth={1.6} aria-hidden="true" />
              <span>{t(doc.label)}</span>
              <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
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
