'use client';

import { useApp, useDict } from '@/context/hooks';
import { cn } from '@/lib/cn';
import type { Mode } from '@/types/app';

const MODES: readonly Mode[] = ['recruiter', 'client'] as const;

export function ModeToggle() {
  const { prefs, actions } = useApp();
  const dict = useDict();

  return (
    <div
      role="group"
      aria-label={dict.modes.groupLabel}
      className="inline-flex items-center rounded-[6px] border border-line bg-surface p-0.5"
    >
      {MODES.map((mode) => {
        const active = prefs.mode === mode;
        const label = mode === 'recruiter' ? dict.modes.recruiter : dict.modes.client;
        return (
          <button
            key={mode}
            type="button"
            aria-pressed={active}
            onClick={() => actions.setMode(mode)}
            className={cn(
              'inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap rounded-[4px] px-1.5 text-xs font-medium transition-colors duration-150 sm:min-h-[30px] sm:px-3',
              active
                ? 'bg-cta text-cta-fg'
                : 'text-fg-muted hover:text-fg',
            )}
          >
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
