---
id: error-boundaries
title: '`error` substates → error boundaries'
summary: 'Error boundaries catch rendering errors per component subtree; Ember handles errors at the route level.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'route `error` substate',
      react: 'route `errorComponent`',
      strength: partial,
      anchor: error-substate,
    }
  - {
      ember: '`try`/`catch` in a task',
      react: 'error boundary',
      strength: partial,
      anchor: boundaries,
    }
  - {
      ember: '"try again" in the error template',
      react: '`QueryErrorResetBoundary`',
      strength: partial,
      anchor: reset,
    }
  - {
      ember: 'app-wide error handler',
      react: '`onCaughtError` root option',
      strength: partial,
      anchor: global-handlers,
    }
keywords:
  ember: [error substate, error template, error route, try catch, rejected model, onerror]
  react:
    [
      error boundary,
      getDerivedStateFromError,
      errorComponent,
      QueryErrorResetBoundary,
      onCaughtError,
      onUncaughtError,
    ]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Loading and error substates',
        url: 'https://guides.emberjs.com/v6.12.0/routing/loading-and-error-substates/',
      }
    - {
        title: 'Ember Guides 6.12: Asynchronous routing',
        url: 'https://guides.emberjs.com/v6.12.0/routing/asynchronous-routing/',
      }
  react:
    - {
        title: 'React docs: Component (error boundaries)',
        url: 'https://react.dev/reference/react/Component',
      }
    - {
        title: 'TanStack Query: QueryErrorResetBoundary',
        url: 'https://tanstack.com/query/latest/docs/framework/react/reference/QueryErrorResetBoundary',
      }
    - {
        title: 'TanStack Router: Data loading',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/data-loading',
      }
    - {
        title: 'React docs: createRoot',
        url: 'https://react.dev/reference/react-dom/client/createRoot',
      }
---

:::no-1to1
Ember handles errors where it loads: when a route's `model()` rejects, the router enters an `error` substate and shows that route's error template. Errors inside a component are yours to catch. React reverses this. An error thrown while rendering any component goes to the nearest error boundary above it, which replaces only its own subtree. Closest approach: one `errorComponent` per route for loading failures, plus boundaries around risky regions inside a page.
:::

## Route error substates {#error-substate}

An `error` template belongs to a route or its parent. It receives the error as `@model`, and the router shows it in place of the route that failed. This is the same idea as the `loading` substate, for failure instead of waiting.

TanStack Router gives each route an `errorComponent` option. It is rendered when the route's loader throws or a component under it throws while rendering, and it receives the error and a `reset` function. The shape is familiar: a template per route that stands in when something goes wrong. [Loading / error / not-found routes](doc:pending-and-error) covers the router side.

## Boundaries inside a page {#boundaries}

Ember components have no counterpart. A task wraps its own work in `try`/`catch`, stores the message in a tracked field, and the template checks it, as the sample's Ember side does.

In React, a boundary is a class component that defines `static getDerivedStateFromError`. React calls it when a descendant throws during render, and the boundary stores the error and renders a fallback instead of its children. The class is short, you write it once, and you wrap it around any region whose failure should not take the page down. A function component cannot be a boundary, because hooks have no equivalent.

Boundaries catch errors thrown while rendering. They do not catch errors in event handlers, timers or promise callbacks. Handle those with `try`/`catch`, and store the failure in state if you want to display it.

## Where to put them {#placement}

Think of three layers. The router's `errorComponent` handles a failed route, so the rest of the app, such as the navigation, stays usable. A boundary around each independent widget keeps one failing panel from hiding its neighbours. A last boundary near the root catches whatever is left and offers a reload. Each layer shows a fallback sized for its place, which is a full page at the top and a small notice in a widget.

Put a `Suspense` boundary just inside each error boundary, as the sample does. Together they give a region its loading state and its failure state in one place. [Suspense](doc:suspense) covers the first half.

## Retrying {#reset}

A failed query stays failed in the cache. If your "Try again" button only clears the boundary, the child renders again, reads the same cached error and throws again. `QueryErrorResetBoundary` provides a `reset` function that clears the error state of the queries under it, so passing it to your boundary's reset makes the retry fetch again. Ember's task is simpler because performing it again starts fresh.

## Logging and global handlers {#global-handlers}

Boundaries are for showing something useful. Reporting is a separate job. Pass `onCaughtError` to `createRoot` to see every error a boundary catches, and `onUncaughtError` for the ones nothing catches. This is the place to send errors to your monitoring tool, as you would hook in an app-wide handler in Ember.

## Code {#code}

### Load a user, show a retry on failure {#user-card}

Both versions load a name, show a message and a button if the load fails, and fetch again on click. The React side uses `useSuspenseQuery`, so the failure is thrown to the boundary instead of being handled inside the component.

::pair{id=user-card title="Error with a retry button" ember="error-boundaries/user-card.gts" ember-hbs="error-boundaries/hbs/user-card.hbs+error-boundaries/hbs/user-card.ts" react="error-boundaries/UserCard.tsx+error-boundaries/ErrorBoundary.tsx"}

:::gotchas

1. **Expecting a boundary to catch errors in an event handler** — handlers and timers run outside rendering, so boundaries never see them. Use `try`/`catch` and show the message from state.
2. **Putting the boundary inside the component that throws** — it only catches errors from its children. Wrap the component from the outside.
3. **Resetting only the boundary on retry** — the query still holds its error and throws again. Reset the query errors with `QueryErrorResetBoundary` too.
4. **Using a single boundary at the root** — one failed widget replaces the whole app. Add boundaries around independent regions, like route outlets.
5. **Trying to write the boundary as a function component** — it cannot work. Use a class with `getDerivedStateFromError`.
   :::
