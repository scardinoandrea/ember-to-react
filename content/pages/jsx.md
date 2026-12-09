---
id: jsx
title: '`.hbs` and `<template>` → JSX'
summary: 'JSX is JavaScript expressions inside your component, not a separate template language with its own helpers.'
kind: concept
match: partial
status: published
mapping:
  - { ember: '`{{this.name}}`', react: '`{name}`', strength: direct, anchor: interpolation }
  - {
      ember: 'component argument `@arg`',
      react: 'prop `arg`',
      strength: direct,
      anchor: attributes,
    }
  - {
      ember: '`{{on "click" this.go}}`',
      react: '`onClick` prop',
      strength: direct,
      anchor: attributes,
    }
  - { ember: '`...attributes`', react: 'rest props spread', strength: partial, anchor: spread }
  - {
      ember: 'several root nodes',
      react: 'one root or a fragment',
      strength: partial,
      anchor: roots,
    }
keywords:
  ember: [hbs, handlebars, template, '<template>', '...attributes', gts, glimmer, 'triple curlies']
  react: [jsx, tsx, className, htmlFor, fragment, 'dangerouslySetInnerHTML', props, spread]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Template tag format',
        url: 'https://guides.emberjs.com/v6.12.0/components/template-tag-format/',
      }
    - {
        title: 'Ember Guides 6.12: Component arguments and HTML attributes',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-arguments-and-html-attributes/',
      }
  react:
    - {
        title: 'React docs: Writing markup with JSX',
        url: 'https://react.dev/learn/writing-markup-with-jsx',
      }
    - {
        title: 'React docs: JavaScript in JSX with curly braces',
        url: 'https://react.dev/learn/javascript-in-jsx-with-curly-braces',
      }
    - {
        title: 'React docs: Passing props to a component',
        url: 'https://react.dev/learn/passing-props-to-a-component',
      }
---

:::no-1to1
A Glimmer template is its own language: restricted expressions, a vocabulary of helpers, and a compiler that understands both. JSX is JavaScript with markup literals, so any expression, function call or array method is available, and there are no template-only helpers. Most constructs translate one for one, but the idea of a separate template goes away. Closest approach: a function that returns markup, with `{}` where you wrote `{{}}`.
:::

## Curly braces hold JavaScript {#interpolation}

In `.gts` and `.hbs`, `{{this.name}}` prints a value. In JSX, `{name}` does the same, with one difference that matters: whatever sits inside the braces is a real JavaScript expression. You can call a function, use a ternary, or map over an array. Statements such as `if` and `for` do not fit inside braces, and are written above the `return` instead.

Because braces take any expression, the helper vocabulary mostly disappears. Where a template calls `{{format-price this.price}}`, JSX calls `{formatPrice(price)}`; see [helpers](doc:helpers). Values of `null`, `undefined`, `true` and `false` render nothing, while strings and numbers render as text, which matters for [conditionals](doc:conditionals).

## Comments and raw HTML {#raw-html}

A comment in a template is `{{!-- note --}}`. In JSX it is `{/* note */}`. Triple curlies, `{{{html}}}`, render unescaped HTML. The React counterpart is the `dangerouslySetInnerHTML` prop, and its name is a fair warning: it carries the same risk, so sanitise the string first.

## Attributes and events {#attributes}

Arguments to a component use `@name={{value}}` in Ember and `name={value}` in React. A string literal needs no braces in either: `label="Save"`. Props are plain camelCase names, so you pass `onSave={save}` rather than `@onSave={{this.save}}`.

Plain HTML attributes mostly keep their names. Two differ because they collide with JavaScript words: `class` becomes `className` and `for` becomes `htmlFor`. Event handlers follow the same pattern as props: `{{on "click" this.go}}` becomes `onClick={go}`. Pass the function itself and do not call it. [Events](doc:events) covers handlers, and [styling](doc:styling) covers `className` and `style`.

## Spreading and roots {#spread}

`...attributes` forwards whatever HTML attributes a caller gave your component onto an element you choose. React has no automatic equivalent. Declare the props you use, collect the rest with `...rest`, and spread them yourself: `<section {...rest}>`. Typing the props with `ComponentProps<'section'>` keeps the extras checked.

## One root, or a fragment {#roots}

A Glimmer template can have several top-level nodes. A React component must return one. When you do not want a wrapper element, use a fragment: `<>...</>`. Component names must start with a capital letter. `<userCard />` is treated as an HTML element, and `<UserCard />` as your component.

## Code {#code}

### A card that forwards attributes {#user-card}

Both versions render a heading, a mail link and an unread count, and pass extra attributes to the root element. The Ember side shows `...attributes`; the React side collects `rest`.

::pair{id=user-card title="User card with forwarded attributes" ember="jsx/user-card.gts" ember-hbs="jsx/hbs/user-card.hbs+jsx/hbs/user-card.ts" react="jsx/UserCard.tsx"}

:::gotchas

1. **Writing `class=` or `for=`** — TypeScript flags the attribute and React warns. Use `className` and `htmlFor`.
2. **Returning two sibling elements** — JSX allows one root, so the build fails. Wrap them in a fragment, `<>...</>`.
3. **Putting an object inside braces** — React cannot render plain objects and throws. Render the fields you want, or convert to a string.
4. **Expecting `...attributes` to appear for free** — unused props are silently dropped. Collect `...rest` and spread it onto the right element.
5. **Naming a component in lowercase** — `<userCard />` is looked up as an HTML tag and renders nothing useful. Capitalise component names.
6. **Reaching for `{{{html}}}`** — `dangerouslySetInnerHTML` has the same cross-site scripting risk. Sanitise the HTML before you render it.
   :::
