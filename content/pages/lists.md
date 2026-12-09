---
id: lists
title: '`{{#each}}` → lists and keys'
summary: '`{{#each}}` becomes `.map()` with a stable `key`; the `{{else}}` branch becomes an explicit empty check.'
kind: concept
match: direct
status: published
mapping:
  - { ember: '`{{#each}}` block', react: '`.map()` call', strength: direct, anchor: map }
  - { ember: '`key` option', react: '`key` prop', strength: direct, anchor: keys }
  - { ember: '`{{else}}` branch', react: 'explicit length check', strength: direct, anchor: empty }
  - { ember: 'block params', react: 'callback arguments', strength: direct, anchor: index }
  - {
      ember: '`{{#each-in obj}}`',
      react: '`Object.entries(obj).map`',
      strength: partial,
      anchor: each-in,
    }
keywords:
  ember: [each, each-in, key, '@identity', else, loop, iterate, 'looping through lists']
  react: [map, key, list, 'Object.entries', index, rendering lists, toSorted]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Looping through lists',
        url: 'https://guides.emberjs.com/v6.12.0/components/looping-through-lists/',
      }
  react:
    - { title: 'React docs: Rendering lists', url: 'https://react.dev/learn/rendering-lists' }
    - {
        title: 'React docs: Preserving and resetting state',
        url: 'https://react.dev/learn/preserving-and-resetting-state',
      }
---

## `{{#each}}` becomes `.map()` {#map}

`{{#each this.tasks as |task|}}<li>{{task.title}}</li>{{/each}}` is `tasks.map((task) => <li>{task.title}</li>)` in JSX. The array method returns an array of elements, and React renders an array of elements as a list. Nothing else is needed: no helper, no block syntax, and the callback can hold any code you like.

Because `.map()` is ordinary JavaScript, you can chain other array methods first: `tasks.filter(...).map(...)`. To sort, copy before you sort, because `sort()` changes the original array.

`.map()` exists only on arrays, so a `Set` or a `Map` needs converting first, for example `[...set].map(...)`. For lists with thousands of rows, rendering all of them is slow in both frameworks; [windowing](doc:windowing) covers the fix.

## Every item needs a key {#keys}

`{{#each}}` identifies items by their object identity unless you pass `key="id"`. React has no default. You give each element a `key` prop whose value is unique among its siblings and stays with the same item: `<li key={task.id}>`. React uses the key to tell which element is which when the list changes.

The key is not a prop. The component never receives it, so pass the id again under another name if the child needs it. Without keys React falls back to the position in the array and warns, which looks fine until items are removed or reordered. Then each element keeps the state of whatever used to be at its position, and a typed-in input shows the wrong text. The React docs page on preserving and resetting state, linked below, explains the mechanism.

## The empty case {#empty}

`{{else}}` on `{{#each}}` renders when the list is empty. JSX has no such branch, so check the length yourself: `tasks.length === 0 && <li>No tasks</li>`, placed before or after the map. For an empty array, `.map()` returns nothing, so both lines can sit side by side. If the list is the whole component, an early `return` with the empty message keeps the main markup flat. See [conditionals](doc:conditionals) for the `0` trap, which applies to `items.length && ...` as well.

## Index and objects {#index}

`as |task index|` gives you a zero-based index. In React it is the callback's second argument: `tasks.map((task, index) => ...)`. Use it for display, not as the key, unless the list never changes order.

### Iterating an object {#each-in}

`{{#each-in this.counts as |name total|}}` walks an object's keys. The JavaScript way is `Object.entries(counts).map(([name, total]) => ...)`, with `name` as the key.

## Code {#code}

### A static list with an empty state {#task-list}

::pair{id=task-list title="Task list with an empty message" ember="lists/task-list.gts" ember-hbs="lists/hbs/task-list.hbs+lists/hbs/task-list.ts" react="lists/TaskList.tsx"}

### Removing items {#removable-list}

Removing an item shows why keys matter. The Ember side passes the id with `fn`; React uses an arrow function. Both replace the array instead of changing it.

::pair{id=removable-list title="A list with remove buttons" ember="lists/removable-list.gts" ember-hbs="lists/hbs/removable-list.hbs+lists/hbs/removable-list.ts" react="lists/RemovableList.tsx"}

:::gotchas

1. **Leaving out `key`** — React warns and falls back to array position, so state sticks to the wrong rows after a removal. Add `key={item.id}`.
2. **Using the array index as the key on a changing list** — rows keep the wrong input text and focus after reordering. Use a stable id from the data.
3. **Creating keys during render with `Math.random()`** — every render makes new keys, so every row is rebuilt. Generate the id once, when the item is created.
4. **Reading `props.key` in the child** — it is never passed down. Send the id in a separate prop.
5. **Calling `items.sort()` on state or props** — it mutates the original array. Copy first with `[...items].sort()`, or use `toSorted()`.
6. **Missing the `{{else}}` branch** — an empty list renders nothing, with no message. Add an explicit empty check.
   :::
