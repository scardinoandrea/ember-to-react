import { Link, useRouterState } from '@tanstack/react-router';
import { useState } from 'react';
import { docSections, manifest, referencePageIds } from '../lib/content';
import { ChevronIcon } from './Icons';
import { StrengthSymbol } from './Stamp';
import { Ticked } from './MappingTable';

/** Docs sidebar (design 4 #13): collapsible sections, current page marked, Reference group last. */
export function Sidebar({ idPrefix = 'sb' }: { idPrefix?: string }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const currentId = /\/docs\/([a-z0-9-]+)\/?$/.exec(pathname)?.[1];
  const currentSection = currentId ? manifest.pages[currentId]?.section : undefined;
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const isOpen = (slug: string) => open[slug] ?? slug === currentSection;

  return (
    <nav className="sidebar" aria-label="Docs sections">
      <ul className="sb-groups">
        {docSections.map((s) => {
          const listId = `${idPrefix}-${s.slug}`;
          const expanded = isOpen(s.slug);
          return (
            <li className="sb-group" key={s.slug}>
              <button
                type="button"
                className="sb-btn"
                aria-expanded={expanded}
                aria-controls={listId}
                onClick={() => setOpen((o) => ({ ...o, [s.slug]: !expanded }))}
              >
                <span>{s.title.replace(/`/g, '')}</span>
                <ChevronIcon />
              </button>
              <ul className="sb-list" id={listId} hidden={!expanded}>
                {s.pages.map((id) => {
                  const p = manifest.pages[id];
                  if (!p) return null;
                  return (
                    <li key={id}>
                      <Link
                        to="/docs/$pageId/"
                        params={{ pageId: id }}
                        aria-current={id === currentId ? 'page' : undefined}
                      >
                        <span className="sb-title">
                          <Ticked text={p.title} />
                        </span>
                        {p.match && <StrengthSymbol strength={p.match} />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
        <li className="sb-group sb-reference">
          <p className="sb-ref-title">Reference</p>
          <ul className="sb-list">
            {referencePageIds.map((id) => {
              const p = manifest.pages[id];
              if (!p) return null;
              return (
                <li key={id}>
                  <Link
                    to="/docs/$pageId/"
                    params={{ pageId: id }}
                    aria-current={id === currentId ? 'page' : undefined}
                  >
                    <span className="sb-title">
                      <Ticked text={p.title} />
                    </span>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link to="/examples/" activeProps={{ 'aria-current': 'page' }}>
                <span className="sb-title">Examples</span>
              </Link>
            </li>
            <li>
              <Link to="/glossary/" activeProps={{ 'aria-current': 'page' }}>
                <span className="sb-title">Glossary</span>
              </Link>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  );
}
