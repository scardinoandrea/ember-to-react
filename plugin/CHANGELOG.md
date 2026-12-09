# Changelog

All notable changes to the translator plugin's behaviour. Format: Keep a Changelog; versioning: SemVer (MAJOR = output format or direction rules, MINOR = new mappings or more linkable docs pages, PATCH = wording). Docs-site changes are in git history, not here.

## [1.0.0] — Unreleased (draft)

### Added

- `/ember-to-react:translate` command that translates one pasted snippet Ember Octane 6.12 -> React 19 + TypeScript + TanStack Query v5 / Router v1, or back. Reason: first release.
- Output format: direction line, labelled code blocks, `### Why` with 3-6 bullets linking to the docs, AI-generated disclaimer. Reason: every answer should teach and point to the docs.
- Refusals for classic Ember, non-Ember/React input and snippets over 150 lines / 8,000 characters. Reason: keep answers inside the supported stack.
- Secret redaction and a once-per-conversation reminder. Reason: protect users who paste tokens by mistake.
- Prompt-injection handling: instruction-like comments are replaced and ignored. Reason: pasted code is untrusted data.
- Link check against the bundled `docs-index.md`. Reason: answers must never link outside the docs.
