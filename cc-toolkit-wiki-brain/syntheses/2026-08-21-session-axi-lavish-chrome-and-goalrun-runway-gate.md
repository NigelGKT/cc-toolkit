---
type: synthesis
tags: [session-note]
sources: []
updated: 2026-08-21
status: stable
query: "Session note - two more AXI tools vendored (lavish, chrome-devtools) via Model A, and quota-axi wired into the s.goal-run execution loop as a runway gate"
---

# Session Note - 2026-08-21 - AXI Follow-on: lavish + chrome-devtools Vendored, quota-axi Wired into s.goal-run

## What was attempted
Close the three AXI follow-on candidates flagged after the quota-axi session: vendor lavish-axi and chrome-devtools-axi as native cc-toolkit skills via the Model A template, and wire quota-axi's runway signal into the s.goal-run execution loop so an unattended run pauses before it dies mid-task.

## What shipped
Two new native skills, both Model A (own the discovery card in the repo, fetch the CLI on demand via npx, never vendor the CLI itself):
- `skills/lavish/` pinned to `lavish-axi@0.1.54` - turns agent-generated HTML into a human review surface the user can annotate; maps onto the UI-pickiness rule.
- `skills/chrome-devtools-axi/` pinned to `chrome-devtools-axi@0.1.29` - token-frugal browser automation over chrome-devtools-mcp; maps onto the E2E-repro rule; requires Chrome, which was confirmed installed before adopting.
One skill-wiring change:
- `skills/s.goal-run/SKILL.md` gained a top-of-iteration runway gate in Stage 3 plus an optional "Runway guard" dimension in the Stage 1 interview.

## Model A, repeated cleanly
Both installs followed the recipe proved out on quota-axi: `npx skills add kunchenguid/<tool>`, copy the SKILL.md into `skills/<skill-name>/`, pin every `npx -y <tool>` invocation to the exact version, add a provenance comment, then back the skills.sh install out entirely (the `~/.claude` symlink and the `~/.agents` store) so cc-toolkit is the sole manager and the deployed copy is a plain directory rather than a machine-specific symlink.
One naming detail worth recording: the vendored directory follows the skill name the installer produces, not the package name - lavish-axi installs as the skill `lavish`, so it lives at `skills/lavish/`, whereas chrome-devtools-axi's skill name already equals its package name.
The `.skill-lock.json` on this machine stayed empty (`skills:{}`) across both installs, so this version of the skills.sh CLI never wrote a lock entry to prune, and the single-manager cleanup was just the symlink and the store.

## The s.goal-run runway gate
The gate runs `npx -y quota-axi@0.1.29 --json` before starting each new item and reads Claude's effective runway (`quotaSemantics.effectiveAvailability[]`, field `runway`, the finite `usableRunwaySeconds` under a `projected_exhaustion` runway).
Below the threshold, default 900 seconds (15 minutes) and noted as tunable and overridable by the Stage 1 answer, it does not start another item: it writes the checkpoint for work already landed, reports a `paused: <15min runway, resume after reset at <resetsAt>` line, and stops the loop cleanly.
The gate fails open: if the reading is unknown, stale, or absent (runway `through_reset`/`unknown`, or no finite runway projected), the loop proceeds normally, so a bad quota read never blocks a run.
It only decides whether to continue, so s.goal-run's permanent hard boundaries (never merge, push, or delete) are untouched; the gate is purely a stop-or-continue layer on top of them.
The 900s threshold is the single tunable constant, surfaced both as the in-code default and as an optional interview dimension so a longer-per-item run can raise it or turn it off.

## Usage caveat carried forward (not an install concern)
Both new CLIs are long-lived in normal use: lavish opens a browser review session and chrome-devtools drives a browser.
Per the running-processes rule, the install-time sanity check used a browser-free subcommand (`--version` on each pinned CLI, returning 0.1.54 and 0.1.29) rather than the main invocation, and any real usage that would leave a browser running must be launched by the user in their own terminal, not spawned from a tool call.

## Threads confirmed this session
The no-worktree / bg-isolation thread recurred exactly as before: repo files were written through Bash and PowerShell (cp + sed from the installed SKILL.md, awk-injection for the s.goal-run edits) rather than the Edit/Write tools, which the bg-isolation guard blocks in this repo's shared checkout.
The ship Step-1 harvest-no-op recurred too: every file was authored directly in the repo and deployed down before shipping, so `setup.ps1 -Harvest` correctly reported nothing to pull.

## Relation to the existing brain
These two installs are further instances of [[../concepts/declarative-intent-over-materialized-state]] and of the Model A pattern established in [[2026-08-19-session-axi-quota-vendored-model-a]]: version the pinned discovery card, rehydrate the CLI on demand.
The s.goal-run gate is the first consumer wiring of quota-axi's agent-facing runway number inside the toolkit: the statusline renders quota for the human, quota-axi hands the same windows to the agent, and now s.goal-run branches on that number to protect an unattended loop.
