---
id: context-rerenders
title: 'Context without needless re-renders'
summary: 'A changing context value re-renders every consumer; memoize the value or split the context.'
kind: concept
match: none
status: published
compiler: true
mapping:
  - {
      ember: 'service with `@tracked` fields',
      react: 'context value',
      strength: partial,
      anchor: value-identity,
    }
  - {
      ember: 'stable service instance',
      react: '`useMemo` value or compiler',
      strength: partial,
      anchor: stable-value,
    }
  - {
      ember: 'several small services',
      react: 'several contexts',
      strength: partial,
      anchor: split-contexts,
    }
  - {
      ember: 'field read in a template',
      react: 'every consumer re-renders',
      strength: none,
      anchor: all-consumers,
    }
keywords:
  ember: ['@service', service, tracked, inject, app-wide state]
  react: [useContext, createContext, provider, context value, re-render, useMemo]
refs:
  ember:
    - { title: 'Ember Guides 6.12: Services', url: 'https://guides.emberjs.com/v6.12.0/services/' }
    - {
        title: 'Ember Guides 6.12: Autotracking in depth',
        url: 'https://guides.emberjs.com/v6.12.0/in-depth-topics/autotracking-in-depth/',
      }
  react:
    - { title: 'React docs: useContext', url: 'https://react.dev/reference/react/useContext' }
    - {
        title: 'React docs: Passing data deeply with context',
        url: 'https://react.dev/learn/passing-data-deeply-with-context',
      }
    - { title: 'React docs: useMemo', url: 'https://react.dev/reference/react/useMemo' }
---

:::no-1to1
An Ember service is a plain object with tracked fields, and a template that reads `this.theme.mode` updates only when `mode` changes. A React context has no field tracking. When the provider's value changes identity, every component that reads the context renders again, whether or not it uses the part that changed. Closest approach: keep the value stable, and split contexts by how often their data changes.
:::

## Value identity decides {#value-identity}

React compares a provider's `value` with the previous one using `Object.is`. Writing `value={{ mode, toggle }}` builds a new object each time the provider renders, so React sees a change and re-renders every consumer. That happens even when `mode` is the same, for example when the provider's own parent re-rendered for another reason.

A service has no such step. Its fields are tracked one by one, and Glimmer re-evaluates only the expressions that read the field that changed. [Context](doc:context) covers the basic mapping from `@service` to a provider.

An extra render is not an error. It matters only when a context has many consumers, or when they are slow to render.

## Code {#code}

### A theme provider {#theme}

The provider keeps `mode` in state and shares it, with a toggle, through context. By hand, the value is memoized. With React Compiler, you write the plain object.

::pair-compiler{id=theme title="Theme provider and consumer" ember="context-rerenders/theme-service.ts+context-rerenders/theme-button.gts" ember-hbs="context-rerenders/theme-service.ts+context-rerenders/hbs/theme-button.hbs+context-rerenders/hbs/theme-button.ts" react="context-rerenders/Theme.tsx" react-compiler="context-rerenders/ThemeCompiled.tsx"}

## Keeping the value stable {#stable-value}

`useMemo` returns the same object until `mode` changes, so consumers render only for real changes. Functions inside the value must be stable as well. Here `toggle` is created inside the memo callback, so it stays in step with the value. React Compiler gives the same guarantee without hooks.

Wrapping a consumer in `memo` does not help. A changed context always re-renders the components that read it.

## Split by update frequency {#split-contexts}

One context that holds many fields re-renders all its consumers when any field changes. A service avoids that by design, and you get the same result by giving each field, or each rate of change, its own context. Primitive values are easiest, because their identity changes only when the value does.

### Separate contexts {#settings}

The label reads only the mode. It renders again when the mode changes, but not when the size does.

::pair{id=settings title="One context per field" ember="context-rerenders/settings-service.ts+context-rerenders/mode-label.gts" ember-hbs="context-rerenders/settings-service.ts+context-rerenders/hbs/mode-label.hbs+context-rerenders/hbs/mode-label.ts" react="context-rerenders/Settings.tsx"}

## Every consumer updates {#all-consumers}

Even with split contexts, each consumer renders whenever its context changes. A useful split is state versus actions. State changes often, while setters and the `dispatch` function from `useReducer` never change identity. Put them in a separate context, so a component that only triggers changes, like a toggle button, never renders for state updates.

For data that changes constantly, such as pointer position or a typed draft, keep the state in the component that needs it, or use an external store; [External stores](doc:external-stores) covers `useSyncExternalStore`. Server data belongs in TanStack Query, not in context. See [Server vs client state](doc:server-vs-client-state).

Also ask whether the data needs to be shared at all. A value used by one component and its descendants can travel as props, which keeps every update visible in the code. [Composition](doc:composition) shows how `children` avoids deep prop passing.

:::gotchas

1. **Putting everything in one context** — a service lets components read single fields, but any change to a context re-renders every consumer. Split by how often the data changes.
2. **Creating the value inline** — `value={{ mode, toggle }}` is a new object on each provider render, so all consumers render. Memoize it, or enable React Compiler.
3. **Expecting `memo` to protect a consumer** — a changed context value ignores it. Read the context in a small child, or split the context.
4. **Using context for fast-changing values** — every consumer renders on every update. Keep that state local, or move it to an external store.
5. **Defining a handler outside the memo, then using it inside** — either the dependency list changes every render, defeating the memo, or the handler goes stale. Create it inside, or use `useCallback`.
   :::
