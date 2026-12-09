import { Link, useRouterState } from '@tanstack/react-router';
import { manifest } from '../lib/content';
import { feedbackUrl } from '../lib/site';

/** Footer: exactly four centred lines, in this order (design 3, architecture 3.8). */
export function Footer() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Page id for the feedback form comes from the known page list, never from raw URL text.
  const match = /\/docs\/([a-z0-9-]+)\/?$/.exec(pathname)?.[1];
  const route = /^(?:\/ember-to-react)?\/([a-z]+)\/?$/.exec(pathname)?.[1];
  const known = new Set(['docs', 'translator', 'examples', 'glossary', 'about']);
  const pageId =
    match && manifest.pages[match] ? match : route && known.has(route) ? route : 'home';
  return (
    <footer className="site-footer">
      <p className="f-line">ember-to-react · not affiliated with the Ember or React projects</p>
      <p className="f-line">
        <Link to="/about/">About &amp; privacy</Link>
      </p>
      <p className="f-line">
        Found a mistake? <a href={feedbackUrl(pageId, manifest.pluginVersion)}>Let me know!</a>
      </p>
      <p className="f-line">
        Made with love by Andrea <span aria-hidden="true">🌻</span>
      </p>
    </footer>
  );
}
