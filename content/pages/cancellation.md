---
id: cancellation
title: 'Cancellation & lifetime'
summary: 'Automatic task cancellation becomes `AbortSignal` in queries and cleanup functions in effects.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'task cancelled on destroy',
      react: '`signal` in `queryFn`',
      strength: partial,
      anchor: query-cancellation,
    }
  - {
      ember: '`task.cancelAll()`',
      react: '`queryClient.cancelQueries`',
      strength: partial,
      anchor: manual-cancel,
    }
  - {
      ember: '`registerDestructor`',
      react: '`useEffect` cleanup',
      strength: direct,
      anchor: effect-cleanup,
    }
  - {
      ember: '`finally` in a task',
      react: 'cleanup function',
      strength: partial,
      anchor: effect-cleanup,
    }
keywords:
  ember: [cancel, cancelAll, willDestroy, registerDestructor, destroyable, TaskCancelation, finally]
  react: [AbortSignal, AbortController, cancelQueries, useEffect, cleanup, unmount, signal]
refs:
  ember:
    - {
        title: 'ember-concurrency: Cancelation',
        url: 'https://ember-concurrency.com/docs/cancelation',
      }
    - {
        title: 'Ember API 6.12: registerDestructor',
        url: 'https://api.emberjs.com/ember/6.12/functions/@ember%2Fdestroyable/registerDestructor',
      }
  react:
    - {
        title: 'TanStack Query: Query cancellation',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation',
      }
    - { title: 'React docs: useEffect', url: 'https://react.dev/reference/react/useEffect' }
    - {
        title: 'React docs: Synchronizing with Effects',
        url: 'https://react.dev/learn/synchronizing-with-effects',
      }
---

:::no-1to1
In ember-concurrency, every task is cancelled for you when the object that started it is destroyed, and a `finally` block gets to clean up. React has no single lifetime to hook into, so cancellation is handled per tool: queries use an `AbortSignal`, and effects return a cleanup function. Closest approach: pass the signal to `fetch` in query functions, and write a cleanup for every effect that starts something.
:::

## Queries cancel through the signal {#query-cancellation}

When a component with a running task is torn down, ember-concurrency cancels the task and your `finally` block runs. Most Ember code uses that block to abort the underlying `fetch` with an `AbortController`.

TanStack Query hands your `queryFn` an `AbortSignal` in its argument. If you pass it to `fetch`, the request is aborted when no component is using the query any more, for example after an unmount or after the key changes. If you never read the signal, the request keeps going and its result is cached anyway. That is a safe default, but it wastes bandwidth.

## Cancelling by hand {#manual-cancel}

`task.cancelAll()` stops every running instance. The query-side tool is `queryClient.cancelQueries({ queryKey })`. It aborts matching in-flight fetches and puts each query back in the state it had before the fetch started. Call it from a mutation's `onMutate` before an optimistic update, so a slow refetch cannot overwrite your change. There is no per-call handle like a task instance; you cancel by key. [Optimistic UI & form status](doc:optimistic-ui) covers optimistic updates.

## Cancelled is not failed {#cancel-vs-error}

ember-concurrency treats a cancelled task instance as neither a success nor an error: `last.value` stays empty and `catch` blocks do not run. TanStack Query behaves in a similar way. An aborted fetch does not put the query into its error state, and `isError` stays false. The query returns to its previous state, so if it had data before, you still see that data.

Your own code is different. If you wrap `fetch` in a `try`/`catch` inside the `queryFn`, you will catch the `AbortError` too. Rethrow it, or let it pass, rather than turning it into a message for the user.

## Effects clean up after themselves {#effect-cleanup}

Anything that is not server data, such as a listener, a timer or a subscription, needs a way to stop. In Ember you register a destructor on the owner. In React the effect returns a function, and React calls it when the component unmounts or before the effect runs again.

The cleanup must undo exactly what the setup did. In development, React [Strict Mode](https://react.dev/reference/react/StrictMode) runs setup, cleanup and setup again on mount to expose a missing cleanup.

## Code {#code}

### Loading with a cancellable request {#user-name}

Both versions load a user's name when they appear and abort the request if they disappear first. The Ember task aborts in `finally`; the query reads `signal`.

::pair{id=user-name title="Abort a request on teardown" ember="cancellation/user-name.gts" ember-hbs="cancellation/hbs/user-name.hbs+cancellation/hbs/user-name.ts" react="cancellation/UserName.tsx"}

### Cleaning up a listener {#online-status}

A component that watches the browser going online or offline must remove its listeners. `registerDestructor` and the effect cleanup play the same role here.

::pair{id=online-status title="Remove listeners on teardown" ember="cancellation/online-status.gts" ember-hbs="cancellation/hbs/online-status.hbs+cancellation/hbs/online-status.ts" react="cancellation/OnlineStatus.tsx"}

For browser state like this, React also has `useSyncExternalStore`, which does the subscribe and unsubscribe work for you. The effect version above is the general pattern.

:::gotchas

1. **Forgetting `signal` in `queryFn`** — the request is not aborted on unmount, so it finishes and fills the cache. Pass `{ signal }` to `fetch`.
2. **Expecting `cancelQueries` to stop a mutation** — it only touches queries. A running mutation always finishes.
3. **Adding a listener in an effect without cleanup** — it leaks, and Strict Mode will show two listeners firing. Return a function that removes it.
4. **Using `useEffect` to fetch so you can cancel it** — you rebuild what `useQuery` already does. Keep effects for non-server work.
5. **Treating a cancelled request as an error** — `fetch` rejects with an `AbortError`. TanStack Query handles it for you; in your own code, check for it before showing a message.
   :::
