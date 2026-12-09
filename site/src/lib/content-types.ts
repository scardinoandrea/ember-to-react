// Shapes of the JSON that tools/content writes to site/src/generated/. Type-only module:
// imported by the site and by tools/content, so it must not import anything.

export type Strength = 'direct' | 'partial' | 'none';

/** One highlighted token. `c` is a code-theme class suffix (kw, str, cm, fn, tag, num, attr). */
export interface Tok {
  t: string;
  c?: string;
}

export interface CodeFile {
  name: string;
  lang: string;
  lines: Tok[][];
}

/** One selectable variant of one side of a code pair. */
export interface Variant {
  key: string;
  label: string;
  files: CodeFile[];
  /** Plain text for the Copy button (build-time string). */
  copy: string;
  /** "Try in Claude" prompt for this variant (build-time string). */
  prompt: string;
}

/** Variant groups: `syntax` (.gts / .hbs) is stored, the others are synced in memory. */
export type VariantGroup = 'syntax' | 'data' | 'compiler' | null;

export interface PairNode {
  k: 'pair';
  id: string;
  title: string;
  ember: { group: VariantGroup; variants: Variant[] };
  react: { group: VariantGroup; variants: Variant[] };
  compilerNote?: string;
}

export type InlineTag = 'strong' | 'em' | 'code' | 'del' | 'br';
export type BlockTag =
  'p' | 'ul' | 'ol' | 'li' | 'blockquote' | 'table' | 'thead' | 'tbody' | 'tr' | 'th' | 'td';

export type DocNode =
  | { k: 'text'; v: string }
  | { k: 'el'; tag: InlineTag | BlockTag; c: DocNode[] }
  | { k: 'a'; href: string; page?: string; hash?: string; c: DocNode[] }
  | { k: 'h'; depth: 2 | 3; id: string; c: DocNode[] }
  | { k: 'code'; file: CodeFile; copy: string }
  | PairNode
  | { k: 'gotchas'; items: DocNode[][] }
  | { k: 'no11'; c: DocNode[] };

export interface MappingRow {
  ember: string;
  react: string;
  strength: Strength;
  anchor: string;
}

export interface Ref {
  title: string;
  url: string;
}

export interface TocEntry {
  id: string;
  title: string;
  depth: 2 | 3;
}

export interface PageMeta {
  id: string;
  title: string;
  summary: string;
  kind: 'concept' | 'guide';
  match: Strength | null;
  status: 'stub' | 'published';
  section: string;
}

export interface PageData extends PageMeta {
  mapping: MappingRow[];
  refs: { ember: Ref[]; react: Ref[] };
  body: DocNode[];
  toc: TocEntry[];
}

export interface NavSection {
  slug: string;
  title: string;
  question: string;
  pages: string[];
}

export interface Manifest {
  base: string;
  pluginVersion: string;
  sections: NavSection[];
  pages: Record<string, PageMeta>;
  /** Every route path below the base, with trailing slash, e.g. "docs/queries/". */
  routes: string[];
  aliases: Record<string, string>;
}

export interface SearchDocStored {
  page: string;
  title: string;
  heading: string;
  anchor: string;
  section: string;
  /** Keywords and mapping terms, space-joined (indexed and stored as one string). */
  ember: string;
  react: string;
}

export interface Example {
  slug: string;
  direction: 'ember-to-react' | 'react-to-ember';
  title: string;
  page: string;
  starter: boolean;
  file: CodeFile;
  copy: string;
  prompt: string;
}

export interface GlossaryEntry {
  letter: string;
  ember: string;
  react: string;
  strength: Strength;
  page: string;
  anchor: string;
  pageTitle: string;
}
