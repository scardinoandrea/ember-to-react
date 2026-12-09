---
id: concurrent-rendering
title: 'Concurrent rendering'
summary: 'Glimmer renders synchronously; React can interrupt rendering so urgent updates such as typing stay responsive.'
kind: concept
match: none
status: published
compiler: true
mapping:
  - {
      ember: 'synchronous render queue',
      react: 'interruptible render',
      strength: none,
      anchor: interruptible,
    }
  - {
      ember: 'debounce with `timeout`',
      react: '`useDeferredValue`',
      strength: partial,
      anchor: deferred,
    }
  - {
      ember: '`restartable` task',
      react: 'newer render replaces older',
      strength: partial,
      anchor: deferred,
    }
  - {
      ember: 'update runs immediately',
      react: '`useTransition`',
      strength: partial,
      anchor: transitions,
    }
keywords:
  ember: [render queue, runloop, timeout, restartable, debounce, glimmer]
  react: [concurrent, useDeferredValue, useTransition, startTransition, isPending, createRoot]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Autotracking in depth',
        url: 'https://guides.emberjs.com/v6.12.0/in-depth-topics/autotracking-in-depth/',
      }
    - {
        title: 'ember-concurrency: Introduction',
        url: 'https://ember-concurrency.com/docs/introduction/',
      }
  react:
    - {
        title: 'React docs: useDeferredValue',
        url: 'https://react.dev/reference/react/useDeferredValue',
      }
    - { title: 'React docs: useTransition', url: 'https://react.dev/reference/react/useTransition' }
    - { title: 'React docs: memo', url: 'https://react.dev/reference/react/memo' }
---

:::no-1to1
Glimmer renders synchronously: once state changes, the update runs to the end before the browser can paint or handle input. React can start a render, pause it when something more urgent arrives, such as a keystroke, and resume or restart it later. Closest approach: mark the slow update as non-urgent with `useDeferredValue` or `useTransition`, and keep the typed value urgent.
:::

## Interruptible rendering {#interruptible}

In Ember, a state change schedules a render that runs to completion. The browser cannot handle input or paint until it finishes. If an update is slow, typing feels slow, and the usual fixes are to do less work or to debounce, for example with `timeout` in an ember-concurrency task.

React can start rendering an update, set it aside when something more urgent arrives, and resume or discard it later. Roots created with `createRoot` support this, but you opt in per update, by marking it as non-urgent. React calls this concurrent rendering, and transitions, deferred values and Suspense all build on it.

## Code {#code}

### Filtering a long list {#filter}

The input shows what you typed straight away. The list follows `deferredQuery`, a copy of `query` that lags behind while React is busy. The Ember version filters in a getter, so each keystroke finishes the whole update.

::pair-compiler{id=filter title="Filter a long list" ember="concurrent-rendering/filter-list.gts" ember-hbs="concurrent-rendering/hbs/filter-list.hbs+concurrent-rendering/hbs/filter-list.ts" react="concurrent-rendering/FilterList.tsx" react-compiler="concurrent-rendering/FilterListCompiled.tsx"}

## Deferring a value {#deferred}

`useDeferredValue` hands back the old value first, then renders again in the background with the new one. If another keystroke arrives, React drops the unfinished render and starts over. That is the behaviour of a `restartable` task, applied to rendering.

The slow component must skip work when its props are unchanged, or it renders with the old value on every keystroke anyway. That is why the list is wrapped in `memo`, a step React Compiler takes for you.

## Transitions {#transitions}

`useTransition` returns `startTransition`. A state update inside it is non-urgent: React keeps showing the current screen until the new one is ready, and `isPending` tells you it is waiting. [Transitions](doc:transitions) covers the loading patterns.

### Switching tabs {#tabs}

Clicking a tab updates `tab` as a transition. If rendering the new panel is slow, the old panel stays interactive meanwhile.

::pair{id=tabs title="Switch tabs without blocking" ember="concurrent-rendering/tabs.gts" ember-hbs="concurrent-rendering/hbs/tabs.hbs+concurrent-rendering/hbs/tabs.ts" react="concurrent-rendering/Tabs.tsx"}

The two sides look the same here because the panel is cheap. The transition pays off when the new panel is slow or suspends. Ember has no pending state to read, because it has no deferred render.

## What concurrency does not do {#limits}

Interruptible rendering does not make rendering cheaper. The total work is the same or slightly more. If a list is simply too long, reduce the work with [windowing](doc:windowing) or by memoizing.

It also does not limit network requests, so debounce the input if you search a server; see [Polling and debouncing](doc:polling-and-debouncing). Event handlers and effects run as before.

It does add one rule: render functions must be pure. React may call a component several times, or discard a render before committing it, so writes to outside variables belong in handlers or effects. Ember enforces something similar when it refuses tracked writes during a render.

:::gotchas

1. **Treating `useDeferredValue` as a debounce** — it defers rendering, not requests, so every keystroke can still hit the network. Debounce the input to limit calls.
2. **Deferring a value but not memoizing the slow child** — the child still renders on each keystroke with the old value. Wrap it in `memo`, or use React Compiler.
3. **Expecting a speed-up** — concurrent rendering keeps input responsive but does not shrink the work. Cut the work itself with windowing or memoization.
4. **Putting a controlled input's own state in a transition** — the field lags behind the keyboard. Keep the typed value urgent and defer only what depends on it.
5. **Changing outside variables while rendering** — React may render twice or discard a render, so the change repeats or leaks. Do side effects in event handlers or effects.
   :::
