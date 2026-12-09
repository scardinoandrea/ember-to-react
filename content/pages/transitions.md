---
id: transitions
title: 'Keeping old UI during loads (transitions)'
summary: '`useTransition` keeps the current screen visible while the next one loads, avoiding loading flashes.'
kind: concept
match: none
status: published
mapping:
  - {
      ember: 'old route stays during `model()`',
      react: '`startTransition`',
      strength: none,
      anchor: keep-old,
    }
  - { ember: '`task.isRunning`', react: '`isPending`', strength: partial, anchor: pending }
  - {
      ember: 'a task writing state later',
      react: 'update inside a transition',
      strength: partial,
      anchor: keep-old,
    }
  - {
      ember: 'debounced input value',
      react: '`useDeferredValue`',
      strength: none,
      anchor: deferred-value,
    }
keywords:
  ember: [transition, loading, model, isRunning, router, loading substate, keep old content]
  react: [useTransition, startTransition, isPending, Suspense, useDeferredValue, concurrent]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Asynchronous routing',
        url: 'https://guides.emberjs.com/v6.12.0/routing/asynchronous-routing/',
      }
    - {
        title: 'Ember Guides 6.12: Loading and error substates',
        url: 'https://guides.emberjs.com/v6.12.0/routing/loading-and-error-substates/',
      }
  react:
    - { title: 'React docs: useTransition', url: 'https://react.dev/reference/react/useTransition' }
    - {
        title: 'React docs: startTransition',
        url: 'https://react.dev/reference/react/startTransition',
      }
    - { title: 'React docs: Suspense', url: 'https://react.dev/reference/react/Suspense' }
---

:::no-1to1
Ember has no flag for this; it is the default. During a route transition the old route stays on screen until `model()` resolves, and a `loading` template is the opt-out. React works the other way round. A component that suspends shows its fallback at once, and you opt in to keeping the old screen by marking the update as a transition. Closest approach: wrap the state change that starts the load in `startTransition`, and use `isPending` to signal the wait.
:::

## Why the old screen disappears {#keep-old}

Suppose a tab switch changes state, and the new tab's component suspends. React has to show something for it, so it shows the fallback of the nearest boundary. The tab you were looking at vanishes, a spinner replaces it, and then the new tab replaces the spinner. For a fast load, that is a flash with no benefit.

In Ember you rarely see this at route level, because the router waits and the old template stays up. Inside a component you would have to arrange it yourself, as the task in the sample below does: the list is only replaced when the new items are in.

Hand-written logic has a cost: every component that loads data needs its own copy. A transition moves the rule to the update itself, so every suspending component below it follows.

## Marking an update as a transition {#transition}

`startTransition(() => setTab(name))` tells React that this update is not urgent. If rendering it would suspend a part of the page that is already showing, React keeps the old content on screen and renders the new version in the background. When the data is ready, it swaps in the new tab.

`useTransition` returns the same function plus a boolean. It is the nearest thing to `isRunning`, and it is for reading the wait, not for blocking clicks.

## Showing that something is happening {#pending}

Staying on the old screen with no sign of progress feels frozen. Use `isPending` to dim the content or show a thin progress bar. The sample sets `aria-busy` on the list, which also tells assistive tools that the content is changing; a style can key off that attribute.

Two limits to know. A boundary that has never shown content has nothing to preserve, so it still shows its fallback on first load. And a transition applies to updates you start with it, so a controlled input should keep its own urgent state outside the transition.

## Deferring a value instead {#deferred-value}

A transition wraps the setter. `useDeferredValue` does the same job from the other side: you receive a value and get a lagging copy of it. Use the deferred copy when you cannot reach the code that sets the value, such as a prop. [Debounced search that stays responsive](doc:responsive-search) shows it with a search box.

## Code {#code}

### Tabs that keep the old list {#tabs}

Both versions show the first tab's list on load. When you pick another tab, the old list stays and is marked busy until the new one arrives.

::pair{id=tabs title="Switch tabs without a flash" ember="transitions/tabs.gts" ember-hbs="transitions/hbs/tabs.hbs+transitions/hbs/tabs.ts" react="transitions/Tabs.tsx"}

:::gotchas

1. **Expecting a fallback on every tab change** — inside a transition, boundaries that are already showing content keep it. Only a boundary on first load shows the fallback.
2. **Putting an input's own value in a transition** — typing lags, because React treats the update as non-urgent. Keep the input state urgent and transition the expensive part.
3. **Ignoring `isPending`** — the screen looks stuck while the next tab loads. Dim or mark the old content.
4. **Changing state outside the transition callback** — only updates made inside `startTransition` are non-urgent. Set the tab inside it, not before.
5. **Loading with `useQuery` and `isPending` flags and no Suspense** — transitions only hold the screen for components that suspend. Use `useSuspenseQuery` for those.
   :::
