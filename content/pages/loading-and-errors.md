---
id: loading-and-errors
title: '`isLoading` & substates → query status'
summary: 'Loading and error state comes from the query status, Suspense mode and error boundaries.'
kind: concept
match: partial
status: published
mapping:
  - { ember: '`loading` / `isRunning`', react: '`isPending`', strength: partial, anchor: pending }
  - { ember: '`error` substate', react: '`isError` + `error`', strength: partial, anchor: errors }
  - { ember: 'Reload keeps old view', react: '`isFetching`', strength: partial, anchor: fetching }
  - {
      ember: 'Manual retry action',
      react: 'Automatic `retry` option',
      strength: partial,
      anchor: errors,
    }
  - {
      ember: 'No equivalent',
      react: '`useSuspenseQuery` + boundary',
      strength: none,
      anchor: suspense,
    }
keywords:
  ember: [loading, error, substate, isRunning, isLoading, task, perform]
  react: [isPending, isError, isFetching, status, error, retry, refetch, useSuspenseQuery]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Loading and error substates',
        url: 'https://guides.emberjs.com/v6.12.0/routing/loading-and-error-substates/',
      }
    - {
        title: 'ember-concurrency: Introduction',
        url: 'https://ember-concurrency.com/docs/introduction/',
      }
  react:
    - {
        title: 'TanStack Query: Queries',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/queries',
      }
    - {
        title: 'TanStack Query: Query retries',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-retries',
      }
    - {
        title: 'TanStack Query: Suspense',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/suspense',
      }
---

:::no-1to1
Ember shows loading and error UI in two places: route substates while a `model()` hook runs or fails, and template branches on a task's `isRunning`. A query gives each component one status to read, and it tells the first load apart from later background refetches. Closest approach: branch on `isPending` and `isError` in the component, or let Suspense and an error boundary do the branching.
:::

## Pending, error, success {#pending}

A query is always in one of three states. `isPending` means there is no data yet. `isError` means the last attempt failed and there is nothing to show. Otherwise the query has `data`. Checking them in that order, with early returns, is the usual shape of a component that reads a query. TypeScript narrows `data` for you: after the two checks it is no longer `undefined`.

An ember-concurrency task offers similar flags (`isRunning`, `last.isError`, `last.value`), which is why the pair below lines up. The difference is where they live. The task belongs to one component instance. A query belongs to the cache, so two components using the same key share the same status.

## Code {#code}

### A list with all three states {#user-list}

Both components load names, show a message while loading, an alert on failure with a retry button, and the list on success.

::pair{id=user-list title="Loading, error and data" ember="loading-and-errors/user-list.gts" ember-hbs="loading-and-errors/hbs/user-list.hbs+loading-and-errors/hbs/user-list.ts" react="loading-and-errors/UserList.tsx"}

## Retries come built in {#errors}

TanStack Query retries a failed request three times, with growing delays, before `isError` turns true. Your error message therefore appears several seconds after the first failure. That default suits flaky networks, but a 404 or a validation error will not improve on retry. Lower the `retry` option for such queries, or set it to a function that inspects the error. `refetch()` is the manual retry, like the button above.

## Background refetches {#fetching}

`isPending` is true only while there is no data. When a stale query refetches on window focus, it keeps its old `data` and sets `isFetching` instead. Use `isFetching` for a small spinner or a dimmed list, and keep the data on screen. A task's `isRunning` cannot tell the difference, because a task has no notion of data that is already showing.

## Keeping the old list on screen {#placeholder}

When the key changes, for example after a new search term, the new key has no data, so `isPending` is true again and the list disappears. A task keeps `last.value` from the previous run, which is why the Ember version does not flicker. Set `placeholderData: keepPreviousData` on the query, using the helper exported by TanStack Query, and the component keeps the previous result while the new one loads. `isPlaceholderData` tells you which one you are showing.

## Suspense and boundaries {#suspense}

Ember has no counterpart to this style. With `useSuspenseQuery`, the component never sees a pending or error state. It simply reads `data`. While the data loads, React shows the nearest `<Suspense fallback>`. On failure, the nearest error boundary renders instead. You write the loading and error UI once, above a group of components. See [Suspense](doc:suspense) and [Error boundaries](doc:error-boundaries), and for route-level screens [Pending and error routes](doc:pending-and-error).

:::gotchas

1. **Showing a spinner on `isFetching`** — background refetches blank the screen each time the window regains focus. Use `isPending` for the first load and `isFetching` for a subtle indicator.
2. **Waiting for `isError` on a 404** — the default retries delay the message by seconds. Set `retry: false`, or a function that skips client errors.
3. **Reading `data` before checking status** — `data` is `undefined` while pending, and TypeScript says so. Return early on `isPending` and `isError` first.
4. **Mixing `useSuspenseQuery` with `isPending` checks** — the status flags never fire in suspense mode. Pick one style per component.
   :::
