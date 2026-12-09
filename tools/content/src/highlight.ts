// Build-time syntax highlighting (architecture 3.7): Shiki tokens mapped to the 8 code-theme
// classes of design 5.2. A private theme assigns one sentinel colour per class; no colour or
// inline style reaches the site.
import { createHighlighter, type HighlighterGeneric, type ThemeRegistration } from 'shiki';
import type { CodeFile, Tok } from '../../../site/src/lib/content-types.ts';

const CLASS_BY_SENTINEL: Record<string, string> = {
  '#000001': 'cm',
  '#000002': 'kw',
  '#000003': 'str',
  '#000004': 'fn',
  '#000005': 'tag',
  '#000006': 'num',
  '#000007': 'attr',
};

const theme: ThemeRegistration = {
  name: 'e2r-classes',
  type: 'light',
  colors: { 'editor.foreground': '#000000', 'editor.background': '#ffffff' },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#000001' } },
    {
      scope: [
        'keyword',
        'storage',
        'storage.type',
        'storage.modifier',
        'keyword.control',
        'keyword.operator.new',
        'keyword.operator.expression',
        'variable.language.this',
      ],
      settings: { foreground: '#000002' },
    },
    {
      scope: ['string', 'string.template', 'punctuation.definition.string'],
      settings: { foreground: '#000003' },
    },
    {
      scope: [
        'entity.name.function',
        'support.function',
        'meta.function-call entity.name.function',
      ],
      settings: { foreground: '#000004' },
    },
    {
      scope: ['entity.name.tag', 'support.class.component', 'meta.tag punctuation.definition.tag'],
      settings: { foreground: '#000005' },
    },
    {
      scope: ['constant.numeric', 'constant.language', 'constant.language.boolean'],
      settings: { foreground: '#000006' },
    },
    {
      scope: ['entity.other.attribute-name', 'meta.decorator', 'punctuation.decorator'],
      settings: { foreground: '#000007' },
    },
  ],
};

export const LANGS = ['tsx', 'typescript', 'handlebars', 'glimmer-ts', 'glimmer-js'] as const;
type Lang = (typeof LANGS)[number];

let highlighter: HighlighterGeneric<Lang, 'e2r-classes'> | undefined;

export async function initHighlighter(): Promise<void> {
  highlighter ??= (await createHighlighter({ themes: [theme], langs: [...LANGS] })) as never;
}

export function langForFile(name: string): Lang {
  if (name.endsWith('.gts')) return 'glimmer-ts';
  if (name.endsWith('.gjs')) return 'glimmer-js';
  if (name.endsWith('.hbs')) return 'handlebars';
  if (name.endsWith('.tsx')) return 'tsx';
  return 'typescript';
}

const FENCE_LANGS: Record<string, Lang> = {
  ts: 'typescript',
  typescript: 'typescript',
  tsx: 'tsx',
  hbs: 'handlebars',
  handlebars: 'handlebars',
  gts: 'glimmer-ts',
  gjs: 'glimmer-js',
};

export function langForFence(lang: string | undefined): Lang | null {
  return lang ? (FENCE_LANGS[lang] ?? null) : null;
}

export function highlight(
  code: string,
  name: string,
  lang: Lang | null = langForFile(name),
): CodeFile {
  if (!highlighter) throw new Error('initHighlighter() first');
  if (!lang) return { name, lang: 'text', lines: code.split('\n').map((t) => [{ t }]) };
  const { tokens } = highlighter.codeToTokens(code, { lang, theme: 'e2r-classes' });
  const lines: Tok[][] = tokens.map((line) => {
    const out: Tok[] = [];
    for (const tok of line) {
      const c = CLASS_BY_SENTINEL[(tok.color ?? '').toLowerCase()];
      const prev = out.at(-1);
      if (prev && prev.c === c) prev.t += tok.content;
      else out.push(c ? { t: tok.content, c } : { t: tok.content });
    }
    return out;
  });
  return { name, lang, lines };
}
