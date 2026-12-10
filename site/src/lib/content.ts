// Access to the build-time JSON in ../generated (written by `pnpm content:build`).
import type { Example, GlossaryEntry, Manifest, PageData, PageMeta } from './content-types';

const manifests = import.meta.glob<Manifest>('../generated/manifest.json', {
  eager: true,
  import: 'default',
});
const loadedManifest = Object.values(manifests)[0];
if (!loadedManifest) throw new Error('site/src/generated is missing: run `pnpm content:build`');
export const manifest: Manifest = loadedManifest;

const pageLoaders = import.meta.glob<PageData>('../generated/pages/*.json', { import: 'default' });

export function pageMeta(id: string): PageMeta | undefined {
  return Object.hasOwn(manifest.pages, id) ? manifest.pages[id] : undefined;
}

export async function loadPage(id: string): Promise<PageData | undefined> {
  if (!pageMeta(id)) return undefined;
  const loader = pageLoaders[`../generated/pages/${id}.json`];
  return loader ? loader() : undefined;
}

const exampleLoaders = import.meta.glob<Example[]>('../generated/examples.json', {
  import: 'default',
});
export async function loadExamples(): Promise<Example[]> {
  const loader = Object.values(exampleLoaders)[0];
  return loader ? loader() : [];
}

const glossaryLoaders = import.meta.glob<GlossaryEntry[]>('../generated/glossary.json', {
  import: 'default',
});
export async function loadGlossary(): Promise<GlossaryEntry[]> {
  const loader = Object.values(glossaryLoaders)[0];
  return loader ? loader() : [];
}

export const orderedPageIds: string[] = manifest.sections.flatMap((s) => s.pages);

/** The nav section rendered as the sidebar's Reference group rather than as a docs section. */
export const REFERENCE_SLUG = 'reference';
export const docSections = manifest.sections.filter((s) => s.slug !== REFERENCE_SLUG);
export const docPageIds: string[] = docSections.flatMap((s) => s.pages);
export const referencePageIds: string[] =
  manifest.sections.find((s) => s.slug === REFERENCE_SLUG)?.pages ?? [];

export function sectionOf(slug: string) {
  return manifest.sections.find((s) => s.slug === slug);
}

export function neighbours(id: string): { prev?: PageMeta; next?: PageMeta } {
  const i = orderedPageIds.indexOf(id);
  const at = (j: number) => {
    const pid = orderedPageIds[j];
    return pid ? manifest.pages[pid] : undefined;
  };
  return { prev: at(i - 1), next: at(i + 1) };
}

export const pluginVersionLabel =
  manifest.pluginVersion === '0.0.0' ? 'pre-release' : `v${manifest.pluginVersion}`;
