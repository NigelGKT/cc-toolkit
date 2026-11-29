# Global Brain — Index

The cross-project knowledge well. Deploys to every machine via `cc-toolkit`.
Last updated: 2026-11-29.

## Concepts

- [[concepts/independent-diagnostic-field]] — when two versions of a computed record disagree, aggregate agreement rates hide the answer. Find a field independent of what you changed, and read the **direction** of its disagreements: near-unanimous one-way means one record is systematically incomplete, not that the calculation is wrong
- [[concepts/fifo-vs-vwap-cost-basis]] — realized (FIFO) vs floating (VWAP) attribution, and unifying on FIFO-remainder
- [[concepts/convert-at-edge-display-lens]] — present values in a chosen unit without mutating state
- [[concepts/cost-layer-as-derived-view]] — layer commissions/fees as a derived view; never mutate gross
- [[concepts/declarative-intent-over-materialized-state]] — version declarative intent; rehydrate heavy/machine-specific state on deploy (npm lockfile pattern)
- [[concepts/harvest-mirrors-disk-filter-at-commit]] — a mirroring scanner reads its source 1:1, unfiltered; exclusion rules apply once, at commit/publish, not at scan time
- [[concepts/plan-mode-output-durability]] — plan-mode output is transient; freeze a dated, versioned copy into the project's own durable memory before it can be lost
- [[concepts/file-exists-means-valid-fetch]] — make a fetched file's existence prove it's valid & complete: one validity predicate for skip + post-download, atomic temp→rename, retry re-issues the request
- [[concepts/background-daemon-thread-for-stateless-admin-jobs]] — run a long admin-triggered job on a bare daemon thread when it touches zero live state; lock-guarded status dict, check-then-set inside one lock, catch `BaseException` so a stray failure can't pin the status at "running" forever
- [[concepts/css-custom-property-substitution-scope]] — `var()` inside a custom property resolves where it is *declared*, not where it's used, so a `:root`-only theme alias freezes one theme's literal and inherits it into the other; declare theme-dependent aliases in every theme block (and note undefined vars fail loudly on `background`, silently on `color`)
- [[concepts/fingerprint-the-decision-not-just-the-file]] — a skip check that hashes only files misses inputs living in config: flip a flag, every byte on disk stays identical, the job skips and reports **success over stale output** with no error anywhere. Record the decision as a scope marker so the comparator reports *incomparable*, and hash exactly what the consumer reads — no more

## Playbooks

Client-agnostic lessons and checklists — see [[playbooks/README|playbooks/]] for the zone's charter.

- [[playbooks/port-spreadsheet-dashboard-against-pinned-numbers]] — rebuilding a trusted spreadsheet dashboard: prove the rules reproduce its figures before building, pin them as tests, check whether "raw" is really raw
- [[playbooks/hand-over-commands-in-code-blocks]] — commands a person must type go in code blocks; ordinary Markdown silently eats backslashes and the command fails
- [[playbooks/build-then-swap-for-write-once-state]] — a long job writing incrementally into a write-once store leaves partial state on interruption that **blocks its own retry**. Build into a scratch file, swap atomically on success; idempotence comes free
- [[playbooks/cc-toolkit-deploy-lifecycle]] — the toolkit's own runbook: spin up → work → grow the brain → clean exit (with flowchart)
- [[playbooks/prove-empty-diff-before-consolidating]] — before merging diverged duplicate code, prove the observable diff is empty: trace upstream (can the divergent input occur?) + downstream (does a shared formatter already normalize it?) before consolidating
- [[playbooks/behaviour-preserving-refactor-workflow]] — tiered, equivalence-verified loop for refactoring a live system without changing observable behaviour: recon the live counterpart, re-verify stale audits, per-item verify+commit, human gate for what no harness covers
- [[playbooks/venv-setup-workflow]] — Python venv/requirements.txt setup via `scripts/new-pyproject.ps1` + `/s.venv-setup`: import-scan-driven sync, one-package-at-a-time install, delete-and-rerun on breakage
- [[playbooks/ingest-drifting-feeds-by-name]] — parse external feeds by column name against a canonical union (subset OK, flag unknown cols); profile signal-vs-noise before designing output
- [[playbooks/folding-external-wiki-before-decommission]] — before retiring a satellite repo's wiki, verify its raw data made the trip byte-identical, migrate durable notes near-verbatim under the same filename, condense session history into one provenance note, and hand the actual decommission call to whoever owns it
- [[playbooks/pixel-diff-regression-for-no-build-frontends]] — restyling a single-file frontend with no tests: reuse the app's own persisted state snapshots as fixtures, prove zero noise by running twice unchanged, check surface *reachability* before trusting a zero diff, measure geometry rather than eyeballing it, and let the harness tell you when to abandon a planned change

## Harness

Self-documentation of the Claude Code toolkit itself — see [[harness/README|harness/]] for the zone's charter.

- [[harness/harness-overview]] — anchor note: meta-map of the whole `~/.claude` tooling (with flowchart)
- [[harness/memory-architecture]] — the two memory systems (harness auto-memory vs. the three-tier project convention) and the routing rule between them
- [[harness/skills-catalog]] — `s.wiki`, `s.wrap-up`, `s.goal-run`, `s.ship-cc-tlkit`, and the `obsidian@obsidian-skills` plugin bundle: triggers + flows
- [[harness/session-lifecycle]] — plan mode, the Explore/Plan subagent split, and the one-task-per-session → checkpoint → `/clear` cadence (with flowchart)
- [[harness/hooks-and-permissions]] — hook mechanics, the settings.json/settings.local.json split, the permission allow/deny model, and the statusline (pass 2)

## Incidents

How the toolkit has failed — open questions with evidence attached, **not** settled guidance. See [[incidents/README|incidents/]] for the zone's charter and lifecycle.

- 🔴 **open** — [[incidents/2026-07-16-self-description-drift]] — three self-description failures in one session (stale invariant / blind wiki probes / stale STATUS.md); nothing in the system could detect any of them. Root causes known; question 2 (Bootstrap self-guard) shipped for `s.wiki` in v1.18.0; question 5 answered at root in v1.19.0 (STATUS stopped storing what git owns, so it can no longer be false at rest); Layer 2, Q3 and Q7's breadth still open.

## Syntheses

- [[syntheses/2026-11-29-session-setup-script-safety]] - 2026-11-29 - Setup previews no longer install anything, synced skills are never harvested, deploy keeps the machine's model preferences (v1.33.0)
- [[syntheses/2026-09-10-session-cost-means-complexity-not-time]] - 2026-09-10 - The cost section of a reply stopped meaning **time** and started meaning **complexity**. The finding was a contradiction already sitting in the contract: `## Conventions` says weigh maintainability **over development cost**, while `## Output style` named **time** as the first thing a cost line reports, so every quoted hour smuggled back the exact input the other rule bans. Cost is now a three-tier grade (Contained / Moderate / Structural) anchored on **structure rather than effort** so it cannot decay into an effort estimate under a new name, each tier justified in one line because an unjustified tier is unfalsifiable, plus a `You:` line counting the operator's touchpoints — the one currency he actually spends and had never been quoted. Two hard rules: never quote hours or elapsed time, and **cost is reported, never argued**. ⚠ The 2026-09-03 drift thread **materialised on the very next contract edit** — the hook named "The cost" and defined nothing, and was caught by a header comment rather than any mechanism (v1.32.0)
- [[syntheses/2026-09-03-session-reply-style-enforced-by-hook]] - 2026-09-03 - The chat reply-style rule existed in **two** places and still failed to fire, because both said "plain English" without defining a shape. Rewrote `CLAUDE.md`'s `## Output style` into an enforceable contract (four-section template, explicit ban list, named escape phrases, hard ceiling) and added `hooks/reply-style.js`, a `UserPromptSubmit` hook that re-injects a compressed copy on **every** user message — the lever that cannot be evicted from a long session's context. Reduced the duplicate memory note to a pointer. The lesson: **a rule stated as an adjective is not enforceable; a third copy of the same words fixes nothing** (v1.31.0)
- [[syntheses/2026-09-03-session-chrome-devtools-axi-pin-repair]] - 2026-09-03 - `chrome-devtools-axi` pin bumped `0.1.29` -> `0.1.33` after every page-scoped command was found broken. Root cause: **a pin on the wrapper is not a pin on the behaviour** — the wrapper is pinned but spawns `chrome-devtools-mcp@latest`, an unpinned dependency behind a pinned façade; that dependency went `0.x -> 1.x` and made `pageId` a required argument, so every call died with `Invalid arguments ... Required at pageId`. Diagnostic signature worth knowing: `open` reported success while `pages` showed `about:blank`/`selected:false` and every page-scoped command failed identically. Fix verified against the failing commands before shipping. Open: whether `0.1.33` still spawns `@latest` (if so this is a reset, not a cure)
- [[syntheses/2026-08-26-session-promote-fingerprint-the-decision]] - 2026-08-26 - Promoted [[concepts/fingerprint-the-decision-not-just-the-file]]: a skip-check that hashes only files misses inputs living in config, so flipping a flag leaves every hashed byte identical, the job skips, and the caller gets **success over stale output** with no error anywhere. Record the decision as a scope marker (comparator reports *incomparable*, not a false *unchanged*) and hash exactly what the consumer reads. Docs-only, no version bump
- [[syntheses/2026-08-22-session-running-processes-tiered-rule]] - 2026-08-22 - Refactored the global "Running processes" contract from a blanket ban into Tier 1 (headless/untracked/lock-holding stays forbidden - the 2026-08-06 incident) + Tier 2 (persistent OK when owned, stoppable, non-contending, verified, bounded); added "Process ownership" notes to the `lavish` and `chrome-devtools-axi` cards. Unblocks the v1.29.0 browser tools (v1.30.0)
- [[syntheses/2026-08-21-session-axi-lavish-chrome-and-goalrun-runway-gate]] - 2026-08-21 - Two more AXI tools vendored via Model A (`lavish` @0.1.54 for agent-HTML review, `chrome-devtools-axi` @0.1.29 for browser automation) and quota-axi wired into `s.goal-run` as a top-of-iteration runway gate (pause a `/loop` under 900s, fail-open) with an optional Stage 1 "Runway guard" dimension (v1.29.0)
- [[syntheses/2026-08-19-session-promote-diagnostic-field-and-build-then-swap]] — 2026-08-19 — Two lessons promoted from a historic PNL reconciliation build: **[[concepts/independent-diagnostic-field]]** (aggregate agreement rates can't separate "new calc wrong" from "old record incomplete" — pick a field independent of what you changed and read the *direction*; 138-to-2 one-way inverted the conclusion) and **[[playbooks/build-then-swap-for-write-once-state]]** (a long job writing incrementally into a write-once store leaves partial state that blocks its own retry — build into scratch, swap atomically)
- [[syntheses/2026-07-10-session-plugin-harvest]] — plugin harvest + hydrate for cc-toolkit (v1.8.0)
- [[syntheses/2026-07-15-session-harvest-systematization]] — file harvest (-Harvest) + direction-aware audit + drift-check hook + settings.json semantic compare (v1.12.0–v1.13.0)
- [[syntheses/2026-07-15-session-three-tier-memory-architecture]] — three-tier memory convention (CLAUDE.md/STATUS.md/wiki brain) adopted by cc-toolkit itself (v1.14.0) — *backfilled 2026-07-19*
- [[syntheses/2026-07-16-session-harness-zone-and-wiki-detection]] — dual charter + `harness/` zone, stale invariant amended, `/s.wiki` bootstrap footgun fixed (v1.15.0–v1.16.0)
- [[syntheses/2026-07-17-session-bootstrap-self-guard]] — `s.wiki` Bootstrap Step 0 safety gate: refuse to scaffold into a populated target (incident Q2, v1.18.0)
- [[syntheses/2026-07-17-session-single-pass-release-flow]] — `s.ship-cc-tlkit` single-pass release conductor; STATUS ledger removed + CHANGELOG frozen (retrieve-don't-duplicate); incident Q5 answered at root (v1.19.0)
- [[syntheses/2026-07-18-session-settings-drift-runtime-keys]] — `settings.json` drift root-fixed (`model`/`effortLevel` added to runtime-key ignore list); harvest-reads-disk-then-filter-at-commit confirmed as intended design, not a bug (v1.20.0)
- [[syntheses/2026-07-20-session-obsidian-tracking-and-workflow-decision]] — Obsidian `.gitignore` scope corrected (all vault settings now tracked, not just graph.json); repo-vs-harvest workflow split confirmed, not collapsed (v1.22.0)
- [[syntheses/2026-07-20-session-wiki-brain-lint-and-log-restructure]] — first `s.wiki` lint pass on this brain (9 findings, 7 fixed); `log.md` re-sorted to strict chronological order; `brain.base` added for a live sortable/filterable page-state view (v1.23.0)
- [[syntheses/2026-07-20-session-refactor-playbooks-and-promotion-autoapply]] — 2 new playbooks (behaviour-preserving refactor workflow, prove-empty-diff-before-consolidating); `s.wrap-up` Part C now applies prose promotions on confirmation instead of flag-only (v1.24.0)
- [[syntheses/2026-07-21-session-venv-setup-centralization]] — `new-pyproject.ps1` folded into cc-toolkit as `scripts/new-pyproject.ps1` + new `s.venv-setup` skill; `README.md` staleness fixed (repo-first workflow, folder tree); new `venv-setup-workflow` playbook (v1.25.0)
- [[syntheses/2026-07-25-session-superpowers-integration]] — `s.goal-run` gains superpowers process-skill hooks (TDD option, review cadence, systematic-debugging, verification-before-completion); `superpowers` + `frontend-design` plugins registered in `plugins.json`; skills-catalog stale Part C line fixed (v1.26.0)
- [[syntheses/2026-08-04-session-read-write-permission-hook]] — `hooks/read-classifier.js`: `PreToolUse` fallback that auto-allows compound/piped/redirected read-only Bash+PowerShell commands a static prefix rule can't match, default-on-doubt `ask`; expanded static allow-list + usage-mined `WebFetch` domain rules; `hooks/` added to `setup.ps1`'s tracked sync items (v1.27.0)
- [[syntheses/2026-08-19-session-axi-quota-vendored-model-a]] — AXI ecosystem review; vendored quota-axi into cc-toolkit as a pinned native skill (Model A: own the discovery card, fetch the CLI on demand)
