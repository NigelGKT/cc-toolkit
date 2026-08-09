---
type: playbook
tags: [frontend, testing, visual-regression, playwright, refactor, verification]
origin: Propex Trading (PNL analytics webapp, 2026)
updated: 2026-08-09
status: stable
---

# Pixel-Diff Regression for a No-Build Frontend

Restyling a large single-file frontend with no test suite. You cannot reason your way to
confidence across dozens of surfaces and two themes, and "please look at it" doesn't scale past
the second change. Drive the real file in a headless browser against saved data, screenshot a
fixed matrix, pixel-diff every change.

Setup cost is roughly an hour. It pays back on the second stage.

## 1. Look for fixtures before you build a capture path

An app that persists state snapshots — an end-of-day freeze, a crash dump, a "restore last
session" file — is very often storing **the same payload its live endpoint serves**. Check the
shape before you go asking production for a copy.

Confirm it properly: same top-level keys, and the specific field any render guard tests
(`if (data.status !== 'ok') return;`). If it matches, the whole exercise runs offline against
files already on disk — no server, no credentials, no production access, no coordination.

Prefer **several** fixtures covering structurally different states — populated vs empty tables,
different modes — since empty-state rendering is exactly where a careless change blanks a panel.

## 2. Prove zero noise before you trust a single result

Run the harness twice with **no code change** and diff the two runs. Anything non-zero is the
harness lying to you.

Usual culprits: a live clock, a countdown, a relative timestamp, an animation mid-flight, a
random ordering. Freezing the browser clock kills most of them in one move and has the bonus of
making date-dependent logic (expiry fades, session windows) deterministic too.

A harness that reports false positives gets ignored within two stages. This step is not optional.

## 3. Reachability before pixel count

**A zero diff only means "nothing changed in what I photographed."**

Surfaces gated behind a filter, a tab, a hover, or a modal are not reachable from the main render
path. A change touching only those will diff as a confident, entirely false, zero.

Before trusting a zero, ask: *is the thing I edited actually on screen in any shot?* If not, add
navigation for it — or verify a different way, e.g. asserting the computed style directly:

```js
getComputedStyle(document.querySelector(sel)).someProperty
```

Two practical notes: a real `.hover()` often never becomes actionable against a statically
rendered page (the anchors live inside repainted markup), so trigger the state synthetically —
it still exercises the rule under test. And anything `position:fixed` you switch on **must be
switched off again**, or it leaks into every subsequent screenshot.

## 4. Measure geometry; do not eyeball it

Pixel counts tell you *how much* changed, not *what kind*. A layout shift and a colour change can
score similarly, but only one is a problem.

When a change could affect size — fonts especially — read element boxes directly before and
after: heights of representative controls, the `y` of the first data row, column widths. Numbers
settle arguments that screenshots don't.

Two findings that recur:
- **A font swap is a density change.** Different faces have different line boxes at the same
  `font-size`. Pin `line-height` to the outgoing face's box and the swap becomes free.
- **Small shifts accumulate.** 2px per row is invisible on one row and 40px down a list.

## 5. One commit per step, with the expected diff written down first

Predict each step's diff *before* running it — "zero", "light theme only", "these two modals".
Then compare. A step that produces the wrong *shape* of change is a defect even when the number
looks small, and you'd never notice without the prediction.

With one commit per step, `git revert <sha>` is your test suite — which only works if steps never
interleave on the same lines. That constraint drives the ordering, not aesthetics.

## When to walk away from a step

The harness's real value is telling you a planned change **isn't worth it**. Measured evidence
that one step moves 47 of 58 columns is a decision, not a setback — reverting it is the harness
doing its job. Record the measurement in the plan so nobody re-litigates it from intuition later.

## Keep the harness out of the repo

Scratchpad or equivalent. It embeds real data as fixtures, it's throwaway tooling, and the
shipped artifact should gain no dependency from it. Rebuild is two commands.

## See also

- [[concepts/css-custom-property-substitution-scope]] — a one-theme-only failure this catches.
- [[playbooks/behaviour-preserving-refactor-workflow]] — the same discipline for logic changes.
- [[playbooks/prove-empty-diff-before-consolidating]] — proving equivalence before merging twins.
