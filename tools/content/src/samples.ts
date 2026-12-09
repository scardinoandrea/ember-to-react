// Code-pair path containment (security review L-01) and sample-content rules (AC1.2, AC2.3).
import { existsSync, lstatSync, readFileSync, realpathSync } from 'node:fs';
import { isAbsolute, join, relative, sep } from 'node:path';
import { paths, walkFiles } from './paths.ts';

export type Side = 'ember' | 'react';

const EXTENSIONS: Record<Side, RegExp> = {
  ember: /\.(gts|gjs|hbs|ts|js)$/,
  react: /\.(tsx|ts)$/,
};

/** Resolves a pair path inside samples/<side>/src/, or returns an error string. */
export function resolveSamplePath(
  side: Side,
  rel: string,
  baseDir?: string,
): { path?: string; error?: string } {
  const base = baseDir ?? (side === 'ember' ? paths.samplesEmber : paths.samplesReact);
  if (!rel) return { error: 'empty path' };
  if (isAbsolute(rel) || rel.startsWith('~')) return { error: `absolute path not allowed: ${rel}` };
  if (rel.split(/[\\/]/).includes('..')) return { error: `".." not allowed: ${rel}` };
  if (!EXTENSIONS[side].test(rel)) return { error: `extension not allowed for ${side}: ${rel}` };
  const full = join(base, rel);
  if (!existsSync(full)) return { error: `file not found: samples/${side}/src/${rel}` };
  // Reject symlinks anywhere along the path inside the base.
  let cursor = base;
  for (const part of relative(base, full).split(sep)) {
    cursor = join(cursor, part);
    if (lstatSync(cursor).isSymbolicLink()) return { error: `symlink not allowed: ${rel}` };
  }
  const real = realpathSync(full);
  const realBase = realpathSync(base);
  if (!real.startsWith(realBase + sep))
    return { error: `path escapes samples/${side}/src/: ${rel}` };
  if (!lstatSync(real).isFile()) return { error: `not a regular file: ${rel}` };
  return { path: real };
}

/** Classic Ember APIs that must not appear in samples (AC2.3). */
const CLASSIC_EMBER: Array<[RegExp, string]> = [
  [/\.extend\s*\(/, '.extend('],
  [/\bthis\.(set|get)\s*\(/, 'this.set/this.get'],
  [/\bobserver\s*\(/, 'observer('],
  [/from\s+['"]@ember\/object\/mixin['"]/, 'Mixin'],
  [/from\s+['"]@ember\/component['"]/, 'classic @ember/component'],
  [/\bcomputed\s*\(/, 'computed('],
  [/from\s+['"]jquery['"]/, 'jQuery'],
];

/** `computed` is in scope only on the Computed properties page (Andrea, 2026-12-08). */
const COMPUTED_ALLOWED_DIR = 'computed-properties/';

/** Finds the text of each `useEffect(...)` call by paren matching. */
export function effectBodies(source: string): string[] {
  const bodies: string[] = [];
  const re = /\buse(Layout)?Effect\s*\(/g;
  while (re.exec(source)) {
    let depth = 1;
    let i = re.lastIndex;
    for (; i < source.length && depth > 0; i++) {
      if (source[i] === '(') depth++;
      else if (source[i] === ')') depth--;
    }
    bodies.push(source.slice(re.lastIndex, i - 1));
  }
  return bodies;
}

export function checkSampleRules(): string[] {
  const problems: string[] = [];
  for (const file of walkFiles(paths.samplesEmber)) {
    const rel = relative(paths.samplesEmber, file);
    const text = readFileSync(file, 'utf8');
    for (const [re, label] of CLASSIC_EMBER) {
      if (label === 'computed(' && rel.startsWith(COMPUTED_ALLOWED_DIR)) continue;
      if (re.test(text))
        problems.push(`samples/ember/src/${rel}: classic Ember API (${label}) not allowed`);
    }
  }
  for (const file of walkFiles(paths.samplesReact)) {
    const rel = relative(paths.samplesReact, file);
    const text = readFileSync(file, 'utf8');
    if (effectBodies(text).some((b) => /\bfetch\s*\(/.test(b)))
      problems.push(`samples/react/src/${rel}: fetch() inside useEffect - use TanStack Query`);
  }
  return problems;
}

export function usesManualMemo(source: string): boolean {
  return /\b(memo|useMemo|useCallback)\s*\(/.test(source);
}
