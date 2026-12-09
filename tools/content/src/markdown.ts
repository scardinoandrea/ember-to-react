import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkFrontmatter from 'remark-frontmatter';
import remarkDirective from 'remark-directive';
import { parse as parseYaml } from 'yaml';

// Minimal structural types for the mdast nodes we inspect (avoids depending on @types/mdast).
export interface MdNode {
  type: string;
  name?: string;
  depth?: number;
  value?: string;
  url?: string;
  attributes?: Record<string, string | null | undefined> | null;
  children?: MdNode[];
  data?: { id?: string };
  position?: { start: { line: number } };
}

/** Closed directive set (architecture §3.3). `coming-soon` was dropped 2026-12-09. */
export const LEAF_DIRECTIVES = new Set(['pair', 'pair-compiler']);
export const CONTAINER_DIRECTIVES = new Set(['gotchas', 'no-1to1']);

const HEADING_ID = /\s*\{#([^}]*)\}\s*$/;

/** Moves a trailing `{#id}` in a heading into node.data.id. */
function headingIds() {
  return (tree: MdNode) => {
    visit(tree, (node) => {
      if (node.type !== 'heading' || !node.children?.length) return;
      const last = node.children.at(-1);
      if (!last || last.type !== 'text' || !last.value) return;
      const m = HEADING_ID.exec(last.value);
      const id = m?.[1];
      if (!m || id === undefined) return;
      last.value = last.value.slice(0, m.index);
      node.data = { ...node.data, id };
    });
  };
}

export function visit(
  node: MdNode,
  fn: (node: MdNode, parent: MdNode | null) => void,
  parent: MdNode | null = null,
): void {
  fn(node, parent);
  for (const child of node.children ?? []) visit(child, fn, node);
}

export const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkFrontmatter, ['yaml'])
  .use(remarkDirective)
  .use(headingIds);

export interface ParsedPage {
  tree: MdNode;
  frontmatter: unknown;
  frontmatterError?: string;
}

export function parsePage(source: string): ParsedPage {
  const tree = processor.parse(source) as unknown as MdNode;
  processor.runSync(tree as never);
  const yamlNode = tree.children?.find((n) => n.type === 'yaml');
  if (!yamlNode)
    return { tree, frontmatter: undefined, frontmatterError: 'missing YAML frontmatter' };
  try {
    return { tree, frontmatter: parseYaml(yamlNode.value ?? '') };
  } catch (e) {
    return { tree, frontmatter: undefined, frontmatterError: (e as Error).message };
  }
}

export function textOf(node: MdNode): string {
  if (node.value !== undefined && node.type !== 'yaml') return node.value;
  return (node.children ?? []).map(textOf).join('');
}
