'use client';

import type { Dictionary } from '@/i18n/dictionaries/en';
import { formatCommandResultCount } from '@/lib/command-items';
import { Kbd } from '@/components/primitives/Kbd';
import type { Locale } from '@/types/app';

export interface CommandFooterProps {
  readonly dict: Dictionary;
  readonly lang: Locale;
  readonly count: number;
}

export function CommandFooter({ dict, lang, count }: CommandFooterProps) {
  const formatted = formatCommandResultCount(count, lang, dict);

  return (
    <div className="flex items-center justify-between gap-3 border-t border-line bg-surface-2/50 px-4 py-2 text-xs text-fg-subtle">
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1">
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd>
          <span>{dict.command.hintNavigate}</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <Kbd>↵</Kbd>
          <span>{dict.command.hintSelect}</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <Kbd>Esc</Kbd>
          <span>{dict.command.hintClose}</span>
        </span>
      </div>
      <span aria-live="polite" className="shrink-0">
        {formatted.countText !== null ? (
          <>
            <bdi dir="ltr" className="num">
              {formatted.countText}
            </bdi>{' '}
          </>
        ) : null}
        {formatted.label}
      </span>
    </div>
  );
}
