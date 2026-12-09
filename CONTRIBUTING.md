# Contributing

Thanks for your interest. This project is maintained by one person, so issues are the best way
to help: use the **Content mistake** or **Bad translation** forms.

## Rules for any contribution

- **Original work only.** Write prose and examples yourself. Do not copy from courses, books,
  paid material or other sites. Link to the official docs instead.
- **No company code or names.** Never paste code from your employer or a private project, and
  do not mention employers, clients or internal tools anywhere: code, content, comments or
  commit messages.
- **No secrets.** No API keys, tokens or credentials, ever.

## Local setup

Requirements: Node 24 (see `.nvmrc`) and pnpm (version pinned in `package.json`).

```sh
pnpm install --frozen-lockfile
pnpm ci:all
```

`pnpm ci:all` runs lint, type-checking (including the Ember samples via Glint), content
validation, the Unicode lint, the plugin capability lock and the unit tests.

## Content format

Pages live in `content/pages/*.md`: Markdown with frontmatter and a small, closed set of
directives. Raw HTML and MDX are not allowed; `pnpm content:validate` explains any problem it
finds. Code shown on a page comes from `samples/`, where it is type-checked.
