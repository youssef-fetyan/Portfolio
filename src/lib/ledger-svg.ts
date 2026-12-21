import type { KeyboardEvent } from 'react';
import type { LedgerEntry } from '@/content/hero-ledger';

export const LEDGER_SVG_W = 760;
export const LEDGER_DRAW_EASE = [0.22, 1, 0.36, 1] as const;

export function handleLedgerActivateKey(event: KeyboardEvent, action: () => void): void {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    action();
  }
}

export function ledgerX(x: number, isRtl: boolean): number {
  return isRtl ? LEDGER_SVG_W - x : x;
}

export function ledgerCurve(x1: number, y1: number, x2: number, y2: number, isRtl: boolean): string {
  const sx = ledgerX(x1, isRtl);
  const ex = ledgerX(x2, isRtl);
  const mid = (sx + ex) / 2;
  return `M ${sx} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${ex} ${y2}`;
}

export function ledgerStroke(tone: LedgerEntry['tone']): string {
  if (tone === 'accent' || tone === 'zero') return 'var(--accent)';
  if (tone === 'danger') return 'var(--danger)';
  return 'var(--line-strong)';
}
