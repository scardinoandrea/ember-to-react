---
id: optimize-rendering
title: 'Custom memo comparators & primitives'
summary: 'Pass primitive props so the default shallow compare works, or give `memo` a custom comparator.'
kind: concept
match: none
status: published
compiler: true
mapping:
  - {
      ember: 'no argument comparison',
      react: '`memo` shallow check',
      strength: none,
      anchor: shallow,
    }
  - {
      ember: 'tracked values read directly',
      react: 'primitive props',
      strength: partial,
      anchor: primitives,
    }
  - {
      ember: 'no equivalent',
      react: '`memo(Component, areEqual)`',
      strength: none,
      anchor: comparator,
    }
  - {
      ember: 'arrow function class field',
      react: '`useCallback` or compiler',
      strength: partial,
      anchor: callbacks,
    }
keywords:
  ember: [argument, args, each key, action, class field]
  react: [memo, areEqual, comparator, useCallback, shallow compare, primitives, props]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Component arguments',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-arguments-and-html-attributes/',
      }
    - {
        title: 'Ember Guides 6.12: Looping through lists',
        url: 'https://guides.emberjs.com/v6.12.0/components/looping-through-lists/',
      }
  react:
    - { title: 'React docs: memo', url: 'https://react.dev/reference/react/memo' }
    - { title: 'React docs: React Compiler', url: 'https://react.dev/learn/react-compiler' }
---

:::no-1to1
Glimmer compares nothing about arguments: a component updates only where an autotracked value it reads changes, so there is no comparison to customize. React's `memo` compares props before rendering, shallowly by default, and a new object on every render defeats it. Closest approach: pass primitives so the default check works, and write a custom comparator only when you cannot.
:::

## What `memo` compares {#shallow}

`memo` checks each prop with `Object.is`. Numbers and strings compare by value, while objects and functions compare by reference. A parent that builds `{ id, name }` objects while rendering hands the child new references every time, so the check fails and the child renders anyway. Ember has no such step, so a row never updates for an unrelated change.

## Pass primitives {#primitives}

The cheapest fix is to pass what the child needs as separate strings and numbers instead of an object. The default check then works with no extra code, and React Compiler memoizes by the same rule. Pass `name` rather than a `user`, and a row renders only when the name changes.

## Code {#code}

### Rows that show a name {#roster}

With an object prop, `memo` needs a comparator whenever the parent passes fresh objects, for example after data is refetched. Passing `name` as a string avoids the problem.

::pair-compiler{id=roster title="Object prop or primitive prop" ember="optimize-rendering/roster.gts" ember-hbs="optimize-rendering/hbs/roster.hbs+optimize-rendering/hbs/roster.ts+optimize-rendering/hbs/row.hbs+optimize-rendering/hbs/row.ts" react="optimize-rendering/Roster.tsx" react-compiler="optimize-rendering/RosterCompiled.tsx"}

## A custom comparator {#comparator}

`memo(Component, areEqual)` takes a function that receives the previous and next props and returns `true` when rendering can be skipped. Compare only what affects the output, here the id and the name. Keep it cheap, and never deep-compare large objects.

A comparator is also the escape hatch when you do not control the shape of the data. If a library returns fresh objects on every refetch, comparing the fields that matter lets rows survive a refetch whose values did not change.

## Stable callbacks {#callbacks}

Functions are objects too. A handler defined in the parent is new on every render, so a memoized row sees a changed `onRemove`. `useCallback` keeps its identity stable, and React Compiler does the same without the hook. In Ember, `this.remove` is a class field, so it never changes.

### Rows with a remove button {#team}

::pair-compiler{id=team title="Stable callbacks for memoized rows" ember="optimize-rendering/team.gts" ember-hbs="optimize-rendering/hbs/team.hbs+optimize-rendering/hbs/team.ts+optimize-rendering/hbs/team-row.hbs+optimize-rendering/hbs/team-row.ts" react="optimize-rendering/Team.tsx" react-compiler="optimize-rendering/TeamCompiled.tsx"}

## Before you reach for `memo` {#before-memo}

Fix the structure before the comparison. Moving state down, or passing `children`, often removes the need for `memo` altogether; [Why React re-renders](doc:re-renders) shows how. Primitive props also make a row's real inputs obvious from its signature, which helps whoever reads the code next. Measure with the React DevTools profiler first, so you know a row is actually slow. Then check that the memoization works: turn on "Record why each component rendered" in the profiler settings to see which prop changed when a memoized row still renders.

A comparator is code you must keep in sync with the props. When someone adds a prop and forgets to update it, the row silently stops updating. With React Compiler on, prefer primitives and stable references, and keep custom comparators for objects you cannot reshape, such as data from a library.

:::gotchas

1. **Ignoring a function prop in a comparator** — the row keeps an old callback and acts on stale state. Compare every prop that matters, or keep the callback stable.
2. **Deep-comparing big objects** — the comparison can cost more than the render it avoids. Compare an id and a version number, or pass primitives.
3. **Passing `style={{...}}` or `[]` inline to a memoized child** — a new reference each render defeats the check. Hoist constants, or pass primitives.
4. **Adding a prop without updating the comparator** — the new prop never triggers a render. Prefer the default check, which covers every prop.
5. **Comparing with `JSON.stringify`** — it is slow, skips functions and depends on key order. Compare the specific fields that affect the output.
   :::
