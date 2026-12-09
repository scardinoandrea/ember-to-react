---
id: queries
title: '`findRecord` / `query` / `request` → queries'
summary: 'Store reads become `useQuery` calls, with query keys, staleness and caching handled by TanStack Query.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: '`store.query` / `request(query())`',
      react: '`useQuery` with a list key',
      strength: partial,
      anchor: list-queries,
    }
  - {
      ember: '`store.findRecord`',
      react: '`useQuery` keyed by id',
      strength: partial,
      anchor: single-record,
    }
  - {
      ember: 'route `model()` hook',
      react: 'route `loader` + `ensureQueryData`',
      strength: direct,
      anchor: route-loading,
    }
  - {
      ember: '`store.peekRecord`',
      react: '`queryClient.getQueryData`',
      strength: partial,
      anchor: cache-reads,
    }
  - { ember: 'identity map', react: 'no equivalent', strength: none, anchor: cache-reads }
keywords:
  ember: [findRecord, query, request, store, peekRecord, ember data, model hook]
  react: [useQuery, queryKey, queryFn, queryOptions, tanstack query, getQueryData]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Finding records',
        url: 'https://guides.emberjs.com/v6.12.0/models/finding-records/',
      }
    - {
        title: 'Ember Data 5.3 API: Store',
        url: 'https://api.emberjs.com/ember-data/5.3/classes/Store',
      }
  react:
    - {
        title: 'TanStack Query: Queries',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/queries',
      }
    - {
        title: 'TanStack Query: Query keys',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-keys',
      }
---

:::no-1to1
Ember Data's store holds one live record per type and id, and every query fills that shared identity map. TanStack Query caches responses, not records: each query key owns its own copy of the data, and nothing links a user in a list to the same user loaded alone. Reads map cleanly; code that relies on the shared records does not. Closest approach: one `useQuery` per read, with keys designed so related queries can be invalidated together.
:::

## Reads become queries {#list-queries}

A list read in Ember is `store.request(query('user', ...))`, or `store.query('user', ...)` in the classic API. In React you describe the same read with two things: a **query key** that names the data, such as `['users', { search }]`, and a **query function** that fetches it. `useQuery` runs the function, caches the result under the key and re-renders the component when the data arrives.

The key does the job that the model name plus query parameters do in Ember. When `search` changes, the key changes, and TanStack Query fetches the new list. The old one stays in the cache.

## Code {#code}

### A filtered user list {#user-list}

The Ember side shows both Ember Data styles. The React side is a hook built from `queryOptions`, so the same definition can also be used outside components.

::pair{id=user-list title="Users matching a search" ember="queries/load-users.ts" ember-classic="queries/load-users-classic.ts" react="queries/useUsers.ts"}

### One record by id {#single-record}

`findRecord` becomes a query whose key ends with the id. Starting the key with `'users'` keeps every user query under one prefix, which matters once you invalidate after a save (see [mutations](doc:mutations)).

::pair{id=user title="One user by id" ember="queries/load-user.ts" ember-classic="queries/load-user-classic.ts" react="queries/useUser.ts"}

## Loading in a route {#route-loading}

If you load data in a route's `model()` hook today, the TanStack Router equivalent is a route `loader` that calls `queryClient.ensureQueryData(usersQuery(search))`. The component then calls `useQuery` with the same options and gets the cached result straight away. [Loaders](doc:loaders) covers this in detail.

## Reading the cache {#cache-reads}

`store.peekRecord('user', id)` returns a record only if it is already loaded. The nearest React call is `queryClient.getQueryData(['users', id])`, which looks up one cache entry by its exact key. It will not find a user that only arrived as part of a list, because the list lives under a different key. [What React Query doesn't replace](doc:react-query-gaps) covers the identity map and the other store features.

:::gotchas

1. **Building keys by hand in many places** — a typo in one key creates a second cache entry that is never updated. Define each key once with `queryOptions` and reuse it.
2. **Expecting a list query to fill single-record lookups** — each key caches its own copy. Seed detail entries yourself if you need them, or read from the list.
3. **Leaving the abort signal out of `queryFn`** — TanStack Query can cancel a request it no longer needs only if the fetch uses the `signal` it passes in.
4. **Fetching in `useEffect` with `useState`** — you lose caching, deduplication and retries. Use `useQuery` for server data.
   :::
