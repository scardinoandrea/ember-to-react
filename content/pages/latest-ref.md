---
id: latest-ref
title: 'Stale closures & the latest-ref pattern'
summary: 'Closures can capture old values in React; a ref holding the latest value avoids stale reads.'
kind: concept
match: none
status: published
mapping:
  - {
      ember: '`this.args.onTick` read when called',
      react: 'closure over `onTick`',
      strength: none,
      anchor: closures,
    }
  - {
      ember: 'always sees the latest args',
      react: 'latest-ref: `useRef` + assignment',
      strength: partial,
      anchor: latest-ref,
    }
  - {
      ember: 'no equivalent needed',
      react: '`useEffectEvent`',
      strength: none,
      anchor: effect-event,
    }
keywords:
  ember: [this.args, args, callback, setInterval, closure, stale]
  react: [stale closure, useRef, latest ref, useEffectEvent, setInterval, useEffect, dependencies]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
  react:
    - {
        title: 'React docs: Separating Events from Effects',
        url: 'https://react.dev/learn/separating-events-from-effects',
      }
    - {
        title: 'React docs: useEffectEvent',
        url: 'https://react.dev/reference/react/useEffectEvent',
      }
    - {
        title: 'React docs: Lifecycle of Reactive Effects',
        url: 'https://react.dev/learn/lifecycle-of-reactive-effects',
      }
---

:::no-1to1
Ember reads `this.args.onTick` at the moment you call it, so a long-lived callback always sees current arguments. A React function component is re-run on every render, and each run has its own props. A callback created in one render keeps that render's values for as long as it lives. Closest approach: keep the newest value in a ref and read the ref when the callback runs.
:::

## Why Ember never has this problem {#closures}

In a Glimmer component, `this` is one object for the component's whole life, and `this.args` always points at the latest values. A timer started in the constructor that calls `this.args.onTick(...)` always calls the current function.

A React component has no `this`. Each render is a fresh call with its own `props`, and a function defined in that render closes over them. An effect that starts an interval and lists no dependencies keeps calling the `onTick` from the render where it started. If the parent passes a new function, the interval does not notice.

## How it shows up {#symptoms}

Stale closures rarely announce themselves. A timer calls the callback and the log shows last minute's value. A button handler inside a long-lived listener saves the search term from three keystrokes ago. A subscription reports a count that never moves past one. The common thread is a function that lives longer than a single render: a timer, a listener, a subscription, a promise that resolves later.

A function that runs during the render that created it, such as an `onClick` prop, never has the problem.

## Option one: the latest ref {#latest-ref}

You could add `onTick` to the effect's dependency array, but then the interval restarts every time the function changes, and its count resets. Instead, store the newest function in a ref and read `ref.current` inside the interval.

Update the ref in an effect, not during render, so React stays in control of when it changes. The interval effect keeps an empty dependency array and always calls the latest function.

## Code {#code}

### A ticker that calls the latest callback {#ticker}

::pair{id=ticker title="Ticker with a latest ref" ember="latest-ref/ticker.gts" ember-hbs="latest-ref/hbs/ticker.hbs+latest-ref/hbs/ticker.ts" react="latest-ref/Ticker.tsx"}

## Option two: `useEffectEvent` {#effect-event}

`useEffectEvent` wraps a function so that an effect can call it and always get the latest props and state, without listing it as a dependency. It does the work of the ref, with less code.

Use it only for functions called from inside effects. Do not pass the result to children or call it during render. React's lint rule enforces both.

::pair{id=ticker-event title="Ticker with `useEffectEvent`" ember="latest-ref/ticker.gts" ember-hbs="latest-ref/hbs/ticker.hbs+latest-ref/hbs/ticker.ts" react="latest-ref/TickerEvent.tsx"}

## React Compiler {#compiler}

React Compiler does not remove stale closures. It memoizes values and functions by their inputs, so a function it caches is still tied to the render that created it. The React lint rules that ship with it also flag ref writes during render. Keep the effect-based assignment above, and the compiler leaves it alone.

## Choosing between them {#choosing}

Reach for `useEffectEvent` first when you only need the latest props or state inside an effect. It reads better and the lint rule guards its use. Use the latest-ref pattern when the function must be called from outside effects, for example from a listener you add in an event handler, or when you are on a version of React older than 19.2 where `useEffectEvent` is not available.

If the value is state the effect truly depends on, such as a room id, put it in the dependency array and let the effect restart. The latest-ref pattern is for values the effect should read, not react to.

:::gotchas

1. **Leaving a callback out of the dependency array** — the effect keeps calling an old function with old values. Use a latest ref or `useEffectEvent`.
2. **Adding the callback to dependencies to silence the linter** — the timer or subscription restarts on every change. Read the latest value instead.
3. **Writing `ref.current = value` in the render body** — React may render without committing, so the ref can hold a value that never shipped. Assign in an effect.
4. **Passing an effect event to a child or to another hook** — it is only valid inside effects. Pass the original function instead.
5. **Using a ref for something the screen shows** — changing a ref does not re-render. Keep displayed values in state.
   :::
