---
type: synthesis
tags: [session-note]
sources: []
updated: 2026-08-26
status: stable
query: "Session note — promote 'fingerprint the decision, not just the file' to the global brain"
---

# Session Note — 2026-08-26 — Promote: Fingerprint the Decision, Not Just the File

## What was attempted
Distil the one transferable lesson from a long build in another project — adding an opt-in flag to an
incremental replay pipeline whose skip-check is driven by input fingerprints — into the global brain.

## What shipped
- **`concepts/fingerprint-the-decision-not-just-the-file`** — when an expensive job decides whether it
  can be skipped by hashing its **inputs**, an input that lives in *configuration rather than a file*
  is invisible to it. Flip the flag and every hashed byte on disk stays identical, so the check reports
  "nothing changed", the work is skipped, and the caller gets a **success report over stale output**
  with no error raised anywhere. Four mechanics: enumerate what the consumer reads and ask which of it
  isn't a file; record the decision as a **scope/method marker** rather than folding it into the hash,
  so a comparator that understands "different method ⇒ incomparable" gives the honest answer instead of
  a confident wrong one; hash exactly what the consumer reads, and *stop* hashing a file the flag makes
  irrelevant (over-broad hashing does not fail safe, it just makes the skip worthless); and test the
  flip with everything else pinned, because the failure it prevents is invisible by construction.
- Wired into the brain's `index.md` and `log.md`, cross-linked to
  `concepts/file-exists-means-valid-fetch` (the sibling invariant one layer down — presence on disk is
  not proof of validity, just as an unchanged hash is not proof of an unchanged input set) and
  `concepts/declarative-intent-over-materialized-state`.

## What was deferred
- Nothing harvested UP — the page was authored directly in the repo per the ship-skill's model, so
  `setup.ps1 -Harvest` correctly reported "nothing to harvest" (the second session running to confirm
  the open thread about Step 1's wording).
- No skill, command, or global `CLAUDE.md` change: this is prose, not contract. The originating
  project's own code fix stays in that project.

## Open threads
- The concept asserts a scope marker is preferable to folding the decision into the hash, on the
  grounds that "incomparable" is more honest than "changed". That holds where the comparator already
  models incomparability — it did in the originating case. Worth watching whether a system without
  that concept forces the cruder hash-folding approach, and whether the page should say so.
- `.claude/` still appears untracked in the repo root — unrelated local drift, left alone (same as
  2026-08-19).
