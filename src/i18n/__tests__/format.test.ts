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
  it('builds canonical root and /work/[slug] paths', () => {
    expect(pathFor('en', 'recruiter')).toBe('/');
    expect(pathFor('en', 'recruiter', 'maritime-lambda')).toBe('/work/maritime-lambda');
    expect(pathFor('en', 'recruiter', 'customer-retention')).toBe('/work/customer-retention');
  });

  it('extracts work slug accurately across canonical and legacy paths', () => {
    expect(modeFromPathname('/')).toBe('recruiter');
    expect(modeFromPathname('/work/clinic-queue')).toBe('recruiter');

    expect(workSlugFromPathname('/')).toBeUndefined();
    expect(workSlugFromPathname('/en')).toBeUndefined();
    expect(workSlugFromPathname('/work/maritime-lambda')).toBe('maritime-lambda');
    expect(workSlugFromPathname('/en/work/maritime-lambda')).toBe('maritime-lambda');
    expect(workSlugFromPathname('/ar/client/work/olist-pipeline')).toBe('olist-pipeline');
  });
});
