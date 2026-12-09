---
id: layout-effects
title: '`afterRender` → measuring before paint'
summary: '`useLayoutEffect` measures the DOM before the browser paints, where Ember scheduled work after render.'
kind: concept
match: none
status: published
mapping:
  - {
      ember: "`schedule('afterRender')`",
      react: '`useLayoutEffect`',
      strength: partial,
      anchor: measuring,
    }
  - {
      ember: 'read DOM, then set state',
      react: 'measure in a layout effect',
      strength: partial,
      anchor: measuring,
    }
  - {
      ember: 'any other `afterRender` work',
      react: '`useEffect`',
      strength: partial,
      anchor: when-not,
    }
  - {
      ember: 'a render queue you can target',
      react: 'no equivalent',
      strength: none,
      anchor: no-queues,
    }
keywords:
  ember: [afterRender, schedule, runloop, run loop, scheduleOnce, next, measure, offsetHeight]
  react: [useLayoutEffect, layout effect, measure, getBoundingClientRect, flicker, paint]
refs:
  ember:
    - {
        title: 'Ember API 6.12: schedule (runloop)',
        url: 'https://api.emberjs.com/ember/6.12/functions/@ember%2Frunloop/schedule',
      }
    - {
        title: 'Ember Guides 6.12: Template lifecycle, DOM, and modifiers',
        url: 'https://guides.emberjs.com/v6.12.0/components/template-lifecycle-dom-and-modifiers/',
      }
  react:
    - {
        title: 'React docs: useLayoutEffect',
        url: 'https://react.dev/reference/react/useLayoutEffect',
      }
    - { title: 'React docs: useRef', url: 'https://react.dev/reference/react/useRef' }
---

:::no-1to1
Ember's run loop has named queues, and `afterRender` is the one you target when you need to read the DOM that a render just produced. React has no queues to schedule into. It renders, updates the DOM, and then runs effects in a fixed order. Closest approach: `useLayoutEffect`, which runs after the DOM update and before the browser paints, so a measurement can change state without a visible flash.
:::

## Measure, then update, before paint {#measuring}

In Ember you reach for `schedule('afterRender', ...)` when the template has to render first and you then need its size or position. The callback reads the DOM and may set tracked state, which renders again.

In React the same need is `useLayoutEffect`. React commits the new DOM, runs your layout effect synchronously, and only then lets the browser paint. If the effect sets state, React re-renders straight away, still before paint. The user never sees the first, unmeasured version.

`useEffect` runs after paint. For a measurement that changes what is shown, that can flash the wrong layout for a frame. For almost everything else, such as listeners or timers, `useEffect` is the right tool.

## What people measure {#uses}

The cases that justify a layout effect are all about geometry that CSS cannot settle alone:

- placing a tooltip or menu above its anchor when there is no room below;
- growing a textarea to fit its content;
- restoring a scroll position after a list renders;
- reading an element's size to decide which of two layouts to render.

In each one, showing the wrong result for even a single frame is visible. Each also reads the DOM after render and sets state, the same job `afterRender` did in Ember.

## Code {#code}

### Reading a height after render {#note}

Both sides read the height of a paragraph once it is in the DOM and show it. The Ember version finds the node by id, because `afterRender` works on the DOM, not on a ref.

::pair{id=note title="Measure a paragraph" ember="layout-effects/measured-note.gts" ember-hbs="layout-effects/hbs/measured-note.hbs+layout-effects/hbs/measured-note.ts" react="layout-effects/MeasuredNote.tsx"}

## When a layout effect is not the answer {#when-not}

Layout effects block painting, so keep them short and use them only for measuring and positioning, such as a tooltip that has to flip above its anchor. Do not put data fetching, subscriptions or logging in one.

If you only need the size to drive layout, CSS often does it with no JavaScript. Check that first.

To measure again when something changes, put that value in the dependency array. An element that resizes on its own needs a `ResizeObserver`, covered in [Modifiers → refs](doc:modifiers-to-refs).

## Waiting a tick is a different tool {#waiting}

Ember code often uses `next` or `later` to wait until "after everything settles". React has no run loop to wait on. If you catch yourself reaching for `setTimeout(..., 0)` to read the DOM, you probably want a layout effect. If you want to wait for animation timing, `requestAnimationFrame` is the browser's tool, not React's.

## There is no queue to pick {#no-queues}

Ember lets you choose `sync`, `actions`, `routerTransitions`, `render`, `afterRender` and `destroy`, and many addons depend on that order. React exposes two moments: before paint with `useLayoutEffect`, after paint with `useEffect`. If you were using `scheduleOnce` to batch work, state updates already batch for you.

:::gotchas

1. **Using `useLayoutEffect` for everything** — it blocks painting, so slow work delays the first frame. Keep it for measuring, and use `useEffect` for the rest.
2. **Reading layout in the render body** — the DOM node does not exist yet, or holds the previous result. Measure inside a layout effect, through a ref.
3. **Measuring once when the content can change** — the number goes stale. Add the value that affects size to the dependency array.
4. **Setting state in a layout effect without a guard** — it re-renders, and unguarded state changes can loop. Set it only when the measured value differs.
5. **Prerendering on the server** — layout effects do not run there, so the first HTML shows your default value. Pick a safe default and measure on the client.
   :::
