---
id: context
title: '`@service` → context'
summary: 'Services become context provided in the root route; consumers re-render when the value changes.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'service class with `@tracked`',
      react: 'provider component with `useState`',
      strength: partial,
      anchor: provider,
    }
  - {
      ember: '`@service theme`',
      react: '`useContext` / `use`, via a hook',
      strength: partial,
      anchor: consume,
    }
  - {
      ember: 'registered at app boot',
      react: 'provider in the root route',
      strength: partial,
      anchor: root,
    }
  - {
      ember: 'service injected anywhere',
      react: 'only below its provider',
      strength: none,
      anchor: provider,
    }
keywords:
  ember: ['@service', service, inject, singleton, tracked service, owner]
  react: [createContext, useContext, use, Provider, context, useTheme, root route]
refs:
  ember:
    - { title: 'Ember Guides 6.12: Services', url: 'https://guides.emberjs.com/v6.12.0/services/' }
    - {
        title: 'Ember API 6.12: Service',
        url: 'https://api.emberjs.com/ember/6.12/classes/Service',
      }
  react:
    - {
        title: 'React docs: Passing data deeply with context',
        url: 'https://react.dev/learn/passing-data-deeply-with-context',
      }
    - { title: 'React docs: createContext', url: 'https://react.dev/reference/react/createContext' }
    - { title: 'React docs: use', url: 'https://react.dev/reference/react/use' }
    - {
        title: 'TanStack Router: Router context',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/router-context',
      }
---

:::no-1to1
An Ember service is a singleton object the framework creates once and injects anywhere with `@service`. Context is a different tool: a value that a provider component makes available to the components rendered below it. Nothing is global, and nothing is injected by name. Closest approach: a provider component that holds the state, a context for the value, and a small `useTheme` hook that consumers call.
:::

## A service becomes a provider {#provider}

An Ember service holds shared state in `@tracked` fields and exposes methods. React splits that into three parts. A **context** is created once with `createContext`. A **provider** component keeps the state with `useState` and hands its current value to the context. A **hook** reads the context and gives consumers a clean name.

That last part is a habit worth copying: do not export the raw context. Export `useTheme()`, which also throws a clear error if no provider is above it. It plays the role of `@service theme`, with the same name at the call site.

## Consuming it {#consume}

In Ember a component writes `@service declare theme` and reads `this.theme.mode`. In React a component calls `useTheme()` and reads `theme.mode`. The hook calls `use(ThemeContext)`, or `useContext(ThemeContext)`, which behave the same for this purpose. When the provider's value changes, every consumer renders again, which is what autotracking does for a service field.

## What you gain {#gain}

Because a provider is a component, it can sit anywhere in the tree. You can give one page its own theme, and nest providers to override a value for a subtree. In tests you wrap the component under test in a provider with a fixed value, rather than registering a stub service on the container.

You also give up something. A service can be reached from a plain class or a route. Context is reachable only from components and hooks, so logic that lives outside React needs the value passed in.

## Code {#code}

### A theme toggle {#theme}

Both sides share one piece of state, the theme mode, and a button that flips it.

::pair{id=theme title="Theme service vs. theme context" ember="context/theme.ts+context/theme-toggle.gts" ember-hbs="context/theme.ts+context/hbs/theme-toggle.hbs+context/hbs/theme-toggle.ts" react="context/theme-context.tsx+context/ThemeToggle.tsx"}

## Where the provider goes {#root}

A service exists as soon as something asks for it. A provider must be rendered, and only components below it can read it. App-wide state therefore goes at the top, in the root route's component with TanStack Router, wrapped around the outlet. State that only one page needs can sit in that page's route instead, which Ember cannot do.

Every consumer re-renders when the value changes, and a new object each render counts as a change. [Context re-renders](doc:context-rerenders) covers how to avoid needless updates. Server data does not belong here: put it in [queries](doc:queries).

## Testing {#testing}

Rendering a consumer without its provider is the most common test failure in the first week. Wrap the component in the real provider, or a small test provider with a fixed value, exactly as you would register a stub service in an Ember test.

## Which services become what {#which}

Not every service becomes context. Match each one by what it holds:

- **Client state** shared by many components, such as a theme or sidebar state, becomes context.
- **Server data**, such as a current user or a list, becomes a [query](doc:queries).
- **Browser APIs** such as network status become an [external store](doc:external-stores).
- **Pure helpers** with no state become an ordinary module with exported functions.

:::gotchas

1. **Using context where a service held server data** — you lose caching, refetching and invalidation. Use `useQuery`, and keep context for client-side state.
2. **Reading context without a provider above** — you get the default value, often `null`, and silent bugs. Throw an error in your hook when the provider is missing.
3. **Creating the value object during render** — consumers re-render every time the provider does. React Compiler can memoize it; otherwise memoize by hand.
4. **Putting unrelated state in one context** — every consumer updates for any change. Split by concern, one context per service you had.
5. **Expecting a service to survive outside the tree** — context lives only while the provider is mounted. Put the provider high enough, in the root route.
   :::
