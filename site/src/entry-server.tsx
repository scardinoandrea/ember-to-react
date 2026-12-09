// Prerender entry (architecture 3.2): render one route to static HTML. No inline data, no inline scripts (CSP).
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { manifest } from './lib/content';
import { fullTitle } from './lib/use-title';
import { makeRouter } from './router';

const STATIC_TITLES: Record<string, string> = {
  '': '',
  'docs/': 'Docs',
  'translator/': 'Translator',
  'examples/': 'Examples',
  'glossary/': 'Glossary',
  'about/': 'About and privacy',
};

/** `route` is relative to the base, e.g. "docs/queries/"; `null` renders the 404 page. */
export function titleFor(route: string | null): string {
  if (route === null) return fullTitle('Page not found');
  const page = /^docs\/([a-z0-9-]+)\/$/.exec(route)?.[1];
  if (page) return fullTitle(manifest.pages[page]?.title.replace(/`/g, ''));
  return fullTitle(STATIC_TITLES[route] || undefined);
}

export function descriptionFor(route: string | null): string {
  const page = route ? /^docs\/([a-z0-9-]+)\/$/.exec(route)?.[1] : undefined;
  const summary = page ? manifest.pages[page]?.summary.replace(/`/g, '') : undefined;
  return (
    summary ??
    'Learn React 19, TypeScript and TanStack by mapping each idea to the Ember Octane you already know.'
  );
}

export async function render(route: string | null): Promise<{ html: string; status: number }> {
  const url = `/ember-to-react/${route ?? '__not-found__/'}`;
  const router = makeRouter(createMemoryHistory({ initialEntries: [url] }));
  await router.load();
  const html = renderToString(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
  // Unmatched URLs match only the root route; loaders that throw notFound() mark their match.
  const matches = router.state.matches;
  const notFound =
    matches.at(-1)?.routeId === '__root__' || matches.some((m) => m.status === 'notFound');
  return { html, status: notFound ? 404 : 200 };
}

export { manifest };
