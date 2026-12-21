import fs from 'node:fs';
import path from 'node:path';

const COMPONENTS_DIR = path.resolve(process.cwd(), 'src', 'components');
const MAX_LINES = 250;

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (entry.name.endsWith('.tsx')) {
      files.push(full);
    }
  }
  return files;
}

const files = walk(COMPONENTS_DIR);
const failures = [];

for (const file of files) {
  const rel = path.relative(process.cwd(), file);
  const lineCount = fs.readFileSync(file, 'utf8').split(/\r?\n/).length;
  if (lineCount >= MAX_LINES) {
    failures.push({ file: rel, lineCount });
  }
}

if (failures.length > 0) {
  console.error(`\n[check:lines] ${failures.length} component file(s) reached/exceeded the ${MAX_LINES}-line limit:\n`);
  for (const f of failures) {
    console.error(`  ${f.file}: ${f.lineCount} lines (must be < ${MAX_LINES})`);
  }
  console.error('');
  process.exit(1);
}

console.log(`[check:lines] Passed (${files.length} component files checked, all < ${MAX_LINES} lines).`);
