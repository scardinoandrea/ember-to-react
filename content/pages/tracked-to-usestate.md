---
id: tracked-to-usestate
title: '`@tracked` and getters → `useState` & derived values'
summary: 'Each `@tracked` field becomes a `useState` pair, and each getter becomes a plain value computed while the component renders.'
kind: concept
match: direct
status: published
mapping:
  - {
      ember: '`@tracked` field',
      react: '`useState`',
      strength: direct,
      anchor: tracked-to-usestate,
    }
  - {
      ember: 'getter on tracked state',
      react: 'value derived during render',
      strength: direct,
      anchor: derived-values,
    }
  - {
      ember: '`this.count++`',
      react: 'setter with an updater function',
      strength: direct,
      anchor: updates,
    }
  - {
      ember: 'reassigning a tracked array',
      react: 'new array passed to the setter',
      strength: direct,
      anchor: arrays,
    }
keywords:
  ember: ['@tracked', tracked, autotracking, getter, '@glimmer/tracking']
  react: [useState, state, setState, derived state]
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
    - { title: 'React docs: useState', url: 'https://react.dev/reference/react/useState' }
    - {
        title: 'React docs: Choosing the state structure',
        url: 'https://react.dev/learn/choosing-the-state-structure',
      }
    - {
        title: 'React docs: Updating arrays in state',
        url: 'https://react.dev/learn/updating-arrays-in-state',
      }
---

## From `@tracked` to `useState` {#tracked-to-usestate}

In a Glimmer component, state is a class field marked `@tracked`. You read it with `this.count` and write it with a plain assignment; autotracking notices the write and updates the parts of the template that read the field.

A React function component has no instance to hang fields on. You ask React for a piece of state with `useState(initialValue)` and get back two things: the current value and a setter. Reading is just using the variable. Writing always goes through the setter, which tells React to render the component again with the new value.

One `@tracked` field usually maps to one `useState` call. Keep the same name on both sides (`count` and `setCount`), so a reviewer can line the two versions up.

## Getters become derived values {#derived-values}

In Ember you would write `get isEven()` and let autotracking work out when it is stale. In React the whole component function runs again on every render, so a derived value is just a `const` computed from state: `const isEven = count % 2 === 0`.

Do not copy a derived value into its own `useState`. Two pieces of state that must agree will eventually disagree. Compute it during render instead.

## Code {#code}

### A counter {#counter}

The same component on both sides: a number, an even/odd label derived from it, and a button that adds one.

::pair{id=counter title="Counter" ember="tracked-to-usestate/counter.gts" ember-hbs="tracked-to-usestate/hbs/counter.hbs+tracked-to-usestate/hbs/counter.ts" react="tracked-to-usestate/Counter.tsx"}

### Updating from the previous value {#updates}

`this.count++` reads and writes the field in one step. The React equivalent is the updater form of the setter: `setCount((c) => c + 1)`. React passes in the latest value, so two updates queued in the same event both count. Writing `setCount(count + 1)` twice would add one, because `count` is the value from the current render.

### Lists: replace, don't mutate {#arrays}

In Ember you already reassign a tracked array (`this.items = [...this.items, item]`) so that autotracking sees the change. React works the same way, with one more reason: it compares the old and new values by reference. Calling `items.push(item)` changes the array in place, the reference stays the same, and React skips the update. Always pass a new array to the setter.

::pair{id=todo-list title="Todo list" ember="tracked-to-usestate/todo-list.gts" ember-hbs="tracked-to-usestate/hbs/todo-list.hbs+tracked-to-usestate/hbs/todo-list.ts" react="tracked-to-usestate/TodoList.tsx"}

:::gotchas

1. **Reading state right after setting it** — the variable still holds the value from this render. Use the updater function, or compute the next value first and use it directly.
2. **Mutating an array or object in state like a `TrackedArray`** — React won't re-render because the reference didn't change. Create a new array or object instead: `[...items, item]`.
3. **Mirroring a getter in `useState`** — the copy goes stale when its source changes. Derive the value during render, the way a getter does.
4. **Expecting a getter to be cached like `@cached`** — a derived `const` is recomputed on every render. That is fine for cheap work; see [Expensive calculations](doc:expensive-calculations) for the rest.
   :::
