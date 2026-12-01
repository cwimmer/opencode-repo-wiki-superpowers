import { execFileSync } from "node:child_process";
import process from "node:process";

const root = "skills/.curated";
const index = `${root}/index.json`;
const skill = "repo-wiki-superpowers";
const directory = `${root}/${skill}`;
const git = (...args) => execFileSync("git", args, { encoding: "utf8" });

function readEntry(revision) {
  if (!git("ls-tree", "--name-only", revision, "--", index).trim()) return null;

  const entry = JSON.parse(git("show", `${revision}:${index}`)).skills.find(({ name }) => name === skill);
  if (!entry || typeof entry.version !== "string" || !/^[1-9]\d*$/.test(entry.version)) {
    throw new Error(`${index} at ${revision} must contain ${skill} with a positive integer version string.`);
  }
  if (!Array.isArray(entry.files) || entry.files.some((file) =>
    typeof file !== "string" || file.includes("\\") || file.split("/").some((part) => !part || part === "." || part === ".."))) {
    throw new Error(`${index} at ${revision} must use relative file paths.`);
  }
  return entry;
}

function validateFiles(revision, files) {
  const tracked = new Set(git("ls-tree", "-r", "-z", "--name-only", revision, "--", `${directory}/`)
    .split("\0").filter(Boolean));
  const listed = new Set();
  const issues = new Set();

  for (const file of files) {
    const path = `${directory}/${file}`;
    if (listed.has(path)) issues.add(`Duplicate: ${path}`);
    if (!tracked.has(path)) issues.add(`Missing: ${path}`);
    listed.add(path);
  }
  for (const path of tracked) {
    if (!listed.has(path)) issues.add(`Unlisted: ${path}`);
  }
  if (!tracked.has(`${directory}/SKILL.md`)) issues.add(`Missing: ${directory}/SKILL.md`);

  if (issues.size) throw new Error(`${index} does not match the curated files at ${revision}:\n${[...issues].join("\n")}`);
}

function check(before, after) {
  if (![before, after].every((revision) => /^[\da-f]{40}$/.test(revision))) {
    throw new Error("Usage: node scripts/check-catalog-version.mjs <before-sha> <after-sha>");
  }
  const current = readEntry(after);
  if (!current) throw new Error(`Missing: ${index} at ${after}. Restore the published catalog.`);
  validateFiles(after, current.files);

  const previous = readEntry(before);
  if (!previous) return; // First publication has no prior version to exceed.

  const previousVersion = BigInt(previous.version);
  const currentVersion = BigInt(current.version);
  if (currentVersion < previousVersion) {
    throw new Error(`Version in ${index} cannot decrease from ${previous.version} to ${current.version}.`);
  }

  const oldFiles = new Set(previous.files);
  const newFiles = new Set(current.files);
  const files = [...new Set([...oldFiles, ...newFiles])];
  const listChanged = files.some((file) => oldFiles.has(file) !== newFiles.has(file));
  const paths = files.map((file) => `:(literal)${directory}/${file}`);
  const contentChanged = git("diff", "--name-only", before, after, "--", ...paths).length > 0;
  if ((listChanged || contentChanged) && currentVersion === previousVersion) {
    throw new Error(`Published files changed. Increase version in ${index} above ${previous.version} (found ${current.version}).`);
  }
}

try {
  check(...process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
