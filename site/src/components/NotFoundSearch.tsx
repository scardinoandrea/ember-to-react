import { lazy, Suspense, useState, useSyncExternalStore } from 'react';
import { MAX_QUERY } from './search-limits';

const SearchDialog = lazy(() => import('./SearchDialog'));

/** 404 search box, pre-filled with the last URL segment as plain text (L-02: text only, <= 100 chars). */
const noSubscribe = () => () => undefined;

/** L-02: last path segment only, [a-z0-9-] only, rendered as text, <= 100 chars. */
function lastSegment(): string {
  const seg = window.location.pathname.split('/').filter(Boolean).pop() ?? '';
  return seg
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '')
    .slice(0, MAX_QUERY);
}

export function NotFoundSearch() {
  // Prefill comes from the URL after hydration (server snapshot: empty); user edits override it.
  const prefill = useSyncExternalStore(noSubscribe, lastSegment, () => '');
  const [edited, setValue] = useState<string | null>(null);
  const value = edited ?? prefill;
  const [open, setOpen] = useState(false);
  return (
    <form
      className="nf-search"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        setOpen(true);
      }}
    >
      <label htmlFor="nf-q" className="label">
        Search the docs
      </label>
      <div className="nf-row">
        <input
          id="nf-q"
          className="inset search-field"
          type="search"
          maxLength={MAX_QUERY}
          value={value}
          onChange={(e) => setValue(e.target.value.slice(0, MAX_QUERY))}
        />
        <button type="submit" className="btn">
          Search
        </button>
      </div>
      {open && (
        <Suspense fallback={null}>
          <SearchDialog initial={value} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </form>
  );
}
