'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getCuratedAsset } from '@/content/assets.generated';
import { useApp, useDict, useT } from '@/context/hooks';
import { pathFor } from '@/i18n/config';
import { cn } from '@/lib/cn';
import { shortProjectTitle } from '@/lib/project-helpers';
import type { GalleryImage, Project } from '@/types/content';

export interface SpecimenPreviewProps {
  readonly project: Project;
  readonly image: GalleryImage;
  readonly compact?: boolean;
}

export function SpecimenPreview({ project, image, compact = false }: SpecimenPreviewProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();

  const asset = getCuratedAsset(image.assetId);
  if (!asset) return null;

  const isLightSurface = image.surface === 'light';

  return (
    <Link
      href={pathFor(prefs.lang, prefs.mode, project.slug)}
      className="group block rounded-[10px] border border-line bg-surface-2 p-2.5 transition-colors duration-150 hover:border-line-strong"
    >
      <div className="mb-2 flex items-center justify-between gap-2 px-0.5 text-xs text-fg-subtle">
        <span className="truncate font-medium text-fg-muted">
          {shortProjectTitle(t(project.title))}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-accent-text">
          <span>{dict.margin.specimenExpand}</span>
          <ArrowRight
            size={12}
            strokeWidth={1.6}
            aria-hidden="true"
            className="transition-transform duration-150 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
          />
        </span>
      </div>

      <div
        className={cn(
          'overflow-hidden rounded-[6px] border',
          isLightSurface
            ? 'border-line dark:border-specimen-rim'
            : 'border-line-strong/60 bg-cta p-1.5 dark:bg-transparent dark:p-0',
        )}
      >
        <Image
          src={asset.src}
          alt={t(image.caption)}
          width={asset.width}
          height={asset.height}
          placeholder="blur"
          blurDataURL={asset.blurDataURL}
          sizes={compact ? '(max-width: 1023px) 100vw, 280px' : '280px'}
          className={cn(
            'h-auto w-full object-cover',
            isLightSurface && 'specimen-light-img',
          )}
        />
      </div>

      {!compact ? (
        <p className="mt-2 px-0.5 text-xs leading-[1.55] text-fg-muted text-pretty">
          {t(image.caption).replace(/`/g, '')}
        </p>
      ) : null}
    </Link>
  );
}
