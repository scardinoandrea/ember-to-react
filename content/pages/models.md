---
id: models
title: 'Models, relationships & serializers'
summary: 'There is no ORM: typed fetch functions and normalisation inside the query function replace models and serializers.'
kind: concept
match: none
status: published
mapping:
  - {
      ember: '`Model` with `@attr`',
      react: 'TypeScript interface',
      strength: partial,
      anchor: types,
    }
  - {
      ember: '`@attr` transform',
      react: 'Conversion in fetch function',
      strength: partial,
      anchor: normalise,
    }
  - {
      ember: 'Serializer',
      react: 'Normalising inside `queryFn`',
      strength: partial,
      anchor: normalise,
    }
  - {
      ember: '`hasMany` / `belongsTo`',
      react: 'Another query, keyed by id',
      strength: none,
      anchor: relationships,
    }
keywords:
  ember: [model, attr, hasMany, belongsTo, serializer, transform, relationship, ember data]
  react: [interface, type, fetch, normalise, queryFn, relationships, zod, schema]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Defining models',
        url: 'https://guides.emberjs.com/v6.12.0/models/defining-models/',
      }
    - {
        title: 'Ember Guides 6.12: Relationships',
        url: 'https://guides.emberjs.com/v6.12.0/models/relationships/',
      }
    - {
        title: 'Ember Guides 6.12: Customizing serializers',
        url: 'https://guides.emberjs.com/v6.12.0/models/customizing-serializers/',
      }
  react:
    - {
        title: 'TanStack Query: Query functions',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-functions',
      }
    - {
        title: 'TanStack Query: Query keys',
        url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-keys',
      }
---

:::no-1to1
Ember Data models are classes with a registry, live relationships and serializers that turn server payloads into records. React has no ORM. Your types describe plain objects, and the code that fetches them turns a payload into those objects. Relationships become more queries. Closest approach: one interface and one fetch function per resource, with every conversion done once, inside the fetch.
:::

## A type instead of a class {#types}

A `Model` subclass does several jobs at once. It lists the attributes, it converts them with transforms such as `@attr('date')`, and it registers the type with the store so records can be looked up by name and id. In React, only the first job survives, and it is plain TypeScript: an `interface User` with the fields your components read.

The object is plain data. It has no `save()`, no `hasDirtyAttributes`, and no link to a store. That makes it easy to build in a test, and it also means nothing in it ever updates itself. There is no `store.createRecord` either: a new user is an object literal that you send in a mutation.

## The serializer moves into the fetch {#normalise}

Where an Ember app renames keys, parses dates and unwraps JSON API documents in a serializer or a request handler, a React app does the same work once, right after `response.json()`. The query function returns finished objects, so the cache holds `Date` values and camel-case names and no component repeats the conversion.

If you want checks at runtime as well as at compile time, a schema library can validate the payload at this same point. Types alone do not stop a server from sending something unexpected.

## Code {#code}

### A user with a date {#user}

The Ember model declares its attributes and relationship, and the transforms and key mapping happen elsewhere, in the serializer or handler. The React side keeps the interface and the conversion in one file. The `created_at` key arrives in snake case and leaves as `createdAt`.

::pair{id=user-model title="Describing a user" ember="models/user.ts" react="models/user.ts"}

## Relationships become queries {#relationships}

`@hasMany('post')` gives a user a `posts` property that the store keeps linked. With `async: false` the posts must already be loaded, for example with `include=posts` on the user request. In React the relationship is not stored. You ask for the posts with their own query, keyed under the user, and the component that needs them runs it.

That costs one more request when the server does not bundle the data. In return you control when each piece loads, and [Queries](doc:queries) shows how to prefetch both in a route.

### A user's posts {#posts}

The Ember component reads `@user.posts`. The React component takes an id and asks for the list.

::pair{id=user-posts title="Listing a user's posts" ember="models/user-posts.gts" ember-hbs="models/hbs/user-posts.hbs+models/hbs/user-posts.ts" react="models/UserPosts.tsx"}

## Inverse links are gone {#inverse}

Ember keeps both sides of a relationship in sync: add a post to a user and `post.author` follows. Nothing does that for query results. If a mutation adds a post, invalidate the posts key (see [Mutations](doc:mutations)) instead of expecting the user to know. [What React Query doesn't replace](doc:react-query-gaps) lists this gap with the others.

:::gotchas

1. **Writing a `Model` class for React** — you rebuild an ORM by hand, with no store behind it. Use an interface and a fetch function.
2. **Converting dates in components** — each component repeats the parsing, and one forgets. Convert once in the query function.
3. **Casting `response.json()` and trusting it** — the type is a promise, not a check. Validate with a schema library when the data matters.
4. **Expecting related data to arrive with the parent** — only if the server bundles it. Otherwise add a keyed query for it.
5. **Modelling a relationship as nested state** — edits to a nested copy never reach the other queries. Keep each resource in its own query.
   :::
