import fs from 'node:fs';
import path from 'node:path';
import { PROJECTS } from '@/data/projects';
import { PROFILE } from '@/content/profile';
import { LIFECYCLE_STAGES } from '@/content/lifecycle';
import { RESUME_SOURCE } from '@/content/resume-source';
import { CURATED_ASSETS } from '@/content/assets.generated';
import { verifyAllClaims } from '@/lib/claims-verifier';
import type { ExtractedBundle, ReconciliationCheck } from '@/types/bi';
import type { Project } from '@/types/content';

const WORKSPACE_ROOT = process.cwd();
const AUDIT_PATH = path.resolve(WORKSPACE_ROOT, 'PROJECTS_AUDIT.md');

function isReconciliationCheck(value: unknown): value is ReconciliationCheck {
  if (typeof value !== 'object' || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r.metricId === 'string' &&
    typeof r.expected === 'number' &&
    typeof r.actual === 'number' &&
    typeof r.tolerance === 'number' &&
    typeof r.pass === 'boolean'
  );
}

function isExtractedBundle(value: unknown): value is ExtractedBundle {
  if (typeof value !== 'object' || value === null) return false;
  const b = value as Record<string, unknown>;
  return (
    typeof b.generatedAt === 'string' &&
    typeof b.script === 'string' &&
    Array.isArray(b.inputs) &&
    Array.isArray(b.reconciliation) &&
    b.reconciliation.every(isReconciliationCheck) &&
    Array.isArray(b.datasets)
  );
}

function readExtractedBundle(relativePath: string): ExtractedBundle | null {
  const fullPath = path.resolve(WORKSPACE_ROOT, relativePath);
  if (!fs.existsSync(fullPath)) return null;
  const parsed: unknown = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  return isExtractedBundle(parsed) ? parsed : null;
}

const auditMarkdown = fs.readFileSync(AUDIT_PATH, 'utf8');
const curatedAssetIds = new Set<string>(Object.keys(CURATED_ASSETS));

const violations = verifyAllClaims({
  auditMarkdown,
  resumeSource: RESUME_SOURCE,
  projects: PROJECTS,
  profile: PROFILE,
  lifecycleStages: LIFECYCLE_STAGES,
  curatedAssetIds,
  readExtractedBundle,
});

if (violations.length > 0) {
  console.error(`\n[verify:claims] Found ${violations.length} claim violation(s):\n`);
  for (const v of violations) {
    console.error(`  [${v.scope}] ${v.message}`);
  }
  console.error('');
  process.exit(1);
}

const allProjects: readonly Project[] = PROJECTS;
const totalMetrics = allProjects.reduce((sum, p) => sum + p.metrics.length, 0);
const pendingMetrics = allProjects.reduce(
  (sum, p) => sum + p.metrics.filter((m) => m.status === 'pending').length,
  0,
);
console.log(
  `[verify:claims] Passed (${PROJECTS.length} projects, ${totalMetrics} metrics [${totalMetrics - pendingMetrics} live, ${pendingMetrics} pending], ${curatedAssetIds.size} curated assets, 0 violations).`,
);
