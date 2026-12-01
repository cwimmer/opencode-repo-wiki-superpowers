---
name: repo-wiki-superpowers
description: Use when initializing, updating, querying, or auditing a repository wiki under docs/wiki/, or when brainstorming, planning, or designing with Superpowers and needing repository context, even if the wiki is absent.
---

# Repository wiki and Superpowers context

Use the wiki as a map back to source. **Code and tests are the higher authority.**

Choose **Maintain the wiki** for wiki operations and **Use wiki context** for
brainstorming, planning, or design. Use both when requested. Loading context
alone does not authorize edits. Reference paths are relative to this skill.

## Maintain the wiki

- **Initialize** if `docs/wiki/` is missing. Read the [schema](references/wiki-schema.md)
  and [page templates](references/page-templates.md). Create the `README.md`
  index and `repo-map.md`, `architecture.md`, and `open-questions.md`.
  Add optional pages only when there is content for them.
- **Build or update** from repository code or docs, a supplied path, URL, or
  pasted text. Read the material and trace relevant code. Update only affected
  pages using the schema and templates. List every repository source in each
  page's `## Source map`, one repo-relative path per line. Cite external URLs
  or identify supplied material without inventing repo paths. Record verified
  claims, inferences, and verification limits under `## Confidence / gaps`.
  Use standard relative Markdown links. Keep the index complete, set edited
  content pages' `updated:` to the edit date, and refresh the index date if edited.
- **Query** the index and relevant pages. Cite both wiki pages and underlying
  sources; flag stale or thin coverage and inspect source when needed.
- **Audit** with the [audit checklist](references/audit-checklist.md). Report
  findings with page and line references before edits. Apply fixes only when
  requested and recheck the affected pages.

Routine operations may write only under `docs/wiki/`. Editing project source
files or regenerating the entire wiki requires an explicit request for that
action. Keep wiki changes reviewable in their own diffs. Stay model-agnostic.

## Use wiki context

Compose with Superpowers brainstorming. Before asking design questions or
proposing a design:

1. If `docs/wiki/README.md` exists, read it first. Read `repo-map.md`,
   `architecture.md`, and `open-questions.md` when present. Use the index to
   select only task-relevant additional pages.
2. Follow consulted pages' source maps to real files. Verify claims against
   code and tests, flag stale or unsupported claims, and skip questions that
   the wiki and source already answer.
3. If the index is missing, note that and inspect repository files, docs,
   tests, and recent commits instead. Continue without creating a wiki.

Include **Wiki context used** and **Source-grounding notes** in any design
proposal, using [the proposal template](references/proposal-sections.md).
List confirmed, inferred, and still-uncertain findings; record no wiki if
absent. For an approved design, gather context before planning and proceed
without reopening brainstorming.
