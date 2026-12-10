---
id: initializers
title: 'Initializers → providers & app setup'
summary: 'Registration initializers become providers in the root route; boot-time side effects become module-level setup.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: '`application.register` in an initializer',
      react: 'a provider around the app',
      strength: partial,
      anchor: registration,
    }
  - {
      ember: 'initializer side effect',
      react: 'module-level setup in the entry file',
      strength: partial,
      anchor: boot,
    }
  - {
      ember: 'create a shared client or config',
      react: 'create it once, pass it to a provider',
      strength: partial,
      anchor: registration,
    }
  - {
      ember: 'initializer order and `before`/`after`',
      react: 'import order and provider nesting',
      strength: none,
      anchor: ordering,
    }
keywords:
  ember: [initializer, instance-initializer, application.register, boot, before, after, container]
  react: [provider, QueryClientProvider, createRoot, main.tsx, root route, entry file, app setup]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Initializers',
        url: 'https://guides.emberjs.com/v6.12.0/applications/initializers/',
      }
    - {
        title: 'Ember Guides 6.12: Dependency injection',
        url: 'https://guides.emberjs.com/v6.12.0/applications/dependency-injection/',
      }
  react:
    - {
        title: 'TanStack Query: QueryClientProvider',
        url: 'https://tanstack.com/query/latest/docs/framework/react/reference/QueryClientProvider',
      }
    - {
        title: 'TanStack Router: Router context',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/router-context',
      }
    - {
        title: 'React docs: Passing data deeply with context',
        url: 'https://react.dev/learn/passing-data-deeply-with-context',
      }
---

:::no-1to1
Ember boots through a container: initializers run in a declared order, register objects by name, and the container hands them out wherever they are asked for. React has no container and no boot phase. The app is a tree, and what other components need is provided by a component above them. Closest approach: create things once in the entry file, then pass them down with providers.
:::

## Registration becomes a provider {#registration}

An Ember initializer typically registers a value, such as feature flags or an API client, under a name like `config:features`. Anything in the app can then look it up through the owner or an injection.

In React you create the value in your entry file and give it to a provider: `<FeaturesContext value={features}>`. Components read it with `use(FeaturesContext)` or a small hook. The lookup by name becomes a position in the tree, as explained in [context](doc:context).

Server-data tooling follows the same recipe. TanStack Query's `QueryClient` is created once at module level and given to `QueryClientProvider`. With TanStack Router you can also put it in the router's context, so route loaders can reach it. See [Loaders](doc:loaders).

## Boot-time side effects {#boot}

Initializers also do one-off work: set the document language, start an error reporter, read a flag from storage. In React, that work is plain code at the top of the entry file, before `createRoot(...).render(...)`. There is no hook to call and no timing to configure.

Keep it for work that must happen once per page load. Anything tied to a component's lifetime belongs in an [effect](doc:effects).

## Code {#code}

### Feature flags and the document language {#boot-setup}

Both sides register one value, `betaSearch`, and set the page's `lang` at startup. The React entry file also shows the query client provider.

::pair{id=boot-setup title="Initializer vs. entry file" ember="initializers/features.ts" react="initializers/features.ts+initializers/main.tsx"}

## Instance initializers {#instance}

Ember also has instance initializers, which run once the application instance exists and can look things up in the container. They are often used to start something that needs a service, such as a tracker. React has no application instance, so the work moves into the entry file, or into an effect in the root route's component when it needs React state or context. Because the root route renders once for the life of the app, the effect runs once as well, apart from [Strict Mode](https://react.dev/reference/react/StrictMode)'s double run in development.

## Order {#ordering}

Ember sorts initializers with `before` and `after`. In React, order comes from the code you write: the statements run top to bottom, and a provider can only be read by components inside it. If one provider needs another, nest it inside.

## Where this runs {#entry}

The entry file runs once when the page loads, before anything renders. Keep it short and free of logic: create clients, read config, set globals, then render. If it grows, move groups of providers into one `AppProviders` component so the entry file stays readable. With TanStack Router the root route is a second natural home for providers that need router data.

## What does not need setup {#no-setup}

Many initializers exist only to make a service available. In React a plain module is already shared: one import gives every file the same instance. Use a provider when components need the value to be replaceable, for tests or per-page overrides, or when it changes over time. A constant such as an API base URL can be an exported value that components import directly.

:::gotchas

1. **Creating the `QueryClient` inside a component** — a new cache is made on every render, and all cached data is lost. Create it once at module level.
2. **Looking for a container to inject from** — nothing is global by name. Use a provider, or import a module-level value directly for constants.
3. **Putting per-component work in the entry file** — it runs once per page load, not per mount. Use an effect for work tied to a component.
4. **Nesting providers in the wrong order** — an inner provider cannot read one that sits below it. Put the dependency on the outside.
5. **Registering mutable state at module level** — React will not notice changes to it. Keep changing state in `useState`, or use an [external store](doc:external-stores).
   :::
