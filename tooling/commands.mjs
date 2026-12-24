/**
 * Checks that every `firedrill` command and option named in the Markdown files exists in the
 * published CLI, by reading its help:
 *   node tooling/commands.mjs
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(import.meta.url), "../..");
const help = execFileSync("npx", ["-y", "@firedrill-run/cli@latest", "--help"], {
  cwd: tmpdir(), // so a firedrill installed in this folder isn't used instead
  encoding: "utf8",
  env: { ...process.env, FIREDRILL_TELEMETRY: "0" },
});

// "  firedrill login | logout | whoami  Sign this terminal in": the words between bars.
const commands = new Set();
for (const [, line] of help.matchAll(/^ {2}firedrill (.+)$/gm)) {
  const usage = line.split(/ {2,}/)[0].replace(/\[[^\]]*\]|<[^>]*>|"[^"]*"/g, "");
  for (const part of usage.split("|")) commands.add(part.trim().split(" ")[0]);
}
const options = new Set(help.match(/--[a-z][a-z-]*/g));
if (commands.size < 10) throw new Error("Couldn't read the commands in the CLI's help.");

const wrong = [];
let named = 0;
for (const file of readdirSync(root, { recursive: true }).filter((f) => f.endsWith(".md") && !/(^|[\\/])(\.git|node_modules|\.local)[\\/]/.test(f))) {
  const text = readFileSync(join(root, file), "utf8");
  const blocks = [...text.matchAll(/^ *```.*\n([\s\S]*?)^ *```/gm)].flatMap((m) => m[1].split("\n"));
  // A command in a sentence can continue on the next line.
  const inline = [...text.replace(/^ *```.*\n[\s\S]*?^ *```/gm, "").matchAll(/`([^`]+)`/g)].map((m) => m[1].replace(/\s+/g, " "));
  for (const code of [...blocks, ...inline]) {
    const used = /^\s*(?:npx (?:-y )?@firedrill-run\/cli|firedrill) ([a-z][a-z-]*)(.*)$/.exec(code);
    if (!used) continue;
    named++;
    if (!commands.has(used[1])) wrong.push(`${file}: there is no "firedrill ${used[1]}"`);
    for (const option of used[2].match(/--[a-z][a-z-]*/g) ?? [])
      if (!options.has(option)) wrong.push(`${file}: "firedrill ${used[1]}" has no ${option}`);
  }
}
if (!named) wrong.push("No commands were found in the Markdown files.");
if (wrong.length) {
  console.error(wrong.join("\n"));
  process.exit(1);
}
console.log(`All ${named} commands named here exist in the published CLI.`);
