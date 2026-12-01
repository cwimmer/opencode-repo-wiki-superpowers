---
title: Operations
type: operations
updated: 2026-12-01
confidence: high
---

# Operations

## Install, upgrade, and migrate

Follow the [install guide](../INSTALL.md) to add the catalog base URL to the
consuming project's `skills` array and restart OpenCode. The catalog version
controls cache refresh; pinned installs change the ref in the URL to upgrade.
During migration, remove the old repo-wiki plugin entry and any manually
installed copies of the skills. Preserve `docs/wiki/` and unrelated config.

## Develop and publish

There is no build step. For local testing, serve `skills/.curated/` over HTTP
and configure its base URL in a separate project. Run `make test` for the Bun suite
and `pre-commit run --all-files` for repository hygiene. The devcontainer
installs Bun with `make postCreateCommand`. Maintainers can refresh hook
versions using `make upgrade-hooks`.

The release consists of the catalog `index.json` and the skill directory on
this repository's `main` branch. List every tracked skill file exactly once
and increment the positive integer version string when published files change.
Never decrease the version; changes outside the published skill can keep it
unchanged. The catalog check validates the candidate on pushes to existing
branches and on pull requests targeting `main`. After publication, smoke-test
the documented HTTPS install.
See [testing](testing.md) for the local checks.

## Source map

- `docs/INSTALL.md` — catalog configuration, restart, migration, and upgrade.
- `skills/.curated/index.json` — catalog version and file list.
- `AGENTS.md` — maintainer and coding-agent rules for version bumps.
- `.github/workflows/catalog-version.yml` — push and pull request catalog check.
- `README.md` — developer and pre-commit instructions.
- `Makefile` — Bun setup, tests, and hook upgrade targets.
- `.pre-commit-config.yaml` — repository hygiene checks.
- `.devcontainer/devcontainer.json` — devcontainer setup.

## Confidence / gaps

- Solid: the install uses OpenCode's HTTP catalog configuration.
- Uncertain / to verify: public URL install after publication.
