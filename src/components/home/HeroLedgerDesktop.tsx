'use client';

import type { LedgerEntry } from '@/content/hero-ledger';
import { useApp } from '@/context/hooks';
import { HeroLedgerClientSvg } from './HeroLedgerClientSvg';
import { HeroLedgerRecruiterSvg } from './HeroLedgerRecruiterSvg';

export interface HeroLedgerDesktopProps {
  readonly activeEntry: LedgerEntry;
  readonly onSelect: (entry: LedgerEntry) => void;
}

export function HeroLedgerDesktop({ activeEntry, onSelect }: HeroLedgerDesktopProps) {
  const { prefs } = useApp();

  return (
    <div className="hidden sm:block">
      {prefs.mode === 'client' ? (
        <HeroLedgerClientSvg activeEntry={activeEntry} onSelect={onSelect} />
      ) : (
        <HeroLedgerRecruiterSvg activeEntry={activeEntry} onSelect={onSelect} />
      )}
    </div>
  );
}
