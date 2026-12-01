---
title: Open Questions
type: open-questions
updated: 2026-12-01
confidence: medium
---

# Open Questions

- **Public install after publication.** The HTTP catalog URL points to
  GitHub's raw `main` branch. Repeat the fresh install from that URL when the
  catalog is on the remote branch; local testing does not verify publication.
- **Automatic selection.** The description advertises both workflows, but
  the documented `@repo-wiki-superpowers` prompts are the explicit invocation
  path. How consistently agents pick it without a mention depends on the model
  and task; the local tests do not measure that.

See [operations](operations.md) for distribution and [testing](testing.md)
for the verification scope.

## Source map

- `docs/INSTALL.md` — public link and explicit workflow prompts.
- `skills/.curated/index.json` — catalog version and file list.
- `skills/.curated/repo-wiki-superpowers/SKILL.md` — advertised description and workflow chooser.
- `tests/repo-wiki-superpowers.test.js` — automated checks do not invoke a model.

## Confidence / gaps

- Solid: the explicit install and invocation contract is documented.
- Uncertain / to verify: public URL installation after publication and automatic selection across models.
