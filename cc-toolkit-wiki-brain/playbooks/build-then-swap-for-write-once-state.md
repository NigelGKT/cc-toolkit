---
type: playbook
tags: [idempotency, batch-jobs, data-integrity]
origin: "A long-running replay job that wrote incrementally into a store whose writer refused to overwrite existing keys"
updated: 2026-08-18
status: stable
query: "How should a long-running job write its output so an interruption doesn't block the retry?"
---

# Build-Then-Swap for Write-Once State

**Rule:** a job that writes incrementally into a store must build into a scratch location and swap
it into place atomically, only on success. Never write the deliverable in place, incrementally.

## The failure this prevents

Write-once semantics are common and sensible: a store refuses to overwrite an existing key, so a
double-run cannot silently corrupt good data. Combine that with an incremental writer and a job long
enough to be interrupted, and you get a trap:

1. The job runs, writing entries as it goes.
2. It dies at 50% — crash, Ctrl+C, timeout, machine sleep.
3. Half the entries now exist.
4. The retry hits "already exists" on every one of them and **skips exactly the work that succeeded**,
   producing a register that is neither a clean rerun nor a resumed one.
5. The only escape is deleting data by hand — which, in a repo where deletion is the owner's
   prerogative, means the job is simply stuck.

The guard meant to protect the data is what blocks the recovery. That is the whole trap, and it only
appears once something goes wrong — so it will not show up in a successful test run.

## The fix

```
target      = <the deliverable path>
building    = target + ".building"

remove any stale scratch file        # scratch only — never the deliverable
write everything into `building`
verify
os.replace(building, target)         # atomic on POSIX and Windows alike
```

Three properties fall out, none of which required extra work:

- **An interrupted run leaves the previous output untouched.** There is no partial state, so there is
  nothing to clean up and nothing to block the retry.
- **Every run starts from empty**, so the output is a pure function of its inputs. That is what makes
  "just re-run it" a meaningful instruction rather than a hopeful one.
- **No write-once collisions, ever** — the scratch file has no prior entries to collide with.

## Applies whenever

- The job takes long enough that interruption is realistic (minutes, not milliseconds).
- The output store has write-once, append-only, or insert-only semantics.
- The output is a **derived artefact** — rebuildable from inputs. If it accumulates state that cannot
  be recomputed, you need resumability instead, which is a different and much harder problem.

## Does not apply when

- **The job is genuinely incremental by design** — appending today's rows to a growing log. There is
  no "rebuild" to swap in.
- **The output is too large to duplicate.** Swapping needs room for two copies momentarily.
- **Other readers hold the file open.** `os.replace` is atomic for the *path*, but a reader with an
  open handle keeps reading the old inode until it reopens.

## The tell

Ask of any batch job: *"if I Ctrl+C this halfway, what happens when I run it again?"*

If the answer is anything other than "it just works", the output path is being written in place and
wants this treatment. If the answer is "I'd have to delete something first", it is already broken —
it just has not been interrupted yet.

## Related

- [[concepts/independent-diagnostic-field]] — once rebuilds are reproducible, this is how you work out
  what their differences from the previous version actually mean.
