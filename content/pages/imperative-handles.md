---
id: imperative-handles
title: 'Exposing a component API → imperative handles'
summary: 'Registering an API with the parent becomes a ref prop and `useImperativeHandle`.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'child calls `@onReady(api)`',
      react: '`useImperativeHandle(ref, ...)`',
      strength: partial,
      anchor: handle,
    }
  - {
      ember: 'parent stores the API object',
      react: 'parent holds a `useRef`',
      strength: partial,
      anchor: parent,
    }
  - {
      ember: 'API object type',
      react: 'handle interface on the ref prop',
      strength: direct,
      anchor: handle,
    }
  - {
      ember: 'send an action down',
      react: 'prefer a prop or state',
      strength: none,
      anchor: prefer-props,
    }
keywords:
  ember: [register, onReady, api, yielded api, component api, '@onReady', child component]
  react: [useImperativeHandle, ref, forwardRef, ref prop, imperative, handle]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
  react:
    - {
        title: 'React docs: useImperativeHandle',
        url: 'https://react.dev/reference/react/useImperativeHandle',
      }
    - {
        title: 'React docs: Manipulating the DOM with Refs',
        url: 'https://react.dev/learn/manipulating-the-dom-with-refs',
      }
---

:::no-1to1
In Ember a child component usually hands its API to the parent: it calls an `@onReady` argument with an object of functions, and the parent keeps it. React has no such convention, since data flows down and events flow up. When a parent must call into a child, you pass a ref and the child decides what to expose. Closest approach: `useImperativeHandle`, which fills the ref with only the methods you choose.
:::

## Handing the parent a handle {#handle}

In the Ember pattern the child builds an object with `focus` and `clear`, calls `this.args.onReady(api)`, and the parent stores it. Nothing stops the parent from using anything the child passes in.

In React 19, `ref` is an ordinary prop on function components, so there is no `forwardRef` wrapper. The child declares what it accepts, then calls `useImperativeHandle(ref, () => ({ focus, clear }))`. React sets `ref.current` to that object. Define a TypeScript interface for the handle, and the parent gets typed methods, just like the Ember API object.

## The parent side {#parent}

The Ember parent saves the object in a field, usually from an `@onReady` callback. The React parent creates a ref with `useRef<Handle>(null)`, passes it as `ref={...}`, and calls `ref.current?.clear()` from an event handler. The question mark matters because the handle is `null` until the child has mounted.

## Code {#code}

### A search box with `focus` and `clear` {#search-box}

Both sides expose the same two methods, and the parent has a button that clears the field and focuses it.

::pair{id=search-box title="Search box handle" ember="imperative-handles/search-box.gts+imperative-handles/toolbar.gts" ember-hbs="imperative-handles/hbs/search-box.hbs+imperative-handles/hbs/search-box.ts+imperative-handles/hbs/toolbar.hbs+imperative-handles/hbs/toolbar.ts" react="imperative-handles/SearchBox.tsx+imperative-handles/Toolbar.tsx"}

## Why React keeps it narrow {#narrow}

An Ember `@onReady` callback can pass anything, and the parent keeps it for as long as it likes. React's ref prop is the same channel with two guard rails. The child chooses the shape through `useImperativeHandle`. The parent only gets a value when the child is mounted, so a stale handle is simply `null`.

Without `useImperativeHandle`, a ref on a component would receive nothing useful. On a DOM element it would give the node itself, with every method attached.

## Typing the handle {#typing}

Define the handle as an interface and export it next to the component, as the sample does with `SearchBoxHandle`. The parent types its ref with it, `useRef<SearchBoxHandle>(null)`, and the child types its `ref` prop as `Ref<SearchBoxHandle>`. TypeScript then rejects a call to a method the child never exposed, much like a typed Ember API object would. See [Typing components](doc:typing) for typing props in general.

## Prefer props when you can {#prefer-props}

A handle is for actions that cannot be described as state: focus, scroll, play, select the text. For anything else, lift the state up and pass it down. If the parent wants the field cleared, it can own `value` and set it to an empty string. That removes the handle and the timing problems that come with it. See [Lifting state up](doc:lifting-state).

Keep the handle small. Expose a few verbs, not the DOM node itself, so the child stays free to change.

## Dependencies and the handle's lifetime {#lifetime}

`useImperativeHandle` accepts an optional dependency array, like an effect. Without it, React rebuilds the handle after every render, which is the safe default. Add dependencies only when the handle's methods close over values and you want a stable object. Methods that read the latest state through a setter, such as `setValue('')`, never go stale. Methods that read a variable directly can, so see [stale closures](doc:latest-ref).

:::gotchas

1. **Exposing the whole DOM node** — the parent can then depend on the child's markup. Return a small object of methods through `useImperativeHandle`.
2. **Calling the handle during render** — `ref.current` is not set yet, and side effects in render are unsafe. Call it from an event handler or an effect.
3. **Using a handle to push state down** — it bypasses React's data flow and hides bugs. Lift the state up and pass it as a prop.
4. **Forgetting the handle can be `null`** — the child may not be mounted. Use `ref.current?.method()`.
5. **Wrapping the component in `forwardRef` on React 19** — it is no longer needed. Accept `ref` as a normal prop.
   :::
