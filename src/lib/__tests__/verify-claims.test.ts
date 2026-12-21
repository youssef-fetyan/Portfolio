import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { PROJECTS } from '@/data/projects';
import { PROFILE } from '@/content/profile';
import { LIFECYCLE_STAGES } from '@/content/lifecycle';
import { RESUME_SOURCE } from '@/content/resume-source';
import { CURATED_ASSETS } from '@/content/assets.generated';
import { CLIENT_LEDGER, RECRUITER_LEDGER, type LedgerEntry } from '@/content/hero-ledger';
import {
  evaluateDerivedFormula,
  normalizeWhitespace,
  parseAuditSections,
  verifyAllClaims,
} from '@/lib/claims-verifier';
import type { Project } from '@/types/content';
import type { ExtractedBundle } from '@/types/bi';

const AUDIT_MD = fs.readFileSync(path.resolve(process.cwd(), 'PROJECTS_AUDIT.md'), 'utf8');
const ASSET_IDS = new Set<string>(Object.keys(CURATED_ASSETS));

function readRealExtractedBundle(relativePath: string): ExtractedBundle | null {
  const fullPath = path.resolve(process.cwd(), relativePath);
  if (!fs.existsSync(fullPath)) return null;
  return JSON.parse(fs.readFileSync(fullPath, 'utf8')) as ExtractedBundle;
}

const baseInputs = () => ({
  auditMarkdown: AUDIT_MD,
  resumeSource: RESUME_SOURCE,
  projects: PROJECTS,
  profile: PROFILE,
  lifecycleStages: LIFECYCLE_STAGES,
  curatedAssetIds: ASSET_IDS,
  readExtractedBundle: readRealExtractedBundle,
});

describe('verifyAllClaims', () => {
  it('passes cleanly on the real portfolio content and audit ground truth', () => {
    const violations = verifyAllClaims(baseInputs());
    expect(violations).toEqual([]);
  });

  it('catches a single altered digit (71.10% -> 71.11%)', () => {
    const tamperedProjects: Project[] = PROJECTS.map((p) => {
      if (p.slug !== 'customer-retention') return p;
      return {
        ...p,
        metrics: p.metrics.map((m) =>
          m.id === 'cr.lifetimeRepeatRate' ? { ...m, display: '71.11%' } : m,
        ),
      };
    });

    const violations = verifyAllClaims({
      ...baseInputs(),
      projects: tamperedProjects,
    });
    expect(violations.length).toBeGreaterThan(0);
    expect(violations[0]?.message).toContain('71.11%');
  });

  it('enforces digit boundaries so substring tampering (18 -> 8) fails', () => {
    const tamperedProjects: Project[] = PROJECTS.map((p) => {
      if (p.slug !== 'maritime-lambda') return p;
      return {
        ...p,
        metrics: p.metrics.map((m) =>
          m.id === 'maritime.dockerServices' ? { ...m, display: '8' } : m,
        ),
      };
    });

    const violations = verifyAllClaims({
      ...baseInputs(),
      projects: tamperedProjects,
    });
    expect(violations.some((v) => v.message.includes('bounded verbatim token'))).toBe(true);
  });

  it('rejects `attested` evidence on any of the 5 audited slugs', () => {
    const tamperedProjects: Project[] = PROJECTS.map((p) => {
      if (p.slug !== 'maritime-lambda') return p;
      return {
        ...p,
        metrics: [
          ...p.metrics,
          {
            id: 'maritime.fakeAttested',
            label: { en: 'Fake', ar: 'وهمي' },
            display: '99%',
            format: 'percent' as const,
            evidence: { kind: 'attested' as const, source: 'Self note' },
          },
        ],
      };
    });

    const violations = verifyAllClaims({
      ...baseInputs(),
      projects: tamperedProjects,
    });
    expect(violations.some((v) => v.message.includes('forbidden on audited project'))).toBe(true);
  });

  it('allows `attested` evidence with non-empty source on future post-launch projects', () => {
    const futureProject: Project = {
      slug: 'future-lakehouse',
      tier: 'featured',
      title: { en: 'Future Lakehouse', ar: 'بحيرة بيانات مستقبلية' },
      archetype: { en: 'Lakehouse · dbt', ar: 'Lakehouse · dbt' },
      rank: { recruiter: 10, client: 10 },
      lifecycle: ['ingest', 'model', 'serve'],
      framing: {
        recruiter: {
          question: { en: 'How do you process 500,000 rows reliably?', ar: 'كيف تعالج 500,000 صف بموثوقية؟' },
          headline: { en: 'Headline', ar: 'عنوان' },
          summary: { en: 'Summary', ar: 'ملخص' },
          highlights: [{ en: 'Highlight', ar: 'نقطة' }],
          cardMetricIds: ['future.rows', 'future.sla'],
        },
        client: {
          question: { en: 'How do teams keep 500,000 rows fresh?', ar: 'كيف تحافظ الفرق على تحديث 500,000 صف؟' },
          headline: { en: 'Headline', ar: 'عنوان' },
          summary: { en: 'Summary', ar: 'ملخص' },
          highlights: [{ en: 'Highlight', ar: 'نقطة' }],
          cardMetricIds: ['future.rows', 'future.sla'],
        },
      },
      metrics: [
        {
          id: 'future.rows',
          label: { en: 'Rows', ar: 'صفوف' },
          display: '500,000',
          value: 500000,
          format: 'count',
          evidence: { kind: 'attested', source: 'GitHub README benchmark' },
        },
        {
          id: 'future.sla',
          label: { en: 'SLA', ar: 'الاستجابة' },
          display: '2m',
          format: 'duration',
          evidence: { kind: 'attested', source: 'Airflow SLA log' },
        },
      ],
      stack: [{ label: { en: 'Stack', ar: 'تقنيات' }, items: ['dbt'] }],
      engineeringHighlights: [],
      explorer: { kind: 'none' },
      cardVisual: 'kpi',
      gallery: [],
    };

    const violations = verifyAllClaims({
      ...baseInputs(),
      projects: [...PROJECTS, futureProject],
    });
    expect(violations).toEqual([]);
  });

  it('evaluates derived formulas and fails on tampered display or undeclared inputs', () => {
    const map = new Map<string, number>([
      ['a', 165479],
      ['b', 4599],
    ]);
    expect(evaluateDerivedFormula('a + b', map)).toBe(170078);
    expect(evaluateDerivedFormula('(a / (a + b)) * 100', map)).toBeCloseTo(97.296, 2);

    const tamperedDisplay: Project[] = PROJECTS.map((p) => {
      if (p.slug !== 'customer-retention') return p;
      return {
        ...p,
        metrics: p.metrics.map((m) =>
          m.id === 'cr.reconciledTotal' ? { ...m, display: '999,999' } : m,
        ),
      };
    });
    expect(
      verifyAllClaims({ ...baseInputs(), projects: tamperedDisplay }).some((v) =>
        v.message.includes('Derived display'),
      ),
    ).toBe(true);

    const undeclaredInput: Project[] = PROJECTS.map((p) => {
      if (p.slug !== 'customer-retention') return p;
      return {
        ...p,
        metrics: p.metrics.map((m) =>
          m.id === 'cr.reconciledTotal'
            ? {
                ...m,
                evidence: {
                  kind: 'derived' as const,
                  formula: 'cr.factRows + cr.rejectedRows',
                  inputs: ['cr.factRows'],
                },
              }
            : m,
        ),
      };
    });
    expect(
      verifyAllClaims({ ...baseInputs(), projects: undeclaredInput }).some((v) =>
        v.message.includes('undeclared metric input'),
      ),
    ).toBe(true);
  });

  it('fails live extracted metrics when reconciliation fails or omits required reconciledWith IDs', () => {
    const failingBundle: ExtractedBundle = {
      generatedAt: '2026-12-20T00:00:00Z',
      script: 'scripts/extract/olist.py',
      inputs: [],
      reconciliation: [
        { metricId: 'olist.orders', expected: 99441, actual: 99000, tolerance: 0, pass: false },
      ],
      datasets: [],
    };

    const liveOlist: Project[] = PROJECTS.map((p) => {
      if (p.slug !== 'olist-pipeline') return p;
      return {
        ...p,
        metrics: p.metrics.map((m) =>
          m.id === 'olist.totalRevenueBrl' ? { ...m, status: 'live' as const } : m,
        ),
      };
    });

    const violations = verifyAllClaims({
      ...baseInputs(),
      projects: liveOlist,
      readExtractedBundle: () => failingBundle,
    });
    expect(violations.some((v) => v.message.includes('Reconciliation failed'))).toBe(true);
    expect(violations.some((v) => v.message.includes('missing required reconciliation check'))).toBe(
      true,
    );
  });

  it('catches unverified or tampered numeric tokens inside CardSchematic', () => {
    const tamperedSchematic: Project[] = PROJECTS.map((p) => {
      if (p.slug !== 'maritime-lambda' || !p.schematic) return p;
      return {
        ...p,
        schematic: {
          ...p.schematic,
          headerLeft: 'lambda_topology · 99 services',
        },
      };
    });

    const violations = verifyAllClaims({
      ...baseInputs(),
      projects: tamperedSchematic,
    });
    expect(violations.some((v) => v.scope.includes('.schematic') && v.message.includes('99'))).toBe(
      true,
    );
  });

  it('catches unverified or tampered numeric tokens inside Framing.question (EN & AR)', () => {
    const tamperedQuestion: Project[] = PROJECTS.map((p) => {
      if (p.slug !== 'bank-loan-risk') return p;
      return {
        ...p,
        framing: {
          ...p.framing,
          client: {
            ...p.framing.client,
            question: {
              en: 'How do leaders isolate $99.9M in non-performing exposure?',
              ar: 'كيف تعزل القيادات $88.8M من القروض المتعثرة؟',
            },
          },
        },
      };
    });

    const violations = verifyAllClaims({
      ...baseInputs(),
      projects: tamperedQuestion,
    });
    expect(violations.some((v) => v.scope.includes('.question.en') && v.message.includes('$99.9M'))).toBe(
      true,
    );
    expect(violations.some((v) => v.scope.includes('.question.ar') && v.message.includes('$88.8M'))).toBe(
      true,
    );
  });

  it('verifies every HeroLedger entry verbatim against PROJECTS_AUDIT.md', () => {
    const sections = parseAuditSections(AUDIT_MD);
    const allEntries: readonly LedgerEntry[] = [
      RECRUITER_LEDGER.master,
      RECRUITER_LEDGER.kept,
      RECRUITER_LEDGER.rejected,
      ...RECRUITER_LEDGER.reasons,
      CLIENT_LEDGER.master,
      CLIENT_LEDGER.identified,
      CLIENT_LEDGER.unknown,
      CLIENT_LEDGER.precision,
    ];

    for (const entry of allEntries) {
      expect(entry.evidence.kind).toBe('audit');
      if (entry.evidence.kind === 'audit') {
        const body = sections.get(entry.evidence.section);
        expect(body, `Missing audit section ${entry.evidence.section}`).toBeDefined();
        const quote = normalizeWhitespace(entry.evidence.quote);
        expect(body).toContain(quote);
        expect(quote).toContain(entry.value);
      }
    }
  });
});
