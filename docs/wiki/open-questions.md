---
title: Open Questions
type: open-questions
updated: 2026-12-01
confidence: medium
---

# Open Questions

- **Public install after publication.** The GitHub install link points to
  `main`. Repeat the fresh install from that URL once the standalone directory
  is on `main`; candidate checkout testing does not verify publication.
  The migration wiki refresh describes the candidate tree; newly added source
  paths gain Git history when the change is committed.
- **Automatic selection.** The description advertises both workflows, but
  the documented `@repo-wiki-superpowers` prompts are the explicit invocation
  path. How consistently agents pick it without a mention depends on the model
  and task; the local tests do not measure that.

See [operations](operations.md) for distribution and [testing](testing.md)
for the verification scope.

## Source map

- `docs/INSTALL.md` — public link and explicit workflow prompts.
- `skills/.curated/repo-wiki-superpowers/SKILL.md` — advertised description and workflow chooser.
- `tests/repo-wiki-superpowers.test.js` — automated checks do not invoke a model.

## Confidence / gaps

- Solid: the explicit install and invocation contract is documented.
- Uncertain / to verify: public URL installation after publication and automatic selection across models.
