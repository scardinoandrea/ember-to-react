---
id: named-blocks
title: 'Named blocks → slot props'
summary: 'Named blocks like `<:header>` become props that hold elements; `has-block` becomes a simple presence check.'
kind: concept
match: direct
status: published
mapping:
  - {
      ember: '`<:header>` block',
      react: '`header` prop holding JSX',
      strength: direct,
      anchor: slot-props,
    }
  - {
      ember: '`yield to` a named block',
      react: '`{header}` in the output',
      strength: direct,
      anchor: slot-props,
    }
  - {
      ember: '`(has-block "footer")`',
      react: 'check that the prop exists',
      strength: direct,
      anchor: presence,
    }
  - {
      ember: 'named block with params',
      react: 'function prop',
      strength: partial,
      anchor: block-params,
    }
keywords:
  ember: [named blocks, ':header', yield to, has-block, has-block-params, slots]
  react: [slot props, ReactNode, header prop, footer prop, render prop, composition]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Block content',
        url: 'https://guides.emberjs.com/v6.12.0/components/block-content/',
      }
    - {
        title: 'Ember Guides 6.12: Conditional content',
        url: 'https://guides.emberjs.com/v6.12.0/components/conditional-content/',
      }
  react:
    - {
        title: 'React docs: Passing props to a component',
        url: 'https://react.dev/learn/passing-props-to-a-component',
      }
    - {
        title: 'React docs: Conditional rendering',
        url: 'https://react.dev/learn/conditional-rendering',
      }
---

## Blocks become props {#slot-props}

A component with several content areas uses named blocks in Ember. The caller writes `<:header>...</:header>` and `<:body>...</:body>`, and the component places each one with `{{yield to="header"}}`.

React has no block syntax, so each area becomes a prop that holds JSX. The caller writes `header={<h2>Title</h2>}`, and the component renders `{header}` where Ember had `{{yield to="header"}}`. These are often called **slot props**. Because every slot is typed `ReactNode`, a slot can hold text, an element, a fragment with several elements, or nothing.

You can still use `children` for the main area and add slot props for the rest. Ember does not let you mix a default block with named blocks. React does, which is often the tidier choice.

## Optional slots {#presence}

`(has-block "footer")` lets a component skip the wrapper element when the caller gave no footer. In React you check the prop itself: `footer !== undefined && <footer>{footer}</footer>`. Mark the prop optional in its type, and you have the whole feature.

Compare against `undefined` rather than testing truthiness. A slot holding `0` or an empty string would otherwise vanish or print a stray `0`. [Conditionals](doc:conditionals) covers the pitfall in more detail.

## Slots that need data {#block-params}

A named block can receive values, as in `<:row as |item|>`. The React shape is a function prop: `row: (item: Item) => ReactNode`. The component calls it for each item, exactly like the `children` function in [composition](doc:composition#render-props). Reach for this only when the caller truly needs the child's data.

## Types and names {#types}

In the Glint signature, `Blocks: { header: []; body: []; footer?: [] }` lists the blocks, and `?` marks the optional one. The props type says the same with `header: ReactNode` and `footer?: ReactNode`. A required slot is a required prop, so TypeScript reports a caller that forgot it, as Glint reports a missing block.

Name slot props after the area: `header`, `footer`, `icon`, `actions`. Use a function type, and perhaps a `render` prefix, only when the slot receives data. Callers can then tell at a glance whether to pass an element or a function.

## When slots stop scaling {#scaling}

Slots suit a fixed set of areas. When the caller must supply a variable number of parts, such as tabs or menu items, or when the parts need to share state with the parent, props get clumsy. Use [compound components](doc:contextual-components) there. They are the React answer to yielding a hash of components.

## Code {#code}

### A dialog with three areas {#dialog}

Header and body are required, the footer is optional. The Ember component asks `has-block`; the React component checks the prop.

::pair{id=dialog title="Dialog with slots" ember="named-blocks/dialog.gts" ember-hbs="named-blocks/hbs/dialog.hbs+named-blocks/hbs/dialog.ts" react="named-blocks/Dialog.tsx"}

### Using the dialog {#confirm}

The caller fills each slot. Ember uses block tags; React uses props whose values are JSX.

::pair{id=confirm title="A confirmation dialog" ember="named-blocks/confirm-delete.gts" ember-hbs="named-blocks/hbs/confirm-delete.hbs+named-blocks/hbs/confirm-delete.ts" react="named-blocks/ConfirmDelete.tsx"}

Notice what the React caller no longer needs: there is no special tag syntax to remember, and a slot can be built in a variable and passed in. That makes it easy to share a footer between two dialogs.

:::gotchas

1. **Testing `footer && <footer>` with a slot that can be `0` or `''`** — the falsy value renders as text or hides a valid slot. Compare with `undefined` instead.
2. **Assuming a slot is lazy like a block** — React evaluates every prop expression when the parent renders, even if the child never shows it. Keep slot expressions cheap.
3. **Passing a slot an array without keys** — React warns and may mix up state. Give each element a stable `key`.
4. **Using both `children` and a `body` prop for the same area** — callers will not know which one wins. Pick one name per area.
5. **Making a slot optional by accident** — a missing `header` then renders nothing and raises no error. Leave required slots required in the props type.
   :::
