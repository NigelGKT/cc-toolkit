---
type: synthesis
tags: [session-note]
sources: []
updated: 2026-09-03
status: stable
query: "Session note — reply-style contract made concrete and enforced by a per-turn hook"
---

# Session Note — 2026-09-03 — Reply Style Made Concrete and Hook-Enforced

## What was attempted

The operator asked for the "Bottom Line / layman's terms" reply register to hold 100% of the time across all sessions.
The rule already existed in two places and still failed to fire, so the task was to work out why and fix the mechanism rather than restate the rule a third time.

## What shipped

- **Diagnosed the failure honestly instead of re-asserting the rule.**
  The rule lived in global `CLAUDE.md` *and* in a project harness memory, and both said "plain English, 3 bullets max".
  Both were adjectives, not shapes: no ban list, no section template, no worked example. A third copy of the same words would have changed nothing.
- **`CLAUDE.md` — `## Output style` rewritten as an enforceable contract** (was 8 lines, now 28).
  Adds an explicit four-section template (What's happening / The catch / The options / The cost), a hard ban list (file:line refs, code blocks, identifiers, config keys, version numbers, jargon, preamble), a "numbers stay" carve-out so plain English does not mean vague, a named escape-hatch phrase set, a hard ceiling (4 sections, 5 bullets each, ~200 words), and two conflict resolutions: proposals may name bare filenames, and investigative questions answer in plain English then offer locations on expand.
- **`hooks/reply-style.js` (new) — `UserPromptSubmit` hook that re-injects a compressed copy of the contract on every user message.**
  This is the actual enforcement: a `CLAUDE.md` section competes with everything else in a long session's context and demonstrably drifts, whereas a per-turn injection cannot be buried or evicted. Pipe-tested and schema-validated before wiring.
- **`settings.json` — the `UserPromptSubmit` hook registered** (the only change to that file this session).
- **Reduced the duplicate to a pointer.** The project harness memory note no longer restates the rule; it names the two owners, records why three copies failed, and instructs that `CLAUDE.md` and the hook script must be edited together.

## What was deferred

- The **output-style file** lever (Claude Code's native system-prompt customisation) — considered and skipped as a duplicate of the `CLAUDE.md` rewrite.
- The **`Stop` hook** that would bounce a non-conforming reply before the user sees it — real enforcement, but costs a re-generation each time it fires. Held in reserve until the current two levers are shown to leak.
- Scope stays **chat replies only**. Plans, wiki notes, commit messages and review findings are exempt by design, on the operator's reasoning that those are read by agents rather than by him.

## Open threads

- **The two copies are deliberate duplicates and can drift.** The contract lives in full in `CLAUDE.md` and compressed in the hook script; nothing enforces that an edit to one reaches the other. A drift check comparing the two is the obvious follow-on.
- **Not yet proven live.** `UserPromptSubmit` fires outside the turn that wrote it, so this session could validate the script and the settings nesting but not observe the hook firing. First confirmation is the next session's opening reply.
- **~70 tokens added to every user message** for the injected reminder. Negligible per turn, unmeasured over a long session.
- The **investigative-question conflict** was settled by ranking the new style above the older "root cause plus the relevant lines" instruction. If that trade proves annoying in practice, the escape hatch is the pressure valve — watch whether it gets typed on nearly every diagnosis, which would mean the default is wrong.
