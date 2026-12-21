import { describe, expect, it } from 'vitest';
import {
  PROJECTS,
  getOrderedProjects,
  getProjectBySlug,
  getRenderableMetrics,
  getSpotlightProjects,
} from '@/data/projects';

describe('Modular project registry (src/data/projects)', () => {
  it('orders featured projects accurately for Recruiter mode', () => {
    expect(getOrderedProjects('recruiter').map((p) => p.slug)).toEqual([
      'maritime-lambda',
      'clinic-queue',
      'customer-retention',
      'olist-pipeline',
      'bank-loan-risk',
    ]);
  });

  it('orders featured projects accurately for Client mode', () => {
    expect(getOrderedProjects('client').map((p) => p.slug)).toEqual([
      'customer-retention',
      'bank-loan-risk',
      'olist-pipeline',
      'clinic-queue',
      'maritime-lambda',
    ]);
  });

  it('isolates Tier 2 spotlight projects outside the featured grid', () => {
    expect(getSpotlightProjects().map((p) => p.slug)).toEqual(['oracle-concurrency-lab']);
    expect(getOrderedProjects('recruiter').some((p) => p.tier === 'spotlight')).toBe(false);
    expect(getOrderedProjects('client').some((p) => p.tier === 'spotlight')).toBe(false);
  });

  it('excludes pending conflict-register metrics from getRenderableMetrics()', () => {
    const olist = getProjectBySlug('olist-pipeline');
    expect(olist).toBeDefined();
    if (!olist) return;

    const allIds = olist.metrics.map((m) => m.id);
    const liveIds = getRenderableMetrics(olist).map((m) => m.id);
    expect(allIds).toContain('olist.totalRevenueBrl');
    expect(liveIds).not.toContain('olist.totalRevenueBrl');
  });

  it('has 6 total registered projects', () => {
    expect(PROJECTS).toHaveLength(6);
  });
});
