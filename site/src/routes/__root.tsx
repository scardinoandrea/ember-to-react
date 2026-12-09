import { createRootRoute, Link, Outlet, useRouterState } from '@tanstack/react-router';
import { useEffect, useRef } from 'react';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { NotFoundSearch } from '../components/NotFoundSearch';
import { useTitle } from '../lib/use-title';
import '../styles/site.css';

const ARRIVAL_MS = 2000;

/** Focus management (design 5.8, architecture 3.5): hash target on load/navigation, else <main> after a page switch. */
function useArrivalFocus() {
  const href = useRouterState({ select: (s) => s.resolvedLocation?.href });
  const first = useRef(true);
  useEffect(() => {
    if (!href) return;
    const isFirst = first.current;
    first.current = false;
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const target = hash && /^[a-z0-9-]+$/.test(hash) ? document.getElementById(hash) : null;
    if (target) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
      target.classList.add('arrived');
      const t = setTimeout(() => target.classList.remove('arrived'), ARRIVAL_MS);
      return () => clearTimeout(t);
    }
    if (!isFirst) {
      window.scrollTo(0, 0);
      document.getElementById('main')?.focus({ preventScroll: true });
    }
    return undefined;
  }, [href]);
}

function RootLayout() {
  useArrivalFocus();
  // Marks the document as interactive once hydrated (used by e2e; harmless otherwise).
  useEffect(() => document.documentElement.setAttribute('data-ready', ''), []);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div id="live" className="sr-only" aria-live="polite" />
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export function NotFound() {
  useTitle('Page not found');
  return (
    <article className="sheet narrow">
      <p className="label">404</p>
      <h1>This page moved or never existed.</h1>
      <NotFoundSearch />
      <p>Or start from one of these:</p>
      <ul>
        <li>
          <Link to="/docs/$pageId/" params={{ pageId: 'mental-model' }}>
            Start here
          </Link>
        </li>
        <li>
          <Link to="/translator/">Translator</Link>
        </li>
        <li>
          <Link to="/">Home</Link>
        </li>
      </ul>
    </article>
  );
}

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
});
