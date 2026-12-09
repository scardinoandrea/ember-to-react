# Page template

The three published pages are the template for every other page. Copy the one closest to your page's match strength:

| Match                                    | Copy this page                 | Opens with           |
| ---------------------------------------- | ------------------------------ | -------------------- |
| `direct`: one Ember idea, one React idea | `pages/tracked-to-usestate.md` | first H2             |
| `partial`: mostly maps, with a gap       | `pages/queries.md`             | `:::no-1to1` callout |
| `none`: no single counterpart            | `pages/tasks-overview.md`      | `:::no-1to1` callout |

`content:validate` enforces the hard rules below. The rest is review. (This file is ASCII-only for the Unicode lint: real pages write `->` as the arrow character and `--` as an em dash, as the three pages do.)

## Annotated skeleton

```md
---
id: tracked-to-usestate # frozen once published; = file name; [a-z0-9-]
title: '`@tracked` and getters -> `useState` & derived values' # Ember side first, then "->"; backticks for code
summary: 'One sentence, <= 160 chars, says what changes.' # shown under the H1, in search and in <meta description>
kind: concept # "guide" only for using-the-translator (no mapping/pair/match)
match: direct # direct | partial | none; partial/none need :::no-1to1
status: published # stub pages: status stub, no body
mapping: # 2-6 rows; each anchor must be an H2/H3 id in the body
  - {
      ember: '`@tracked` field',
      react: '`useState`',
      strength: direct,
      anchor: tracked-to-usestate,
    }
keywords: # search boosts; include the exact spellings people type
  ember: ['@tracked', tracked]
  react: [useState]
refs: # official docs only (guides.emberjs.com v6.12, react.dev, tanstack.com, ember-concurrency)
  ember: [{ title: 'Ember Guides 6.12: ...', url: 'https://guides.emberjs.com/v6.12.0/...' }]
  react: [{ title: 'React docs: ...', url: 'https://react.dev/...' }]
---

:::no-1to1
Partial/none only. 3-5 sentences: what Ember does, why React has no equivalent, "Closest approach: ...".
:::

## From `@tracked` to `useState` {#tracked-to-usestate}

Short prose (2-4 paragraphs per H2). Ember first, then React. Link other pages with [text](doc:page-id).

## Code {#code}

### A counter {#counter}

One sentence on what both sides do.

::pair{id=counter title="..." ember="dir/file.gts" ember-hbs="dir/hbs/file.hbs" react="dir/File.tsx"}

:::gotchas

1. **The mistake, in bold** -- why it bites, and the fix. 3-5 items.
   :::
```

## Code pairs

- Samples live in `samples/ember/src/<page-id>/` and `samples/react/src/<page-id>/` and are type-checked (`pnpm typecheck`). Never paste code into the Markdown.
- Same behaviour on both sides; same names (`count` / `setCount`) so a reviewer can line them up.
- Ember: `.gts` first. Optional variants: `ember-hbs` (`.hbs` + `.ts`), `ember-classic` (classic Ember Data API). ember-concurrency: async-arrow `task(async () => {})` only (EC 5).
- React: React 19 + TypeScript; optional `react-compiler` variant ("Without" is the default tab).
- Show only what matters with `// #region show` / `// #endregion`. Over 30 lines collapses behind "Show all N lines".

## Definition of done (per page)

- [ ] `pnpm content:validate`, `pnpm unicode:lint`, `pnpm typecheck` pass.
- [ ] Front matter complete; `summary` one sentence; `match` matches the mapping rows.
- [ ] 2-6 mapping rows, each linking to a real anchor.
- [ ] Partial/none: `:::no-1to1` with a "Closest approach".
- [ ] At least one `::pair`; both sides compile; same behaviour.
- [ ] `:::gotchas` with 3-5 items in "**mistake** -- fix" form.
- [ ] 2+ official refs per side where they exist; all links return 200.
- [ ] Prose is original (no copying from courses or docs), plain English, no "simply/just", no employer or internal names.
- [ ] Length: 600-1200 words of prose is the target; under that is OK if nothing is missing.
- [ ] Search check: the page's main Ember and React terms find it in the top 3.
- [ ] Looked at in both themes at 1280 and 390 px.
