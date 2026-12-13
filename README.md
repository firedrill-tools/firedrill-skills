# Firedrill skill

[Firedrill](https://firedrill.run) tests web apps with AI users. Each AI user has its own
persona, uses your app in a real browser, on localhost or a deployed address, and reports what
happened: where they succeeded, where they struggled or gave up, with evidence and next steps.
Results are simulated behaviour, not measured human behaviour, and there is no pass or fail.

This repository holds the `firedrill` skill: instructions that teach a coding agent (Claude
Code, Codex, Grok Build (Cursor), VS Code and others) when and how to test the app it builds
with Firedrill, and how to act on the findings. The skill is instructions only. It contains no
credentials, binary or runtime, and installing it runs nothing.

## The quickest way

```sh
npx @firedrill-run/cli setup
```

It finds your coding agents and asks, with checkboxes, which to set up and what to add: the
Firedrill MCP server, this skill, and for Claude Code the plugin that bundles both.

## Install the skill

```sh
npx skills add firedrill-tools/firedrill-skills
```

- Installs into the project by default. Add `-g` for a global install.
- Target one client with `-a <agent>`, for example `-a claude-code` or `-a codex`.
- Update with `npx skills update firedrill`; remove with `npx skills remove firedrill`.

Clients without skills CLI support can copy `skills/firedrill/` into their skills or
instructions folder.

## The MCP server

The skill works through the Firedrill MCP server at `https://mcp.firedrill.run` (Streamable
HTTP, sign-in in the browser, no API key):

```sh
claude mcp add --transport http firedrill https://mcp.firedrill.run
codex mcp add firedrill --url https://mcp.firedrill.run && codex mcp login firedrill
```

Grok Build (Cursor): add `{ "mcpServers": { "firedrill": { "url": "https://mcp.firedrill.run" } } }`
to `.cursor/mcp.json`. VS Code: add
`{ "servers": { "firedrill": { "type": "http", "url": "https://mcp.firedrill.run" } } }` to
`.vscode/mcp.json`.

## Apps on localhost

The MCP server can't reach your computer. Your agent shares a local app with the CLI, then
passes the printed address to Firedrill:

```sh
npx @firedrill-run/cli tunnel 3000
```

## Plugin

The repository root is also a plugin for clients with plugin marketplaces. For Claude Code it
adds the MCP server as well as the skill. Use the plugin or the separate installs above, not
both. See [PLUGIN.md](PLUGIN.md).

## Then ask your agent

> Use Firedrill to check that a new customer can sign up on localhost:3000, then fix what the
> AI users ran into.

Docs: [docs.firedrill.run](https://docs.firedrill.run).

## License

See [LICENSE.md](LICENSE.md).
