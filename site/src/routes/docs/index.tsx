import { createFileRoute, Link } from '@tanstack/react-router';
import { DocLayout } from '../../components/DocPage';
import { Ticked } from '../../components/MappingTable';
import { Stamp } from '../../components/Stamp';
import { docSections, manifest } from '../../lib/content';
import { useTitle } from '../../lib/use-title';

function DocsOverview() {
  useTitle('Docs');
  return (
    <DocLayout>
      <article className="sheet margin" aria-labelledby="docs-h1">
        <p className="label">Docs</p>
        <h1 id="docs-h1">Every Ember idea, and where it went</h1>
        <p className="summary">
          {docSections.length} sections, ordered the way a port usually goes. Each page says up
          front whether the match is direct, partial or missing.
        </p>
        {docSections.map((s) => (
          <section key={s.slug} className="section-gap ov-section" aria-labelledby={`s-${s.slug}`}>
            <h2 id={`s-${s.slug}`} tabIndex={-1}>
              <Ticked text={s.title} />
            </h2>
            <p className="label">
              <Ticked text={s.question} />
            </p>
            <ul className="ov-list">
              {s.pages.map((id) => {
                const p = manifest.pages[id];
                if (!p) return null;
                return (
                  <li key={id}>
                    <div className="ov-head">
                      <Link to="/docs/$pageId/" params={{ pageId: id }}>
                        <Ticked text={p.title} />
                      </Link>
                      {p.match && <Stamp strength={p.match} />}
                    </div>
                    <p className="muted">
                      <Ticked text={p.summary} />
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </article>
    </DocLayout>
  );
}

export const Route = createFileRoute('/docs/')({ component: DocsOverview });
