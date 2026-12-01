# Repository instructions

## Published skill lifecycle

- `skills/.curated/repo-wiki-superpowers/` is the canonical source for the published skill. `skills/.curated/index.json` lists the files served to OpenCode.
- List every tracked file under the curated skill directory exactly once in `files`. Update the list when paths change.
- When you modify, add, remove, or rename a published file, increment the skill's `version` in `skills/.curated/index.json` in the same change. Keep it a positive integer string and never decrease it.
- Changes limited to repository docs, tests, or tooling do not require a version bump.
- Run `make test` before handing off changes. The catalog workflow validates each candidate and compares the before/after revisions on pushes to existing branches, or the base and proposed merge on pull requests targeting `main`.
