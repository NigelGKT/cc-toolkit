---
type: concept
tags: [caching, idempotency, fingerprinting, pipelines, silent-failure]
origin: Propex Trading (PNL analytics historic-reconciliation pipeline, 2026)
sources: []
updated: 2026-08-26
status: stable
---

# Fingerprint the decision, not just the file

## Definition
When an expensive job decides whether it can be skipped by fingerprinting its **inputs**, every
input that can change the output must be in the fingerprint — including the ones that are not
files. A setting, flag, or mode selection changes what the job *consumes* while leaving every
hashed byte on disk identical. The skip check then reports "nothing changed", the work is
skipped, and the caller receives a **success report over stale output**. No error is raised
anywhere, because from the cache's point of view nothing was wrong.

## Mechanics
1. **Enumerate what the consumer actually reads, then ask which of it lives outside a file.**
   Config flags, mode switches, and CLI arguments are inputs with the same authority as file
   contents. If flipping one changes the output, it belongs in the fingerprint.
2. **Prefer a scope/method marker over folding the value into the hash.** Record the decision as
   a named scope (`mode:all` vs `mode:filtered`) alongside the hash. A comparator that already
   understands "different method ⇒ incomparable" will then report *incomparable* rather than a
   confident *changed* or *unchanged* — which is the honest answer, since two hashes computed
   over different input sets were never comparable to begin with.
3. **Hash exactly what the consumer reads, no more.** When a flag makes a file irrelevant — the
   job no longer opens it — stop hashing it and say so in the scope. Continuing to hash an
   unconsumed input means an unrelated edit to it falsely invalidates the cache and forces a
   full re-run for nothing. Over-broad hashing does not fail safe in any useful sense; it just
   makes the skip worthless.
4. **Test the flip, with everything else pinned.** Assert that toggling the decision alone —
   same window, same data, same code — flips the skip check from "skip" to "run". Without that
   test the fix is unverified, and the failure it prevents is invisible by construction.

## Why it matters
This failure is uniquely bad because it is **silent and self-confirming**: the run is green, the
logs say "already satisfied — nothing to redo", and the stale artifact keeps its old timestamp.
The operator has no signal to distinguish "correctly skipped" from "skipped when it should not
have been". Contrast a crash or a checksum mismatch, both of which announce themselves. Any
mechanism whose whole purpose is to *avoid* doing work will, when wrong, avoid doing work — so
the correctness of its inputs is the correctness of the system.

## Transfer note
Reach for this in any content-addressed cache, build system, or incremental pipeline that
supports options: `--include-x` flags, feature toggles, profile/target selection, filter
predicates, or a mode that switches which sources get consumed. The tell is a skip decision
derived from hashes plus a knob that is not hashed. The cost is one extra field and one
regression test; the alternative is a class of bug that produces no error at all. Not needed
where the job has no options — a single-mode pipeline's file hashes genuinely are its inputs.

## Related
- [[concepts/file-exists-means-valid-fetch]] — the sibling invariant one layer down: presence on
  disk is not proof of validity, just as an unchanged hash is not proof of an unchanged input set.
- [[concepts/declarative-intent-over-materialized-state]] — same instinct: do not trust a
  materialized signal without checking it still means what you assume.

## Sources
- Distilled from an incremental historic-replay pipeline whose skip check was driven by input
  fingerprints (see `origin`).
