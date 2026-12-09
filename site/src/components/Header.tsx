import { Link } from '@tanstack/react-router';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { MenuIcon, SearchIcon } from './Icons';
import { NavDrawer } from './NavDrawer';
import { ThemeToggle } from './ThemeToggle';

const SearchDialog = lazy(() => import('./SearchDialog'));

function isTyping(el: Element | null): boolean {
  if (!el) return false;
  const tag = el.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    (el as HTMLElement).isContentEditable
  );
}

/** Sticky header <= 56 px (design 3): wordmark, main nav, search, theme toggle. */
export function Header() {
  const [search, setSearch] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const searchBtn = useRef<HTMLButtonElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openSearch = useCallback(() => {
    returnFocus.current = (document.activeElement as HTMLElement | null) ?? searchBtn.current;
    setSearch(true);
  }, []);
  const closeSearch = useCallback(() => {
    setSearch(false);
    (returnFocus.current ?? searchBtn.current)?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (
        (k === 'k' && (e.metaKey || e.ctrlKey)) ||
        (e.key === '/' && !isTyping(document.activeElement))
      ) {
        e.preventDefault();
        openSearch();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openSearch]);

  return (
    <header className="site-header">
      <div className="in">
        <Link to="/" className="wordmark" aria-label="ember-to-react home">
          <span className="glyph" aria-hidden="true">
            ‹/›→
          </span>
          <span className="wm-text">ember-to-react</span>
        </Link>
        <nav className="mainnav" aria-label="Main">
          <Link to="/docs/" className="navlink" activeProps={{ 'aria-current': 'page' }}>
            Docs
          </Link>
          <Link to="/translator/" className="navlink" activeProps={{ 'aria-current': 'page' }}>
            Translator
          </Link>
          <Link to="/about/" className="navlink" activeProps={{ 'aria-current': 'page' }}>
            About
          </Link>
        </nav>
        <div className="hdr-right">
          <button
            ref={searchBtn}
            type="button"
            className="btn sm searchbtn"
            aria-keyshortcuts="/ Control+K Meta+K"
            aria-haspopup="dialog"
            onClick={openSearch}
            onFocus={() => void import('./SearchDialog').then((m) => m.loadIndex())}
          >
            <SearchIcon />
            <span className="longtxt">Search docs</span>
            <span className="kbd" aria-hidden="true">
              ⌘K
            </span>
          </button>
          <ThemeToggle />
          <button
            ref={menuBtn}
            type="button"
            className="btn sm menubtn"
            aria-haspopup="dialog"
            aria-label="Sections menu"
            onClick={() => setDrawer(true)}
          >
            <MenuIcon />
            <span className="t">Menu</span>
          </button>
        </div>
      </div>
      {search && (
        <Suspense fallback={null}>
          <SearchDialog onClose={closeSearch} />
        </Suspense>
      )}
      {drawer && (
        <NavDrawer
          onClose={() => {
            setDrawer(false);
            menuBtn.current?.focus();
          }}
        />
      )}
    </header>
  );
}
