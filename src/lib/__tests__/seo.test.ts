import { describe, expect, it } from 'vitest';
import { PROJECTS, getProjectBySlug } from '@/data/projects';
import {
  buildChapterJsonLd,
  buildChapterMetadata,
  buildHomeMetadata,
  buildPersonJsonLd,
  buildSitemapEntries,
  getSiteOrigin,
} from '@/lib/seo';

describe('seo metadata, sitemap, and JSON-LD helpers', () => {
  it('resolves site origin with explicit env precedence and trims trailing slashes', () => {
    expect(getSiteOrigin({ NEXT_PUBLIC_SITE_URL: 'https://yousseffetyan.dev/' })).toBe(
      'https://yousseffetyan.dev',
    );
    expect(getSiteOrigin({ VERCEL_PROJECT_PRODUCTION_URL: 'portfolio.vercel.app/' })).toBe(
      'https://portfolio.vercel.app',
    );
    expect(getSiteOrigin({ VERCEL_URL: 'portfolio-git-feat.vercel.app/' })).toBe(
      'https://portfolio-git-feat.vercel.app',
    );
    expect(getSiteOrigin({})).toBe('https://youssef-fetyan.vercel.app');
  });

  it('generates all 28 static sitemap URLs with bilingual hreflang alternates', () => {
    const entries = buildSitemapEntries(PROJECTS, 'https://example.com');
    // 2 locales * 2 home modes (4) + 6 projects * 2 modes * 2 locales (24) = 28
    expect(entries).toHaveLength(28);
    expect(entries.some((e) => e.url === 'https://example.com/en')).toBe(true);
    expect(entries.some((e) => e.url === 'https://example.com/ar/client')).toBe(true);
    expect(entries.some((e) => e.url === 'https://example.com/en/work/maritime-lambda')).toBe(true);
    expect(entries.some((e) => e.url === 'https://example.com/ar/client/work/oracle-concurrency-lab')).toBe(
      true,
    );

    const first = entries[0];
    expect(first?.alternates?.languages).toEqual({
      en: 'https://example.com/en',
      ar: 'https://example.com/ar',
    });
  });

  it('builds home metadata with canonical, hreflang, OpenGraph, and Twitter card', () => {
    const meta = buildHomeMetadata('ar', 'client', 'https://example.com');
    expect(meta.metadataBase?.toString()).toBe('https://example.com/');
    expect(meta.alternates?.canonical).toBe('/ar/client');
    expect(meta.alternates?.languages).toEqual({
      en: '/en/client',
      ar: '/ar/client',
      'x-default': '/en/client',
    });
    expect(meta.openGraph?.locale).toBe('ar_EG');
    expect(meta.twitter).toBeDefined();
  });

  it('attaches cover image metadata only for chapters with curated gallery plates', () => {
    const retention = getProjectBySlug('customer-retention');
    const bankLoan = getProjectBySlug('bank-loan-risk');
    expect(retention).toBeDefined();
    expect(bankLoan).toBeDefined();
    if (!retention || !bankLoan) return;

    const retentionMeta = buildChapterMetadata(retention, 'en', 'client', 'https://example.com');
    expect(retentionMeta.alternates?.canonical).toBe('/en/client/work/customer-retention');
    expect(retentionMeta.openGraph?.images).toBeDefined();

    const bankMeta = buildChapterMetadata(bankLoan, 'en', 'recruiter', 'https://example.com');
    expect(bankMeta.alternates?.canonical).toBe('/en/work/bank-loan-risk');
    expect(bankMeta.openGraph?.images).toBeUndefined();
  });

  it('emits grounded Person, SoftwareSourceCode, and TechArticle JSON-LD schemas', () => {
    const person = buildPersonJsonLd('en', 'recruiter', 'https://example.com');
    expect(person['@type']).toBe('Person');
    expect(person.email).toBe('mailto:yousseffetyan47@gmail.com');
    expect(Array.isArray(person.sameAs)).toBe(true);
    expect((person.sameAs as string[]).length).toBe(2);

    const maritime = getProjectBySlug('maritime-lambda');
    const oracle = getProjectBySlug('oracle-concurrency-lab');
    expect(maritime).toBeDefined();
    expect(oracle).toBeDefined();
    if (!maritime || !oracle) return;

    const maritimeLd = buildChapterJsonLd(maritime, 'en', 'recruiter', 'https://example.com');
    expect(maritimeLd['@type']).toBe('SoftwareSourceCode');
    expect(maritimeLd.codeRepository).toBe(
      'https://github.com/youssef-fetyan/maritime-vessel-traffic-platform',
    );

    const oracleLd = buildChapterJsonLd(oracle, 'ar', 'recruiter', 'https://example.com');
    expect(oracleLd['@type']).toBe('TechArticle');
    expect(oracleLd.codeRepository).toBeUndefined();
    expect(oracleLd.inLanguage).toBe('ar');
  });
});
