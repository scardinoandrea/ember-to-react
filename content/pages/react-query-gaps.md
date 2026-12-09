---
id: react-query-gaps
title: "What React Query doesn't replace"
summary: 'Identity map, dirty tracking, request coalescing and cache unloading have no React Query equivalent.'
kind: concept
match: none
status: published
mapping:
  - { ember: 'Identity map', react: 'No equivalent', strength: none, anchor: identity-map }
  - { ember: '`hasDirtyAttributes`', react: 'Compare draft to data', strength: none, anchor: dirty }
  - {
      ember: '`coalesceFindRequests`',
      react: 'Batch endpoint in `queryFn`',
      strength: none,
      anchor: coalescing,
    }
  - { ember: '`unloadRecord`', react: '`removeQueries`', strength: partial, anchor: unloading }
  - { ember: '`peekRecord`', react: '`getQueryData`', strength: partial, anchor: identity-map }
keywords:
  ember:
    [
      identity map,
      hasDirtyAttributes,
      rollbackAttributes,
      coalesceFindRequests,
      unloadRecord,
      peekRecord,
    ]
  react: [removeQueries, gcTime, getQueryData, setQueryData, dirty, draft, batching]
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
        title: 'TanStack Query: Caching',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/caching',
      }
    - {
        title: 'TanStack Query: Important defaults',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults',
      }
---

:::no-1to1
Ember Data's store does four jobs TanStack Query does not. It keeps one shared record per type and id, tracks unsaved edits, merges lookups into fewer requests, and unloads records on demand. The query cache stores responses by key and nothing more. Closest approach: design query keys that invalidate together, keep drafts in form state, and use `removeQueries` for cleanup.
:::

## No identity map {#identity-map}

The store guarantees that `user 1` is one object. A list, a detail page and a sidebar all hold the same instance, so an edit in one shows up in all. TanStack Query has no such object. The list response, the detail response and the sidebar response each live under their own key, as separate copies of the data.

This has practical effects. A change must reach every key that shows the user, usually through an invalidation on a shared prefix ([Mutations](doc:mutations)). `getQueryData` is the closest thing to `peekRecord`, but it reads one exact key, and it will not find a user who only appeared inside a list ([Queries](doc:queries)).

## No dirty tracking {#dirty}

A record knows when it has unsaved changes (`hasDirtyAttributes`) and can undo them (`rollbackAttributes`). Query data is a snapshot of what the server said, so there is nothing to mark dirty. The edit lives in your form, and "dirty" is a comparison between the draft and the data. Form libraries can track this for larger forms ([Forms](doc:forms)).

## Code {#code}

### Discarding edits {#editor}

Both editors show a name field and a Discard button that appears only after a change. In Ember the field edits the record directly. In React it edits a draft and leaves the cached user alone.

::pair{id=user-editor title="Unsaved changes and discard" ember="react-query-gaps/user-editor.gts" ember-hbs="react-query-gaps/hbs/user-editor.hbs+react-query-gaps/hbs/user-editor.ts" react="react-query-gaps/UserEditor.tsx"}

The React draft starts from `user.name` and does not follow later changes. To reset it when another user is shown, give the component a `key` of the user's id. See [Initial state and reset](doc:initial-state-and-reset).

## No request coalescing {#coalescing}

With the legacy adapter, Ember Data can merge several `findRecord` calls made close together into one request for many ids. TanStack Query does less here. It does share one in-flight request between components that use the same key, but different keys always mean different requests. If the number of calls matters, ask the server for a batch endpoint, and write a `queryFn` that fetches many ids at once under one key.

## Seeding one entry from another {#seed}

The gap is smaller than it sounds when you decide where data should be shared. A detail query can start from a list the cache already holds: give `useQuery` an `initialData` function that finds the user in the cached list, and pass `initialDataUpdatedAt` so the entry's age is honest. The detail page then renders at once and still refetches if the data is stale. It is explicit work that the identity map did for free.

## Unloading {#unloading}

`store.unloadRecord(user)` drops one record from memory. The nearest call is `queryClient.removeQueries` for the key. You rarely need it, since unused queries are collected on their own after `gcTime`, which is five minutes by default.

::pair{id=forget-user title="Drop a user from memory" ember="react-query-gaps/forget-user.ts" react="react-query-gaps/forgetUser.ts"}

:::gotchas

1. **Expecting an edit to appear in every view** — the cache has no shared object. Invalidate the shared key prefix after the write.
2. **Looking up a list item with `getQueryData`** — it reads one exact key and returns `undefined`. Read the list query, or seed the detail key.
3. **Editing cached data directly to track changes** — you change a snapshot that a refetch overwrites. Keep a separate draft.
4. **Relying on `gcTime` to free memory at once** — an unused query stays cached for five minutes. Call `removeQueries` when it must go now.
   :::
