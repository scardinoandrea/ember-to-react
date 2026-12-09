# Rules: React 19 -> Ember Octane 6.12

Target: a Glimmer component in a single `.gts` file (template-tag format) by default. If the user asks for classic file layout, give `.hbs` + `.ts` as two labelled blocks. Never produce classic Ember APIs (`Component.extend`, `this.set`, `observer`, mixins). Keep the source's names (`isDone` prop becomes `@isDone`).

## Components and templates

| React                         | Ember                                                                                          | Notes                                                   |
| ----------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| function component            | Glimmer component class with a `<template>`, or a template-only component when it has no state | Template-only: `const Name = <template>...</template>;` |
| typed props                   | `interface Signature { Args: {...}; Blocks?: {...}; Element?: ... }`                           | Use `Component<Signature>`.                             |
| `props.foo`                   | `@foo` in the template, `this.args.foo` in the class                                           |                                                         |
| `children`                    | `{{yield}}`                                                                                    | Declare `Blocks: { default: [] }`.                      |
| render prop / element prop    | named block (`<:header>`) or `{{yield value}}`                                                 |                                                         |
| `cond && <X />` / ternary     | `{{#if cond}}...{{else}}...{{/if}}`                                                            |                                                         |
| `items.map(...)` with `key`   | `{{#each items key="id" as \|item\|}}`                                                         | `key="@identity"` when items have no id.                |
| `onClick={fn}`                | `{{on "click" this.fn}}`                                                                       | Import `on` from `@ember/modifier` in `.gts`.           |
| function called in JSX        | plain function used as a helper                                                                | Plain functions work as helpers in `.gts`.              |
| rest props spread on the root | `...attributes`                                                                                |                                                         |
| `className`                   | `class`                                                                                        |                                                         |

## State and reactivity

| React                                   | Ember                                                   | Notes                                                                                    |
| --------------------------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `useState`                              | `@tracked` field                                        | Import from `@glimmer/tracking`.                                                         |
| value derived during render / `useMemo` | native getter                                           | `@cached` only if the getter is expensive and read often.                                |
| setter with updater                     | assignment (`this.count = this.count + 1`)              |                                                                                          |
| `setItems([...items, x])`               | reassign a new array: `this.items = [...this.items, x]` | Or `TrackedArray` from `tracked-built-ins` only if the source mutates in place - say so. |
| `useReducer`                            | tracked fields + action methods                         |                                                                                          |
| `useRef` for a mutable value            | a plain (untracked) class field                         |                                                                                          |
| event handler function                  | method with `@action`, or an arrow function field       |                                                                                          |

## Effects, refs and DOM

| React                            | Ember                                                        | Notes                                            |
| -------------------------------- | ------------------------------------------------------------ | ------------------------------------------------ |
| `useEffect` that touches the DOM | custom function modifier (`ember-modifier`)                  | Return the cleanup from the modifier function.   |
| ref callback / `useRef` + effect | modifier                                                     |                                                  |
| `useLayoutEffect`                | modifier (runs after insert, before paint is not guaranteed) | Say so in a bullet if timing matters.            |
| `useEffect` that fetches data    | route `model()` hook or a task / `store.request`             | Never translate effect-fetching into a modifier. |
| effect cleanup                   | `willDestroy()` or modifier teardown                         |                                                  |
| portal (`createPortal`)          | `{{#in-element}}`                                            |                                                  |

## Context and hooks

| React                         | Ember                                                                       | Notes                                                                         |
| ----------------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| context + provider + `useX()` | service (`@service x`)                                                      | Services are app-wide singletons, not tree-scoped: say so when scope matters. |
| custom hook with state        | a class (resource-like helper) or a service; or keep logic in the component | Pick the smallest option and explain it.                                      |
| `useSyncExternalStore`        | service with `@tracked` fields updated by the subscription                  |                                                                               |

## Data: TanStack Query -> Ember Data 5.3

| React                           | Ember                                                                  | Notes                                                                                        |
| ------------------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `useQuery` list                 | `store.request(query("user", params))`                                 | Use `@ember-data/json-api/request` builders by default.                                      |
| `useQuery` single by id         | `store.request(findRecord("user", id))`                                | Show the legacy `store.findRecord("user", id)` only if the user asks for classic Ember Data. |
| `useMutation`                   | `record.save()` in a task, or `store.request(...)` with a save builder |                                                                                              |
| `queryClient.invalidateQueries` | reload via the route (`this.router.refresh()`) or re-run the request   | No query cache: say so in a bullet.                                                          |
| `queryClient.getQueryData`      | `store.peekRecord`                                                     |                                                                                              |
| API response type               | Ember Data model (`@attr`, `@belongsTo`, `@hasMany`)                   | Only when the source implies a model; otherwise keep plain data.                             |

## Routing: TanStack Router -> Ember router

| React                                 | Ember                                        | Notes                     |
| ------------------------------------- | -------------------------------------------- | ------------------------- |
| route tree                            | `Router.map` entries in `app/router.ts`      |                           |
| `loader` + `ensureQueryData`          | route `model()` hook                         |                           |
| `Route.useParams()`                   | `params` in `model(params)`                  |                           |
| `useNavigate()` / `<Link>`            | `this.router.transitionTo(...)` / `<LinkTo>` | Inject `@service router`. |
| `pendingComponent` / `errorComponent` | `loading` / `error` substate templates       |                           |
| `validateSearch` + `useSearch`        | controller `queryParams`                     |                           |

## Async work -> ember-concurrency

Always write tasks as async arrow functions:

```ts
import { task, timeout } from 'ember-concurrency';

searchTask = task({ restartable: true }, async (term: string) => {
  await timeout(250);
  return this.store.request(query('user', { filter: term }));
});
```

| React                                | Ember                                       | Notes |
| ------------------------------------ | ------------------------------------------- | ----- |
| debounced search with `useQuery`     | `restartable` task with `await timeout(ms)` |       |
| `useMutation` with a disabled button | `drop` task; template uses `task.isRunning` |       |
| `refetchInterval`                    | loop with `await timeout(ms)` inside a task |       |
| `isPending` / `isFetching`           | `task.isRunning`                            |       |
| abort via `signal`                   | task cancellation on destroy (automatic)    |       |

## Defaults and style

- Imports only from `@glimmer/component`, `@glimmer/tracking`, `@ember/modifier`, `@ember/service`, `@ember/routing`, `@ember-data/*`, `ember-concurrency`, `ember-modifier`, plus what the source needed.
- TypeScript in `.gts`; declare a `Signature`.
- Keep the translation about the same size as the source.
