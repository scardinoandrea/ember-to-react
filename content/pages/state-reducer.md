---
id: state-reducer
title: 'Letting consumers override state (state reducer)'
summary: "A React pattern that lets a component's user intercept and change its state transitions."
kind: concept
match: none
status: published
mapping:
  - {
      ember: '`@canToggle` veto callback',
      react: '`reducer` prop',
      strength: partial,
      anchor: consumer-override,
    }
  - {
      ember: 'method per transition',
      react: 'actions sent to `dispatch`',
      strength: partial,
      anchor: default-reducer,
    }
  - {
      ember: 'no equivalent',
      react: 'caller rewrites any transition',
      strength: none,
      anchor: consumer-override,
    }
keywords:
  ember: [callback, veto, onBeforeChange, tracked, action, override]
  react: [state reducer, useReducer, reducer prop, inversion of control, dispatch, headless]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
    - {
        title: 'Ember Guides 6.12: Component arguments and HTML attributes',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-arguments-and-html-attributes/',
      }
  react:
    - { title: 'React docs: useReducer', url: 'https://react.dev/reference/react/useReducer' }
    - {
        title: 'React docs: Extracting state logic into a reducer',
        url: 'https://react.dev/learn/extracting-state-logic-into-a-reducer',
      }
---

:::no-1to1
The state reducer pattern lets a component's user rewrite the next state after any action. Ember components own their tracked fields and change them in methods, so a caller can only react through callbacks that the component chooses to offer. No arg can replace the transition logic itself. Closest approach: a veto callback arg that can block a change, though it cannot alter the result.
:::

## The idea {#default-reducer}

Imagine a toggle that counts how many times it flipped. A user of your component wants to stop it after three flips. You could add a `maxFlips` arg. Next week someone wants to block flips after a timeout, and then another rule follows. Each rule means a new arg. A **state reducer** avoids that growth. The component exposes its own reducer as the default and accepts a `reducer` prop that replaces it.

The caller's reducer receives the current state and the action, and it usually calls the default reducer to get the standard result. Then it adjusts that result, or returns the old state to cancel the change. The component asked for no new feature, yet the caller controls every transition.

## Where it applies {#consumer-override}

The pattern belongs in reusable building blocks: design-system components, headless hooks, libraries. Their authors cannot predict every rule that users will want. For ordinary app code you own both sides, so a prop and a callback are simpler.

Ember offers nothing equivalent, because a method is not replaceable from outside. The nearest tool is a callback arg such as `@canToggle` that the component asks before it acts. It can say no. It cannot change the new value into something else.

This page assumes you have read [reducers](doc:reducers), because the pattern builds on `useReducer`.

## State reducer or control props {#vs-control}

[Control props](doc:controlled-components) let the caller own the **value**: the parent stores it and the component only asks to change it. A state reducer lets the caller change the **rules** while the component keeps the state. Control props are the simpler tool and the right first choice. Reach for a state reducer when callers need to alter transitions that depend on several fields, such as the flip count here.

## Code {#code}

### A toggle that accepts a reducer {#toggle}

The React `Toggle` takes an optional `reducer`. The Ember `Toggle` takes an optional veto callback, the closest approach.

::pair{id=toggle title="Toggle with an override point" ember="state-reducer/toggle.gts" ember-hbs="state-reducer/hbs/toggle.hbs+state-reducer/hbs/toggle.ts" react="state-reducer/Toggle.tsx"}

### Limiting it to three flips {#limit}

The React caller wraps the default reducer. The Ember caller answers the veto question.

::pair{id=limit title="A toggle that stops after three flips" ember="state-reducer/limited-toggle.gts" ember-hbs="state-reducer/hbs/limited-toggle.hbs+state-reducer/hbs/limited-toggle.ts" react="state-reducer/LimitedToggle.tsx"}

Read the React caller from the inside out. `limited` is a reducer with the same signature as the default. When the action is `toggle` and the count has reached three, it returns the state untouched. For everything else, including `reset`, it hands over to `toggleReducer`. The `Toggle` component never learns about the rule.

The Ember version reaches the same behaviour, but only because the rule is a yes-or-no question. Anything richer, such as flipping twice for one click, would need a new arg.

:::gotchas

1. **Handling only your special action and returning nothing else** — the toggle loses its normal behaviour. Call the default reducer for every other case.
2. **Returning a copy to mean "no change"** — it still re-renders. Return the same `state` object to ignore an action.
3. **Putting side effects in the custom reducer** — [Strict Mode](https://react.dev/reference/react/StrictMode) runs reducers twice in development. Keep them pure, as in [reducers](doc:reducers).
4. **Exposing every internal action** — action names become public API. Export a small, documented set.
5. **Using the pattern in app code you own** — a prop or callback is clearer. Save it for components that others configure.
   :::
