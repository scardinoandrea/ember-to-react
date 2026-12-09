# Rules: Ember Octane -> React 19 + TypeScript

Target: React 19 function components in `.tsx`, TypeScript strict, TanStack Query v5, TanStack Router v1. Output names should match the source (a `TodoList` component stays `TodoList`; `@isDone` becomes `isDone`).

## Components and templates

| Ember                                       | React                                            | Notes                                                                         |
| ------------------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------- |
| Glimmer component class + template          | function component                               | One file per component. Export a named function.                              |
| `this.args.foo` / `@foo` in the template    | `foo` from typed props                           | Declare a `Props` type; destructure in the signature.                         |
| `{{yield}}`                                 | `children`                                       | Type as `React.ReactNode`.                                                    |
| named blocks (`<:header>`)                  | named render props or element props (`header`)   | Use a `ReactNode` prop; a function prop only when the block yields values.    |
| `{{yield (hash ...)}}` / yielded components | render prop, or compound components with context | Prefer a render prop for small cases.                                         |
| `{{#if}}` / `{{else}}`                      | `&&` or a ternary                                | Never render a bare `0`: use `count > 0 &&`.                                  |
| `{{#each items key="id" as \|item\|}}`      | `items.map(item => <X key={item.id} />)`         | Always give a stable `key`; never the index when items reorder.               |
| `{{on "click" this.save}}`                  | `onClick={save}`                                 | React passes the event object.                                                |
| helpers (`{{format-date d}}`)               | plain functions called in JSX                    | Pure helpers become imported functions.                                       |
| `...attributes`                             | spread of rest props onto the root element       | Type the rest props with `React.ComponentProps<"div">` (or the element used). |
| `class=` / `local-class`                    | `className`                                      | Keep the class names.                                                         |

## State and reactivity

| Ember                                | React                                                      | Notes                                                                                                     |
| ------------------------------------ | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `@tracked count = 0`                 | `const [count, setCount] = useState(0)`                    | One `useState` per independent value; `useReducer` for linked values.                                     |
| getter on tracked state              | value computed during render                               | No `useState` + `useEffect` copy. Mention React Compiler memoizes it; `useMemo` only for a measured cost. |
| `computed` (legacy)                  | value computed during render                               | Same as a getter. Not a refusal trigger.                                                                  |
| `this.count++`                       | `setCount(c => c + 1)`                                     | Use the updater form when the next value depends on the previous.                                         |
| mutate then reassign a tracked array | `setItems([...items, x])`                                  | Never mutate state in place.                                                                              |
| `@cached`                            | value computed during render (React Compiler) or `useMemo` |                                                                                                           |
| `@action`                            | plain function inside the component                        | No binding needed.                                                                                        |

## Lifecycle, DOM and modifiers

| Ember                              | React                                   | Notes                                                               |
| ---------------------------------- | --------------------------------------- | ------------------------------------------------------------------- |
| `{{did-insert}}` / custom modifier | ref callback, or `useRef` + `useEffect` | Return a cleanup from the effect where the modifier had a teardown. |
| `willDestroy`                      | effect cleanup function                 |                                                                     |
| `{{will-destroy}}`                 | effect cleanup function                 |                                                                     |
| element measurement before paint   | `useLayoutEffect`                       | Only when a visible flicker would occur.                            |

## Services and context

| Ember                                    | React                                         | Notes                                         |
| ---------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| `@service session` (client state)        | context provider + `useSession()` custom hook | Keep the hook name close to the service name. |
| service that wraps server data           | TanStack Query hooks                          | Do not put server data in context.            |
| service with subscribable external state | `useSyncExternalStore`                        |                                               |

## Data: Ember Data and requests

| Ember                                               | React                                                | Notes                                                  |
| --------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------ |
| `store.request(query("user", ...))` / `store.query` | `useQuery({ queryKey: ["users", params], queryFn })` | Include every input in the key.                        |
| `store.findRecord("user", id)`                      | `useQuery({ queryKey: ["user", id], queryFn })`      |                                                        |
| `store.peekRecord`                                  | `queryClient.getQueryData(key)`                      | No identity map: say so in a bullet when it matters.   |
| `record.save()` / `destroyRecord()`                 | `useMutation` + `queryClient.invalidateQueries`      |                                                        |
| Ember Data model class                              | a TypeScript type for the API shape                  | Relationships become ids or nested objects; say which. |

Never fetch inside `useEffect` for server data. The `queryFn` receives `{ signal }`: pass it to `fetch` for cancellation.

## Routing

| Ember                        | React (TanStack Router v1)                                                                                    | Notes                                            |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `Router.map` + route classes | route tree (`createRoute` / file routes)                                                                      |                                                  |
| route `model()` hook         | `loader` that calls `queryClient.ensureQueryData(...)`; component reads with `useSuspenseQuery` or `useQuery` | Keep the same query key in loader and component. |
| `params` in `model(params)`  | `Route.useParams()` / `params` in the loader                                                                  |                                                  |
| `this.router.transitionTo`   | `useNavigate()` / `<Link to=...>`                                                                             |                                                  |
| loading / error substates    | `pendingComponent` / `errorComponent`                                                                         |                                                  |
| controller query params      | `validateSearch` + `Route.useSearch()`                                                                        |                                                  |

## ember-concurrency tasks

| Ember                           | React                                              | Notes                                                                   |
| ------------------------------- | -------------------------------------------------- | ----------------------------------------------------------------------- |
| task that loads data (reads)    | `useQuery`                                         | Inputs go in the query key.                                             |
| `restartable` read (search box) | new query key per input; debounce the input value  | Previous request is cancelled via `signal`.                             |
| task that writes                | `useMutation`                                      | `isPending` replaces `isRunning`.                                       |
| `drop` on a write               | guard with `isPending` (disable the button)        |                                                                         |
| `enqueue` / `keepLatest`        | no direct counterpart                              | Say so; closest approach: `useMutation` with `scope` or a manual queue. |
| `timeout(ms)` polling           | `refetchInterval`                                  |                                                                         |
| cancel on destroy               | automatic: query cancelled via `signal` on unmount |                                                                         |
| `task.perform()` in a template  | `mutate()` / `refetch()` in a handler              |                                                                         |

## Defaults and style

- Use TypeScript types for props and API shapes; no `any`.
- Imports: `react`, `@tanstack/react-query`, `@tanstack/react-router` only, plus what the source already used.
- Do not add libraries the source did not need. Do not add styling frameworks.
- Keep the translation about the same size as the source.
