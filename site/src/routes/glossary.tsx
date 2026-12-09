import { createFileRoute, Link } from '@tanstack/react-router';
import { DocLayout } from '../components/DocPage';
import { Ticked } from '../components/MappingTable';
import { Stamp } from '../components/Stamp';
import type { GlossaryEntry } from '../lib/content-types';
import { loadGlossary } from '../lib/content';
import { useTitle } from '../lib/use-title';

function Glossary() {
  useTitle('Glossary');
  const entries = Route.useLoaderData();
  const groups = new Map<string, GlossaryEntry[]>();
  for (const e of entries) groups.set(e.letter, [...(groups.get(e.letter) ?? []), e]);
  const letters = [...groups.keys()];

  return (
    <DocLayout>
      <article className="sheet margin" aria-labelledby="gl-h1">
        <p className="label">Reference</p>
        <h1 id="gl-h1">Glossary</h1>
        <p className="summary">
          Ember terms A–Z, each with its React counterpart and the page that explains it.
        </p>
        <nav className="letters" aria-label="Letters">
          {letters.map((l) => (
            <a key={l} href={`#g-${l.toLowerCase()}`} className="btn ghost sm">
              {l}
            </a>
          ))}
        </nav>
        {letters.map((l) => (
          <section key={l} className="section-gap" aria-labelledby={`g-${l.toLowerCase()}`}>
            <h2 id={`g-${l.toLowerCase()}`} tabIndex={-1}>
              {l}
            </h2>
            <div className="raised tablecard">
              <table className="map">
                <caption className="sr-only">Glossary: {l}</caption>
                <thead>
                  <tr>
                    <th scope="col">Ember</th>
                    <th scope="col">React / TanStack</th>
                    <th scope="col">Match</th>
                  </tr>
                </thead>
                <tbody>
                  {(groups.get(l) ?? []).map((e) => (
                    <tr key={`${e.page}-${e.anchor}`}>
                      <td data-th="Ember">
                        <Link to="/docs/$pageId/" params={{ pageId: e.page }} hash={e.anchor}>
                          <Ticked text={e.ember} />
                        </Link>
                      </td>
                      <td data-th="React / TanStack">
                        <Ticked text={e.react} />
                      </td>
                      <td data-th="Match">
                        <Stamp strength={e.strength} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </article>
    </DocLayout>
  );
}

export const Route = createFileRoute('/glossary')({
  loader: () => loadGlossary(),
  component: Glossary,
});
