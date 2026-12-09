---
id: focus
title: 'Focus management'
summary: 'Focus modifiers become refs and effects, with `flushSync` when focus must follow a state update.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'autofocus modifier',
      react: 'ref + effect, or `autoFocus`',
      strength: partial,
      anchor: on-mount,
    }
  - {
      ember: "`schedule('afterRender')` then `focus()`",
      react: '`flushSync` then `focus()`',
      strength: partial,
      anchor: after-update,
    }
  - { ember: 'element looked up by id', react: '`useRef`', strength: partial, anchor: after-update }
  - {
      ember: 'return focus on close',
      react: 'save the opener in a ref',
      strength: partial,
      anchor: restore,
    }
keywords:
  ember: [focus, autofocus, modifier, did-insert, schedule, afterRender, element.focus]
  react: [focus, autoFocus, useRef, flushSync, useEffect, ref.current.focus, accessibility]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Template lifecycle, DOM, and modifiers',
        url: 'https://guides.emberjs.com/v6.12.0/components/template-lifecycle-dom-and-modifiers/',
      }
  react:
    - {
        title: 'React docs: Manipulating the DOM with Refs',
        url: 'https://react.dev/learn/manipulating-the-dom-with-refs',
      }
    - { title: 'React docs: flushSync', url: 'https://react.dev/reference/react-dom/flushSync' }
    - { title: 'React docs: useRef', url: 'https://react.dev/reference/react/useRef' }
---

:::no-1to1
Ember has no built-in focus tool either, so most apps carry a small modifier that calls `focus()` when an element appears. React is the same: focus is a DOM call, made through a ref. The difference is timing. React batches state updates, so the element you want to focus may not exist yet when your handler runs. Closest approach: a ref plus `focus()`, with `flushSync` or an effect to wait for the render.
:::

## Focusing when something appears {#on-mount}

The usual Ember answer is an `{{autofocus}}` modifier, or `{{did-insert}}` with a function that calls `element.focus()`. In React, hold the node in a ref and call `ref.current.focus()` from an effect, which runs after the element is in the DOM.

React also has an `autoFocus` prop that focuses on mount. It works, but the accessibility lint rules warn about it: moving focus without the user asking can disorient screen reader users. Use it for things like a dialog's first field, not for ordinary pages.

## Focusing after a state change {#after-update}

Say a button reveals an input, and you want focus to land in it. In Ember, setting tracked state and then calling `schedule('afterRender', ...)` runs your code once the template has updated.

In React, `setOpen(true)` only queues a render. When the next line runs, the input is not in the DOM and `inputRef.current` is `null`. `flushSync` renders the update right away, so the ref is filled by the time it returns. An effect that watches `open` is the alternative.

## Code {#code}

### Reveal an input and focus it {#reply}

::pair{id=reply title="Reply box" ember="focus/reply-box.gts" ember-hbs="focus/hbs/reply-box.hbs+focus/hbs/reply-box.ts" react="focus/ReplyBox.tsx"}

The Ember version finds the input by id inside `schedule`. A modifier on the input is the more common Ember style and covered in [Modifiers → refs](doc:modifiers-to-refs).

## Moving focus on navigation {#navigation}

Single-page apps do not reload, so a screen reader user gets no hint that the page changed. When a route changes, move focus to the new page's heading, or to a container with `tabIndex={-1}` so it can receive focus without joining the tab order. In Ember you may have solved this with an addon or a modifier on the route template. In React, a ref on the heading and an effect keyed on the route does the same.

## Testing focus {#testing}

Focus bugs only show up with a keyboard, so test them that way. Tab through the screen, open and close dialogs, and watch where focus lands. Automated checks can assert `document.activeElement` after an action. Component tests that skip a real browser may not model focus fully, so keep one end-to-end check for the important flows.

## Giving focus back {#restore}

When a dialog closes, focus should return to the control that opened it. Save `document.activeElement` in a ref when you open, and call `focus()` on it from the close handler or the effect cleanup. This matters most for [portals](doc:portals), where the dialog lives far from its opener.

## Native elements do part of the job {#native}

Before writing any focus code, check whether the platform already does it. The `<dialog>` element focuses its first control when opened with `showModal()` and restores focus when closed. A skip link is a plain anchor to an element with an id, and needs no script. Every line of focus code you do not write is a line that cannot steal focus at the wrong moment.

:::gotchas

1. **Calling `focus()` straight after `setState`** — the ref is still `null` because React has not rendered yet. Wrap the update in `flushSync`, or focus from an effect.
2. **Reaching for `flushSync` everywhere** — it forces a synchronous render and hurts performance. Use it only when code must read the DOM right after an update.
3. **Using `autoFocus` on every field** — it steals focus on load and breaks screen reader flow. Reserve it for the one place a user expects it.
4. **Forgetting to restore focus on close** — keyboard users land at the top of the page. Remember the opener and focus it again.
5. **Focusing in an effect with no dependencies** — it re-focuses on every render and fights the user. List what should trigger it.
   :::
