---
type: concept
tags: [css, theming, design-tokens, custom-properties, debugging]
origin: Propex Trading (PNL analytics webapp, 2026)
sources: []
updated: 2026-08-09
status: stable
---

# `var()` in a custom property resolves where it is *declared*, not where it is used

## Definition

When a custom property's **value** contains `var()`, the substitution happens at computed-value
time **on the element that declares it**. The result inherits downward as a fixed value. A
descendant that later overrides the referenced variable arrives too late — the alias was already
frozen.

```css
:root       { --text: #e7e5e4;  --alias: var(--text); }  /* --alias := #e7e5e4, now literal */
body.light  { --text: #1c1917; }                          /* --alias is NOT re-resolved */
```

Every element under `body.light` inherits `--alias: #e7e5e4` — the dark value — while `--text`
itself correctly reads `#1c1917`. The alias and its source have silently desynchronised.

## Why it bites so hard

The failure is **one-sided and invisible in the theme you authored in**. Define the alias while
working in dark mode and dark mode is perfect; light mode gets near-invisible text. Reviewers,
screenshots and "it looks fine to me" all pass, because everyone checks the default theme.

It also masquerades as a *fix*. The usual reason to define these aliases is that they were
referenced but never declared — and an undefined `var()` on an **inherited** property (`color`)
computes to `inherit`, which accidentally tracks the theme correctly. So the broken-looking code
worked, and defining the variable "properly" is what breaks it.

## The rule

**Declare every theme-dependent alias in every theme block.** This is load-bearing duplication,
not redundancy — annotate it so a future tidy-up doesn't "simplify" it back:

```css
:root      { --alias: var(--text); }
body.light { --alias: var(--text); }   /* must repeat — see note in :root */
```

Aliases whose value is a **literal** (`--radius-sm: 4px`, a font stack) need declaring once only.
The rule applies specifically to aliases that reference another variable.

## Diagnostic

Symptom: one theme is fine, the other renders washed-out, invisible, or inverted text — and
`getComputedStyle` shows the alias holding the *other* theme's literal while its source variable
is correct. That mismatch is the signature; go find the single-block declaration.

## Corollary — non-inherited properties differ

`background` does not inherit, so an undefined `var(--panel)` computes to *nothing*, not to a
sensible fallback: the surface renders fully transparent. Undefined colour variables therefore
fail loudly on backgrounds and silently on text — a useful triage signal when auditing which
undefined tokens are actually causing visible damage.

## See also

- [[playbooks/pixel-diff-regression-for-no-build-frontends]] — the harness that catches this
  class of one-theme-only regression before it ships.
