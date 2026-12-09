---
id: code-splitting
title: 'Code splitting & eager loading'
summary: 'Lazy routes and engines become `React.lazy`, route-level splitting in TanStack Router and preloading on intent.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'dynamic `import()` in a component',
      react: '`React.lazy`',
      strength: direct,
      anchor: chart,
    }
  - {
      ember: 'loading flag in tracked state',
      react: '`Suspense` fallback',
      strength: partial,
      anchor: chart,
    }
  - {
      ember: 'lazy engine or route split',
      react: 'route-level splitting',
      strength: partial,
      anchor: routes,
    }
  - { ember: '`import()` on hover', react: '`defaultPreload`', strength: partial, anchor: preload }
keywords:
  ember: [lazy engine, ember-engines, embroider, dynamic import, splitAtRoutes, bundle size]
  react:
    [lazy, Suspense, code splitting, autoCodeSplitting, preload, defaultPreload, dynamic import]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Asynchronous routing',
        url: 'https://guides.emberjs.com/v6.12.0/routing/asynchronous-routing/',
      }
    - {
        title: 'Ember Guides 6.12: Template tag format',
        url: 'https://guides.emberjs.com/v6.12.0/components/template-tag-format/',
      }
  react:
    - { title: 'React docs: lazy', url: 'https://react.dev/reference/react/lazy' }
    - { title: 'React docs: Suspense', url: 'https://react.dev/reference/react/Suspense' }
    - {
        title: 'TanStack Router: Code splitting',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/code-splitting',
      }
    - {
        title: 'TanStack Router: Preloading',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/preloading',
      }
---

:::no-1to1
Ember apps ship one bundle unless you opt in: lazy engines load on first visit, Embroider can split by route, and any component can call `import()` itself. React has the same `import()`, plus `lazy` and `Suspense` for components, and TanStack Router can split every route automatically. Closest approach: `lazy` for components, `autoCodeSplitting` for routes, preloading for speed.
:::

## Splitting a component {#lazy}

In a Glimmer component you split code with a dynamic `import()`, keep the result in tracked state, and render it once it arrives. React packages that pattern as `lazy`. You pass a function that returns the import, and get back a component that suspends while its code loads. The nearest `Suspense` boundary shows its `fallback` until then.

`lazy` expects a module whose default export is a component. Declare it at module level, outside any component.

Splitting helps the first load, because the browser downloads less code up front. It costs a request later, so it pays off only for code that many visitors never run. The Ember sample imports a `.gts` file the same way.

## Code {#code}

### Load a chart on demand {#chart}

Neither side fetches the chart code until the button is pressed.

::pair{id=chart title="Load a component on demand" ember="code-splitting/chart-loader.gts" ember-hbs="code-splitting/hbs/chart-loader.hbs+code-splitting/hbs/chart-loader.ts" react="code-splitting/ChartLoader.tsx"}

## Loading ahead of time {#preload}

The first click waits for the download. If you can guess what the user needs next, start early, for example on hover or focus. Calling the same `import()` function ahead of time is enough, because the browser keeps the module and `lazy` reuses it. Once the module is loaded, rendering the component no longer suspends.

Preloading trades bandwidth for speed, so only preload what is likely to be used next. Hover alone misses keyboard users, which is why the sample also preloads on focus. Touch screens have no hover, so use a `touchstart` handler there. The leading `void` marks the returned promise as deliberately ignored.

Hover is a guess. When you are confident the user will need the code soon, such as the next step of a wizard, start loading as soon as the current screen has finished rendering instead.

### Preload on intent {#preload-chart}

::pair{id=preload-chart title="Start loading on hover" ember="code-splitting/preload-chart.gts" ember-hbs="code-splitting/hbs/preload-chart.hbs+code-splitting/hbs/preload-chart.ts" react="code-splitting/PreloadChart.tsx"}

## Splitting routes {#routes}

Most of your savings come from routes. In Ember that means lazy engines, or a build configured to split at routes. In TanStack Router you turn on `autoCodeSplitting` in the bundler plugin, and the plugin moves each route's component into its own chunk. Your route files stay ordinary code, with no `lazy` calls. Split big, rarely visited sections, and leave the landing page in the main chunk.

Preloading is a router option. Setting `defaultPreload` to `'intent'` starts loading a route when the user hovers or touches a link to it. [Route tree](doc:route-tree) shows where routes live.

Code used by several routes ends up in shared chunks chosen by the bundler. Open your bundler's size report before guessing what to split.

A chunk can fail to load, for example when the user is offline. Put an error boundary around the `Suspense` boundary; see [Error boundaries](doc:error-boundaries).

:::gotchas

1. **Calling `lazy` inside a component** — every render creates a new component type, which remounts it and resets its state. Declare `lazy` components at module level.
2. **Rendering a lazy component without `Suspense`** — React has no fallback to show while the chunk loads. Wrap it in `Suspense`, close to the lazy component.
3. **Splitting a tiny, always-needed component** — you add a request and a loading state and save almost nothing. Split large, rarely used parts: routes, dialogs, charts.
4. **No error handling for failed chunks** — an offline user or a stale deploy makes the import reject. Add an error boundary around the `Suspense` boundary.
5. **Lazy-loading a named export** — `lazy` needs a default export. Re-export it as default, or return `{ default: Chart }` from the import callback.
   :::
