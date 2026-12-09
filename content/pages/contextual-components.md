---
id: contextual-components
title: 'Contextual components → compound components'
summary: 'Yielding a hash of pre-wired components becomes compound components that share state through context.'
kind: concept
match: direct
status: published
mapping:
  - {
      ember: '`(component "tab" ...)` curried',
      react: 'child reading context',
      strength: direct,
      anchor: shared-state,
    }
  - {
      ember: 'yielded `hash` of components',
      react: '`Tabs.Tab` as a static member',
      strength: direct,
      anchor: compound,
    }
  - {
      ember: 'block param for the hash',
      react: 'import or `Tabs.Tab`',
      strength: direct,
      anchor: usage,
    }
  - { ember: 'pre-filled args', react: 'context value', strength: partial, anchor: shared-state }
keywords:
  ember: [contextual components, component helper, hash, yield, curry, tabs]
  react: [compound components, createContext, use, useContext, Provider, namespace]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Block content',
        url: 'https://guides.emberjs.com/v6.12.0/components/block-content/',
      }
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
  react:
    - {
        title: 'React docs: Passing data deeply with context',
        url: 'https://react.dev/learn/passing-data-deeply-with-context',
      }
    - { title: 'React docs: createContext', url: 'https://react.dev/reference/react/createContext' }
    - { title: 'React docs: use', url: 'https://react.dev/reference/react/use' }
---

## What a contextual component does {#compound}

An Ember component can yield a `hash` of components that are already wired to it: `{{yield (hash Tab=(component "tab" active=this.active onSelect=this.select))}}`. The caller receives `tabs.Tab`, and every tab it renders knows which one is active and how to change it, without the caller passing anything.

React solves the same problem with **compound components**. A parent component owns the state and publishes it through context. The child components read it themselves. Together they form one API that reads like a single widget: `<Tabs>` with `<Tabs.Tab>` inside it.

## How the wiring works {#shared-state}

Ember pre-fills the args when it creates the curried component. React has no currying helper, so the parent puts the state and the functions in a context value instead. Each `Tab` calls `use(TabsContext)` and takes what it needs.

The context approach is more flexible. A curried Ember component can only be used where the yielded hash is in scope. A React `Tab` can sit at any depth inside `Tabs`, wrapped in your own elements or other components, and it still finds its parent. [Context](doc:context) explains the mechanism.

In React 19 you render the context itself as the provider, `<TabsContext value={...}>`, and read it with `use`. The older `useContext` and `.Provider` forms still work.

## Using the pieces {#usage}

In Ember the caller takes the hash from the block param: `as |tabs|`, then `<tabs.Tab>`. In React there is no block param. You write `<Tabs.Tab>` directly, because `Tab` is attached to `Tabs` as a property. Exporting `Tab` as its own name works equally well; the dotted form only keeps the family together.

## Typing the context {#typing}

The context starts as `null` because nothing has provided it yet, so its type is `TabsContextValue | null`. Every child would then repeat the same null check. Extract it once into a small custom hook, `useTabs()`, that reads the context, throws if it is missing and returns a non-null value. [Custom hooks](doc:custom-hooks) covers the pattern. The sample keeps the check inline so the whole mechanism fits on screen.

## Letting the caller own the state {#controlled}

Both versions here keep the active tab inside `Tabs`. If the caller needs to drive it, for example to sync with the URL, accept `active` and `onChange` props and use them instead of internal state. That is the control-props pattern from [controlled components](doc:controlled-components).

A real tab widget also needs keyboard handling and `aria-controls` links. The sample sets the roles only, to keep the focus on the mapping.

## Code {#code}

### Tabs with an active tab {#tabs}

`Tabs` holds the active id. Each `Tab` shows whether it is selected and reports clicks. The Ember sample includes the `Tab` class so you can see what gets curried.

::pair{id=tabs title="Tabs and Tab" ember="contextual-components/tabs.gts" ember-hbs="contextual-components/hbs/tabs.hbs+contextual-components/hbs/tabs.ts" react="contextual-components/Tabs.tsx"}

### Using the tabs {#tabs-usage}

::pair{id=tabs-usage title="Pricing tabs" ember="contextual-components/pricing-tabs.gts" ember-hbs="contextual-components/hbs/pricing-tabs.hbs+contextual-components/hbs/pricing-tabs.ts" react="contextual-components/PricingTabs.tsx"}

The caller's code is almost the same in both frameworks. The Ember version needs the block param to reach `Tab`; the React version drops it. Neither caller passes the active id or the select function, because the parent supplies them.

:::gotchas

1. **Using `Tab` outside `Tabs`** — the context is `null` and the first property read crashes. Throw a clear error in the child, as the sample does.
2. **Looking for the `component` helper** — nothing curries a component in React. Share state through context, or wrap the component in a small function.
3. **Building the context value inline without care** — a new object each render re-renders every consumer. React Compiler memoises it; otherwise wrap it in `useMemo`.
4. **Nesting one `Tabs` inside another** — each `Tab` reads the nearest provider. That is usually right, but test it.
5. **Putting the provider higher than needed** — every consumer below re-renders when it changes. Keep the provider inside the compound component.
   :::
