# Install `repo-wiki-superpowers`

Install the [skill directory on GitHub](https://github.com/cwimmer/opencode-repo-wiki-superpowers/tree/main/skills/.curated/repo-wiki-superpowers). One skill maintains `docs/wiki/` and brings it into Superpowers brainstorming.

## Install in an OpenCode v2 project

From the consuming project's root, run the following in a POSIX shell. This
installs the current `main` branch over HTTPS. To pin a tag or commit, uncomment
the checkout line and replace `<tag-or-commit>` before running it.

```sh
(
  set -eu
  tmp=$(mktemp -d)
  trap 'rm -rf "$tmp"' EXIT
  git clone --branch main https://github.com/cwimmer/opencode-repo-wiki-superpowers.git "$tmp/repo"
  source_repo="$tmp/repo"
  # git -C "$source_repo" checkout --detach '<tag-or-commit>'
  src="$source_repo/skills/.curated/repo-wiki-superpowers"
  dest=".opencode/skills/repo-wiki-superpowers"
  test -f "$src/SKILL.md"
  test -d "$src/references"
  mkdir -p .opencode/skills
  rm -rf "$dest"
  cp -R "$src" "$dest"
)
```

Restart OpenCode (restart its background server too if in use). OpenCode
[discovers](https://opencode.ai/docs/skills/#discovery)
`.opencode/skills/repo-wiki-superpowers/` automatically. Look for
`repo-wiki-superpowers` in the skill picker. The references live next to
`SKILL.md` in the copied directory. Repeat the install per project as needed.

## Upgrade

Run the same install steps with the newer revision, then restart OpenCode.
The commands replace only the installed `repo-wiki-superpowers` directory.
Existing `docs/wiki/` files are unaffected.

## Migrate from the v1 plugin

1. Remove `repo-wiki-superpowers@git+https://github.com/cwimmer/opencode-repo-wiki-superpowers.git#v0.1.0`
   from the old `plugin` list in `opencode.json` or `opencode.jsonc`. Remove
   the equivalent entry if you used another tag, commit, or transport. If the
   list becomes empty, remove the key. Preserve unrelated plugin entries;
   consult their migration instructions as needed for v2. Remove a local
   `.opencode/plugins/repo-wiki-superpowers.js` loader if you copied one.
2. Remove any manually installed `llm-wiki` and `wiki-context` folders from
   project or global skill directories. Keep `docs/wiki/` as it is.
3. Install the new directory as above, restart OpenCode, and verify that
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

To test a candidate checkout, omit the `git clone` line and set `source_repo`
to the absolute path of that checkout. Run the rest of the install block from
a separate consuming project. In the publishing checkout, run `make test`.
