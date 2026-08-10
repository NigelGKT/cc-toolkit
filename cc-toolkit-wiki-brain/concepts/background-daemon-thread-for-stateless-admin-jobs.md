---
type: concept
tags: [threading, background-jobs, admin-ops, concurrency]
origin: Propex Trading (PNL analytics engine, 2026)
sources: []
updated: 2026-08-05
status: stable
---

# Background daemon thread for admin-triggered jobs that touch no live state

## Definition
When an admin action kicks off a long-running job (minutes to hours) that reads and writes only
its own artifacts — never the live in-memory state a main run-loop depends on — run it on a
dedicated background daemon thread spawned directly from the request handler, not through
whatever queue/step mechanism the main loop already uses for its own periodic work.

## Mechanics
1. **Decouple by state-touch, not by job size.** The dispatch decision hinges on whether the job
   reads or writes the live process's working state, not on how long it runs. Zero-state-touch is
   safe to run fully concurrently on its own thread; anything that shares state with the main loop
   needs to go through that loop's own serialization (queue/flag) to avoid a race — don't reach for
   a bare thread there just because the job is slow.
2. **Status via a single lock-guarded dict, polled.** Represent progress as one shared dict
   (`phase`: queued/running/done/error, a message, optional progress counters) guarded by one lock.
   The triggering endpoint returns immediately after flipping it to "queued"; a separate status
   endpoint the caller polls reads the same dict under the same lock.
3. **Guard against double-fire inside the locked section.** Check-then-set the phase inside one
   `with lock:` block, not as two separate steps — otherwise two near-simultaneous triggers can both
   pass the check before either sets "queued" (classic check-then-act race). If a second job type
   could compete for the same expensive resource, check its status in the same block and refuse to
   stack both.
4. **Catch `BaseException`, not `Exception`, inside the thread body.** An uncaught exception in a
   daemon thread just kills that thread silently — nothing bubbles up anywhere a human or a monitor
   would see it. Catching only `Exception` lets a stray control-flow-style exception from a
   dependency slip through, permanently pinning the status at "running" with no recovery short of a
   process restart. Catch broadly, flip status to "error" with the message, and route it through
   whatever swallowed-exception channel the app already has.

## Why it matters
A heavy one-off admin job (backfill, rebuild, export, migration) never freezes the periodic work
the main loop is responsible for, and the main loop's code needs zero changes to support it.

## Transfer note
Reach for this whenever a UI/API needs to trigger a job that takes longer than a request should
block for, and the job is provably read-only with respect to the live process's working state. The
moment the job needs to read or mutate that state, route it through the main loop's own queue
instead — running it concurrently on a bare thread would race.

## Sources
- Distilled from an admin-triggered historic-data backfill job in a live trading-analytics engine
  (see `origin`).
