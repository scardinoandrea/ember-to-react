---
id: typing
title: 'Glint signatures → props types'
summary: 'A Glint `Signature` with Args, Blocks and Element becomes a props type, including `children`.'
kind: concept
match: direct
status: published
mapping:
  - { ember: '`Signature` `Args`', react: 'props interface', strength: direct, anchor: args-type }
  - {
      ember: '`Blocks` default block',
      react: '`children: ReactNode`',
      strength: direct,
      anchor: blocks-type,
    }
  - {
      ember: 'block params on `yield`',
      react: '`children` as a function',
      strength: partial,
      anchor: block-params,
    }
  - {
      ember: '`Element: HTMLElement`',
      react: '`ComponentProps<"section">`',
      strength: direct,
      anchor: element-type,
    }
keywords:
  ember: [Glint, Signature, Args, Blocks, Element, '@glint/template', typescript]
  react: [props type, ReactNode, children, ComponentProps, interface, typescript, render prop]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Component arguments and HTML attributes',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-arguments-and-html-attributes/',
      }
    - {
        title: 'Ember Guides 6.12: Block content',
        url: 'https://guides.emberjs.com/v6.12.0/components/block-content/',
      }
  react:
    - { title: 'React docs: Using TypeScript', url: 'https://react.dev/learn/typescript' }
    - {
        title: 'React docs: Passing props to a component',
        url: 'https://react.dev/learn/passing-props-to-a-component',
      }
---

## One signature, one props type {#args-type}

A Glint component describes its whole interface in a single `Signature` with three optional parts: `Args`, `Blocks` and `Element`. React has no single container for that. The same information is spread over one **props type**, which you write as an `interface` or `type` and attach to the function's first parameter.

`Args` maps almost line for line. `{ title: string; collapsed?: boolean }` is the same text in both worlds, and `?` still marks an optional value. What changes is where the other two parts go.

## Blocks become `children` {#blocks-type}

`Blocks: { default: [] }` says the component accepts a default block. In React that block is the `children` prop, and you type it as `ReactNode`: anything React can render, including strings, elements, arrays and `null`.

Mark it optional (`children?: ReactNode`) when the component also works without content. Named blocks work differently; see [named blocks](doc:named-blocks).

## Block params become a function {#block-params}

A block that receives values, `default: [item: string]`, has no direct twin. The nearest React shape is a function passed as `children`: `children: (item: string) => ReactNode`. The component calls it with each value and renders the result. This is a **render prop**.

Use it only when the parent really needs the child's data. If the parent already has the values, pass elements instead.

## Element becomes ComponentProps {#element-type}

`Element: HTMLElement` types what `...attributes` lands on. In React you extend the props of the element you wrap with `ComponentProps<'section'>`, then add your own props. That gives callers every valid attribute, and `ref`, which is an ordinary prop in React 19.

## Generics and component-typed props {#generics}

A Glint signature can take a type parameter, `Signature<T>`, so a list can yield items of any type. React does the same with a generic function: `function List<T>(props: ListProps<T>)`. TypeScript infers `T` from the `items` you pass, so `children` gets the right item type without annotations at the call site.

A prop that holds a component is typed `ComponentLike` in Glint and `ComponentType` in React. If you only need to render something, a `ReactNode` is simpler: the parent builds the element, and the child places it. [Composition](doc:composition) shows both.

## Reusing parts of the type {#reuse}

You can pull one piece out of a signature with `Signature['Args']['title']`. The React version is `PanelProps['title']`, so a wrapper component can reuse the type instead of repeating it. Export the props type only when other files need it. Most components keep it private, next to the function.

## Code {#code}

### A panel with children and attributes {#panel}

The signature on the left and the props type on the right say the same thing. One wrinkle: the wrapped element already has a `title` attribute, so React needs `Omit` to replace it with a required `string`.

::pair{id=panel title="Panel" ember="typing/panel.gts" ember-hbs="typing/hbs/panel.hbs+typing/hbs/panel.ts" react="typing/Panel.tsx"}

### A list with block params {#list}

The Ember list yields each item to its block. The React list calls `children(item)` for each one. At the call site, the block parameter `|item|` becomes the argument of an arrow function: `{(item) => <strong>{item}</strong>}` between the tags.

::pair{id=list title="List that yields each item" ember="typing/list.gts" ember-hbs="typing/hbs/list.hbs+typing/hbs/list.ts" react="typing/List.tsx"}

In both cases the compiler checks the block against the signature. A caller that treats `item` as a number gets an error, not a surprise at runtime.

:::gotchas

1. **Typing `children` as `JSX.Element`** — strings, numbers and `null` stop compiling. Use `ReactNode`.
2. **Intersecting `ComponentProps<'section'>` with your own `title`** — the types clash. Wrap it in `Omit<..., 'title'>` first.
3. **Reaching for `React.FC`** — it adds nothing a plain typed function does not. Annotate the props parameter instead.
4. **Using the index as `key` in a render-prop list** — reordering mixes up state. Key by a stable id, as `{{#each}}` with `key=` does.
5. **Leaving `children` optional on a component that needs content** — an empty panel renders silently. Make it required (`children: ReactNode`) so callers get an error.
   :::
