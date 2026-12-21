import fs from 'node:fs';
import path from 'node:path';

const SRC_DIR = path.resolve(process.cwd(), 'src');

const TARGET_EXTS = new Set(['.ts', '.tsx', '.css']);

// Forbidden Tailwind utility classes & physical CSS properties
const CLASS_PATTERNS = [
  /(?:^|[\s"'`:])(-?(?:ml|mr|pl|pr|scroll-ml|scroll-mr|scroll-pl|scroll-pr)-(?:\d[\w./-]*|auto|px|\[[^\]]+\]))(?=$|[\s"'`])/g,
  /(?:^|[\s"'`:])(-?(?:left|right)-(?:\d[\w./-]*|auto|full|px|\[[^\]]+\]))(?=$|[\s"'`])/g,
  /(?:^|[\s"'`:])(text-(?:left|right))(?=$|[\s"'`])/g,
  /(?:^|[\s"'`:])(float-(?:left|right))(?=$|[\s"'`])/g,
  /(?:^|[\s"'`:])(clear-(?:left|right))(?=$|[\s"'`])/g,
  /(?:^|[\s"'`:])(rounded-(?:l|r|tl|tr|bl|br)(?:-[\w[\]./%-]+)?)(?=$|[\s"'`])/g,
  /(?:^|[\s"'`:])(border-(?:l|r)(?:-[\w[\]./%-]+)?)(?=$|[\s"'`])/g,
  /(?:^|[\s"'`:])(space-x-reverse)(?=$|[\s"'`])/g,
];

const CSS_PROP_PATTERNS = [
  /\b(margin-left|margin-right|padding-left|padding-right|border-left|border-right)\s*:/g,
  /(?:^|[\s;{])(left|right)\s*:/g,
];

function isExemptPath(relPath) {
  const normalized = relPath.replace(/\\/g, '/');
  return (
    normalized.includes('src/components/explorers/') ||
    normalized.endsWith('/SqlBlock.tsx')
  );
}

function hasExemptComment(lines, index) {
  const current = lines[index] ?? '';
  const prev = index > 0 ? (lines[index - 1] ?? '') : '';
  return /\/\/\s*rtl-exempt:\s*\S+/.test(current) || /\/\/\s*rtl-exempt:\s*\S+/.test(prev);
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (TARGET_EXTS.has(path.extname(entry.name))) {
      files.push(full);
    }
  }
  return files;
}

const violations = [];
const files = walk(SRC_DIR);

for (const file of files) {
  const rel = path.relative(process.cwd(), file);
  const ext = path.extname(file);
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) {
      return;
    }

    const patterns = ext === '.css' ? [...CSS_PROP_PATTERNS, ...CLASS_PATTERNS] : CLASS_PATTERNS;

    for (const pattern of patterns) {
      pattern.lastIndex = 0;
      let match;
      while ((match = pattern.exec(line)) !== null) {
        if (hasExemptComment(lines, idx)) {
          if (isExemptPath(rel)) {
            continue;
          }
          violations.push({
            file: rel,
            line: idx + 1,
            token: match[1] ?? match[0],
            reason: 'rtl-exempt comment is only allowed inside src/components/explorers/** or SqlBlock.tsx',
          });
          continue;
        }
        violations.push({
          file: rel,
          line: idx + 1,
          token: match[1] ?? match[0],
          reason: 'Use logical CSS properties (ms-/me-/ps-/pe-/start-/end-/text-start/rounded-s/border-s)',
        });
      }
    }
  });
}

if (violations.length > 0) {
  console.error(`\n[check:rtl] Found ${violations.length} physical-direction CSS violation(s):\n`);
  for (const v of violations) {
    console.error(`  ${v.file}:${v.line}  "${v.token}" — ${v.reason}`);
  }
  console.error('');
  process.exit(1);
}

console.log(`[check:rtl] Passed (${files.length} files scanned, 0 violations).`);
