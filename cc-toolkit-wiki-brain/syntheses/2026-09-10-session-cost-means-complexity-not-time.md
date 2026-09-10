---
type: synthesis
tags: [session-note]
sources: []
updated: 2026-09-10
status: stable
query: "Session note — the cost section redefined from time to complexity, and the reply-style drift check paid off"
---

# Session Note — 2026-09-10 — Cost Means Complexity, Not Time

## What was attempted

While planning a production-hosting move in another project, an agent quoted a build as "about two development-session hours" and the operator pushed back on the unit rather than the number.
The stated preference: code quality and longevity should drive implementation choices, and human development hours should never enter that calculation.
The task became defining what a quoted cost actually means, and making the definition reach the place that enforces it.

## What shipped

- **Found a live contradiction between two existing rules rather than inventing a new one.**
  `## Conventions` already said to weigh quality, simplicity, robustness, scalability and long-term maintainability **over development cost**, while `## Output style`'s fourth section named **"time"** as the first thing a cost line should report.
  Every hour quoted in a cost section was therefore smuggling back the exact input the conventions rule says to ignore.
  Redefining cost resolved both at once, which is why this landed as an edit to two existing bullets and not a new section.
- **`CLAUDE.md` `## Output style` — cost redefined as a three-tier complexity grade** (+19 lines).
  **Contained** (one surface, nothing depends on what changes, undo is reverting the edit) / **Moderate** (several surfaces, or a shared interface changes and its consumers must move in step) / **Structural** (changes how components fit together, or invalidates derived state so a rebuild or migration is owed; undo costs more than the change did).
  The tiers are deliberately anchored on **structure rather than effort** so the grade cannot drift back into being an effort estimate wearing a new label.
  Each tier carries one line of justification, because a tier with no reason is unfalsifiable and the operator would have no way to catch a mis-grade.
- **Two hard rules added alongside the tiers.**
  Never quote development hours, session time, or elapsed days.
  And **cost is reported, never argued** — if the elegant general fix is Structural and the shortcut is Contained, recommend the elegant one and say so plainly.
- **A `You:` line added to the cost section**, counting the operator's touchpoints and naming each (a decision, a credential, a browser check, an approval).
  This is the one cost currency he actually spends, and it had never been quoted at all.
  Zero touchpoints is worth stating explicitly.
- **`CLAUDE.md` `## Conventions` — cross-referenced to the tiers** so the two rules cannot drift apart again.
- **`hooks/reply-style.js` — the compressed copy updated in the same pass.**
  The hook named "The cost" as a section but carried **no definition of what cost meant**, so without this the new rule would have lived only in the file that demonstrably drifts on long sessions.
  Pipe-tested after the edit; JSON and nesting valid.

## What was deferred

- **A `concepts/` page on the underlying pattern** — a cost quoted in a currency the reader does not spend becomes a decision input in disguise.
  It generalises well beyond this toolkit, but the release was kept to the contract change; revisit if a second instance shows up.
- **Restating an already-filed estimate in the other project.**
  A hosting backlog page written earlier the same session quotes a watchdog build in the now-banned unit.
  Flagged to the operator rather than silently corrected, since it sat outside the approved scope.

## Open threads

- **The 2026-09-03 drift thread is now confirmed, not theoretical.**
  That session flagged that the full contract in `CLAUDE.md` and the compressed copy in `hooks/reply-style.js` have nothing coupling them.
  The very next contract edit hit exactly that gap: `CLAUDE.md` was changed first, and the hook would have shipped stale had the file's own "keep the two in sync" header comment not been read.
  A header comment is not a mechanism.
  This is the second data point arguing for folding a real check into `drift-check.ps1`.
- **The injected reminder grew by roughly 50 tokens per user message.**
  Still small per turn, still unmeasured across a long session, and now carrying the section most likely to be got wrong.
- **Whether "Contained" earns its omission clause.**
  The contract lets the cost section be dropped entirely when a change is Contained *and* needs nothing from the operator.
  That is the common case for small edits, so in practice the cost line may appear rarely; worth watching whether it then reads as missing rather than deliberately omitted.
