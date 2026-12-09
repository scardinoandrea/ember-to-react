---
id: controllers
title: 'Controllers → search params + component state'
summary: 'Query params move to search params; other controller state is lost on unmount unless you hoist it.'
kind: concept
match: none
status: published
mapping:
  - {
      ember: 'Controller `queryParams`',
      react: 'Validated search params',
      strength: partial,
      anchor: search-params,
    }
  - {
      ember: 'Other controller fields',
      react: '`useState` in a component',
      strength: partial,
      anchor: component-state,
    }
  - {
      ember: 'State kept between visits',
      react: 'State lost on unmount',
      strength: none,
      anchor: lifetime,
    }
  - {
      ember: 'Controller actions',
      react: 'Functions in the component',
      strength: direct,
      anchor: component-state,
    }
  - {
      ember: 'Shared controller state',
      react: 'Context or external store',
      strength: partial,
      anchor: hoist,
    }
keywords:
  ember: [controller, queryParams, setupController, singleton, action, tracked, '@controller']
  react: [search params, useState, component state, unmount, lifting state, context, validateSearch]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Controllers',
        url: 'https://guides.emberjs.com/v6.12.0/routing/controllers/',
      }
    - {
        title: 'Ember Guides 6.12: Query parameters',
        url: 'https://guides.emberjs.com/v6.12.0/routing/query-params/',
      }
  react:
    - {
        title: 'React docs: Preserving and resetting state',
        url: 'https://react.dev/learn/preserving-and-resetting-state',
      }
    - {
        title: 'TanStack Router: Search params',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/search-params',
      }
---

:::no-1to1
An Ember controller is a singleton that outlives visits to its route, so its fields hold page state that comes back when you return. React has no such object: a component's state is created on mount and discarded on unmount. Closest approach: URL-worthy state goes to search params, local state to `useState`, and anything that must outlive the page to a parent component, a context or a store.
:::

## What a controller held {#singleton}

A controller sits between a route and its template. It holds the page's tracked fields, its action methods, and the query params. Ember creates it once and reuses it for every visit, so a field you set stays set after you leave the page and return.

TanStack Router has no counterpart. A route has a component, and the component is a function that React mounts and unmounts as the URL changes. Its three jobs split up, and the next sections follow them.

## Query params move to the route {#search-params}

Fields listed in `queryParams` are the ones that belong in the URL. They become search params, validated by the route (see [Dynamic segments & query params](doc:route-params)). Read them with `useSearch()` and change them by navigating. The URL carries the state, so a reload or a shared link restores it.

## The rest is component state {#component-state}

Every other tracked field becomes `useState` in the route's component, and every action becomes a function in the same component. There is no `this`, and no separate class to wire to the template. This is [Tracked state](doc:tracked-to-usestate), applied to a page.

## Code {#code}

### Sorting and selecting {#sort}

Both pages sort by one of two fields and select a row. The sort is URL state on both sides. The selection is plain page state.

::pair{id=users-page title="URL state and page state" ember="controllers/users-controller.ts+controllers/users.gts" ember-hbs="controllers/hbs/users.hbs+controllers/hbs/users.ts" react="controllers/usersRoute.tsx"}

## The lifetime difference {#lifetime}

Run both versions. Select a row, go to another page and come back. The Ember page still shows the selection, because the controller kept it. The React page has forgotten it, because the component unmounted. The sort lives in the URL on both sides, so a reload or the back button restores it.

Often this is an improvement. A page that opens fresh each time is easier to reason about than one that remembers stale choices. When you do need the memory, you move it up or out.

## Hooks that disappear {#setup}

`setupController(controller, model)` copies route data onto the controller, and `resetController` clears it when you leave. Neither has a counterpart. The component reads loader or query data directly, so there is nothing to copy, and its state starts fresh on each mount, so there is nothing to reset. Code that existed only to move data between the two objects can be deleted.

## Keeping state alive {#hoist}

There are three places to put state that must outlive a page. A parent route's component stays mounted while its children change, so [lifting state](doc:lifting-state) into it keeps the value. A context shares it across a subtree ([Context](doc:context)). For app-wide values, an [external store](doc:external-stores) works. Server data needs none of this, because the query cache already outlives components.

:::gotchas

1. **Assuming a `useState` field survives navigation** — it resets whenever the component unmounts. Move it to the URL, a parent component or a store.
2. **Putting every old controller field in search params** — the URL fills with UI trivia. Keep only state worth sharing or reloading there.
3. **Looking for a controller to hold shared data** — there is none. Use the query cache for server data and a context or store for the rest.
4. **Forgetting defaults for search params** — a missing param becomes `undefined`. Return defaults from `validateSearch`.
   :::
