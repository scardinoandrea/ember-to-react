# ember-to-react translator

A Claude Code plugin with one command, `/ember-to-react:translate`. Paste one Ember Octane 6.12 snippet and get the React 19 + TypeScript + TanStack version, or paste a React snippet and get the Octane version. Every answer ends with 3-6 short reasons that link to the matching section of the docs at https://scardinoandrea.github.io/ember-to-react/.

Status: pre-release (`0.0.0`). Behaviour may change before `1.0.0`.

## Install

In a Claude Code session:

```text
/plugin marketplace add scardinoandrea/ember-to-react
/plugin install ember-to-react@ember-to-react
```

From a shell:

```text
claude plugin marketplace add scardinoandrea/ember-to-react
claude plugin install ember-to-react@ember-to-react
```

If you have no GitHub SSH key, set `CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1` before adding the marketplace.

Update with `/plugin marketplace update ember-to-react` (session) or `claude plugin update ember-to-react@ember-to-react` (shell). Auto-update for added marketplaces is off by default; this plugin does not change that.

Recommended model: Claude Sonnet 5.5 or newer.

## Use

The skill runs **only** when you type the command. Asking "convert this Ember component" in normal chat does not load it.

```text
/ember-to-react:translate
<paste one component, hook, route or task here>
```

- One snippet per request, up to 150 lines or 8,000 characters (best effort).
- Direction is detected from the code; if it is unclear, the skill asks.
- The reply is: direction line, translated code, `### Why` with 3-6 linked bullets, and the line "AI-generated, review before use."
- Classic Ember (`Component.extend`, `this.set`, observers, mixins) is not supported. Non-Ember/React input gets "Not an Ember/React snippet."

## Privacy

- The skill runs inside **your** Claude account, under your account's data settings. The docs site never receives your code; it has no backend.
- Do not paste proprietary or company code, or secrets. The skill reminds you once per conversation and replaces token-like strings with `<REDACTED>`. If you pasted a secret, it has already been sent: rotate it.
- Links in answers come only from a generated list of docs URLs bundled with the plugin (`references/docs-index.md`). The skill is told never to add other links, images, or query strings.

## Safe setup and honest limits

- The plugin is skill-only: no hooks, MCP servers, scripts, agents or commands beyond the skill. A CI check locks the exact file list and manifest keys.
- While the translate command runs, the skill removes shell, web, file-write, search and agent tools from Claude's tool list (`disallowed-tools`). It may still read its own `references/` files.
- **That removal lasts only for the turn that runs the command.** Follow-up messages in the same conversation run with your normal tools and permissions. Start a new conversation for the translator if that matters to you.
- MCP tools you have installed are not removed by the skill. Prefer a session without sensitive MCP servers when translating.
- Whether Cowork honours `disable-model-invocation` and `disallowed-tools` is untested.
- Answers are AI-generated. Review them before use.

## Links

- Docs and translator page: https://scardinoandrea.github.io/ember-to-react/translator/
- Source, issues and changelog: https://github.com/scardinoandrea/ember-to-react

## Licence

MIT. See `LICENSE`.
