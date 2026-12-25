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

  it('generates all 7 canonical English-only sitemap URLs (home + 6 chapters)', () => {
    const entries = buildSitemapEntries(PROJECTS, 'https://example.com');
    expect(entries).toHaveLength(7);
    expect(entries.some((e) => e.url === 'https://example.com/')).toBe(true);
    expect(entries.some((e) => e.url === 'https://example.com/work/maritime-lambda')).toBe(true);
    expect(entries.some((e) => e.url === 'https://example.com/work/oracle-concurrency-lab')).toBe(
      true,
    );
  });

  it('builds home metadata with canonical root URL, OpenGraph, and Twitter card', () => {
    const meta = buildHomeMetadata('en', 'recruiter', 'https://example.com');
    expect(meta.metadataBase?.toString()).toBe('https://example.com/');
    expect(meta.alternates?.canonical).toBe('/');
    expect(meta.openGraph?.locale).toBe('en_US');
    expect(meta.twitter).toBeDefined();
  });

  it('attaches cover image metadata only for chapters with curated gallery plates', () => {
    const retention = getProjectBySlug('customer-retention');
    const bankLoan = getProjectBySlug('bank-loan-risk');
    expect(retention).toBeDefined();
    expect(bankLoan).toBeDefined();
    if (!retention || !bankLoan) return;

    const retentionMeta = buildChapterMetadata(retention, 'en', 'recruiter', 'https://example.com');
    expect(retentionMeta.alternates?.canonical).toBe('/work/customer-retention');
    expect(retentionMeta.openGraph?.images).toBeDefined();

    const bankMeta = buildChapterMetadata(bankLoan, 'en', 'recruiter', 'https://example.com');
    expect(bankMeta.alternates?.canonical).toBe('/work/bank-loan-risk');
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

    const oracleLd = buildChapterJsonLd(oracle, 'en', 'recruiter', 'https://example.com');
    expect(oracleLd['@type']).toBe('TechArticle');
    expect(oracleLd.codeRepository).toBeUndefined();
    expect(oracleLd.inLanguage).toBe('en');
  });
});
