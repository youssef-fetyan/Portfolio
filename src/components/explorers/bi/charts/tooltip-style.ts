import type { CSSProperties } from 'react';

export const CHART_TOOLTIP_STYLE: CSSProperties = {
  backgroundColor: 'var(--surface)',
  borderColor: 'var(--line-strong)',
  borderRadius: '6px',
  fontSize: '12px',
  color: 'var(--fg)',
};

export function toNumericTooltipValue(value: unknown): number | null {
  const num = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(num) ? num : null;
}
