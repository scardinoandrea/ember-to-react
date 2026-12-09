---
id: windowing
title: 'Windowing (virtualized lists)'
summary: 'Render only the visible rows of a long list; TanStack Virtual is the recommended library.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: '`{{#each}}` over a slice',
      react: '`.slice().map()`',
      strength: direct,
      anchor: windowed-list,
    }
  - {
      ember: 'tracked scroll position',
      react: '`onScroll` and `useState`',
      strength: direct,
      anchor: idea,
    }
  - { ember: 'tracked helper class', react: 'custom hook', strength: direct, anchor: window-hook }
  - {
      ember: 'community addon',
      react: 'TanStack Virtual',
      strength: partial,
      anchor: tanstack-virtual,
    }
keywords:
  ember: [vertical-collection, virtual list, each, scroll, long list]
  react: [virtualization, windowing, TanStack Virtual, useVirtualizer, react-virtual, long list]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Looping through lists',
        url: 'https://guides.emberjs.com/v6.12.0/components/looping-through-lists/',
      }
    - {
        title: 'Ember Guides 6.12: Autotracking in depth',
        url: 'https://guides.emberjs.com/v6.12.0/in-depth-topics/autotracking-in-depth/',
      }
  react:
    - { title: 'React docs: Rendering lists', url: 'https://react.dev/learn/rendering-lists' }
    - {
        title: 'TanStack Virtual: Introduction',
        url: 'https://tanstack.com/virtual/latest/docs/introduction',
      }
    - {
        title: 'TanStack Virtual: React adapter',
        url: 'https://tanstack.com/virtual/latest/docs/framework/react/react-virtual',
      }
---

:::no-1to1
Ember has no built-in virtualized list, and neither does React. Every row from `{{#each}}` or `.map()` is rendered, so a very long list gets slow however well you skip updates. TanStack Virtual is a headless library with a React adapter that does the bookkeeping. Closest approach: render only the rows in view plus a spacer for the rest, by hand for fixed heights or with `useVirtualizer` for anything real.
:::

## The idea {#idea}

Ten thousand rows mean ten thousand DOM nodes, although the user sees about twenty. Windowing renders only those twenty, plus a spare row to avoid blank flashes while scrolling, inside a scrolling container whose content is as tall as the whole list. When the user scrolls, you work out which slice is visible and render that instead.

The scroll position is state. In Ember it is a `@tracked` field updated from a scroll listener. In React it is `useState` updated from `onScroll`. In both, the hidden rows cost nothing, because they never exist in the DOM.

## Code {#code}

### A fixed-height window {#windowed-list}

Every row is 24 pixels tall, so the first visible row is the scroll offset divided by 24. Only that row index is state, so the list renders when the window moves by a row, not on every scroll event.

::pair{id=windowed-list title="A fixed-height window" ember="windowing/windowed-list.gts" ember-hbs="windowing/hbs/windowed-list.hbs+windowing/hbs/windowed-list.ts" react="windowing/WindowedList.tsx"}

## Use TanStack Virtual {#tanstack-virtual}

The hand-written version breaks when row heights differ. `@tanstack/react-virtual` solves that. Its `useVirtualizer` hook takes the row `count`, a function that returns the scroll container, and an `estimateSize`, and returns the rows to render and the total size. It can measure rows after they render, and it also supports horizontal lists and grids. Keep row markup cheap and keys stable, because fewer DOM nodes per row keep a long list smooth.

It is headless, so you write the markup and styles. This guide's samples do not depend on it. Add it when rows vary in height or when you need more than the sample above does.

### Reusable window logic {#window-hook}

The same math can live in one place: a hook in React, a small tracked class in Ember. This is the shape `useVirtualizer` gives you, minus measuring.

::pair{id=window-hook title="Window logic in a hook or class" ember="windowing/windowed-list-view.gts" ember-hbs="windowing/hbs/windowed-list-view.hbs+windowing/hbs/windowed-list-view.ts+windowing/hbs/window-view.ts" react="windowing/WindowedListHook.tsx"}

## What you give up {#trade-offs}

Windowing removes rows from the page. Find-in-page cannot see them, screen readers know only about the rows that are rendered, and a focused row disappears when it scrolls out. Try pagination or filtering first. The CSS property `content-visibility: auto` can also skip rendering for off-screen content without any script.

You can recover some accessibility. Label the scroll container, keep real list markup, and set `aria-setsize` and `aria-posinset` on rows so assistive technology learns the full length of the list. Test with the keyboard and a screen reader before you ship a windowed list.

Ember has no built-in virtualization either, so apps rely on community addons or code like the sample above. Moving a windowed list to React means moving that logic, not a framework feature. Window only the part that is long, and keep the page around it as ordinary markup.

:::gotchas

1. **Windowing a short list** — you add scroll math and bugs for no gain. Measure first, and window only when rendering the full list is actually slow.
2. **Using fixed-height math with variable rows** — the scrollbar jumps and rows overlap. Use a library that measures rows, such as TanStack Virtual.
3. **Keeping state inside a row** — a row that scrolls out of the window unmounts and forgets its state. Store it in the parent, keyed by item id.
4. **Keying rows by window position** — rows then reuse the wrong state as the window moves. Key by a stable item id.
5. **Relying on browser find** — unrendered rows are invisible to it. Offer a search or filter control in the UI.
   :::
