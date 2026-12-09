---
id: modifiers-to-refs
title: 'Modifiers → refs'
summary: "A modifier's install, update and teardown map to a ref plus an effect with cleanup, or a ref callback."
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'function-based modifier',
      react: '`useRef` + `useEffect`',
      strength: partial,
      anchor: custom-modifiers,
    }
  - {
      ember: 'modifier cleanup return',
      react: 'effect cleanup function',
      strength: direct,
      anchor: custom-modifiers,
    }
  - {
      ember: '`{{did-insert}}`',
      react: 'ref callback',
      strength: partial,
      anchor: render-modifiers,
    }
  - {
      ember: '`{{did-update}}`',
      react: 'effect with dependencies',
      strength: partial,
      anchor: render-modifiers,
    }
  - {
      ember: 'modifier reused across templates',
      react: 'custom hook returning a ref',
      strength: partial,
      anchor: reuse,
    }
keywords:
  ember:
    [modifier, ember-modifier, did-insert, did-update, will-destroy, render-modifiers, '{{on}}']
  react: [ref, useRef, ref callback, callback ref, useEffect, DOM node]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Template lifecycle, DOM, and modifiers',
        url: 'https://guides.emberjs.com/v6.12.0/components/template-lifecycle-dom-and-modifiers/',
      }
  react:
    - {
        title: 'React docs: Manipulating the DOM with Refs',
        url: 'https://react.dev/learn/manipulating-the-dom-with-refs',
      }
    - { title: 'React docs: useRef', url: 'https://react.dev/reference/react/useRef' }
    - { title: 'React docs: useEffect', url: 'https://react.dev/reference/react/useEffect' }
---

:::no-1to1
A modifier is a first-class thing: you attach it to an element in the template, it receives the element and its arguments, and it cleans up on its own. React has no modifier syntax and no attachment point on elements. You hold the DOM node in a ref, and an effect or a ref callback does the work. Closest approach: `useRef` for the node, then `useEffect` with cleanup for what the modifier did.
:::

## A custom modifier becomes a ref and an effect {#custom-modifiers}

A function-based modifier from `ember-modifier` receives the element and its arguments, does something with them, and may return a cleanup function. The modifier reruns, cleanup first, when its arguments change.

In React you get the element from a ref. `useRef` gives you an object whose `current` is the DOM node once the component has rendered. An effect then does the same job as the modifier body, and its return value is the cleanup. The values the modifier read as arguments become the dependency array.

The sample observes an element's width. The Ember modifier is shown with the component that uses it.

## What the modifier gave you for free {#free}

An Ember modifier is installed by the template. It is torn down when its element leaves, and its arguments are tracked for you. In React you rebuild each of those by hand. The ref is the install point, the cleanup return is the teardown, and the dependency array is the argument tracking.

The upside is that nothing about the element is hidden in the template. Anyone reading the component sees which node is touched, by what, and when it reruns.

## Code {#code}

### Measuring an element {#width}

::pair{id=width title="Observe an element's width" ember="modifiers-to-refs/width-reader.gts+modifiers-to-refs/size-observer.ts" ember-hbs="modifiers-to-refs/hbs/width-reader.hbs+modifiers-to-refs/hbs/width-reader.ts" react="modifiers-to-refs/WidthReader.tsx"}

## `{{did-insert}}` and `{{did-update}}` {#render-modifiers}

The render-modifiers addon gives templates `{{did-insert}}`, `{{did-update}}` and `{{will-destroy}}` for one-off DOM work. They map to a ref callback and an effect.

A **ref callback** is a function you pass as `ref`. React calls it with the element when it is attached and, in React 19, runs the function you return when the element is removed. That is `{{did-insert}}` plus `{{will-destroy}}`. React also calls it again if the function's identity changes, so a callback written inline reruns on every render. Keep it stable (React Compiler can do that for you), or use the ref and effect pair above.

`{{did-update}}` has no direct twin. Put the values it watched into an effect's dependency array.

## Event listeners are not modifiers {#events}

`{{on "click" this.handler}}` is the modifier you use most, and React does not need a replacement. Event handlers are props: `onClick={handler}`. React attaches and removes the real listeners for you, so there is no cleanup to write. Use a ref and an effect only for events React has no prop for, such as `resize` on `window` or a `ResizeObserver`.

## Reusing the behaviour {#reuse}

A modifier can be applied to any element. In React, move the ref and effect into a [custom hook](doc:custom-hooks) that returns the ref, and attach it with `ref={...}`. For lists, a ref callback lets each row register its own node.

Name the hook after the behaviour, for example `useWidth()`, and return both the ref and the value it produces. The component then reads like the template did: one line says what the element does, and the details live elsewhere. Several modifiers on one element become several hooks, each with its own ref merged by a small helper, or one ref callback that calls them all.

:::gotchas

1. **Reading `ref.current` during render** — it is `null` on the first render and unreliable after. Read it inside an effect or an event handler.
2. **Passing an inline function as `ref`** — a new function each render reruns setup and cleanup every time. Keep it stable with `useCallback` (React Compiler can do this for you), or use an effect.
3. **Expecting the effect to see a swapped element** — a ref object does not notify you when `current` changes. Use a ref callback if the node can be replaced.
4. **Porting `{{did-update}}` as an effect without dependencies** — it then runs after every render. List only the values the old modifier watched.
5. **Reaching for a ref when state will do** — measuring or toggling through the DOM skips React's rendering. Use state for anything the template displays.
   :::
