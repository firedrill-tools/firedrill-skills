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
