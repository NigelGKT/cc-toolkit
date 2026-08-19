---
type: synthesis
tags: [session-note]
sources: []
updated: 2026-08-19
status: stable
query: "Session note — two lessons promoted to the global brain from a historic PNL reconciliation build"
---

# Session Note — 2026-08-19 — Promote: Diagnostic Field + Build-Then-Swap

## What was attempted
Harvest the transferable lessons from a long reconciliation build in another project — a replay job
producing a shadow record, compared against a live record written incrementally over months — and
distil the two that generalise into the global brain.

## What shipped
- **`concepts/independent-diagnostic-field`** — when two versions of a computed record disagree,
  aggregate agreement rates are near-useless: they cannot separate "new calculation wrong" from "old
  record incomplete" from "inputs changed". Pick a field *independent of whatever you changed* (a
  count, not a price) and read the **direction** of its disagreements. In the originating case a
  68% aggregate looked like a failing rebuild, while one independent field agreed 90% with its
  disagreements running **138-to-2 one way** — which inverted the conclusion to "the original record
  was incomplete on these specific dates".
- **`playbooks/build-then-swap-for-write-once-state`** — a long job writing incrementally into a
  write-once store leaves partial state on interruption that **blocks its own retry**: the guard
  protecting the data is what blocks recovery, and it only appears once something goes wrong. Build
  into a scratch file and `os.replace` on success. Idempotence falls out free — every run starts
  from empty, so output is a pure function of inputs.
- Both wired into the brain's `index.md` and `log.md`, and cross-linked to each other.

## What was deferred
- Nothing was harvested UP this pass — the pages were authored directly in the repo per the
  ship-skill's model, so `setup.ps1 -Harvest` correctly reported "nothing to harvest".
- No skill, command, or global `CLAUDE.md` change came out of the session — the two lessons are
  prose, not contract.

## Open threads
- The originating project's remaining question is one the concept page deliberately does not answer:
  a one-directional finding establishes the **shape** of a discrepancy, not any individual case.
  Worth watching whether that distinction survives contact with the next comparison, or whether the
  page needs a worked counter-example where direction misleads.
- `.claude/` appeared untracked in the repo root this session — unrelated local drift, left alone.
