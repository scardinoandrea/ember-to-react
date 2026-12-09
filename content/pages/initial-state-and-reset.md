---
id: initial-state-and-reset
title: 'Args read once → state initialisers & reset'
summary: 'Args read once in the constructor become initial state, with a key or reset function to start over.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: '`@tracked` field from an arg',
      react: '`useState(initialText)`',
      strength: direct,
      anchor: read-once,
    }
  - {
      ember: 'later arg changes have no effect',
      react: 'later prop changes have no effect',
      strength: direct,
      anchor: read-once,
    }
  - {
      ember: 'reset action',
      react: 'setter called with the initial value',
      strength: direct,
      anchor: reset-fn,
    }
  - {
      ember: 'one-item `#each` keyed by id',
      react: '`key` prop',
      strength: partial,
      anchor: key-reset,
    }
keywords:
  ember: [constructor, args, initial value, tracked, reset, '@identity', each key]
  react: [useState, initial state, key, remount, reset state, defaultValue]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
    - {
        title: 'Ember Guides 6.12: Looping through lists',
        url: 'https://guides.emberjs.com/v6.12.0/components/looping-through-lists/',
      }
  react:
    - { title: 'React docs: useState', url: 'https://react.dev/reference/react/useState' }
    - {
        title: 'React docs: Preserving and resetting state',
        url: 'https://react.dev/learn/preserving-and-resetting-state',
      }
---

:::no-1to1
Both frameworks read an arg once when the state is created, and both ignore later changes to it. The gap is in how you start over. Ember has no built-in way to rebuild a component when an arg changes, so people force it with an `{{#each}}` trick. React has a first-class one. Closest approach: give the component a `key` that changes with the data, or write an explicit reset function.
:::

## Read once {#read-once}

In a Glimmer component, `@tracked draft = this.args.initialText` runs once, when the component is created. If the parent later passes a different `initialText`, the field keeps its old value. React's `useState(initialText)` behaves exactly the same: the argument only matters on the first render.

That surprises people on both sides. The state is yours after the first read. The prop or arg was only a seed. This is why the arg is named `initialText` and not `text`: the name tells the caller that changing it will not change the field.

## Reset with a function {#reset-fn}

To put the field back to its starting value, write it down: `this.draft = this.args.initialText` in Ember, `setDraft(initialText)` in React. This resets to the **current** seed, which may differ from the original one if the parent has changed it since.

## Reset with a key {#key-reset}

Sometimes you want a full restart when the underlying thing changes: a different note, a different user. In React, give the component a `key` tied to that identity: `<DraftEditor key={noteId} />`. When the key changes, React throws the old instance away and mounts a fresh one, and every `useState` starts again from its seed.

Ember has no `key` on components. The common workaround is an `{{#each (array id) key="@identity"}}` loop of one item, which rebuilds the inner component when `id` changes. It works, and it looks like a hack because it is one. In React the pattern is ordinary and documented.

## A third option, rarely needed {#adjust}

When only part of the state should react to a change, you cannot use a key, because it resets everything. The React docs describe a pattern for it: store the previous prop in state and, during render, compare it with the current one and call the setter if they differ. It is easy to get wrong, so reach for a `key` first and use this only when a restart would lose too much.

## Avoid the copy when you can {#avoid-copy}

If the child never edits the value locally, do not copy it at all. Read the prop directly. A copy only makes sense when the user can change it before saving. [Lifting state](doc:lifting-state) explains the alternative.

## Code {#code}

### A draft that can be reset {#draft}

The text starts from `initialText`. The reset button returns to it.

::pair{id=draft title="Draft editor" ember="initial-state-and-reset/draft-editor.gts" ember-hbs="initial-state-and-reset/hbs/draft-editor.hbs+initial-state-and-reset/hbs/draft-editor.ts" react="initial-state-and-reset/DraftEditor.tsx"}

### Starting over when the note changes {#switcher}

Switching notes rebuilds the editor, so the draft restarts from the new note's text.

::pair{id=switcher title="Switching between notes" ember="initial-state-and-reset/note-switcher.gts" ember-hbs="initial-state-and-reset/hbs/note-switcher.hbs+initial-state-and-reset/hbs/note-switcher.ts" react="initial-state-and-reset/NoteSwitcher.tsx"}

:::gotchas

1. **Expecting `useState(prop)` to follow the prop** — the state keeps the first value. Rename the prop `initialX`, reset with a `key`, or do not copy it.
2. **Syncing state from a prop in an effect** — it adds a render with stale data and flickers. Use a `key`, or derive the value.
3. **Using an unstable `key`, such as `Math.random()` or the array index** — the component remounts on every render or mixes up rows. Use a stable id.
4. **Forgetting that a key change resets everything below it** — child state is lost too. Put the key on the smallest component that should restart.
5. **Treating the reset button as a page reload** — it only restores this component's state, not its parent's.
   :::
