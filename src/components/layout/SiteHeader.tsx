'use client';

import Link from 'next/link';
import { SITE_META } from '@/config/site';
import { useApp } from '@/context/hooks';
import { pathFor } from '@/i18n/config';
import { ModeToggle } from './ModeToggle';
import { LangToggle } from './LangToggle';
import { ThemeToggle } from './ThemeToggle';
import { CommandTrigger } from '@/components/command/CommandTrigger';

export function SiteHeader() {
  const { prefs } = useApp();
  const isAr = prefs.lang === 'ar';

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-2 px-3.5 py-2.5 sm:gap-3 sm:px-8 sm:py-3">
        <Link
          href={pathFor(prefs.lang, prefs.mode)}
          className="inline-flex min-h-[44px] shrink-0 items-baseline gap-2.5 whitespace-nowrap text-fg transition-colors duration-150 hover:text-accent-text sm:min-h-0"
        >
          {isAr ? (
            <>
              <span className="font-display text-[1.35rem] leading-none font-bold sm:text-[1.5rem]">
                {SITE_META.shortName.ar}
              </span>
              <span aria-hidden="true" className="hidden h-3.5 w-px bg-line-strong sm:inline-block" />
              <span
                lang="en"
                dir="ltr"
                className="font-display hidden text-[1.3rem] leading-none font-semibold text-fg-muted sm:inline"
              >
                {SITE_META.shortName.en}
              </span>
            </>
          ) : (
            <>
              <span className="font-display text-[1.12rem] leading-none font-semibold sm:text-[1.45rem]">
                {SITE_META.shortName.en}
              </span>
              <span aria-hidden="true" className="hidden h-3.5 w-px bg-line-strong sm:inline-block" />
              <span
                lang="ar"
                dir="rtl"
                className="font-display hidden text-[1.4rem] leading-none font-bold text-fg-muted sm:inline"
              >
                {SITE_META.shortName.ar}
              </span>
            </>
          )}
        </Link>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <CommandTrigger />
          <ModeToggle />
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
