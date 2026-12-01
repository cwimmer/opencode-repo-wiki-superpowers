---
title: Repo Map
type: repo-map
updated: 2026-12-01
confidence: high
---

# Repo Map

| Path | Purpose |
| --- | --- |
| `skills/.curated/repo-wiki-superpowers/SKILL.md` | The single published skill; both workflows are inline. |
| `skills/.curated/repo-wiki-superpowers/references/` | Wiki schema, page templates, audit checklist, and design proposal sections. |
| `README.md`, `docs/INSTALL.md` | Skill discovery, installation, use, upgrade, and migration. |
| `Makefile`, `tests/repo-wiki-superpowers.test.js` | Local Bun packaging and documentation checks. |
| `.pre-commit-config.yaml`, `.markdownlint.yaml`, `eslint.config.mjs` | Repository hygiene checks and lint configuration. |
| `.devcontainer/devcontainer.json` | Dev environment and Bun setup via `make postCreateCommand`. |
| `docs/wiki/` | This repository's wiki. |
| `docs/superpowers/` | Designs and plans, including the historical v1 plugin work. |

See [architecture](architecture.md), [testing](testing.md), and
[operations](operations.md) for details.

## Source map

- `skills/.curated/repo-wiki-superpowers/SKILL.md` — public entry point and linked references.
- `README.md` — introduction and developer entry points.
- `docs/INSTALL.md` — distribution and migration steps.
- `Makefile` — setup, test, and hook upgrade entry points.
- `tests/repo-wiki-superpowers.test.js` — package and documentation assertions.
- `.pre-commit-config.yaml` — enabled checks.
- `.markdownlint.yaml` — Markdown lint policy.
- `eslint.config.mjs` — test lint configuration.
- `.devcontainer/devcontainer.json` — developer environment.

## Confidence / gaps

- Solid: package, test, and documentation paths are present in the working tree.
- Uncertain / to verify: none for the file layout shown here.
