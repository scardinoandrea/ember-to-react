---
id: args-to-props
title: 'Glimmer components & `@args` → props'
summary: 'Glimmer components with `@args` become function components that receive one props object.'
kind: concept
match: direct
status: published
mapping:
  - {
      ember: '`@name` / `this.args.name`',
      react: '`name` prop',
      strength: direct,
      anchor: from-args,
    }
  - {
      ember: 'getter with a fallback value',
      react: 'default in destructuring',
      strength: direct,
      anchor: defaults,
    }
  - {
      ember: 'getter on args',
      react: 'constant derived in render',
      strength: direct,
      anchor: defaults,
    }
  - {
      ember: '`...attributes`',
      react: '`...rest` props spread',
      strength: partial,
      anchor: attributes,
    }
keywords:
  ember: ['@args', args, glimmer component, '...attributes', template-only, this.args]
  react: [props, destructuring, function component, rest props, ComponentProps]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Component arguments and HTML attributes',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-arguments-and-html-attributes/',
      }
    - {
        title: 'Ember Guides 6.12: Introducing components',
        url: 'https://guides.emberjs.com/v6.12.0/components/introducing-components/',
      }
  react:
    - {
        title: 'React docs: Passing props to a component',
        url: 'https://react.dev/learn/passing-props-to-a-component',
      }
    - {
        title: 'React docs: Your first component',
        url: 'https://react.dev/learn/your-first-component',
      }
---

## Args arrive as props {#from-args}

A Glimmer component receives what its parent passes as `@name` in the template and `this.args.name` in the class. A React function component receives the same data as one object, its **props**. You almost always destructure it in the parameter list, so `this.args.name` becomes plain `name`.

At the call site the `@` disappears. `<UserBadge @name="Ada" />` becomes `<UserBadge name="Ada" />`. Strings can stay quoted; everything else goes in braces, so `@age={{42}}` becomes `age={42}`.

The data flows one way on both sides. The child reads what it was given and never writes to it. When a child needs to change something, the parent passes a function (see [events](doc:events) and [lifting state](doc:lifting-state)).

## Defaults and derived values {#defaults}

In Ember you put a fallback in a getter, such as `this.args.role ?? 'member'`, because args can be missing. In React you write the default where you destructure: `{ name, role = 'member' }`. The default applies when the prop is `undefined`.

A getter that computes something from args, like `initials`, becomes a `const` in the function body. The function runs again whenever the props change, so the value is always current. You do not need `@cached` or any other memoisation for cheap work. [Computed properties](doc:computed-properties) covers the expensive case.

## Any value can be a prop {#any-value}

Ember args can carry strings, numbers, objects, functions and even components, and so can props. There is no `{{fn}}` or `{{hash}}` to learn: you write a function or an object literal in braces and pass it. `onSelect={handleSelect}` and `options={{ dense: true }}` are ordinary JavaScript expressions.

One habit changes. A prop that is not passed is `undefined`, exactly like a missing arg, but TypeScript now checks it. Mark optional props with `?` in the props type, and the compiler tells you where a caller forgot a required one. [Typing](doc:typing) covers the types in full.

## Code {#code}

### A badge with a default role {#badge}

The same component twice. The Ember class reads `this.args`; the React function destructures its props. Both derive `initials` and fall back to `member`.

::pair{id=badge title="User badge" ember="args-to-props/user-badge.gts" ember-hbs="args-to-props/hbs/user-badge.hbs+args-to-props/hbs/user-badge.ts" react="args-to-props/UserBadge.tsx"}

## Forwarding attributes {#attributes}

`...attributes` lets a caller add HTML attributes, classes and modifiers to an element inside your component. React has no separate category for these. Every attribute is a prop, so forwarding means taking the props you own, collecting the rest, and spreading them onto the element.

Type the rest with `ComponentProps<'span'>` (or the element you wrap), which gives callers every attribute the element accepts. Remember the spelling changes: `class` is `className`, and `{{on "click"}}` is an `onClick` prop. [Events](doc:events) has the details.

### A tag that forwards attributes {#tag}

::pair{id=tag title="Tag with forwarded attributes" ember="args-to-props/tag.gts" ember-hbs="args-to-props/hbs/tag.hbs+args-to-props/hbs/tag.ts" react="args-to-props/Tag.tsx"}

A template-only component in Ember, a component with no class, is a plain function in React. In React every component is a function, so there is no special case to learn. Component names must start with a capital letter in both frameworks, because JSX uses the case to tell a component from an HTML element.

:::gotchas

1. **Assigning to an arg, such as `this.args.count++`** — props are read-only in React too, and the parent owns the value. Call an `onChange` prop, or copy the value into state.
2. **Writing `class` or `for` in JSX** — React expects `className` and `htmlFor`, and warns otherwise. Rename them when you port a template.
3. **Passing `enabled="false"`** — the quoted string is truthy. Use braces: `enabled={false}`.
4. **Spreading `{...rest}` before your own attributes** — a caller's `type` or `className` overrides yours. Put the spread last if callers should win, first if you should.
5. **Naming a prop `key`** — React reserves it, so it never arrives in props. Pick another name, such as `itemKey`.
6. **Putting an event handler on a component call, as `{{on "click"}}` allows** — `onClick` does nothing unless the component passes it to an element. Spread the rest props onto it.
   :::
