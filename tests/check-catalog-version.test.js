import { expect, test } from "bun:test";
import { spawnSync, execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const checker = fileURLToPath(new URL("../scripts/check-catalog-version.mjs", import.meta.url));
const workflow = fileURLToPath(new URL("../.github/workflows/catalog-version.yml", import.meta.url));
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
    const unpublished = commit();
    manifest("9");
    const before = commit();
    run({ before, unpublished, commit, write, manifest, check, cwd, git });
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

test("requires a bump for a tracked reference rename", () => {
  fixture(({ before, commit, manifest, check, git }) => {
    git("mv", `${skill}/references/schema.md`, `${skill}/references/new.md`);
    manifest("9", ["SKILL.md", "references/new.md"]);
    const result = check(before, commit());
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("Increase version");
  });
});

test("allows initial publication and repository-only changes", () => {
  fixture(({ before, unpublished, commit, write, check }) => {
    expect(check(unpublished, before).status).toBe(0);
    write("README.md", "repository docs");
    expect(check(before, commit()).status).toBe(0);
  });
});

test("rejects an unlisted tracked reference even on first publication or with a bump", () => {
  fixture(({ before, unpublished, commit, write, manifest, check }) => {
    write(`${skill}/references/new.md`, "new reference");
    manifest("10");
    const candidate = commit();
    for (const base of [before, unpublished]) {
      const result = check(base, candidate);
      expect(result.status).toBe(1);
      expect(result.stderr).toContain(`Unlisted: ${skill}/references/new.md`);
    }
  });
});

test("rejects a deleted reference still listed after a bump", () => {
  fixture(({ before, commit, manifest, check, cwd }) => {
    rmSync(join(cwd, skill, "references/schema.md"));
    manifest("10");
    const result = check(before, commit());
    expect(result.status).toBe(1);
    expect(result.stderr).toContain(`Missing: ${skill}/references/schema.md`);
  });
});

test("rejects duplicate catalog file entries", () => {
  fixture(({ before, commit, manifest, check }) => {
    manifest("10", ["SKILL.md", "references/schema.md", "references/schema.md"]);
    const result = check(before, commit());
    expect(result.status).toBe(1);
    expect(result.stderr).toContain(`Duplicate: ${skill}/references/schema.md`);
  });
});

test("rejects a version-only rollback", () => {
  fixture(({ before, commit, manifest, check }) => {
    manifest("8");
    const result = check(before, commit());
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("cannot decrease from 9 to 8");
  });
});

test("checks the proposed merge result for a one-commit PR and its correction", () => {
  fixture(({ before, commit, write, manifest, git, cwd }) => {
    const config = Bun.YAML.parse(readFileSync(workflow, "utf8"));
    const { run } = config.jobs["check-version"].steps.find((step) => step.run);
    const checkMerge = () => spawnSync("bash", ["-e", "-c", run], {
      cwd, encoding: "utf8", env: { ...Bun.env, EVENT: "pull_request", BEFORE: "", AFTER: "" },
    });
    write("scripts/check-catalog-version.mjs", readFileSync(checker));
    write("README.md", "new base commit");
    const base = commit();
    const merge = (head) => {
      git("checkout", "-q", "--detach", base);
      git("-c", "user.name=Test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false", "merge", "--no-ff", "--no-edit", head);
      return checkMerge();
    };
    git("checkout", "-q", "--detach", before);
    write(`${skill}/references/schema.md`, "PR changes the schema");
    const head = commit();
    const failure = merge(head);
    expect(failure.status).toBe(1);
    expect(failure.stderr).toContain("Increase version");

    git("checkout", "-q", "--detach", head);
    manifest("10");
    expect(merge(commit()).status).toBe(0);
  });
});
