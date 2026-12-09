import { readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { checkText, modeFor } from './unicode.ts';
import { repoRoot, walkFiles } from './paths.ts';

/** Paths linted by `pnpm unicode:lint` (architecture §6.2). nav/aliases live in content/. */
export const UNICODE_SCOPE = ['plugin', 'content', 'samples', 'golden', '.claude-plugin'];

export interface LintResult {
  files: number;
  problems: string[];
}

export function lintFiles(files: string[], root = repoRoot): LintResult {
  const problems: string[] = [];
  let checked = 0;
  for (const file of files) {
    const mode = modeFor(file);
    if (!mode) continue;
    checked++;
    const text = readFileSync(file, 'utf8');
    for (const issue of checkText(text, mode)) {
      problems.push(
        `${relative(root, file)}:${issue.line}:${issue.column} ${issue.codePoint} ${
          issue.reason === 'hidden' ? 'hidden/control character' : `not allowed in ${mode} text`
        }`,
      );
    }
  }
  return { files: checked, problems };
}

export function runUnicodeLint(): number {
  const files = UNICODE_SCOPE.flatMap((dir) => walkFiles(join(repoRoot, dir)));
  const { files: n, problems } = lintFiles(files);
  for (const p of problems) console.error(p);
  console.log(`unicode:lint: ${n} file(s) checked, ${problems.length} problem(s)`);
  return problems.length === 0 ? 0 : 1;
}
