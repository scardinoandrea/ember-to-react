// Serves site/dist at the production URL inside Playwright, so the real path-scoped CSP applies
// (architecture 7.3). Every other request is aborted and recorded.
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { BrowserContext } from '@playwright/test';

export const ORIGIN = 'https://scardinoandrea.github.io';
export const BASE = '/ember-to-react/';
export const SITE = `${ORIGIN}${BASE}`;
const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

async function isFile(p: string): Promise<boolean> {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
}

export interface Served {
  foreign: string[];
}

export async function serveDist(context: BrowserContext): Promise<Served> {
  const served: Served = { foreign: [] };
  await context.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== ORIGIN || !url.pathname.startsWith(BASE)) {
      served.foreign.push(url.href);
      return route.abort('blockedbyclient');
    }
    const rel = decodeURIComponent(url.pathname.slice(BASE.length));
    let file = path.join(DIST, rel);
    if (!file.startsWith(DIST)) return route.abort();
    if (rel === '' || rel.endsWith('/')) file = path.join(file, 'index.html');
    if (await isFile(file)) {
      return route.fulfill({
        status: 200,
        body: await readFile(file),
        headers: { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' },
      });
    }
    return route.fulfill({
      status: 404,
      body: await readFile(path.join(DIST, '404.html')),
      headers: { 'content-type': TYPES['.html'] ?? 'text/html' },
    });
  });
  return served;
}
