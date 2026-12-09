---
id: route-params
title: 'Dynamic segments & query params'
summary: 'Dynamic segments become typed path params, and controller query params become validated search params.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: '`:user_id` segment',
      react: 'Typed path param',
      strength: direct,
      anchor: path-params,
    }
  - {
      ember: '`params.user_id` in `model()`',
      react: '`Route.useParams()`',
      strength: direct,
      anchor: path-params,
    }
  - {
      ember: 'Controller `queryParams`',
      react: '`validateSearch`',
      strength: partial,
      anchor: search-params,
    }
  - { ember: '`refreshModel: true`', react: '`loaderDeps`', strength: direct, anchor: deps }
  - { ember: 'Sticky query params', react: 'Explicit in each link', strength: none, anchor: sticky }
keywords:
  ember: [dynamic segment, queryParams, params, user_id, refreshModel, sticky, controller]
  react: [useParams, useSearch, validateSearch, loaderDeps, search params, path params, $userId]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Defining your routes',
        url: 'https://guides.emberjs.com/v6.12.0/routing/defining-your-routes/',
      }
    - {
        title: 'Ember Guides 6.12: Query parameters',
        url: 'https://guides.emberjs.com/v6.12.0/routing/query-params/',
      }
  react:
    - {
        title: 'TanStack Router: Path params',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/path-params',
      }
    - {
        title: 'TanStack Router: Search params',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/search-params',
      }
---

:::no-1to1
Ember reads path params as strings in a route hook, and keeps query params on a controller, where they are sticky and typed by the default value. TanStack Router types path params from the route string, and treats the search string as data you validate with your own function. Closest approach: `$param` segments for path params and `validateSearch` for query params. The route owns the schema, not a controller.
:::

## Path params {#path-params}

An Ember dynamic segment is written `:user_id`, and the value reaches your code as `params.user_id` in the route's `model()` hook. A TanStack segment is written `$userId`. Because the path is a literal string on the route, TypeScript infers `{ userId: string }` for `Route.useParams()` and for the loader's `params`. A typo in the name is a compile error instead of an `undefined` at runtime.

Path params are strings on both sides. Convert a numeric id once, near the top, instead of at every use.

## Code {#code}

### One user's page {#user}

The Ember route turns the param into a model for the template. The React component reads the param directly.

::pair{id=user-param title="Read the id from the URL" ember="route-params/user-route.ts+route-params/user.gts" ember-hbs="route-params/hbs/user.hbs+route-params/hbs/user.ts" react="route-params/userRoute.tsx"}

## Search params {#search-params}

Ember declares query params on a controller: a `queryParams` list plus a tracked property with a default. Ember uses the default's type to decide how to read the URL, so a default of `1` gives you a number. The page then shows `@controller.page`.

React moves the declaration to the route. `validateSearch` receives the raw search object, which is `unknown`, and returns the typed object your components get from `useSearch()`. Your function supplies defaults and rejects nonsense, such as `?page=abc`, so the component never sees it. To change a param, navigate: the URL is the state, and there is no tracked property to assign. To change one param and keep the rest, give `search` a function: `search: (prev) => ({ ...prev, page: 2 })`.

### A paged list {#page}

Both sides show the current page and a button that moves to the next one.

::pair{id=page-param title="A page number in the URL" ember="route-params/users-controller.ts+route-params/users.gts" ember-hbs="route-params/hbs/users.hbs+route-params/hbs/users.ts" react="route-params/usersRoute.tsx"}

## Reloading when params change {#deps}

In Ember, a query param change does not run `model()` again unless you set `refreshModel: true` on it. TanStack Router has the same rule, spelled differently. A loader reruns when the path params change, and for search params you list the ones it uses in `loaderDeps`, which the loader receives as `deps`. Leave a param out and the loader keeps its old data when that param changes.

## Structured values {#structured}

Search params are not limited to strings. TanStack Router reads the search string so that numbers, booleans, arrays and small objects survive a round trip, and your `validateSearch` function gives them their final types. Ember also handles arrays in query params, by writing them as JSON. Keep the values small, since they end up in the address bar.

## Nothing is sticky {#sticky}

Ember remembers a query param value per route model, so coming back to a page restores its filter. A search param belongs to the URL, so a link that omits it drops it. Pass `search` in each link that should keep it, or store the value elsewhere. [Controllers](doc:controllers) discusses what else changes.

:::gotchas

1. **Reading a search param without `validateSearch`** — it is `unknown` and may be a string, number or missing. Validate and default it in one function.
2. **Assuming a numeric id is a number** — path params are strings, as in Ember. Convert once at the top.
3. **Changing `?page` and seeing stale data** — the loader never listed it in `loaderDeps`. Add every search param the loader reads.
4. **Expecting a link to keep your filter** — a link without `search` drops it. Pass it along explicitly.
   :::
