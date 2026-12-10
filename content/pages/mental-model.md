---
id: mental-model
title: 'Autotracking vs re-rendering'
summary: 'Ember updates only what reads tracked state; React re-runs the component function and compares the result.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'template reads a tracked field',
      react: 'component reads state while rendering',
      strength: partial,
      anchor: reads,
    }
  - {
      ember: 'write to a `@tracked` field',
      react: 'setter schedules a re-render',
      strength: partial,
      anchor: rerun,
    }
  - {
      ember: 'getter on tracked state',
      react: 'value computed in the body',
      strength: direct,
      anchor: derived,
    }
  - {
      ember: 'surgical DOM updates',
      react: 'diff of the new output',
      strength: none,
      anchor: diffing,
    }
keywords:
  ember: [autotracking, '@tracked', tracking, reactivity, glimmer, 'tracked properties']
  react: [rendering, re-render, render, 'virtual dom', reconciliation, pure, 'strict mode']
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
    - { title: 'React docs: Render and commit', url: 'https://react.dev/learn/render-and-commit' }
    - {
        title: 'React docs: State as a snapshot',
        url: 'https://react.dev/learn/state-as-a-snapshot',
      }
    - {
        title: 'React docs: Keeping components pure',
        url: 'https://react.dev/learn/keeping-components-pure',
      }
---

:::no-1to1
Ember records which tracked values each part of a template reads, and updates only those DOM nodes when a value changes. React keeps no dependency graph. Setting state runs the component function again, and React compares the new output with the previous output. Both end with the same DOM, but the unit of work differs, so tuning habits do not transfer. Closest approach: treat a component function as a template that re-runs after every state change.
:::

## Reads become dependencies, or they don't {#reads}

In a Glimmer component, the template is the only place that runs repeatedly. When it reads `this.count`, Ember remembers that this text node depends on `count`. Nothing else is tracked or re-run.

A React component has no such split. The function holds both the logic and the markup, and everything in it is a read. React does not record who read what. It only knows that a piece of state changed, and that the component owning it needs to run again.

## The body runs on every render {#rerun}

A Glimmer class body runs once, when the component is created. A React function body runs on every render, and in development [Strict Mode](https://react.dev/reference/react/StrictMode) runs it twice to expose impure code. A setter call does not change the variable you already hold. It asks React for a new render, which sees the new value (see [`@tracked` → `useState`](doc:tracked-to-usestate)).

This is why work that belongs to "once on creation" moves out of the body: into an initial state value, an event handler, or an [effect](doc:effects).

A useful rule of thumb: a render should be a pure calculation. Given the same state and props, the function returns the same elements, and it changes nothing outside itself. If you hold that line, re-running the function is harmless, and you can stop worrying about how often it happens.

## Derived values {#derived}

A getter is lazy and tracked: it re-runs only when its inputs change and something reads it. In React the same idea is a plain `const` in the body. It re-runs on every render, which is almost always cheap. When it is not, see [expensive calculations](doc:expensive-calculations).

## The output is diffed {#diffing}

After the function returns, React compares the new element tree with the old one and patches only the DOM nodes that differ. The cost you pay is running the function and building the tree. The diff keeps the DOM updates small. That is usually fast enough that you can write the straightforward version first, and come back only when a profiler shows a slow spot. A parent re-render also re-runs its children by default, which is the topic of [re-renders](doc:re-renders). The React Compiler can skip much of that work for you automatically.

## Code {#code}

### Two models, one component {#tally}

A counter with a derived value and an unrelated text field. In Ember, typing in the field re-runs only the note text. In React, typing re-runs the whole function, including `doubled`, and the diff leaves the rest of the DOM alone.

::pair{id=tally title="Tally with a note" ember="mental-model/tally.gts" ember-hbs="mental-model/hbs/tally.hbs+mental-model/hbs/tally.ts" react="mental-model/Tally.tsx"}

:::gotchas

1. **Assuming a render touches only what changed** — the whole function re-runs, children included. That is normal, and cheap to start with. Measure before optimising; see [avoiding updates](doc:avoiding-updates).
2. **Putting side effects in the function body** — they run on every render, twice in Strict Mode. Move them to event handlers or [effects](doc:effects).
3. **Reading state straight after calling the setter** — the variable still holds this render's value. Compute the next value first, or use the updater form.
4. **Looking for `@cached`** — a derived `const` is recomputed each render. Cheap work needs nothing; the React Compiler memoises much of the rest.
5. **Mutating state like a tracked object** — React compares by reference and skips the update. Pass a new object or array to the setter.
   :::
