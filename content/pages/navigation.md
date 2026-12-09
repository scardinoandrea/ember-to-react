---
id: navigation
title: '`<LinkTo>` & `transitionTo` → navigation'
summary: '`<LinkTo>` and the router service become `<Link>` and `useNavigate`, with type-checked destinations.'
kind: concept
match: direct
status: published
mapping:
  - {
      ember: '`<LinkTo @route @model>`',
      react: '`<Link to params>`',
      strength: direct,
      anchor: links,
    }
  - {
      ember: '`router.transitionTo`',
      react: '`useNavigate`',
      strength: direct,
      anchor: programmatic,
    }
  - {
      ember: '`router.replaceWith`',
      react: '`navigate({ replace: true })`',
      strength: direct,
      anchor: programmatic,
    }
  - { ember: '`@query` argument', react: '`search` prop', strength: direct, anchor: links }
  - {
      ember: '`active` CSS class',
      react: '`activeProps` / `data-status`',
      strength: direct,
      anchor: active,
    }
  - { ember: 'Route name string', react: 'Type-checked path', strength: partial, anchor: types }
keywords:
  ember: [LinkTo, transitionTo, replaceWith, router service, '@route', '@model', '@query']
  react: [Link, useNavigate, navigate, params, search, activeProps, redirect]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Linking between routes',
        url: 'https://guides.emberjs.com/v6.12.0/routing/linking-between-routes/',
      }
    - {
        title: 'Ember API 6.12: RouterService',
        url: 'https://api.emberjs.com/ember/6.12/classes/RouterService',
      }
  react:
    - {
        title: 'TanStack Router: Navigation',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/navigation',
      }
    - {
        title: 'TanStack Router: Type safety',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/type-safety',
      }
---

## Links {#links}

`<LinkTo>` takes a route name and the models or ids for its dynamic segments: `@route="users.user" @model={{id}}`. It renders an `<a>` with a real `href`, handles the click without a page load, and adds an `active` class when its route is current.

`<Link>` from TanStack Router does the same job, but you give it a path pattern and the values to fill in: `to="/users/$userId"` with `params={{ userId }}`. You are naming a URL shape and not a route name. Query parameters go in a `search` prop, where Ember has `@query`. Both render an ordinary anchor, so middle-click and "open in new tab" work. `<Link>` also takes `hash` for in-page anchors.

## Code {#code}

### A link to a user {#user-link}

Both components take a user id and a name, and render a link to that user's page.

::pair{id=user-link title="Link to a user" ember="navigation/user-link.gts" ember-hbs="navigation/hbs/user-link.hbs+navigation/hbs/user-link.ts" react="navigation/UserLink.tsx"}

## Navigating from code {#programmatic}

In Ember you inject the `router` service and call `transitionTo('users.user', id)`, or `replaceWith` to avoid adding a history entry. In React, `useNavigate()` returns a function that takes the same pieces as `<Link>`: `to`, `params`, `search`. Pass `replace: true` where you would have used `replaceWith`. The function returns a promise, so use `void` when you do not await it, as the handlers here do.

Prefer `<Link>` whenever the user can click, because it gives you a real link. Use `navigate` for results of work, such as moving on after a save completes. It also accepts `state`, which is stored with the history entry.

::pair{id=open-user title="Navigate on click" ember="navigation/open-user.gts" ember-hbs="navigation/hbs/open-user.hbs+navigation/hbs/open-user.ts" react="navigation/OpenUser.tsx"}

Inside a route's `beforeLoad` or `loader`, throw `redirect()` instead of navigating. [Loaders](doc:loaders) shows it.

## Active links {#active}

Ember adds an `active` class to the `<LinkTo>` for the current route. `<Link>` sets a `data-status="active"` attribute you can style, and `activeProps` lets you give it a class or props. Use `activeOptions` if a parent link should match only when the URL is exact.

## Relative links {#relative}

Ember links name a route from the top, so they never depend on where the link sits. `<Link>` can also be relative. Give it a `from` path and a `to` such as `..` or `.`, and it resolves against that route. Relative links help in a component reused under several parents. For a link to the same page with a different `search` or `hash`, use `to="."`.

## Preloading {#preload}

A link can start loading its destination early. Set `preload="intent"` on a `<Link>`, or `defaultPreload: 'intent'` on the router, and hovering or focusing the link runs the route's loader first. Ember has nothing built in for this.

## External addresses {#external}

`<Link>` is for routes inside your app. For another site, a download or a `mailto:` address, use a plain `<a href>`. `<LinkTo>` has the same limit in Ember.

## Type-checked destinations {#types}

An Ember route name is a string that nothing checks until the click. TanStack Router can check the destination at compile time. Once you register the router type with the `Register` interface in a `declare module` block, `to` accepts only real paths, `params` must contain every `$param`, and `search` must match the route's validated shape. The samples on this page leave `Register` out, so their `to` is not checked. In a real app, register once.

:::gotchas

1. **Skipping the `Register` declaration** — `to` and `params` compile with any string. Register the router type once in your app.
2. **Building URLs by string concatenation** — it bypasses encoding and the type checks. Pass `params` and `search` as objects.
3. **Using `navigate` for plain links** — you lose the `href`, middle-click and crawlability. Use `<Link>`.
4. **Forgetting `replace: true` after a redirect-like step** — the back button returns to the page that redirected. Pass `replace` as you would `replaceWith`.
   :::
