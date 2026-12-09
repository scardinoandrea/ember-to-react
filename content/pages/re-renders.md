---
id: re-renders
title: 'Why React re-renders & how to skip it'
summary: 'React re-renders subtrees; composition, memoization and React Compiler decide how much work is skipped.'
kind: concept
match: none
status: published
compiler: true
mapping:
  - {
      ember: 'autotracked read in a template',
      react: 'component re-runs on state set',
      strength: none,
      anchor: why-rerender,
    }
  - {
      ember: 'unchanged args, no work',
      react: '`memo` or React Compiler',
      strength: partial,
      anchor: skipping,
    }
  - {
      ember: '`{{yield}}` / blocks',
      react: '`children` prop',
      strength: partial,
      anchor: composition,
    }
  - { ember: '`{{#each}}` with `key`', react: '`key` prop', strength: direct, anchor: keys }
keywords:
  ember: [autotracking, rerender, '{{yield}}', each key, glimmer, update]
  react: [re-render, memo, children, key, React Compiler, render and commit]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Autotracking in depth',
        url: 'https://guides.emberjs.com/v6.12.0/in-depth-topics/autotracking-in-depth/',
      }
    - {
        title: 'Ember Guides 6.12: Block content',
        url: 'https://guides.emberjs.com/v6.12.0/components/block-content/',
      }
    - {
        title: 'Ember Guides 6.12: Looping through lists',
        url: 'https://guides.emberjs.com/v6.12.0/components/looping-through-lists/',
      }
  react:
    - { title: 'React docs: Render and commit', url: 'https://react.dev/learn/render-and-commit' }
    - { title: 'React docs: memo', url: 'https://react.dev/reference/react/memo' }
    - { title: 'React docs: React Compiler', url: 'https://react.dev/learn/react-compiler' }
    - { title: 'React docs: Rendering lists', url: 'https://react.dev/learn/rendering-lists' }
---

:::no-1to1
Glimmer records which template expressions read which state, so a write updates only those spots. React keeps no such dependency graph. Setting state re-runs the component function and, by default, every component it renders. React then commits only the real DOM differences. Closest approach: keep state near where it is used, pass `children` through, and let React Compiler or `memo` skip the rest.
:::

## Why React renders more often {#why-rerender}

In Ember, `{{this.count}}` in a template is a tracked read. When `count` changes, Glimmer revisits that one expression and nothing else. The component class does not run again.

React works at a coarser grain. A state setter makes React run that component's function again, then the function of every child in the JSX it returns. Only after that does React compare the result with the previous output and touch the DOM for the parts that differ. A render is not a DOM update, and most renders change nothing on screen. [Mental model](doc:mental-model) has the full picture.

## Code {#code}

### Typing next to a list {#draft-box}

Typing changes `draft`. In Ember the list reads nothing that changed, so it is left alone. In React the list is a child of the component that owns `draft`, so it renders on every keystroke unless `memo` or React Compiler skips it.

::pair-compiler{id=draft-box title="Typing next to a list" ember="re-renders/draft-box.gts" ember-hbs="re-renders/hbs/draft-box.hbs+re-renders/hbs/draft-box.ts+re-renders/hbs/results.hbs+re-renders/hbs/results.ts" react="re-renders/DraftBox.tsx" react-compiler="re-renders/DraftBoxCompiled.tsx"}

## Pass children through {#composition}

Often you can skip the work by changing where the state lives. A wrapper that owns the state and receives its content as `children` does not render that content again when the state changes. The parent created those elements in its own render, so they are the same objects as before, and React reuses them.

It is the same shape as `{{yield}}`. In Ember you use it to share layout. In React it also keeps updates local, and it costs nothing: no `memo`, no dependency lists, no build tooling. Try this fix before any other.

### A wrapper that owns state {#clicker}

Clicking updates the count. The report arrives as `children`, so it is not rendered again.

::pair{id=clicker title="State in a wrapper" ember="re-renders/clicker.gts" ember-hbs="re-renders/hbs/clicker.hbs+re-renders/hbs/clicker.ts+re-renders/hbs/page.hbs+re-renders/hbs/page.ts" react="re-renders/Clicker.tsx"}

## Skipping work {#skipping}

A child re-renders whenever its parent does, even when its props are identical. `memo` changes that: React compares the new props with the old ones, one by one, and reuses the last output when every prop is the same value. React Compiler is a build step that adds equivalent memoization to your components and hooks, so you write plain functions.

Both depend on props keeping their identity between renders. A fresh object or inline function is a new value every render, so the comparison fails. Use them when a render is measurably slow. [Custom memo comparators](doc:optimize-rendering) goes deeper.

## Keys keep identity {#keys}

`{{#each this.items key="@identity"}}` tells Glimmer how to match old and new items. React's `key` prop does the same job. Reversing a list moves each row to a new position.

### A reorderable list {#checklist}

Tick a box, then press Reverse. The tick should travel with its item.

::pair{id=checklist title="Keys keep state with items" ember="re-renders/checklist.gts" ember-hbs="re-renders/hbs/checklist.hbs+re-renders/hbs/checklist.ts" react="re-renders/Checklist.tsx"}

With a stable key, a row keeps its state and DOM node through reorders and filtering. With the index as key, the state stays at the position and lands on the wrong item.

:::gotchas

1. **Wrapping every component in `memo`** — each wrapper adds a comparison and breaks once one prop is a new object. Move state down first, and measure before adding more.
2. **Passing an inline object or function to a memoized child** — the shallow check sees a new value and renders anyway. Pass primitives, or let React Compiler stabilize them.
3. **Using the array index as `key`** — after a reorder, state attaches to the wrong item. Use a stable id, like `key="id"` in `{{#each}}`.
4. **Treating every re-render as a bug** — a render that changes no DOM is usually cheap. Profile with React DevTools before optimizing.
   :::
