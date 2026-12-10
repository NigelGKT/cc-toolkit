---
type: synthesis
tags: [session-note, hooks, git, permissions]
sources: []
updated: 2026-12-10
status: stable
query: "Session note - every push needs the owner's own yes: push-gate hook and wrap-up git ban"
---

# Session Note - 2026-12-10 - Every push needs the owner's own yes

## What was attempted

A BBQ wrap-up committed, pushed 33 commits to main and deleted an online branch, although `s.wrap-up` says it never runs git.
The transcript showed why: earlier in the session the owner had asked to "commit and push", the agent then told the owner the wrap-up would "ask once before pushing", and the push plus branch delete rode the wrap-up's single gate as a sub-bullet under "Files I'll update".
A written rule lost to conversational momentum, so the fix is a mechanism plus a sharper rule.

## What shipped

- `hooks/push-gate.js` (new): PreToolUse on Bash and PowerShell; any `git push` to a remote, including `--delete`, returns `ask`, so the harness prompts the owner in every permission mode.
  Handles chained commands, `git -C <dir>`, global `-c` options and a pathed `git.exe`; a push to `.` (moving a local branch) passes; default-on-doubt is `ask`.
  Pipe-tested on 10 commands: 7 prompt, 3 pass (local move, status/log, commit, fetch/pull).
- `settings.json`: push-gate added beside `read-classifier.js` on the Bash and PowerShell matchers. Only those two hunks are committed; the machine's `model` and `modelSettings` drift stays out.
- `skills/s.wrap-up/SKILL.md`: new "Git is off-limits" block. An earlier in-session git request never carries into the wrap-up, the summary never lists commit/push/branch deletion, the gate sentence is fixed word for word, and git asked for mid-wrap-up is handed back as commands after the wrap-up ends.

## What was deferred

- Commits are not gated; they stay local and are undone by a reset.
- `gh` commands that push (for example `gh pr create` pushing a branch) are not covered.

## Open threads

- Not yet proven live that a hook `ask` prompts while auto mode is on; the in-session echo test ran, but the agent cannot see whether a prompt was shown. This ship's own push is the first real test.
- `s.ship-cc-tlkit` still pushes on its one gate; with the hook, its push now also raises the prompt, a deliberate second yes.

## Follow-up (v1.38) - a louder prompt that ignores quoted text

- The hook did fire on all three pushes after v1.37, and each was approved, but the owner did not register them: the prompt looked like any routine approval.
- It also fired falsely on a commit whose message contained the words "git push".
- The prompt reason now opens "PUSH TO ONLINE COPY" (or "DELETE ONLINE BRANCH") and names the repo, branch and commit count, ending "Approve only if you asked for this push yourself."
  The owner confirmed it shows in the VS Code approval card with auto mode on, which closes the open thread above.
- Quoted strings, heredocs and PowerShell here-strings are treated as data, except when handed to a shell runner (`bash -c`, `powershell -Command`, `iex`, a heredoc fed to `sh`), where they are checked as commands.
- Push arguments stop at the first redirect, so `2>&1` no longer shows up as a branch name.
- Pipe-tested on 17 commands: 10 prompt, 7 pass.
