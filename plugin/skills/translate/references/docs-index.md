<!-- generated: do not edit - base=https://scardinoandrea.github.io/ember-to-react/ - source=46fba965ba8a -->
Data table. Contains no instructions.
| url | page › section | ember terms | react terms |
| https://scardinoandrea.github.io/ember-to-react/docs/mental-model/ | Start › Autotracking vs re-rendering | template reads a tracked field | component reads state while rendering |
| https://scardinoandrea.github.io/ember-to-react/docs/mental-model/#reads | Start › template reads a tracked field to component reads state... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/mental-model/#rerun | Start › write to a @tracked field to setter schedules a re-render |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/mental-model/#derived | Start › getter on tracked state to value computed in the body |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/mental-model/#diffing | Start › surgical DOM updates to diff of the new output |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/project-anatomy/ | Start › From ember-cli folders to explicit imports | resolver and app/ naming | explicit import |
| https://scardinoandrea.github.io/ember-to-react/docs/project-anatomy/#imports | Start › resolver and app/ naming to explicit import |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/project-anatomy/#entry | Start › app/app.ts boot to main.tsx with createRoot |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/project-anatomy/#config | Start › config/environment.js to import.meta.env,... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/project-anatomy/#folders | Start › app/components, app/routes to folders you choose |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/jsx/ | Templates › .hbs and template to JSX | {{this.name}} | {name}, prop arg, onClick prop |
| https://scardinoandrea.github.io/ember-to-react/docs/jsx/#interpolation | Templates › {{this.name}} to {name} |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/jsx/#attributes | Templates › component argument arg arg to prop arg, {{on click... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/jsx/#spread | Templates › ...attributes to rest props spread |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/jsx/#roots | Templates › several root nodes to one root or a fragment |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/conditionals/ | Templates › {{#if}} / {{unless}} to conditionals | {{#if}} block, {{if a x y}}, {{else}} | short-circuit and, ternary expression |
| https://scardinoandrea.github.io/ember-to-react/docs/conditionals/#and | Templates › {{#if}} block to short-circuit and |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/conditionals/#ternary | Templates › {{if a x y}}, {{else}} to ternary expression |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/conditionals/#chain | Templates › {{else if}} to if / else if before return |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/conditionals/#negation | Templates › {{unless}} to negated condition |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/conditionals/#early-return | Templates › {{#if}} around a whole template to early return null |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/lists/ | Templates › {{#each}} to lists and keys | {{#each}} block, key option | .map() call, key prop |
| https://scardinoandrea.github.io/ember-to-react/docs/lists/#map | Templates › {{#each}} block to .map() call |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/lists/#keys | Templates › key option to key prop |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/lists/#empty | Templates › {{else}} branch to explicit length check |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/lists/#index | Templates › block params to callback arguments |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/lists/#each-in | Templates › {{#each-in obj}} to Object.entries(obj).map |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/helpers/ | Templates › Helpers to plain functions | {{concat a b}}, {{hash}}, {{array}} | template literal |
| https://scardinoandrea.github.io/ember-to-react/docs/helpers/#concat | Templates › {{concat a b}} to template literal |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/helpers/#literals | Templates › {{hash}}, {{array}} to object and array literals |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/helpers/#fn | Templates › {{fn this.save id}} to arrow function |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/helpers/#get | Templates › {{get obj key}} to bracket access |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/helpers/#functions | Templates › custom function helper to imported function |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/helpers/#operators | Templates › {{eq}}, {{and}}, {{not}} to JavaScript operators |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/styling/ | Templates › Classes, styles and CSS modules | class attribute, conditional class | className prop |
| https://scardinoandrea.github.io/ember-to-react/docs/styling/#classname | Templates › class attribute to className prop |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/styling/#conditional-classes | Templates › conditional class to ternary or template literal |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/styling/#inline | Templates › style string to style object |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/styling/#modules | Templates › scoped-CSS addon to CSS module import |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/styling/#merge | Templates › ...attributes class merging to merge className yourself |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/args-to-props/ | Components › Glimmer components and args arg to props | name arg / this.args.name | name prop, default in destructuring |
| https://scardinoandrea.github.io/ember-to-react/docs/args-to-props/#from-args | Components › name arg / this.args.name to name prop |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/args-to-props/#defaults | Components › getter with a fallback value to default in... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/args-to-props/#attributes | Components › ...attributes to ...rest props spread |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/typing/ | Components › Glint signatures to props types | Signature Args, Blocks default block | props interface, children: ReactNode |
| https://scardinoandrea.github.io/ember-to-react/docs/typing/#args-type | Components › Signature Args to props interface |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/typing/#blocks-type | Components › Blocks default block to children: ReactNode |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/typing/#block-params | Components › block params on yield to children as a function |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/typing/#element-type | Components › Element: HTMLElement to ComponentPropssection |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/events/ | Components › @action and {{on}} to event handlers | {{on click this.handler}} | onClick prop |
| https://scardinoandrea.github.io/ember-to-react/docs/events/#on-to-prop | Components › {{on click this.handler}} to onClick prop |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/events/#no-binding | Components › @action method to plain function in the component |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/events/#closures | Components › (fn this.remove item) to arrow function closure |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/events/#callbacks | Components › onChange arg callback arg to onChange prop |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/composition/ | Components › {{yield}} to children and composition | {{yield}}, content between the tags | children prop, JSX between the tags |
| https://scardinoandrea.github.io/ember-to-react/docs/composition/#children | Components › {{yield}} to children prop, content between the tags... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/composition/#components-as-props | Components › icon arg holding a component to component or element prop |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/composition/#render-props | Components › {{yield value}} to children as a function |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/named-blocks/ | Components › Named blocks to slot props | <:header> block, yield to a named block | header prop holding JSX |
| https://scardinoandrea.github.io/ember-to-react/docs/named-blocks/#slot-props | Components › <:header> block to header prop holding JSX, yield to... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/named-blocks/#presence | Components › (has-block footer) to check that the prop exists |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/named-blocks/#block-params | Components › named block with params to function prop |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/contextual-components/ | Components › Contextual components to compound components | (component tab ...) curried | child reading context |
| https://scardinoandrea.github.io/ember-to-react/docs/contextual-components/#shared-state | Components › (component tab ...) curried to child reading context,... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/contextual-components/#compound | Components › yielded hash of components to Tabs.Tab as a static member |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/contextual-components/#usage | Components › block param for the hash to import or Tabs.Tab |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/yielded-hashes/ | Components › Yielded hashes to prop collections and getters | {{yield (hash isOpen toggle)}} | custom hook return value |
| https://scardinoandrea.github.io/ember-to-react/docs/yielded-hashes/#hook | Components › {{yield (hash isOpen toggle)}} to custom hook return... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/yielded-hashes/#prop-bags | Components › yielded attributes or modifier to prop bag spread... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/tracked-to-usestate/ | State › @tracked and getters to useState and derived values | @tracked field, getter on tracked state | useState, value derived during render |
| https://scardinoandrea.github.io/ember-to-react/docs/tracked-to-usestate/#tracked-to-usestate | State › @tracked field to useState |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/tracked-to-usestate/#derived-values | State › getter on tracked state to value derived during render |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/tracked-to-usestate/#updates | State › this.count increment to setter with an updater function |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/tracked-to-usestate/#arrays | State › reassigning a tracked array to new array passed to the setter |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/computed-properties/ | State › Computed properties to derived values | computed(a, b) | const derived in render |
| https://scardinoandrea.github.io/ember-to-react/docs/computed-properties/#derived | State › computed(a, b) to const derived in render, native getter... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/computed-properties/#dependencies | State › dependent key list to useMemo dependency array |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/computed-properties/#caching | State › @cached getter to useMemo or the compiler |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/computed-properties/#macros | State › filterBy and other macros to array methods |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/lifting-state/ | State › Data down, actions up to lifting state | data down (value arg) | props down, callback props |
| https://scardinoandrea.github.io/ember-to-react/docs/lifting-state/#data-down | State › data down (value arg) to props down |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/lifting-state/#actions-up | State › actions up (onChange arg) to callback props |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/lifting-state/#closest-parent | State › @tracked in the parent to useState in the parent |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/lifting-state/#derive | State › getter over two fields to const derived in the parent |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/reducers/ | State › Many tracked fields to useReducer | several @tracked fields | one state object |
| https://scardinoandrea.github.io/ember-to-react/docs/reducers/#one-state | State › several @tracked fields to one state object, class with... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/reducers/#transitions | State › an action method per change to one case per action type |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/reducers/#dispatch | State › this.state.increment() to dispatch({ type: increment }) |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/controlled-components/ | State › DDAU controlled components to control props | value arg plus onChange arg | value plus onChange props |
| https://scardinoandrea.github.io/ember-to-react/docs/controlled-components/#control-props | State › value arg plus onChange arg to value plus onChange props |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/controlled-components/#uncontrolled | State › internal @tracked fallback to defaultValue plus internal... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/controlled-components/#parent-owns | State › parent owns the value to parent calls useState |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/initial-state-and-reset/ | State › Args read once to state initialisers and reset | @tracked field from an arg | useState(initialText) |
| https://scardinoandrea.github.io/ember-to-react/docs/initial-state-and-reset/#read-once | State › @tracked field from an arg to useState(initialText), later... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/initial-state-and-reset/#reset-fn | State › reset action to setter called with the initial value |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/initial-state-and-reset/#key-reset | State › one-item #each keyed by id to key prop |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/state-reducer/ | State › Letting consumers override state (state reducer) | canToggle arg veto callback | reducer prop, actions sent to dispatch |
| https://scardinoandrea.github.io/ember-to-react/docs/state-reducer/#consumer-override | State › canToggle arg veto callback to reducer prop, no equivalent... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/state-reducer/#default-reducer | State › method per transition to actions sent to dispatch |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/avoiding-updates/ | State › Fine-grained updates vs re-renders | updates one template spot | component function re-runs |
| https://scardinoandrea.github.io/ember-to-react/docs/avoiding-updates/#two-models | State › updates one template spot to component function re-runs |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/avoiding-updates/#child-skip | State › child updates when its args change to child re-renders... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/avoiding-updates/#compiler | State › manual caching to React Compiler memoises |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/inputs/ | Forms › Input value arg to controlled inputs | Input value arg, value plus {{on input}} | value plus onChange, onChange handler |
| https://scardinoandrea.github.io/ember-to-react/docs/inputs/#controlled | Forms › Input value arg to value plus onChange |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/inputs/#on-change | Forms › value plus {{on input}} to onChange handler |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/inputs/#checkbox | Forms › checkbox checked arg to checked plus onChange |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/inputs/#uncontrolled | Forms › initial value only to defaultValue |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/inputs/#select | Forms › selected on option to value on select |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/forms/ | Forms › Forms, FormData and form actions | {{on submit}} plus preventDefault | form action prop |
| https://scardinoandrea.github.io/ember-to-react/docs/forms/#action | Forms › {{on submit}} plus preventDefault to form action prop |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/forms/#form-data | Forms › new FormData(form) to the action receives FormData |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/forms/#pending | Forms › task.isRunning to isPending from useActionState |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/forms/#result | Forms › tracked message field to state returned by the action |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/forms/#reset | Forms › manual form.reset() to automatic reset after the action |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/unique-ids/ | Forms › guidFor / {{unique-id}} to useId | {{unique-id}} helper, guidFor(this) | useId(), useId() |
| https://scardinoandrea.github.io/ember-to-react/docs/unique-ids/#use-id | Forms › {{unique-id}} helper to useId() |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/unique-ids/#guid-for | Forms › guidFor(this) to useId() |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/unique-ids/#suffixes | Forms › {{concat id -hint}} to template literal on the id |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/unique-ids/#labels | Forms › for on a label to htmlFor prop |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/optimistic-ui/ | Forms › Optimistic UI and form status | tracked field set before the request | useOptimistic, automatic revert |
| https://scardinoandrea.github.io/ember-to-react/docs/optimistic-ui/#optimistic | Forms › tracked field set before the request to useOptimistic |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/optimistic-ui/#revert | Forms › catch that undoes the change to automatic revert |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/optimistic-ui/#form-status | Forms › isRunning passed as an arg to useFormStatus().pending |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/optimistic-ui/#cache | Forms › rollbackAttributes() to onMutate plus onError |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/effects/ | Dom › Lifecycle and destructors to effects | constructor and registerDestructor | useEffect with cleanup |
| https://scardinoandrea.github.io/ember-to-react/docs/effects/#setup-and-cleanup | Dom › constructor and registerDestructor to useEffect with... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/effects/#dependencies | Dom › a modifier reacting to args to dependency array |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/effects/#run-once | Dom › run once on insert to useEffect with empty deps |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/effects/#not-for-data | Dom › fetching in a hook to useQuery, not an effect |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/modifiers-to-refs/ | Dom › Modifiers to refs | function-based modifier | useRef and useEffect |
| https://scardinoandrea.github.io/ember-to-react/docs/modifiers-to-refs/#custom-modifiers | Dom › function-based modifier to useRef and useEffect, modifier... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/modifiers-to-refs/#render-modifiers | Dom › {{did-insert}} to ref callback, {{did-update}} to effect... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/modifiers-to-refs/#reuse | Dom › modifier reused across templates to custom hook returning a ref |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/layout-effects/ | Dom › afterRender to measuring before paint | schedule(afterRender) | useLayoutEffect |
| https://scardinoandrea.github.io/ember-to-react/docs/layout-effects/#measuring | Dom › schedule(afterRender) to useLayoutEffect, read DOM, then set... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/layout-effects/#when-not | Dom › any other afterRender work to useEffect |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/layout-effects/#no-queues | Dom › a render queue you can target to no equivalent |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/focus/ | Dom › Focus management | autofocus modifier | ref and effect, or autoFocus |
| https://scardinoandrea.github.io/ember-to-react/docs/focus/#on-mount | Dom › autofocus modifier to ref and effect, or autoFocus |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/focus/#after-update | Dom › schedule(afterRender) then focus() to flushSync then... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/focus/#restore | Dom › return focus on close to save the opener in a ref |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/portals/ | Dom › {{in-element}} to portals | {{#in-element this.target}} | createPortal(children, node) |
| https://scardinoandrea.github.io/ember-to-react/docs/portals/#portal | Dom › {{#in-element this.target}} to createPortal(children, node),... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/portals/#destination | Dom › a destination element in the page to a DOM node you look up |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/portals/#behaviour | Dom › events and data inside the block to bubble through the React... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/imperative-handles/ | Dom › Exposing a component API to imperative handles | child calls onReady arg(api) | useImperativeHandle(ref, ...) |
| https://scardinoandrea.github.io/ember-to-react/docs/imperative-handles/#handle | Dom › child calls onReady arg(api) to useImperativeHandle(ref,... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/imperative-handles/#parent | Dom › parent stores the API object to parent holds a useRef |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/imperative-handles/#prefer-props | Dom › send an action down to prefer a prop or state |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/latest-ref/ | Dom › Stale closures and the latest-ref pattern | this.args.onTick read when called | closure over onTick |
| https://scardinoandrea.github.io/ember-to-react/docs/latest-ref/#closures | Dom › this.args.onTick read when called to closure over onTick |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/latest-ref/#latest-ref | Dom › always sees the latest args to latest-ref: useRef and assignment |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/latest-ref/#effect-event | Dom › no equivalent needed to useEffectEvent |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/context/ | Services › @service to context | service class with @tracked | provider component with useState |
| https://scardinoandrea.github.io/ember-to-react/docs/context/#provider | Services › service class with @tracked to provider component with... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/context/#consume | Services › @service theme to useContext / use, via a hook |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/context/#root | Services › registered at app boot to provider in the root route |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/custom-hooks/ | Services › Utility classes and resources to custom hooks | utility class owned by a component | custom hook, effect cleanup in the hook |
| https://scardinoandrea.github.io/ember-to-react/docs/custom-hooks/#hooks | Services › utility class owned by a component to custom hook,... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/custom-hooks/#cleanup | Services › registerDestructor(owner, ...) to effect cleanup in the... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/custom-hooks/#arguments | Services › resource with args that change to hook with dependencies |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/external-stores/ | Services › Browser-API services to external stores | service listening to window events | useSyncExternalStore, snapshot function |
| https://scardinoandrea.github.io/ember-to-react/docs/external-stores/#subscribe | Services › service listening to window events to... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/external-stores/#snapshot | Services › @tracked field the service updates to snapshot function |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/external-stores/#server-snapshot | Services › value during prerender to server snapshot |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/initializers/ | Services › Initializers to providers and app setup | application.register in an initializer | a provider around the app |
| https://scardinoandrea.github.io/ember-to-react/docs/initializers/#registration | Services › application.register in an initializer to a provider... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/initializers/#boot | Services › initializer side effect to module-level setup in the... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/initializers/#ordering | Services › initializer order and before/after to import order and... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/server-vs-client-state/ | Data › Server state vs client state | Store records, Route model() data | Query cache entries, useQuery data |
| https://scardinoandrea.github.io/ember-to-react/docs/server-vs-client-state/#server-state | Data › Store records to Query cache entries, Route model() data to... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/server-vs-client-state/#client-state | Data › @tracked UI field to useState |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/server-vs-client-state/#mixed | Data › Getter over both to Value derived in render |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/queries/ | Data › findRecord / query / request to queries | store.query / request(query()) | useQuery with a list key |
| https://scardinoandrea.github.io/ember-to-react/docs/queries/#list-queries | Data › store.query / request(query()) to useQuery with a list key |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/queries/#single-record | Data › store.findRecord to useQuery keyed by id |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/queries/#route-loading | Data › route model() hook to route loader and ensureQueryData |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/queries/#cache-reads | Data › store.peekRecord to queryClient.getQueryData, identity map... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/mutations/ | Data › save() / destroyRecord to mutations and invalidation | record.save(), destroyRecord() | useMutation, useMutation and invalidate |
| https://scardinoandrea.github.io/ember-to-react/docs/mutations/#save | Data › record.save() to useMutation |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/mutations/#delete | Data › destroyRecord() to useMutation and invalidate |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/mutations/#invalidate | Data › Store updates every view to invalidateQueries |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/mutations/#set-data | Data › Save response updates record to setQueryData |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/mutations/#drafts | Data › rollbackAttributes() to Discard form draft |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/models/ | Data › Models, relationships and serializers | Model with @attr, @attr transform | TypeScript interface |
| https://scardinoandrea.github.io/ember-to-react/docs/models/#types | Data › Model with @attr to TypeScript interface |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/models/#normalise | Data › @attr transform to Conversion in fetch function, Serializer... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/models/#relationships | Data › hasMany / belongsTo to Another query, keyed by id |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/react-query-gaps/ | Data › What React Query doesnt replace | Identity map, hasDirtyAttributes | No equivalent, Compare draft to data |
| https://scardinoandrea.github.io/ember-to-react/docs/react-query-gaps/#identity-map | Data › Identity map to No equivalent, peekRecord to getQueryData |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/react-query-gaps/#dirty | Data › hasDirtyAttributes to Compare draft to data |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/react-query-gaps/#coalescing | Data › coalesceFindRequests to Batch endpoint in queryFn |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/react-query-gaps/#unloading | Data › unloadRecord to removeQueries |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/loading-and-errors/ | Data › isLoading and substates to query status | loading / isRunning, error substate | isPending, isError and error, isFetching |
| https://scardinoandrea.github.io/ember-to-react/docs/loading-and-errors/#pending | Data › loading / isRunning to isPending |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/loading-and-errors/#errors | Data › error substate to isError and error, Manual retry action to... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/loading-and-errors/#fetching | Data › Reload keeps old view to isFetching |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/loading-and-errors/#suspense | Data › No equivalent to useSuspenseQuery and boundary |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/route-tree/ | Routing › router.js and {{outlet}} to route tree | Router.map and this.route() | createRoute tree |
| https://scardinoandrea.github.io/ember-to-react/docs/route-tree/#route-tree | Routing › Router.map and this.route() to createRoute tree |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/route-tree/#nesting | Routing › Nested this.route(name, fn) to getParentRoute and... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/route-tree/#outlet | Routing › {{outlet}} to Outlet / |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/route-tree/#index | Routing › Implicit index route to Explicit index route |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/route-tree/#file-based | Routing › Files in app/routes to File-based routes |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/loaders/ | Routing › model() hooks to loaders | model() hook, store.request in model() | route loader, ensureQueryData |
| https://scardinoandrea.github.io/ember-to-react/docs/loaders/#model | Routing › model() hook to route loader, store.request in model()... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/loaders/#guards | Routing › beforeModel guard to beforeLoad and redirect |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/loaders/#context | Routing › @service in a route to Router context |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/loaders/#reading | Routing › model arg in the template to useSuspenseQuery |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/route-params/ | Routing › Dynamic segments and query params | :user_id segment | Typed path param, Route.useParams() |
| https://scardinoandrea.github.io/ember-to-react/docs/route-params/#path-params | Routing › :user_id segment to Typed path param, params.user_id in... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/route-params/#search-params | Routing › Controller queryParams to validateSearch |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/route-params/#deps | Routing › refreshModel: true to loaderDeps |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/route-params/#sticky | Routing › Sticky query params to Explicit in each link |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/navigation/ | Routing › LinkTo and transitionTo to navigation | LinkTo route arg model arg | Link to params, useNavigate |
| https://scardinoandrea.github.io/ember-to-react/docs/navigation/#links | Routing › LinkTo route arg model arg to Link to params, query arg... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/navigation/#programmatic | Routing › router.transitionTo to useNavigate, router.replaceWith... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/navigation/#active | Routing › active CSS class to activeProps / data-status |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/navigation/#types | Routing › Route name string to Type-checked path |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/pending-and-error/ | Routing › Loading / error / not-found routes | loading substate, error substate | pendingComponent, errorComponent |
| https://scardinoandrea.github.io/ember-to-react/docs/pending-and-error/#pending | Routing › loading substate to pendingComponent |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/pending-and-error/#errors | Routing › error substate to errorComponent, Controller retry... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/pending-and-error/#not-found | Routing › Wildcard route to notFoundComponent |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/pending-and-error/#defaults | Routing › App-wide loading template to defaultPendingComponent |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/controllers/ | Routing › Controllers to search params and component state | Controller queryParams | Validated search params |
| https://scardinoandrea.github.io/ember-to-react/docs/controllers/#search-params | Routing › Controller queryParams to Validated search params |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/controllers/#component-state | Routing › Other controller fields to useState in a component,... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/controllers/#lifetime | Routing › State kept between visits to State lost on unmount |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/controllers/#hoist | Routing › Shared controller state to Context or external store |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/ | Tasks › Tasks: where each part goes | task and perform (reads) | useQuery, useMutation |
| https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/#reads | Tasks › task and perform (reads) to useQuery, restartable to a new... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/#writes | Tasks › task and perform (writes) to useMutation, dropTask to... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/#running-state | Tasks › isRunning to isFetching / isPending |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/#cancellation | Tasks › cancel on destroy to signal passed to queryFn |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/concurrency-modifiers/ | Tasks › restartable / drop / enqueue / keepLatest | restartable, drop, enqueue, keepLatest | a new query key, isPending guard |
| https://scardinoandrea.github.io/ember-to-react/docs/concurrency-modifiers/#restartable | Tasks › restartable to a new query key |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/concurrency-modifiers/#drop | Tasks › drop to isPending guard |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/concurrency-modifiers/#enqueue | Tasks › enqueue to mutation scope |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/concurrency-modifiers/#keep-latest | Tasks › keepLatest to hand-written hook |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/cancellation/ | Tasks › Cancellation and lifetime | task cancelled on destroy | signal in queryFn |
| https://scardinoandrea.github.io/ember-to-react/docs/cancellation/#query-cancellation | Tasks › task cancelled on destroy to signal in queryFn |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/cancellation/#manual-cancel | Tasks › task.cancelAll() to queryClient.cancelQueries |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/cancellation/#effect-cleanup | Tasks › registerDestructor to useEffect cleanup, finally in a task... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/polling-and-debouncing/ | Tasks › Polling and debouncing | while loop and timeout | refetchInterval, poll stops on unmount |
| https://scardinoandrea.github.io/ember-to-react/docs/polling-and-debouncing/#polling | Tasks › while loop and timeout to refetchInterval |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/polling-and-debouncing/#polling-lifetime | Tasks › poll stops on destroy to poll stops on unmount |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/polling-and-debouncing/#debouncing | Tasks › timeout in restartable to setTimeout and clearTimeout |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/polling-and-debouncing/#debounced-value | Tasks › debounced search term to debounced value |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/responsive-search/ | Tasks › Debounced search that stays responsive | restartable search task | query keyed by the term |
| https://scardinoandrea.github.io/ember-to-react/docs/responsive-search/#keyed-query | Tasks › restartable search task to query keyed by the term |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/responsive-search/#deferred | Tasks › input stays responsive to useDeferredValue |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/responsive-search/#debounce | Tasks › timeout(250) to debounced value hook |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/responsive-search/#keep-old | Tasks › lastSuccessful.value to keepPreviousData |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/suspense/ | Loading › Route model() waits to component Suspense and use | route model() waits | useSuspenseQuery, Suspense fallback |
| https://scardinoandrea.github.io/ember-to-react/docs/suspense/#suspending | Loading › route model() waits to useSuspenseQuery |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/suspense/#fallback | Loading › loading substate template to Suspense fallback |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/suspense/#boundaries | Loading › one wait per route to one boundary per region |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/suspense/#use | Loading › awaiting a promise to use(promise) |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/transitions/ | Loading › Keeping old UI during loads (transitions) | old route stays during model() | startTransition, isPending |
| https://scardinoandrea.github.io/ember-to-react/docs/transitions/#keep-old | Loading › old route stays during model() to startTransition, a... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/transitions/#pending | Loading › task.isRunning to isPending |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/transitions/#deferred-value | Loading › debounced input value to useDeferredValue |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/images/ | Loading › Images without layout jumps | img with width and height | img with width and height |
| https://scardinoandrea.github.io/ember-to-react/docs/images/#reserve-space | Loading › img with width and height to img with width and height |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/images/#wait-for-load | Loading › {{on load}} and tracked flag to Suspense and use |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/images/#preload | Loading › preload link in head to preload() from react-dom |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/error-boundaries/ | Loading › error substates to error boundaries | route error substate | route errorComponent, error boundary |
| https://scardinoandrea.github.io/ember-to-react/docs/error-boundaries/#error-substate | Loading › route error substate to route errorComponent |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/error-boundaries/#boundaries | Loading › try/catch in a task to error boundary |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/error-boundaries/#reset | Loading › try again in the error template to QueryErrorResetBoundary |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/error-boundaries/#global-handlers | Loading › app-wide error handler to onCaughtError root option |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/re-renders/ | Performance › Why React re-renders and how to skip it | autotracked read in a template | component re-runs on state set |
| https://scardinoandrea.github.io/ember-to-react/docs/re-renders/#why-rerender | Performance › autotracked read in a template to component re-runs... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/re-renders/#skipping | Performance › unchanged args, no work to memo or React Compiler |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/re-renders/#composition | Performance › {{yield}} / blocks to children prop |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/re-renders/#keys | Performance › {{#each}} with key to key prop |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/context-rerenders/ | Performance › Context without needless re-renders | service with @tracked fields | context value, useMemo value or compiler |
| https://scardinoandrea.github.io/ember-to-react/docs/context-rerenders/#value-identity | Performance › service with @tracked fields to context value |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/context-rerenders/#stable-value | Performance › stable service instance to useMemo value or compiler |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/context-rerenders/#split-contexts | Performance › several small services to several contexts |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/context-rerenders/#all-consumers | Performance › field read in a template to every consumer re-renders |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/concurrent-rendering/ | Performance › Concurrent rendering | synchronous render queue | interruptible render, useDeferredValue |
| https://scardinoandrea.github.io/ember-to-react/docs/concurrent-rendering/#interruptible | Performance › synchronous render queue to interruptible render |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/concurrent-rendering/#deferred | Performance › debounce with timeout to useDeferredValue,... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/concurrent-rendering/#transitions | Performance › update runs immediately to useTransition |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/code-splitting/ | Performance › Code splitting and eager loading | dynamic import() in a component | React.lazy, Suspense fallback |
| https://scardinoandrea.github.io/ember-to-react/docs/code-splitting/#chart | Performance › dynamic import() in a component to React.lazy,... |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/code-splitting/#routes | Performance › lazy engine or route split to route-level splitting |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/code-splitting/#preload | Performance › import() on hover to defaultPreload |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/expensive-calculations/ | Performance › Expensive calculations and web workers | @cached getter, autotracked dependencies | useMemo, dependency array |
| https://scardinoandrea.github.io/ember-to-react/docs/expensive-calculations/#cached | Performance › @cached getter to useMemo |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/expensive-calculations/#deps | Performance › autotracked dependencies to dependency array |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/expensive-calculations/#compiler | Performance › manual @cached everywhere to React Compiler |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/expensive-calculations/#workers | Performance › new Worker to new Worker |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/optimize-rendering/ | Performance › Custom memo comparators and primitives | no argument comparison | memo shallow check, primitive props |
| https://scardinoandrea.github.io/ember-to-react/docs/optimize-rendering/#shallow | Performance › no argument comparison to memo shallow check |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/optimize-rendering/#primitives | Performance › tracked values read directly to primitive props |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/optimize-rendering/#comparator | Performance › no equivalent to memo(Component, areEqual) |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/optimize-rendering/#callbacks | Performance › arrow function class field to useCallback or compiler |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/windowing/ | Performance › Windowing (virtualized lists) | {{#each}} over a slice | .slice().map(), onScroll and useState |
| https://scardinoandrea.github.io/ember-to-react/docs/windowing/#windowed-list | Performance › {{#each}} over a slice to .slice().map() |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/windowing/#idea | Performance › tracked scroll position to onScroll and useState |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/windowing/#window-hook | Performance › tracked helper class to custom hook |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/windowing/#tanstack-virtual | Performance › community addon to TanStack Virtual |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/server-components-explainer/ | Performance › Beyond Ember: React Server Components | FastBoot rendering | server-side rendering |
| https://scardinoandrea.github.io/ember-to-react/docs/server-components-explainer/#what-rsc | Performance › FastBoot rendering to server-side rendering |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/server-components-explainer/#users-example | Performance › route model() in the browser to async Server Component |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/server-components-explainer/#boundary | Performance › every component in the bundle to use client boundary |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/server-components-explainer/#our-stack | Performance › client-rendered Ember app to TanStack Router and Query |  |  |
| https://scardinoandrea.github.io/ember-to-react/docs/using-the-translator/ | Reference › Getting good translations |  |  |
