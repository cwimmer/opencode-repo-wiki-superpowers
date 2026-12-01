import { execFileSync } from "node:child_process";
import process from "node:process";

const root = "skills/.curated";
const index = `${root}/index.json`;
const skill = "repo-wiki-superpowers";
const git = (...args) => execFileSync("git", args, { encoding: "utf8" });

function readEntry(revision) {
  if (!git("ls-tree", "--name-only", revision, "--", index).trim()) return null;

  const entry = JSON.parse(git("show", `${revision}:${index}`)).skills.find(({ name }) => name === skill);
  if (!entry || typeof entry.version !== "string" || !/^[1-9]\d*$/.test(entry.version)) {
    throw new Error(`${index} at ${revision} must contain ${skill} with a positive integer version string.`);
  }
  if (!Array.isArray(entry.files) || !entry.files.includes("SKILL.md") || entry.files.some((file) =>
    typeof file !== "string" || file.includes("\\") || file.split("/").some((part) => !part || part === "." || part === ".."))) {
    throw new Error(`${index} at ${revision} must list SKILL.md and use relative file paths.`);
  }
  return entry;
}

function check(before, after) {
  if (![before, after].every((revision) => /^[\da-f]{40}$/.test(revision))) {
    throw new Error("Usage: node scripts/check-catalog-version.mjs <before-sha> <after-sha>");
  }
  const previous = readEntry(before);
  const current = readEntry(after);
  if (!previous) return; // First publication has no prior version to exceed.
  if (!current) throw new Error(`The push removed ${index}. Restore the published catalog.`);

  const oldFiles = new Set(previous.files);
  const newFiles = new Set(current.files);
  const files = [...new Set([...oldFiles, ...newFiles])];
  const listChanged = files.some((file) => oldFiles.has(file) !== newFiles.has(file));
  const paths = files.map((file) => `:(literal)${root}/${skill}/${file}`);
  const contentChanged = git("diff", "--name-only", before, after, "--", ...paths).length > 0;
  if ((listChanged || contentChanged) && BigInt(current.version) <= BigInt(previous.version)) {
    throw new Error(`Published files changed. Increase version in ${index} above ${previous.version} (found ${current.version}).`);
  }
}

try {
  check(...process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
