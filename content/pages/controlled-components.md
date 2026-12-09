---
id: controlled-components
title: 'DDAU controlled components → control props'
summary: 'Components driven by args plus an on-change action become controlled components with `value` and `onChange` props.'
kind: concept
match: direct
status: published
mapping:
  - {
      ember: '`@value` plus `@onChange`',
      react: '`value` plus `onChange` props',
      strength: direct,
      anchor: control-props,
    }
  - {
      ember: 'internal `@tracked` fallback',
      react: '`defaultValue` plus internal state',
      strength: direct,
      anchor: uncontrolled,
    }
  - {
      ember: 'arg with a tracked fallback',
      react: 'prop with an internal fallback',
      strength: direct,
      anchor: uncontrolled,
    }
  - {
      ember: 'parent owns the value',
      react: 'parent calls `useState`',
      strength: direct,
      anchor: parent-owns,
    }
keywords:
  ember: [DDAU, '@value', '@onChange', controlled, args, tracked]
  react: [controlled component, uncontrolled, value, onChange, defaultValue, control props]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Component arguments and HTML attributes',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-arguments-and-html-attributes/',
      }
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
  react:
    - {
        title: 'React docs: Sharing state between components',
        url: 'https://react.dev/learn/sharing-state-between-components',
      }
    - {
        title: 'React docs: Preserving and resetting state',
        url: 'https://react.dev/learn/preserving-and-resetting-state',
      }
---

## Control props {#control-props}

A well-behaved Octane widget takes its value as an arg and reports changes through an action arg, `@value` and `@onChange`, and keeps no copy of its own. The parent decides what the value is. React calls this a **controlled component**, and the two props are usually named `value` and `onChange`.

The pair is the same shape as native form elements. `<input value={text} onChange={...}>` is controlled by whoever supplies `text`. A custom `QuantityPicker` follows the convention, so it feels familiar to anyone who has used an input.

For a custom component, `onChange` receives the new **value**, not the event. The picker computes the next number and hands it up. The parent decides whether to accept it.

## The parent owns the value {#parent-owns}

Controlled does not mean stateless everywhere. Someone holds the state, and it is the parent: a `@tracked` field in Ember, a `useState` in React. A call such as `<QuantityPicker value={qty} onChange={setQty} />` is all the wiring. This is [lifting state](doc:lifting-state) applied to one widget.

Because the parent owns the value, it can also validate, clamp or reject a change before storing it. A controlled component makes that possible without any extra API. Type the pair together, `value: number` and `onChange: (value: number) => void`, so a caller cannot pass a string value with a number handler.

## Native inputs follow the same rule {#native}

Ember's built-in `<Input @value={{this.text}} />` binds two ways: typing writes straight back into the field you passed. React has no two-way binding. A text input is controlled when you give it `value` and handle `onChange`, and you store the new text yourself. It feels more explicit, and it is the same data-down, actions-up rule you already follow everywhere else. [Inputs](doc:inputs) covers forms in detail.

## Why the pattern pays off {#payoff}

Because the parent holds the value, three things become easy. You can reset a form by setting the state back. You can reject or clamp a value before it is stored. And you can keep two widgets in sync by giving them the same value. Components that hide their state make each of those harder.

## Controlled or uncontrolled {#uncontrolled}

Sometimes a caller does not care and wants a widget that works. Support both: use the `value` prop when it is given, and fall back to internal state started from a `defaultValue` prop when it is not.

The check is `value ?? internal` in React and `this.args.value ?? this.internal` in Ember. When the widget is uncontrolled, it updates its own state and also calls `onChange`, so the parent can still listen.

## Code {#code}

### A fully controlled picker {#picker}

No state inside. Both versions clamp at zero and report the next value through `onChange`.

::pair{id=picker title="Quantity picker" ember="controlled-components/quantity-picker.gts" ember-hbs="controlled-components/hbs/quantity-picker.hbs+controlled-components/hbs/quantity-picker.ts" react="controlled-components/QuantityPicker.tsx"}

### Controlled when asked, uncontrolled otherwise {#flexible}

::pair{id=flexible title="Picker with a default value" ember="controlled-components/flexible-picker.gts" ember-hbs="controlled-components/hbs/flexible-picker.hbs+controlled-components/hbs/flexible-picker.ts" react="controlled-components/FlexiblePicker.tsx"}

Compare the two pickers. Both use the same `onChange` callback. The second adds one state field and one `if`, and in exchange callers get a widget that works with or without a parent.

:::gotchas

1. **Passing `value` without `onChange`** — the widget can never change, and React warns for inputs. Provide both, or use `defaultValue`.
2. **Switching a widget between controlled and uncontrolled** — the value goes from `undefined` to defined mid-life and React warns. Choose one mode for the component's lifetime.
3. **Changing `defaultValue` after the first render** — it is read once and ignored afterwards. See [initial state and reset](doc:initial-state-and-reset).
4. **Writing `value || internal`** — a controlled value of `0` or `''` falls through. Use `??`.
5. **Updating internal state and the parent separately** — they drift apart. Update internal state only when uncontrolled, as the sample does.
   :::
