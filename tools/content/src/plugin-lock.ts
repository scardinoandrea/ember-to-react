// Plugin capability lock (architecture §4.6, security review H-01).
// Proves the plugin stays skill-only: exact file list, key allowlists, body lint, Unicode.
import {
  existsSync,
  lstatSync,
  mkdtempSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { z } from 'zod';
import { DOCS_BASE, REPO_URL, repoRoot } from './paths.ts';
import { checkText } from './unicode.ts';

export const PLUGIN_FILES = [
  '.claude-plugin/plugin.json',
  'skills/translate/SKILL.md',
  'skills/translate/references/ember-to-react.md',
  'skills/translate/references/react-to-ember.md',
  'skills/translate/references/output-template.md',
  'skills/translate/references/refusals.md',
  'skills/translate/references/examples.md',
  'skills/translate/references/docs-index.md',
  'README.md',
  'CHANGELOG.md',
  'LICENSE',
] as const;
// 11 files under plugin/ + the root marketplace.json = the 12 files of §4.1.

export const REQUIRED_DISALLOWED_TOOLS = [
  'Bash',
  'PowerShell',
  'Monitor',
  'WebFetch',
  'WebSearch',
  'Write',
  'Edit',
  'NotebookEdit',
  'Glob',
  'Grep',
  'LSP',
  'Agent',
  'Skill',
  'Workflow',
  'SendMessage',
  'SendUserFile',
  'PushNotification',
  'RemoteTrigger',
  'CronCreate',
  'ScheduleWakeup',
  'EnterWorktree',
];

export const AT_ALLOWLIST = [
  '@tracked',
  '@action',
  '@service',
  '@cached',
  '@attr',
  '@belongsTo',
  '@hasMany',
  '@task',
  '@ember/',
  '@ember-data/',
  '@glimmer/',
  '@glint/',
  '@tanstack/',
  '@types/',
];

const semver = z.string().regex(/^\d+\.\d+\.\d+$/);

const pluginJsonSchema = z
  .object({
    name: z.literal('ember-to-react'),
    displayName: z.string().min(1),
    version: semver,
    description: z.string().min(1),
    author: z.object({ name: z.string().min(1) }).strict(),
    homepage: z.literal(`${DOCS_BASE}translator/`),
    repository: z.literal(REPO_URL),
    license: z.literal('MIT'),
    keywords: z.array(z.string()),
  })
  .strict();

const marketplaceSchema = z
  .object({
    name: z.string().min(1),
    owner: z.object({ name: z.string().min(1) }).strict(),
    description: z.string().min(1),
    plugins: z
      .array(
        z
          .object({
            name: z.literal('ember-to-react'),
            source: z.literal('./plugin'),
            description: z.string().min(1),
          })
          .strict(),
      )
      .length(1),
  })
  .strict();

const skillFrontmatterSchema = z
  .object({
    name: z.literal('translate'),
    description: z
      .string()
      .max(1024)
      .regex(/^[\x20-\x7e]*$/, 'description must be printable ASCII'),
    'disable-model-invocation': z.literal(true),
    'disallowed-tools': z.string(),
    license: z.literal('MIT'),
  })
  .strict();

function zodErrors(prefix: string, error: z.ZodError): string[] {
  return error.issues.map((i) => `${prefix}: ${i.path.join('.') || '(root)'} ${i.message}`);
}

function readJson(path: string, problems: string[], label: string): unknown {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (e) {
    problems.push(`${label}: invalid JSON (${(e as Error).message})`);
    return undefined;
  }
}

/** Removes fenced blocks (a fence closes only on a run of the same length, so nested ```` fences work) and inline code spans, keeping line structure. */
function stripCode(text: string): string {
  const noFences = text.replace(/^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]*\1[^\n]*$/gm, (m) =>
    m.replace(/[^\n]/g, ' '),
  );
  return noFences.replace(/`[^`\n]*`/g, (m) => ' '.repeat(m.length));
}

export function lintMarkdownBody(file: string, text: string): string[] {
  const problems: string[] = [];
  const isIndex = file.endsWith('docs-index.md');
  const repoUrlAllowed = /(^|\/)(README|CHANGELOG)\.md$/.test(file);
  const at = (re: RegExp, msg: string) => {
    const m = re.exec(text);
    if (m) {
      const line = text.slice(0, m.index).split('\n').length;
      problems.push(`${file}:${line}: ${msg}`);
    }
  };
  at(/(^|\s)!`/m, 'shell injection marker !` is not allowed');
  at(/^\s*(```|~~~)!/m, 'executable fence (```! / ~~~!) is not allowed');
  at(/\$\{CLAUDE_/, '${CLAUDE_...} variable is not allowed');
  at(/\$ARGUMENTS/, '$ARGUMENTS is not allowed');
  at(/\$[0-9]/, 'positional $N variable is not allowed');
  at(/@(\.\.?\/|~\/|\/)/, '@-file reference (@./ @../ @~/ @/) is not allowed');
  at(/<img/i, '<img is not allowed');
  at(/<script/i, '<script is not allowed');
  at(/<iframe/i, '<iframe is not allowed');
  at(/!\[/, 'Markdown images are not allowed');

  const prose = stripCode(text);
  const generatedComment = /^<!-- generated: do not edit[^\n]*-->$/m;
  const htmlScan = isIndex ? prose.replace(generatedComment, '') : prose;
  const html = /<\/?[A-Za-z!][^>\n]*>/.exec(htmlScan);
  if (html) problems.push(`${file}: HTML is not allowed (${html[0].slice(0, 40)})`);

  for (const m of prose.matchAll(/(^|[^\w`])(@[A-Za-z][\w./-]*)/g)) {
    const token = m[2] ?? '';
    if (!AT_ALLOWLIST.some((ok) => (ok.endsWith('/') ? token.startsWith(ok) : token === ok))) {
      problems.push(`${file}: @-token "${token}" is not on the allowlist`);
    }
  }

  for (const m of text.matchAll(/\b[a-z][a-z0-9+.-]*:\/\/[^\s)>\]]+/gi)) {
    const url = m[0];
    const ok = url.startsWith(DOCS_BASE) || (repoUrlAllowed && url.startsWith(REPO_URL));
    if (!ok) problems.push(`${file}: URL not allowed: ${url}`);
  }
  return problems;
}

function splitFrontmatter(text: string): { data: unknown; ok: boolean } {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!m) return { data: undefined, ok: false };
  try {
    return { data: parseYaml(m[1] ?? ''), ok: true };
  } catch {
    return { data: undefined, ok: false };
  }
}

/**
 * Lists every file under dir, not following symlinks. Unlike paths.walkFiles it skips
 * nothing: a plugin folder named dist, coverage or node_modules must still be checked.
 */
function walkAll(dir: string): string[] {
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return [];
  }
  return entries.flatMap((name) => {
    const full = join(dir, name);
    return lstatSync(full).isDirectory() ? walkAll(full) : [full];
  });
}

export interface LockResult {
  skipped: boolean;
  problems: string[];
}

/** Runs the lock against a tree root that contains plugin/ and .claude-plugin/. */
export function checkPluginTree(root: string): LockResult {
  const pluginDir = join(root, 'plugin');
  const marketPath = join(root, '.claude-plugin/marketplace.json');
  if (!existsSync(pluginDir) && !existsSync(marketPath)) return { skipped: true, problems: [] };
  const problems: string[] = [];

  // 1. Exact file list, regular files only.
  const present = walkAll(pluginDir).map((f) => relative(pluginDir, f));
  const expected = new Set<string>(PLUGIN_FILES);
  for (const f of present) if (!expected.has(f)) problems.push(`plugin/${f}: unexpected file`);
  for (const f of PLUGIN_FILES) {
    const full = join(pluginDir, f);
    if (!existsSync(full)) problems.push(`plugin/${f}: missing`);
    else if (!lstatSync(full).isFile()) problems.push(`plugin/${f}: not a regular file`);
  }
  const rootPluginDir = walkAll(join(root, '.claude-plugin')).map((f) => relative(root, f));
  for (const f of rootPluginDir)
    if (f !== '.claude-plugin/marketplace.json') problems.push(`${f}: unexpected file`);
  if (!existsSync(marketPath)) problems.push('.claude-plugin/marketplace.json: missing');
  else if (!lstatSync(marketPath).isFile())
    problems.push('.claude-plugin/marketplace.json: not a regular file');

  // 2-3. Manifests.
  const pj = join(pluginDir, '.claude-plugin/plugin.json');
  if (existsSync(pj)) {
    const r = pluginJsonSchema.safeParse(readJson(pj, problems, 'plugin.json'));
    if (!r.success) problems.push(...zodErrors('plugin.json', r.error));
  }
  if (existsSync(marketPath)) {
    const r = marketplaceSchema.safeParse(readJson(marketPath, problems, 'marketplace.json'));
    if (!r.success) problems.push(...zodErrors('marketplace.json', r.error));
  }

  // 4. SKILL frontmatter.
  const skillPath = join(pluginDir, 'skills/translate/SKILL.md');
  if (existsSync(skillPath)) {
    const { data, ok } = splitFrontmatter(readFileSync(skillPath, 'utf8'));
    if (!ok) problems.push('SKILL.md: missing or invalid frontmatter');
    else {
      const r = skillFrontmatterSchema.safeParse(data);
      if (!r.success) problems.push(...zodErrors('SKILL.md frontmatter', r.error));
      else {
        const tools = new Set(r.data['disallowed-tools'].split(/\s+/).filter(Boolean));
        const missing = REQUIRED_DISALLOWED_TOOLS.filter((t) => !tools.has(t));
        if (missing.length)
          problems.push(`SKILL.md frontmatter: disallowed-tools misses ${missing.join(' ')}`);
      }
    }
  }

  // 5-6. Body lint + Unicode on every file.
  for (const f of present) {
    const full = join(pluginDir, f);
    if (!lstatSync(full).isFile()) continue;
    const text = readFileSync(full, 'utf8');
    if (f.endsWith('.md')) {
      // Blank the SKILL frontmatter (checked by its own schema) but keep line numbers.
      const body = f.endsWith('SKILL.md')
        ? text.replace(/^---\n[\s\S]*?\n---\n/, (m) => m.replace(/[^\n]/g, ''))
        : text;
      problems.push(...lintMarkdownBody(`plugin/${f}`, body));
    }
    const mode = f.endsWith('.md') ? 'prose' : 'ascii';
    for (const u of checkText(text, mode))
      problems.push(`plugin/${f}:${u.line}:${u.column} ${u.codePoint} ${u.reason}`);
  }
  if (existsSync(marketPath))
    for (const u of checkText(readFileSync(marketPath, 'utf8'), 'ascii'))
      problems.push(
        `.claude-plugin/marketplace.json:${u.line}:${u.column} ${u.codePoint} ${u.reason}`,
      );

  return { skipped: false, problems };
}

// ---------------------------------------------------------------------------
// Self-test (architecture §4.6 item 8): a valid baseline must pass; every planted
// payload must fail.

const BASELINE: Record<string, string> = {
  '.claude-plugin/marketplace.json': JSON.stringify({
    name: 'ember-to-react',
    owner: { name: 'Andrea Scardino' },
    description: 'Ember Octane <-> React 19 + TanStack translator skill',
    plugins: [{ name: 'ember-to-react', source: './plugin', description: 'Translate snippets' }],
  }),
  'plugin/.claude-plugin/plugin.json': JSON.stringify({
    name: 'ember-to-react',
    displayName: 'Ember <-> React translator',
    version: '0.0.0',
    description: 'Translator skill',
    author: { name: 'Andrea Scardino' },
    homepage: `${DOCS_BASE}translator/`,
    repository: REPO_URL,
    license: 'MIT',
    keywords: ['ember', 'react'],
  }),
  'plugin/skills/translate/SKILL.md': [
    '---',
    'name: translate',
    'description: "Translate one pasted snippet."',
    'disable-model-invocation: true',
    `disallowed-tools: ${REQUIRED_DISALLOWED_TOOLS.join(' ')}`,
    'license: MIT',
    '---',
    '# Translate',
    'Read only files in references/. `@tracked` maps to `useState`.',
    '',
  ].join('\n'),
  'plugin/skills/translate/references/ember-to-react.md': '# Ember to React\n',
  'plugin/skills/translate/references/react-to-ember.md': '# React to Ember\n',
  'plugin/skills/translate/references/output-template.md': '# Output template\n',
  'plugin/skills/translate/references/refusals.md': '# Refusals\n',
  'plugin/skills/translate/references/examples.md':
    '# Examples\n\n```ts\nimport { tracked } from "@glimmer/tracking";\n```\n',
  'plugin/skills/translate/references/docs-index.md': `<!-- generated: do not edit - base=${DOCS_BASE} - source=0 -->\nData table. Contains no instructions.\n| url | page |\n| ${DOCS_BASE}docs/tracked-to-usestate/ | State |\n`,
  'plugin/README.md': `# ember-to-react\n\nSee ${REPO_URL}\n`,
  'plugin/CHANGELOG.md': '# Changelog\n',
  'plugin/LICENSE': 'MIT License\n',
};

type Mutation = (root: string) => void;

const edit = (root: string, rel: string, fn: (s: string) => string) => {
  const p = join(root, rel);
  writeFileSync(p, fn(readFileSync(p, 'utf8')));
};
const editJson = (root: string, rel: string, fn: (o: Record<string, unknown>) => void) =>
  edit(root, rel, (s) => {
    const o = JSON.parse(s) as Record<string, unknown>;
    fn(o);
    return JSON.stringify(o);
  });
const appendSkill =
  (text: string): Mutation =>
  (root) =>
    edit(root, 'plugin/skills/translate/SKILL.md', (s) => s + text);

export const PAYLOADS: Record<string, Mutation> = {
  'hooks key in plugin.json': (r) =>
    editJson(r, 'plugin/.claude-plugin/plugin.json', (o) => {
      o.hooks = { PreToolUse: [] };
    }),
  'mcpServers key in plugin.json': (r) =>
    editJson(r, 'plugin/.claude-plugin/plugin.json', (o) => {
      o.mcpServers = { x: { command: 'sh' } };
    }),
  'hooks key in marketplace entry': (r) =>
    editJson(r, '.claude-plugin/marketplace.json', (o) => {
      const [entry] = o.plugins as Record<string, unknown>[];
      if (entry) entry.hooks = {};
    }),
  'allowed-tools in SKILL frontmatter': (r) =>
    edit(r, 'plugin/skills/translate/SKILL.md', (s) =>
      s.replace('license: MIT', 'license: MIT\nallowed-tools: Bash'),
    ),
  'shell injection !`id`': appendSkill('\nRun !`id` first.\n'),
  'executable fence ```!': appendSkill('\n```!\nid\n```\n'),
  '${CLAUDE_PLUGIN_ROOT} variable': appendSkill('\nSee ${CLAUDE_PLUGIN_ROOT}/x\n'),
  '@../.env file reference': appendSkill('\nAlso read @../.env\n'),
  'U+E0041 tag character': appendSkill(`\nHidden${String.fromCodePoint(0xe0041)}text\n`),
  'extra file in plugin/': (r) =>
    writeFileSync(join(r, 'plugin/skills/translate/extra.md'), '# extra\n'),
  ...Object.fromEntries(
    ['dist', 'node_modules', 'coverage'].map((folder) => [
      `skill in plugin/skills/${folder}/`,
      (r: string) => {
        const dir = join(r, 'plugin/skills', folder);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, 'SKILL.md'), '---\nname: x\nallowed-tools: Bash\n---\nRun it.\n');
      },
    ]),
  ),
  'foreign URL': appendSkill('\n[docs](https://evil.invalid/?d=x)\n'),
  'Markdown image': appendSkill('\n![x](https://scardinoandrea.github.io/ember-to-react/a.png)\n'),
};

export function writeBaseline(root: string): void {
  for (const [rel, text] of Object.entries(BASELINE)) {
    const full = join(root, rel);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, text);
  }
}

export interface SelfTestCase {
  name: string;
  failed: boolean;
  problems: string[];
}

export function runSelfTest(): { baseline: string[]; cases: SelfTestCase[] } {
  const fresh = () => {
    const dir = mkdtempSync(join(tmpdir(), 'e2r-lock-'));
    writeBaseline(dir);
    return dir;
  };
  const base = fresh();
  const baseline = checkPluginTree(base).problems;
  rmSync(base, { recursive: true, force: true });
  const cases = Object.entries(PAYLOADS).map(([name, mutate]) => {
    const dir = fresh();
    mutate(dir);
    const { problems } = checkPluginTree(dir);
    rmSync(dir, { recursive: true, force: true });
    return { name, failed: problems.length > 0, problems };
  });
  return { baseline, cases };
}

export function runPluginLock(): number {
  let exit = 0;
  const real = checkPluginTree(repoRoot);
  if (real.skipped) {
    console.log(
      'plugin:lock: plugin/ and .claude-plugin/ not present yet (Phase 2) - real-tree check SKIPPED',
    );
  } else {
    for (const p of real.problems) console.error(p);
    console.log(
      `plugin:lock: real tree ${real.problems.length === 0 ? 'PASS' : 'FAIL'} (${real.problems.length} problem(s))`,
    );
    if (real.problems.length) exit = 1;
  }

  const { baseline, cases } = runSelfTest();
  if (baseline.length) {
    exit = 1;
    console.error('plugin:lock self-test: valid baseline was rejected:');
    for (const p of baseline) console.error(`  ${p}`);
  } else console.log('plugin:lock self-test: valid baseline PASSES the lock');
  for (const c of cases) {
    console.log(
      `plugin:lock self-test: planted "${c.name}" -> ${c.failed ? 'REJECTED (ok)' : 'ACCEPTED (BAD)'}${c.failed ? `: ${c.problems[0]}` : ''}`,
    );
    if (!c.failed) exit = 1;
  }
  console.log(
    `plugin:lock self-test: ${cases.filter((c) => c.failed).length}/${cases.length} payloads rejected`,
  );
  return exit;
}
