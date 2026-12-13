# Firedrill coding-agent plugin

This plugin packages the `firedrill` skill. For Claude Code it also adds the Firedrill MCP
server (`https://mcp.firedrill.run`), so one install gives the skill its tools; the other
clients get the skill and add the MCP server separately (see README.md). It contains no
credentials, automatic login or hooks, and installing it runs nothing.

Use this plugin **or** the separate skill and MCP installs, not both. `npx @firedrill-run/cli
setup` does either for you.

## Claude Code

```sh
claude plugin marketplace add firedrill-tools/firedrill-skills
claude plugin install firedrill@firedrill --scope project
```

Sign in when Claude Code first uses Firedrill, or with `/mcp`.

## Codex

```sh
codex plugin marketplace add firedrill-tools/firedrill-skills
codex plugin add firedrill@firedrill
codex mcp add firedrill --url https://mcp.firedrill.run && codex mcp login firedrill
```

If your Codex version has no `plugin add`, install from the added marketplace with
`/plugins`. Start a new session afterwards.

## Grok Build (Cursor) and Kimi

`.cursor-plugin/marketplace.json` and `kimi-marketplace.json` describe the same plugin for
those clients' local marketplace installs.

## Packaging

`node tooling/package.mjs <new-output-folder>` builds the plugin archives for every client.
It never installs or publishes.
