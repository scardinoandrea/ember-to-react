---
id: styling
title: 'Classes, styles and CSS modules'
summary: 'The `class` attribute becomes `className`, inline styles become objects, and CSS Modules work out of the box in Vite.'
kind: concept
match: partial
status: published
mapping:
  - { ember: '`class` attribute', react: '`className` prop', strength: direct, anchor: classname }
  - {
      ember: 'conditional `class`',
      react: 'ternary or template literal',
      strength: direct,
      anchor: conditional-classes,
    }
  - { ember: '`style` string', react: '`style` object', strength: partial, anchor: inline }
  - { ember: 'scoped-CSS addon', react: 'CSS module import', strength: partial, anchor: modules }
  - {
      ember: '`...attributes` class merging',
      react: 'merge `className` yourself',
      strength: partial,
      anchor: merge,
    }
keywords:
  ember: [class, style, htmlSafe, css, scoped, 'ember-css-modules', 'ember-scoped-css', attributes]
  react: [className, style, 'css modules', 'module.css', vite, inline styles, clsx]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Component arguments and HTML attributes',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-arguments-and-html-attributes/',
      }
  react:
    - {
        title: 'React docs: Common components (className, style)',
        url: 'https://react.dev/reference/react-dom/components/common',
      }
    - {
        title: 'React docs: JavaScript in JSX with curly braces',
        url: 'https://react.dev/learn/javascript-in-jsx-with-curly-braces',
      }
---

:::no-1to1
Classes and inline styles map directly. The gap is scoping. Ember core ships no scoped CSS, so teams either write global stylesheets or add an addon that scopes class names. Vite supports CSS Modules without any plugin, so scoping is built into the React toolchain. Which Ember addon you used decides how much of your styling carries over. Closest approach: a `.module.css` file per component, imported as an object of class names.
:::

## `class` becomes `className` {#classname}

`class` is a reserved word in JavaScript, so JSX uses `className`: `<div className="bar info">`. The value is a plain space-separated string, exactly as in HTML. Everything else about class names carries over, including utility classes and a global stylesheet imported once at the top of your app. The other renamed attribute you will meet often is `for`, which becomes `htmlFor`; [JSX](doc:jsx) lists the differences.

## Conditional classes {#conditional-classes}

`class={{if @active "on"}}` and `class="bar {{@tone}}"` both rely on the template joining strings for you. In JSX the attribute takes a single expression, so you build the string. A template literal handles most cases: ``className={`bar ${tone}`}``. A ternary handles an optional class: `className={active ? 'on' : undefined}`; `undefined` leaves the attribute off. When there are many conditions, a small helper such as `clsx` keeps them readable.

## Inline styles are objects {#inline}

In Ember, `style` takes a string. To bind dynamic values you build the string and wrap it in `htmlSafe`, taking care that it never contains user input. React takes an object with camelCase keys: ``style={{ width: `${percent}%`, backgroundColor: color }}``. For most properties a plain number such as `width: 40` means pixels. There is no string to escape, so no cross-site scripting hazard. Keep inline styles for values computed at runtime, like a width computed from data, and leave everything else in CSS.

## CSS Modules {#modules}

Name a file `alert.module.css` and import it: `import styles from './alert.module.css'`. Each class becomes a property, `styles.alert`, whose value is a generated unique name. Two components can both define `.alert` without a clash.

Global CSS still has a place: a reset, fonts and theme variables (custom properties) fit well in one plain stylesheet that you import once in `main.tsx`. Component styles go in modules.

TypeScript needs a one-line declaration so that it knows what `*.module.css` imports are. The samples include one. Classes with a hyphen, such as `.main-title`, need bracket access, `styles['main-title']`, so most teams name module classes in camelCase.

## Merging classes from outside {#merge}

In Ember, `...attributes` merges a caller's `class` with the ones on the element. In React, if you spread `rest` after your own `className`, the caller's value replaces yours. Join the two yourself: ``className={`${styles.alert} ${className ?? ''}`}``. Do it once, in the component.

## Code {#code}

### An alert with a tone and a size {#alert}

The same alert on both sides, with a tone class and an optional compact class. The Ember side uses global class names. The React side imports a CSS Module and joins the names in a template literal. Inline styles are left out of the sample on purpose: prefer classes, and keep `style` for values that only exist at runtime.

::pair{id=alert title="Alert with tone and size classes" ember="styling/alert.gts" ember-hbs="styling/hbs/alert.hbs+styling/hbs/alert.ts" react="styling/Alert.tsx"}

:::gotchas

1. **Writing `class=` in JSX** — TypeScript flags it and React warns. Use `className`.
2. **Passing `style` a string** — React throws, because it expects an object. Write `style={{ width: '40%' }}` with camelCase property names.
3. **Importing a hyphenated module class with dot access** — `styles.main-title` is a syntax error. Use `styles['main-title']`, or name the class in camelCase.
4. **Spreading `rest` over your own `className`** — the caller's class replaces yours. Merge the two strings before you apply them.
5. **Importing a plain `.css` file from a component** — it becomes global and order-dependent. Use `.module.css` for styles that belong to one component.
   :::
