// `pnpm content:validate` (architecture §6.2). Fails closed.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';
import {
  CONTAINER_DIRECTIVES,
  LEAF_DIRECTIVES,
  type MdNode,
  parsePage,
  textOf,
  visit,
} from './markdown.ts';
import { EXPECTED_PAGE_COUNT, PAGE_IDS, PRE_RELEASE_PLUGIN_VERSION } from './page-ids.ts';
import { paths } from './paths.ts';
import { resolveSamplePath, checkSampleRules, usesManualMemo, type Side } from './samples.ts';
import {
  ANCHOR_ID,
  type Frontmatter,
  frontmatterSchema,
  linkAllowlistSchema,
  navSchema,
  RESERVED_ANCHORS,
} from './schema.ts';

export interface Page {
  id: string;
  fm: Frontmatter;
  tree: MdNode;
  anchors: Set<string>;
}

const PAIR_ATTRS: Record<string, { required: string[]; optional: string[] }> = {
  pair: {
    required: ['id', 'title', 'react'],
    optional: ['ember', 'ember-hbs', 'ember-classic', 'ember-generator', 'ember-decorator'],
  },
  'pair-compiler': {
    required: ['id', 'title', 'react', 'react-compiler'],
    optional: ['ember', 'ember-hbs', 'ember-classic', 'ember-generator', 'ember-decorator'],
  },
};
const EMBER_PAIR_KEYS = [
  'ember',
  'ember-hbs',
  'ember-classic',
  'ember-generator',
  'ember-decorator',
];

function line(node: MdNode): string {
  return node.position ? `:${node.position.start.line}` : '';
}

function loadYaml(path: string, problems: string[]): unknown {
  if (!existsSync(path)) {
    problems.push(`${path}: missing`);
    return undefined;
  }
  try {
    return parseYaml(readFileSync(path, 'utf8'));
  } catch (e) {
    problems.push(`${path}: invalid YAML (${(e as Error).message})`);
    return undefined;
  }
}

/** Checks one ::pair / ::pair-compiler directive. Returns referenced React sample paths. */
function checkPair(file: string, node: MdNode, problems: string[]): string[] {
  const spec = PAIR_ATTRS[node.name ?? ''];
  if (!spec) return [];
  const attrs = node.attributes ?? {};
  for (const k of Object.keys(attrs))
    if (!spec.required.includes(k) && !spec.optional.includes(k))
      problems.push(`${file}${line(node)}: ::${node.name} unknown attribute "${k}"`);
  for (const k of spec.required)
    if (!attrs[k]) problems.push(`${file}${line(node)}: ::${node.name} missing "${k}"`);
  if (attrs.id && !ANCHOR_ID.test(attrs.id))
    problems.push(`${file}${line(node)}: ::${node.name} id "${attrs.id}" is not kebab-case`);
  if (!EMBER_PAIR_KEYS.some((k) => attrs[k]))
    problems.push(`${file}${line(node)}: ::${node.name} needs at least one Ember side`);

  const reactFiles: string[] = [];
  const check = (side: Side, value: string | null | undefined) => {
    if (!value) return;
    for (const part of value.split('+')) {
      const r = resolveSamplePath(side, part.trim());
      if (r.error) problems.push(`${file}${line(node)}: ${r.error}`);
      else if (side === 'react' && r.path) reactFiles.push(r.path);
    }
  };
  for (const k of EMBER_PAIR_KEYS) check('ember', attrs[k]);
  if (attrs['ember-hbs'] && !/\.hbs\s*\+\s*.+\.(ts|js)$/.test(attrs['ember-hbs']))
    problems.push(`${file}${line(node)}: ember-hbs must be "<file>.hbs+<file>.ts"`);
  check('react', attrs.react);
  check('react', attrs['react-compiler']);
  return node.name === 'pair' ? reactFiles : [];
}

export function validatePage(
  id: string,
  source: string,
  allowedDomains: Set<string>,
  navIds: Set<string>,
  problems: string[],
): Page | null {
  const file = `content/pages/${id}.md`;
  const { tree, frontmatter, frontmatterError } = parsePage(source);
  if (frontmatterError) {
    problems.push(`${file}: ${frontmatterError}`);
    return null;
  }
  const parsed = frontmatterSchema.safeParse(frontmatter);
  if (!parsed.success) {
    for (const i of parsed.error.issues)
      problems.push(`${file}: frontmatter ${i.path.join('.') || '(root)'} ${i.message}`);
    return null;
  }
  const fm = parsed.data;
  if (fm.id !== id) problems.push(`${file}: frontmatter id "${fm.id}" does not match file name`);

  const anchors = new Set<string>();
  const body = (tree.children ?? []).filter((n) => n.type !== 'yaml');
  let pairs = 0;
  let pairCompilers = 0;
  let gotchas = 0;
  const manualMemoPairs: string[] = [];

  visit(tree, (node, parent) => {
    switch (node.type) {
      case 'html':
        problems.push(`${file}${line(node)}: raw HTML is not allowed`);
        break;
      case 'image':
      case 'imageReference':
        problems.push(`${file}${line(node)}: images are not allowed in content`);
        break;
      case 'heading': {
        if (node.depth === 1)
          problems.push(`${file}${line(node)}: H1 comes from the title; use H2/H3`);
        if (node.depth === 2 || node.depth === 3) {
          const hid = node.data?.id;
          if (!hid)
            problems.push(
              `${file}${line(node)}: H${node.depth} "${textOf(node).trim()}" needs an explicit {#id}`,
            );
          else if (!ANCHOR_ID.test(hid))
            problems.push(`${file}${line(node)}: heading id "${hid}" is not kebab-case`);
          else if ((RESERVED_ANCHORS as readonly string[]).includes(hid) && hid !== 'code')
            problems.push(
              `${file}${line(node)}: heading id "${hid}" is reserved for the page template`,
            );
          else if (anchors.has(hid)) problems.push(`${file}${line(node)}: duplicate id "${hid}"`);
          else anchors.add(hid);
        }
        break;
      }
      case 'leafDirective':
        if (!LEAF_DIRECTIVES.has(node.name ?? ''))
          problems.push(`${file}${line(node)}: unknown directive ::${node.name}`);
        else {
          if (node.name === 'pair') pairs++;
          else pairCompilers++;
          const reactFiles = checkPair(file, node, problems);
          for (const f of reactFiles)
            if (usesManualMemo(readFileSync(f, 'utf8'))) manualMemoPairs.push(f);
          const pid = node.attributes?.id;
          if (pid) {
            const anchor = `code-${pid}`;
            if (anchors.has(anchor))
              problems.push(`${file}${line(node)}: duplicate pair id "${pid}"`);
            anchors.add(anchor);
          }
        }
        break;
      case 'containerDirective':
        if (!CONTAINER_DIRECTIVES.has(node.name ?? ''))
          problems.push(`${file}${line(node)}: unknown directive :::${node.name}`);
        if (node.name === 'gotchas') gotchas++;
        if (parent !== tree)
          problems.push(`${file}${line(node)}: :::${node.name} must be top level`);
        break;
      case 'textDirective':
        problems.push(
          `${file}${line(node)}: inline directive :${node.name} is not allowed (escape the colon?)`,
        );
        break;
      case 'link':
      case 'definition': {
        const url = node.url ?? '';
        if (url.startsWith('doc:')) {
          const [target, anchor] = url.slice(4).split('#');
          if (!target || !navIds.has(target))
            problems.push(`${file}${line(node)}: doc link to unknown page "${target}"`);
          else if (anchor !== undefined && !ANCHOR_ID.test(anchor))
            problems.push(`${file}${line(node)}: bad anchor in ${url}`);
        } else if (url.startsWith('https://')) {
          const host = new URL(url).hostname;
          if (!allowedDomains.has(host))
            problems.push(`${file}${line(node)}: domain not on link-allowlist: ${host}`);
        } else {
          problems.push(`${file}${line(node)}: only https: and doc: links are allowed (${url})`);
        }
        break;
      }
    }
  });

  for (const r of [...fm.refs.ember, ...fm.refs.react]) {
    const host = new URL(r.url).hostname;
    if (!allowedDomains.has(host))
      problems.push(`${file}: ref domain not on link-allowlist: ${host}`);
  }

  if (fm.status === 'stub') {
    if (body.length > 0)
      problems.push(`${file}: stub pages have frontmatter only (title + summary)`);
    return { id, fm, tree, anchors };
  }

  // Published pages.
  if (fm.refs.ember.length < 1 || fm.refs.react.length < 1)
    problems.push(`${file}: refs need at least one link per side`);
  if (gotchas !== 1)
    problems.push(`${file}: exactly one :::gotchas block required (found ${gotchas})`);

  if (fm.kind === 'concept') {
    if (fm.mapping.length < 1) problems.push(`${file}: mapping needs 1-6 rows`);
    if (pairs + pairCompilers < 1) problems.push(`${file}: at least one ::pair required`);
    if (!anchors.has('code')) problems.push(`${file}: a heading with {#code} is required`);
    for (const row of fm.mapping)
      if (!anchors.has(row.anchor))
        problems.push(`${file}: mapping anchor "${row.anchor}" does not exist on the page`);
    const first = body[0];
    const hasNo11 = body.some((n) => n.type === 'containerDirective' && n.name === 'no-1to1');
    if (fm.match === 'partial' || fm.match === 'none') {
      if (!(first?.type === 'containerDirective' && first.name === 'no-1to1'))
        problems.push(`${file}: match ${fm.match} pages must open with :::no-1to1`);
      else {
        const words = textOf(first).trim().split(/\s+/).length;
        if (words > 80)
          problems.push(`${file}: :::no-1to1 must be at most 80 words (has ${words})`);
        if (!/closest approach:/i.test(textOf(first)))
          problems.push(`${file}: :::no-1to1 must end with "closest approach: ..."`);
      }
    } else if (hasNo11) problems.push(`${file}: :::no-1to1 is only for partial/none pages`);
    if (manualMemoPairs.length > 0)
      problems.push(
        `${file}: React sample uses memo/useMemo/useCallback - use ::pair-compiler (${manualMemoPairs.length} pair(s))`,
      );
    if (pairCompilers > 0 && !fm.compiler)
      problems.push(`${file}: ::pair-compiler requires compiler: true`);
    if (fm.compiler && pairCompilers === 0)
      problems.push(`${file}: compiler: true requires a ::pair-compiler`);
  }
  return { id, fm, tree, anchors };
}

export interface ValidationReport {
  problems: string[];
  pages: Page[];
  stubs: number;
}

export function validateContent(pluginVersion = PRE_RELEASE_PLUGIN_VERSION): ValidationReport {
  const problems: string[] = [];

  const navRaw = loadYaml(paths.nav, problems);
  const nav = navSchema.safeParse(navRaw);
  if (!nav.success) {
    for (const i of nav.error.issues)
      problems.push(`content/nav.yaml: ${i.path.join('.')} ${i.message}`);
    return { problems, pages: [], stubs: 0 };
  }
  const allow = linkAllowlistSchema.safeParse(loadYaml(paths.linkAllowlist, problems));
  if (!allow.success) problems.push('content/link-allowlist.yaml: invalid');
  const allowedDomains = new Set(allow.success ? allow.data.domains : []);

  const navIds = nav.data.sections.flatMap((s) => s.pages);
  const seen = new Set<string>();
  for (const id of navIds) {
    if (seen.has(id)) problems.push(`content/nav.yaml: page "${id}" listed more than once`);
    seen.add(id);
  }
  const expected = new Set<string>(PAGE_IDS);
  for (const id of seen)
    if (!expected.has(id))
      problems.push(
        `content/nav.yaml: "${id}" is not one of the ${EXPECTED_PAGE_COUNT} v1 page-ids`,
      );
  for (const id of expected)
    if (!seen.has(id)) problems.push(`content/nav.yaml: missing page "${id}"`);
  if (navIds.length !== EXPECTED_PAGE_COUNT)
    problems.push(
      `content/nav.yaml: ${navIds.length} pages listed, expected ${EXPECTED_PAGE_COUNT}`,
    );
  const slugs = new Set<string>();
  for (const s of nav.data.sections) {
    if (slugs.has(s.slug)) problems.push(`content/nav.yaml: duplicate section slug "${s.slug}"`);
    slugs.add(s.slug);
  }

  const files = existsSync(paths.pages)
    ? readdirSync(paths.pages).filter((f) => f.endsWith('.md'))
    : [];
  for (const f of files)
    if (!seen.has(f.replace(/\.md$/, '')))
      problems.push(`content/pages/${f}: not listed in nav.yaml`);

  const pages: Page[] = [];
  for (const id of seen) {
    const path = join(paths.pages, `${id}.md`);
    if (!existsSync(path)) {
      problems.push(`content/pages/${id}.md: missing`);
      continue;
    }
    const page = validatePage(id, readFileSync(path, 'utf8'), allowedDomains, seen, problems);
    if (page) pages.push(page);
  }

  // doc: link anchors into published pages must exist.
  const byId = new Map(pages.map((p) => [p.id, p]));
  const generated = new Set<string>(RESERVED_ANCHORS);
  for (const p of pages)
    visit(p.tree, (node) => {
      if ((node.type === 'link' || node.type === 'definition') && node.url?.startsWith('doc:')) {
        const [target, anchor] = node.url.slice(4).split('#');
        const t = target ? byId.get(target) : undefined;
        if (
          t &&
          t.fm.status === 'published' &&
          anchor &&
          !t.anchors.has(anchor) &&
          !generated.has(anchor)
        )
          problems.push(
            `content/pages/${p.id}.md: doc link anchor "${target}#${anchor}" does not exist`,
          );
      }
    });

  const stubs = pages.filter((p) => p.fm.status === 'stub').length;
  const [major] = pluginVersion.split('.').map(Number);
  if ((major ?? 0) >= 1 && stubs > 0)
    problems.push(`${stubs} stub page(s) remain but plugin version is ${pluginVersion}`);

  problems.push(...checkSampleRules());
  return { problems, pages, stubs };
}

export function runValidate(): number {
  const { problems, pages, stubs } = validateContent();
  for (const p of problems) console.error(p);
  console.log(
    `content:validate: ${pages.length} page(s) parsed (${pages.length - stubs} published, ${stubs} stub), ${problems.length} problem(s)`,
  );
  return problems.length === 0 ? 0 : 1;
}
