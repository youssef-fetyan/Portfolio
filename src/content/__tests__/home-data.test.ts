import { describe, expect, it } from 'vitest';
import { SITE_LINKS, getMailtoUrl } from '@/config/links';
import { LINEAGE_NODES } from '@/content/lineage-hero';
import { PROFILE } from '@/content/profile';
import { CLIENT_SERVICES } from '@/content/services';
import { SKILLS_BY_STAGE } from '@/content/skills';
import { PROJECTS, getMetricById, getOrderedProjects, getProjectBySlug } from '@/data/projects';
import { isAtomicCodeToken, normalizeRichTextSpacing } from '@/components/primitives/RichText';

describe('Home data & RichText spacing', () => {
  it('resolves all project cardMetricIds in both modes against live verified metrics', () => {
    for (const project of PROJECTS) {
      for (const mode of ['recruiter', 'client'] as const) {
        const ids = project.framing[mode].cardMetricIds;
        expect(ids).toHaveLength(2);
        for (const id of ids) {
          const metric = getMetricById(project, id);
          expect(metric, `Metric ${id} on ${project.slug} should exist and be live`).toBeDefined();
          expect(metric?.status).not.toBe('pending');
        }
      }
    }
  });

  it('pairs every client service dynamically with real featured proof projects', () => {
    const clientProjects = getOrderedProjects('client');
    expect(CLIENT_SERVICES.length).toBeGreaterThanOrEqual(3);
    for (const service of CLIENT_SERVICES) {
      const matched = clientProjects.filter((p) => service.matchesProject(p));
      expect(matched.length, `Service ${service.id} must link to real proof projects`).toBeGreaterThan(0);
    }
  });

  it('normalizes whitespace after standalone Arabic conjunction "و" before technical tokens', () => {
    expect(normalizeRichTextSpacing('مستودع `SQL Server` و`SSIS`')).toBe(
      'مستودع `SQL Server` و `SSIS`',
    );
    expect(normalizeRichTextSpacing('عبر Kafka وSpark وPower BI')).toBe(
      'عبر Kafka و Spark و Power BI',
    );
    expect(normalizeRichTextSpacing('مركز أورانج الرقمي وInstant EG')).toBe(
      'مركز أورانج الرقمي و Instant EG',
    );
    // Must not alter "و" inside regular Arabic words
    expect(normalizeRichTextSpacing('قنوات `Kafka` ومستودعات `SQL`')).toBe(
      'قنوات `Kafka` ومستودعات `SQL`',
    );
  });

  it('grounds every Skills Strip item in verified PROFILE or PROJECTS stack entries', () => {
    const corpus = [
      ...PROFILE.certifications.flatMap((c) => c.topics),
      ...PROJECTS.flatMap((p) => p.stack.flatMap((g) => g.items)),
    ]
      .join(' ')
      .toLowerCase();

    expect(SKILLS_BY_STAGE).toHaveLength(6);
    for (const group of SKILLS_BY_STAGE) {
      for (const skill of group.skills) {
        const keywords = skill
          .replace(/[()]/g, '')
          .split(/[/\s]+/)
          .filter((token) => token.length > 2 && token.toLowerCase() !== 'rest' && token.toLowerCase() !== 'api');
        for (const kw of keywords) {
          expect(corpus, `Skill token "${kw}" from "${skill}" must exist in PROFILE or PROJECTS`).toContain(
            kw.toLowerCase(),
          );
        }
      }
    }
  });

  it('keeps cron expressions atomic and builds valid WhatsApp and pre-filled mailto links', () => {
    expect(isAtomicCodeToken('*/5 * * * *')).toBe(true);
    expect(isAtomicCodeToken('TriggerDagRunOperator')).toBe(true);
    expect(isAtomicCodeToken('two words')).toBe(false);

    const digits = SITE_LINKS.phone.tel.replace(/\D/g, '');
    expect(SITE_LINKS.phone.whatsapp).toBe(`https://wa.me/${digits}`);
    expect(getMailtoUrl('Power BI Inquiry')).toBe(
      `mailto:${SITE_LINKS.email}?subject=Power%20BI%20Inquiry`,
    );
  });

  it('links every Hero Lineage Canvas node to a real registered project', () => {
    expect(LINEAGE_NODES).toHaveLength(9);
    for (const node of LINEAGE_NODES) {
      const target = getProjectBySlug(node.projectSlug);
      expect(target, `Lineage node ${node.id} must link to a real project`).toBeDefined();
    }
  });
});
