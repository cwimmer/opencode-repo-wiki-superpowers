---
title: Operations
type: operations
updated: 2026-12-01
confidence: high
---

# Operations

## Install, upgrade, and migrate

Follow the [install guide](../INSTALL.md) from the consuming project. Copy
the entire skill from GitHub into `.opencode/skills/repo-wiki-superpowers/`
and restart OpenCode. Upgrade by replacing that directory from the desired
revision. During migration, remove the old repo-wiki plugin entry and any
manually installed legacy skills. Preserve `docs/wiki/` and unrelated config.

## Develop and publish

There is no build step. For local testing, use the candidate checkout as
the install source in a separate project. Run `make test` for the Bun suite
and `pre-commit run --all-files` for repository hygiene. The devcontainer
installs Bun with `make postCreateCommand`. Maintainers can refresh hook
versions using `make upgrade-hooks`.

The release artifact is the skill directory on this repository's `main`
branch. After publication, smoke-test the documented HTTPS install; consumers
can select a tag or commit to pin the skill. See [testing](testing.md) for
the local checks.

## Source map

- `docs/INSTALL.md` — copy, restart, migration, upgrade, and local install steps.
- `README.md` — developer and pre-commit instructions.
- `Makefile` — Bun setup, tests, and hook upgrade targets.
- `.pre-commit-config.yaml` — repository hygiene checks.
- `.devcontainer/devcontainer.json` — devcontainer setup.

## Confidence / gaps

- Solid: install and upgrade are project-local directory operations.
- Uncertain / to verify: public URL install after publication.
