---
id: external-stores
title: 'Browser-API services → external stores'
summary: 'Services that wrap browser APIs become `useSyncExternalStore` subscriptions.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'service listening to `window` events',
      react: '`useSyncExternalStore`',
      strength: partial,
      anchor: subscribe,
    }
  - {
      ember: '`@tracked` field the service updates',
      react: 'snapshot function',
      strength: partial,
      anchor: snapshot,
    }
  - {
      ember: '`registerDestructor` removes listeners',
      react: 'unsubscribe function',
      strength: direct,
      anchor: subscribe,
    }
  - {
      ember: 'value during prerender',
      react: 'server snapshot',
      strength: none,
      anchor: server-snapshot,
    }
keywords:
  ember: [service, window, addEventListener, online, matchMedia, localStorage, tracked, navigator]
  react: [useSyncExternalStore, subscribe, getSnapshot, external store, browser api, matchMedia]
refs:
  ember:
    - { title: 'Ember Guides 6.12: Services', url: 'https://guides.emberjs.com/v6.12.0/services/' }
    - {
        title: 'Ember API 6.12: registerDestructor',
        url: 'https://api.emberjs.com/ember/6.12/functions/@ember%2Fdestroyable/registerDestructor',
      }
  react:
    - {
        title: 'React docs: useSyncExternalStore',
        url: 'https://react.dev/reference/react/useSyncExternalStore',
      }
    - {
        title: 'React docs: You Might Not Need an Effect',
        url: 'https://react.dev/learn/you-might-not-need-an-effect',
      }
---

:::no-1to1
An Ember service that wraps a browser API listens to events, copies the current value into a `@tracked` field, and lets autotracking update templates. React cannot see changes outside its own state, so it asks you for two functions instead: how to subscribe, and how to read the current value. Closest approach: `useSyncExternalStore(subscribe, getSnapshot)`, usually wrapped in a custom hook.
:::

## Subscribe, then read {#subscribe}

The Ember service adds listeners in its constructor and removes them in a destructor. Whenever an event fires, it assigns a new value to a tracked field.

`useSyncExternalStore` splits the same job in two. `subscribe(onChange)` registers a listener that calls `onChange` when something changes, and returns a function that removes it. React calls it when the component mounts and runs the returned function when it unmounts. The listener contains no logic of its own: it only says "something changed, read again".

## The snapshot {#snapshot}

`getSnapshot` returns the current value. React calls it during render and after every change notification, and compares the result with the previous one. If they differ, the component re-renders. This replaces the tracked field, and it removes the risk of the copy being out of date, because React reads the source of truth.

The snapshot must return the same value when nothing changed. A boolean from `navigator.onLine` is fine. A new object on every call would make React re-render forever.

## Code {#code}

### An online indicator {#online}

Both sides show "Online" or "Offline" and update when the browser changes state.

::pair{id=online title="Network service vs. external store" ember="external-stores/network.ts+external-stores/status-badge.gts" ember-hbs="external-stores/network.ts+external-stores/hbs/status-badge.hbs+external-stores/hbs/status-badge.ts" react="external-stores/useOnlineStatus.ts+external-stores/StatusBadge.tsx"}

## Other services that fit {#others}

The same two functions cover most browser-API services you may have written. `window.matchMedia` gives you a "prefers dark" or "is narrow" value. `localStorage` plus the `storage` event gives you a persisted setting. Page visibility, the document's scroll position and the current URL hash all fit too. In each case the service becomes a pair: a module-level `subscribe` and `getSnapshot`, and a small hook that calls `useSyncExternalStore` with them.

## The server snapshot {#server-snapshot}

The third argument, `getServerSnapshot`, supplies a value when there is no browser, such as during prerendering or hydration. The sample returns `true`. Pick a default that matches what the server could know, and React will correct it on the client.

## When not to reach for it {#when-not}

If you only need a value in one component, `useState` plus an effect works, but it can show a stale value between render and effect. `useSyncExternalStore` avoids that. For state that lives in React, keep using state or [context](doc:context). Your own client store, such as a small observable, uses the same two functions.

## Sharing one store {#sharing}

An Ember service is a singleton, so every component sees the same network state. A module-level `subscribe` and `getSnapshot` behave the same way: every component that calls the hook reads one source. The browser holds the real value, and React keeps no copy. If you want a store you own, keep the value in a module variable, a Set of listeners, and a setter that calls them.

## Why not just an effect? {#why-not-effect}

The effect version looks tempting: read the value into state, add a listener, update on events. It has two problems. The component renders once with the initial value and again after the effect runs, so users can see a wrong value for a frame. And during concurrent rendering, React can pause and resume a render, so a value read earlier may be out of date. `useSyncExternalStore` reads the store during render and keeps every part of the screen consistent.

:::gotchas

1. **Returning a new object from `getSnapshot`** — React sees a change every time and loops. Return a stable value, or cache the object until the data changes.
2. **Defining `subscribe` inside the component** — a new function each render makes React unsubscribe and resubscribe. Define it at module level, or keep it stable.
3. **Copying the value into `useState` from an effect** — it can lag one render behind and show stale data. Read it with `useSyncExternalStore`.
4. **Skipping the server snapshot** — prerendering fails or hydrates with a mismatch. Provide a safe default.
5. **Forgetting to return the unsubscribe function** — listeners pile up with each mount. Return a function that removes every listener you added.
   :::
