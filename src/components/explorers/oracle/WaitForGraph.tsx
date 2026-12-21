'use client';

import { useDict } from '@/context/hooks';
import { cn } from '@/lib/cn';
import { Ltr } from '@/components/primitives/Ltr';
import type { DeadlockStep, OracleSession } from '@/types/oracle';

export interface WaitForGraphProps {
  readonly sessions: readonly OracleSession[];
  readonly step: DeadlockStep;
}

export function WaitForGraph({ sessions, step }: WaitForGraphProps) {
  const dict = useDict();
  const isDeadlock = step.event === 'deadlock-detected';

  return (
    <div className="space-y-2 rounded-[8px] border border-line bg-surface-2/40 p-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
        <span className="font-semibold text-fg">{dict.oracle.waitForGraphHeading}</span>
        <span className={cn('font-medium', isDeadlock ? 'text-danger' : 'text-fg-subtle')}>
          {isDeadlock ? dict.oracle.cycleDetected : dict.oracle.noCycle}
        </span>
      </div>

      <Ltr className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5 rounded-[6px] border border-line bg-surface p-2.5 text-xs">
          <p className="text-fg-subtle">{dict.oracle.rowLocksHeading}</p>
          {(['Shipments#1000', 'Items#100'] as const).map((res) => {
            const holder = step.locks[res];
            const holderSession = holder ? sessions.find((s) => s.id === holder) : undefined;
            return (
              <div key={res} className="flex items-center justify-between gap-2">
                <span className="num font-medium text-fg">{res}</span>
                <span
                  className={cn(
                    'num rounded-[4px] border px-1.5 py-0.5 text-xs',
                    holder
                      ? 'border-accent/60 bg-accent-soft font-semibold text-accent-text'
                      : 'border-line bg-surface-2 text-fg-subtle',
                  )}
                >
                  {holder ? `${holder} (${holderSession?.user ?? holder})` : dict.oracle.unlockedLabel}
                </span>
              </div>
            );
          })}
        </div>

        <div className="space-y-1.5 rounded-[6px] border border-line bg-surface p-2.5 text-xs">
          <p className="text-fg-subtle">{dict.oracle.waitEdgesHeading}</p>
          {step.waits.length === 0 ? (
            <p className="text-fg-subtle">{dict.oracle.noneLabel}</p>
          ) : (
            <ul className="space-y-1">
              {step.waits.map((w, idx) => (
                <li
                  key={`${w.from}-${w.to}-${idx}`}
                  className={cn(
                    'num font-medium',
                    isDeadlock ? 'text-danger' : 'text-accent-text',
                  )}
                >
                  {w.from} → {dict.oracle.waitsOnLabel} {w.to} ({w.on})
                </li>
              ))}
            </ul>
          )}
        </div>
      </Ltr>
    </div>
  );
}
