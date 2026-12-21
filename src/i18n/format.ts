export type CurrencyCode = 'gbp' | 'usd' | 'brl';

const CURRENCY_SYMBOLS: Readonly<Record<CurrencyCode, string>> = {
  gbp: '£',
  usd: '$',
  brl: 'R$',
};

export function formatNumber(value: number, fractionDigits = 0): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

export function formatPercent(value: number, fractionDigits = 2): string {
  return `${formatNumber(value, fractionDigits)}%`;
}

export function formatCurrency(
  value: number,
  currency: CurrencyCode,
  fractionDigits = 2,
): string {
  const symbol = CURRENCY_SYMBOLS[currency];
  return `${symbol}${formatNumber(value, fractionDigits)}`;
}
