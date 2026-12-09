---
id: pending-and-error
title: 'Loading / error / not-found routes'
summary: 'Loading and error substates become `pendingComponent`, `errorComponent` and `notFoundComponent` on routes.'
kind: concept
match: direct
status: published
mapping:
  - { ember: '`loading` substate', react: '`pendingComponent`', strength: direct, anchor: pending }
  - { ember: '`error` substate', react: '`errorComponent`', strength: direct, anchor: errors }
  - { ember: 'Wildcard route', react: '`notFoundComponent`', strength: direct, anchor: not-found }
  - {
      ember: 'App-wide `loading` template',
      react: '`defaultPendingComponent`',
      strength: direct,
      anchor: defaults,
    }
  - {
      ember: 'Controller retry action',
      react: '`router.invalidate()`',
      strength: partial,
      anchor: errors,
    }
keywords:
  ember: [loading substate, error substate, loading.hbs, error.hbs, not-found, wildcard route]
  react: [pendingComponent, errorComponent, notFoundComponent, notFound, pendingMs, invalidate]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Loading and error substates',
        url: 'https://guides.emberjs.com/v6.12.0/routing/loading-and-error-substates/',
      }
    - {
        title: 'Ember Guides 6.12: Defining your routes',
        url: 'https://guides.emberjs.com/v6.12.0/routing/defining-your-routes/',
      }
  react:
    - {
        title: 'TanStack Router: Data loading',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/data-loading',
      }
    - {
        title: 'TanStack Router: Not found errors',
        url: 'https://tanstack.com/router/latest/docs/framework/react/guide/not-found-errors',
      }
---

## Pending: the `loading` substate {#pending}

When a route's `model()` hook is slow, Ember looks for a `loading` template next to the route, or higher up, and shows it until the model resolves. You get a loading screen by creating a file with the right name, and nothing in the route says so.

TanStack Router spells it out. A route takes a `pendingComponent` option, and the router renders it while the route's loader runs. There is no lookup by name, so what you see in the file is what happens.

The router waits before showing it, though. By default it holds back for one second (`pendingMs`) so quick loads do not flash a spinner, and then keeps the pending view for at least half a second (`pendingMinMs`) so it does not blink. Ember shows its substate right away.

## Errors: the `error` substate {#errors}

A rejected model hook sends Ember to the nearest `error` substate, and its template receives the error as `@model`. The `errorComponent` option is the counterpart. It renders in place of the route when its loader throws, and it also catches errors thrown while the route's component renders.

For a retry, the Ember sample refreshes the router from a controller action. In React, `router.invalidate()` reruns the loaders for the current routes and clears the error. Components get the router from `useRouter()`.

## Not found {#not-found}

Ember has no special not-found state. The usual answer is a wildcard route, `this.route('not-found', { path: '/*path' })`, declared last, with its own template. TanStack Router makes it an option: `notFoundComponent` on the root route handles a URL that matches nothing. For missing data, such as a user id that does not exist, throw `notFound()` from the loader. The nearest route with a `notFoundComponent` handles it.

## Code {#code}

### User page screens {#screens}

Both sides show a loading message, an error message with a retry button, and a not-found page. The Ember templates are named by role. The Ember error template also gets the error as `@model`, though the sample ignores it.

::pair{id=user-screens title="Loading, error and not found" ember="pending-and-error/loading.gts+pending-and-error/error.ts+pending-and-error/error.gts+pending-and-error/not-found.gts" ember-hbs="pending-and-error/hbs/loading.hbs+pending-and-error/hbs/not-found.hbs+pending-and-error/hbs/error.hbs+pending-and-error/hbs/error.ts" react="pending-and-error/routes.tsx"}

## What stays on screen {#scope}

A pending or error view replaces only the route that owns it. The parent layouts, with their headers and menus, stay on screen, and the child's `<Outlet />` slot shows the substitute. Ember substates work the same way. Put `pendingComponent` on a route when you want the page chrome to stay while a section loads. Put it on the root route to replace everything.

## The error value {#error-value}

An Ember `error` template gets the thrown value as `@model`. `errorComponent` gets props: `error`, `reset` and `info`. The `error` prop is typed loosely, because anything can be thrown. Narrow it with `error instanceof Error` before you read `message`, as you would with any `catch` block. The sample prints a fixed message to avoid the check.

## App-wide defaults {#defaults}

An Ember `loading` or `error` template at the top of `app/templates` covers every route below it. In React, set `defaultPendingComponent`, `defaultErrorComponent` and `defaultNotFoundComponent` in `createRouter`, and override them with the per-route options where a page needs its own. [Loading and errors](doc:loading-and-errors) covers the component-level equivalent.

:::gotchas

1. **Expecting the pending view at once** — it appears after `pendingMs` (one second by default). Lower the value if you want it sooner.
2. **Throwing a plain error for a missing record** — it reaches `errorComponent`, not the not-found page. Throw `notFound()` from the loader.
3. **Having no root `notFoundComponent`** — unknown URLs render the router's bare default. Set one on the root route.
4. **Retrying with `reset` alone** — it resets the error boundary but does not rerun the loader. Call `router.invalidate()`.
   :::
