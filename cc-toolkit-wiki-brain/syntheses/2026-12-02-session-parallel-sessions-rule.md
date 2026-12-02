---
type: synthesis
tags: [session-note, parallel-agents, contract, promotion]
sources: []
updated: 2026-12-02
status: stable
query: "Session note: standing rule and playbook for parallel agent sessions"
---

# Session Note - 2026-12-02 - Parallel agent sessions rule

## What was attempted

Close out a BBQ sales analytics session that ran next to a second session on the same project, and turn what went wrong into reusable guidance.

## What shipped

- **`playbooks/parallel-sessions-on-one-project`** (new, promoted from the BBQ session; `origin: BBQ Chicken`). Core finding: separate working copies prevent file clobbering but not **semantic** clashes. Git only stops on same-line edits; two changes that are each correct but incompatible merge silently and pass both suites.
  - Gate: overlap (shared behaviour, not just files) runs one session at a time; independent work may run in parallel.
  - Safeguards: declare what each session changes and relies on, name the owner of the combined result, combine early and small, dry-run the merge, stage only your own lines in shared files, verify the combination in the real app, hand over a short note.
- **`CLAUDE.md` gains `## Parallel sessions`** (3 bullets plus a pointer to the playbook), the standing-rule form of the same gate. Requested by the operator to optimise for conflict-free parallel agentic workflows.
- Brain `index.md` and `log.md` updated.

## What was deferred

- No enforcement mechanism: the rule is advisory, like the rest of the contract. A hook or a pre-merge check that diffs two branches for overlapping behaviour was not designed.

## Open threads

- Whether the gate wording ("doubt counts as overlap") is too conservative in practice; revisit after a few real parallel runs.
- The evidence for the rule is one incident (a console feature assumed output only at start-up; the other session made that output run at runtime). More incidents would show whether the checklist is complete.
