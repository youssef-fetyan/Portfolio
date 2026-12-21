import { describe, expect, it } from 'vitest';
import { SITE_LINKS } from '@/config/links';
import { PROJECTS } from '@/data/projects';
import { getDictionary } from '@/i18n/get-dictionary';
import {
  buildCommandItems,
  filterCommandItems,
  formatCommandResultCount,
} from '@/lib/command-items';
import type { Project } from '@/types/content';

describe('command-items (registry-driven Ctrl+K palette)', () => {
  it('builds all 6 projects in active mode order and preserves locale + mode in hrefs', () => {
    const recruiterItems = buildCommandItems({
      lang: 'en',
      mode: 'recruiter',
      theme: 'dark',
      dict: getDictionary('en'),
    });
    const projectIds = recruiterItems.filter((i) => i.group === 'projects').map((i) => i.id);
    expect(projectIds).toEqual([
      'project:maritime-lambda',
      'project:clinic-queue',
      'project:customer-retention',
      'project:olist-pipeline',
      'project:bank-loan-risk',
      'project:oracle-concurrency-lab',
    ]);

    const firstRecruiter = recruiterItems[0];
    expect(firstRecruiter?.action).toEqual({
      kind: 'navigate',
      href: '/en/work/maritime-lambda',
    });

    const clientArItems = buildCommandItems({
      lang: 'ar',
      mode: 'client',
      theme: 'light',
      dict: getDictionary('ar'),
    });
    const firstClientProject = clientArItems.find((i) => i.group === 'projects');
    expect(firstClientProject?.id).toBe('project:customer-retention');
    expect(firstClientProject?.action).toEqual({
      kind: 'navigate',
      href: '/ar/client/work/customer-retention',
    });
  });

  it('matches bilingual English and Arabic queries across title, stack, triggers, and metrics', () => {
    const items = buildCommandItems({
      lang: 'en',
      mode: 'recruiter',
      theme: 'dark',
      dict: getDictionary('en'),
    });

    const kafkaMatches = filterCommandItems(items, 'كافكا').map((i) => i.id);
    expect(kafkaMatches).toContain('project:maritime-lambda');
    expect(kafkaMatches).toContain('project:clinic-queue');

    const powerBiMatches = filterCommandItems(items, 'باور بي آي').map((i) => i.id);
    expect(powerBiMatches).toContain('project:customer-retention');
    expect(powerBiMatches).toContain('project:bank-loan-risk');

    const deadlockMatches = filterCommandItems(items, 'ORA-00060').map((i) => i.id);
    expect(deadlockMatches).toEqual(['project:oracle-concurrency-lab']);

    const metricMatches = filterCommandItems(items, '99,441').map((i) => i.id);
    expect(metricMatches).toContain('project:olist-pipeline');

    const gbpMatches = filterCommandItems(items, '£3,302,897.96').map((i) => i.id);
    expect(gbpMatches).toContain('project:customer-retention');
  });

  it('hides null CV and freelance links by default and reveals them dynamically when populated', () => {
    const defaultItems = buildCommandItems({
      lang: 'en',
      mode: 'recruiter',
      theme: 'dark',
      dict: getDictionary('en'),
    });
    expect(defaultItems.some((i) => i.id === 'action:cv')).toBe(false);
    expect(defaultItems.some((i) => i.id === 'link:upwork')).toBe(false);
    expect(defaultItems.some((i) => i.id === 'link:github')).toBe(true);
    expect(defaultItems.some((i) => i.id === 'link:linkedin')).toBe(true);

    const populatedItems = buildCommandItems({
      lang: 'en',
      mode: 'client',
      theme: 'light',
      dict: getDictionary('en'),
      links: {
        ...SITE_LINKS,
        cv: { en: '/cv/test.pdf', ar: null },
        freelance: { upwork: 'https://upwork.com/test', khamsat: null, nafezly: null },
      },
    });
    expect(populatedItems.some((i) => i.id === 'action:cv')).toBe(true);
    expect(populatedItems.some((i) => i.id === 'link:upwork')).toBe(true);
  });

  it('automatically indexes a synthetic new project with zero code changes', () => {
    const synthetic: Project = {
      slug: 'dbt-snowflake-medallion',
      tier: 'featured',
      title: { en: 'Medallion dbt & Snowflake Warehouse', ar: 'مستودع dbt و Snowflake' },
      archetype: { en: 'Modern ELT · dbt Core', ar: 'تحويل حديث · dbt Core' },
      rank: { recruiter: 6, client: 6 },
      lifecycle: ['ingest', 'model', 'serve'],
      framing: {
        recruiter: {
          question: { en: 'How to enforce dbt contracts?', ar: 'كيف تفرض عقود dbt؟' },
          headline: { en: 'Incremental dbt models', ar: 'نماذج dbt تراكمية' },
          summary: { en: 'Modular dbt models on Snowflake.', ar: 'نماذج dbt معيارية.' },
          highlights: [{ en: 'Zero test failures', ar: 'صفر أخطاء' }],
          cardMetricIds: ['synth.models', 'synth.tests'],
        },
        client: {
          question: { en: 'How to enforce dbt contracts?', ar: 'كيف تفرض عقود dbt؟' },
          headline: { en: 'Incremental dbt models', ar: 'نماذج dbt تراكمية' },
          summary: { en: 'Modular dbt models on Snowflake.', ar: 'نماذج dbt معيارية.' },
          highlights: [{ en: 'Zero test failures', ar: 'صفر أخطاء' }],
          cardMetricIds: ['synth.models', 'synth.tests'],
        },
      },
      metrics: [
        {
          id: 'synth.models',
          label: { en: 'dbt models', ar: 'نماذج dbt' },
          display: '42',
          format: 'count',
          evidence: { kind: 'attested', source: 'Synthetic unit test fixture' },
        },
        {
          id: 'synth.tests',
          label: { en: 'dbt schema tests', ar: 'اختبارات dbt' },
          display: '128',
          format: 'count',
          evidence: { kind: 'attested', source: 'Synthetic unit test fixture' },
        },
      ],
      stack: [{ label: { en: 'Transform', ar: 'التحويل' }, items: ['dbt Core', 'Snowflake'] }],
      engineeringHighlights: [],
      explorer: { kind: 'none' },
      cardVisual: 'kpi',
      gallery: [],
    };

    const items = buildCommandItems({
      lang: 'en',
      mode: 'recruiter',
      theme: 'dark',
      dict: getDictionary('en'),
      projects: [...PROJECTS, synthetic],
    });
    const matches = filterCommandItems(items, 'snowflake dbt');
    expect(matches.map((m) => m.id)).toEqual(['project:dbt-snowflake-medallion']);
    expect(matches[0]?.badge).toBe('42');
  });

  it('formats singular, dual, and plural result counts accurately in English and Arabic', () => {
    const enDict = getDictionary('en');
    const arDict = getDictionary('ar');

    expect(formatCommandResultCount(0, 'en', enDict)).toEqual({
      countText: '0',
      label: 'matching items',
    });
    expect(formatCommandResultCount(1, 'en', enDict)).toEqual({
      countText: '1',
      label: 'matching item',
    });
    expect(formatCommandResultCount(2, 'en', enDict)).toEqual({
      countText: '2',
      label: 'matching items',
    });
    expect(formatCommandResultCount(12, 'en', enDict)).toEqual({
      countText: '12',
      label: 'matching items',
    });

    expect(formatCommandResultCount(0, 'ar', arDict)).toEqual({
      countText: '0',
      label: 'نتائج مطابقة',
    });
    expect(formatCommandResultCount(1, 'ar', arDict)).toEqual({
      countText: null,
      label: 'نتيجة واحدة مطابقة',
    });
    expect(formatCommandResultCount(2, 'ar', arDict)).toEqual({
      countText: null,
      label: 'نتيجتان مطابقتان',
    });
    expect(formatCommandResultCount(3, 'ar', arDict)).toEqual({
      countText: '3',
      label: 'نتائج مطابقة',
    });
    expect(formatCommandResultCount(10, 'ar', arDict)).toEqual({
      countText: '10',
      label: 'نتائج مطابقة',
    });
    expect(formatCommandResultCount(11, 'ar', arDict)).toEqual({
      countText: '11',
      label: 'نتيجة مطابقة',
    });
    expect(formatCommandResultCount(12, 'ar', arDict)).toEqual({
      countText: '12',
      label: 'نتيجة مطابقة',
    });
  });
});
