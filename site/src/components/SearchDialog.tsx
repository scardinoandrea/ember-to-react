// Search modal (design 2c, 4 #14; architecture 3.6). Lazy chunk; the prebuilt index loads on open.
import { useNavigate } from '@tanstack/react-router';
import MiniSearch, { type SearchResult } from 'minisearch';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import type { SearchDocStored } from '../lib/content-types';
import { announce } from '../lib/live';
import { tokenize } from '../lib/tokenize';
import { TitleBar } from './Window';
import { Ticked } from './MappingTable';

import { MAX_QUERY } from './search-limits';
export { MAX_QUERY };
const FIELDS = ['title', 'heading', 'text', 'ember', 'react'];
const STORE = ['page', 'title', 'heading', 'anchor', 'section', 'ember', 'react'];

const indexLoaders = import.meta.glob<Record<string, unknown>>('../generated/search-index.json', {
  import: 'default',
});
let indexPromise: Promise<MiniSearch<SearchDocStored>> | undefined;
export function loadIndex(): Promise<MiniSearch<SearchDocStored>> {
  indexPromise ??= (async () => {
    const loader = Object.values(indexLoaders)[0];
    if (!loader) throw new Error('search index missing');
    const json = await loader();
    return MiniSearch.loadJS<SearchDocStored>(json as never, {
      fields: FIELDS,
      storeFields: STORE,
      tokenize,
    });
  })();
  return indexPromise;
}

export function runSearch(index: MiniSearch<SearchDocStored>, query: string): SearchResult[] {
  return index.search(query.slice(0, MAX_QUERY), {
    boost: { title: 3, ember: 2, react: 2, heading: 1.5, text: 1 },
    prefix: true,
    fuzzy: (term) => (term.length >= 5 ? 0.2 : false),
    combineWith: 'AND',
  });
}

/** Which side matched, for the "EMBER SIDE: @tracked" chip. */
function sideChip(r: SearchResult): { side: 'Ember' | 'React'; term: string } | null {
  const stored = r as unknown as SearchDocStored;
  for (const [term, fields] of Object.entries(r.match)) {
    for (const side of ['ember', 'react'] as const) {
      if (!fields.includes(side)) continue;
      const words = (stored[side] ?? '').split(/\s+/).filter(Boolean);
      const hit = words.find((w) => tokenize(w).some((tok) => tok.startsWith(term)));
      if (hit) return { side: side === 'ember' ? 'Ember' : 'React', term: hit };
    }
  }
  return null;
}

export default function SearchDialog({
  onClose,
  initial = '',
}: {
  onClose: () => void;
  initial?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const [index, setIndex] = useState<MiniSearch<SearchDocStored> | null>(null);
  const [query, setQuery] = useState(initial.slice(0, MAX_QUERY));
  const [active, setActive] = useState(0);

  useEffect(() => {
    const d = dialog.current;
    d?.showModal();
    input.current?.focus();
    void loadIndex().then(setIndex);
    const onCancel = () => onClose();
    d?.addEventListener('close', onCancel);
    return () => d?.removeEventListener('close', onCancel);
  }, [onClose]);

  const results = useMemo(() => {
    if (!index || !query.trim()) return [];
    // One entry per page: keep the best hit for each page.
    const seen = new Set<string>();
    return runSearch(index, query)
      .filter((r) => {
        const page = (r as unknown as SearchDocStored).page;
        if (seen.has(page)) return false;
        seen.add(page);
        return true;
      })
      .slice(0, 8);
  }, [index, query]);

  useEffect(() => {
    if (!query.trim()) return;
    announce(
      results.length ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'No results',
    );
  }, [results, query]);

  const open = (r: SearchResult) => {
    const s = r as unknown as SearchDocStored;
    dialog.current?.close();
    void navigate({
      to: '/docs/$pageId/',
      params: { pageId: s.page },
      hash: s.anchor || undefined,
    });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      const r = results[active];
      if (r) {
        e.preventDefault();
        open(r);
      }
    }
  };

  return (
    <dialog ref={dialog} className="search window" aria-label="Search the docs">
      <TitleBar tone="sage" title="search">
        <button
          type="button"
          className="btn sm rps-x"
          aria-label="Close search"
          onClick={() => dialog.current?.close()}
        >
          ✕
        </button>
      </TitleBar>
      <div className="search-body">
        <div className="inset search-field">
          <input
            ref={input}
            type="search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
            aria-autocomplete="list"
            aria-label="Search docs"
            placeholder="Search Ember or React terms, e.g. @tracked"
            maxLength={MAX_QUERY}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value.slice(0, MAX_QUERY));
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            autoComplete="off"
            spellCheck={false}
          />
        </div>
        <div id="search-results" role="listbox" aria-label="Results" className="search-results">
          {results.map((r, i) => {
            const s = r as unknown as SearchDocStored;
            const chip = sideChip(r);
            return (
              // Keyboard selection lives on the combobox (aria-activedescendant); the click is the mouse path.
              // eslint-disable-next-line jsx-a11y/click-events-have-key-events
              <div
                key={r.id as string}
                id={`sr-${i}`}
                role="option"
                tabIndex={-1}
                aria-selected={i === active}
                className={i === active ? 'active' : undefined}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => open(r)}
                onMouseEnter={() => setActive(i)}
              >
                <span className="sr-title">
                  <Ticked text={s.title} />
                </span>
                {s.heading && <span className="sr-heading">› {s.heading}</span>}
                <span className="sr-meta">
                  <span className="muted">{s.section.replace(/`/g, '')}</span>
                  {chip && (
                    <span className="chip lcd">
                      {chip.side} side: <code>{chip.term.replace(/`/g, '')}</code>
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
        {query.trim() && index && results.length === 0 && (
          <div className="empty dashed">
            <p>
              No pages mention <strong>{query}</strong>.
            </p>
            <p className="muted">
              Check the spelling, try the other side&apos;s term, or open the Translator.
            </p>
          </div>
        )}
        {!index && <p className="muted">Loading the index…</p>}
        <p className="search-hints lcd muted">
          <span className="kbd">↑</span> <span className="kbd">↓</span> move ·{' '}
          <span className="kbd">Enter</span> open · <span className="kbd">Esc</span> close ·{' '}
          <span className="kbd">/</span> opens search
        </p>
      </div>
    </dialog>
  );
}
