// Part 1 - .hbs templates.
// The pinned Glint (@glint/ember-tsc 1.14.3) type-checks .gts/.gjs only; it has no
// loose-mode environment for .hbs + .ts pairs. Until a decision is made, this script
// parses every .hbs file with @glimmer/syntax so syntax errors fail the typecheck,
// and the paired .ts class is type-checked by ember-tsc. Template-to-class types are
// NOT checked for .hbs files.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { preprocess } from '@glimmer/syntax';

const root = new URL('../src/', import.meta.url).pathname;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const files = walk(root).filter((f) => f.endsWith('.hbs'));
let failed = 0;
for (const file of files) {
  try {
    preprocess(readFileSync(file, 'utf8'), { meta: { moduleName: file } });
  } catch (error) {
    failed++;
    console.error(`${relative(root, file)}: ${(error as Error).message}`);
  }
}
const missingPair = files.filter((f) => {
  try {
    return !statSync(f.replace(/\.hbs$/, '.ts')).isFile();
  } catch {
    return true;
  }
});
for (const f of missingPair) console.error(`${relative(root, f)}: no matching .ts backing class`);
console.log(
  `check-samples: ${files.length} .hbs template(s) parsed, ${failed + missingPair.length} problem(s)`,
);

// Part 2 - "check: false" budget (architecture 6.3): a sample may opt out of type-checking
// with `// @glint-nocheck: <reason>` or `// @ts-nocheck: <reason>`. A reason is required and
// at most 15% of sample files may opt out.
const sources = walk(root).filter((f) => /\.(gts|gjs|ts)$/.test(f));
const optOut = /^\s*\/\/\s*@(glint|ts)-nocheck(?<reason>:\s*\S.*)?$/m;
let noReason = 0;
const opted = sources.filter((f) => {
  const m = optOut.exec(readFileSync(f, 'utf8'));
  if (m && !m.groups?.reason) {
    noReason++;
    console.error(`${relative(root, f)}: nocheck without a reason`);
  }
  return Boolean(m);
});
const share = sources.length === 0 ? 0 : opted.length / sources.length;
console.log(
  `check-samples: check:false ${opted.length}/${sources.length} (${(share * 100).toFixed(1)}%, limit 15%)`,
);
const problems = failed + missingPair.length + noReason + (share > 0.15 ? 1 : 0);
process.exit(problems > 0 ? 1 : 0);
