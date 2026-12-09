# Security policy

## Reporting a vulnerability

Please report security issues privately through
[GitHub private vulnerability reporting](https://github.com/scardinoandrea/ember-to-react/security/advisories/new).
Do not open a public issue for a vulnerability.

You can expect a first reply within 7 days.

## Scope

- The docs site at https://scardinoandrea.github.io/ember-to-react/ (static, no backend, no cookies, no analytics).
- The Claude plugin in `plugin/` and its release artifacts.
- The GitHub Actions workflows in `.github/workflows/`.

The site never calls an LLM and never asks for or stores an API key. If you see a page or a
fork that asks for one, it is not this project.

## Asking for an issue to be deleted

If you posted code or text in an issue that you should not have shared (for example code from
your employer), open a private vulnerability report with the issue link and the words
"please delete". The maintainer will delete the issue; editing it is not enough because GitHub
keeps the edit history.
