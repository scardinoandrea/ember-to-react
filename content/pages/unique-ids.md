---
id: unique-ids
title: '`guidFor` / `{{unique-id}}` → `useId`'
summary: '`guidFor` and the `{{unique-id}}` helper become `useId`, typically to link labels and inputs.'
kind: concept
match: direct
status: published
mapping:
  - { ember: '`{{unique-id}}` helper', react: '`useId()`', strength: direct, anchor: use-id }
  - { ember: '`guidFor(this)`', react: '`useId()`', strength: direct, anchor: guid-for }
  - {
      ember: '`{{concat id "-hint"}}`',
      react: 'template literal on the id',
      strength: direct,
      anchor: suffixes,
    }
  - { ember: '`for` on a label', react: '`htmlFor` prop', strength: direct, anchor: labels }
keywords:
  ember: [guidFor, unique-id, uniqueId, guid, id, label, 'aria-describedby']
  react: [useId, id, htmlFor, label, 'aria-describedby', 'aria-labelledby', accessibility]
refs:
  ember:
    - {
        title: 'Ember API 6.12: uniqueId helper',
        url: 'https://api.emberjs.com/ember/6.12/functions/@ember%2Fhelper/uniqueId',
      }
    - {
        title: 'Ember API 6.12: guidFor',
        url: 'https://api.emberjs.com/ember/6.12/functions/@ember%2Fobject%2Finternals/guidFor',
      }
  react:
    - { title: 'React docs: useId', url: 'https://react.dev/reference/react/useId' }
---

## `unique-id` becomes `useId` {#use-id}

The `{{unique-id}}` helper returns a fresh string that stays the same for as long as that part of the template lives. You usually bind it with `{{#let (unique-id) as |id|}}` and use `id` several times. In React, call `useId()` at the top of the component and use the returned string wherever you need it.

The id is stable across re-renders, different for each component instance, and safe to render on the server and in the browser. Two copies of the same component on one page get two different ids, which is the point.

## `guidFor` becomes `useId` {#guid-for}

`guidFor(this)` gives a class instance a stable identifier, often used as `this.id = guidFor(this)` to build ids. A function component has no `this`, so the replacement is `useId()` as well. You do not pass anything in, because React ties the id to the component instance for you. In an Ember class you compute derived ids once, in a field, as the sample does. In React they are plain `const` values built from the id on each render, which costs nothing noticeable.

If you used `guidFor` on a plain object as a lookup key, `useId` is not the replacement. Use a real id from your data, or keep a `Map` keyed by the object.

## One id, several elements {#suffixes}

A form field often needs more than one id: the input, a hint and an error message. Generate one id and add suffixes. Ember writes `{{concat id "-hint"}}`; React writes `` `${id}-hint` ``. The suffixes are unique because the base id is.

## Do you need an id at all? {#need-an-id}

Often not. A label that wraps its input, as in `<label>Name <input /></label>`, links the two without any id. Reach for generated ids when the label and the control sit apart in the markup, or when you need `aria-describedby` or `aria-labelledby` to point at another element.

One limit comes from hooks. `useId` runs while the component renders, so call it at the top level of a component or a custom hook, never inside an event handler. Ember's helper lives in the template, and its replacement lives in the function body.

## Labels and descriptions {#labels}

`<label for={{id}}>` becomes `<label htmlFor={id}>`, because `for` is a JavaScript keyword. The input carries the same string as its `id`. `aria-describedby` points to the hint's id and keeps its name in JSX. Together they let assistive technology read the label and hint when the field is focused. See [JSX](doc:jsx) for the other renamed attributes.

## Code {#code}

### A labelled field with a hint {#labeled-field}

Both sides link a label, an input and a hint through generated ids. The Ember tabs use `{{unique-id}}`; the React side uses `useId`.

::pair{id=labeled-field title="A field with label and hint" ember="unique-ids/labeled-field.gts" ember-hbs="unique-ids/hbs/labeled-field.hbs+unique-ids/hbs/labeled-field.ts" react="unique-ids/LabeledField.tsx"}

### The same field with `guidFor` {#guid-field}

When the component is a class, `guidFor(this)` builds the ids in the class body. The behaviour and the React counterpart are the same.

::pair{id=guid-field title="A field with ids from guidFor" ember="unique-ids/guid-field.gts" ember-hbs="unique-ids/hbs/guid-field.hbs+unique-ids/hbs/guid-field.ts" react="unique-ids/LabeledField.tsx"}

:::gotchas

1. **Hard-coding `id="email"` in a reusable component** — two copies on a page share one id, so the label points at the first. Generate the id with `useId`.
2. **Building ids with `Math.random()` during render** — they change on every render, and mismatch the server HTML. Use `useId`.
3. **Using `useId` for list keys** — it identifies a component instance, not a data item. Use the item's own id as the key.
4. **Passing the id to `querySelector`** — the generated string may contain characters that are special in CSS selectors. Use a ref instead.
5. **Calling `useId` inside a loop or condition** — hooks must run in the same order every render. Call it once, and add suffixes.
   :::
