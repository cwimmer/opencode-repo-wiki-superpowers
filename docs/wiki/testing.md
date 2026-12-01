---
title: Testing
type: testing
updated: 2026-12-01
confidence: high
---

# Testing

Run `make test` from the repository root. The Bun suite checks exactly one
published `SKILL.md`, valid and matching frontmatter, four linked nonempty
references, the HTTP catalog file list and documented `skills` settings,
migration instructions in both docs, and the absence
of double-bracket wiki links in the skill and wiki. It requires no network,
OpenCode runtime, or model.

The catalog workflow runs on pushes to existing branches and on pull requests
targeting `main` when opened, reopened, or updated. Pushes compare the old
and new tips; pull requests compare the base (the merge commit's first parent)
with GitHub's proposed merge. This includes changes already present when a
pull request opens.

The checker validates the candidate file list against its Git tree, including
on first publication. It rejects missing, unlisted, or duplicate paths and
version rollbacks. Changes to published content or paths require a higher
version. The Bun suite exercises the same checker against temporary Git
histories, including failing and corrected proposed merge results.

`pre-commit run --all-files` is a separate hygiene check. Hook configuration
includes Markdown linting, YAML checks, ESLint, and other repo-wide checks.

## Runtime verification

An isolated OpenCode v2.4.3 project configured with a locally served HTTP
catalog fetched `index.json`, `SKILL.md`, and all four references. The native
skill tool loaded the catalog skill and the agent read its audit checklist
from the cache. This does not verify the public GitHub URL.

Use separate OpenCode v2 projects for a fresh install and migration. Verify
that the installed skill loads both workflows and can read its bundled
references. Cover the missing-wiki fallback and a wiki claim that conflicts
with source. The manual migration scenario checks that the legacy ID is removed,
the existing wiki survives unchanged, and an update leaves unrelated pages
and source files alone. The local suite does not run these runtime scenarios.

Earlier directory-install checks on OpenCode v2.4.3 exercised initialization, query, report-only
audit, and brainstorming with and without a wiki. Migration preserved the wiki
byte for byte. A subsequent update changed `architecture.md`; the unrelated
`open-questions.md`, `src/`, and `tests/` matched their pre-migration snapshots.
The legacy IDs failed to load after migration. These are execution observations
from disposable projects, separate from the local suite and public URL check.

## Source map

- `Makefile` — `make test` runs the Bun suite.
- `tests/repo-wiki-superpowers.test.js` — package, references, install docs, and Markdown checks.
- `skills/.curated/index.json` — HTTP catalog manifest validated by the suite.
- `.github/workflows/catalog-version.yml` — push and pull request triggers and revision selection.
- `scripts/check-catalog-version.mjs` — version comparison.
- `tests/check-catalog-version.test.js` — Git-based regression tests for catalog integrity and PR merge results.
- `.pre-commit-config.yaml` — separate hygiene hook definitions.
- `eslint.config.mjs` — Bun test lint scope.
- `docs/superpowers/plans/2026-12-01-standalone-agent-skill.md` — fresh install and migration scenarios.

## Confidence / gaps

- Solid: the Bun tests and hygiene hooks are separate from v2 runtime smoke checks.
- Uncertain / to verify: model behavior beyond the smoke scenarios is not guaranteed by the local gate.
