import { expect, test } from "bun:test";
import { readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { basename, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const skillName = "repo-wiki-superpowers";
const skillDir = `skills/.curated/${skillName}`;
const entryPath = `${skillDir}/SKILL.md`;
const repoUrl = "https://github.com/cwimmer/opencode-repo-wiki-superpowers";
const catalogUrl = "https://raw.githubusercontent.com/cwimmer/opencode-repo-wiki-superpowers/main/skills/.curated/";
const legacyPlugin = `${skillName}@git+${repoUrl}.git#v0.1.0`;
const read = (file) => readFileSync(join(root, file), "utf8");

function markdownFiles(dir) {
  return readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    const file = `${dir}/${entry.name}`;
    if (entry.isDirectory()) return markdownFiles(file);
    return entry.name.endsWith(".md") ? [file] : [];
  });
}

test("publishes exactly one Agent Skill", () => {
  const entries = markdownFiles("skills").filter((file) => basename(file) === "SKILL.md");
  expect(entries).toEqual([entryPath]);
  const frontmatter = read(entryPath).match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  expect(frontmatter).not.toBeNull();
  const { name, description } = Bun.YAML.parse(frontmatter[1]);
  expect(name).toBe(basename(skillDir));
  expect(name).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  expect(name.length).toBeLessThanOrEqual(64);
  expect(typeof description).toBe("string");
  expect(description.trim().length).toBeGreaterThan(0);
  expect(description.length).toBeLessThanOrEqual(1024);
  for (const trigger of [/initializ/i, /updat/i, /query/i, /audit/i, /brainstorm/i]) {
    expect(description).toMatch(trigger);
  }
});

test("links all bundled references from the entry point", () => {
  expect(markdownFiles("skills")).toContain(entryPath);
  const links = Array.from(read(entryPath).matchAll(/\[[^\]\n]+\]\((references\/[^)]+)\)/g), (match) => match[1]);
  const base = realpathSync(join(root, skillDir));
  for (const file of ["wiki-schema.md", "page-templates.md", "audit-checklist.md", "proposal-sections.md"]) {
    const target = `references/${file}`;
    expect(links).toContain(target);
    const resolved = realpathSync(join(base, target));
    expect(relative(base, resolved).startsWith(`..${sep}`)).toBe(false);
    expect(statSync(resolved).isFile()).toBe(true);
    expect(readFileSync(resolved, "utf8").trim()).not.toBe("");
  }
});

test("HTTP catalog lists the single skill and all its files", () => {
  expect(markdownFiles("skills/.curated")).toContain(entryPath);
  expect(readdirSync(join(root, "skills/.curated"))).toContain("index.json");
  const { skills } = JSON.parse(read("skills/.curated/index.json"));
  expect(skills).toHaveLength(1);
  const [{ name, version, files }] = skills;
  expect(name).toBe(skillName);
  expect(typeof version).toBe("string");
  expect(version).toMatch(/^[1-9]\d*$/);
  expect([...files].sort()).toEqual(markdownFiles(skillDir)
    .map((file) => relative(skillDir, file).split(sep).join("/")).sort());
});

for (const file of ["README.md", "docs/INSTALL.md"]) {
  test(`${file} documents installation and migration`, () => {
    const doc = read(file);
    expect(doc).toContain(`${repoUrl}/tree/main/${skillDir}`);
    const config = doc.match(/```json\n([\s\S]*?)\n```/);
    expect(config).not.toBeNull();
    expect(JSON.parse(config[1]).skills).toEqual([catalogUrl]);
    expect(doc).toContain(legacyPlugin);
    expect(doc).toMatch(/\bremov(e|ing)\b/i);
    expect(doc).toMatch(/\bupgrad(e|es|ing)\b/i);
    expect(doc).toContain(`@${skillName} Audit this repository's docs/wiki/.`);
    expect(doc).toContain(`Use @${skillName} for wiki context before asking design questions.`);
  });
}

for (const dir of ["skills", "docs/wiki"]) {
  test(`uses standard Markdown links under ${dir}/`, () => {
    for (const file of markdownFiles(dir)) {
      expect(read(file), file).not.toMatch(/\[\[[^\]\n]+?\]\]/);
    }
  });
}
