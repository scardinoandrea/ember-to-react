---
id: route-tree
title: '`router.js` & `{{outlet}}` → route tree'
summary: '`this.route()` nesting becomes a route tree, and `{{outlet}}` becomes `<Outlet />`.'
kind: concept
match: direct
status: published
mapping:
  - {
      ember: '`Router.map` + `this.route()`',
      react: '`createRoute` tree',
      strength: direct,
      anchor: route-tree,
    }
  - {
      ember: 'Nested `this.route(name, fn)`',
      react: '`getParentRoute` + `addChildren`',
      strength: direct,
      anchor: nesting,
    }
  - { ember: '`{{outlet}}`', react: '`<Outlet />`', strength: direct, anchor: outlet }
  - { ember: '`:user_id` segment', react: 'Typed path param', strength: direct, anchor: nesting }
  - {
      ember: 'Implicit `index` route',
      react: 'Explicit index route',
      strength: partial,
      anchor: index,
    }
  - {
      ember: 'Files in `app/routes`',
      react: 'File-based routes',
      strength: partial,
      anchor: file-based,
    }
keywords:
  ember: [router.js, Router.map, this.route, outlet, nested routes, application template]
  react: [createRoute, createRootRoute, Outlet, addChildren, route tree, tanstack router]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Defining your routes',
        url: 'https://guides.emberjs.com/v6.12.0/routing/defining-your-routes/',
      }
    - {
        title: 'Ember Guides 6.12: Rendering a template',
        url: 'https://guides.emberjs.com/v6.12.0/routing/rendering-a-template/',
      }
  react:
    - {
        title: 'TanStack Router: Route trees',
        url: 'https://tanstack.com/router/latest/docs/framework/react/routing/route-trees',
      }
    - {
        title: 'TanStack Router: Code-based routing',
        url: 'https://tanstack.com/router/latest/docs/framework/react/routing/code-based-routing',
      }
    - {
        title: 'TanStack Router: File-based routing',
        url: 'https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing',
      }
---

## One tree, declared once {#route-tree}

An Ember app declares its URLs in one place: `router.js`, where `Router.map` calls `this.route()` and nests routes by passing a function. The router then looks for a route class, a template and a controller by name. The tree is the table of contents of your app.

TanStack Router has the same idea with a different mechanism. Each route is an object made with `createRoute`, and a route names its parent. You then put the objects together into a tree with `addChildren` and give the tree to `createRouter`. Everything the router needs, from path to component, sits on the route object, so there is no lookup by file name.

## Nesting and outlets {#nesting}

In Ember, `this.route('users', function () { ... })` nests `user` under `users`, and the child's template renders where the parent's template places `{{outlet}}`. The path segment `:user_id` is a dynamic segment.

In React, the child route's `getParentRoute` points at `usersRoute`, and its path is a segment under it: `$userId`. The parent component renders `<Outlet />` where the child belongs. The root route plays the part of Ember's `application` template, so it needs an `<Outlet />` too.

## Code {#code}

### Users and one user {#users}

Both sides declare `/users` with a heading, and `/users/:id` inside it. The Ember map is shown in `router.ts` and the layout in the `users` route template. In React, the tree and the layout are in one file.

::pair{id=route-tree title="Nested routes and the outlet" ember="route-tree/router.ts+route-tree/users.gts" ember-hbs="route-tree/hbs/users.hbs+route-tree/hbs/users.ts+route-tree/router.ts" react="route-tree/routes.tsx"}

## Outlet {#outlet}

`<Outlet />` is a component that renders the matched child route, or nothing when no child matches. It is the direct counterpart of `{{outlet}}`, and the same rule holds: a parent that leaves it out hides every child.

## Index routes {#index}

Ember creates an `index` route under each nested route for you, so `/users` renders `users.index` inside the `users` layout. TanStack Router does not. To show something at exactly `/users`, add a child route with `path: '/'`. Without it, the layout renders alone.

## The root route {#root}

Ember has an implicit `application` route and template at the top, and every other template renders inside its `{{outlet}}`. TanStack Router makes this explicit with `createRootRoute`. Its component usually holds the site header and an `<Outlet />`, and it is where you attach shared setup such as router context ([Loaders](doc:loaders)).

## Names and paths {#paths}

Ember identifies a route by a dotted name made from the nesting, such as `users.user`, and links refer to that name. TanStack Router identifies a route by its full path, such as `/users/$userId`. There is no name to keep in sync with the map, which is why `<Link to>` takes a path ([Navigation](doc:navigation)).

## Layouts without a URL segment {#pathless}

Sometimes a group of routes needs a shared wrapper but no extra path segment, such as a signed-in shell around `/users` and `/account`. A route with an `id` and no `path` does that. Ember has no direct counterpart, so people there tend to repeat the wrapper in templates.

## Files instead of a map {#file-based}

The pair uses code-based routes, since they fit in one file. Most apps use file-based routing. You create files such as `routes/users.tsx` and `routes/users.$userId.tsx`, and the bundler plugin generates the tree for you. The route objects have the same options either way. Do not edit the generated tree file.

:::gotchas

1. **Leaving `<Outlet />` out of a parent** — child routes match but render nothing. Add the outlet where the child belongs, as you would with `{{outlet}}`.
2. **Expecting an automatic `index` route** — `/users` shows the layout and nothing else. Add a child with `path: '/'`.
3. **Forgetting `addChildren`** — the child route exists but is never matched. Build the tree from the root down.
4. **Editing the generated route tree** — the plugin overwrites it on the next build. Change the route files instead.
   :::
