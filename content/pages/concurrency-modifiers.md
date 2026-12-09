---
id: concurrency-modifiers
title: '`restartable` / `drop` / `enqueue` / `keepLatest`'
summary: 'Each modifier maps to a different tool: query keys, pending guards, mutation scopes or a hand-written queue.'
kind: concept
match: partial
status: published
mapping:
  - { ember: '`restartable`', react: 'a new query key', strength: partial, anchor: restartable }
  - { ember: '`drop`', react: '`isPending` guard', strength: partial, anchor: drop }
  - { ember: '`enqueue`', react: 'mutation `scope`', strength: partial, anchor: enqueue }
  - { ember: '`keepLatest`', react: 'hand-written hook', strength: none, anchor: keep-latest }
keywords:
  ember:
    [
      restartable,
      drop,
      enqueue,
      keepLatest,
      restartableTask,
      dropTask,
      enqueueTask,
      keepLatestTask,
      concurrency,
    ]
  react: [scope, useMutation, isPending, queryKey, mutation scope, queue]
refs:
  ember:
    - {
        title: 'ember-concurrency: Task concurrency',
        url: 'https://ember-concurrency.com/docs/task-concurrency',
      }
    - {
        title: 'ember-concurrency: Advanced task concurrency',
        url: 'https://ember-concurrency.com/docs/task-concurrency-advanced',
      }
  react:
    - {
        title: 'TanStack Query: Mutations',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/mutations',
      }
    - {
        title: 'TanStack Query: Query keys',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-keys',
      }
    - { title: 'React docs: useRef', url: 'https://react.dev/reference/react/useRef' }
---

:::no-1to1
ember-concurrency sets the concurrency policy with one word on the task: `restartable`, `drop`, `enqueue` or `keepLatest`. React has no task object, so each policy lives somewhere else, and one of them has no built-in at all. Closest approach: choose the tool by the kind of work, a read or a write, and add a hand-written guard only where TanStack Query has none.
:::

## `restartable`: the latest input wins {#restartable}

A restartable task cancels the running call when a new one arrives. The usual use is a search box: only the newest term matters.

In React you do not restart anything. You put the input in the query key, and each key is its own request. When the key changes, the older request is cancelled if your `queryFn` passes the `signal` on to `fetch`, and its result can never replace a newer one. [Tasks: where each part goes](doc:tasks-overview) shows the search box side by side, and [Debounced search that stays responsive](doc:responsive-search) takes it further.

## `drop`: ignore clicks while busy {#drop}

A `dropTask` throws away every `perform` call made while one is running. It is the standard fix for a double-clicked Save button.

`useMutation` has no drop policy. Its `isPending` flag tells you a call is in flight, so you disable the button and return early from the handler. The guard is yours to write, but it is two lines and it sits next to the button it protects.

## Code {#code}

### `enqueue`: one at a time, in order {#enqueue}

An `enqueueTask` runs one call at a time and keeps the rest waiting in order. Use it when order matters, such as saving edits that build on each other.

TanStack Query v5 covers this for writes. Give a mutation a `scope` with an id, and mutations that share that id run serially instead of in parallel. The id is just a string, so two components can join the same queue by using the same one. Reads have no such option; they run in parallel by design.

::pair{id=save-queue title="Queue saves in order" ember="concurrency-modifiers/save-queue.gts" ember-hbs="concurrency-modifiers/hbs/save-queue.hbs+concurrency-modifiers/hbs/save-queue.ts" react="concurrency-modifiers/SaveQueue.tsx"}

### `keepLatest`: run, then run once more {#keep-latest}

A `keepLatestTask` runs one call at a time like `enqueue`, but it keeps only the newest waiting call and throws away the ones in between. Think of a sync button that is clicked five times while the first sync runs: you want one more sync afterwards, not five.

Neither React nor TanStack Query ships this policy. The sample below is a small hook built on two refs: one says a call is running, the other holds the newest waiting argument. Refs fit here because changing them should not cause a render. If you need this in many places, write the hook once and reuse it, like the task modifier it replaces.

::pair{id=sync-draft title="Sync the latest draft" ember="concurrency-modifiers/sync-draft.gts" ember-hbs="concurrency-modifiers/hbs/sync-draft.hbs+concurrency-modifiers/hbs/sync-draft.ts" react="concurrency-modifiers/SyncDraft.tsx+concurrency-modifiers/useKeepLatest.ts"}

## Picking a policy {#picking}

Start from the work, not the modifier. A read that follows an input needs a query key. A write that must not run twice needs a pending guard. Writes that must run in order need a scope. Anything with unusual rules needs a hook of your own, and by then it is worth asking whether the rule can be moved to the server.

:::gotchas

1. **Looking for a `maxConcurrency` option** — there is none on queries or mutations. Use a mutation `scope` for one at a time, or accept parallel calls.
2. **Using a different `scope` id per component** — the mutations no longer queue behind each other. Share one string constant for the whole queue.
3. **Skipping the `isPending` guard because a mutation "must handle it"** — it does not drop duplicate calls. Disable the button and return early.
4. **Putting the `keepLatest` state in `useState`** — setting it re-renders and can read stale values. Use refs for bookkeeping that never shows on screen.
5. **Expecting a scoped mutation to cancel the one before it** — scopes only delay later calls. Cancelling is a different job, covered in [Cancellation and lifetime](doc:cancellation).
   :::
