---
id: expensive-calculations
title: 'Expensive calculations & web workers'
summary: '`@cached` getters become `useMemo` or React Compiler; CPU-heavy work moves to a Web Worker in both.'
kind: concept
match: partial
status: published
compiler: true
mapping:
  - { ember: '`@cached` getter', react: '`useMemo`', strength: partial, anchor: cached }
  - {
      ember: 'autotracked dependencies',
      react: 'dependency array',
      strength: partial,
      anchor: deps,
    }
  - {
      ember: 'manual `@cached` everywhere',
      react: 'React Compiler',
      strength: partial,
      anchor: compiler,
    }
  - { ember: '`new Worker`', react: '`new Worker`', strength: direct, anchor: workers }
keywords:
  ember: ['@cached', cached, getter, memoize, web worker, expensive getter]
  react: [useMemo, memoize, React Compiler, web worker, dependency array, exhaustive-deps]
refs:
  ember:
    - {
        title: 'Ember API 6.12: @cached',
        url: 'https://api.emberjs.com/ember/6.12/functions/@glimmer%2Ftracking/cached',
      }
    - {
        title: 'Ember Guides 6.12: Autotracking in depth',
        url: 'https://guides.emberjs.com/v6.12.0/in-depth-topics/autotracking-in-depth/',
      }
  react:
    - { title: 'React docs: useMemo', url: 'https://react.dev/reference/react/useMemo' }
    - { title: 'React docs: React Compiler', url: 'https://react.dev/learn/react-compiler' }
---

:::no-1to1
`@cached` memoizes a getter and tracks its own inputs, so you never list them. `useMemo` memoizes by a dependency array you maintain, and React treats the cache as a hint, not a promise. React Compiler can add it for you. None of them helps when the work itself blocks the main thread. Closest approach: `@cached` becomes `useMemo` or the compiler; heavy CPU work moves to a Web Worker on both sides.
:::

## `@cached` becomes `useMemo` {#cached}

In Glimmer, a plain getter runs every time it is read, and `@cached` stores the result until a tracked value it read changes. React runs the whole component function on every render, so a calculation in the body repeats each time. Wrap it in `useMemo(calculate, dependencies)` and React returns the stored result while every dependency is the same value. `useMemo` is an optimization only: your code must still be correct if React recomputes the value.

## Dependencies are explicit {#deps}

`@cached` finds its inputs by watching what the getter reads. `useMemo` cannot, so you list them. Leave one out and the result goes stale. List an object that is rebuilt on every render and the cache never hits. The `react-hooks/exhaustive-deps` lint rule catches the first mistake.

## Code {#code}

### A filtered, sorted list {#user-list}

Toggling "Show all" re-renders the component but must not filter and sort again.

::pair-compiler{id=cached title="Cache a filtered, sorted list" ember="expensive-calculations/user-list.gts" ember-hbs="expensive-calculations/hbs/user-list.hbs+expensive-calculations/hbs/user-list.ts" react="expensive-calculations/UserList.tsx" react-compiler="expensive-calculations/UserListCompiled.tsx"}

## Let the compiler do it {#compiler}

With React Compiler enabled, you write the plain version on the second tab. The compiler works out what each calculation reads and caches it, much like `@cached`. It does not make slow code fast, though: a calculation that is expensive on its first run stays expensive. Keep `useMemo` where you want explicit control, for example when the result feeds an effect's dependencies.

## Move heavy work to a worker {#workers}

Caching saves repeated work, but the first run still blocks the main thread, so typing and scrolling freeze. A Web Worker runs code on another thread. It is a browser API, so it is identical in Ember and React. Only the glue differs.

### Sorting off the main thread {#sort}

Both sides start a worker on click, send it the numbers, show the sorted result and stop the worker.

::pair{id=sort title="Sort in a Web Worker" ember="expensive-calculations/sorted-numbers.gts" ember-hbs="expensive-calculations/hbs/sorted-numbers.hbs+expensive-calculations/hbs/sorted-numbers.ts" react="expensive-calculations/SortedNumbers.tsx"}

The `new URL(..., import.meta.url)` form lets bundlers such as Vite and webpack find the worker file and bundle it, so check that your build supports it. Messages are copied between threads, so sending a very large array has a cost. A worker cannot touch the DOM: data goes in, data comes out.

A worker is worth it when profiling shows a long task, such as parsing a big file or sorting many thousands of rows. For modest work, caching is enough.

If a worker outlives a single click, tie its lifetime to the component. In React, create it in `useEffect` and return a cleanup that calls `terminate()`. In Ember, call `registerDestructor` from `@ember/destroyable`. The worker file runs in its own scope, so keep it free of imports from your UI code. A small helper that wraps the messages in a promise keeps component code readable.

:::gotchas

1. **Memoizing cheap work** — `useMemo` adds noise and its own cost. Measure first, and skip it for simple filters over short arrays.
2. **Leaving out a dependency** — unlike `@cached`, `useMemo` does not notice what you read, so the result goes stale. Enable the exhaustive-deps lint rule.
3. **Sorting a prop in place** — `users.sort()` mutates the array its parent owns. Sort a copy, as in `[...users].sort()`, or filter first as the sample does.
4. **Starting a worker per click and never stopping it** — each one keeps a thread alive. Call `terminate()` when done, or reuse one worker.
5. **Posting huge data to a worker repeatedly** — each message is copied. Send less, or transfer an `ArrayBuffer` instead of copying it.
   :::
