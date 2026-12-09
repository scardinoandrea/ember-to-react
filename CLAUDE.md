# ember-to-react — instructions for Claude Code

This file is committed to a **public** repo. Keep it free of any employer, company, app or internal-tool names.

## What this project is
A public learning site that teaches Ember Octane 6.12 developers React 19 + TypeScript + TanStack Query/Router by mapping concepts side by side, plus a Claude plugin (`/ember-to-react:translate`) that translates small snippets in both directions with 3–6 explanation bullets linking back to the docs.

## Source of truth (read before any work)
The approved project docs live **outside this repo** in `../ember-to-react-private-docs/`. Start with `PROJECT_BRIEF.md` (backstory + key decisions), then:
- `architecture.md` (rev 2.1) — primary. §11 is the build plan with per-phase acceptance commands.
- `product.md` (rev 3) — spec, acceptance criteria, docs IA (67 pages; see "IA delta 2026-12-08" at the end of §4).
- `design.md` + `design-mockups.html` — approved "Notebook retro" design. Match it.
- `security-review-1.md` — findings and fixes.
Those files may mention the employer. **Never copy them, or text from them, into this repo.** Only scrubbed copies may ever go into `docs/`, and only when Andrea asks.

If something in these docs is ambiguous or contradictory, ask Andrea. Do not guess.

## Hard rules
- Never write the employer's name, domains, internal app/stack names or internal tool names anywhere in the repo (code, content, commits, comments).
- No secrets, API keys or tokens anywhere. The site never calls an LLM and never handles a key.
- Follow architecture rev 2.1 exactly: pnpm workspaces with exact pins, meta CSP (path-scoped to `/ember-to-react/`), every route prerendered, Markdown + closed directive set (no MDX, no raw HTML, no `dangerouslySetInnerHTML`), MiniSearch, Shiki at build time, no third-party requests at runtime, self-hosted fonts (≤ 4 files / 130 KB).
- Design rules: theme defaults to light ("Paper"), dark is labelled "Rock"; Indie Flower for H1/H2/wordmark, Kalam for sidebar/section labels/table headers, Atkinson Hyperlegible Next body, JetBrains Mono code; footer = 4 centred lines exactly as design.md; rock-paper-scissors easter egg (5 clicks on the theme button within 3 s, hand-drawn SVGs, closes only via ✕); below 600 px the nav folds into the Sections menu; WCAG 2.1 AA.
- Plugin is skill-only and command-only (`disable-model-invocation: true`, tool restrictions per architecture §4.2 / §4.6). It links only to URLs from the generated `docs-index.md`.
- Content: original prose only (no copying from paid courses); reference react.dev, guides.emberjs.com v6.12, tanstack.com, ember-concurrency docs and link them.
- Git: author `Andrea Scardino <34484742+scardinoandrea@users.noreply.github.com>`. Andrea pushes straight to `main` in this phase (no PRs). **Never push unless Andrea explicitly says so.** Never force-push.
- Never fake results. If a package, tool or check doesn't work, say exactly what failed.

## Working style
- Work phase by phase (architecture §11). **Stop at the end of each phase** and report: what was built, every acceptance command with pass/fail, screenshots where relevant, open issues. Wait for Andrea's sign-off before the next phase.
- Phase 1 ends with Andrea approving the 3 template pages; content batches (Phase 3) must not start before that.
- Keep commits small and logical.
