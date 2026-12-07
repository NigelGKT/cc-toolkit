---
type: synthesis
tags: [session-note]
sources: []
updated: 2026-12-08
status: stable
query: "Session note - lean subagent roles for token-efficient fan-out"
---

# Session Note - 2026-12-08 - Lean subagent roles for token-efficient fan-out

## What was attempted
A subagent-driven build in the BBQ project (29 agents, 534 actions) used 55.4M input tokens and 0.55M output, so the input side was analysed from the agent logs.
Each action re-sends the whole context so far, so a run's input is the sum of its context sizes: a fixed start-up bundle plus a trail that grows with every action.
About half (27M) was the start-up bundle of about 51k tokens per general-purpose agent; the other half was trail growth (median 3.8k per action, so long runs get dearer per action).
Do-nothing agents measured the bundle: full tool set 50.1k, read-only set 30.3k, two tools 13.7k, so built-in tool descriptions carried most of it, not connectors.
Modelled on the build's real per-action contexts (like for like): a lean start alone saves 35%; adding a 25-action cap saves 48% with a 5k handoff and 38% with a 15k handoff.
These are token volumes, not prices; re-reads bill at roughly a tenth of fresh input.

## What shipped (v1.35.0)
- `agents/lean-builder.md`: global builder role (read, edit, write, search, both shells; sonnet, high effort) with an action budget of about 25 turns, a handoff note of at most 20 lines and a HANDOFF status. Measured start 17.1k.
- `agents/lean-reviewer.md`: global read-only reviewer role (read, search, Bash; sonnet, high effort), same budget. Measured start 12.6k.
- `CLAUDE.md` Efficiency section: a "Fan-out roles" rule (use the lean roles, set the model on every dispatch, keep builders near 25 actions with a handoff note, default agent type only for connectors, web or nested agents).
- Deploy manifest: `agents` added to the item lists in `setup.ps1` and `setup.sh` and to the README's list, so the roles harvest and deploy to every device.
- The cap is soft on purpose: a hard turn limit would cut a builder off before it writes its handoff, and a dispatch could not raise it.

## What was deferred
- Measuring the real saving on the next subagent-driven build against the 55.4M baseline.
- Whether a fix round should resume a long builder or start a fresh one once its context is large.

## Open threads
- `setup.sh` still lacks `hooks` and `drift-check.ps1`, and the README's item list omits `hooks` (pre-existing).
- Deploy copies and never deletes, so a role removed from the repo stays on machines until removed by hand.
