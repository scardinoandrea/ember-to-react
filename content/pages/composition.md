---
id: composition
title: '`{{yield}}` → children & composition'
summary: 'The default `{{yield}}` becomes `children`; passing components around becomes passing elements or components as props.'
kind: concept
match: direct
status: published
mapping:
  - { ember: '`{{yield}}`', react: '`children` prop', strength: direct, anchor: children }
  - {
      ember: 'content between the tags',
      react: 'JSX between the tags',
      strength: direct,
      anchor: children,
    }
  - {
      ember: '`@icon` holding a component',
      react: 'component or element prop',
      strength: direct,
      anchor: components-as-props,
    }
  - {
      ember: '`{{yield value}}`',
      react: '`children` as a function',
      strength: partial,
      anchor: render-props,
    }
keywords:
  ember: [yield, block, default block, component arg, '<@icon />', ComponentLike]
  react: [children, composition, ReactNode, ComponentType, render prop, slot]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Block content',
        url: 'https://guides.emberjs.com/v6.12.0/components/block-content/',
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
    - { title: 'React docs: Thinking in React', url: 'https://react.dev/learn/thinking-in-react' }
---

## `{{yield}}` is `children` {#children}

A Glimmer component with `{{yield}}` lets the caller put content between its tags. React calls the same thing `children`. Whatever sits between `<Card>` and `</Card>` arrives as the `children` prop, and the component places it with `{children}` where Ember would write `{{yield}}`.

The mental model is identical: the component owns the frame, the caller owns the content. A card, a modal body, a layout shell and a list item wrapper all work this way in both frameworks.

One difference is worth knowing. Ember's block runs in the caller's scope but renders inside the component. React's `children` is already an element the caller created, so it is rendered where the child places it and nowhere else.

## Components as props {#components-as-props}

Ember lets you pass a component as an arg and invoke it with `<@icon />`, or build a curried one with the `component` helper. React has no currying helper. If you want to fix some props in advance, wrap the component in a small function of your own. For passing a component or an element as an arg, React gives you two options, and the first is usually better.

Pass an **element**: `icon={<StarIcon />}`. The parent decides everything about it, and the child only places it. Pass a **component** when the child must create it, perhaps with props of its own: `icon={StarIcon}`, typed as `ComponentType`. Rename it to a capital letter when you destructure (`icon: Icon`) so JSX treats it as a component.

## Prefer children over configuration {#prefer-children}

Ember apps often grow components with many args: `@showFooter`, `@footerText`, `@footerIcon`. That works, but each new need adds another arg. React developers lean on composition instead. They pass the footer itself as content or as an element prop, and the component stops knowing what a footer contains.

When a component needs several distinct areas, a header and a body for example, give each area its own prop. That is the React version of named blocks, and [named blocks](doc:named-blocks) covers it.

## Render props {#render-props}

`{{yield item}}` hands a value back to the caller's block. React has no block params. Make `children` a function instead, call it with the value, and the caller returns the elements: `{(item) => <strong>{item}</strong>}`. [Typing](doc:typing) shows the signature, and [yielded hashes](doc:yielded-hashes) covers the richer cases.

## Code {#code}

### A card that wraps content {#card}

Title as an arg, body as the default block or `children`.

::pair{id=card title="Card" ember="composition/card.gts" ember-hbs="composition/hbs/card.hbs+composition/hbs/card.ts" react="composition/Card.tsx"}

### A button that receives an icon {#icon-button}

The parent passes a component; the button renders it. In React the prop is renamed on destructuring so it can be used as a tag.

::pair{id=icon-button title="Icon button" ember="composition/icon-button.gts" ember-hbs="composition/hbs/icon-button.hbs+composition/hbs/icon-button.ts" react="composition/IconButton.tsx"}

### Choosing between the two shapes {#choosing}

If the caller only needs to say "put this here", pass an element. If the child needs to decide how often or with which props to render it, pass a component. A table that renders one cell component per row is the classic second case. Everything else is the first.

:::gotchas

1. **Passing `icon={<StarIcon />}` when the child expects a component** — the type error is a clue. Pick one shape: an element for placement, a `ComponentType` for creation.
2. **Using a lowercase prop as a tag, `<icon />`** — JSX treats it as an HTML element. Rename it to `Icon` when you destructure.
3. **Calling `children.map` directly** — `children` can be one node, text or nothing, so this throws. Render it with `{children}`, or use `Children.map` when you must walk it.
4. **Defining a component inside another component** — it is a new type every render, so React resets its state. Declare components at module level.
5. **Placing `{children}` in two spots, like a double `{{yield}}`** — each spot is a separate instance with its own state. Render it once, or lift the state up.
   :::
