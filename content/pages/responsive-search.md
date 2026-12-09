---
id: responsive-search
title: 'Debounced search that stays responsive'
summary: 'A debounced `restartable` search becomes `useDeferredValue` plus a query keyed by the search term.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: '`restartable` search task',
      react: 'query keyed by the term',
      strength: partial,
      anchor: keyed-query,
    }
  - {
      ember: 'input stays responsive',
      react: '`useDeferredValue`',
      strength: none,
      anchor: deferred,
    }
  - { ember: '`timeout(250)`', react: 'debounced value hook', strength: partial, anchor: debounce }
  - {
      ember: '`lastSuccessful.value`',
      react: '`keepPreviousData`',
      strength: direct,
      anchor: keep-old,
    }
keywords:
  ember: [restartableTask, timeout, lastSuccessful, search, autocomplete, typeahead, debounce]
  react:
    [useDeferredValue, keepPreviousData, placeholderData, useQuery, debounce, search as you type]
refs:
  ember:
    - {
        title: 'ember-concurrency: Autocomplete example',
        url: 'https://ember-concurrency.com/docs/examples/autocomplete',
      }
    - {
        title: 'ember-concurrency: Derived state',
        url: 'https://ember-concurrency.com/docs/derived-state',
      }
  react:
    - {
        title: 'React docs: useDeferredValue',
        url: 'https://react.dev/reference/react/useDeferredValue',
      }
    - {
        title: 'TanStack Query: Paginated queries',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/paginated-queries',
      }
    - {
        title: 'TanStack Query: Query keys',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-keys',
      }
---

:::no-1to1
A debounced `restartableTask` does three jobs at once: it waits for a pause, it cancels stale requests, and it never blocks typing. React gives each job to a different piece. The query key handles stale results, `useDeferredValue` keeps the input responsive, and an optional timer controls how often requests go out. Closest approach: key a query by the deferred term, and add a debounce only if the request count is a problem.
:::

## One query per term {#keyed-query}

The restartable task cancels the previous search whenever a new term arrives. In React the term goes into the query key, so every term is its own request. The component never sees a stale answer, because it only reads the entry for the current key. If your `queryFn` forwards the `signal`, the request for the old key is also aborted. [Tasks: where each part goes](doc:tasks-overview) explains the split in general.

## Keeping the input fast {#deferred}

Ember rarely needs this, because updating a tracked field is cheap and only the parts of the template that read it change. A React state update re-runs the whole component, and the work below it can be large.

`useDeferredValue(term)` returns the old value for the urgent render, then the new one in a lower-priority render that React can interrupt. Put the input on `term` and the query on the deferred value, and typing never waits for the list. It does not delay requests: every deferred value that React reaches can start a fetch.

## Keeping the old results {#keep-old}

A task keeps its last good answer in `lastSuccessful.value`. A new query key starts empty, so the list would blink away on each keystroke. Setting `placeholderData: keepPreviousData` makes the query keep showing the previous key's data until the new data arrives. Note that `last.value` on a task is empty while a newer instance runs, which is why the Ember sample reads `lastSuccessful`.

You can tell the user that the list is out of date. While the typed term and the deferred term differ, the results belong to an older term. After that, `isPlaceholderData` is true until the new answer replaces the kept one. Either flag is a good trigger for dimming the list, which is calmer than a spinner that appears and vanishes on every keystroke.

## Out-of-order answers {#races}

Responses can arrive in a different order than the requests were sent. A hand-written fetch in an effect needs a flag to ignore the late ones. The restartable task and the keyed query both avoid the problem for the same reason: each request is tied to its input, and only the current input is displayed. That is the main thing to carry over from the task, and it is the reason to keep the fetch inside a query.

## Code {#code}

### Search without a timer {#search-box}

Each keystroke starts a search and cancels the one before it. The old list stays until the new one lands.

::pair{id=search-box title="Responsive search" ember="responsive-search/search-box.gts" ember-hbs="responsive-search/hbs/search-box.hbs+responsive-search/hbs/search-box.ts" react="responsive-search/SearchBox.tsx"}

### Adding a debounce {#debounce}

When each request is expensive, wait for a pause first. Ember adds `await timeout(250)`. React replaces the deferred value with a small hook that updates only after the input has been quiet for the delay.

::pair{id=debounced-search title="Debounced search" ember="responsive-search/debounced-search.gts" ember-hbs="responsive-search/hbs/debounced-search.hbs+responsive-search/hbs/debounced-search.ts" react="responsive-search/DebouncedSearch.tsx+responsive-search/useDebouncedValue.ts"}

You rarely need both a debounce and a deferred value. The debounce limits requests; the deferral protects rendering. Pick the one that matches your bottleneck.

:::gotchas

1. **Treating `useDeferredValue` as a debounce** — it has no delay, so requests still go out for each value React renders. Add a debounced value if you must cut request volume.
2. **Reading `task.last.value` to keep old results** — it is empty while a new run is in progress. Use `lastSuccessful`, or `keepPreviousData` in React.
3. **Dropping `placeholderData`** — each new key starts with no data, so the list flashes empty. Keep the previous data while fetching.
4. **Putting the raw term in the query key** — every keystroke becomes a cache entry and a request. Key on the deferred or debounced value.
5. **Forgetting the `signal`** — stale requests keep running even though their results are ignored. Pass `signal` into `fetch`.
   :::
