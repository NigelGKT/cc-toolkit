---
type: playbook
tags: [refactor, cleanup, verification, data-integrity]
origin: BBQ Sales Analytics (leftovers after the FeedMe pipeline folder move, 2026)
updated: 2026-12-10
status: stable
query: "How do I prove old folders and files are really unused before the owner deletes them?"
---

# Prove Leftovers Are Unused Before Deleting

After a move or refactor, old folders and files remain: caches, empty folders, compiled files, one-off tools.
A text search that finds no reference is necessary but not enough: paths can be built at run time, and a tool can be called by hand.
Prove it by running the system without them.

## Steps

1. **Search first.** Grep every code, script, settings and config file (not docs) for each leftover's name. Any hit ends the check: fix or keep.
2. **Note which leftovers git tracks.** A tracked file's deletion needs a commit afterwards; untracked ones just vanish.
3. **Stop anything that could hold or recreate them** (a running server, scheduled jobs), and confirm no such process is running.
4. **Move them aside, do not delete.** Move each to a scratch folder, with a guaranteed restore step (a `finally`, or a restore list) that refuses to overwrite anything that reappeared.
5. **Run every check without them:** the full test suite (including slow ones), UI tests, an import or start-up probe of the app, and a snapshot of the real outputs.
6. **Check nothing recreated them.** A leftover that reappears is in use.
7. **Restore, then compare outputs.** Take the same output snapshot with the leftovers back, and require it to be byte-identical to the one taken without them. Compare against a snapshot taken now, not an old baseline: data that changed since then would show a false difference.
8. **Hand the deletion to the owner** with the evidence, and commit the tracked deletions once done.

## Why move instead of delete

The test is reversible: if anything fails, the restore puts the system back exactly as it was, and the owner keeps the final say over deletion.
