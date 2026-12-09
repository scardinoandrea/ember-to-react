---
id: yielded-hashes
title: 'Yielded hashes → prop collections & getters'
summary: 'Yielded action and attribute hashes become prop bags returned from a custom hook.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: '`{{yield (hash isOpen toggle)}}`',
      react: 'custom hook return value',
      strength: partial,
      anchor: hook,
    }
  - {
      ember: 'block param on `yield`',
      react: 'destructured hook result',
      strength: partial,
      anchor: hook,
    }
  - {
      ember: 'yielded action',
      react: 'function in the returned object',
      strength: direct,
      anchor: hook,
    }
  - {
      ember: 'yielded attributes or modifier',
      react: 'prop bag spread onto an element',
      strength: partial,
      anchor: prop-bags,
    }
keywords:
  ember: [yield, hash, yielded hash, block params, headless component, modifier]
  react: [custom hook, prop getter, prop bag, headless, useDisclosure, render prop]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Block content',
        url: 'https://guides.emberjs.com/v6.12.0/components/block-content/',
      }
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
  react:
    - {
        title: 'React docs: Reusing logic with custom Hooks',
        url: 'https://react.dev/learn/reusing-logic-with-custom-hooks',
      }
    - { title: 'React docs: useState', url: 'https://react.dev/reference/react/useState' }
---

:::no-1to1
Ember components can yield a hash, so a caller reads state and calls actions inside a block without the component rendering any markup. React has no yield. The logic moves into a hook that the caller invokes directly, and the caller writes all the elements. Nothing renders on the caller's behalf. Closest approach: a custom hook that returns the values, the functions and a bag of props to spread onto elements.
:::

## From yielded hash to hook {#hook}

A "headless" Ember component holds behaviour and yields it: `{{yield (hash isOpen=this.isOpen toggle=this.toggle)}}`. The caller destructures it with `as |d|` and builds whatever markup it likes. Disclosures, dropdowns and form-field wrappers are often written this way.

In React the same behaviour is a **custom hook**. `useDisclosure()` keeps the state and returns an object with `isOpen` and `toggle`. The caller component calls the hook, destructures the result, and renders its own elements. The component layer disappears, because the hook already gives you everything the yielded hash did.

The names usually carry over unchanged, which makes ports easy to read. A port is mostly a rename: the block param becomes a destructured result. See [custom hooks](doc:custom-hooks) for the general pattern.

## Prop bags replace yielded attributes {#prop-bags}

Some Ember components also yield attributes or a modifier, so the caller can attach the right `aria-expanded` and click handler to its own button. React has no modifier to yield, but a hook can return a plain object of props. The caller spreads it: `<button {...toggleProps}>`.

This is sometimes called a **prop getter** or prop bag. It keeps the accessibility wiring in one place. Callers cannot forget `aria-expanded`, because they never write it.

## Shape and composition {#shape}

A yielded hash is typed by the component's signature, and callers get exactly the keys it lists. A hook returns whatever you decide, and TypeScript infers the type from the function, so there is no signature to maintain. Return an object when there are more than two values, and a tuple only for a pair, as `useState` does.

Behaviours also combine more easily. In Ember, two headless components mean two nested `{{yield}}` blocks and two block params. In React you call two hooks one after the other in the same function, and both results are in scope with no nesting.

## When to keep a component {#render-props}

A hook cannot render. If the behaviour needs to render markup itself, such as a portal, a wrapper element or a listener on a container, return to a component with a render-prop `children` function. [Composition](doc:composition#render-props) covers it. For pure state and handlers, prefer the hook.

## Code {#code}

### A disclosure {#disclosure}

Ember yields `isOpen` and `toggle`; the React hook returns them, plus a ready-made `toggleProps` bag.

::pair{id=disclosure title="Disclosure behaviour" ember="yielded-hashes/disclosure.gts" ember-hbs="yielded-hashes/hbs/disclosure.hbs+yielded-hashes/hbs/disclosure.ts" react="yielded-hashes/useDisclosure.ts"}

### Using it {#details}

The caller owns the markup on both sides. Ember reads the yielded hash through a block param; React spreads the prop bag.

::pair{id=details title="Show and hide details" ember="yielded-hashes/details.gts" ember-hbs="yielded-hashes/hbs/details.hbs+yielded-hashes/hbs/details.ts" react="yielded-hashes/Details.tsx"}

:::gotchas

1. **Calling the hook inside a callback or a condition** — hooks must run in the same order every render. Call it at the top of the component.
2. **Spreading `{...toggleProps}` and then adding your own `onClick`** — the later prop replaces the earlier one. Merge the handlers, or put your own props first.
3. **Spreading a prop bag onto a component** — it only works if that component forwards the props to an element. Check before you rely on it.
4. **Returning a new object each render** — fine for plain DOM, but it breaks memoised children. React Compiler handles it; otherwise memoise.
5. **Expecting each caller to share one state** — every call to the hook creates its own. Lift the state up, or use context, to share it.
   :::
