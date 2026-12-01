---
title: Overview
type: overview
updated: 2026-12-01
confidence: high
---

# Overview

`repo-wiki-superpowers` is one Agent Skill with two workflows:

- **Maintain the wiki** — initialize, update, query, and audit the consuming
  project's `docs/wiki/`. Content pages cite the sources they document.
- **Use wiki context** — give Superpowers brainstorming repository memory
  before questions are asked. Verify wiki claims against code and tests.

The [install guide](../INSTALL.md) adds the HTTP catalog to the consuming
OpenCode v2 project so OpenCode fetches the skill and references. Wiki maintenance can
run without Superpowers. For brainstorming setup, see
[integrations](integrations.md).

This wiki documents the publishing repository itself; consuming projects
keep their own wiki and can keep it when upgrading or migrating.

## Source map

- `README.md` — product scope and usage.
- `docs/INSTALL.md` — install, upgrade, and migration.
- `skills/.curated/repo-wiki-superpowers/SKILL.md` — the two workflows.

## Confidence / gaps

- Solid: the same public skill exposes both workflows.
- Uncertain / to verify: post-publication install from GitHub; see [open-questions](open-questions.md).
