---
id: computed-properties
title: 'Computed properties → derived values'
summary: 'Cached, lazy computed properties become values recomputed each render, with `useMemo` or React Compiler when the work is expensive.'
kind: concept
match: partial
status: published
compiler: true
mapping:
  - {
      ember: '`computed("a", "b")`',
      react: 'const derived in render',
      strength: partial,
      anchor: derived,
    }
  - {
      ember: 'native getter on tracked state',
      react: 'const derived in render',
      strength: direct,
      anchor: derived,
    }
  - {
      ember: 'dependent key list',
      react: '`useMemo` dependency array',
      strength: partial,
      anchor: dependencies,
    }
  - {
      ember: '`@cached` getter',
      react: '`useMemo` or the compiler',
      strength: partial,
      anchor: caching,
    }
  - {
      ember: '`filterBy` and other macros',
      react: 'array methods',
      strength: direct,
      anchor: macros,
    }
keywords:
  ember: [computed, '@computed', dependent keys, '@cached', macro, filterBy, '@each', getter]
  react: [derived state, useMemo, useCallback, React Compiler, dependency array, memoization]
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
    - { title: 'React docs: useMemo', url: 'https://react.dev/reference/react/useMemo' }
    - {
        title: 'React docs: Choosing the state structure',
        url: 'https://react.dev/learn/choosing-the-state-structure',
      }
    - { title: 'React docs: React Compiler', url: 'https://react.dev/learn/react-compiler' }
---

:::no-1to1
`computed` caches a value lazily and recomputes it only when a listed dependent key changes. React has no per-value cache: a derived value is an ordinary expression that runs on every render. `computed` is legacy but still valid, and native getters on tracked state replaced it in Octane. Closest approach: a plain `const`, then `useMemo` for expensive work, or let React Compiler cache it.
:::

## From `computed` to a getter to a const {#derived}

Older Ember code writes `@computed('first', 'last') get fullName()`. You list the keys it depends on, and Ember caches the result until one of them changes. Modern Octane code drops the decorator. A plain getter over `@tracked` fields is always correct, because autotracking records what it read.

In React the getter becomes a `const` in the component body, such as ``const fullName = `${first} ${last}` ``. Nothing is cached, and nothing needs to be, because the function runs again whenever state changes and the expression is cheap. The first example shows all three styles doing the same job.

## Setters become handlers {#setters}

A computed property with a setter lets code assign to a derived value and have Ember work backwards to the sources. React has nothing like it, and Octane discourages it too. Keep the sources as state and write a small handler that updates them: `setFirst` and `setLast` here, or a `swap` function. The derived value then only ever flows one way, from state to screen.

## Dependencies {#dependencies}

`computed` needs a list of dependent keys, and a forgotten key means stale values. Native getters have no list. React's `useMemo` brings it back as a **dependency array**, the second argument. A forgotten entry is the same kind of bug, so enable the `react-hooks` lint rule that checks the array for you.

## Caching {#caching}

An `@cached` getter in Ember keeps its value until a tracked input changes. `useMemo(fn, deps)` does the same job: it reruns `fn` only when something in `deps` changes. Use it only for work you have measured to be slow, such as filtering a large list. For cheap work, the plain const is faster than the cache check.

With React Compiler enabled, you write the const and the compiler adds the caching. The compiler tab of the second example shows it. See [expensive calculations](doc:expensive-calculations) for the full guidance.

## Macros become array methods {#macros}

Ember's `filterBy`, `sort`, `mapBy` and `sum` macros, and dependent keys like `items.@each.done`, become ordinary array methods on the current value: `items.filter((item) => item.done)`. No `@each` is needed. React sees the new array because you replaced it, as in [tracked state](doc:tracked-to-usestate).

## Code {#code}

### A full name {#full-name}

The Ember side has a modern getter, a `.hbs` variant and a `computed` version under the Classic tab. The React side derives a const. Swapping the names updates the text in every version.

::pair{id=full-name title="Full name from two fields" ember="computed-properties/full-name.gts" ember-hbs="computed-properties/hbs/full-name.hbs+computed-properties/hbs/full-name.ts" ember-classic="computed-properties/full-name-computed.gts" react="computed-properties/FullName.tsx"}

### A filtered list worth caching {#filtered}

Filtering on every keystroke is the classic case for a cache. Ember uses `@cached`; React uses `useMemo` with `query` as its dependency, or the compiler tab with no wrapper at all.

::pair-compiler{id=filtered title="Filter a todo list" ember="computed-properties/todo-filter.gts" ember-hbs="computed-properties/hbs/todo-filter.hbs+computed-properties/hbs/todo-filter.ts" react="computed-properties/TodoFilter.tsx" react-compiler="computed-properties/TodoFilterCompiler.tsx"}

:::gotchas

1. **Leaving a value out of the `useMemo` dependency array** — the result goes stale. Include every value used inside, and turn on the exhaustive-deps lint rule.
2. **Wrapping every derived value in `useMemo`** — the cache check costs more than cheap work. Memoise only what you measured.
3. **Copying a derived value into `useState` or an effect** — the copy lags behind its source. Compute it during render instead.
4. **Mutating an array in place, as `items.push(x)`** — the reference is the same, so `useMemo` returns the old result. Replace the array.
5. **Relying on `useMemo` for correctness** — React may discard cached values. Treat it as an optimisation only.
   :::
