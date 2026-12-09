---
id: inputs
title: '`<Input @value>` → controlled inputs'
summary: 'Without two-way binding, inputs are either controlled by state or left uncontrolled and read on submit.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: '`<Input @value>`',
      react: '`value` plus `onChange`',
      strength: partial,
      anchor: controlled,
    }
  - {
      ember: '`value` plus `{{on "input"}}`',
      react: '`onChange` handler',
      strength: direct,
      anchor: on-change,
    }
  - {
      ember: 'checkbox `@checked`',
      react: '`checked` plus `onChange`',
      strength: partial,
      anchor: checkbox,
    }
  - {
      ember: 'initial value only',
      react: '`defaultValue`',
      strength: partial,
      anchor: uncontrolled,
    }
  - {
      ember: '`selected` on `<option>`',
      react: '`value` on `<select>`',
      strength: direct,
      anchor: select,
    }
keywords:
  ember: [Input, Textarea, '@value', '@checked', 'two-way binding', mut, '{{on "input"}}', input]
  react:
    [
      controlled,
      uncontrolled,
      value,
      onChange,
      defaultValue,
      checked,
      'controlled component',
      input,
    ]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Built-in components',
        url: 'https://guides.emberjs.com/v6.12.0/components/built-in-components/',
      }
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
  react:
    - {
        title: 'React docs: <input>',
        url: 'https://react.dev/reference/react-dom/components/input',
      }
    - { title: 'React docs: useState', url: 'https://react.dev/reference/react/useState' }
---

:::no-1to1
Ember's `<Input @value={{this.name}}>` binds in both directions: typing writes back to `this.name`. React has no two-way binding. A value goes into the field through `value` and comes out through an `onChange` handler that calls the setter. Leave `value` out, and the DOM owns the text instead, which React calls uncontrolled. Closest approach: a controlled input, with `value` and `onChange` wired to `useState`.
:::

## The controlled input {#controlled}

If you use `<Input @value={{this.name}} />` today, the component updates `this.name` for you. In React you write that link. The state holds the text, the input displays it through `value`, and a handler writes every change back. State is the single source of truth, and the field always shows exactly what state says.

This is the shape you already use when you write a native `<input>` with `value={{this.name}}` and `{{on "input" this.updateName}}`. React only changes the names.

## `onChange` fires on every keystroke {#on-change}

React's `onChange` is the browser's `input` event, not its `change` event, which waits for blur. The handler receives the event, and `event.target.value` is the new text. TypeScript types it for you when the handler is written inline: `onChange={(event) => setName(event.target.value)}`.

`<Textarea @value>` follows the same rule. In React, a `<textarea>` also takes `value` and `onChange`, not text between its tags.

Each keystroke re-renders the component that owns the state. That is cheap for one field. With many fields, keep each piece of state close to the input that uses it, so the rest of the page does not re-run; [re-renders](doc:re-renders) explains the cost, and [reducers](doc:reducers) covers forms with many fields.

## Checkboxes use `checked` {#checkbox}

A checkbox's state is a boolean, and it lives in `checked`, not `value`. Read `event.target.checked` in the handler. A text input and a checkbox follow the same pattern, but each has its own property.

## Uncontrolled inputs {#uncontrolled}

A controlled field costs a render per keystroke and a line of state per field. When you only need the final text, leave it uncontrolled: give the input a `defaultValue` for the starting text, and read it when the form is submitted. [Forms](doc:forms) shows how to collect those values with `FormData`.

Pick controlled when the UI reacts to the text as it changes, such as live validation, a character counter or a preview. Pick uncontrolled when nothing needs the value until submit.

A third option is a mix. A field can be uncontrolled for most of its life and still be read at one moment through a ref, for example to focus it or to measure it. [Focus](doc:focus) covers that case.

## Select {#select}

In HTML, you mark one `<option selected>`. In React, put `value` on the `<select>` itself and give it an `onChange`, as with a text input. For a multiple select, `value` is an array.

## Code {#code}

### A controlled email field and checkbox {#signup}

Both sides use native elements. The text input and the checkbox each have a state value and a handler, and the sentence below them reads that state.

::pair{id=signup title="Controlled email and checkbox" ember="inputs/signup.gts" ember-hbs="inputs/hbs/signup.hbs+inputs/hbs/signup.ts" react="inputs/Signup.tsx"}

:::gotchas

1. **Setting `value` without `onChange`** — the field becomes read-only and React warns. Add a handler, or use `defaultValue`.
2. **Expecting `onChange` to wait for blur** — it fires on every keystroke. Use `onBlur` for blur-time work.
3. **Starting with `undefined`, then setting a string** — React warns about switching from uncontrolled to controlled. Initialise state with `''`.
4. **Reading `event.target.value` on a checkbox** — it is the static value attribute. Read `event.target.checked`.
5. **Storing `null` in a field's state** — React warns that `value` must not be null. Use an empty string.
   :::
