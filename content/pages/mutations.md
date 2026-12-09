---
id: mutations
title: '`save()` / `destroyRecord` → mutations & invalidation'
summary: 'Record saves and deletes become mutations that invalidate or update cached queries.'
kind: concept
match: partial
status: published
mapping:
  - { ember: '`record.save()`', react: '`useMutation`', strength: partial, anchor: save }
  - {
      ember: '`destroyRecord()`',
      react: '`useMutation` + invalidate',
      strength: partial,
      anchor: delete,
    }
  - {
      ember: 'Store updates every view',
      react: '`invalidateQueries`',
      strength: partial,
      anchor: invalidate,
    }
  - {
      ember: 'Save response updates record',
      react: '`setQueryData`',
      strength: partial,
      anchor: set-data,
    }
  - { ember: '`rollbackAttributes()`', react: 'Discard form draft', strength: none, anchor: drafts }
keywords:
  ember: [save, destroyRecord, updateRecord, deleteRecord, rollbackAttributes, createRecord]
  react: [useMutation, mutate, invalidateQueries, setQueryData, removeQueries, onSuccess]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Creating, updating and deleting',
        url: 'https://guides.emberjs.com/v6.12.0/models/creating-updating-and-deleting-records/',
      }
    - {
        title: 'Ember Data 5.3 API: Store',
        url: 'https://api.emberjs.com/ember-data/5.3/classes/Store',
      }
  react:
    - {
        title: 'TanStack Query: Mutations',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/mutations',
      }
    - {
        title: 'TanStack Query: Invalidations from mutations',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/invalidations-from-mutations',
      }
    - {
        title: 'TanStack Query: Updates from mutation responses',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/updates-from-mutation-responses',
      }
---

:::no-1to1
In Ember Data you change a record in place and call `save()`. Every template showing that record updates at once, because the store holds one shared copy. A mutation only sends a request. The cache is separate, so nothing on screen changes until you refresh or rewrite the affected queries. Closest approach: `useMutation` for the request, then `invalidateQueries` or `setQueryData` in `onSuccess`.
:::

## Saving is a mutation {#save}

A write in Ember is two steps: assign to the record, then `save()` it (or pass it to the `updateRecord` builder with `store.request`). The edit happens first, locally, and the request follows.

In TanStack Query a write is one step. `useMutation` takes a function that sends the request, and you call `mutate` with the values to send. The hook gives you `isPending`, `isError` and `error` for the button and the message, and it never edits any cached data on its own.

## Nothing updates by itself {#invalidate}

After a successful write, you decide what to refresh. The usual answer is `invalidateQueries` with a key prefix: every matching query is marked stale, and the ones on screen refetch. Naming list and detail keys under one prefix, as [Queries](doc:queries) does with `'users'`, makes this a single line. Returning the promise from `onSuccess` keeps the mutation pending until the refetch finishes, so a spinner covers the whole round trip.

## Code {#code}

### Renaming a user {#rename}

The Ember side edits the record first, then sends it. The React side sends first, then invalidates.

::pair{id=rename-user title="Rename and refresh" ember="mutations/rename-user.ts" ember-classic="mutations/rename-user-classic.ts" react="mutations/useRenameUser.ts"}

## Deleting {#delete}

`destroyRecord()` removes the record from the store, and every list that included it drops it. With a mutation you remove the detail entry from the cache, so nothing keeps showing a user that no longer exists, then invalidate the lists. Order matters: removing first stops a refetch of a record the server would answer with a 404.

::pair{id=delete-user title="Delete and clean up" ember="mutations/delete-user.ts" ember-classic="mutations/delete-user-classic.ts" react="mutations/useDeleteUser.ts"}

## Creating records {#create}

Ember lets you call `store.createRecord('user', {...})` and get an object at once, with no id until the save returns. React has no such step. A new user is a plain object you hand to `mutate`, and the server's reply is the first time an id exists. The usual follow-up is the same as for a rename: invalidate the list key, so the new row appears.

## Status and per-call callbacks {#status}

A mutation reports `isPending`, `isError`, `error` and `isSuccess` for the form that triggered it, so a "Saving..." label needs no extra state. `mutate(values, { onSuccess })` accepts callbacks for one call, which suits closing a dialog or navigating away. Callbacks given to `useMutation` run for every call and suit cache work. Use `mutateAsync` only when you need a promise to `await`, and handle its rejection.

## Writing the response into the cache {#set-data}

Invalidation costs an extra request. When the server returns the saved record, `queryClient.setQueryData(['users', id], savedUser)` writes it straight into the detail entry. Lists still need an invalidation, because the cache does not know which of them contain that user. To show a change before the server answers, see [Optimistic UI](doc:optimistic-ui).

## Local edits are not tracked {#drafts}

Ember Data marks a record dirty when you change it and can undo with `rollbackAttributes()`. The cache has no such state. Keep the draft in the form, with `useState`, and send it on submit. [What React Query doesn't replace](doc:react-query-gaps) shows the pattern.

:::gotchas

1. **Expecting a saved edit to show up everywhere** — the cache is not a shared object, so other queries stay stale. Invalidate the shared key prefix, or write the response with `setQueryData`.
2. **Forgetting to return the invalidation from `onSuccess`** — `isPending` ends before the refetch does, so the screen flashes old data. Return the promise.
3. **Invalidating a key that nothing uses** — a typo in the key matches nothing and fails silently. Build keys from one `queryOptions` helper.
4. **Calling `mutate` twice on a double click** — a mutation does not drop duplicates. Disable the button while `isPending`.
5. **Deleting, then refetching the deleted record** — the detail query gets a 404 and shows an error. Call `removeQueries` for that key first.
   :::
