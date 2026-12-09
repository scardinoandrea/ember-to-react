---
id: loaders
title: '`model()` hooks → loaders'
summary: '`model()` and `beforeModel` become `loader` with `ensureQueryData` and `beforeLoad`.'
kind: concept
match: direct
status: published
mapping:
  - { ember: '`model()` hook', react: 'route `loader`', strength: direct, anchor: model }
  - {
      ember: '`store.request` in `model()`',
      react: '`ensureQueryData`',
      strength: direct,
      anchor: model,
    }
  - {
      ember: '`beforeModel` guard',
      react: '`beforeLoad` + `redirect`',
      strength: direct,
      anchor: guards,
    }
  - {
      ember: '`@service` in a route',
      react: 'Router `context`',
      strength: partial,
      anchor: context,
    }
  - {
      ember: '`@model` in the template',
      react: '`useSuspenseQuery`',
      strength: partial,
      anchor: reading,
    }
keywords:
  ember: [model, beforeModel, afterModel, route, transitionTo, redirect, '@model']
  react: [loader, beforeLoad, ensureQueryData, redirect, context, useLoaderData, prefetch]
refs:
  ember:
    - {
        title: "Ember Guides 6.12: Specifying a route's model",
        url: 'https://guides.emberjs.com/v6.12.0/routing/specifying-a-routes-model/',
      }
    - {
        title: 'Ember Guides 6.12: Redirecting',
        url: 'https://guides.emberjs.com/v6.12.0/routing/redirection/',
      }
  react:
    - {
        title: 'TanStack Router: Data loading',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/data-loading',
      }
    - {
        title: 'TanStack Router: External data loading',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/external-data-loading',
      }
    - {
        title: 'TanStack Router: Authenticated routes',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes',
      }
---

## `model()` becomes `loader` {#model}

An Ember route's `model()` hook loads what the page needs and returns it. The router waits for it, then hands the result to the template as `@model`. In TanStack Router the hook is the route's `loader`, and the router waits for it before rendering the route.

What changes is who holds the data. A loader's return value could be used as the model, but with TanStack Query the better habit is to have the loader fill the query cache with `queryClient.ensureQueryData(...)` and let the component read the same query. The loader only guarantees the data is there, and the cache keeps it fresh afterwards. [Queries](doc:queries) defines the `userQuery` helper used below.

## Code {#code}

### Loading one user {#user}

Both routes load the user named in the URL. The Ember template reads `@model`. The React component asks the cache for the same query, which is already filled.

::pair{id=user-loader title="Load a user for a route" ember="loaders/user-route.ts+loaders/user.gts" ember-hbs="loaders/hbs/user.hbs+loaders/hbs/user.ts" react="loaders/userRoute.tsx"}

## Reading the data {#reading}

`useSuspenseQuery` returns `data` that is never `undefined`, because the loader has put it into the cache. If the cache is somehow empty, for example after garbage collection, the component suspends while it fetches. That is why the options come from one shared `userQuery`: the loader and the component then cannot disagree about the key. If you pass the loader's own return value to the component instead, you give up background refetching.

## Guards: `beforeModel` and `beforeLoad` {#guards}

`beforeModel` is where an Ember route checks a session and redirects. `beforeLoad` plays that part. It runs before any loader, and throwing `redirect({ to })` from it sends the user elsewhere without loading anything else. When the session changes, for example after sign-out, call `router.invalidate()` so the guards and loaders run again.

::pair{id=account-guard title="Redirect when signed out" ember="loaders/account-route.ts" react="loaders/accountRoute.ts"}

## Context replaces injection {#context}

Ember routes inject what they need with `@service`. A TanStack route function receives `context`, an object you pass once to `createRouter`. Put the `queryClient` and the session there and type it with `createRootRouteWithContext`. Every `loader` and `beforeLoad` gets it, including its types.

## What the loader waits for {#await}

Everything the loader returns, or awaits, holds up the route. Await what the page cannot render without. For secondary data, call `queryClient.prefetchQuery(...)` and do not await it. The loader finishes, the page appears, and the component's own query picks up the result when it lands. Ember's model hook has the same choice, though people usually return one big promise and wait for everything.

`ensureQueryData` returns cached data without a request when the entry exists, even if it is stale. The component's `useSuspenseQuery` then refetches in the background if the data is stale.

## Preloading on intent {#preload}

Because a loader is a plain function, the router can run it early. Set `defaultPreload: 'intent'` in `createRouter`, and hovering or focusing a link starts the loader before the click. Ember has no built-in equivalent.

## Parallel instead of sequential {#parallel}

Ember runs model hooks from the outermost route inward, and a child waits for its parent. TanStack Router runs all `beforeLoad` functions in order, then runs the loaders of nested routes at the same time. Independent requests no longer queue up, and a child cannot count on a parent's loader having finished.

:::gotchas

1. **Using the loader's return value and also `useQuery`** — you keep two copies of the data. Return `ensureQueryData` and read it through the query.
2. **Putting an auth check in a loader** — sibling loaders run in parallel and may still fire. Guard in `beforeLoad`.
3. **Expecting the child loader to wait for its parent** — they run together. Pass shared values through `beforeLoad` context, not parent loader data.
4. **Skipping `context` in `createRouter`** — `context.queryClient` is `undefined` at runtime. Pass it when you create the router.
   :::
