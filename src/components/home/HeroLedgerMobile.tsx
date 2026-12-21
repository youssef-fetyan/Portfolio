'use client';

import { CLIENT_LEDGER, RECRUITER_LEDGER, type LedgerEntry } from '@/content/hero-ledger';
import { useApp, useT } from '@/context/hooks';
import { cn } from '@/lib/cn';

export interface HeroLedgerMobileProps {
  readonly activeEntry: LedgerEntry;
  readonly onSelect: (entry: LedgerEntry) => void;
}

export function HeroLedgerMobile({ activeEntry, onSelect }: HeroLedgerMobileProps) {
  const { prefs } = useApp();
  const t = useT();
  const isClient = prefs.mode === 'client';

  if (isClient) {
    const { master, identified, unknown } = CLIENT_LEDGER;
    const branches: readonly LedgerEntry[] = [identified, unknown];

    return (
      <div className="space-y-3 sm:hidden">
        <button
          type="button"
          onClick={() => onSelect(master)}
          aria-pressed={activeEntry.id === master.id}
          className="flex w-full min-h-[44px] cursor-pointer items-baseline justify-between gap-3 border-b border-line pb-3 text-start text-fg transition-colors"
        >
          <span className="num text-2xl font-semibold text-fg">
            <bdi dir="ltr">{master.value}</bdi>
          </span>
          <span className="text-xs text-fg-muted">{t(master.label)}</span>
        </button>

        <div className="space-y-2.5 ps-3">
          {branches.map((entry) => {
            const active = activeEntry.id === entry.id;
            const isNeutral = entry.tone === 'neutral';
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => onSelect(entry)}
                aria-pressed={active}
                className={cn(
                  'flex w-full min-h-[44px] cursor-pointer items-baseline justify-between gap-3 border-s-2 py-1.5 ps-3 text-start transition-colors',
                  isNeutral ? 'border-line-strong' : 'border-accent',
                  active ? 'bg-surface-2/80' : 'hover:bg-surface-2/40',
                )}
              >
                <span className="text-xs text-fg-muted">{t(entry.label)}</span>
                <span
                  className={cn(
                    'num shrink-0 text-sm font-semibold',
                    isNeutral ? 'text-fg-muted' : 'text-accent-text',
                  )}
                >
                  <bdi dir="ltr">{entry.value}</bdi>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const { master, kept, rejected, reasons } = RECRUITER_LEDGER;

  return (
    <div className="space-y-3 sm:hidden">
      <button
        type="button"
        onClick={() => onSelect(master)}
        aria-pressed={activeEntry.id === master.id}
        className="flex w-full min-h-[44px] cursor-pointer items-baseline justify-between gap-3 border-b border-line pb-3 text-start"
      >
        <span className="num text-2xl font-semibold text-fg">
          <bdi dir="ltr">{master.value}</bdi>
        </span>
        <span className="text-xs text-fg-muted">{t(master.label)}</span>
      </button>

      <div className="space-y-2.5 ps-3">
        <button
          type="button"
          onClick={() => onSelect(kept)}
          aria-pressed={activeEntry.id === kept.id}
          className={cn(
            'flex w-full min-h-[44px] cursor-pointer items-baseline justify-between gap-3 border-s-2 border-accent py-1.5 ps-3 text-start transition-colors',
            activeEntry.id === kept.id ? 'bg-surface-2/80' : 'hover:bg-surface-2/40',
          )}
        >
          <span className="text-xs text-fg-muted">{t(kept.label)}</span>
          <span className="num shrink-0 text-base font-semibold text-accent-text">
            <bdi dir="ltr">{kept.value}</bdi>
          </span>
        </button>

        <div className="space-y-2 border-s-2 border-danger ps-3">
          <button
            type="button"
            onClick={() => onSelect(rejected)}
            aria-pressed={activeEntry.id === rejected.id}
            className={cn(
              'flex w-full min-h-[44px] cursor-pointer items-baseline justify-between gap-3 py-1.5 text-start transition-colors',
              activeEntry.id === rejected.id ? 'bg-surface-2/80' : 'hover:bg-surface-2/40',
            )}
          >
            <span className="text-xs text-fg-muted">{t(rejected.label)}</span>
            <span className="num shrink-0 text-base font-semibold text-danger">
              <bdi dir="ltr">{rejected.value}</bdi>
            </span>
          </button>

          <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 border-t border-line/70 pt-2">
            {reasons.map((reason) => {
              const active = activeEntry.id === reason.id;
              const isZero = reason.tone === 'zero';
              return (
                <li key={reason.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(reason)}
                    aria-pressed={active}
                    className={cn(
                      'flex w-full min-h-[40px] cursor-pointer items-center justify-between gap-1.5 rounded-[4px] px-1.5 text-start transition-colors',
                      active ? 'bg-surface-2' : 'hover:bg-surface-2/50',
                    )}
                  >
                    <span
                      className={cn(
                        'num truncate text-xs',
                        isZero ? 'font-semibold text-accent-text' : 'text-fg-muted',
                      )}
                    >
                      <bdi dir="ltr">{reason.code}</bdi>
                    </span>
                    <span
                      className={cn(
                        'num shrink-0 text-xs font-semibold',
                        isZero ? 'text-accent-text' : 'text-danger',
                      )}
                    >
                      <bdi dir="ltr">{reason.value}</bdi>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
