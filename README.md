<p align="center">
  <img src="docs/readme/banner-paper.svg#gh-light-mode-only" width="960" alt="ember-to-react: learn React 19, TypeScript and TanStack from what you already know in Ember Octane, side by side.">
  <img src="docs/readme/banner-rock.svg#gh-dark-mode-only" width="960" alt="ember-to-react: learn React 19, TypeScript and TanStack from what you already know in Ember Octane, side by side.">
</p>

<p align="center">
  <a href="https://scardinoandrea.github.io/ember-to-react/"><b>Read the docs</b></a>
  &nbsp;·&nbsp;
  <a href="https://scardinoandrea.github.io/ember-to-react/translator/"><b>Translator plugin</b></a>
  &nbsp;·&nbsp;
  <a href="https://scardinoandrea.github.io/ember-to-react/about/">About &amp; privacy</a>
</p>

---

## ✏️ What this is

You already know Ember Octane 6.12. This site teaches React 19 + TypeScript + TanStack
Query/Router by putting each concept next to the Ember version you know, with a stamp that says
how close the match is: **= Direct**, **≈ Partial** or **≠ None**.

|                      | Ember Octane                      | React 19                                   |
| -------------------- | --------------------------------- | ------------------------------------------ |
| Local state          | `@tracked count = 0;`             | `const [count, setCount] = useState(0);`   |
| Derived value        | `get double() { … }`              | `const double = count * 2;`                |
| Shared logic         | `@service cart`                   | `useCart()` (context + hook)               |
| Load data for a page | `model()` on a route + Ember Data | route `loader` + TanStack Query            |
| Async with cancel    | ember-concurrency `task`          | `useQuery` / `useMutation` + `AbortSignal` |

## 📓 Inside the notebook

**67 pages in 13 sections**, all prerendered static HTML with built-in search:

1. Start here
2. Templates → JSX
3. Components, args & blocks
4. State & reactivity
5. Forms & inputs
6. Modifiers, lifecycle & the DOM
7. Services & shared logic
8. Data: Ember Data → TanStack Query
9. Routing: Ember Router → TanStack Router
10. Async tasks (ember-concurrency)
11. Loading, Suspense & errors
12. Performance
13. Reference (using the translator, examples, glossary)

Light **Paper** theme by default, dark **Rock** theme one click away. No analytics, nothing to sign
up for, no third-party requests.

## 🔁 The translator plugin

A Claude Code plugin with one command. Paste one Ember snippet and get the React version, or
the other way round, plus 3-6 short reasons that link back to the docs.

```text
/plugin marketplace add scardinoandrea/ember-to-react
/plugin install ember-to-react@ember-to-react
```

```text
/ember-to-react:translate
<paste one component, hook, route or task here>
```

It runs only when you type the command, removes shell, web and file-write tools for that turn,
and links only to pages of this site. Full details, privacy notes and honest limits are in
[plugin/README.md](plugin/README.md).

## 🚧 Status

- **Docs site:** live at https://scardinoandrea.github.io/ember-to-react/
- **Plugin:** pre-release `0.0.0`. Behaviour may change before `1.0.0`.
- **Before 1.0.0:** final content review, golden-set eval sign-off and a few accessibility fixes.

## 🗂️ Repository layout

| Path              | What it is                                                         |
| ----------------- | ------------------------------------------------------------------ |
| `site/`           | The docs site (React 19, TanStack Router, prerendered static HTML) |
| `content/`        | Page sources (Markdown + a closed set of directives) and the nav   |
| `samples/`        | Type-checked Ember and React code shown on the pages               |
| `plugin/`         | The `/ember-to-react:translate` Claude Code plugin (skill only)    |
| `.claude-plugin/` | Marketplace manifest for the plugin                                |
| `golden/`         | Golden translation cases, eval graders and release reviews         |
| `tools/content`   | Content pipeline, validators and release checks                    |
| `docs/readme/`    | Images used by this README                                         |

## 🛠️ Develop

Needs Node 24 and pnpm 12.

```sh
pnpm install --frozen-lockfile
pnpm ci:all          # lint, typecheck, content checks, plugin lock, docs index, unit tests
```

| Script                 | What it does                                              |
| ---------------------- | --------------------------------------------------------- |
| `pnpm site:build`      | Build and prerender the site                              |
| `pnpm e2e`             | Playwright end-to-end and accessibility tests             |
| `pnpm budget`          | Check gzip byte budgets on the built site                 |
| `pnpm content:build`   | Rebuild the generated content and the plugin's docs index |
| `pnpm golden:evals`    | Generate the plugin eval suite from `golden/`             |
| `pnpm golden:review`   | Write the release review sheet for the plugin version     |
| `pnpm gha:lint`        | Lint GitHub workflows (actionlint + zizmor)               |
| `pnpm verify:deployed` | Check every docs link the plugin uses on the live site    |

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## 📄 License

[MIT](LICENSE). Fonts are under the SIL Open Font License (see `site/public/assets/fonts/`).
