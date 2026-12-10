---
id: reducers
title: 'Many tracked fields → `useReducer`'
summary: 'Several related `@tracked` fields and their actions become one reducer that owns every transition.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'several `@tracked` fields',
      react: 'one state object',
      strength: partial,
      anchor: one-state,
    }
  - {
      ember: 'an action method per change',
      react: 'one `case` per action type',
      strength: partial,
      anchor: transitions,
    }
  - {
      ember: '`this.state.increment()`',
      react: '`dispatch({ type: "increment" })`',
      strength: partial,
      anchor: dispatch,
    }
  - {
      ember: 'class with tracked fields',
      react: '`useReducer`',
      strength: partial,
      anchor: one-state,
    }
keywords:
  ember: ['@tracked', tracked class, action, state object, many fields]
  react: [useReducer, reducer, dispatch, action, state machine, switch]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Autotracking in depth',
        url: 'https://guides.emberjs.com/v6.12.0/in-depth-topics/autotracking-in-depth/',
      }
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
  react:
    - {
        title: 'React docs: Extracting state logic into a reducer',
        url: 'https://react.dev/learn/extracting-state-logic-into-a-reducer',
      }
    - { title: 'React docs: useReducer', url: 'https://react.dev/reference/react/useReducer' }
---

:::no-1to1
An Ember state class mutates its tracked fields in place, with one method per change, and the class owns the rules. A React reducer is a pure function: it takes the old state and an action and returns new state, and React calls it for you. There is no object to call methods on. Closest approach: one reducer with a union of action types, driven through `dispatch`.
:::

## When fields belong together {#one-state}

A component with one or two `@tracked` fields maps to `useState`; see [From `@tracked` to `useState`](doc:tracked-to-usestate). The picture changes when several fields change together. A counter with a `step`, a form with `status` and `error`, a wizard with `step` and `answers`: every action touches more than one field, and the rules for valid combinations end up scattered across methods.

`useReducer` collects those fields into one state object and the rules into one function. You pass it the reducer and an initial state, and you get back the current state and a `dispatch` function.

## Methods become actions {#transitions}

In the Ember sample, each method (`increment`, `setStep`, `reset`) assigns to fields. In React each becomes a case in a `switch` on `action.type`. The reducer returns a **new** object for each case, usually by spreading the old one: `{ ...state, count: state.count + state.step }`.

Type the actions as a union of objects with a `type` field. TypeScript then knows which extra fields each case carries (`step` for `setStep`) and checks that the `switch` covers every case, so adding an action you forgot to handle becomes a compile error.

## Dispatching {#dispatch}

Where Ember calls `this.state.increment()`, React calls `dispatch({ type: 'increment' })`. The action is a small description of what happened, and the reducer decides what that means for the state. The call does not run the reducer immediately; it schedules a render, and React runs the reducer with the latest state. That is why a reducer never needs the updater-function form that `setState` sometimes does.

The `reset` case returns the shared `initialState`, so the starting value is written once and reused. Keep the reducer outside the component, in its own module. It then has no dependencies, and a test can call it directly with a state and an action.

## Why you cannot keep the class {#no-class}

A plain class with `@tracked` fields works in Ember because autotracking watches every field. A React component cannot watch an object that way. If you put a class instance in `useState` and assign to its fields, nothing re-renders.

So the state becomes plain data (an object of numbers, strings and arrays), and the behaviour moves into the reducer. This is the biggest shift on this page: methods no longer live on the state, they live beside it.

## Code {#code}

### The state and its transitions {#state-logic}

An Ember class on the left, a reducer module on the right. Same four transitions and same names.

::pair{id=state-logic title="Counter state with a step" ember="reducers/counter-state.ts" react="reducers/counterReducer.ts"}

### Using it in a component {#counter}

::pair{id=counter title="Counter with reset" ember="reducers/counter.gts" ember-hbs="reducers/hbs/counter.hbs+reducers/hbs/counter.ts" react="reducers/Counter.tsx"}

:::gotchas

1. **Mutating state in a case, as `state.count++`** — React compares by reference and may skip the render. [Strict Mode](https://react.dev/reference/react/StrictMode) also runs reducers twice in development to expose this. Return a new object.
2. **Doing side effects in the reducer, such as a fetch or an id from `Math.random()`** — the double run duplicates them. Compute in the event handler and put the result in the action.
3. **Reaching for `useReducer` for one independent value** — `useState` is shorter. Switch when several fields change together.
4. **Dispatching during render** — it triggers another render and loops. Dispatch from event handlers.
5. **Storing a derived value in reducer state** — it can disagree with its source. Compute it from state while rendering.
   :::
