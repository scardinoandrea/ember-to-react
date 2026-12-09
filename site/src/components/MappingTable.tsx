import type { MappingRow } from '../lib/content-types';
import { Stamp } from './Stamp';

/** Inline-code aware text: renders `backticks` as <code>. */
export function Ticked({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('`') && p.endsWith('`') ? (
          <code key={i}>{p.slice(1, -1)}</code>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

export function MappingTable({ rows }: { rows: MappingRow[] }) {
  return (
    <div className="raised tablecard">
      <table className="map">
        <caption className="sr-only">Concept mapping</caption>
        <thead>
          <tr>
            <th scope="col">Ember</th>
            <th scope="col">React / TanStack</th>
            <th scope="col">Match</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td data-th="Ember">
                <a href={`#${r.anchor}`} className="maplink">
                  <Ticked text={r.ember} />
                </a>
              </td>
              <td data-th="React / TanStack">
                <Ticked text={r.react} />
              </td>
              <td data-th="Match">
                <Stamp strength={r.strength} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
