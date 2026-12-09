import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { lstatSync, readdirSync } from 'node:fs';

export const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');

export const paths = {
  content: join(repoRoot, 'content'),
  pages: join(repoRoot, 'content/pages'),
  nav: join(repoRoot, 'content/nav.yaml'),
  aliases: join(repoRoot, 'content/aliases.yaml'),
  linkAllowlist: join(repoRoot, 'content/link-allowlist.yaml'),
  samples: join(repoRoot, 'samples'),
  samplesEmber: join(repoRoot, 'samples/ember/src'),
  samplesReact: join(repoRoot, 'samples/react/src'),
  golden: join(repoRoot, 'golden'),
  plugin: join(repoRoot, 'plugin'),
  marketplace: join(repoRoot, '.claude-plugin/marketplace.json'),
} as const;

export const DOCS_BASE = 'https://scardinoandrea.github.io/ember-to-react/';
export const REPO_URL = 'https://github.com/scardinoandrea/ember-to-react';

const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', 'coverage']);

/** Recursively lists files (not following symlinks). Returns absolute paths. */
export function walkFiles(dir: string): string[] {
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return [];
  }
  const out: string[] = [];
  for (const name of entries) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    const st = lstatSync(full);
    if (st.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}
