---
id: general
name: The whole repository
---

What this is: a public skill and plugin that teach coding agents to test web apps with Firedrill.
People install it as it is on `main`.

- Commands, options and tool names in the instructions exist in the published `@firedrill-run/cli`
  and MCP server, and the examples work when copied.
- The instructions work for any web app and in every coding agent listed in the README. Flag anything
  that assumes one app, one framework or one agent.
- Installing it runs nothing: no hooks, scripts or programs in what is packaged.
- No credentials, personal details or private addresses, in files or in examples.
- What AI users do is described as simulated behaviour, never as what real people did, and never as a
  pass or a fail.
- The skill's description says what it does and when to use it, because agents choose it by that text.
- Every client's manifest says the same as `plugin.json`, and a change to what people install raises
  the version there.
- Instructions are short: an agent reads all of them each time. Flag repetition.
- Skip style, naming and formatting.

Not worth a comment, unless what someone installs breaks:

- Another way to say what an instruction already says clearly.
- A case that can only happen in our own check in `tooling/`.
