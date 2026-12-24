# How changes get in

Every change is a pull request into `main`. It can be merged when the check named **Check** has
passed and every comment is answered. Checks run once the pull request is no longer a draft, and
CodeRabbit reviews it once then; after fixes, ask for another review with `@coderabbitai review`.
Only the repository's owner may go around this, in an emergency.

Run the same checks on your computer, with Node 22 or newer and `zip`:

```sh
node tooling/check.mjs      # the skill, the plugin manifests and links
node tooling/commands.mjs   # the commands named here exist in the published CLI
```
