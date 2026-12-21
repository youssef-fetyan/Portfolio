import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { PROJECTS, getProjectBySlug } from '@/data/projects';

function collectComponentFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectComponentFiles(full));
    } else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) {
      results.push(full);
    }
  }
  return results;
}

describe('M4 explorers, Part 1 data contracts, and zero-hardcoded-slug discipline', () => {
  it('defines Maritime Lambda pipeline with 8 nodes, 9 edges, and 2 lanes', () => {
    const maritime = getProjectBySlug('maritime-lambda');
    expect(maritime?.explorer.kind).toBe('pipeline');
    if (maritime?.explorer.kind === 'pipeline') {
      expect(maritime.explorer.graph.nodes).toHaveLength(8);
      expect(maritime.explorer.graph.edges).toHaveLength(9);
      expect(maritime.explorer.graph.lanes).toHaveLength(2);
    }
  });

  it('defines Clinic Queue pipeline with 9 nodes and 9 edges including DLQ reject path', () => {
    const clinic = getProjectBySlug('clinic-queue');
    expect(clinic?.explorer.kind).toBe('pipeline');
    if (clinic?.explorer.kind === 'pipeline') {
      expect(clinic.explorer.graph.nodes).toHaveLength(9);
      expect(clinic.explorer.graph.edges).toHaveLength(9);
      expect(clinic.explorer.graph.edges.some((e) => e.data.kind === 'reject')).toBe(true);
    }
  });

  it('defines Bank Loan Risk tech-tabs explorer with 3 structured tabs', () => {
    const bank = getProjectBySlug('bank-loan-risk');
    expect(bank?.explorer.kind).toBe('tech-tabs');
    if (bank?.explorer.kind === 'tech-tabs') {
      expect(bank.explorer.tabs).toHaveLength(3);
    }
  });

  it('surfaces 90-day repeat rate alongside total store sales on Client Mode #1 and wires bi-sandbox', () => {
    const cr = getProjectBySlug('customer-retention');
    expect(cr?.framing.client.cardMetricIds).toEqual(['cr.totalSales', 'cr.repeat90Day']);
    expect(cr?.sidenote?.client.en).toContain('58.62%');
    expect(cr?.sidenote?.client.ar).toContain('58.62%');
    expect(cr?.explorer.kind).toBe('bi-sandbox');
    if (cr?.explorer.kind === 'bi-sandbox') {
      expect(cr.explorer.config.currency).toBe('gbp');
      expect(cr.explorer.config.charts.some((c) => c.kind === 'cohort-heatmap')).toBe(true);
      expect(cr.explorer.config.charts.some((c) => c.kind === 'reconciliation')).toBe(true);
    }
  });

  it('wires Olist Pipeline bi-sandbox in verified BRL Aggregate Mode with Airflow DAG strip & 12 endpoints', () => {
    const olist = getProjectBySlug('olist-pipeline');
    expect(olist?.explorer.kind).toBe('bi-sandbox');
    if (olist?.explorer.kind === 'bi-sandbox') {
      expect(olist.explorer.config.currency).toBe('brl');
      expect(olist.explorer.config.dagStrip?.dags).toHaveLength(2);
      const totalEndpoints =
        olist.explorer.config.endpointGroups?.reduce((sum, g) => sum + g.endpoints.length, 0) ?? 0;
      expect(totalEndpoints).toBe(12);
    }
  });

  it('wires Oracle Concurrency Lab with deadlock, blocking, 6 seed items, and RBAC grants', () => {
    const oracle = getProjectBySlug('oracle-concurrency-lab');
    expect(oracle?.explorer.kind).toBe('concurrency-lab');
    if (oracle?.explorer.kind === 'concurrency-lab') {
      expect(oracle.explorer.lab.deadlock.steps).toHaveLength(8);
      expect(oracle.explorer.lab.blocking.steps).toHaveLength(5);
      expect(oracle.explorer.lab.seedItems).toHaveLength(6);
      expect(oracle.explorer.lab.seedSupplierIds).toHaveLength(5);
      expect(oracle.explorer.lab.grants.length).toBeGreaterThanOrEqual(10);
    }
  });

  it('contains zero hardcoded project slugs inside src/components/', () => {
    const componentsDir = path.resolve(process.cwd(), 'src', 'components');
    const files = collectComponentFiles(componentsDir);
    const slugs = PROJECTS.map((p) => p.slug);

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      for (const slug of slugs) {
        expect(
          content.includes(slug),
          `Component ${path.relative(process.cwd(), file)} must not hardcode project slug "${slug}"`,
        ).toBe(false);
      }
    }
  });
});
