---
title: Architecture
type: architecture
updated: 2026-12-01
confidence: high
---

# Architecture

OpenCode v2 reads the HTTP catalog configured in the consuming project's
`skills` array and downloads the listed files. The skill is Markdown with YAML
frontmatter and four bundled references. The agent runs the workflows against
the consuming repository using the host's normal tools.

## Maintain the wiki

Initialize the index and three load-bearing pages from the templates. Read
source before adding or updating claims, cite repository files in a **Source
map**, and record verification limits in **Confidence / gaps**. Queries cite
both wiki and source; audits report missing links, contradictions, stale
claims, and drift. Routine wiki operations may write only under `docs/wiki/`.
Editing source files or regenerating the entire wiki requires an explicit request.

## Use wiki context

Before asking design questions, start at the index, read the load-bearing and
task-relevant pages, then verify relied-on claims against code and tests. If the
index is absent, inspect the repository directly without creating a wiki.
Include **Wiki context used** and **Source-grounding notes** in the design.
An approved design can proceed to planning after the same context pass.

The two workflows share a wiki layout. See [repo-map](repo-map.md) for the
published files and [integrations](integrations.md) for discovery and prompts.

## Source map

- `skills/.curated/index.json` — catalog entry and download list.
- `skills/.curated/repo-wiki-superpowers/SKILL.md` — workflow chooser and procedures.
- `skills/.curated/repo-wiki-superpowers/references/wiki-schema.md` — wiki format and citations.
- `skills/.curated/repo-wiki-superpowers/references/page-templates.md` — index and content templates.
- `skills/.curated/repo-wiki-superpowers/references/audit-checklist.md` — audit procedure.
- `skills/.curated/repo-wiki-superpowers/references/proposal-sections.md` — design output sections.
- `docs/INSTALL.md` — project-local install and invocation.

## Confidence / gaps

- Solid: the skill defines both workflows, the shared format, and their write boundaries.
- Uncertain / to verify: agent compliance can vary by model; see [testing](testing.md).
