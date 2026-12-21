'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { getCuratedAsset } from '@/content/assets.generated';
import { useApp, useDict, useT } from '@/context/hooks';
import { cn } from '@/lib/cn';
import { specimenFileName, stripBackticks } from '@/lib/project-helpers';
import { RichText } from '@/components/primitives/RichText';
import type { GalleryImage } from '@/types/content';

export interface SpecimenLightboxProps {
  readonly images: readonly GalleryImage[];
  readonly activeIndex: number | null;
  readonly onChangeIndex: (index: number) => void;
  readonly onClose: () => void;
}

export function SpecimenLightbox({
  images,
  activeIndex,
  onChangeIndex,
  onClose,
}: SpecimenLightboxProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const isOpen = activeIndex !== null;
  const isRtl = prefs.dir === 'rtl';
  const total = images.length;

  const goPrev = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    setZoomed(false);
    onChangeIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, onChangeIndex, total]);

  const goNext = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    setZoomed(false);
    onChangeIndex((activeIndex + 1) % total);
  }, [activeIndex, onChangeIndex, total]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.documentElement.style.overflow = 'hidden';
      closeButtonRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
      document.documentElement.style.overflow = '';
    }

    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (isRtl) goPrev();
        else goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        if (isRtl) goNext();
        else goPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev, isOpen, isRtl]);

  const currentImage = activeIndex !== null ? images[activeIndex] : undefined;
  const asset = currentImage ? getCuratedAsset(currentImage.assetId) : undefined;

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        setZoomed(false);
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          setZoomed(false);
          onClose();
        }
      }}
      aria-label={dict.chapter.galleryHeading}
      className="fixed inset-0 m-0 h-dvh max-h-dvh w-screen max-w-none bg-bg/95 p-0 text-fg backdrop:bg-black/80"
    >
      {currentImage && asset && activeIndex !== null ? (
        <div className="flex h-full flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3 sm:px-6">
            <div className="flex items-baseline gap-3 text-xs">
              <span className="num font-semibold text-accent-text">
                <bdi dir="ltr">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </bdi>
              </span>
              <span className="num hidden truncate text-fg-subtle sm:inline">
                <bdi dir="ltr">{specimenFileName(currentImage.sourcePath)}</bdi>
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {total > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={dict.chapter.previousPlate}
                    className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[6px] border border-line bg-surface-2 text-fg-muted transition-colors hover:border-line-strong hover:text-fg sm:min-h-[34px] sm:min-w-[34px]"
                  >
                    <ChevronLeft size={16} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={dict.chapter.nextPlate}
                    className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[6px] border border-line bg-surface-2 text-fg-muted transition-colors hover:border-line-strong hover:text-fg sm:min-h-[34px] sm:min-w-[34px]"
                  >
                    <ChevronRight size={16} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
                  </button>
                </>
              ) : null}

              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[6px] border border-line bg-surface-2 px-3 text-xs font-medium text-fg-muted transition-colors hover:border-line-strong hover:text-fg sm:min-h-[34px]"
              >
                {zoomed ? (
                  <ZoomOut size={14} strokeWidth={1.6} aria-hidden="true" />
                ) : (
                  <ZoomIn size={14} strokeWidth={1.6} aria-hidden="true" />
                )}
                <span>{zoomed ? dict.chapter.zoomOut : dict.chapter.zoomIn}</span>
              </button>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setZoomed(false);
                  onClose();
                }}
                aria-label={dict.chapter.closeLightbox}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-[6px] bg-cta px-3 text-xs font-medium text-cta-fg transition-colors hover:bg-cta-hover sm:min-h-[34px]"
              >
                <X size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>{dict.chapter.closeLightbox}</span>
              </button>
            </div>
          </div>

          <div
            className={cn(
              'flex-1 overflow-auto p-4 sm:p-8',
              zoomed ? 'block' : 'flex items-center justify-center',
            )}
          >
            <div
              className={cn(
                'mx-auto overflow-hidden rounded-[8px] border border-line-strong/60',
                currentImage.surface === 'dark' ? 'bg-cta p-2 dark:bg-transparent dark:p-0' : 'bg-surface',
                zoomed ? 'w-[150%] max-w-none' : 'max-w-[1280px]',
              )}
            >
              <Image
                src={asset.src}
                alt={stripBackticks(t(currentImage.caption))}
                width={asset.width}
                height={asset.height}
                placeholder="blur"
                blurDataURL={asset.blurDataURL}
                sizes="100vw"
                className={cn(
                  'specimen-lightbox-img block h-auto w-full object-contain',
                  !zoomed && 'max-h-[72dvh]',
                )}
              />
            </div>
          </div>

          <div className="border-t border-line bg-surface px-4 py-3 text-xs sm:px-6">
            <p className="mx-auto max-w-[78ch] text-fg-muted text-pretty">
              <RichText text={t(currentImage.caption)} />
            </p>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
