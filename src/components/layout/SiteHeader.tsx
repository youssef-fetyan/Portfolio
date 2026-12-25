'use client';

import Link from 'next/link';
import { SITE_META } from '@/config/site';
import { CommandTrigger } from '@/components/command/CommandTrigger';

const NAV_LINKS = [
  { href: '/#architecture', label: 'Architecture' },
  { href: '/#systems', label: 'Systems' },
  { href: '/#credentials', label: 'Credentials' },
  { href: '/#contact', label: 'Contact' },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap text-fg transition-colors duration-150 hover:text-accent-text sm:min-h-0"
        >
          <span className="num inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-line-strong bg-surface-2 text-xs font-semibold text-accent-text">
            YF
          </span>
          <span className="text-[0.95rem] font-semibold tracking-[-0.015em] text-fg">
            {SITE_META.shortName.en}
          </span>
          <span aria-hidden="true" className="hidden h-3.5 w-px bg-line-strong sm:inline-block" />
          <span className="hidden text-[13px] text-fg-subtle sm:inline">Data Engineer</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-[13px] font-medium text-fg-muted md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors duration-150 hover:text-fg"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <CommandTrigger />
        </div>
      </div>
    </header>
  );
}
