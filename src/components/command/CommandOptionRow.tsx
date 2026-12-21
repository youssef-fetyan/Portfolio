'use client';

import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Copy,
  Download,
  Languages,
  SlidersHorizontal,
  SunMoon,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import type { CommandEntry, CommandIconName } from '@/lib/command-items';

export interface CommandOptionRowProps {
  readonly entry: CommandEntry;
  readonly index: number;
  readonly isActive: boolean;
  readonly buttonRef: (el: HTMLButtonElement | null) => void;
  readonly onHover: () => void;
  readonly onSelect: () => void;
}

function renderIcon(icon: CommandIconName) {
  const props = { size: 15, strokeWidth: 1.6, 'aria-hidden': true as const, className: 'shrink-0' };
  switch (icon) {
    case 'chapter':
      return <BookOpen {...props} />;
    case 'mode':
      return <SlidersHorizontal {...props} />;
    case 'lang':
      return <Languages {...props} />;
    case 'theme':
      return <SunMoon {...props} />;
    case 'copy':
      return <Copy {...props} />;
    case 'github':
      return <Code2 {...props} />;
    case 'linkedin':
      return <ArrowUpRight {...props} className="shrink-0 rtl:-scale-x-100" />;
    case 'cv':
      return <Download {...props} />;
    case 'external':
      return <ArrowUpRight {...props} className="shrink-0 rtl:-scale-x-100" />;
  }
}

export function CommandOptionRow({
  entry,
  index,
  isActive,
  buttonRef,
  onHover,
  onSelect,
}: CommandOptionRowProps) {
  return (
    <button
      ref={buttonRef}
      id={`cmd-option-${index}`}
      type="button"
      role="option"
      aria-selected={isActive}
      tabIndex={-1}
      onMouseEnter={onHover}
      onClick={onSelect}
      className={cn(
        'flex w-full cursor-pointer items-center justify-between gap-3 rounded-[6px] border-s-2 px-3 py-2.5 text-start',
        isActive
          ? 'border-accent bg-surface-2 text-fg'
          : 'border-transparent text-fg-muted hover:bg-surface-2/60 hover:text-fg',
      )}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <span className={isActive ? 'text-accent-text' : 'text-fg-subtle'}>
          {renderIcon(entry.icon)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-fg">{entry.label}</span>
          {entry.subtitle ? (
            <span className="block truncate text-xs text-fg-subtle">{entry.subtitle}</span>
          ) : null}
        </span>
      </span>

      {entry.badge ? (
        <span className="num shrink-0 text-xs font-semibold text-accent-text">
          <bdi dir="ltr">{entry.badge}</bdi>
        </span>
      ) : null}
    </button>
  );
}
