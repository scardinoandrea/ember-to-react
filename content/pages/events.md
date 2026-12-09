---
id: events
title: '`@action` and `{{on}}` → event handlers'
summary: '`{{on}}` becomes an event prop, and closures replace `@action` binding.'
kind: concept
match: direct
status: published
mapping:
  - {
      ember: '`{{on "click" this.handler}}`',
      react: '`onClick` prop',
      strength: direct,
      anchor: on-to-prop,
    }
  - {
      ember: '`@action` method',
      react: 'plain function in the component',
      strength: direct,
      anchor: no-binding,
    }
  - {
      ember: '`(fn this.remove item)`',
      react: 'arrow function closure',
      strength: direct,
      anchor: closures,
    }
  - {
      ember: '`@onChange` callback arg',
      react: '`onChange` prop',
      strength: direct,
      anchor: callbacks,
    }
keywords:
  ember: [on, action, fn, modifier, '@action', event listener, callback]
  react: [onClick, onChange, event handler, SyntheticEvent, closure, preventDefault]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
    - {
        title: 'Ember Guides 6.12: Template lifecycle, DOM, and modifiers',
        url: 'https://guides.emberjs.com/v6.12.0/components/template-lifecycle-dom-and-modifiers/',
      }
  react:
    - {
        title: 'React docs: Responding to events',
        url: 'https://react.dev/learn/responding-to-events',
      }
    - {
        title: 'React docs: State as a snapshot',
        url: 'https://react.dev/learn/state-as-a-snapshot',
      }
---

## `{{on}}` becomes a prop {#on-to-prop}

In Ember you attach a listener with the `{{on}}` modifier: `<button {{on "click" this.toggle}}>`. In JSX the listener is a prop on the element: `<button onClick={toggle}>`. The event name is camelCased and prefixed with `on`, so `"input"` becomes `onInput`, `"submit"` becomes `onSubmit`, and so on.

Two things to know. First, `onChange` on a text input fires on every keystroke, like the native `input` event, not like the browser's `change` event. Second, the handler receives a React event object that wraps the browser's. It has the same `preventDefault()`, `stopPropagation()` and `target`, and you type it as `ChangeEvent<HTMLInputElement>` or `MouseEvent<HTMLButtonElement>`.

## No binding step {#no-binding}

An Ember class method that uses `this` needs `@action`, or an arrow function field, to keep the right `this`. A React function component has no `this`. A handler is a function declared inside the component, and it reads state and props through the closure of the current render.

That closure is a snapshot. A handler sees the values from the render that created it, which is why the updater form `setCount((c) => c + 1)` matters. [From `@tracked` to `useState`](doc:tracked-to-usestate) explains it.

## Arguments and callbacks {#closures}

`(fn this.remove item)` pre-fills an argument for the handler. In React you write the closure yourself: `onClick={() => remove(item)}`. There is no helper because an arrow function is the helper.

A callback arg such as `@onChange` is the same idea one level up. The parent passes a function, the child calls it with a value, and in React the prop is named `onChange` by convention. Name the props `onSomething` and the handlers inside `handleSomething`. See [lifting state](doc:lifting-state) for the full pattern.

## Typing events {#typing-events}

With `{{on "input"}}` you receive a plain `Event`, and you cast `event.target` to read `.value`. React types the event by element: `ChangeEvent<HTMLInputElement>` gives you `event.target.value` as a `string` with no cast. Prefer `event.currentTarget` when you need the element the handler is attached to, because `target` can be any child that was clicked. For inline handlers like `onChange={(event) => ...}`, TypeScript infers the type for you, so you rarely write it out.

## Where listeners attach {#delegation}

`{{on}}` adds a listener to the element it sits on. React attaches its listeners once, at the root of the app, and routes events to your handlers. You do not see the difference in daily work, with one exception: events bubble through the React tree, not the DOM tree. A click inside a [portal](doc:portals) reaches the parent component's handler, even though the DOM nodes are far apart.

## Code {#code}

### A button that reports its state {#callbacks}

The component keeps `liked` in its own state and tells the parent through an optional `onChange` callback.

::pair{id=like-button title="Like button" ember="events/like-button.gts" ember-hbs="events/hbs/like-button.hbs+events/hbs/like-button.ts" react="events/LikeButton.tsx"}

### Passing an argument to a handler {#remove-item}

Each row's button removes its own item. Ember pre-fills the argument with `fn`; React uses a closure.

::pair{id=item-list title="Removing list items" ember="events/item-list.gts" ember-hbs="events/hbs/item-list.hbs+events/hbs/item-list.ts" react="events/ItemList.tsx"}

The closure is created again on every render. That costs almost nothing, and it only matters if you pass the handler to a memoised child. See [optimizing renders](doc:optimize-rendering) before reaching for `useCallback`; with React Compiler you usually need neither.

:::gotchas

1. **Writing `onClick={remove(item)}`** — the call runs during render, not on click, and often loops. Pass a function: `onClick={() => remove(item)}`.
2. **Expecting `onChange` to wait for blur** — it fires on every keystroke. Use `onBlur` if you want the commit-on-leave behaviour.
3. **Using `{{on}}` options like `once` or `passive`** — JSX props have none. Attach the listener yourself in an effect or ref callback.
4. **Calling `setState` and reading the value on the next line** — the variable is still the old snapshot. Use the new value directly, as `LikeButton` does.
5. **Forgetting `event.preventDefault()` in a form** — the page reloads, the same as in Ember. Call it in the `onSubmit` handler.
   :::
