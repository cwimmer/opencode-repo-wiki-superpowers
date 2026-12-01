# repo-wiki-superpowers

One Agent Skill for a **Karpathy-style repository wiki** and **wiki-aware
Superpowers brainstorming**.

- **Maintain the wiki** — initialize, update, query, and audit `docs/wiki/`.
- **Use wiki context** — consult the wiki before Superpowers asks design
  questions, and verify what it says against code and tests.

> The wiki gives Brainstorming memory; the source-map rule keeps it honest.

## Install

Follow the [install guide](docs/INSTALL.md) to copy the
[GitHub skill directory](https://github.com/cwimmer/opencode-repo-wiki-superpowers/tree/main/skills/.curated/repo-wiki-superpowers)
with its references into your OpenCode v2 project's
`.opencode/skills/repo-wiki-superpowers/`. To upgrade, replace that directory
from the revision you want and restart OpenCode.

Migrating from v1? Remove
`repo-wiki-superpowers@git+https://github.com/cwimmer/opencode-repo-wiki-superpowers.git#v0.1.0`
from your plugin list (or remove the entry with your pinned revision). See
the [migration steps](docs/INSTALL.md#migrate-from-the-v1-plugin) for legacy
skill cleanup. Keep your existing `docs/wiki/`.

## Use

For wiki maintenance:

```text
@repo-wiki-superpowers Audit this repository's docs/wiki/.
```

For brainstorming with Superpowers installed:

```text
Use the Superpowers brainstorming skill for this task.
Use @repo-wiki-superpowers for wiki context before asking design questions.
```

## Develop

- `make test` validates the skill package and install documentation (install
  Bun with `make postCreateCommand`).
- [Standalone skill design](docs/superpowers/specs/2026-12-01-standalone-agent-skill-design.md).

### Pre-commit hooks (optional)

This repo includes a `.pre-commit-config.yaml` for local hygiene checks
(YAML, GitHub Actions, JSON/TOML parsing, trailing whitespace, oversized
files, merge-conflict markers, markdownlint, ESLint). To enable locally:

```
pip install pre-commit
pre-commit install
```

Hooks then run automatically on `git commit`. To run against the whole tree:
`pre-commit run --all-files`. The `DavidAnson.vscode-markdownlint` and
`dbaeumer.vscode-eslint` extensions are pre-installed in the devcontainer so
editor and pre-commit stay aligned.
