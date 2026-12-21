import { describe, expect, it } from 'vitest';
import { modeFromPathname, pathFor, workSlugFromPathname } from '../config';
import { formatCurrency, formatNumber, formatPercent } from '../format';

describe('i18n Latin-digit formatters', () => {
  it('formats counts with en-US grouping', () => {
    expect(formatNumber(170078)).toBe('170,078');
    expect(formatNumber(4599)).toBe('4,599');
  });

  it('formats percentages matching audit precision', () => {
    expect(formatPercent(71.1)).toBe('71.10%');
    expect(formatPercent(58.62)).toBe('58.62%');
    expect(formatPercent(86.2, 1)).toBe('86.2%');
  });

  it('formats GBP, USD, and BRL currencies with Latin symbols', () => {
    expect(formatCurrency(3302897.96, 'gbp')).toBe('£3,302,897.96');
    expect(formatCurrency(435.8, 'usd', 1)).toBe('$435.8');
    expect(formatCurrency(15800000, 'brl', 0)).toBe('R$15,800,000');
  });
});

describe('case-study-aware route helpers', () => {
  it('builds home and case-study paths across locales and modes', () => {
    expect(pathFor('en', 'recruiter')).toBe('/en');
    expect(pathFor('ar', 'client')).toBe('/ar/client');
    expect(pathFor('en', 'recruiter', 'maritime-lambda')).toBe('/en/work/maritime-lambda');
    expect(pathFor('ar', 'client', 'customer-retention')).toBe('/ar/client/work/customer-retention');
  });

  it('extracts mode and work slug accurately across nested routes', () => {
    expect(modeFromPathname('/en')).toBe('recruiter');
    expect(modeFromPathname('/ar/work/clinic-queue')).toBe('recruiter');
    expect(modeFromPathname('/en/client')).toBe('client');
    expect(modeFromPathname('/ar/client/work/customer-retention')).toBe('client');

    expect(workSlugFromPathname('/en')).toBeUndefined();
    expect(workSlugFromPathname('/ar/client')).toBeUndefined();
    expect(workSlugFromPathname('/en/work/maritime-lambda')).toBe('maritime-lambda');
    expect(workSlugFromPathname('/ar/client/work/olist-pipeline')).toBe('olist-pipeline');
  });
});
