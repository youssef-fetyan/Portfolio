import type { LocalizedString } from '@/types/app';
import type {
  AuditSection,
  Evidence,
  LifecycleStageSpec,
  Metric,
  Profile,
  Project,
} from '@/types/content';
import type { ExtractedBundle } from '@/types/bi';

export const AUDITED_SLUGS: ReadonlySet<string> = new Set([
  'maritime-lambda',
  'clinic-queue',
  'customer-retention',
  'olist-pipeline',
  'oracle-concurrency-lab',
]);

export interface ClaimViolation {
  readonly scope: string;
  readonly message: string;
}

export interface VerifierInputs {
  readonly auditMarkdown: string;
  readonly resumeSource: string;
  readonly projects: readonly Project[];
  readonly profile: Profile;
  readonly lifecycleStages: readonly LifecycleStageSpec[];
  readonly curatedAssetIds: ReadonlySet<string>;
  readonly readExtractedBundle: (relativePath: string) => ExtractedBundle | null;
}

interface VerifierEnv {
  readonly auditSections: ReadonlyMap<AuditSection, string>;
  readonly normalizedResume: string;
  readonly metricValuesById: ReadonlyMap<string, number>;
  readonly readExtractedBundle: (relativePath: string) => ExtractedBundle | null;
}

export function normalizeWhitespace(input: string): string {
  return input.replace(/\s+/g, ' ').trim();
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function parseAuditSections(markdown: string): ReadonlyMap<AuditSection, string> {
  const sections = new Map<AuditSection, string>();
  const headingRegex = /^##\s+.*?\(`([^`]+)`\)\s*$/gm;
  const matches = [...markdown.matchAll(headingRegex)];

  for (let i = 0; i < matches.length; i++) {
    const current = matches[i];
    if (!current || current.index === undefined) continue;
    const sectionKey = current[1] as AuditSection;
    const start = current.index;
    const next = matches[i + 1];
    const end = next?.index ?? markdown.length;
    sections.set(sectionKey, normalizeWhitespace(markdown.slice(start, end)));
  }

  return sections;
}

/**
 * Extracts significant numeric / currency / percent / error-code tokens from a
 * display string so altered digits (71.10% -> 71.11%, 18 -> 8, 170,078 -> 70,078) fail.
 */
export function extractNumericTokens(display: string): readonly string[] {
  const tokenRegex =
    /(?:[~£$]|R\$)?-?\d[\d,]*(?:\.\d+)*(?:[%+KMG]|(?:\s?GB)|s(?![A-Za-z]))?|ORA-\d+/g;
  const raw = display.match(tokenRegex) ?? [];
  return raw.map((t) => t.trim()).filter((t) => t.length > 0);
}

function hasBoundedToken(haystack: string, token: string): boolean {
  const pattern = new RegExp(`(?<![A-Za-z0-9.,])${escapeRegExp(token)}(?![A-Za-z0-9.,])`);
  return pattern.test(haystack);
}

function verifyDisplayTokensAgainstQuote(
  display: string,
  normalizedQuote: string,
  sourceLabel: string,
  scope: string,
  violations: ClaimViolation[],
): void {
  for (const token of extractNumericTokens(display)) {
    if (!hasBoundedToken(normalizedQuote, token)) {
      violations.push({
        scope,
        message: `Display token "${token}" from "${display}" does not appear as a bounded verbatim token in ${sourceLabel} quote.`,
      });
    }
  }
}

/**
 * Safe arithmetic evaluator for `derived` formulas over declared metric IDs.
 */
export function evaluateDerivedFormula(
  formula: string,
  valuesById: ReadonlyMap<string, number>,
): number {
  const tokens: string[] = [];
  const tokenRegex = /\s*([A-Za-z_][A-Za-z0-9_.]*|\d+(?:\.\d+)?|[+\-*/()])\s*/g;
  let pos = 0;

  while (pos < formula.length) {
    tokenRegex.lastIndex = pos;
    const match = tokenRegex.exec(formula);
    if (!match || match.index !== pos || !match[1]) {
      throw new Error(`Invalid token in derived formula at index ${pos}: "${formula}"`);
    }
    tokens.push(match[1]);
    pos = tokenRegex.lastIndex;
  }

  let cursor = 0;

  function parseExpression(): number {
    let left = parseTerm();
    while (tokens[cursor] === '+' || tokens[cursor] === '-') {
      const op = tokens[cursor++];
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parseFactor();
    while (tokens[cursor] === '*' || tokens[cursor] === '/') {
      const op = tokens[cursor++];
      const right = parseFactor();
      if (op === '/' && right === 0) {
        throw new Error(`Division by zero in derived formula: "${formula}"`);
      }
      left = op === '*' ? left * right : left / right;
    }
    return left;
  }

  function parseFactor(): number {
    const tok = tokens[cursor];
    if (tok === undefined) {
      throw new Error(`Unexpected end of derived formula: "${formula}"`);
    }
    if (tok === '(') {
      cursor++;
      const val = parseExpression();
      if (tokens[cursor] !== ')') {
        throw new Error(`Unmatched "(" in derived formula: "${formula}"`);
      }
      cursor++;
      return val;
    }
    if (/^\d+(?:\.\d+)?$/.test(tok)) {
      cursor++;
      return Number(tok);
    }
    const resolved = valuesById.get(tok);
    if (resolved === undefined) {
      throw new Error(`Unknown or undeclared metric input "${tok}" in derived formula: "${formula}"`);
    }
    cursor++;
    return resolved;
  }

  const result = parseExpression();
  if (cursor !== tokens.length) {
    throw new Error(`Trailing tokens in derived formula: "${formula}"`);
  }
  return result;
}

function checkLocalized(
  value: LocalizedString,
  scope: string,
  violations: ClaimViolation[],
): void {
  if (value.en.trim().length === 0) {
    violations.push({ scope, message: 'Missing or empty English string (`en`).' });
  }
  if (value.ar.trim().length === 0) {
    violations.push({ scope, message: 'Missing or empty Arabic string (`ar`).' });
  }
}

function parseNumericDisplay(display: string): number | null {
  const cleaned = display.replace(/[~£$,%+\s]|R\$/g, '');
  if (!/^-?\d+(?:\.\d+)?$/.test(cleaned)) return null;
  return Number(cleaned);
}

function verifyEvidence(
  evidence: Evidence,
  env: VerifierEnv,
  target: {
    readonly scope: string;
    readonly slug: string | null;
    readonly display?: string;
    readonly value?: number;
    readonly isPending?: boolean;
  },
  violations: ClaimViolation[],
): void {
  const { scope, slug, display, value, isPending } = target;

  switch (evidence.kind) {
    case 'audit': {
      const sectionBody = env.auditSections.get(evidence.section);
      if (!sectionBody) {
        violations.push({
          scope,
          message: `Audit section "${evidence.section}" not found in PROJECTS_AUDIT.md.`,
        });
        return;
      }
      const normalizedQuote = normalizeWhitespace(evidence.quote);
      if (!sectionBody.includes(normalizedQuote)) {
        violations.push({
          scope,
          message: `Audit quote not found verbatim in section "${evidence.section}": "${evidence.quote}"`,
        });
      }
      if (display !== undefined && !isPending) {
        verifyDisplayTokensAgainstQuote(display, normalizedQuote, 'audit', scope, violations);
      }
      return;
    }

    case 'resume': {
      const normalizedQuote = normalizeWhitespace(evidence.quote);
      if (!env.normalizedResume.includes(normalizedQuote)) {
        violations.push({
          scope,
          message: `Resume quote not found verbatim in src/content/resume-source.ts: "${evidence.quote}"`,
        });
      }
      if (display !== undefined && !isPending) {
        verifyDisplayTokensAgainstQuote(display, normalizedQuote, 'resume', scope, violations);
      }
      return;
    }

    case 'source-file': {
      if (evidence.path.trim().length === 0) {
        violations.push({ scope, message: 'source-file evidence requires a non-empty path.' });
      }
      return;
    }

    case 'extracted': {
      if (isPending) {
        return;
      }
      const bundle = env.readExtractedBundle(evidence.output);
      if (!bundle) {
        violations.push({
          scope,
          message: `Extracted bundle "${evidence.output}" is missing for live metric/dataset.`,
        });
        return;
      }
      if (bundle.reconciliation.length === 0) {
        violations.push({
          scope,
          message: `Extracted bundle "${evidence.output}" has no reconciliation checks.`,
        });
        return;
      }
      const checkedIds = new Set(bundle.reconciliation.map((c) => c.metricId));
      for (const reqId of evidence.reconciledWith) {
        if (!checkedIds.has(reqId)) {
          violations.push({
            scope,
            message: `Extracted bundle "${evidence.output}" is missing required reconciliation check for "${reqId}".`,
          });
        }
      }
      for (const check of bundle.reconciliation) {
        const withinTolerance = Math.abs(check.actual - check.expected) <= check.tolerance;
        if (!check.pass || !withinTolerance) {
          violations.push({
            scope,
            message: `Reconciliation failed for "${check.metricId}" in "${evidence.output}" (expected ${check.expected}, actual ${check.actual}, tolerance ${check.tolerance}).`,
          });
        }
      }
      return;
    }

    case 'derived': {
      if (evidence.inputs.length === 0) {
        violations.push({ scope, message: 'Derived metric must declare at least one input ID.' });
        return;
      }
      const scopedInputs = new Map<string, number>();
      for (const inputId of evidence.inputs) {
        const inputVal = env.metricValuesById.get(inputId);
        if (inputVal === undefined) {
          violations.push({
            scope,
            message: `Derived metric references missing or non-numeric input "${inputId}".`,
          });
          return;
        }
        scopedInputs.set(inputId, inputVal);
      }
      try {
        const computed = evaluateDerivedFormula(evidence.formula, scopedInputs);
        if (value === undefined) {
          violations.push({
            scope,
            message: 'Derived metric must provide a numeric `value` for verification.',
          });
          return;
        }
        if (Math.abs(computed - value) > 0.05) {
          violations.push({
            scope,
            message: `Derived value mismatch: formula "${evidence.formula}" computed ${computed}, metric declared ${value}.`,
          });
        }
        if (display !== undefined) {
          const parsedDisplay = parseNumericDisplay(display);
          if (parsedDisplay === null || Math.abs(parsedDisplay - computed) > 0.05) {
            violations.push({
              scope,
              message: `Derived display "${display}" does not match computed value ${computed}.`,
            });
          }
        }
      } catch (err) {
        violations.push({
          scope,
          message: err instanceof Error ? err.message : String(err),
        });
      }
      return;
    }

    case 'attested': {
      if (slug && AUDITED_SLUGS.has(slug)) {
        violations.push({
          scope,
          message: `Evidence kind "attested" is forbidden on audited project "${slug}". Use audit/resume/source-file/extracted/derived.`,
        });
        return;
      }
      if (evidence.source.trim().length === 0) {
        violations.push({
          scope,
          message: 'Attested evidence requires a non-empty `source` description or URL.',
        });
      }
      return;
    }
  }
}

function verifyExplorer(
  project: Project,
  env: VerifierEnv,
  violations: ClaimViolation[],
): void {
  const { explorer, slug } = project;
  const eScope = `project:${slug}.explorer`;

  switch (explorer.kind) {
    case 'none':
      return;

    case 'pipeline': {
      explorer.graph.headerStats?.forEach((stat, i) => {
        checkLocalized(stat.label, `${eScope}.headerStats[${i}].label`, violations);
        verifyEvidence(
          stat.evidence,
          env,
          { scope: `${eScope}.headerStats[${i}]`, slug, display: stat.value },
          violations,
        );
      });
      explorer.graph.lanes?.forEach((lane, i) => {
        checkLocalized(lane.label, `${eScope}.lanes[${i}].label`, violations);
      });
      explorer.graph.nodes.forEach((node) => {
        checkLocalized(node.data.subtitle, `${eScope}.node:${node.id}.subtitle`, violations);
        node.data.inspector.forEach((sec, si) => {
          checkLocalized(sec.title, `${eScope}.node:${node.id}.sec[${si}].title`, violations);
          sec.facts.forEach((fact, fi) => {
            const fScope = `${eScope}.node:${node.id}.sec[${si}].fact[${fi}]`;
            checkLocalized(fact.label, `${fScope}.label`, violations);
            verifyEvidence(fact.evidence, env, { scope: fScope, slug, display: fact.value }, violations);
          });
        });
      });
      return;
    }

    case 'bi-sandbox': {
      const cfg = explorer.config;
      if (cfg.scopeNote) {
        checkLocalized(cfg.scopeNote, `${eScope}.scopeNote`, violations);
      }
      cfg.datasets.forEach((ds) => {
        verifyEvidence(ds.evidence, env, { scope: `${eScope}.dataset:${ds.id}`, slug }, violations);
      });
      cfg.dimensions.forEach((dim) => {
        checkLocalized(dim.label, `${eScope}.dim:${dim.key}.label`, violations);
        dim.options.forEach((opt) =>
          checkLocalized(opt.label, `${eScope}.dim:${dim.key}.opt:${opt.id}`, violations),
        );
      });
      cfg.kpis.forEach((kpi) => checkLocalized(kpi.label, `${eScope}.kpi:${kpi.id}`, violations));
      cfg.charts.forEach((ch) => {
        checkLocalized(ch.title, `${eScope}.chart:${ch.id}.title`, violations);
        if (ch.note) checkLocalized(ch.note, `${eScope}.chart:${ch.id}.note`, violations);
      });
      return;
    }

    case 'concurrency-lab': {
      explorer.lab.deadlock.steps.forEach((s) =>
        checkLocalized(s.narration, `${eScope}.deadlock.step[${s.index}]`, violations),
      );
      explorer.lab.blocking.steps.forEach((s) =>
        checkLocalized(s.narration, `${eScope}.blocking.step[${s.index}]`, violations),
      );
      return;
    }

    case 'tech-tabs': {
      explorer.tabs.forEach((tab) => {
        checkLocalized(tab.label, `${eScope}.tab:${tab.id}.label`, violations);
        if (tab.summary) checkLocalized(tab.summary, `${eScope}.tab:${tab.id}.summary`, violations);
        tab.blocks.forEach((block, bi) => {
          const bScope = `${eScope}.tab:${tab.id}.block[${bi}]`;
          if (block.kind === 'facts') {
            block.facts.forEach((fact, fi) => {
              checkLocalized(fact.label, `${bScope}.fact[${fi}].label`, violations);
              verifyEvidence(
                fact.evidence,
                env,
                { scope: `${bScope}.fact[${fi}]`, slug, display: fact.value },
                violations,
              );
            });
          } else if (block.kind === 'notes') {
            checkLocalized(block.body, `${bScope}.body`, violations);
            if (block.evidence) {
              verifyEvidence(block.evidence, env, { scope: bScope, slug }, violations);
            }
          } else if (block.evidence) {
            verifyEvidence(block.evidence, env, { scope: bScope, slug }, violations);
          }
        });
      });
      return;
    }
  }
}

export function verifyAllClaims(inputs: VerifierInputs): readonly ClaimViolation[] {
  const violations: ClaimViolation[] = [];
  const metricValuesById = new Map<string, number>();
  const seenMetricIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const project of inputs.projects) {
    if (seenSlugs.has(project.slug)) {
      violations.push({
        scope: `project:${project.slug}`,
        message: `Duplicate project slug "${project.slug}".`,
      });
    }
    seenSlugs.add(project.slug);

    for (const metric of project.metrics) {
      if (seenMetricIds.has(metric.id)) {
        violations.push({
          scope: `metric:${metric.id}`,
          message: `Duplicate metric id "${metric.id}".`,
        });
      }
      seenMetricIds.add(metric.id);
      if (metric.status !== 'pending' && metric.value !== undefined) {
        metricValuesById.set(metric.id, metric.value);
      }
    }
  }

  const env: VerifierEnv = {
    auditSections: parseAuditSections(inputs.auditMarkdown),
    normalizedResume: normalizeWhitespace(inputs.resumeSource),
    metricValuesById,
    readExtractedBundle: inputs.readExtractedBundle,
  };

  // Profile localization & certifications
  checkLocalized(inputs.profile.name, 'profile.name', violations);
  checkLocalized(inputs.profile.location, 'profile.location', violations);
  checkLocalized(inputs.profile.identity.recruiter, 'profile.identity.recruiter', violations);
  checkLocalized(inputs.profile.identity.client, 'profile.identity.client', violations);
  checkLocalized(inputs.profile.education.institution, 'profile.education.institution', violations);
  checkLocalized(inputs.profile.education.degree, 'profile.education.degree', violations);

  inputs.profile.certifications.forEach((cert, idx) => {
    const scope = `profile.certifications[${idx}]`;
    checkLocalized(cert.issuer, `${scope}.issuer`, violations);
    checkLocalized(cert.program, `${scope}.program`, violations);
    verifyEvidence(cert.evidence, env, { scope, slug: null }, violations);
  });

  // Lifecycle stages
  for (const stage of inputs.lifecycleStages) {
    checkLocalized(stage.label, `lifecycle.${stage.id}.label`, violations);
    checkLocalized(stage.summary, `lifecycle.${stage.id}.summary`, violations);
  }

  // Projects
  for (const project of inputs.projects) {
    const pScope = `project:${project.slug}`;
    checkLocalized(project.title, `${pScope}.title`, violations);
    checkLocalized(project.archetype, `${pScope}.archetype`, violations);
    if (project.period) checkLocalized(project.period, `${pScope}.period`, violations);
    if (project.schematic) {
      const sScope = `${pScope}.schematic`;
      checkLocalized(project.schematic.ariaLabel, `${sScope}.ariaLabel`, violations);
      if (project.schematic.evidence.length === 0) {
        violations.push({
          scope: sScope,
          message: 'CardSchematic must declare at least one evidence entry.',
        });
      } else {
        const verifiedQuotes: string[] = [];
        project.schematic.evidence.forEach((ev, idx) => {
          verifyEvidence(ev, env, { scope: `${sScope}.evidence[${idx}]`, slug: project.slug }, violations);
          if (ev.kind === 'audit' || ev.kind === 'resume') {
            verifiedQuotes.push(normalizeWhitespace(ev.quote));
          }
        });
        if (verifiedQuotes.length > 0) {
          const combinedQuotes = verifiedQuotes.join(' ');
          const schematicTexts = [
            project.schematic.headerLeft,
            project.schematic.headerRight,
            ...(project.schematic.lanes ?? []),
            ...project.schematic.nodes.flatMap((n) => [n.label, n.sublabel]),
            ...(project.schematic.footerLeft ? [project.schematic.footerLeft] : []),
            ...(project.schematic.footerRight ? [project.schematic.footerRight] : []),
          ];
          for (const text of schematicTexts) {
            verifyDisplayTokensAgainstQuote(text, combinedQuotes, 'schematic', sScope, violations);
          }
        }
      }
    }

    project.stack.forEach((group, i) =>
      checkLocalized(group.label, `${pScope}.stack[${i}].label`, violations),
    );
    project.docs?.forEach((doc, i) =>
      checkLocalized(doc.label, `${pScope}.docs[${i}].label`, violations),
    );
    if (project.sidenote) {
      checkLocalized(project.sidenote.recruiter, `${pScope}.sidenote.recruiter`, violations);
      checkLocalized(project.sidenote.client, `${pScope}.sidenote.client`, violations);
    }

    const liveMetricIds = new Set<string>(
      project.metrics.filter((m: Metric) => m.status !== 'pending').map((m: Metric) => m.id),
    );

    const verifiedQuestionCorpusParts: string[] = [];
    for (const metric of project.metrics) {
      if (metric.status === 'pending') continue;
      if (metric.evidence.kind === 'audit' || metric.evidence.kind === 'resume') {
        verifiedQuestionCorpusParts.push(normalizeWhitespace(metric.evidence.quote));
      } else if (metric.evidence.kind === 'attested' || metric.evidence.kind === 'derived') {
        verifiedQuestionCorpusParts.push(metric.display);
      }
    }
    for (const hl of project.engineeringHighlights) {
      if (hl.evidence.kind === 'audit' || hl.evidence.kind === 'resume') {
        verifiedQuestionCorpusParts.push(normalizeWhitespace(hl.evidence.quote));
      }
    }
    if (project.schematic) {
      for (const ev of project.schematic.evidence) {
        if (ev.kind === 'audit' || ev.kind === 'resume') {
          verifiedQuestionCorpusParts.push(normalizeWhitespace(ev.quote));
        }
      }
    }
    const verifiedQuestionCorpus = verifiedQuestionCorpusParts.join(' ');

    for (const audience of ['recruiter', 'client'] as const) {
      const framing = project.framing[audience];
      const fScope = `${pScope}.framing.${audience}`;
      checkLocalized(framing.question, `${fScope}.question`, violations);
      verifyDisplayTokensAgainstQuote(
        framing.question.en,
        verifiedQuestionCorpus,
        'project evidence',
        `${fScope}.question.en`,
        violations,
      );
      verifyDisplayTokensAgainstQuote(
        framing.question.ar,
        verifiedQuestionCorpus,
        'project evidence',
        `${fScope}.question.ar`,
        violations,
      );
      checkLocalized(framing.headline, `${fScope}.headline`, violations);
      checkLocalized(framing.summary, `${fScope}.summary`, violations);
      framing.highlights.forEach((h, i) =>
        checkLocalized(h, `${fScope}.highlights[${i}]`, violations),
      );
      for (const metricId of framing.cardMetricIds) {
        if (!liveMetricIds.has(metricId)) {
          violations.push({
            scope: `${fScope}.cardMetricIds`,
            message: `Card metric "${metricId}" does not exist or is marked pending on "${project.slug}".`,
          });
        }
      }
    }

    for (const metric of project.metrics) {
      const mScope = `${pScope}.metric:${metric.id}`;
      checkLocalized(metric.label, `${mScope}.label`, violations);
      if (metric.shortUnit) {
        checkLocalized(metric.shortUnit, `${mScope}.shortUnit`, violations);
      }
      verifyEvidence(
        metric.evidence,
        env,
        {
          scope: mScope,
          slug: project.slug,
          display: metric.display,
          ...(metric.value !== undefined ? { value: metric.value } : {}),
          isPending: metric.status === 'pending',
        },
        violations,
      );
    }

    project.engineeringHighlights.forEach((hl, i) => {
      const hScope = `${pScope}.highlight[${i}]`;
      checkLocalized(hl.title, `${hScope}.title`, violations);
      checkLocalized(hl.body, `${hScope}.body`, violations);
      verifyEvidence(hl.evidence, env, { scope: hScope, slug: project.slug }, violations);
    });

    project.gallery.forEach((img, i) => {
      const gScope = `${pScope}.gallery[${i}]`;
      checkLocalized(img.caption, `${gScope}.caption`, violations);
      if (!inputs.curatedAssetIds.has(img.assetId)) {
        violations.push({
          scope: gScope,
          message: `Gallery assetId "${img.assetId}" not found in src/content/assets.generated.ts.`,
        });
      }
    });

    verifyExplorer(project, env, violations);
  }

  return violations;
}
