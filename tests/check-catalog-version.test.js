import { expect, test } from "bun:test";
import { spawnSync, execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const checker = fileURLToPath(new URL("../scripts/check-catalog-version.mjs", import.meta.url));
const catalog = "skills/.curated/index.json";
const skill = "skills/.curated/repo-wiki-superpowers";

function fixture(run) {
  const cwd = mkdtempSync(join(tmpdir(), "catalog-version-"));
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
  const write = (file, content) => {
    mkdirSync(join(cwd, dirname(file)), { recursive: true });
    writeFileSync(join(cwd, file), content);
  };
  const manifest = (version, files = ["SKILL.md", "references/schema.md"]) => {
    write(catalog, JSON.stringify({ skills: [{ name: "repo-wiki-superpowers", version, files }] }));
  };
  const commit = () => {
    git("add", "--all");
    git("-c", "user.name=Test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false", "commit", "-qm", "fixture");
    return git("rev-parse", "HEAD");
  };
  const check = (before, after) => spawnSync("node", [checker, before, after], { cwd, encoding: "utf8" });
  try {
    git("init", "-q");
    write(`${skill}/SKILL.md`, "instructions");
    write(`${skill}/references/schema.md`, "schema");
    write(`${skill}/references/new.md`, "another reference");
    const unpublished = commit();
    manifest("9");
    const before = commit();
    run({ before, unpublished, commit, write, manifest, check, cwd });
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

test("rejects an unchanged or lower version when a published reference changes", () => {
  fixture(({ before, commit, write, manifest, check }) => {
    write(`${skill}/references/schema.md`, "updated schema");
    const unchanged = check(before, commit());
    expect(unchanged.status).toBe(1);
    expect(unchanged.stderr).toContain("Increase version");
    manifest("8");
    expect(check(before, commit()).status).toBe(1);
    manifest("10");
    expect(check(before, commit()).status).toBe(0);
  });
});

test("requires a bump when the catalog starts or stops publishing a file", () => {
  fixture(({ before, commit, manifest, check }) => {
    manifest("9", ["SKILL.md", "references/new.md"]);
    const result = check(before, commit());
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("Increase version");
  });
});

test("allows initial publication and changes outside the catalog file list", () => {
  fixture(({ before, unpublished, commit, write, check }) => {
    expect(check(unpublished, before).status).toBe(0);
    write("README.md", "repository docs");
    write(`${skill}/scratch.md`, "unpublished");
    expect(check(before, commit()).status).toBe(0);
  });
});
