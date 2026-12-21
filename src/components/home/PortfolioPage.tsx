'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useApp } from '@/context/hooks';
import { getOrderedProjects, getProjectBySlug } from '@/data/projects';
import { ContactSection } from './ContactSection';
import { HeroLedger } from './HeroLedger';
import { MarginRail } from './MarginRail';
import { ProblemIndex } from './ProblemIndex';
import { ServicesStrip } from './ServicesStrip';
import { SkillsStrip } from './SkillsStrip';
import type { ReceiptSelection } from './receipt-types';

export interface PortfolioPageProps {
  readonly credentialsSlot: ReactNode;
}

export function PortfolioPage({ credentialsSlot }: PortfolioPageProps) {
  const { prefs } = useApp();
  const isClient = prefs.mode === 'client';
  const indexContainerRef = useRef<HTMLDivElement | null>(null);

  const defaultSlug = getOrderedProjects(prefs.mode)[0]?.slug ?? '';
  const [scrollSlugByMode, setScrollSlugByMode] = useState<
    Readonly<Record<'recruiter' | 'client', string | null>>
  >({ recruiter: null, client: null });
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ReceiptSelection | null>(null);

  // Dynamically sync Margin Rail with the project row currently in the upper reading zone
  useEffect(() => {
    const root = indexContainerRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;

    const rows = Array.from(root.querySelectorAll<HTMLElement>('[data-project-slug]'));
    if (rows.length === 0) return;

    const visibility = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const slug = entry.target.getAttribute('data-project-slug');
          if (!slug) continue;
          if (entry.isIntersecting) {
            visibility.set(slug, entry.intersectionRatio);
          } else {
            visibility.delete(slug);
          }
        }

        if (visibility.size === 0) return;
        let bestSlug: string | null = null;
        let bestRatio = -1;
        for (const [slug, ratio] of visibility.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestSlug = slug;
          }
        }
        if (bestSlug) {
          setScrollSlugByMode((prev) =>
            prev[prefs.mode] === bestSlug ? prev : { ...prev, [prefs.mode]: bestSlug },
          );
          setHoveredSlug(null);
        }
      },
      {
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.65],
      },
    );

    const observed = new Set<Element>();
    const observeAll = () => {
      const rows = root.querySelectorAll<HTMLElement>('[data-project-slug]');
      rows.forEach((row) => {
        if (!observed.has(row)) {
          observer.observe(row);
          observed.add(row);
        }
      });
    };

    observeAll();
    const mutationObserver =
      typeof MutationObserver !== 'undefined' ? new MutationObserver(observeAll) : null;
    mutationObserver?.observe(root, { childList: true, subtree: true });

    return () => {
      mutationObserver?.disconnect();
      observer.disconnect();
    };
  }, [prefs.mode]);

  const activeSlug = hoveredSlug ?? scrollSlugByMode[prefs.mode] ?? defaultSlug;
  const activeProject = getProjectBySlug(activeSlug);

  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-[1100px] flex-1 px-5 pb-20 sm:px-8 sm:pb-24"
    >
      <HeroLedger onSelectReceipt={setReceipt} />

      <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
        <div ref={indexContainerRef} className="min-w-0 space-y-10 sm:space-y-12">
          {!isClient ? <SkillsStrip /> : null}
          <ProblemIndex
            activeSlug={activeSlug}
            onHoverProject={setHoveredSlug}
            onSelectReceipt={setReceipt}
          />
          {isClient ? <ServicesStrip /> : null}
          {credentialsSlot}
          <ContactSection />
        </div>

        <MarginRail receipt={receipt} activeProject={activeProject} />
      </div>
    </main>
  );
}
