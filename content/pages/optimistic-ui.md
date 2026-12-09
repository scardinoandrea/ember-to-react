---
id: optimistic-ui
title: 'Optimistic UI & form status'
summary: '`useOptimistic` and `useFormStatus` give built-in optimistic state and pending status that Ember builds by hand.'
kind: concept
match: none
status: published
mapping:
  - {
      ember: 'tracked field set before the request',
      react: '`useOptimistic`',
      strength: none,
      anchor: optimistic,
    }
  - {
      ember: '`catch` that undoes the change',
      react: 'automatic revert',
      strength: none,
      anchor: revert,
    }
  - {
      ember: '`isRunning` passed as an arg',
      react: '`useFormStatus().pending`',
      strength: partial,
      anchor: form-status,
    }
  - {
      ember: '`rollbackAttributes()`',
      react: '`onMutate` plus `onError`',
      strength: partial,
      anchor: cache,
    }
keywords:
  ember:
    [optimistic, rollbackAttributes, isRunning, isSaving, 'ember-concurrency', pending, rollback]
  react:
    [useOptimistic, useFormStatus, optimistic updates, pending, onMutate, onError, 'form status']
refs:
  ember:
    - {
        title: 'Ember Data 5.3 API: rollbackAttributes',
        url: 'https://api.emberjs.com/ember-data/5.3/classes/Model/methods/rollbackAttributes',
      }
    - {
        title: 'ember-concurrency: Introduction',
        url: 'https://ember-concurrency.com/docs/introduction/',
      }
  react:
    - { title: 'React docs: useOptimistic', url: 'https://react.dev/reference/react/useOptimistic' }
    - {
        title: 'React docs: useFormStatus',
        url: 'https://react.dev/reference/react-dom/hooks/useFormStatus',
      }
    - {
        title: 'TanStack Query: Optimistic updates',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates',
      }
---

:::no-1to1
Ember has no built-in optimistic state. You set a tracked field before the request, undo it in a `catch`, and pass `isRunning` to the button by hand. React 19 adds `useOptimistic`, a temporary copy of state that snaps back when the action ends, and `useFormStatus`, which gives a child the pending flag of its form. Closest approach: `useOptimistic` inside a form action, or TanStack Query's `onMutate` with a rollback in `onError`.
:::

## Showing the result early {#optimistic}

An optimistic update shows the expected result before the server confirms it. In Ember you build that yourself: add the new item to a tracked array, send the request, and replace the item with the saved version when the answer comes back.

`useOptimistic(state, reducer)` gives you the same effect with one piece fewer. It returns the value to display, plus a function to add a temporary change. You call that function at the start of an action, and the list shows the draft until the action finishes.

## Undoing without code {#revert}

The Ember version needs a `try`/`catch` that removes the draft after a failure. With `useOptimistic`, the temporary change lasts only as long as the action. When it ends, React shows the real state again, whether the action succeeded or failed.

That has a consequence in the success case. The draft disappears when the action ends, so you must put the saved item into the real state before then. If you forget, the item vanishes after a moment.

## Status for a child component {#form-status}

In Ember, a submit button learns that a save is running because the parent passes `@running={{this.add.isRunning}}`. `useFormStatus` from `react-dom` removes that argument. A component rendered inside a `<form>` calls the hook and reads `pending`. It must be a child of the form, not the component that renders the form. The hook reads from the nearest enclosing form, much as context reads from the nearest provider, so a deeply nested button works without any prop drilling.

## Optimistic updates in the query cache {#cache}

For data that lives in TanStack Query, the equivalent of `rollbackAttributes()` is a pattern, not a hook. In `onMutate` you cancel outgoing fetches, save the current cache value and write the optimistic one. In `onError` you restore the saved value, and in `onSettled` you invalidate so the cache refetches. [Mutations](doc:mutations) covers invalidation. A lighter option shows the pending item straight from the mutation's `variables`, and leaves the cache untouched until the server answers.

## Code {#code}

### A note list that posts optimistically {#notes}

Both sides add a draft note immediately, mark it as sending, and swap in the saved note when the server answers. A failed save removes the draft, and the error is not swallowed: it reaches your error handling on both sides. The Ember side does the rollback by hand, and the React side lets `useOptimistic` handle it.

::pair{id=notes title="Notes with an optimistic draft" ember="optimistic-ui/notes.gts" ember-hbs="optimistic-ui/hbs/notes.hbs+optimistic-ui/hbs/notes.ts" react="optimistic-ui/Notes.tsx"}

### A submit button that knows its form {#submit-button}

The Ember button receives its state from the parent. The React button reads the status of the form around it.

::pair{id=submit-button title="Submit button with pending state" ember="optimistic-ui/submit-button.gts" ember-hbs="optimistic-ui/hbs/submit-button.hbs+optimistic-ui/hbs/submit-button.ts" react="optimistic-ui/SubmitButton.tsx"}

:::gotchas

1. **Calling the optimistic setter outside an action** — React warns, and the draft may never show. Call it inside a form action or `startTransition`.
2. **Reading `useFormStatus` in the component that renders the `<form>`** — `pending` stays `false`. Move the hook into a child.
3. **Forgetting to save the real state on success** — the draft vanishes when the action ends. Update the real state before the action returns.
4. **Using a temporary id as the key, then swapping it for the server id** — the row remounts. Keep a stable client key across both versions.
5. **Writing the cache in `onMutate` without `cancelQueries`** — an in-flight refetch can overwrite your optimistic data. Cancel first.
   :::
