/**
 * Checks what people install from this repository, for pull requests and by hand:
 *   node tooling/check.mjs
 * The packager checks plugin.json and every link in the packaged files. This adds: the
 * manifests kept here say the same as plugin.json, and the skill's front matter is valid.
 * Commands named in the text are checked by commands.mjs.
 */
import { deepStrictEqual, match, ok, strictEqual } from "node:assert";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(import.meta.url), "../..");
const json = (path) => JSON.parse(readFileSync(path, "utf8"));
const work = mkdtempSync(join(realpathSync(tmpdir()), "firedrill-skills-"));
try {
  const out = join(work, "out");
  execFileSync(process.execPath, [join(root, "tooling/package.mjs"), out], { stdio: ["ignore", "ignore", "inherit"] });
  const packaged = join(out, "marketplace/plugins/firedrill");
  for (const name of ["plugin.json", ".claude-plugin/plugin.json", ".codex-plugin/plugin.json", ".cursor-plugin/plugin.json", "kimi.plugin.json"])
    deepStrictEqual(json(join(root, name)), json(join(packaged, name)), `${name} doesn't match plugin.json and tooling/package.mjs`);

  // The marketplaces name a plugin folder that holds that client's manifest.
  for (const [marketplace, manifest] of [
    [".claude-plugin/marketplace.json", ".claude-plugin/plugin.json"],
    [".cursor-plugin/marketplace.json", ".cursor-plugin/plugin.json"],
    [".agents/plugins/marketplace.json", ".codex-plugin/plugin.json"],
    ["kimi-marketplace.json", "kimi.plugin.json"],
  ])
    for (const plugin of json(join(root, marketplace)).plugins) {
      const source = typeof plugin.source === "string" ? plugin.source : plugin.source.path;
      strictEqual(json(join(root, source, manifest)).name, plugin.name ?? plugin.id, marketplace);
    }

  for (const name of readdirSync(join(root, "skills"), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)) {
    const front = /^---\n([\s\S]*?)\n---\n/.exec(readFileSync(join(root, "skills", name, "SKILL.md"), "utf8"));
    ok(front, `skills/${name}/SKILL.md has no front matter`);
    // One plain "key: value" a line, which every client's YAML reader takes the same way.
    const values = new Map();
    for (const line of front[1].split("\n")) {
      const [, key, text] = /^([a-z][a-z-]*): +(\S.*)$/.exec(line) ?? [];
      ok(key && !values.has(key), `skills/${name}: can't read "${line}" in the front matter`);
      ok(!/: | #|:$|^[\[\]{}>|*&!%#`@"',?-]/.test(text), `skills/${name}: "${key}" would need quotes in YAML`);
      values.set(key, text.trim());
    }
    const value = (key) => values.get(key) ?? "";
    strictEqual(value("name"), name, "A skill's name is its folder's name");
    match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    const description = value("description").length;
    ok(description > 0 && description <= 1024, `skills/${name}: the description needs 1 to 1024 characters, not ${description}`);
  }
  console.log("The skill, the plugin and every client's manifest are in order.");
} finally {
  rmSync(work, { recursive: true, force: true });
}
