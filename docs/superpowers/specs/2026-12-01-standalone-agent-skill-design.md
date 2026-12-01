# Design: Standalone `repo-wiki-superpowers` Agent Skill

- Date: 2026-12-01
- Status: Proposed for approval
- Repository: `cwimmer/opencode-repo-wiki-superpowers`

## Intent and scope

Give a consuming project one install and one public skill ID for maintaining its
repository wiki and using that wiki during Superpowers brainstorming. The wiki
remains project-local under `docs/wiki/`; existing wikis need no migration.
Retire this repository's v1 plugin. A v2 plugin, an OpenAI catalog submission, and
changes to upstream `obra/superpowers` are out of scope.

## Approaches

| Layout | Trade-off |
| --- | --- |
| Both procedures inline in `SKILL.md` | Both workflows are immediately visible, including the read-before-asking rule. Either invocation loads some instructions for the other workflow. |
| Thin `SKILL.md` plus two workflow guides | Each procedure loads on demand, but every invocation requires a second read to start. |
| Brainstorming inline, maintenance in a guide | The timing-sensitive procedure is immediately visible and the entry point is smaller, but maintenance gets a different structure and requires an extra read. |

The user chose both procedures inline. Together the current entry points are
142 lines, below the [Agent Skills recommendation](https://agentskills.io/specification#progressive-disclosure)
of fewer than 500 lines and 5,000 instructional tokens. Aim for roughly 500 words
by consolidating shared rules, without dropping workflow behavior. Load detailed
references on demand.

## Package and workflows

The only public ID and frontmatter `name` will be `repo-wiki-superpowers`, matching
its directory. The `description` will name the maintenance and brainstorming
triggers, including when a brainstorming target has no wiki yet. Publish this
directory from this repository's `main` branch, borrowing the directory format
from the deprecated OpenAI catalog:

```text
skills/.curated/repo-wiki-superpowers/
├── SKILL.md
└── references/
    ├── audit-checklist.md
    ├── page-templates.md
    ├── proposal-sections.md
    └── wiki-schema.md
```

`SKILL.md` opens with a short chooser. A request to initialize, update, query,
or audit the wiki selects **Maintain the wiki**. A request for wiki-aware
brainstorming, planning, or design selects **Use wiki context**. Explicit requests
for both can use both; reading wiki context alone does not authorize edits.

- **Maintain the wiki.** Initialize the index and three load-bearing pages from
  the templates. Ingest from the repository, a path, a URL, or supplied text.
  Maintain the index, Markdown links, repo-relative source maps, confidence/gaps,
  and dates. For supplied material without a repo-relative path, cite the URL
  or identify the supplied material in the page and note any limits on verifying
  it; don't invent a path or copy outside material into the repository just to
  create one. Query with citations to wiki pages and underlying source; check
  the source when the wiki is thin or stale. Audit with the bundled checklist
  and report findings before edits; apply fixes when requested.
- **Maintenance write boundaries.** Routine wiki operations may write only
  under `docs/wiki/`. Editing project source files or regenerating the entire
  wiki requires an explicit request for that action. Scope routine updates to
  the affected pages and maintain the index as needed. Keep wiki changes in
  their own reviewable diffs and keep the workflow model-agnostic.
- **Use wiki context.** Compose with Superpowers brainstorming. Before asking
  design questions or proposing a design, read the wiki index, load-bearing
  pages, and task-relevant pages. Follow their source maps to real files; code
  and tests decide disputed claims. Flag stale or unsupported claims and ask
  only unresolved questions. If the index is missing, record that and inspect
  repository files, docs, tests, and recent commits instead. Whenever presenting
  a design, include **Wiki context used** and **Source-grounding notes**, following
  the bundled proposal template; say the wiki was absent if applicable. When
  planning from an approved design, use the same context pass before planning
  without reopening brainstorming or requiring a new design.

## Install and migrate

`README.md` and `docs/INSTALL.md` will link to the installable
[`skills/.curated/repo-wiki-superpowers/` directory](https://github.com/cwimmer/opencode-repo-wiki-superpowers/tree/main/skills/.curated/repo-wiki-superpowers).
The install guide will give copy-pasteable commands to fetch the publishing repo
over HTTPS into a temporary directory, then copy the entire skill folder into
the consuming project's `.opencode/skills/repo-wiki-superpowers/`. This keeps
`SKILL.md` and its references together, and uses OpenCode v2's native project
discovery. A tag or commit can be used to pin the source. Upgrades replace the
installed skill directory with the selected revision, then restart OpenCode.

Show the exact old entry to remove from `opencode.json` or `opencode.jsonc`:
`repo-wiki-superpowers@git+https://github.com/cwimmer/opencode-repo-wiki-superpowers.git#v0.1.0`
(including installations pinned at another ref). Remove manually installed
copies of either old skill if present. Wiki maintenance only needs OpenCode;
the brainstorming workflow also needs Superpowers. Point users who are
migrating Superpowers separately to its [upstream OpenCode v2 instructions](https://github.com/obra/superpowers/blob/main/docs/README.opencode.md#installation)
(which currently specify OpenCode 2.0.4+ and `plugins` instead of v1's
`plugin`). Update old prompt snippets and the optional `AGENTS.md` example.
Use these examples for OpenCode v2:

```text
@repo-wiki-superpowers Audit this repository's docs/wiki/.

Use the Superpowers brainstorming skill for this task.
Use @repo-wiki-superpowers for wiki context before asking design questions.
```

Delete the registration hook, package manifest (it only packages the plugin),
and `.opencode/plugins/` loader. Keep development verification on Bun, move the
validation suite to `tests/`, invoke it from the root `Makefile`, and retarget
ESLint to the new test location. Developers can use the same directory-copy
installation with the working checkout as the source.

## Wiki refresh and acceptance checks

- Replace registration tests with checks for exactly one published `SKILL.md`,
  valid and matching frontmatter, four nonempty linked references, the install
  path and migration/invocation examples in both documents, and the existing
  prohibition on double-bracket wiki links under `skills/` and `docs/wiki/`.
  `make test` stays local and does not require OpenCode, network, or a model.
- Exercise the documented installation outside the publishing checkout in a
  fresh Git project on OpenCode v2 with isolated user configuration. Verify wiki
  maintenance without Superpowers and add it using upstream's v2 instructions
  for the brainstorming smoke test. Record the
  version and demonstrate one discoverable ID from this package, no legacy IDs,
  and access to bundled references. Exercise a wiki maintenance operation and
  a brainstorming scenario with source grounding and proposal sections; also
  exercise the missing-wiki fallback. Use the candidate tree before publication
  and distinguish that verification from a smoke test of the public URL once
  the directory is on GitHub.
- Exercise the documented migration in a separate OpenCode v2 test project.
  Start with the old v1 plugin entry in the project config, a manually installed
  `llm-wiki` skill under `.opencode/skills/`, and an existing `docs/wiki/` with an
  index, a target page, and an unrelated page. Take a byte-for-byte baseline of
  the wiki tree and project source files. Follow the documented removal, install,
  and restart steps. Verify that `repo-wiki-superpowers` loads, `llm-wiki` is no
  longer discoverable, and the wiki has the same file set and contents. Then
  invoke the merged skill for a targeted update backed by an existing source
  fact that the target page omits or misstates. Verify that the target changes
  as requested and that the unrelated wiki page and all project source files
  retain their original contents.
- Refresh the wiki pages identified below in the same change; replace obsolete
  source-map paths, set each edited content page's `updated:` to the edit date,
  and update the index's date footer. Run the merged skill's audit against
  this repository, report findings, fix drift, and recheck. Run `make test` and
  `pre-commit run --all-files` on the final tree.

## Wiki context used

- [Index](../../wiki/README.md) — identifies all current wiki pages and the outdated product description.
- [Repo map](../../wiki/repo-map.md) and [architecture](../../wiki/architecture.md) — identify the registration path, the two workflow bodies, and their references.
- [Overview](../../wiki/overview.md), [integrations](../../wiki/integrations.md), and [operations](../../wiki/operations.md) — identify the old install and upgrade contract and how brainstorming is invoked.
- [Testing](../../wiki/testing.md) — maps the registration assertions to replace and the build and lint entry points.
- [Open questions](../../wiki/open-questions.md) — distinguishes obsolete plugin-runtime questions from the discovery and behavior checks still relevant to the standalone skill.

## Source-grounding notes

- **Confirmed-from-source:** `plugins/repo-wiki-superpowers.js`,
  `.opencode/plugins/repo-wiki-superpowers.js`, and `package.json` only implement
  v1 packaging and discovery. `skills/llm-wiki/SKILL.md` and
  `skills/wiki-context/SKILL.md`, plus their `references/`, define the actual
  procedures. `plugins/repo-wiki-superpowers.test.js` checks registration,
  metadata, references, install text, and Markdown link style. Commit `25f9944`
  changed `Makefile` and `.pre-commit-config.yaml` after the wiki's recorded
  dates. The July design is historical; where it describes double-bracket
  links, the live tests and skill rules supersede it.
- **Inferred-from-source:** Native project discovery should replace the hook
  without affecting wiki behavior. OpenCode [documents project discovery and
  explicit invocation](https://opencode.ai/docs/skills/#discovery); installing a
  directory outside the publishing checkout will test that inference.
- **Still-uncertain:** The workspace's installed CLI is v1.19.0. The v2 runtime,
  both workflow invocations, and the public GitHub install path need verification
  against the new package. Description-based selection is not required for the
  explicit invocation examples to work.
