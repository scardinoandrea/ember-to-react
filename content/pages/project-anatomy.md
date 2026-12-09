---
id: project-anatomy
title: 'From ember-cli folders to explicit imports'
summary: 'Convention-based resolution becomes explicit imports, a Vite entry point and folders you choose yourself.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'resolver and `app/` naming',
      react: 'explicit `import`',
      strength: partial,
      anchor: imports,
    }
  - {
      ember: '`app/app.ts` boot',
      react: '`main.tsx` with `createRoot`',
      strength: partial,
      anchor: entry,
    }
  - {
      ember: '`config/environment.js`',
      react: '`import.meta.env`',
      strength: partial,
      anchor: config,
    }
  - { ember: '`ember-cli-build.js`', react: '`vite.config.ts`', strength: partial, anchor: config }
  - {
      ember: '`app/components`, `app/routes`',
      react: 'folders you choose',
      strength: none,
      anchor: folders,
    }
keywords:
  ember:
    [
      ember-cli,
      resolver,
      'app/app.ts',
      'config/environment',
      'ember-cli-build',
      'app/components',
      initializer,
    ]
  react: [vite, import, export, main.tsx, createRoot, 'import.meta.env', 'vite.config', folders]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Anatomy of an Ember app',
        url: 'https://guides.emberjs.com/v6.12.0/getting-started/anatomy-of-an-ember-app/',
      }
    - {
        title: 'Ember Guides 6.12: Template tag format',
        url: 'https://guides.emberjs.com/v6.12.0/components/template-tag-format/',
      }
  react:
    - {
        title: 'React docs: Importing and exporting components',
        url: 'https://react.dev/learn/importing-and-exporting-components',
      }
    - {
        title: 'React docs: createRoot',
        url: 'https://react.dev/reference/react-dom/client/createRoot',
      }
    - {
        title: 'React docs: Build a React app from scratch',
        url: 'https://react.dev/learn/build-a-react-app-from-scratch',
      }
---

:::no-1to1
Ember finds code by convention: the resolver turns a name in a template into a file under `app/`, and ember-cli wires up the build. React has no resolver. Every dependency is an import, the entry point is a file you write, and the folder layout is your decision. You type more and rely on less magic. Closest approach: one explicit import per dependency, with a Vite entry file in place of `app/app.ts`.
:::

## Imports replace the resolver {#imports}

In a `.hbs` template, `<UserBadge />` works because the resolver looks for `app/components/user-badge`. Nothing in the file says where it came from. In a `.gts` file you already import components, so the habit is half-formed: `import UserBadge from './user-badge.gts'`.

React works the same way as the `.gts` version, always. A component is a function, you export it, and every file that uses it imports it. If you forget, TypeScript reports an unknown name instead of the app failing at runtime. File names carry no meaning to React; `UserBadge.tsx` is a convention, not a rule.

Ember files default-export one class each. React code may use default or named exports; the samples here use named exports, because editors can rename and auto-import them reliably. In a Vite project you leave the file extension off the import path, so `./UserBadge` finds `UserBadge.tsx`.

## One entry point you write {#entry}

An Ember app boots from `app/app.ts`, with the resolver and initializers set up around it. A Vite project starts from an `index.html` that loads `src/main.tsx`. That file calls `createRoot` on a DOM node and renders your top component into it.

This is where app-wide setup goes: the query client provider, the router provider, any context providers. The jobs of services and [initializers](doc:initializers) end up here as providers, or as plain modules. [Context](doc:context) covers the pattern.

## Config and build {#config}

`config/environment.js` becomes environment variables. Vite exposes the ones whose names start with `VITE_` as `import.meta.env.VITE_NAME`, typed through a declaration file. Anything without the prefix stays on the build machine.

`ember-cli-build.js` and its addon list become `vite.config.ts` and its plugins: React support, and the React Compiler if you adopt it, are both configured there. There is no addon discovery. If a plugin is not listed, it does not run.

## Folders you choose {#folders}

Nothing in React asks for `app/components`, `app/routes` or `app/helpers`. Many teams keep a file next to what belongs to it: a component, its CSS module, its hook and its test in one folder per feature. If you use file-based routes with TanStack Router, a `routes` folder is the router plugin's convention, covered in [the route tree](doc:route-tree).

Pick a layout early and write it down. With no resolver, nobody will enforce it for you.

## Code {#code}

### The same page, wired two ways {#profile-page}

A page that shows a user badge. The `.gts` tab imports the badge. The `.hbs` tab relies on the resolver. The React version looks like the `.gts` one.

::pair{id=profile-page title="A page that uses a badge" ember="project-anatomy/profile-page.gts" ember-hbs="project-anatomy/hbs/profile-page.hbs+project-anatomy/hbs/profile-page.ts" react="project-anatomy/ProfilePage.tsx"}

:::gotchas

1. **Expecting `<UserBadge />` to resolve by name** — React sees an undefined identifier and TypeScript errors. Import the component from its file.
2. **Reading any `process.env` value in browser code** — Vite exposes only `VITE_`-prefixed variables, and anything with that prefix ships to every visitor. Never put secrets there.
3. **Importing with the wrong letter case** — macOS and Windows usually ignore case, Linux CI does not. Match the file name exactly, or the build breaks only in CI.
4. **Adding barrel `index.ts` files everywhere** — they invite circular imports and slow rebuilds. Import from the file that defines the thing.
5. **Looking for `app/` conventions to organise code** — none exist, so folders drift. Choose a layout, document it, and review against it.
   :::
