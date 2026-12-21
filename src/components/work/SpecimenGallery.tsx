'use client';

import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useDict } from '@/context/hooks';
import { cn } from '@/lib/cn';
import type { GalleryImage } from '@/types/content';
import { SpecimenFrame } from './SpecimenFrame';
import { SpecimenLightbox } from './SpecimenLightbox';

export interface SpecimenGalleryProps {
  readonly images: readonly GalleryImage[];
}

export function SpecimenGallery({ images }: SpecimenGalleryProps) {
  const dict = useDict();
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  if (images.length === 0) return null;

  const primaryImages = images.filter((img) => img.priority !== 'P2');
  const secondaryImages = images.filter((img) => img.priority === 'P2');
  const orderedImages = [...primaryImages, ...secondaryImages];
  const visibleImages = showAll ? orderedImages : primaryImages;

  const handleExpand = (idx: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setLightboxIndex(idx);
  };

  const handleClose = () => {
    setLightboxIndex(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  return (
    <section
      id="specimen-gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-20 space-y-5 border-t border-line pt-8 sm:pt-10"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="gallery-heading" className="text-sm font-medium text-fg-subtle">
          {dict.chapter.galleryHeading}
        </h2>
        <span className="text-[13px] text-fg-subtle">
          <span className="num">
            <bdi dir="ltr">{orderedImages.length}</bdi>
          </span>{' '}
          {dict.chapter.galleryCountSuffix}
        </span>
      </div>

      <div className="space-y-6">
        {visibleImages.map((image, idx) => (
          <SpecimenFrame
            key={image.assetId}
            image={image}
            index={idx}
            onExpand={handleExpand}
          />
        ))}
      </div>

      {secondaryImages.length > 0 ? (
        <div className="pt-1">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[6px] border border-line-strong bg-surface px-4 text-xs font-medium text-fg transition-colors hover:border-accent hover:text-accent-text sm:min-h-[36px]"
          >
            <span>
              {showAll
                ? dict.chapter.showFewerPlates
                : `${dict.chapter.showMorePlates} (${secondaryImages.length})`}
            </span>
            <ChevronDown
              size={14}
              strokeWidth={1.6}
              aria-hidden="true"
              className={cn('transition-transform duration-150', showAll && 'rotate-180')}
            />
          </button>
        </div>
      ) : null}

      <SpecimenLightbox
        images={orderedImages}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={handleClose}
      />
    </section>
  );
}
