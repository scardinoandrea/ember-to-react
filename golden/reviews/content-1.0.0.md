# Content review checklist (v1.0.0)

The 64 pages written in batches B1 to B6. The three template pages (`tracked-to-usestate`, `queries`, `tasks-overview`) were reviewed in Phase 1 and are not listed.

Tick a page once its prose, both code sides and its links have been read. Notes under a page are doubts the batch writers flagged. Each says what to check.

## Cross-cutting

- [ ] **Ember samples never ran.** They are type-checked with Glint only, and `.hbs` files are syntax-parsed only. No Ember app executed them.
- [ ] **Mapping cells avoid `<`, `>`, `$` and `=`** because the docs-index build rejects them. Some rows paraphrase instead: "Typed path param" in place of `$userId`, and `key` in place of `key="id"`. Check that they still read well.
- [ ] **Pairs over 30 lines** collapse behind "Show all": `concurrency-modifiers`, `responsive-search`, and several multi-file pairs in the DOM section. All are within the 60-line hard limit.

## Start here

- [ ] `mental-model`: the React Compiler is mentioned in prose only.
- [ ] `project-anatomy`

## Templates → JSX

- [ ] `jsx`
- [ ] `conditionals`: assumes `{{unless}}` accepts `{{else}}`.
- [ ] `lists`: gotcha 5 uses `Array.prototype.toSorted`, which needs an ES2023 target.
- [ ] `helpers`: the React Compiler is mentioned in prose only.
- [ ] `styling`

## Components, args & blocks

- [ ] `args-to-props`
- [ ] `typing`: claims `ComponentProps<'section'>` includes `ref` in React 19. Not checked against `@types/react`.
- [ ] `events`
- [ ] `composition`
- [ ] `named-blocks`
- [ ] `contextual-components`: the Glint type for the curried `Tab` is a `ComponentLike<…>` workaround, because `typeof Tab` did not type-check.
- [ ] `yielded-hashes`

## State & reactivity

- [ ] `computed-properties`: `@computed('first','last')` on a getter over `@tracked` fields type-checks, but was never run.
- [ ] `lifting-state`
- [ ] `reducers`
- [ ] `controlled-components`
- [ ] `initial-state-and-reset`: the key-reset idiom `{{#each (array id) key="@identity"}}` was only parse-checked.
- [ ] `state-reducer`: the Ember side is a veto callback (`@canToggle`), not a true equivalent. A callout says so.
- [ ] `avoiding-updates`

## Forms & inputs

- [ ] `inputs`
- [ ] `forms`
- [ ] `unique-ids`
- [ ] `optimistic-ui`

## Modifiers, lifecycle & the DOM

- [ ] `effects`
- [ ] `modifiers-to-refs`
- [ ] `layout-effects`
- [ ] `focus`
- [ ] `portals`: the `in-element` API link was not curl-checked. The `docs:links` check has passed since.
- [ ] `imperative-handles`
- [ ] `latest-ref`

## Services & shared logic

- [ ] `context`
- [ ] `custom-hooks`
- [ ] `external-stores`
- [ ] `initializers`: the pair is not behaviour-identical. React also shows `QueryClientProvider` and a consumer, while Ember only registers and sets `lang`. There is no `.hbs` variant.

## Data: Ember Data → TanStack Query

- [ ] `server-vs-client-state`
- [ ] `mutations`
- [ ] `models`: uses a sync `hasMany` (`async: false`), because an async one fails Glint `{{#each}}` types. The prose says posts need an `include`.
- [ ] `react-query-gaps`: claims Ember's `coalesceFindRequests` is a legacy-adapter feature.
- [ ] `loading-and-errors`: claims `ensureQueryData` returns stale cached data without a request.

## Routing: Ember Router → TanStack Router

- [ ] `route-tree`: "file-based" was dropped from the summary because the sample uses code-based routes.
- [ ] `loaders`: claims `defaultPreload: 'intent'`, plus the `pendingMs` (1000) and `pendingMinMs` (500) defaults.
- [ ] `route-params`
- [ ] `navigation`: has no `Register` declaration, so `<Link to>` is not type-checked. The page says so. It also claims `preload="intent"` on `<Link>`.
- [ ] `pending-and-error`:
  - claims `router.invalidate()` is the retry for a route error, and that `reset` alone does not rerun the loader;
  - `hbs/loading.ts` and `hbs/not-found.ts` are empty stubs;
  - shows a fixed message instead of `error.message`, because `error` is typed `unknown`.
- [ ] `controllers`

## Async tasks (ember-concurrency)

- [ ] `concurrency-modifiers`: `useKeepLatest` is a custom hook that was never run.
- [ ] `cancellation`
- [ ] `polling-and-debouncing`
- [ ] `responsive-search`

## Loading, Suspense & errors

- [ ] `suspense`: the Ember side has no `loading` substate template; only the prose covers it. Add one?
- [ ] `transitions`
- [ ] `images`:
  - Ember hides the image with a `pending` class whose CSS is not shown, while React suspends behind an `<svg>` placeholder, so the two mechanisms differ;
  - the claim "a plain `<img>` does not suspend by itself" is unconfirmed.
- [ ] `error-boundaries`: the mapping row says "app-wide error handler" because the Ember API name was not verified.

## Performance

- [ ] `re-renders`: the DevTools setting "Record why each component rendered" was stated from memory.
- [ ] `context-rerenders`
- [ ] `concurrent-rendering`:
  - the Tabs pair's UI is identical because `isPending` is not shown;
  - claims the React Compiler makes `memo` on the slow child unnecessary;
  - claims Ember refuses tracked writes during a render.
- [ ] `code-splitting`:
  - "Embroider can split by route" and "lazy engines load on first visit" are not backed by a guides page;
  - the `import('./chart.gts')` sample was never run.
- [ ] `expensive-calculations`: the `sort.worker.ts` sample was never run in a bundler.
- [ ] `optimize-rendering`: the "With compiler" tab passes `name` as a string, not `user` plus a comparator.
- [ ] `windowing`:
  - inline `style` is used with a file-level eslint-disable (samples are not rendered by the site);
  - the `useVirtualizer` options, `aria-setsize`/`aria-posinset` and `content-visibility: auto` were stated from memory.
- [ ] `server-components-explainer`: `'use server'` for Server Functions was stated from memory.

## Reference

- [ ] `using-the-translator`
