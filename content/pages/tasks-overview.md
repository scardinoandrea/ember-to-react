---
id: tasks-overview
title: 'Tasks: where each part goes'
summary: 'An ember-concurrency task bundles fetching, concurrency rules, cancellation and state; in React each part has a different home.'
kind: concept
match: none
status: published
mapping:
  - { ember: '`task` + `perform` (reads)', react: '`useQuery`', strength: partial, anchor: reads }
  - {
      ember: '`task` + `perform` (writes)',
      react: '`useMutation`',
      strength: partial,
      anchor: writes,
    }
  - {
      ember: '`isRunning`',
      react: '`isFetching` / `isPending`',
      strength: direct,
      anchor: running-state,
    }
  - { ember: '`restartable`', react: 'a new query key', strength: partial, anchor: reads }
  - { ember: '`dropTask`', react: '`isPending` guard', strength: partial, anchor: writes }
  - {
      ember: 'cancel on destroy',
      react: '`signal` passed to `queryFn`',
      strength: partial,
      anchor: cancellation,
    }
keywords:
  ember: [ember-concurrency, task, perform, restartableTask, dropTask, isRunning, timeout]
  react: [useQuery, useMutation, isPending, isFetching, AbortSignal, useDeferredValue]
refs:
  ember:
    - {
        title: 'ember-concurrency: Introduction',
        url: 'https://ember-concurrency.com/docs/introduction/',
      }
    - {
        title: 'ember-concurrency: Task concurrency',
        url: 'https://ember-concurrency.com/docs/task-concurrency',
      }
  react:
    - {
        title: 'TanStack Query: Queries',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/queries',
      }
    - {
        title: 'TanStack Query: Mutations',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/mutations',
      }
    - {
        title: 'TanStack Query: Query cancellation',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation',
      }
    - {
        title: 'React docs: useDeferredValue',
        url: 'https://react.dev/reference/react/useDeferredValue',
      }
---

:::no-1to1
A task is one object that owns an async function, its concurrency policy, its running state and its cancellation. React has no such object. Server reads move to `useQuery`, writes move to `useMutation`, cancellation comes from the `AbortSignal` those hooks provide, and keeping the input responsive is a rendering concern. Closest approach: split the task by job first, then pick the hook for each job.
:::

## Reads: restartable tasks become queries {#reads}

Most `restartableTask`s fetch something for the current input: search results, a page of data. Restarting means "only the latest input matters". In TanStack Query, the input goes into the query key. A new key starts a new fetch, and the result of an older key never replaces the newer one. That gives you the restartable behaviour without a task.

## Running state {#running-state}

`task.isRunning` becomes `isFetching` on a query (true during any request, including background refetches) or `isPending` on a mutation. `task.last.value` becomes the query's `data`.

## Code {#code}

### A search box {#search}

The examples here use the async-arrow task syntax, the only one ember-concurrency 5 supports.

::pair{id=user-search title="Search as you type" ember="tasks-overview/user-search.gts" react="tasks-overview/UserSearch.tsx"}

The Ember version waits 250 ms with `timeout`, so it debounces. `useDeferredValue` is not a timer: it lets React keep the input responsive while the results render. To limit how often requests go out, see [Polling and debouncing](doc:polling-and-debouncing).

### Writes: drop tasks become mutations {#writes}

A `dropTask` ignores new calls while one is running. A mutation has no built-in drop policy, but `isPending` tells you that one is in flight, so disable the button and return early.

::pair{id=save-button title="Save without double submits" ember="tasks-overview/save-button.gts" react="tasks-overview/SaveButton.tsx"}

## Cancellation {#cancellation}

ember-concurrency cancels a task when its component is destroyed. TanStack Query passes an `AbortSignal` to your `queryFn`; if every query using a key unmounts, or a newer key replaces it, TanStack Query can cancel the request through that signal. Pass the signal on to `fetch`, or the request keeps running even though its result is ignored. [Cancellation and lifetime](doc:cancellation) goes further.

:::gotchas

1. **Porting a task as `useEffect` + `useState`** — you rebuild caching, races and cancellation by hand, usually with bugs. Reach for `useQuery` or `useMutation` first.
2. **Treating `useDeferredValue` as a debounce** — it defers rendering, not requests. Every keystroke can still change the query key.
3. **Forgetting the signal in `queryFn`** — without it, cancelled requests still finish and waste bandwidth.
4. **Expecting a mutation to drop duplicate calls** — it doesn't. Guard with `isPending` or disable the trigger.
   :::
