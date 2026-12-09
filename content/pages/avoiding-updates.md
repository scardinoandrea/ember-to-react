---
id: avoiding-updates
title: 'Fine-grained updates vs re-renders'
summary: 'Ember updates only what a tracked property touches; React re-runs the component and lets you skip work.'
kind: concept
match: partial
status: published
compiler: true
mapping:
  - {
      ember: 'updates one template spot',
      react: 'component function re-runs',
      strength: partial,
      anchor: two-models,
    }
  - {
      ember: 'child updates when its args change',
      react: 'child re-renders with its parent',
      strength: partial,
      anchor: child-skip,
    }
  - {
      ember: 'no opt-in needed',
      react: '`memo` skips unchanged props',
      strength: partial,
      anchor: child-skip,
    }
  - {
      ember: 'manual caching',
      react: 'React Compiler memoises',
      strength: partial,
      anchor: compiler,
    }
keywords:
  ember: [autotracking, tracked, fine-grained, rerender, template update, reactivity]
  react: [re-render, memo, useMemo, useCallback, React Compiler, memoization, referential equality]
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
    - { title: 'React docs: memo', url: 'https://react.dev/reference/react/memo' }
    - { title: 'React docs: React Compiler', url: 'https://react.dev/learn/react-compiler' }
    - { title: 'React docs: Render and commit', url: 'https://react.dev/learn/render-and-commit' }
---

:::no-1to1
Ember records which tracked properties each part of a template reads, so a change updates only those parts. React has no property-level tracking. A state change re-runs the component function and every child it renders, then compares the output and touches the DOM only where it differs. Closest approach: accept the re-render, and skip work in children with `memo` or React Compiler.
:::

## Two models {#two-models}

In Ember, typing into an input updates `this.draft`, and Glimmer re-evaluates only the template expressions that read it. The `Results` list further down is never touched.

In React the same keystroke calls `setDraft`, and React runs `Notes` again from the top. Every child it renders runs too, `Results` included. This is called **rendering**, and it is not the same as updating the DOM. React compares the new output with the old, and only the differences reach the browser. For most components the extra work is small enough to ignore. [Re-renders](doc:re-renders) explains the details.

## Skipping a child {#child-skip}

If a child is expensive, tell React to skip it when its props have not changed. Wrap it in `memo`. React then compares each prop with the previous render and reuses the old result when all of them match.

The comparison is by reference. A new array or function on every render counts as a change and defeats `memo`. That is why the sample wraps `items` in `useMemo`: without it, the list would be new every render and the `memo` would never skip anything.

## Letting the compiler do it {#compiler}

React Compiler is a build step that adds this kind of memoisation for you. It analyses each component and caches values and elements that do not depend on changing state. With it enabled, you write the plain version and delete `memo` and `useMemo`. The second tab below shows the result.

It only works on components that follow React's rules, such as no mutation during render. See [optimizing renders](doc:optimize-rendering) for how to adopt it.

## Move state down first {#move-down}

Before reaching for `memo`, ask whether the state lives too high. If only the input and the draft preview need `draft`, put them in a small component of their own. Then a keystroke re-renders those two elements and never reaches the list. This costs nothing and needs no tools. Ember developers rarely think about it, because autotracking hides the question.

## When to care {#when}

Do nothing until something is slow. Typical signs are a laggy input beside a large list, or a chart that redraws on every keystroke. Then profile, find the component that is costly, and apply one fix: move state down, memoise that child, or enable the compiler. [Expensive calculations](doc:expensive-calculations) covers the work inside a single render.

## Code {#code}

### Typing next to a static list {#notes}

Typing in the input changes `draft`, and the list does not depend on it. Ember leaves the list alone with no help. React re-runs it unless you add `memo`, or use the compiler tab, which needs neither `memo` nor `useMemo`.

::pair-compiler{id=notes title="Draft and a static list" ember="avoiding-updates/notes.gts" ember-hbs="avoiding-updates/hbs/notes.hbs+avoiding-updates/hbs/notes.ts" react="avoiding-updates/Notes.tsx" react-compiler="avoiding-updates/NotesCompiler.tsx"}

:::gotchas

1. **Assuming a re-render means a slow DOM update** — most renders touch nothing. Measure before you optimise.
2. **Memoising a child but passing a new array, object or function each render** — the props always differ, so it never skips. Stabilise them, or let the compiler do it.
3. **Mutating state to avoid a render** — React sees no change and the screen goes stale. Always replace objects and arrays.
4. **Keeping fast-changing state high in the tree** — everything below re-renders on each keystroke. Move the state into the component that needs it.
5. **Expecting React Compiler to fix code that breaks the rules** — it skips those components. Fix the mutation first.
   :::
