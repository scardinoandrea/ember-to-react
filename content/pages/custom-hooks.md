---
id: custom-hooks
title: 'Utility classes & resources → custom hooks'
summary: 'Reusable stateful logic from utility classes and resources becomes custom hooks.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'utility class owned by a component',
      react: 'custom hook',
      strength: partial,
      anchor: hooks,
    }
  - {
      ember: '`registerDestructor(owner, ...)`',
      react: 'effect cleanup in the hook',
      strength: partial,
      anchor: cleanup,
    }
  - {
      ember: '`@tracked` field on the class',
      react: '`useState` inside the hook',
      strength: direct,
      anchor: hooks,
    }
  - {
      ember: 'resource with args that change',
      react: 'hook with dependencies',
      strength: partial,
      anchor: arguments,
    }
keywords:
  ember: [utility class, resource, ember-resources, helper class, registerDestructor, owner, mixin]
  react: [custom hook, useX, hook, reuse logic, useState, useEffect, rules of hooks]
refs:
  ember:
    - {
        title: 'Ember API 6.12: registerDestructor',
        url: 'https://api.emberjs.com/ember/6.12/functions/@ember%2Fdestroyable/registerDestructor',
      }
    - {
        title: 'Ember Guides 6.12: Autotracking in depth',
        url: 'https://guides.emberjs.com/v6.12.0/in-depth-topics/autotracking-in-depth/',
      }
  react:
    - {
        title: 'React docs: Reusing Logic with Custom Hooks',
        url: 'https://react.dev/learn/reusing-logic-with-custom-hooks',
      }
    - { title: 'React docs: useEffect', url: 'https://react.dev/reference/react/useEffect' }
---

:::no-1to1
Ember shares stateful logic in several ways: a plain class a component creates and tears down, a resource from an addon, or a service. Each has its own lifetime rules. In React there is one mechanism, the custom hook, and its lifetime is always that of the component calling it. Closest approach: move the state and the effect into a function named `useSomething` and call it from the component.
:::

## A utility class becomes a hook {#hooks}

A typical Ember utility is a class with tracked fields and methods. The component creates it, and the class registers a destructor on its owner so timers stop when the component goes away. The class has no idea what a component is. It just needs an owner to hang cleanup on.

A custom hook is an ordinary function whose name starts with `use` and that calls other hooks. The `@tracked` field becomes `useState`. The setup and teardown become a `useEffect` with a cleanup. React tracks the hook's state and effects as part of the component that called it, so there is no owner to pass in.

Libraries such as ember-resources fill the same gap with a resource. It maps to a hook as well, and arguments that change become dependencies.

## Cleanup {#cleanup}

Where the class called `registerDestructor`, the hook returns a cleanup function from its effect. If you need to restart work when an input changes, put the input in the dependency array and React handles the restart. See [Lifecycle & destructors → effects](doc:effects).

## Code {#code}

### A countdown you can restart {#countdown}

The Ember class and the React hook expose the same two things: the seconds remaining, and a way to reset them.

::pair{id=countdown title="Countdown utility vs. hook" ember="custom-hooks/countdown.ts+custom-hooks/countdown-button.gts" ember-hbs="custom-hooks/countdown.ts+custom-hooks/hbs/countdown-button.hbs+custom-hooks/hbs/countdown-button.ts" react="custom-hooks/useCountdown.ts+custom-hooks/CountdownButton.tsx"}

## Arguments that change {#arguments}

The Ember class reads its constructor argument once. The hook receives `seconds` on every render, so if a component passes a different number, the hook sees it. Decide whether that should reset the timer, and say so in the hook's name or its docs.

## Naming and shape {#shape}

The `use` prefix is not decoration. It tells React and the linter that the function calls hooks, so the rules apply to it. Name a hook for what it gives back, such as `useCountdown`, and return what the caller needs: a single value, a tuple like `useState`, or an object for several values and actions.

Keep hooks small and single-purpose. A hook that fetches, formats and tracks focus is the same trouble as a utility class that does too much.

## Rules that come with the territory {#rules}

Hooks must be called at the top level of a component or another hook, in the same order every render. That means no hooks inside conditions or loops, and the linter enforces it. Each component that calls `useCountdown` gets its own state, just as each component that does `new Countdown(this, 10)` gets its own instance. To share one value across components, use [context](doc:context) or an [external store](doc:external-stores).

## When a hook is the wrong tool {#when-not}

Logic with no state and no effects is a plain function, not a hook. A formatter or a validator can be called from anywhere, including outside components, and is easy to test. Likewise, shared server data is a `useQuery` call that you wrap in a hook only to fix the key and options, as in [queries](doc:queries). Reach for a custom hook when you would otherwise copy the same `useState` and `useEffect` pairing into a second component.

:::gotchas

1. **Writing a hook as a class in disguise** — storing mutable fields on an object does not trigger renders. Keep changing values in `useState` or `useReducer`.
2. **Calling a hook inside an `if` or a loop** — React matches state by call order, so conditions break it. Call it unconditionally and branch on its result.
3. **Expecting two components to share a hook's state** — each call creates separate state. Lift the state up, or use context or a store.
4. **Forgetting a cleanup in the hook's effect** — timers and listeners outlive the component. Return a cleanup function.
5. **Returning a new object or function every render** — callers that depend on it re-run their effects. Return stable values, or let React Compiler stabilise them.
   :::
