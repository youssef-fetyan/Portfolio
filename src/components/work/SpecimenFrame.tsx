'use client';

import Image from 'next/image';
import { Maximize2 } from 'lucide-react';
import { getCuratedAsset } from '@/content/assets.generated';
import { useDict, useT } from '@/context/hooks';
import { cn } from '@/lib/cn';
import { specimenFileName, stripBackticks } from '@/lib/project-helpers';
import { RichText } from '@/components/primitives/RichText';
import type { GalleryImage } from '@/types/content';

export interface SpecimenFrameProps {
  readonly image: GalleryImage;
  readonly index: number;
  readonly onExpand: (index: number, trigger: HTMLButtonElement) => void;
}

export function SpecimenFrame({ image, index, onExpand }: SpecimenFrameProps) {
  const dict = useDict();
  const t = useT();

  const asset = getCuratedAsset(image.assetId);
  if (!asset) return null;

  const isLightSurface = image.surface === 'light';
  const plateNumber = String(index + 1).padStart(2, '0');

  return (
    <figure className="group rounded-[10px] border border-line bg-surface-2 p-3 transition-colors duration-150 hover:border-line-strong sm:p-4">
      <div className="mb-2.5 flex items-center justify-between gap-3 text-[13px] text-fg-subtle">
        <span className="font-medium text-fg-muted">
          {dict.chapter.platePrefix}{' '}
          <span className="num">
            <bdi dir="ltr">{plateNumber}</bdi>
          </span>
        </span>

        <button
          type="button"
          onClick={(e) => onExpand(index, e.currentTarget)}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[4px] px-2 text-[13px] font-medium text-accent-text transition-colors hover:bg-surface hover:text-fg sm:min-h-[28px]"
        >
          <Maximize2 size={12} strokeWidth={1.6} aria-hidden="true" />
          <span>{dict.chapter.expandPlate}</span>
        </button>
      </div>

      <button
        type="button"
        onClick={(e) => onExpand(index, e.currentTarget)}
        aria-label={`${dict.chapter.expandPlate}: ${stripBackticks(t(image.caption))}`}
        className={cn(
          'block w-full cursor-zoom-in overflow-hidden rounded-[6px] border text-start focus-visible:outline-2 focus-visible:outline-accent',
          isLightSurface
            ? 'border-line bg-surface dark:border-specimen-rim'
            : 'border-line-strong/60 bg-cta p-2 dark:bg-transparent dark:p-0',
        )}
      >
        <Image
          src={asset.src}
          alt={stripBackticks(t(image.caption))}
          width={asset.width}
          height={asset.height}
          placeholder="blur"
          blurDataURL={asset.blurDataURL}
          sizes="(max-width: 1023px) 100vw, 720px"
          className={cn(
            'h-auto w-full rounded-[4px] object-contain',
            isLightSurface && 'specimen-light-img',
          )}
        />
      </button>

      <figcaption className="mt-3 space-y-1.5 px-0.5">
        <p className="text-[13px] leading-[1.65] text-fg-muted text-pretty rtl:leading-[1.8]">
          <RichText text={t(image.caption)} />
        </p>
        <p className="text-[13px] text-fg-subtle">
          <span className="me-1.5 text-fg-subtle">{dict.chapter.sourcePathLabel}:</span>
          <span className="num text-xs">
            <bdi dir="ltr">{specimenFileName(image.sourcePath)}</bdi>
          </span>
        </p>
      </figcaption>
    </figure>
  );
}
