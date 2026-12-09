---
id: server-components-explainer
title: 'Beyond Ember: React Server Components'
summary: 'What Server Components are and why they do not apply to a client-side app built with TanStack Router.'
kind: concept
match: none
status: published
mapping:
  - {
      ember: 'FastBoot rendering',
      react: 'server-side rendering',
      strength: partial,
      anchor: what-rsc,
    }
  - {
      ember: 'route `model()` in the browser',
      react: 'async Server Component',
      strength: none,
      anchor: users-example,
    }
  - {
      ember: 'every component in the bundle',
      react: '`use client` boundary',
      strength: none,
      anchor: boundary,
    }
  - {
      ember: 'client-rendered Ember app',
      react: 'TanStack Router and Query',
      strength: direct,
      anchor: our-stack,
    }
keywords:
  ember: [fastboot, server side rendering, ssr, model hook, route]
  react: [server components, RSC, use client, async component, SSR, server functions]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Asynchronous routing',
        url: 'https://guides.emberjs.com/v6.12.0/routing/asynchronous-routing/',
      }
    - { title: 'Ember API 6.12: Route', url: 'https://api.emberjs.com/ember/6.12/classes/Route' }
  react:
    - {
        title: 'React docs: Server Components',
        url: 'https://react.dev/reference/rsc/server-components',
      }
    - { title: 'React docs: use client', url: 'https://react.dev/reference/rsc/use-client' }
---

:::no-1to1
Ember has no server-run components. Even with FastBoot, which renders HTML on the server, every component's code still ships to the browser and boots there. A React Server Component runs only on the server and sends the browser its output, not its code. Closest approach: an Ember route `model()` hook that loads data before rendering, which loaders and queries replace in this guide.
:::

## What a Server Component is {#what-rsc}

A normal React component runs in the browser. Its code is downloaded, it renders there, and it can hold state and handle events. A Server Component runs ahead of time on a server, at build time or on each request. It can be `async`, read a database or the file system directly, and its result reaches the browser as rendered output. Its own code, and the libraries it imports, are never downloaded.

The price is that a Server Component has no state, no effects, no event handlers and no browser APIs. It never re-renders in the browser, since nothing of it runs there.

## Code {#code}

### Loading users {#users-example}

Both sides render a list of users. The Ember route runs in the browser. The Server Component runs on a server, and the browser never sees `listUsers`.

::pair{id=users title="Where the data loads" ember="server-components-explainer/users-route.ts+server-components-explainer/users-template.gts" ember-hbs="server-components-explainer/hbs/users.hbs+server-components-explainer/hbs/users.ts" react="server-components-explainer/UserList.tsx"}

## Client components {#boundary}

Anything interactive must stay a client component. In an app that supports Server Components, a `'use client'` line at the top of a file marks the boundary. That file, and everything it imports, runs in the browser. Server code can render it and pass it props, which must be serializable. Every Ember component is already on the client side of that line.

The direction matters. A Server Component can import a client component, and can pass server-rendered elements to it as `children`. A client component cannot import a Server Component. Keep the client parts small, so most of the page stays server-rendered. Server Functions, marked with `'use server'`, are a separate feature: they let client code call a function that runs on the server.

### A client component {#client-boundary}

A like button needs state and a click handler, so it cannot be a Server Component.

::pair{id=client-boundary title="Interactive means client" ember="server-components-explainer/like-button.gts" ember-hbs="server-components-explainer/hbs/like-button.hbs+server-components-explainer/hbs/like-button.ts" react="server-components-explainer/LikeButton.tsx"}

## Why this stack stays on the client {#our-stack}

Server Components are not a library you add to a Vite app. They need a bundler and a server runtime that understand the split, which in practice means a full-stack framework. The stack in this guide is client-rendered, like your Ember app. TanStack Router and TanStack Query load the app in the browser, then fetch data through route loaders and queries.

That is the closest translation of an Ember app, and it needs nothing beyond static files and your API. Route `model()` hooks become [loaders](doc:loaders), which you already know how to write.
Pages that must be indexed or visible before any script loads have the strongest case for server rendering. An app behind a login has a weaker one. If you later adopt a framework with Server Components, your client components carry over unchanged.

:::gotchas

1. **Writing an `async` component in a client-rendered app** — only Server Components can be `async`. Load data with `useQuery` or a route loader instead.
2. **Copying `'use client'` from framework tutorials** — outside such a framework it does nothing, because every component here already runs in the browser. Leave it out.
3. **Treating FastBoot as the same thing** — FastBoot renders HTML once, then all the app code still boots in the browser. Server Components keep their own code out of the bundle.
4. **Putting secrets in a route loader or query function** — that code is in the bundle, so anyone can read it. Keep keys behind your API.
5. **Expecting hooks in a Server Component** — `useState` and `useEffect` need the browser. Move interactive parts into a client component.
   :::
