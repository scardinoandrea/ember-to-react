---
id: suspense
title: 'Route `model()` waits → component Suspense & `use`'
summary: 'Ember suspends only at the route level; React lets any component suspend while its data loads.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'route `model()` waits',
      react: '`useSuspenseQuery`',
      strength: partial,
      anchor: suspending,
    }
  - {
      ember: '`loading` substate template',
      react: '`Suspense` fallback',
      strength: partial,
      anchor: fallback,
    }
  - {
      ember: 'one wait per route',
      react: 'one boundary per region',
      strength: none,
      anchor: boundaries,
    }
  - { ember: 'awaiting a promise', react: '`use(promise)`', strength: partial, anchor: use }
keywords:
  ember: [model, loading substate, loading template, route, RSVP, asynchronous routing, await]
  react: [Suspense, useSuspenseQuery, use, fallback, boundary, suspend, loading state]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Asynchronous routing',
        url: 'https://guides.emberjs.com/v6.12.0/routing/asynchronous-routing/',
      }
    - {
        title: 'Ember Guides 6.12: Loading and error substates',
        url: 'https://guides.emberjs.com/v6.12.0/routing/loading-and-error-substates/',
      }
  react:
    - { title: 'React docs: Suspense', url: 'https://react.dev/reference/react/Suspense' }
    - { title: 'React docs: use', url: 'https://react.dev/reference/react/use' }
    - {
        title: 'TanStack Query: Suspense',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/suspense',
      }
---

:::no-1to1
In Ember, the router waits. A route's `model()` returns a promise, the transition pauses, and an optional `loading` template shows while it does. The pause covers the whole route. In React any component can suspend, and the nearest `<Suspense>` above it shows a fallback. Nothing in React says "the route is ready"; you decide where each wait appears. Closest approach: one boundary per region of the page, and a route loader that starts the fetches early.
:::

## Components can wait {#suspending}

With `model()` you resolve all of a route's data before any of its template renders. The template can then read `@model` as plain values, with no loading states to handle.

`useSuspenseQuery` gives a component the same convenience. It returns `data` that is always defined. If the data is not cached yet, the hook pauses rendering of that component instead of returning `undefined`, and React shows a fallback until the fetch finishes. You write the happy path and leave the loading state to the boundary. Compare `useQuery`, where you check `isPending` in every component.

## The loading template becomes a fallback {#fallback}

The `loading` substate is a template that the router shows for a whole route, or for a route and its children. The React version is a `<Suspense fallback={...}>` element placed in the tree. The fallback is any element, such as a skeleton or a line of text, and it replaces only the part inside the boundary.

If you load data in a route, a TanStack Router `loader` can call `ensureQueryData` first, so the cache is warm when the component renders and the fallback rarely shows. [Loaders](doc:loaders) goes into the detail.

## One wait or many {#boundaries}

An Ember route holds back its whole template until `model()` settles, even when one request is slow and the rest are fast. React lets you cut the page into regions. Each region gets its own boundary and its own fallback, and each appears when its data is ready. Parts that are quick are not held hostage by parts that are slow.

If one region needs several requests, ask for them together with `useSuspenseQueries`, which runs them in parallel. Two `useSuspenseQuery` calls in a row would pause at the first and reach the second only after it resolves. Put the boundary where you want the single, shared fallback to appear.

## Reading a promise with `use` {#use}

`use(promise)` reads a promise during render and suspends the component until it settles. It is the plain-promise cousin of `useSuspenseQuery`. The catch is that the promise must be the same one on every render. Create it outside the component, or take it from a cache, a prop or a loader. A promise made inside the component is replaced on each render and never settles in time. For server data, `useSuspenseQuery` solves this for you.

## Code {#code}

### One component waits {#user-page}

The Ember route resolves a user before it shows the template. The React component suspends, and its parent supplies the fallback.

::pair{id=user-page title="Wait for a user" ember="suspense/user-route.ts+suspense/user-page.gts" ember-hbs="suspense/hbs/user.hbs+suspense/hbs/user.ts" react="suspense/UserPage.tsx"}

### Independent regions {#dashboard}

The Ember route needs both requests before it renders anything. In React each panel has its own boundary, so the faster one appears first.

::pair{id=dashboard title="Two panels, two waits" ember="suspense/dashboard-route.ts+suspense/dashboard-page.gts" ember-hbs="suspense/hbs/dashboard.hbs+suspense/hbs/dashboard.ts" react="suspense/Dashboard.tsx"}

:::gotchas

1. **Creating the promise inside the component you pass to `use`** — each render makes a new promise, so it never settles. Create it outside, or use `useSuspenseQuery`.
2. **Fetching in a child of a component that suspends** — the child cannot start until the parent finishes, so requests run one after another. Start both from a loader.
3. **One `<Suspense>` at the root of the app** — any wait blanks the whole page. Place boundaries near the regions that load.
4. **Wrapping `useSuspenseQuery` in `try`/`catch`** — a failed fetch is thrown to the nearest error boundary, not to your code. See [`error` substates → error boundaries](doc:error-boundaries).
5. **Expecting no flicker on later updates** — a visible region that suspends again swaps back to its fallback. Mark the update as a transition; see [Keeping old UI during loads](doc:transitions).
   :::
