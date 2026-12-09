---
id: forms
title: 'Forms, `FormData` and form actions'
summary: 'Submit handlers become React 19 form actions that receive `FormData`, with controlled or uncontrolled fields.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: '`{{on "submit"}}` plus `preventDefault`',
      react: '`<form action>` prop',
      strength: partial,
      anchor: action,
    }
  - {
      ember: '`new FormData(form)`',
      react: 'the action receives `FormData`',
      strength: direct,
      anchor: form-data,
    }
  - {
      ember: '`task.isRunning`',
      react: '`isPending` from `useActionState`',
      strength: partial,
      anchor: pending,
    }
  - {
      ember: 'tracked `message` field',
      react: 'state returned by the action',
      strength: partial,
      anchor: result,
    }
  - {
      ember: 'manual `form.reset()`',
      react: 'automatic reset after the action',
      strength: none,
      anchor: reset,
    }
keywords:
  ember: [form, submit, '{{on "submit"}}', preventDefault, FormData, 'ember-concurrency', isRunning]
  react: [form, action, useActionState, FormData, isPending, 'form actions', onSubmit, 'react 19']
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
    - {
        title: 'ember-concurrency: Introduction',
        url: 'https://ember-concurrency.com/docs/introduction/',
      }
  react:
    - { title: 'React docs: <form>', url: 'https://react.dev/reference/react-dom/components/form' }
    - {
        title: 'React docs: useActionState',
        url: 'https://react.dev/reference/react/useActionState',
      }
---

:::no-1to1
In Ember a form is a `submit` handler: call `preventDefault`, read the fields, run a task. React 19 adds form actions. You pass a function to `<form action>`, React calls it with the form's `FormData`, tracks the pending state and resets uncontrolled fields afterwards. Ember has no built-in version of the pending and reset behaviour. Closest approach: `useActionState` with the `action` prop, replacing the handler, the `isRunning` flag and the manual reset.
:::

## Actions replace submit handlers {#action}

The Ember pattern is `<form {{on "submit" this.submit}}>`, with `event.preventDefault()` as the first line of the handler. In React 19 you pass a function to the `action` prop instead: `<form action={save}>`. React stops the page reload and calls `save` with the form's data.

The `onSubmit` prop still exists and works as before. Use it when you need the raw event. Use `action` when you want the pending state and the reset that come with it.

## The action receives `FormData` {#form-data}

An action's argument is a `FormData` object, built from every named control in the form. `formData.get('email')` returns the field's value, which is typed as a string, a file or `null`. Ember code that calls `new FormData(form)` does the same thing, so it carries over directly. Because the data comes from the DOM, the inputs can stay uncontrolled: no state per field. You can still mix in a controlled field where the UI must react while typing; [inputs](doc:inputs) explains when each is the better choice.

## Pending state from `useActionState` {#pending}

`useActionState(action, initialState)` wraps your action and returns three things: the latest state, a function to pass to `action`, and a pending flag. The wrapped action receives the previous state first and `FormData` second. The flag replaces `task.isRunning` for disabling the submit button. It is true from the moment of submit until the action's promise settles, so the button stays disabled for the whole save. A submit button in a child component can read the same status without props; [optimistic UI](doc:optimistic-ui) shows how.

## The result is state {#result}

Where an Ember component stores a message in a tracked field, the React action returns it. Whatever the action returns becomes the next state, so a validation message, a success note or an error is the return value. You render it like any other state, with no separate setter.

Expected failures, such as a bad address, belong in that return value. An action that throws is treated as a bug: the error travels to the nearest [error boundary](doc:error-boundaries) instead of showing a message next to the field.

## The form resets itself {#reset}

When the action finishes, React resets the form's uncontrolled fields to their default values. In Ember you call `form.reset()` yourself, as the sample does. If you want a field to keep its text after an error, return the submitted value from the action and feed it back through `defaultValue`, or use a controlled input.

## Code {#code}

### A subscribe form {#subscribe-form}

Both sides check the address, save it and show a message, and both disable the button while the save runs. The Ember side uses a drop task, and the React side uses an action with `useActionState`.

::pair{id=subscribe-form title="Subscribe form with pending state" ember="forms/subscribe-form.gts" ember-hbs="forms/hbs/subscribe-form.hbs+forms/hbs/subscribe-form.ts" react="forms/SubscribeForm.tsx"}

:::gotchas

1. **Calling `preventDefault` out of habit** — with `action`, React handles submission, so the call is redundant. Keep it only inside an `onSubmit` handler.
2. **Leaving the fields without a `name`** — `FormData` includes only named controls, so `get` returns `null`. Give every field a `name`.
3. **Typing a field's text, then seeing it vanish** — React resets uncontrolled fields after an action. Return the value and use `defaultValue`, or control the input.
4. **Expecting an unchecked checkbox to give `false`** — the key is missing from `FormData`. Check `formData.has('name')`.
5. **Casting `formData.get()` to `string`** — it can be a file or `null`. Convert with `String(...)` and validate before use.
   :::
