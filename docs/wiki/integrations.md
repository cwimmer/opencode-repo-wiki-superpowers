---
title: Integrations
type: integrations
updated: 2026-12-01
confidence: high
---

# Integrations

## OpenCode v2

The documented install copies the full skill directory into
`.opencode/skills/repo-wiki-superpowers/`. Native discovery exposes the ID
`repo-wiki-superpowers`; agents load linked files relative to the installed
skill. See [operations](operations.md) for upgrades and migration.

## Superpowers

Install Superpowers for OpenCode v2 separately to use the brainstorming
workflow. Invoke both in one prompt:

```text
Use the Superpowers brainstorming skill for this task.
Use @repo-wiki-superpowers for wiki context before asking design questions.
```

The wiki workflow adds read-before-asking and source-grounding steps and
provides a template for the design sections. The install guide includes an
optional `AGENTS.md` note for projects that want this by default.

## GitHub

Consumers obtain `skills/.curated/repo-wiki-superpowers/` from this repository.
The OpenAI catalog is a layout reference; the install source is this repo.

## Source map

- `docs/INSTALL.md` — discovery, GitHub source, upstream setup, and invocation.
- `skills/.curated/repo-wiki-superpowers/SKILL.md` — how wiki context composes with brainstorming.
- `skills/.curated/repo-wiki-superpowers/references/proposal-sections.md` — design sections.

## Confidence / gaps

- Solid: the install guide matches the skill's invocation contract. See
  [testing](testing.md) for observations from the candidate runtime checks.
- Uncertain / to verify: automatic selection behavior across different models.
