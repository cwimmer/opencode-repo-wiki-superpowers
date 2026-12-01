# Repository instructions

## Published skill lifecycle

- `skills/.curated/repo-wiki-superpowers/` is the canonical source for the published skill. `skills/.curated/index.json` lists the files served to OpenCode.
- When you modify, add, remove, or rename a published file, increment the skill's `version` in `skills/.curated/index.json` in the same change. Update `files` when published paths change.
- Changes limited to repository docs, tests, or tooling do not require a version bump.
- Run `make test` before handing off changes. The catalog version workflow compares the Git revisions before and after each push to an existing branch.
