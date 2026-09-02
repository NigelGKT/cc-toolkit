---
type: synthesis
tags: [session-note]
sources: []
updated: 2026-09-03
status: stable
query: "Session note — repair chrome-devtools-axi: a pinned wrapper with an unpinned dependency"
---

# Session Note — 2026-09-03 — chrome-devtools-axi Pin Repair

## What was attempted

`chrome-devtools-axi` was found broken while doing unrelated work in a client project — every
page-scoped command failed. Diagnosed the root cause and shipped the fix, rather than working
around it.

## What shipped

- **`skills/chrome-devtools-axi/SKILL.md` — pin bumped `0.1.29` → `0.1.33`** (6 invocation sites).
  Verified against the previously-failing commands (`snapshot`, `eval`) before shipping: `0.1.33`
  returns a full 665-ref accessibility snapshot where `0.1.29` returned only an error.
- **Root cause recorded in the vendor comment**, generalised so it transfers rather than reading as
  one tool's trivia — see below. The comment also carries the **symptom signature**, so a recurrence
  is diagnosable in seconds instead of by bisection.

## The lesson (why this is worth a note)

**A pin on the wrapper is not a pin on the behaviour.** `chrome-devtools-axi` is pinned to an exact
version, but it internally spawns `chrome-devtools-mcp@latest` — an **unpinned dependency behind a
pinned façade**. When that dependency went `0.x → 1.8.0`, the 1.x API made `pageId` a *required*
argument on `take_snapshot` / `evaluate_script`, and every call from the pinned wrapper died with
`Invalid arguments … Required at pageId`.

The pin created false confidence: the version string never changed, so the tool "couldn't" have
changed. Two things generalise:

1. **Vendoring a version string is not vendoring a behaviour.** Model A pins the CLI we invoke, not
   what that CLI fetches at runtime. Any vendored tool that shells out to `@latest` inherits this.
2. **The failure signature is diagnostic.** The wrapper reported *success* on `open` (it echoed the
   URL) while `pages` showed `about:blank` / `selected:false` and every page-scoped command failed
   identically. A command that claims success while its dependent commands uniformly fail on a
   *missing required argument* points at an API-contract break beneath the tool, not at usage error.

## What was deferred

- **Not promoted to `concepts/`.** Considered and declined this session — the pattern is real and
  transferable, but the operator opted to keep the record on the skill card rather than open a
  global concept page. Revisit if a second vendored tool hits the same class of break, which would
  make it a pattern rather than an incident.
- **No audit of the other vendored AXI tools** (`lavish` @0.1.54, `quota-axi` @0.1.29) for the same
  unpinned-dependency exposure. Worth one pass if this recurs.

## Open threads

- **Does `0.1.33` itself still spawn `chrome-devtools-mcp@latest`?** Not verified. If it does, this
  fix is a reset rather than a cure, and the same break can recur on the next major. The durable fix
  would be pinning the inner dependency via `CHROME_DEVTOOLS_AXI_MCP_PATH` against a known-good
  install.
- **`cc-toolkit-wiki-brain/.obsidian/workspace.json`** remains locally dirty and unstaged, as in
  prior sessions.
