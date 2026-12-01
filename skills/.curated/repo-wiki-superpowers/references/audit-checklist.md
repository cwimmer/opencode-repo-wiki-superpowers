# Audit checklist

Run these checks and report findings (with page + line references). Offer fixes;
do not silently rewrite.

1. **Contradictions** — claims that conflict across pages.
2. **Orphan pages** — pages with no incoming `[link](path)` and absent from
   the README index.
3. **Missing pages** — `[link](path)` references to pages that do not exist.
4. **Stale claims** — statements the current source no longer supports.
5. **Code-drift** — compare the Git history and working-tree changes of the
   repository files in each `## Source map` against the page's `updated:`
   date and claims. Flag later changes or mismatches. For external material,
   check the citation and note anything you cannot verify.
6. **Index integrity** — every page appears in `README.md`; no dead index entries.
7. **Frontmatter** — every content page has `title`, `type`, `updated`,
   `confidence`, plus `## Source map` and `## Confidence / gaps`.

Write findings as a short report in the chat. If asked to fix, update pages and
bump their `updated:` dates.
