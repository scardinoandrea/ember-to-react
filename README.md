# ember-to-react

Learn React 19 + TypeScript + TanStack Query/Router by mapping each concept to what you already
know from Ember Octane (6.12), side by side.

- **Docs site:** https://scardinoandrea.github.io/ember-to-react/ (not published yet)
- **Claude plugin:** `/ember-to-react:translate` translates small snippets in both directions
  and explains the result with links back to the docs (pre-release).

## Status

Pre-release. The site shell, content and plugin are being built in phases.

## Repository layout

| Path            | What it is                                                      |
| --------------- | --------------------------------------------------------------- |
| `site/`         | The docs site (React, TanStack Router, prerendered static HTML) |
| `content/`      | Page sources (Markdown + frontmatter) and navigation            |
| `samples/`      | Type-checked React and Ember code shown on the pages            |
| `tools/content` | Content pipeline and validators                                 |

## Develop

```sh
pnpm install --frozen-lockfile
pnpm ci:all
```

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
