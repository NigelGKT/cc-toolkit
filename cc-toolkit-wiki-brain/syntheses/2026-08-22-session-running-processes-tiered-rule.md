---
type: synthesis
tags: [session-note]
sources: []
updated: 2026-08-22
status: stable
query: "Session note - refactor the global running-processes hard rule from a blanket ban into a tiered rule so the browser-driving AXI tools (lavish, chrome-devtools) can be used as intended without reopening the 2026-08-06 headless-process incident"
---

# Session Note - 2026-08-22 - Running-Processes Rule Tiered (unblocks the browser AXI tools)

## What was attempted
The two AXI tools shipped in v1.29.0 (lavish, chrome-devtools-axi) are both persistent by design: lavish runs a review server plus browser plus a long-poll, and chrome-devtools keeps a Chrome session open across commands.
The global operating contract's "Running processes (hard rule)" forbade launching any long-lived process from a tool call, which read as a blanket block on using either tool as intended.
The goal was to reconcile the two without reopening the 2026-08-06 incident the rule was written to prevent.

## The reframing
The premise "we have to drop the rule" was wrong.
Pulling the 2026-08-06 incident apart, the damage came from five stacked properties, not from "long-lived" alone: the process was invisible (no console window), unkillable (headless, no handle), unbounded (ran ~6 hours), lock-contending (a child held a data-file lock that broke unrelated jobs with `[WinError 32]`), and unowned.
The tools need only persistence, which is separable from those five.
A browser left open wastes a port and some RAM; it does not hold a lock on the project's data files, so its blast radius is a different, smaller risk class than the data engine that caused the outage.
lavish's own SKILL.md already points at the safe channel: a background poll is permitted only through a harness-tracked background job that wakes the same agent, and `nohup`/`&`/`disown`/detached spawns are explicitly banned.

## What shipped
Rewrote the CLAUDE.md section from "Running processes (hard rule)" to "Running processes (tiered rule)".
Tier 1 stays hard-forbidden and is the incident exactly: a persistent process that is headless and untracked, or that holds a shared lock.
Tier 2 allows a persistent process only when all five invariants hold - owned (user terminal or harness-tracked job, never a detached orphan), stoppable (stop command stated before starting), non-contending (no shared locks, known port), verified (read-only probe that it is up, and reported when down), and bounded (self-terminates, and the agent never silently ends a turn leaving one it started, with the single sanctioned cross-turn exception being a harness-tracked poll like lavish's).
The section keeps the original incident narrative and the forensic-tell/kill-the-tree cleanup guidance verbatim in substance.
Added a one-line "Process ownership" note to both `skills/lavish/SKILL.md` and `skills/chrome-devtools-axi/SKILL.md`, marked as a cc-toolkit-local addition, restating the default: the user owns the browser window, the harness-tracked job is the autonomous exception, never a detached spawn.

## The conflict this resolves
lavish says never kill the poll; the old rule said kill anything long-lived before the turn ends.
Under the tiers the poll lives either in the user's own terminal (not the agent's to kill) or as a tracked, visible, killable job, so both hold at once.
This is the ownership default now recorded in the contract and echoed on the two cards.

## Relation to the existing brain
This closes the usage-caveat thread opened in [[2026-08-21-session-axi-lavish-chrome-and-goalrun-runway-gate]]: the tools were installed there but flagged as awkward under the blanket rule, and the tiering is what makes them actually usable.
The ownership default (user holds the persistent window, agent does the one-shot calls and reads results back) is the same human-in-the-loop split the tools already assume.
