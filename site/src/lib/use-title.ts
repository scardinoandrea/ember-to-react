import { useEffect } from 'react';

export const SITE_NAME = 'ember-to-react';

export function fullTitle(title?: string): string {
  return title
    ? `${title} · ${SITE_NAME}`
    : `${SITE_NAME}: learn React by mapping it to the Ember you know`;
}

/** Keeps document.title in sync on client navigation (the prerender writes the same string). */
export function useTitle(title?: string) {
  useEffect(() => {
    document.title = fullTitle(title);
  }, [title]);
}
