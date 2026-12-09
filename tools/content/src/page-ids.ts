// The 67 v1 page-ids (design §1.3 + product.md IA delta 2026-12-08, positions per Andrea 2026-12-09).
// content/nav.yaml must list exactly these, each once. Changing this list is an IA change.
export const PAGE_IDS = [
  // start
  'mental-model',
  'project-anatomy',
  'using-the-translator',
  // templates
  'jsx',
  'conditionals',
  'lists',
  'helpers',
  'styling',
  // components
  'args-to-props',
  'typing',
  'events',
  'composition',
  'named-blocks',
  'contextual-components',
  'yielded-hashes',
  // state
  'tracked-to-usestate',
  'computed-properties',
  'lifting-state',
  'reducers',
  'controlled-components',
  'initial-state-and-reset',
  'state-reducer',
  'avoiding-updates',
  // forms
  'inputs',
  'forms',
  'unique-ids',
  'optimistic-ui',
  // dom
  'effects',
  'modifiers-to-refs',
  'layout-effects',
  'focus',
  'portals',
  'imperative-handles',
  'latest-ref',
  // services
  'context',
  'custom-hooks',
  'external-stores',
  'initializers',
  // data
  'server-vs-client-state',
  'queries',
  'mutations',
  'models',
  'react-query-gaps',
  'loading-and-errors',
  // routing
  'route-tree',
  'loaders',
  'route-params',
  'navigation',
  'pending-and-error',
  'controllers',
  // tasks
  'tasks-overview',
  'concurrency-modifiers',
  'cancellation',
  'polling-and-debouncing',
  'responsive-search',
  // loading
  'suspense',
  'transitions',
  'images',
  'error-boundaries',
  // performance
  're-renders',
  'context-rerenders',
  'concurrent-rendering',
  'code-splitting',
  'expensive-calculations',
  'optimize-rendering',
  'windowing',
  'server-components-explainer',
] as const;

export const EXPECTED_PAGE_COUNT = 67;

/** Plugin version until plugin.json exists (Phase 2). Shown as "pre-release" on the site. */
export const PRE_RELEASE_PLUGIN_VERSION = '0.0.0';
