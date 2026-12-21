import type { Audience, Metric, Project } from '@/types/content';
import { maritimeLambda } from './maritime-lambda';
import { clinicQueue } from './clinic-queue';
import { customerRetention } from './customer-retention';
import { bankLoanRisk } from './bank-loan-risk';
import { olistPipeline } from './olist-pipeline';
import { oracleConcurrencyLab } from './oracle-concurrency-lab';

export const PROJECTS = [
  maritimeLambda,
  clinicQueue,
  customerRetention,
  bankLoanRisk,
  olistPipeline,
  oracleConcurrencyLab,
] as const satisfies readonly Project[];

export type ProjectSlug = (typeof PROJECTS)[number]['slug'];

export function getOrderedProjects(mode: Audience): readonly Project[] {
  return PROJECTS.filter((project) => project.tier === 'featured').sort(
    (a, b) => a.rank[mode] - b.rank[mode],
  );
}

export function getSpotlightProjects(): readonly Project[] {
  return PROJECTS.filter((project) => project.tier === 'spotlight');
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getRenderableMetrics(project: Project): readonly Metric[] {
  return project.metrics.filter((metric) => metric.status !== 'pending');
}

export function getMetricById(project: Project, metricId: string): Metric | undefined {
  return project.metrics.find((metric) => metric.id === metricId && metric.status !== 'pending');
}

export function getMetricAcrossProjects(
  metricId: string,
): { readonly project: Project; readonly metric: Metric } | undefined {
  for (const project of PROJECTS) {
    const metric = getMetricById(project, metricId);
    if (metric) {
      return { project, metric };
    }
  }
  return undefined;
}
