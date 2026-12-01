# Install `repo-wiki-superpowers`

Install `repo-wiki-superpowers` through OpenCode v2's [remote HTTP catalog support](https://opencode.ai/docs/skills/#catalogs). The catalog serves one [skill directory](https://github.com/cwimmer/opencode-repo-wiki-superpowers/tree/main/skills/.curated/repo-wiki-superpowers) with both workflows and their references.

## Install in an OpenCode v2 project

In the consuming project's `opencode.json` (or `opencode.jsonc`), add the
catalog base URL to the top-level `skills` array. If the array already exists,
append the URL and keep the other entries.

```json
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "https://raw.githubusercontent.com/cwimmer/opencode-repo-wiki-superpowers/main/skills/.curated/"
  ]
}
```

Restart OpenCode (including its background server, if in use). OpenCode fetches
`index.json` from the base URL and downloads the skill and its references.
Use the base URL shown above, with the trailing slash. Then invoke
`@repo-wiki-superpowers` as shown below.

## Upgrade

For the `main` URL, restart OpenCode to pick up a newer catalog version. To
pin the catalog, replace `main` in the URL with a tag or commit that contains
`skills/.curated/index.json`. To upgrade a pinned install, change the ref in
the URL and restart. Existing `docs/wiki/` files are unaffected.

## Migrate from the v1 plugin

1. Remove `repo-wiki-superpowers@git+https://github.com/cwimmer/opencode-repo-wiki-superpowers.git#v0.1.0`
   from the old `plugin` list in `opencode.json` or `opencode.jsonc`. Remove
   the equivalent entry if you used another tag, commit, or transport. If the
   list becomes empty, remove the key. Preserve unrelated plugin entries;
   consult their migration instructions as needed for v2. Remove a local
   `.opencode/plugins/repo-wiki-superpowers.js` loader if you copied one.
2. Remove any manually installed `llm-wiki` and `wiki-context` folders from
   project or global skill directories. If you previously copied
   `repo-wiki-superpowers` into `.opencode/skills/`, remove that copy too.
   Keep `docs/wiki/` as it is.
3. Add the catalog URL as above, restart OpenCode, and verify that
   `repo-wiki-superpowers` is discoverable and the two old IDs are absent.
4. Update prompts and `AGENTS.md` references to use the new ID.

## Invoke either workflow

**Maintain the wiki** (no Superpowers installation required):

```text
@repo-wiki-superpowers Audit this repository's docs/wiki/.
```

You can also ask to initialize the wiki, update a page from source, or query it.

**Use wiki context** with [Superpowers installed for OpenCode v2](https://github.com/obra/superpowers/blob/main/docs/README.opencode.md#installation)
(currently OpenCode 2.0.4+ and a `plugins` entry for Superpowers):

```text
Use the Superpowers brainstorming skill for this task.
Use @repo-wiki-superpowers for wiki context before asking design questions.
```

To make this a project default, add to `AGENTS.md`:

> During Superpowers brainstorming, load `repo-wiki-superpowers` and follow
> **Use wiki context** before asking design questions or proposing a design.

## Local development

To test a candidate catalog, serve `skills/.curated/` over HTTP and use its
base URL in a separate consuming project's `skills` array. Keep `index.json`
and the skill directory at the same level. Increment the catalog entry's
`version` when its published files change so OpenCode refreshes its cache.
Run `make test` in the publishing checkout.
