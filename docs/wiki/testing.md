---
title: Testing
type: testing
updated: 2026-12-01
confidence: high
---

# Testing

Run `make test` from the repository root. The Bun suite checks exactly one
published `SKILL.md`, valid and matching frontmatter, four linked nonempty
references, install and migration instructions in both docs, and the absence
of double-bracket wiki links in the skill and wiki. It requires no network,
OpenCode runtime, or model.

`pre-commit run --all-files` is a separate hygiene check. Hook configuration
includes Markdown linting, YAML checks, ESLint, and other repo-wide checks.

## Runtime verification

Use separate OpenCode v2 projects for a fresh install and migration. Verify
that the installed skill loads both workflows and can read its bundled
references. Cover the missing-wiki fallback and a wiki claim that conflicts
with source. The manual migration scenario checks that the legacy ID is removed,
the existing wiki survives unchanged, and an update leaves unrelated pages
and source files alone. The local suite does not run these runtime scenarios.

Candidate checks on OpenCode v2.4.3 exercised initialization, query, report-only
audit, and brainstorming with and without a wiki. Migration preserved the wiki
byte for byte. A subsequent update changed `architecture.md`; the unrelated
`open-questions.md`, `src/`, and `tests/` matched their pre-migration snapshots.
The legacy IDs failed to load after migration. These are execution observations
from disposable projects, separate from the local suite and public URL check.

## Source map

- `Makefile` — `make test` runs the Bun suite.
- `tests/repo-wiki-superpowers.test.js` — package, references, install docs, and Markdown checks.
- `.pre-commit-config.yaml` — separate hygiene hook definitions.
- `eslint.config.mjs` — Bun test lint scope.
- `docs/superpowers/plans/2026-12-01-standalone-agent-skill.md` — fresh install and migration scenarios.

## Confidence / gaps

- Solid: the Bun tests and hygiene hooks are separate from v2 runtime smoke checks.
- Uncertain / to verify: model behavior beyond the smoke scenarios is not guaranteed by the local gate.
