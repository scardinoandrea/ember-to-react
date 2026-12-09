---
id: conditionals
title: '`{{#if}}` / `{{unless}}` → conditionals'
summary: 'Template conditionals become `&&`, ternaries and early returns in plain JavaScript.'
kind: concept
match: direct
status: published
mapping:
  - { ember: '`{{#if}}` block', react: 'short-circuit and', strength: direct, anchor: and }
  - {
      ember: '`{{if a "x" "y"}}`, `{{else}}`',
      react: 'ternary expression',
      strength: direct,
      anchor: ternary,
    }
  - {
      ember: '`{{else if}}`',
      react: '`if` / `else if` before `return`',
      strength: direct,
      anchor: chain,
    }
  - { ember: '`{{unless}}`', react: 'negated condition', strength: direct, anchor: negation }
  - {
      ember: '`{{#if}}` around a whole template',
      react: 'early `return null`',
      strength: direct,
      anchor: early-return,
    }
keywords:
  ember: [if, unless, else, 'else if', conditional, truthy, falsy, 'if helper']
  react: [conditional rendering, ternary, '&&', 'early return', 'return null', truthy, falsy]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Conditional content',
        url: 'https://guides.emberjs.com/v6.12.0/components/conditional-content/',
      }
  react:
    - {
        title: 'React docs: Conditional rendering',
        url: 'https://react.dev/learn/conditional-rendering',
      }
    - {
        title: 'React docs: Rules of Hooks',
        url: 'https://react.dev/reference/rules/rules-of-hooks',
      }
---

## `&&` shows one branch {#and}

`{{#if this.isOpen}}...{{/if}}` becomes `{isOpen && <Panel />}`. If the left side is truthy, React renders the right side. If it is falsy, the expression produces `false`, `null` or `undefined`, and React renders nothing for those.

The left side decides everything, so make it a real boolean when you can. The truthiness section below explains why.

TypeScript helps here. After `user && ...`, the compiler knows `user` is defined on the right of the `&&`, so you can read `user.name` safely. Wrap multi-line JSX on the right in parentheses to keep it readable.

## A ternary picks one of two {#ternary}

`{{if this.isOpen "Close" "Open"}}` and the block form with `{{else}}` both become `{isOpen ? 'Close' : 'Open'}`. The branches can be strings, numbers or whole elements. A ternary is an expression, so it fits anywhere inside braces, including inside an attribute.

### Else-if chains {#chain}

`{{else if}}` has no operator form that reads well. Nested ternaries become hard to follow after two levels, so compute the result before the `return`: declare a variable, set it in an `if` / `else if` chain, and render the variable. The Inbox example below does exactly this.

### `unless` {#negation}

`{{#unless this.loading}}` is `{!loading && <Refresh />}`. There is no `unless` keyword in JavaScript. Ember lets `{{unless}}` take an `{{else}}` branch, but that reads badly in either language. When you need both branches, flip the condition and use a ternary.

### Return early {#early-return}

If a whole component hides itself, return `null` at the top: `if (count <= 0) return null;`. That is the same as wrapping a template in one `{{#if}}`, and it keeps the main markup unindented.

## Many branches {#many-branches}

Comparisons that need a helper in Ember, such as `(eq this.status "done")` from a helper addon, are plain `status === 'done'` in JavaScript. For more than three or four cases, a lookup object reads better than a long chain: `const labels = { open: 'Open', done: 'Done' }`, then `labels[status]`. A `switch` inside a small function works too. Both keep the markup free of branching, and both are easy to type-check.

Conditional attributes follow the same rules. `class={{if @active "on"}}` becomes `className={active ? 'on' : undefined}`; passing `undefined` leaves the attribute off.

## Truthiness is not the same {#truthiness}

Ember's `{{#if}}` treats an empty array as false. JavaScript does not: `[]` is truthy. So `{{#if this.items}}` must become `items.length > 0`. Zero is falsy in both languages, but React has an extra trap. The expression `{count && <Badge />}` produces `0` when `count` is zero, and React prints the number. Compare explicitly, as in `count > 0 && ...`, or use a ternary that returns `null`.

## Code {#code}

### Loading, empty and filled states {#inbox}

Both versions show a loading message, a count or an empty message, hide the button while loading, and label the filter. React uses a variable for the chain, `&&` for the button and a ternary for the label.

::pair{id=inbox title="Inbox states" ember="conditionals/inbox.gts" ember-hbs="conditionals/hbs/inbox.hbs+conditionals/hbs/inbox.ts" react="conditionals/Inbox.tsx"}

### Hiding a whole component {#badge}

A badge that disappears at zero. Ember wraps the markup in `{{#if}}`; React returns `null` before building any markup.

::pair{id=badge title="A badge that hides at zero" ember="conditionals/badge.gts" ember-hbs="conditionals/hbs/badge.hbs+conditionals/hbs/badge.ts" react="conditionals/Badge.tsx"}

:::gotchas

1. **Writing `{{#if this.items}}` on an array** — Ember treats `[]` as false, JavaScript does not. Test `items.length > 0` explicitly.
2. **Writing `{count && <Badge />}`** — a count of zero renders the number `0`. Use `count > 0 &&` or a ternary.
3. **Nesting ternaries for else-if chains** — they become unreadable fast. Compute a variable with `if` / `else if` before the `return`.
4. **Returning early above a hook** — React throws an error about hook order. Call every hook first, then return early.
5. **Reading `user.name` when `user` may be undefined** — templates quietly print nothing, but JavaScript throws. Guard first, or write `user?.name`.
   :::
