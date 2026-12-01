# Standalone `repo-wiki-superpowers` Agent Skill Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the OpenCode v1 plugin with one discoverable Agent Skill that preserves wiki maintenance and source-grounded Superpowers brainstorming.

**Architecture:** Publish one directory containing an inline workflow chooser, two inline procedures, and four on-demand references. OpenCode v2 discovers the copied directory natively; Bun validates the distribution and docs, and separate v2 projects verify fresh installation and migration.

**Tech Stack:** Agent Skills Markdown and YAML frontmatter, OpenCode v2, Bun, Make, Git, and pre-commit.

**Spec:** [Approved standalone Agent Skill design](../specs/2026-12-01-standalone-agent-skill-design.md)

## Global Constraints

- One ID and frontmatter `name`: `repo-wiki-superpowers`. Publish `skills/.curated/repo-wiki-superpowers/` from this repository's `main` branch; install the whole directory at `.opencode/skills/repo-wiki-superpowers/`.
- Keep both workflows inline and the four named references bundled. Aim for roughly 500 words without dropping behavior; keep the main entry under 500 lines and 5,000 instructional tokens.
- Routine wiki operations may write only under `docs/wiki/`. Editing project source files or regenerating the entire wiki requires an explicit request for that action. Context gathering alone does not authorize edits.
- No v2 plugin, OpenAI catalog submission, or changes to upstream `obra/superpowers`. Wiki maintenance has no Superpowers dependency; use upstream's v2 installation for brainstorming (currently OpenCode 2.0.4+).
- `make test` stays local: no network, OpenCode runtime, or model required. Treat the July designs and plans as historical context. Preserve unrelated working-tree files.

## Review Focus

- A packaged reference could exist but be mislinked or point outside the skill directory; all four references must resolve from the installed skill root (Task 1).
- Upgrading an existing skill could nest the new copy or keep stale files; repeat the documented install/upgrade against a populated destination (Task 1).
- Removing one obsolete plugin spec could remove an unrelated entry; verify a migration config with a second, inert v1 fixture entry (Task 2).
- A wiki claim can disagree with both code and tests; the brainstorming fixture deliberately includes that disagreement (Task 2).
- Audit could silently fix discovered drift; check that it reports a planted problem before anyone requests a fix (Task 2).

---

## File Map

| Paths | Responsibility |
| --- | --- |
| `skills/.curated/repo-wiki-superpowers/SKILL.md` | Only public entry point: triggers, workflow chooser, maintenance boundaries, and source-grounded context procedure. |
| `skills/.curated/repo-wiki-superpowers/references/{wiki-schema,page-templates,audit-checklist,proposal-sections}.md` | Moved schema, templates, audit checks, and proposal sections. |
| `skills/llm-wiki/`, `skills/wiki-context/` | Retire the old skill directories after moving their content. |
| `package.json`, `plugins/`, `.opencode/plugins/repo-wiki-superpowers.js` | Remove the plugin manifest, hook, old test/build files, and dogfood loader. |
| `tests/repo-wiki-superpowers.test.js`, `Makefile`, `eslint.config.mjs` | Validate publication and docs; point `make test` and the existing ESLint hook at the new suite. Rename `eslint.config.js` to `.mjs` for explicit ESM after dropping `package.json`. |
| `README.md`, `docs/INSTALL.md` | GitHub directory, native v2 install and upgrade, legacy migration, both invocations, and local development. |
| `docs/wiki/{README,repo-map,architecture,open-questions,overview,integrations,testing,operations}.md` | Refresh the existing wiki and its source maps after verifying the new contract. |

## Task 1: Deliver the standalone package and installation guide

**Files:** Skill directories, plugin files, test/tooling files, and user-facing docs from the file map.

**Interfaces:** Produces one installable directory at `skills/.curated/repo-wiki-superpowers/`, the documented project install and migration steps consumed by Task 2, and the local `make test` gate consumed by Task 3.

- [ ] **Write the replacement Bun tests before moving either skill.** Put them in `tests/repo-wiki-superpowers.test.js` and reuse the recursive Markdown walk with dot directories included. Parse the initial fenced YAML frontmatter with `Bun.YAML.parse`; use built-in Bun and Node APIs only. Define `skillName`, `skillDir`, `installDir`, `sourceUrl`, and `legacyPlugin` from the exact spec values. Keep the existing double-bracket rule for every Markdown file under `skills/` and `docs/wiki/`.

  | Test | Observable assertions |
  | --- | --- |
  | `publishes exactly one Agent Skill` | Recursive `SKILL.md` paths under `skills/` equal `["skills/.curated/repo-wiki-superpowers/SKILL.md"]`; `name` equals `repo-wiki-superpowers` and satisfies `^[a-z0-9]+(-[a-z0-9]+)*$` and 1–64 chars; trimmed `description` is a string of 1–1024 chars with maintenance and brainstorming triggers. |
  | `links all bundled references from the entry point` | Each of `wiki-schema.md`, `page-templates.md`, `audit-checklist.md`, and `proposal-sections.md` has a standard Markdown link targeting `references/<filename>` in `SKILL.md`; each target resolves to a nonempty file within `skillDir` after resolving symlinks. |
  | `README and install guide document installation and migration` | Both documents contain the full GitHub directory URL, `.opencode/skills/repo-wiki-superpowers/`, the exact legacy `#v0.1.0` plugin spec in migration instructions, and the two invocation lines from the spec. Both identify how to upgrade (the README may link to the guide's upgrade steps). |
  | `uses standard Markdown in shipped skills and wiki` | Preserve both existing checks against `/\[\[[^\]\n]+?\]\]/`, including files inside `.curated`. |

- [ ] **Confirm the red test.** Run `bun test tests/repo-wiki-superpowers.test.js`. The new package and install assertions must fail against the old layout and docs; the Markdown style checks should still pass.
- [ ] **Prepare behavioral baselines before editing the skill.** Use Task 2's scenarios as the checks for the combined skill. In a disposable project, record discovery of the manually copied legacy `llm-wiki` ID and the absence of the merged ID. Retain the old skill folder independently for the migration fixture (obtain it from the pre-change Git revision). For the scoped-update and stale-wiki cases, first run the same tasks in a fresh session without the skill and record where the agent diverges from the approved rules; compare with the installed-skill runs. Verify the planted source/wiki disagreement and audit defect really exist before the positive runs.
- [ ] **Implement the two inline workflows.** Merge the old bodies under **Maintain the wiki** and **Use wiki context** and move all four references to `references/`. Use `Use when…` discovery wording that covers initialize/update/query/audit and brainstorming/planning/design, including repos without a wiki. Retain the index plus three load-bearing templates, source types and citations, confidence/gaps, Markdown links, date rules, audit report before edits, and explicit write/regeneration boundaries. Clarify external citations in `wiki-schema.md` and the corresponding audit handling: record provenance and verification limits without inventing repo paths; apply Git drift checks to repo source files. Keep read-before-asking, source/tests precedence, the no-index fallback, both proposal sections, and the approved-plan handoff without another brainstorm.
- [ ] **Replace the v1 plumbing.** Drop the old skill paths, `package.json`, `plugins/Makefile`, the hook, its old test, and the dogfood loader. Run `bun test tests/` from root `make test`; preserve `postCreateCommand` and `upgrade-hooks`. Retarget the renamed flat ESLint config to `tests/**/*.js` and account for the `Bun` global. Use the same native directory copy for local dogfooding.
- [ ] **Document installation, upgrade, and migration.** In `docs/INSTALL.md`, give a POSIX shell sequence for cloning the public HTTPS repository into a temporary directory, optionally checking out a tag or commit before copying, and putting the entire skill directory in the consumer's `.opencode/skills/`. Give an explicit local-source substitution for developer testing while keeping the rest of the steps identical. Replace only the named installed directory on upgrade; restart OpenCode (including its server if one is running). Document removal of the exact old repo-wiki plugin spec and manually installed `llm-wiki` and `wiki-context` directories; preserve other config and `docs/wiki/`. Show both v2 prompts and the optional `AGENTS.md` reminder. Link to upstream Superpowers v2 setup only where needed. Summarize the same public path, migration, upgrade, and invocations in `README.md`.
- [ ] **Confirm green and verify upgrade behavior.** Run `make test`; expect every test to pass. In a disposable project with a preexisting installed directory containing a sentinel file, run the documented upgrade using the candidate as source. Verify the sentinel is gone, no second `repo-wiki-superpowers/` is nested inside the first, and `diff -r` between the installed directory and the candidate directory exits 0.

## Task 2: Prove fresh install and migration in OpenCode v2

**Files:** Disposable projects, baseline copies, and captured session output under `/tmp/opencode`; install guide from Task 1 if verification exposes a problem.

**Interfaces:** Consumes Task 1's documented install and migration sequence. Produces version, skill inventory, observed tool/reference reads, and diff evidence for Task 3's wiki and final report.

- [ ] **Set up a clean v2 runtime.** Use a separate v2 binary or isolated environment without replacing the workspace CLI. Record `opencode --version`. Use disposable home/config/data/cache paths and a private server (`--standalone` where supported); enable only the model access needed for the scenarios. Run the assertions in Git projects outside the publishing checkout. Get skill inventory from the v2 Skill API or its native picker; use the documented `@repo-wiki-superpowers` prompts in separate sessions and inspect tool/event history, not only the model's summary.
- [ ] **Fresh-install and maintain.** Start a Git project with `src/config.js` and a test asserting one known value, with no wiki or Superpowers. Follow the published clone/copy instructions using the candidate checkout as the source for prepublication testing. Assert that only `repo-wiki-superpowers` is listed from this package, both old IDs are absent, and the installed directory matches the candidate. Ask `@repo-wiki-superpowers Initialize the wiki for this repository.` Expect the schema/template references to be read and the index plus `repo-map.md`, `architecture.md`, and `open-questions.md` to be created with real source maps. Query the known value and require wiki and source citations. Introduce a dead internal link, snapshot the wiki, then run `@repo-wiki-superpowers Audit this repository's docs/wiki/.` Expect the audit checklist to be read, the dead link reported with its location, and `diff -r` against the snapshot to exit 0.
- [ ] **Fresh-install and brainstorm, with and without a wiki.** Enable Superpowers using its v2 instructions. On the existing-wiki run, set one load-bearing page to contradict the known value while leaving its source-map paths valid. Snapshot the wiki before the prompt. Invoke the documented brainstorming prompt with a small design request related to that value. Confirm that the index, load-bearing pages, code and tests are read before any design question or proposal, the contradiction is flagged, the code/test value wins, the wiki stays byte-identical, and the eventual design uses the proposal template's two sections and all three grounding categories. In a separate no-wiki run, confirm repository files, docs, tests, and recent history are inspected before questions, the proposal records no wiki, and no wiki is created. Choose a fixture question with a fixed answer in source and check the agent does not re-ask it.
- [ ] **Set up and execute the migration case.** In a second project, write the exact old plugin entry to `opencode.json` plus one unrelated inert fixture entry under the old `plugin` key. Copy the original `llm-wiki` folder to `.opencode/skills/llm-wiki/`. Create `docs/wiki/` with an index and the load-bearing pages: make `architecture.md` cite `src/config.js` while omitting its known setting, and use `open-questions.md` as the unrelated page. Include `src/` and `tests/` in the fixture source baseline. Save byte-for-byte copies of `docs/wiki/`, `src/`, and `tests/` outside the project. Follow the guide's removal, native install, and restart steps. Verify in the config that the repo-wiki entry was removed and the unrelated entry survived. Verify that `repo-wiki-superpowers` is listed and loads, `llm-wiki` is no longer listed, and `diff -r` against the entire pre-migration wiki snapshot exits 0 (including additions/deletions).
- [ ] **Prove the migrated install supports scoped updates.** Ask `@repo-wiki-superpowers Update docs/wiki/architecture.md to document the existing setting in src/config.js.` Inspect the resulting diff: the intended page must change substantively and cite the source with a refreshed `updated:` date; `cmp` on the unrelated page and recursive `diff -r` on `src/` and `tests/` must exit 0. Check the project diff for any edits outside `docs/wiki/` made after migration; maintain the index only if needed. Keep the before/after evidence and tool output in the disposable test area.
- [ ] **Record verification status by source.** Capture which scenarios passed against the candidate and the precise cause of any blocked check. Repeat the fresh installation from the public GitHub URL once the directory is on `main`; verify the installed revision rather than treating a local copy or the old remote tree as public-install proof.

## Task 3: Refresh the repository wiki and verify the final tree

**Files:** The eight existing `docs/wiki/` pages in the file map; fix other changed files only if an acceptance check exposes a migration-related issue.

**Interfaces:** Consumes the shipped skill and fixtures' verification evidence. Produces a source-grounded wiki and the final check results.

- [ ] **Refresh the source-mapped pages.** Update the index and overview for one skill; the repo map and architecture for the published directory and workflow boundaries; integrations and operations for native v2 installation, upstream Superpowers composition, upgrades and publishing; testing for Bun coverage and isolated smoke checks; open questions for real remaining uncertainties rather than retired plugin questions. Replace removed files in source maps with actual files used, one path per entry, and reconcile Makefile and pre-commit drift from `25f9944`. Set each content page's `updated:` and the index's date footer to the actual edit date. Do not recast historical designs as current sources of behavior.
- [ ] **Run the merged skill's audit against the publishing repo.** Load the candidate skill, invoke its audit workflow, and apply the bundled checklist: contradictions, orphans, missing links, unsupported claims, code drift (Git history plus candidate diff), index integrity, dates, and required frontmatter/sections. Record findings with locations, fix drift as requested, and re-audit the fixes. Check that the audit work stays scoped to `docs/wiki/`.
- [ ] **Run the final gates.** Run `make test`, `pre-commit run --all-files`, and `git diff --check`. Ensure new deliverables are visible to the Git-file-based hooks and unrelated files are excluded from the change. Expect no failures; if hooks apply fixes, inspect the edits and rerun the gates. Report exact commands, the v2 observations, and any separate post-publication check still pending.

Keep task diffs reviewable. Make commits or publish only when authorized; a local verification result does not imply the package is already on GitHub.
