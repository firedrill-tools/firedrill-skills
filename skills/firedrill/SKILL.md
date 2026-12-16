---
name: firedrill
description: Test a web app with Firedrill's AI users, who use it in real browsers and report where they succeeded, struggled or gave up. Use after building or changing a user-facing flow (sign-up, checkout, onboarding, settings), before opening a pull request, or when asked to check that people can do something in the app, on localhost or a deployed address.
---

# Testing with Firedrill

Firedrill runs simulations: AI users with distinct personas open the app in real browsers,
try to do what you ask about, and report what happened. Results are simulated behaviour, not
measured human behaviour, and there is no pass or fail: read what each AI user did.

## When to use it

- After changing something people use: a form, a flow, navigation, copy, errors.
- Before a pull request, to see whether a change made a flow harder.
- When asked "can someone …?", "is … confusing?", "does … still work?".

## How

Prefer the Firedrill MCP tools when they are available; otherwise use the `firedrill` CLI
(`npx @firedrill-run/cli` works without installing it).

1. **Get an address Firedrill's browsers can reach.**
   - A deployed app (production, staging, a preview): use its address as it is.
   - An app on this computer (localhost, 127.0.0.1, a private address): run
     `firedrill tunnel <port or address>` in the background (for example
     `firedrill tunnel 3000`). It prints a public address; keep it running while the
     simulation runs, and stop it afterwards. With `--json` it prints
     `{"url": "...", "local": "...", "provider": "..."}`.
   - A separate backend on another port: add `--backend localhost:8000`.
2. **Start a simulation** with the address and a question about what people should be able
   to do: MCP `start_simulation`, or `firedrill run <address> "<question>"`.
   Ask about outcomes ("Can a new customer sign up and create a project?"), not steps.
   Use a saved audience (`list_audiences`, `firedrill audiences`) when the app has one, and a
   saved sign-in (`firedrill sign-ins`) for pages behind a login.
3. **Wait for it**: MCP `wait_for_simulation` (call again while it is still going), or the CLI,
   which follows it to the end. Give the person the watch link so they can watch live.
4. **Act on the findings**: read `findings` and `next_steps`; `fix_prompt` (MCP) or
   `firedrill prompt <id>` has them as instructions. Fix what they found.
5. **Check the fix**: `rerun_simulation` / `firedrill rerun <id>` runs the same AI users again.
   Ask follow-up questions about a run with `ask_about_simulation` / `firedrill ask <id> "…"`.

## A flow that isn't built yet

Screens from a design tool or mock-ups can be tried before any code exists: MCP
`start_screenshot_simulation` (images in order, as base64 or public addresses) or
`firedrill screenshots ./flow "<question>"` (files or a folder, sorted by name, up to 20).
The AI users look at each screen and say what they would do; nothing is clicked or saved, so
say that it can't show whether clicks, form checks or saving work.

## Good to know

- Simulations spend credits: `get_credits` / `firedrill credits --users 3` shows the cost first.
- Keep runs small while iterating (1 to 3 AI users, 10 to 20 steps), larger before release.
- In CI, use a workspace API key (`firedrill keys create "CI"`) as `FIREDRILL_API_KEY`.
- Don't invent results: report what the AI users did, quoting their words where useful.
