---
type: synthesis
tags: [session-note]
sources: []
updated: 2026-12-10
status: stable
query: "Session note - agent roles locked to their model and effort, enforced by a hook"
---

# Session Note - 2026-12-10 - Agent roles locked, enforced by a hook

## What was attempted
v1.35.0 asked the controller to set the model on every dispatch; a rule that relies on being remembered drifts, and a dispatch could quietly pick a heavier or lighter model than the role needs.
The owner asked for the roles to be locked instead: each role carries its own model and effort, and a hook refuses any dispatch that tries to override them or uses a role-less agent type.
The locked roles then ran a real build (the BBQ FeedMe pipeline folder move: 6 builder tasks, each reviewed).

## What shipped (v1.36.0)
- Four roles in `agents/`: `lean-builder` (sonnet, high), `lean-reviewer` (now opus, high), and two new read-only roles, `lean-researcher` (investigation and web reads; opus, xhigh) and `lean-planner` (planning; opus, xhigh).
- `hooks/agent-roles.js`, a PreToolUse hook on `Agent`, registered in `settings.json`: denies any `model` or `effort` in a dispatch; denies general-purpose, `claude`, Explore, Plan and fork (a missing type counts as general-purpose), naming the role to use; passes `web-fetch`, `claude-code-guide` and `statusline-setup`; asks on any other type.
- `CLAUDE.md` "Fan-out roles" rewritten: names the four roles and their models, says never pass model or effort, and leaves tasks that need connectors or nested agents to the operator's call.
- Two prose promotions from the same BBQ session: [[concepts/front-door-with-boundary-test]] and [[playbooks/prove-leftovers-unused-before-deleting]].

## What was deferred
- Measuring the token saving of the locked roles against the 55.4M baseline of the 2026-12-08 note.

## Open threads
- Agent definitions load when a session starts; an edit mid-session needs a reload before a dispatch sees it (seen once: a reviewer ran on the old model right after its file changed).
- The machine's own `model` and `modelSettings` keys in `settings.json` are local preferences (deploy keeps them) and were left unstaged.
- From 2026-12-08, still open: `setup.sh` lacks `hooks` and `drift-check.ps1`; deploy never deletes a removed role.
