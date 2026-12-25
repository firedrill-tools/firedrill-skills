# How changes get in

Every change is a pull request into `main`. It can be merged when the check named **Check** has
passed, every comment is answered and CodeRabbit has approved it. Checks run once the pull request
is no longer a draft, and CodeRabbit reviews it once then. It approves when nothing serious is open.
A new commit takes the approval away, so after fixes ask for another review with
`@coderabbitai review`.
Only the repository's owner may go around this, for an urgent fix.

Run the same checks on your computer, with Node 22 or newer and `zip`:

```sh
node tooling/check.mjs      # the skill, the plugin manifests and links
node tooling/commands.mjs   # the commands named here exist in the published CLI
```

## Before a pull request

What reviews have found so far, as things to check first:

- One pull request, one purpose.
- Every command, option and tool name exists in the published CLI and MCP server, also when it stands alone in a
  sentence. Copy each example and run it.
- A check that reads commands also meets quoted questions and text that only looks like an option. Add such a case
  when you change `tooling/`.
- A tool the checks need on your computer is named here.
- Say only what is enforced. When a rule changes, correct every file that states it.
- Put all fixes into one commit, then ask once for another review.
