// Copies operad's JSON Schemas to the address each one names in its `$id`,
// so that an editor can fetch what a settings file's `$schema` points to.
//
//   node scripts/copy-schemas.mjs /path/to/operad
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = "https://operad.io/";
const repo = process.argv[2];
if (repo === undefined) {
  console.error("usage: node scripts/copy-schemas.mjs /path/to/operad");
  process.exit(2);
}
const git = (...args) => execFileSync("git", ["-C", repo, ...args], { encoding: "utf8", maxBuffer: 16 << 20 });
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const written = new Map();
// What is committed on main is published, not what lies in the folder.
for (const file of git("ls-tree", "-r", "--name-only", "main").split("\n").filter((name) => name.endsWith(".schema.json"))) {
  const text = git("show", `main:${file}`);
  const id = JSON.parse(text).$id;
  if (typeof id !== "string" || !id.startsWith(`${SITE}schemas/`) || id.includes("..")) throw new Error(`${file}: its $id is not under ${SITE}schemas/`);
  const path = id.slice(SITE.length);
  if (written.has(path) && written.get(path) !== text) throw new Error(`${file}: another schema with the same $id differs`);
  written.set(path, text);
}
rmSync(join(root, "schemas"), { recursive: true, force: true });
for (const [path, text] of written) {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
}
console.log(`${written.size} schemas written to schemas/`);
