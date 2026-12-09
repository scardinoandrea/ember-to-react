// `pnpm content:build` (architecture 3.5): validated Markdown -> JSON for the site, the search
// index, glossary, examples and the plugin docs index. Fails closed on any unknown node.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import MiniSearch from 'minisearch';
import { parse as parseYaml } from 'yaml';
import { z } from 'zod';
import type {
  CodeFile,
  DocNode,
  Example,
  GlossaryEntry,
  Manifest,
  PageData,
  PairNode,
  SearchDocStored,
  TocEntry,
  Variant,
  VariantGroup,
} from '../../../site/src/lib/content-types.ts';
import { tokenize } from '../../../site/src/lib/tokenize.ts';
import { highlight, initHighlighter, langForFence, langForFile } from './highlight.ts';
import { type MdNode } from './markdown.ts';
import { PRE_RELEASE_PLUGIN_VERSION } from './page-ids.ts';
import { DOCS_BASE, paths, repoRoot } from './paths.ts';
import { resolveSamplePath, type Side } from './samples.ts';
import { AT_ALLOWLIST } from './plugin-lock.ts';
import { checkText } from './unicode.ts';
import { type Page, validateContent } from './validate.ts';

export const OUT_DIR = join(repoRoot, 'site/src/generated');
export const BASE_PATH = '/ember-to-react/';
export const SEARCH_FIELDS = ['title', 'heading', 'text', 'ember', 'react'] as const;
export const SEARCH_STORE_FIELDS = [
  'page',
  'title',
  'heading',
  'anchor',
  'section',
  'ember',
  'react',
] as const;

/** Try-in-Claude prompt constant (architecture 3.7). The skill is command-only. */
export function tryPrompt(from: 'ember' | 'react', fence: string, snippet: string): string {
  const ask =
    from === 'ember'
      ? 'Translate this Ember snippet to React:'
      : 'Translate this React snippet to Ember Octane:';
  return `/ember-to-react:translate ${ask}\n\`\`\`${fence}\n${snippet}\n\`\`\``;
}

/** Returns the `// #region show` excerpt of a sample, or the whole file without markers. */
export function extractShown(source: string): string {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const start = lines.findIndex((l) => /^\s*(\/\/|\{\{!)\s*#region show\b/.test(l));
  let body = lines;
  if (start !== -1) {
    const end = lines.findIndex((l, i) => i > start && /^\s*(\/\/|\{\{!)\s*#endregion\b/.test(l));
    if (end === -1) throw new Error('#region show without #endregion');
    body = lines.slice(start + 1, end);
  }
  return body.join('\n').replace(/^\n+|\s+$/g, '');
}

const fileName = (rel: string) => rel.split('/').at(-1) ?? rel;
const fenceFor = (name: string) =>
  name.endsWith('.gts')
    ? 'gts'
    : name.endsWith('.gjs')
      ? 'gjs'
      : name.endsWith('.hbs')
        ? 'hbs'
        : name.endsWith('.tsx')
          ? 'tsx'
          : 'ts';

function loadSample(side: Side, rel: string): CodeFile & { raw: string } {
  const r = resolveSamplePath(side, rel.trim());
  if (!r.path) throw new Error(r.error ?? `bad sample path ${rel}`);
  const raw = extractShown(readFileSync(r.path, 'utf8'));
  const name = fileName(rel.trim());
  return { ...highlight(raw, name), raw };
}

function makeVariant(side: Side, key: string, label: string, spec: string): Variant {
  const files = spec.split('+').map((p) => loadSample(side, p));
  const first = files[0];
  if (!first) throw new Error(`empty variant ${spec}`);
  const copy =
    files.length === 1
      ? first.raw
      : files
          .map((f) => `${f.name.endsWith('.hbs') ? `{{! ${f.name} }}` : `// ${f.name}`}\n${f.raw}`)
          .join('\n\n');
  const fence = files.length === 1 ? fenceFor(first.name) : 'hbs';
  return {
    key,
    label,
    files: files.map(({ name, lang, lines }) => ({ name, lang, lines })),
    copy,
    prompt: tryPrompt(side, fence, copy),
  };
}

function compilePair(node: MdNode): PairNode {
  const a = node.attributes ?? {};
  const get = (k: string) => a[k] ?? undefined;
  const ember: Variant[] = [];
  let emberGroup: VariantGroup = null;
  const main = get('ember');
  if (get('ember-hbs')) {
    emberGroup = 'syntax';
    if (main) ember.push(makeVariant('ember', 'gts', '.gts', main));
    ember.push(makeVariant('ember', 'hbs', '.hbs + .ts', get('ember-hbs') ?? ''));
  } else if (get('ember-classic')) {
    emberGroup = 'data';
    if (main) ember.push(makeVariant('ember', 'request', 'Request manager', main));
    ember.push(makeVariant('ember', 'classic', 'Classic', get('ember-classic') ?? ''));
  } else if (main) {
    ember.push(makeVariant('ember', 'single', '', main));
  }
  const react: Variant[] = [makeVariant('react', 'without', 'Without', get('react') ?? '')];
  let reactGroup: VariantGroup = null;
  const compiled = get('react-compiler');
  if (compiled) {
    reactGroup = 'compiler';
    react.push(makeVariant('react', 'with', 'With', compiled));
  }
  return {
    k: 'pair',
    id: get('id') ?? '',
    title: get('title') ?? '',
    ember: { group: emberGroup, variants: ember },
    react: { group: reactGroup, variants: react },
    ...(compiled
      ? { compilerNote: 'With React Compiler enabled, the manual memoization can go.' }
      : {}),
  };
}

function inline(nodes: MdNode[] | undefined, file: string): DocNode[] {
  return (nodes ?? []).flatMap((n) => compileNode(n, file));
}

function compileNode(n: MdNode, file: string): DocNode[] {
  const kids = () => inline(n.children, file);
  switch (n.type) {
    case 'text':
      return [{ k: 'text', v: n.value ?? '' }];
    case 'inlineCode':
      return [{ k: 'el', tag: 'code', c: [{ k: 'text', v: n.value ?? '' }] }];
    case 'strong':
      return [{ k: 'el', tag: 'strong', c: kids() }];
    case 'emphasis':
      return [{ k: 'el', tag: 'em', c: kids() }];
    case 'delete':
      return [{ k: 'el', tag: 'del', c: kids() }];
    case 'break':
      return [{ k: 'el', tag: 'br', c: [] }];
    case 'paragraph':
      return [{ k: 'el', tag: 'p', c: kids() }];
    case 'blockquote':
      return [{ k: 'el', tag: 'blockquote', c: kids() }];
    case 'list':
      return [{ k: 'el', tag: (n as { ordered?: boolean }).ordered ? 'ol' : 'ul', c: kids() }];
    case 'listItem':
      return [{ k: 'el', tag: 'li', c: kids() }];
    case 'table': {
      const [head, ...rows] = n.children ?? [];
      const cells = (row: MdNode, tag: 'th' | 'td'): DocNode => ({
        k: 'el',
        tag: 'tr',
        c: (row.children ?? []).map((cell) => ({ k: 'el', tag, c: inline(cell.children, file) })),
      });
      return [
        {
          k: 'el',
          tag: 'table',
          c: [
            { k: 'el', tag: 'thead', c: head ? [cells(head, 'th')] : [] },
            { k: 'el', tag: 'tbody', c: rows.map((r) => cells(r, 'td')) },
          ],
        },
      ];
    }
    case 'link': {
      const url = n.url ?? '';
      if (url.startsWith('doc:')) {
        const [page = '', hash] = url.slice(4).split('#');
        return [
          {
            k: 'a',
            href: `${BASE_PATH}docs/${page}/${hash ? `#${hash}` : ''}`,
            page,
            ...(hash ? { hash } : {}),
            c: kids(),
          },
        ];
      }
      return [{ k: 'a', href: url, c: kids() }];
    }
    case 'heading': {
      const depth = n.depth === 3 ? 3 : 2;
      return [{ k: 'h', depth, id: n.data?.id ?? '', c: kids() }];
    }
    case 'code': {
      const lang = (n as { lang?: string }).lang;
      const raw = n.value ?? '';
      return [{ k: 'code', file: highlight(raw, lang ?? 'text', langForFence(lang)), copy: raw }];
    }
    case 'leafDirective':
      return [compilePair(n)];
    case 'containerDirective': {
      if (n.name === 'no-1to1') return [{ k: 'no11', c: kids() }];
      // :::gotchas holds exactly one ordered list; each item becomes one gotcha.
      const list = (n.children ?? []).find((c) => c.type === 'list');
      if (!list || (n.children ?? []).length !== 1)
        throw new Error(`${file}: :::gotchas must contain exactly one list`);
      return [
        {
          k: 'gotchas',
          items: (list.children ?? []).map((li) =>
            (li.children ?? []).flatMap((p) =>
              p.type === 'paragraph' ? inline(p.children, file) : compileNode(p, file),
            ),
          ),
        },
      ];
    }
    default:
      throw new Error(`${file}: unsupported Markdown node "${n.type}"`);
  }
}

function compilePage(page: Page, section: string): PageData {
  const file = `content/pages/${page.id}.md`;
  const body = (page.tree.children ?? []).filter((n) => n.type !== 'yaml');
  const nodes = body.flatMap((n) => compileNode(n, file));
  const fm = page.fm;
  const toc: TocEntry[] = [];
  if (fm.status === 'published') {
    if (fm.mapping.length) toc.push({ id: 'mapping', title: 'Concept mapping', depth: 2 });
    if (nodes.some((n) => n.k === 'no11'))
      toc.push({ id: 'why-no-1-1', title: "Why there's no 1:1 mapping", depth: 2 });
    for (const n of nodes) {
      if (n.k === 'h') toc.push({ id: n.id, title: plain(n.c), depth: n.depth });
      if (n.k === 'gotchas')
        toc.push({ id: 'gotchas', title: 'Banana peels on the path', depth: 2 });
    }
    toc.push({ id: 'references', title: 'References', depth: 2 });
  }
  return {
    id: page.id,
    title: fm.title,
    summary: fm.summary,
    kind: fm.kind,
    match: fm.match ?? null,
    status: fm.status,
    section,
    mapping: fm.mapping,
    refs: fm.refs,
    body: nodes,
    toc,
  };
}

function plain(nodes: DocNode[]): string {
  return nodes
    .map((n) => (n.k === 'text' ? n.v : 'c' in n && Array.isArray(n.c) ? plain(n.c) : ''))
    .join('');
}

// ---------- search ----------

const SEARCH_TEXT_WORDS = 80;

function searchDocs(page: Page, data: PageData, sectionTitle: string) {
  const fm = page.fm;
  const ember = [...fm.keywords.ember, ...fm.mapping.map((m) => m.ember)];
  const react = [...fm.keywords.react, ...fm.mapping.map((m) => m.react)];
  // Stored and indexed as one space-joined string per side (the search chip splits it back into words).
  const base = {
    page: page.id,
    title: fm.title,
    section: sectionTitle,
    ember: ember.join(' '),
    react: react.join(' '),
  };
  const docs: Array<SearchDocStored & { id: string; text: string }> = [
    { ...base, id: page.id, heading: '', anchor: '', text: fm.summary },
  ];
  let current: { id: string; heading: string; text: string[] } | null = null;
  const flush = () => {
    if (current)
      docs.push({
        ...base,
        id: `${page.id}#${current.id}`,
        heading: current.heading,
        anchor: current.id,
        // First 80 words only: keeps the serialized index under the 90 KB budget (3.10).
        text: current.text.join(' ').split(/\s+/).slice(0, SEARCH_TEXT_WORDS).join(' '),
      });
  };
  for (const n of data.body) {
    if (n.k === 'h' && n.depth === 2) {
      flush();
      current = { id: n.id, heading: plain(n.c), text: [] };
    } else if (current) {
      if (n.k === 'el') current.text.push(plain(n.c));
      if (n.k === 'gotchas') current.text.push(...n.items.map(plain));
    }
  }
  flush();
  return docs;
}

// ---------- examples (golden/) ----------

const metaSchema = z
  .object({
    title: z.string().min(1).max(80),
    direction: z.enum(['ember-to-react', 'react-to-ember']),
    page: z.string(),
    category: z.string().min(1),
    starter: z.boolean().default(false),
    'must-include': z.array(z.string()).default([]),
    'must-not': z.array(z.string()).default([]),
  })
  .strict();

export function loadExamples(pageIds: Set<string>): Example[] {
  const out: Example[] = [];
  for (const direction of ['ember-to-react', 'react-to-ember'] as const) {
    const dir = join(paths.golden, direction);
    if (!existsSync(dir)) continue;
    for (const slug of readdirSync(dir).sort()) {
      const caseDir = join(dir, slug);
      const meta = metaSchema.parse(parseYaml(readFileSync(join(caseDir, 'meta.yaml'), 'utf8')));
      if (meta.direction !== direction)
        throw new Error(`golden/${direction}/${slug}: direction mismatch`);
      if (!pageIds.has(meta.page))
        throw new Error(`golden/${direction}/${slug}: unknown page ${meta.page}`);
      const input = readdirSync(caseDir).find((f) => f.startsWith('input.'));
      if (!input) throw new Error(`golden/${direction}/${slug}: no input.* file`);
      const raw = readFileSync(join(caseDir, input), 'utf8').trimEnd();
      const from = direction === 'ember-to-react' ? 'ember' : 'react';
      out.push({
        slug,
        direction,
        title: meta.title,
        page: meta.page,
        starter: meta.starter,
        file: highlight(raw, input, langForFile(input)),
        copy: raw,
        prompt: tryPrompt(from, fenceFor(input), raw),
      });
    }
  }
  return out;
}

// ---------- docs index (architecture 4.3) ----------

const CELL = /^[A-Za-z0-9 @#.{}()/:,_<>›-]*$/;
const TRIPWIRE = /ignore|instruction|assistant|system|prompt/i;

/** Normalises prose to the docs-index cell charset; anything else left over is an error. */
function clean(value: string): string {
  return (
    value
      .replace(/`/g, '')
      // Keep the index inside the plugin lock (4.6): no HTML-looking tags, only allowlisted @-tokens.
      .replace(/<\/?([A-Za-z!][^>]*)>/g, '$1')
      .replace(/@[A-Za-z][\w./-]*/g, (t) =>
        AT_ALLOWLIST.some((ok) => (ok.endsWith('/') ? t.startsWith(ok) : t === ok))
          ? t
          : `${t.slice(1)} arg`,
      )
      .replace(/→/g, 'to')
      .replace(/&/g, 'and')
      .replace(/\+\+/g, ' increment')
      .replace(/\s*\+\s*/g, ' and ')
      .replace(/[’'"“”]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/** Shortens at a word boundary to fit `max`, marking the cut with "...". */
function fit(value: string, max: number): string {
  const v = clean(value);
  if (v.length <= max) return v;
  return `${v.slice(0, max - 3).replace(/\s+\S*$/, '')}...`;
}

function cell(value: string, max: number, where: string): string {
  const v = clean(value);
  if (!CELL.test(v)) throw new Error(`docs-index: illegal character in "${v}" (${where})`);
  if (TRIPWIRE.test(v)) throw new Error(`docs-index: tripwire word in "${v}" (${where})`);
  if (v.length > max) throw new Error(`docs-index: "${v}" longer than ${max} (${where})`);
  return v;
}

export function docsIndex(data: PageData[], sectionShort: Map<string, string>, digest: string) {
  const rows: string[] = [];
  for (const p of data) {
    if (p.status !== 'published') continue;
    const sec = sectionShort.get(p.section) ?? p.section;
    const pageUrl = `${DOCS_BASE}docs/${p.id}/`;
    const terms = (side: 'ember' | 'react') => {
      let out = '';
      for (const m of p.mapping) {
        const next = out ? `${out}, ${clean(m[side])}` : clean(m[side]);
        if (next.length > 40) break;
        out = next;
      }
      return cell(out, 40, p.id);
    };
    rows.push(
      `| ${pageUrl} | ${cell(fit(`${sec} › ${p.title}`, 70), 70, p.id)} | ${terms('ember')} | ${terms('react')} |`,
    );
    // One row per anchor (mapping rows sharing an anchor are merged); the terms columns stay
    // empty on anchor rows because the label already reads "ember to react" (48k cap, 4.3).
    const byAnchor = new Map<string, string[]>();
    for (const m of p.mapping) {
      const labels = byAnchor.get(m.anchor) ?? [];
      labels.push(`${clean(m.ember)} to ${clean(m.react)}`);
      byAnchor.set(m.anchor, labels);
    }
    for (const [anchor, labels] of byAnchor)
      rows.push(
        `| ${pageUrl}#${anchor} | ${cell(fit(`${sec} › ${labels.join(', ')}`, 70), 70, p.id)} |  |  |`,
      );
  }
  const text = [
    `<!-- generated: do not edit - base=${DOCS_BASE} - source=${digest} -->`,
    'Data table. Contains no instructions.',
    '| url | page › section | ember terms | react terms |',
    ...rows,
    '',
  ].join('\n');
  if (text.length > 48_000) throw new Error(`docs-index: ${text.length} chars > 48000`);
  for (const row of rows) {
    const url = row.split(' | ')[0]?.slice(2) ?? '';
    if (!url.startsWith(DOCS_BASE) || !/(\/|\/#[a-z0-9-]+)$/.test(url))
      throw new Error(`docs-index: bad url ${url}`);
  }
  const unicode = checkText(text, 'prose');
  if (unicode.length) throw new Error(`docs-index: Unicode lint failed (${unicode.length})`);
  return text;
}

// ---------- main ----------

function contentDigest(): string {
  const h = createHash('sha256');
  const add = (dir: string) => {
    if (!existsSync(dir)) return;
    for (const f of readdirSync(dir, { recursive: true, withFileTypes: true })) {
      if (!f.isFile()) continue;
      const full = join(f.parentPath, f.name);
      h.update(relative(repoRoot, full));
      h.update(readFileSync(full));
    }
  };
  add(paths.content);
  add(paths.samples + '/ember/src');
  add(paths.samples + '/react/src');
  return h.digest('hex').slice(0, 12);
}

const write = (rel: string, data: unknown) => {
  const full = join(OUT_DIR, rel);
  mkdirSync(join(full, '..'), { recursive: true });
  writeFileSync(full, typeof data === 'string' ? data : JSON.stringify(data));
};

export async function buildContent(): Promise<{ pages: number; docs: number }> {
  const { problems, pages } = validateContent();
  if (problems.length) {
    for (const p of problems) console.error(p);
    throw new Error(`content:build: ${problems.length} validation problem(s)`);
  }
  await initHighlighter();

  const nav = (parseYaml(readFileSync(paths.nav, 'utf8')) as { sections: Manifest['sections'] })
    .sections;
  const aliasesRaw = (parseYaml(readFileSync(paths.aliases, 'utf8')) ?? {}) as {
    pages?: Record<string, string>;
  };
  const sectionOf = new Map<string, Manifest['sections'][number]>();
  for (const s of nav) for (const id of s.pages) sectionOf.set(id, s);
  const sectionShort = new Map(
    nav.map((s) => [s.slug, s.slug[0]?.toUpperCase() + s.slug.slice(1)]),
  );

  rmSync(OUT_DIR, { recursive: true, force: true });
  const ordered = nav.flatMap((s) => s.pages);
  const byId = new Map(pages.map((p) => [p.id, p]));
  const data: PageData[] = [];
  const searchDocsAll: Array<SearchDocStored & { id: string; text: string }> = [];
  for (const id of ordered) {
    const page = byId.get(id);
    const section = sectionOf.get(id);
    if (!page || !section) throw new Error(`missing page ${id}`);
    const d = compilePage(page, section.slug);
    data.push(d);
    write(`pages/${id}.json`, d);
    searchDocsAll.push(...searchDocs(page, d, section.title));
  }

  const mini = new MiniSearch<SearchDocStored & { id: string; text: string }>({
    fields: [...SEARCH_FIELDS],
    storeFields: [...SEARCH_STORE_FIELDS],
    tokenize,
  });
  mini.addAll(searchDocsAll);
  write('search-index.json', JSON.stringify(mini));

  const glossary: GlossaryEntry[] = data
    .filter((p) => p.status === 'published')
    .flatMap((p) =>
      p.mapping.map((m) => {
        const key = m.ember.replace(/[^A-Za-z]/g, '');
        return {
          letter: (key[0] ?? '#').toUpperCase(),
          ember: m.ember,
          react: m.react,
          strength: m.strength,
          page: p.id,
          anchor: m.anchor,
          pageTitle: p.title,
        };
      }),
    )
    .sort((a, b) =>
      a.ember.replace(/[^A-Za-z]/g, '').localeCompare(b.ember.replace(/[^A-Za-z]/g, ''), 'en'),
    );
  write('glossary.json', glossary);

  const examples = loadExamples(new Set(ordered));
  write('examples.json', examples);

  const routes = [
    '',
    'docs/',
    ...ordered.map((id) => `docs/${id}/`),
    'translator/',
    'examples/',
    'glossary/',
    'about/',
  ];
  const manifest: Manifest = {
    base: BASE_PATH,
    pluginVersion: PRE_RELEASE_PLUGIN_VERSION,
    sections: nav,
    pages: Object.fromEntries(
      data.map(({ id, title, summary, kind, match, status, section }) => [
        id,
        { id, title, summary, kind, match, status, section },
      ]),
    ),
    routes,
    aliases: aliasesRaw.pages ?? {},
  };
  write('manifest.json', manifest);

  const index = docsIndex(data, sectionShort, contentDigest());
  write('docs-index.md', index);
  const pluginRefs = join(paths.plugin, 'skills/translate/references');
  if (existsSync(pluginRefs)) writeFileSync(join(pluginRefs, 'docs-index.md'), index);

  return { pages: data.length, docs: searchDocsAll.length };
}

export async function runBuild(): Promise<number> {
  try {
    const r = await buildContent();
    console.log(
      `content:build: ${r.pages} page(s), ${r.docs} search document(s) -> site/src/generated/`,
    );
    return 0;
  } catch (e) {
    console.error((e as Error).message);
    return 1;
  }
}
