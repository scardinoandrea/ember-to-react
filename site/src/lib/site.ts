// Build-time constants for links. Nothing here is derived from the current URL.
export const SITE_URL = 'https://scardinoandrea.github.io/ember-to-react/';
export const REPO_URL = 'https://github.com/scardinoandrea/ember-to-react';
export const CHANGELOG_URL = `${REPO_URL}/blob/main/plugin/CHANGELOG.md`;

/** "Let me know!" feedback link (F24, M-06): issue form prefilled with page id + plugin version. */
export function feedbackUrl(pageId: string, version: string): string {
  const q = new URLSearchParams({ template: 'content-mistake.yml', page: pageId, version });
  return `${REPO_URL}/issues/new?${q.toString()}`;
}

export function absoluteUrl(path: string, hash?: string): string {
  return `${SITE_URL}${path.replace(/^\//, '')}${hash ? `#${hash}` : ''}`;
}
