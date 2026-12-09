---
id: portals
title: '`{{in-element}}` → portals'
summary: '`{{in-element}}` becomes `createPortal`: render children into a DOM node outside the parent.'
kind: concept
match: direct
status: published
mapping:
  - {
      ember: '`{{#in-element this.target}}`',
      react: '`createPortal(children, node)`',
      strength: direct,
      anchor: portal,
    }
  - {
      ember: 'a destination element in the page',
      react: 'a DOM node you look up',
      strength: direct,
      anchor: destination,
    }
  - { ember: '`{{yield}}` inside the block', react: '`children`', strength: direct, anchor: portal }
  - {
      ember: 'events and data inside the block',
      react: 'bubble through the React tree',
      strength: partial,
      anchor: behaviour,
    }
keywords:
  ember: [in-element, '{{in-element}}', insertBefore, modal, wormhole, ember-wormhole, destination]
  react: [createPortal, portal, modal, tooltip, react-dom, overlay, document.body]
refs:
  ember:
    - {
        title: 'Ember API 6.12: in-element helper',
        url: 'https://api.emberjs.com/ember/6.12/classes/Ember.Templates.helpers/methods/in-element?anchor=in-element',
      }
  react:
    - {
        title: 'React docs: createPortal',
        url: 'https://react.dev/reference/react-dom/createPortal',
      }
    - {
        title: 'React docs: Manipulating the DOM with Refs',
        url: 'https://react.dev/learn/manipulating-the-dom-with-refs',
      }
---

## One idea, one call {#portal}

In Ember you render a block somewhere else in the page with `{{#in-element destination}}`. In React the same idea is `createPortal(children, destinationNode)` from `react-dom`. You pass what to render and the DOM node to render it into, and React puts it there.

The mapping is close to one to one. The Ember `{{yield}}` becomes the `children` prop. Modals, menus and tooltips use portals for the same reasons on both sides: to escape a parent that clips content with `overflow: hidden`, or one that creates its own stacking context.

## The destination {#destination}

Both versions need a node to render into. A common setup is an empty element, such as `<div id="modal-root">`, next to your app root in `index.html`. In Ember you look it up in a getter and guard against it being missing, because `{{in-element}}` needs a real element. In React you do the same lookup and return `null` if it is absent.

React also accepts `document.body` as a destination. A dedicated root keeps overlays easy to style and test.

## Code {#code}

### A modal rendered elsewhere {#modal}

::pair{id=modal title="Modal in a portal" ember="portals/modal.gts" ember-hbs="portals/hbs/modal.hbs+portals/hbs/modal.ts" react="portals/Modal.tsx"}

## What stays connected {#behaviour}

A portal changes where the DOM goes, not where the component sits in the React tree. Two things follow, and the second one differs from what you may expect.

- **Context** still reaches the portalled content from the parent's providers.
- **Events** bubble through the React tree, so a click inside the modal reaches an `onClick` on the component that rendered it, even though the DOM nodes are elsewhere.

Plain DOM listeners attached higher up in the page do not see these events through the React tree. They follow the real DOM.

## Where portals earn their keep {#uses}

Three jobs account for nearly every portal. **Modals and dialogs** need to sit above everything and ignore their parent's clipping. **Menus and popovers** often live inside a scrolling container that would cut them off. **Toasts** belong to the app, not to whichever component triggered them. In all three the logic stays with the component that owns the state, and only the DOM moves. The same reasoning led Ember teams to `{{in-element}}` or an addon such as ember-wormhole.

## Keyboard and screen readers {#a11y}

A portal moves markup, not behaviour. Give the container `role="dialog"` and a label, as the sample does, and make sure Escape closes it. Everything behind a modal should stop receiving focus, which the `<dialog>` element handles when opened with `showModal()`. Test with the keyboard before trusting a custom modal.

## Prerendering {#prerendering}

`createPortal` needs a DOM node, and `document` does not exist when a page renders on a server or at build time. The sample reads it during render, which is safe for a modal that opens after a click. For anything shown on first load, look the node up in an effect and render the portal after mount.

## Styling across the boundary {#styling}

The portalled DOM is no longer inside its parent, so selectors such as `.card .modal` stop matching, and inherited properties like `font-family` or custom properties set on the parent no longer reach it. Style the portalled element on its own, using a class, and set theme variables on a high element like `:root`. If your page defines a [theme](doc:context), apply it where the portal root can see it.

:::gotchas

1. **Looking up the destination during a server render** — `document` is undefined there, and the page fails to prerender. Look the node up in an effect and portal after mount.
2. **Assuming the portal's DOM position decides event flow** — React events follow the component tree. A parent's `onClick` can fire for clicks inside the modal.
3. **Forgetting focus and keyboard handling** — moving DOM does not move focus or trap it. Focus the dialog on open and restore focus on close, as in [Focus management](doc:focus).
4. **Rendering into an element React owns** — React may replace its children on the next render. Portal into an empty node that React does not manage.
5. **Keeping a missing destination silent** — the modal never appears and nothing explains why. Return `null` deliberately, or throw a clear error in development.
   :::
