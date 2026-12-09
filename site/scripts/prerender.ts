// Prerender every route (architecture 3.2): render with the SSR bundle, write dist/<route>/index.html, 404.html
// and alias redirect stubs. Run after `vite build` and `vite build --ssr src/entry-server.tsx`.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

interface ServerEntry {
  render(route: string | null): Promise<{ html: string; status: number }>;
  titleFor(route: string | null): string;
  descriptionFor(route: string | null): string;
  manifest: { routes: string[]; aliases: Record<string, string> };
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const BASE = '/ember-to-react/';
const MARK = '<!--app-html-->';

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fill(template: string, html: string, title: string, description: string): string {
  if (!template.includes(MARK)) throw new Error(`template has no ${MARK}`);
  return template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeHtml(description)}" />`,
    )
    .replace(MARK, html);
}

async function main() {
  const entry = (await import(
    pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href
  )) as ServerEntry;
  const template = await readFile(path.join(dist, 'index.html'), 'utf8');
  const { routes, aliases } = entry.manifest;
  let count = 0;

  for (const route of routes) {
    if (!/^([a-z0-9-]+\/)*$/.test(route)) throw new Error(`unsafe route: ${route}`);
    const { html, status } = await entry.render(route);
    if (status !== 200) throw new Error(`route /${route} rendered status ${status}`);
    if (!html.includes('<h1')) throw new Error(`route /${route} has no <h1>`);
    const out = path.join(dist, route, 'index.html');
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, fill(template, html, entry.titleFor(route), entry.descriptionFor(route)));
    count++;
  }

  const nf = await entry.render(null);
  if (nf.status !== 404) throw new Error(`404 page rendered status ${nf.status}`);
  await writeFile(
    path.join(dist, '404.html'),
    fill(template, nf.html, entry.titleFor(null), entry.descriptionFor(null)),
  );

  for (const [from, to] of Object.entries(aliases)) {
    if (!/^([a-z0-9-]+\/)+$/.test(from) || !routes.includes(to))
      throw new Error(`bad alias ${from} -> ${to}`);
    const target = `${BASE}${to}`;
    const stub = template
      .replace(/<script type="module"[^>]*><\/script>/g, '')
      .replace(
        /<title>[^<]*<\/title>/,
        `<title>Moved</title>\n    <meta http-equiv="refresh" content="0; url=${target}" />`,
      )
      .replace(
        MARK,
        `<main id="main"><h1>Moved</h1><p><a href="${target}">This page moved here.</a></p></main>`,
      );
    const out = path.join(dist, from, 'index.html');
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, stub);
  }

  await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
  console.log(
    `prerendered ${count} routes + 404.html + ${Object.keys(aliases).length} alias stubs`,
  );
}

await main();
