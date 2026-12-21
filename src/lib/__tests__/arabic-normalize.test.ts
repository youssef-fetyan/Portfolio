import { describe, expect, it } from 'vitest';
import { matchesSearchQuery, normalizeForSearch } from '@/lib/arabic-normalize';

describe('arabic-normalize', () => {
  it('normalizes Arabic diacritics, tatweel, and orthographic variants', () => {
    expect(normalizeForSearch('أَحْمَدُ — إِيرفلو')).toBe('احمد — ايرفلو');
    expect(normalizeForSearch('معماريّة ـــ اللوحة')).toBe('معماريه اللوحه');
    expect(normalizeForSearch('باور بي آي')).toBe('باور بي اي');
    expect(normalizeForSearch('مُستودع البيانات الكبرى')).toBe('مستودع البيانات الكبري');
  });

  it('strips backticks, lowercases Latin text, and collapses whitespace', () => {
    expect(normalizeForSearch('  `Kafka`   KRaft  `3.9.2` ')).toBe('kafka kraft 3.9.2');
  });

  it('supports token-based AND matching and Arabic-to-Latin tech aliases', () => {
    const haystack = 'Smart Maritime Lambda · `Kafka` `Spark` · Power BI · منصة بحرية · ~46.5M';
    expect(matchesSearchQuery(haystack, 'kafka spark')).toBe(true);
    expect(matchesSearchQuery(haystack, 'spark kafka')).toBe(true);
    expect(matchesSearchQuery(haystack, 'كافكا سبارك')).toBe(true);
    expect(matchesSearchQuery(haystack, 'باور بي آي')).toBe(true);
    expect(matchesSearchQuery(haystack, 'منصة بحريه')).toBe(true);
    expect(matchesSearchQuery(haystack, '~46.5m')).toBe(true);
    expect(matchesSearchQuery(haystack, 'kafka oracle')).toBe(false);
    expect(matchesSearchQuery(haystack, '   ')).toBe(true);
  });
});
