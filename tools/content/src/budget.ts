// Byte budgets (architecture 3.10), measured on site/dist after `pnpm site:build`. gzip level 9.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { repoRoot } from './paths.ts';

const KB = 1024;
const dist = join(repoRoot, 'site/dist');

interface Chunk {
  file: string;
  src?: string;
  isEntry?: boolean;
  imports?: string[];
  css?: string[];
}

const gz = (file: string) => gzipSync(readFileSync(join(dist, file)), { level: 9 }).length;

export function runBudget(): number {
  let manifest: Record<string, Chunk>;
  try {
    manifest = JSON.parse(readFileSync(join(dist, '.vite/manifest.json'), 'utf8')) as Record<
      string,
      Chunk
    >;
  } catch {
    console.error('budget: site/dist/.vite/manifest.json missing; run `pnpm site:build` first');
    return 1;
  }
  const chunks = Object.entries(manifest);
  const entry = chunks.find(([, c]) => c.isEntry)?.[1];
  if (!entry) {
    console.error('budget: no entry chunk in the Vite manifest');
    return 1;
  }

  // Initial JS = the entry chunk plus everything it imports statically.
  const seen = new Set<string>();
  const css = new Set<string>();
  const walk = (key: string) => {
    if (seen.has(key)) return;
    seen.add(key);
    const c = manifest[key];
    if (!c) return;
    c.css?.forEach((f) => css.add(f));
    c.imports?.forEach(walk);
  };
  const entryKey = chunks.find(([, c]) => c === entry)?.[0] ?? '';
  walk(entryKey);
  const initialJs = [...seen].reduce((n, k) => n + (manifest[k] ? gz(manifest[k].file) : 0), 0);
  const initialCss = [...css].reduce((n, f) => n + gz(f), 0);

  const bySrc = (re: RegExp) => chunks.filter(([k]) => re.test(k)).map(([, c]) => gz(c.file));
  const pageChunk = Math.max(0, ...bySrc(/generated\/pages\/[a-z0-9-]+\.json$/));
  const search = Math.max(0, ...bySrc(/generated\/search-index\.json$/));
  const egg = Math.max(0, ...bySrc(/components\/EasterEgg\.tsx$/));

  const fontDir = join(dist, 'assets/fonts');
  const fonts = readdirSync(fontDir, { recursive: true, encoding: 'utf8' }).filter((f) =>
    f.endsWith('.woff2'),
  );
  const fontBytes = fonts.reduce((n, f) => n + statSync(join(fontDir, f)).size, 0);
  const docsIndex = readFileSync(join(repoRoot, 'site/src/generated/docs-index.md'), 'utf8').length;

  const rows: [string, number, number, string][] = [
    ['Initial JS (gzip)', initialJs, 110 * KB, 'B'],
    ['Initial CSS (gzip)', initialCss, 25 * KB, 'B'],
    ['Largest page chunk (gzip)', pageChunk, 35 * KB, 'B'],
    ['Search index (gzip)', search, 90 * KB, 'B'],
    ['Easter egg chunk (gzip)', egg, 8 * KB, 'B'],
    ['Font files (count)', fonts.length, 4, ''],
    ['Fonts total (bytes)', fontBytes, 130 * KB, 'B'],
    ['docs-index.md (chars)', docsIndex, 48_000, ''],
  ];
  let failed = 0;
  for (const [name, value, max, unit] of rows) {
    const ok =
      value <= max &&
      (name !== 'Search index (gzip)' || value > 0) &&
      (name !== 'Easter egg chunk (gzip)' || value > 0);
    if (!ok) failed++;
    const fmt = (n: number) => (unit === 'B' ? `${(n / KB).toFixed(1)} KB` : String(n));
    console.log(
      `${ok ? 'PASS' : 'FAIL'}  ${name.padEnd(28)} ${fmt(value).padStart(10)} / ${fmt(max)}`,
    );
  }
  return failed ? 1 : 0;
}
