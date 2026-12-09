import type { TocEntry } from '../lib/content-types';
import { Ticked } from './MappingTable';

function List({ entries }: { entries: TocEntry[] }) {
  return (
    <ul className="toc-list">
      {entries.map((e) => (
        <li key={e.id} className={e.depth === 3 ? 'd3' : undefined}>
          <a href={`#${e.id}`}>
            <Ticked text={e.title} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** "On this page": right column >= 1280 px, disclosure under the H1 below that (design 3). */
export function TocAside({ entries }: { entries: TocEntry[] }) {
  if (entries.length < 2) return null;
  return (
    <nav className="toc-aside" aria-label="On this page">
      <p className="label">On this page</p>
      <List entries={entries} />
    </nav>
  );
}

export function TocDisclosure({ entries }: { entries: TocEntry[] }) {
  if (entries.length < 2) return null;
  return (
    <details className="toc-details inset">
      <summary>On this page</summary>
      <nav aria-label="On this page (collapsible)">
        <List entries={entries} />
      </nav>
    </details>
  );
}
