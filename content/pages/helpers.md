---
id: helpers
title: 'Helpers → plain functions'
summary: 'Template helpers such as `{{concat}}`, `{{hash}}` and `{{fn}}` become imported functions or inline expressions.'
kind: concept
match: direct
status: published
mapping:
  - { ember: '`{{concat a b}}`', react: 'template literal', strength: direct, anchor: concat }
  - {
      ember: '`{{hash}}`, `{{array}}`',
      react: 'object and array literals',
      strength: direct,
      anchor: literals,
    }
  - { ember: '`{{fn this.save id}}`', react: 'arrow function', strength: direct, anchor: fn }
  - { ember: '`{{get obj key}}`', react: 'bracket access', strength: direct, anchor: get }
  - {
      ember: 'custom function helper',
      react: 'imported function',
      strength: direct,
      anchor: functions,
    }
  - {
      ember: '`{{eq}}`, `{{and}}`, `{{not}}`',
      react: 'JavaScript operators',
      strength: direct,
      anchor: operators,
    }
keywords:
  ember: [helper, concat, hash, array, fn, get, eq, 'truth helpers', 'function helper', format]
  react:
    [function, 'template literal', 'object literal', 'arrow function', 'inline handler', compiler]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Helper functions',
        url: 'https://guides.emberjs.com/v6.12.0/components/helper-functions/',
      }
    - {
        title: 'Ember API 6.12: fn helper',
        url: 'https://api.emberjs.com/ember/6.12/functions/@ember%2Fhelper/fn',
      }
  react:
    - {
        title: 'React docs: JavaScript in JSX with curly braces',
        url: 'https://react.dev/learn/javascript-in-jsx-with-curly-braces',
      }
    - {
        title: 'React docs: Responding to events',
        url: 'https://react.dev/learn/responding-to-events',
      }
---

## `concat` becomes a template literal {#concat}

`{{concat "price-" this.chosen}}` is `` `price-${chosen}` `` in JavaScript. The template literal does the same joining, accepts any expression, and needs no import. Wherever a template called a helper to build a string, such as an id or a class name, write the string directly.

Ember also lets you mix text and values inside an attribute, as in `class="bar {{@tone}}"`. JSX attributes cannot interpolate that way. Use one expression in braces instead: ``className={`bar ${tone}`}``.

## `hash` and `array` become literals {#literals}

`options={{hash size=2 align="left"}}` is `options={{ size: 2, align: 'left' }}` in JSX, where the outer braces mark the expression and the inner ones are the object. `{{array "a" "b"}}` is `['a', 'b']`. Both helpers existed because templates cannot write object or array literals. JavaScript can.

One detail carries over from Ember: a literal creates a new object on every render. A child component that compares its props by reference sees a change each time. Constants can live outside the component. The React Compiler can also stabilise them for you, so measure before you add code to avoid it. See [re-renders](doc:re-renders).

## `fn` becomes an arrow function {#fn}

`{{on "click" (fn this.save @id)}}` pre-fills an argument. In React you write the arrow yourself: `onClick={() => save(id)}`. Do not write `onClick={save(id)}`. That calls `save` during render and passes its result to the handler.

An inline arrow is a new function on every render, like the one `fn` makes. That is harmless for plain DOM elements. It only matters when a memoised child receives the function as a prop, and the React Compiler removes most of those cases. Until you have such a child, write the arrow and move on.

## `get` becomes bracket access {#get}

`{{get this.prices this.chosen}}` is `prices[chosen]`. Ember's `get` also walks dotted paths such as `"a.b"`. Plain bracket access does not, so write `obj.a?.b` when you mean a path.

## Your own helpers become functions {#functions}

A function helper in Ember is a function you import into a `.gts` file, or register by file name under `app/helpers` for `.hbs`. In React there is only the first option: define a function in a module, export it, and call it in braces, `{formatPrice(price)}`. Class-based helpers that read services need more care. If they need app state, use a [custom hook](doc:custom-hooks) or [context](doc:context) instead.

## Truth helpers become operators {#operators}

The helpers from addons such as ember-truth-helpers, `{{eq a b}}`, `{{and a b}}` and `{{not a}}`, map straight to `a === b`, `a && b` and `!a`. For `and` and `or` in conditions, remember that JavaScript returns one of the operands, not a boolean. See [conditionals](doc:conditionals).

## Code {#code}

### A size picker {#size-picker}

Both sides build an id with a string join, format a price with a function, and bind a click handler to a fixed value. The `.gts` tab imports `formatPrice`; the `.hbs` tab calls a helper that the resolver finds by name.

::pair{id=size-picker title="Size picker with a price" ember="helpers/size-picker.gts" ember-hbs="helpers/hbs/size-picker.hbs+helpers/hbs/size-picker.ts" react="helpers/SizePicker.tsx"}

:::gotchas

1. **Writing `onClick={save(id)}`** — it runs `save` while rendering and passes the result to the handler. Write `onClick={() => save(id)}`.
2. **Looking for a helper to register by file name** — React has no resolver, so the call fails. Import the function where you use it.
3. **Expecting bracket access to walk a dotted path like `{{get}}`** — `obj['a.b']` reads one key named `a.b`. Write `obj.a?.b`.
4. **Passing fresh `{}` or `[]` literals to memoised children** — each render looks like a change. Hoist constants, or let the React Compiler handle it.
5. **Moving a service-based helper as-is** — plain functions cannot reach services. Pass values in, or call a hook in the component.
   :::
