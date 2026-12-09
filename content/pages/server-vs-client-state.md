---
id: server-vs-client-state
title: 'Server state vs client state'
summary: 'The Ember Data store mixes both; React keeps server data in a query cache and UI state in components.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'Store records',
      react: 'Query cache entries',
      strength: partial,
      anchor: server-state,
    }
  - {
      ember: 'Route `model()` data',
      react: '`useQuery` data',
      strength: partial,
      anchor: server-state,
    }
  - { ember: '`@tracked` UI field', react: '`useState`', strength: direct, anchor: client-state }
  - { ember: 'Getter over both', react: 'Value derived in render', strength: direct, anchor: mixed }
keywords:
  ember: [store, ember data, model hook, tracked, app state, record]
  react: [server state, client state, useQuery, useState, query cache, tanstack query]
refs:
  ember:
    - { title: 'Ember Guides 6.12: Models', url: 'https://guides.emberjs.com/v6.12.0/models/' }
    - {
        title: "Ember Guides 6.12: Specifying a route's model",
        url: 'https://guides.emberjs.com/v6.12.0/routing/specifying-a-routes-model/',
      }
  react:
    - {
        title: 'TanStack Query: Important defaults',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults',
      }
    - {
        title: 'React docs: Choosing the state structure',
        url: 'https://react.dev/learn/choosing-the-state-structure',
      }
---

:::no-1to1
Ember Data's store holds records from the server, and in daily work you treat it, route models and `@tracked` fields as one thing: app state. React splits state in two: a query cache for data a server owns, and component state for everything else. Closest approach: for each value, ask who owns it. The server means `useQuery`; you mean `useState`.
:::

## Two kinds of state {#two-kinds}

In an Ember app, a `User` record, a `@tracked filter` field and a service holding the current tab all feel alike. They are objects you read in templates and change by assignment. Ember Data blurs the line further: a record you edit locally is the object the server knows about.

React asks you to separate them from the start. **Server state** is data that lives somewhere else, of which you only hold a copy. It can go stale, it can fail to load, and other people can change it while you look at it. **Client state** is everything the server never hears about: a filter box, an open menu, a half-typed draft.

Most of the bugs people hit in their first React data code come from putting a value in the wrong half.

## Server state is a cache {#server-state}

TanStack Query treats server data as a cache with a lifetime. Each entry has a key, a status and a timestamp, and the library decides when to fetch it again: on mount, on window focus, after a reconnect, or when you invalidate it. You do not assign to a cache entry. To change what the server has, you send a request, then tell the cache what is now stale. [Mutations](doc:mutations) covers the write side and [Queries](doc:queries) covers reads.

That is why a route's `model()` result and a store record both land on the same hook. `useQuery` hands you `data`, and you treat it as read-only.

## Client state stays in components {#client-state}

Filters, selections and form drafts belong in `useState`, or in the URL when they should survive a reload (see [Controllers](doc:controllers)). Two habits go wrong here. One is copying query data into `useState` so you can "edit" it: the copy goes stale and never sees the refetch. The other is the reverse, pushing UI flags into the query cache. [Tracked state](doc:tracked-to-usestate) covers the basics of `useState`.

## Code {#code}

### A filtered list {#filter}

Both versions show users and a text filter. The users are server state. The filter text is client state. The Ember component receives `@users` from its route's `model()` hook, so the data is already there when it renders. The React component asks the cache itself, which also covers the moment before the data arrives, when `data` is still `undefined`.

::pair{id=user-filter title="Server data and a local filter" ember="server-vs-client-state/user-filter.gts" ember-hbs="server-vs-client-state/hbs/user-filter.hbs+server-vs-client-state/hbs/user-filter.ts" react="server-vs-client-state/UserFilter.tsx"}

## Mixing the two {#mixed}

The visible list depends on both halves. In Ember a getter combines them. In React you compute the same value while rendering: filter the server data with the client state, and do not store the result anywhere. When a refetch brings new users, the next render filters the new list. A stored copy would freeze at the moment you saved it.

:::gotchas

1. **Copying query data into `useState` to edit it** — the copy ignores later refetches and drifts from the server. Keep a draft of the changed fields only, and merge it at render.
2. **Treating the query cache as a store you assign to** — there is no `record.name = x` that updates every view. Send a mutation, then invalidate.
3. **Putting a UI flag in the query cache** — the cache can drop entries when they go unused, and the flag goes with them. Use `useState` for state the server never sees.
4. **Using one `useState` for a whole fetched object** — it blends two owners. Fetch with `useQuery`, and keep only the user's input in state.
   :::
