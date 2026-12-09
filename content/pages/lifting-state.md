---
id: lifting-state
title: 'Data down, actions up → lifting state'
summary: 'The same DDAU principle applies: shared state moves to the closest common parent and flows down as props.'
kind: concept
match: direct
status: published
mapping:
  - { ember: 'data down (`@value`)', react: 'props down', strength: direct, anchor: data-down }
  - {
      ember: 'actions up (`@onChange`)',
      react: 'callback props',
      strength: direct,
      anchor: actions-up,
    }
  - {
      ember: '`@tracked` in the parent',
      react: '`useState` in the parent',
      strength: direct,
      anchor: closest-parent,
    }
  - {
      ember: 'getter over two fields',
      react: 'const derived in the parent',
      strength: direct,
      anchor: derive,
    }
keywords:
  ember: [DDAU, data down actions up, tracked, args, parent, callback]
  react: [lifting state up, shared state, props, callback props, single source of truth]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
    - {
        title: 'Ember Guides 6.12: Autotracking in depth',
        url: 'https://guides.emberjs.com/v6.12.0/in-depth-topics/autotracking-in-depth/',
      }
  react:
    - {
        title: 'React docs: Sharing state between components',
        url: 'https://react.dev/learn/sharing-state-between-components',
      }
    - {
        title: 'React docs: Choosing the state structure',
        url: 'https://react.dev/learn/choosing-the-state-structure',
      }
---

## The same principle {#data-down}

If you write Octane, you already know the rule: data down, actions up. A parent passes values to a child as args. The child never changes them; when something happens, it calls a function the parent gave it. React teaches the identical idea under the name **lifting state up**, and it is the first design tool you reach for when two components need the same data.

There is nothing new to learn about direction. Values flow into children as props, and requests to change them flow back up as callback props such as `onIncrement`. What you may need to relearn is the habit of putting state in the right place.

## Find the closest common parent {#closest-parent}

When two siblings must agree, neither can own the state. Move it to the nearest component that contains both. In Ember that means a `@tracked` field on the parent. In React it means a `useState` call in the parent, with the value and a setter-based callback passed down.

The children turn into simple display components. They hold no state, which makes them easy to test and reuse. [Controlled components](doc:controlled-components) takes the idea further for form-like widgets.

## Actions go up {#actions-up}

A child cannot assign to the parent's field. In Ember the parent hands down an arrow-function field, `@onIncrement={{this.addAdult}}`, and the child calls it. In React the parent passes a closure: `onIncrement={() => setAdults((n) => n + 1)}`.

Prefer callbacks that describe what happened (`onIncrement`, `onSelect`) over passing the raw setter down. The child then does not need to know how the parent stores things, and the parent can change its mind later, for example by moving to a [reducer](doc:reducers), without touching the child.

## Derive, don't sync {#derive}

Once the parent holds `adults` and `kids`, the total is a value computed from them. Do not store `total` in a third piece of state, and do not make the children report their counts back so the parent can add them up. Compute it in the parent while rendering, as a getter does in Ember. [Computed properties](doc:computed-properties) has the long version.

## Code {#code}

### Two steppers and a shared total {#totals}

The parent owns both counts. Each `Stepper` is a stateless child that shows a value and calls `onIncrement`.

::pair{id=totals title="Guest counter" ember="lifting-state/totals.gts" ember-hbs="lifting-state/hbs/totals.hbs+lifting-state/hbs/totals.ts" react="lifting-state/Totals.tsx"}

Notice that `Stepper` appears twice with different labels and values, yet has no state of its own. That is the payoff: one small display component, and a parent that is the single source of truth for both counts and the total.

## When lifting goes too far {#too-far}

Passing props through five layers to reach a deep child is tiring in Ember and in React. Two remedies exist. [Composition](doc:composition) lets the parent build the deep element itself and pass it down as `children`, skipping the layers in between. For state that many distant components need, use [context](doc:context), the React counterpart of an Ember service.

:::gotchas

1. **Copying a prop into the child's own state** — the copy goes stale when the parent changes. Read the prop directly, or see [initial state and reset](doc:initial-state-and-reset).
2. **Calling the parent's callback from an effect** — it adds an extra render and can loop. Call it in the event handler that caused the change.
3. **Lifting state higher than needed** — every render of the parent re-runs everything below it. Put the state in the lowest shared parent.
4. **Mutating a parent's object from the child** — Ember's tracked objects tolerate it, React does not notice. Send a callback and let the parent set new state.
5. **Passing one prop down many layers** — reach for composition or context instead of threading the prop through every component.
   :::
