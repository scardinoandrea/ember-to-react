import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import type { PageData } from '../lib/content-types';
import { neighbours, sectionOf } from '../lib/content';
import { useTitle } from '../lib/use-title';
import { Heading } from './Anchor';
import { renderNodes } from './DocBody';
import { MappingTable, Ticked } from './MappingTable';
import { Sidebar } from './Sidebar';
import { Stamp } from './Stamp';
import { TocAside, TocDisclosure } from './Toc';

export function DocLayout({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className={`docs${aside ? ' with-toc' : ''}`}>
      <div className="sidebar-col">
        <Sidebar />
      </div>
      {children}
      {aside}
    </div>
  );
}

export function DocPage({ page }: { page: PageData }) {
  useTitle(page.title.replace(/`/g, ''));
  const section = sectionOf(page.section);
  const { prev, next } = neighbours(page.id);
  const path = `docs/${page.id}/`;
  const stub = page.status === 'stub';
  const hasRefs = page.refs.ember.length + page.refs.react.length > 0;

  return (
    <DocLayout aside={stub ? undefined : <TocAside entries={page.toc} />}>
      <article className="sheet margin doc" aria-labelledby="doc-h1">
        <p className="crumb">
          <Link to="/docs/">Docs</Link> <span aria-hidden="true">›</span>{' '}
          {section && (
            <Link to="/docs/" hash={`s-${section.slug}`}>
              <Ticked text={section.title} />
            </Link>
          )}
        </p>
        <h1 id="doc-h1">
          <Ticked text={page.title} />
        </h1>
        <p className="summary">
          <Ticked text={page.summary} />
        </p>
        <div className="meta">
          {page.match && <Stamp strength={page.match} size="md" />}
          <span className="chip lcd">
            React 19 · Ember 6.12 · TanStack Query v5 · TanStack Router v1
          </span>
        </div>
        {!stub && <TocDisclosure entries={page.toc} />}

        {stub ? (
          <div className="empty dashed">
            <p className="label">Being written</p>
            <p>
              This page is planned but not written yet. Search the docs, or{' '}
              <Link to="/docs/" hash={section ? `s-${section.slug}` : undefined}>
                browse the other pages in this section
              </Link>
              .
            </p>
          </div>
        ) : (
          <>
            {page.mapping.length > 0 && (
              <section className="section-gap" aria-labelledby="mapping">
                <Heading
                  depth={2}
                  id="mapping"
                  path={path}
                  label="Concept mapping"
                  className="label-h"
                >
                  Concept mapping
                </Heading>
                <MappingTable rows={page.mapping} />
              </section>
            )}
            {renderNodes(page.body, page.id)}
            {hasRefs && (
              <section className="section-gap refs" aria-labelledby="references">
                <Heading depth={2} id="references" path={path} label="References">
                  References
                </Heading>
                <div className="refs-grid">
                  <div>
                    <h3>Ember</h3>
                    <ul>
                      {page.refs.ember.map((r) => (
                        <li key={r.url}>
                          <a href={r.url} rel="noopener noreferrer">
                            {r.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3>React &amp; TanStack</h3>
                    <ul>
                      {page.refs.react.map((r) => (
                        <li key={r.url}>
                          <a href={r.url} rel="noopener noreferrer">
                            {r.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            )}
          </>
        )}

        <nav className="prevnext" aria-label="Pagination">
          {prev ? (
            <Link to="/docs/$pageId/" params={{ pageId: prev.id }} className="raised pn">
              <span className="lcd muted">← Previous</span>
              <strong>
                <Ticked text={prev.title} />
              </strong>
              <span className="muted">
                <Ticked text={sectionOf(prev.section)?.title ?? ''} />
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to="/docs/$pageId/" params={{ pageId: next.id }} className="raised pn next">
              <span className="lcd muted">Next →</span>
              <strong>
                <Ticked text={next.title} />
              </strong>
              <span className="muted">
                <Ticked text={sectionOf(next.section)?.title ?? ''} />
              </span>
            </Link>
          )}
        </nav>
      </article>
    </DocLayout>
  );
}
