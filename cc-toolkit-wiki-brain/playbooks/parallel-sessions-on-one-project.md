---
type: playbook
tags: [parallel-agents, merge, integration, git, workflow]
origin: BBQ Chicken (sales analytics dashboard, 2026)
updated: 2026-12-02
status: stable
---

# Parallel Agent Sessions on One Project

Separate working copies stop two sessions overwriting each other's files.
They do not stop two pieces of work from being incompatible, and that is the failure that ships.

## The two kinds of clash

| Kind | What happens | Who notices |
|---|---|---|
| **Textual**: both change the same lines | Git stops and asks | Git, immediately |
| **Semantic**: each change is correct alone, together they break | Git combines them silently and each side's tests stay green | Only a test of the combination, or real use |

Example of the second kind: one session added progress messages that only ever printed at start-up, and a console feature that assumed exactly that.
The other session added a user action that re-ran that start-up work while the program was live.
No lines overlapped, both suites passed after the merge, and the output was garbled on first real use.

Whoever combines second has to adapt to the first.
That cannot be removed, only planned for and made cheap.

## Gate: parallel or one at a time?

Ask whether the two jobs share **behaviour**, not just files: the same screen, server, data flow or assumption.

- **Overlap** (shared behaviour): run them one after the other.
- **Independent** (separate areas that do not feed each other): run in parallel, each in its own working copy.

Doubt counts as overlap.

## If you run in parallel

1. **Declare first.** Each session writes down what it will change and what it relies on staying true, before building.
2. **Name the owner of the combined result.** The session that merges second.
3. **Put new behaviour in its own module** where possible, so shared files change by a few lines.
4. **Combine early and small.** Merge the first finished piece as soon as it is done, and have the other session take it in before going further.
5. **Check other branches** for changes to the files you are about to edit.
6. **Dry-run the merge** before anyone commits to it (`git stash create`, then `git merge-tree --write-tree <snapshot> <other-branch>`).
   It finds only same-line clashes, and it ignores untracked files.
7. **In shared files such as indexes and logs, stage only your own lines** and leave the rest to their owner.
8. **Verify the combination, not the parts.**
   Re-read each side's assumptions against the other, run the real application with both features together, and add a check that covers the combination.
   A clean merge and green suites are not proof.
9. **Hand the other session a short note**: what was committed, the expected conflicts and how to resolve them, and what its work now needs to account for.

## Transfer note

Applies to any pair of agent or human streams sharing one codebase.
The cheapest conflict is the one never started: the gate costs a sequence, the alternative costs a rework.
