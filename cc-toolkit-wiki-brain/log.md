# Global Brain — Log

Chronological record of brain operations, newest first. Format: `## [YYYY-MM-DD HH:MM] <op> | <subject>`
where `op` ∈ {bootstrap, ingest, promote, query, lint, manual}. For a live, sortable/filterable view
of current page state (type/status/updated/origin/tags), see [[brain.base]] — this log stays the
append-only record of *what happened and why*, which a Base view can't reconstruct.

## [2026-09-03 13:31] ingest | Session note — reply-style contract made concrete and hook-enforced
- Session: [[syntheses/2026-09-03-session-reply-style-enforced-by-hook]]
- Updated: `CLAUDE.md` `## Output style` rewritten as an enforceable contract; new
  `hooks/reply-style.js` (`UserPromptSubmit`) re-injects a compressed copy every turn;
  `settings.json` registers the hook; duplicate memory note reduced to a pointer
- Lesson: a rule stated as an adjective ("plain English") is not enforceable — it needs a
  shape, a ban list, and a delivery mechanism that context growth cannot evict

## [2026-08-05 21:00] promote | background-daemon-thread-for-stateless-admin-jobs + folding-external-wiki-before-decommission
- New: [[concepts/background-daemon-thread-for-stateless-admin-jobs]], [[playbooks/folding-external-wiki-before-decommission]]
- Origin: Propex Trading (PNL analytics engine — admin-triggered historic backfill job + Bursa scraper wiki fold-in, 2026)
- Scrub: project/product/file/function names removed from bodies; origin retained in frontmatter

## [2026-08-04 18:15] promote | file-exists-means-valid fetch + ingest-drifting-feeds-by-name
- New: [[concepts/file-exists-means-valid-fetch]], [[playbooks/ingest-drifting-feeds-by-name]]
- Origin: Bursa Website Scrapes (daily derivatives CSV scraper, 2026)
- Scrub: project/product/file names removed from bodies; origin retained in frontmatter

## [2026-08-04 15:20] ingest | Session note — read/write permission split via PreToolUse classifier hook
- Session: [[syntheses/2026-08-04-session-read-write-permission-hook]]
- Updated: [[harness/hooks-and-permissions]] (new `PreToolUse` hook entry, expanded `allow`-list
  description, usage-mined `WebFetch` domain rules), [[index]]
- New: `hooks/read-classifier.js`; `setup.ps1`'s `$ToolkitItems` gained `'hooks'` (real sync gap
  found mid-session — the directory wasn't tracked at all)

## [2026-07-25 00:25] ingest | Session note — superpowers integration ship (s.goal-run hooks + plugin registration)
- Session: [[syntheses/2026-07-25-session-superpowers-integration]]
- Updated: [[harness/skills-catalog]] (2 new plugin-bundle entries, s.goal-run hook note, stale Part C line fixed), [[index]]

## [2026-07-21 17:00] promote | Concept — plan-mode output durability
- New page: [[concepts/plan-mode-output-durability]]
- Updated: [[index]] (Concepts entry added)
- Origin: Propex Trading Analytics — the I07 reconciliation replan lost its original 2026-05-26
  plan-mode design file to a machine/version change, ~16 versions later. The replan's fix (freeze
  a dated, versioned copy of any plan with lasting value into the project's own wiki) generalizes
  beyond that project — promoted here.
- Landed straight in the repo clone this time (not the deploy copy) — the `s.wrap-up` Part C fix
  applied earlier this session now authors here by default via `CC_TOOLKIT_HOME`.

## [2026-07-21 13:30] promote | Playbook — Python venv setup workflow
- New page: [[playbooks/venv-setup-workflow]]
- Updated: [[index]] (Playbooks entry added)
- Origin: `pyvenv_scripts`/`NigelGKT/scripts` repo's `new-pyproject.ps1` + `PY_VENV_WORKFLOW.md` —
  folded into cc-toolkit as `scripts/new-pyproject.ps1` + the new `s.venv-setup` skill, so the
  venv-setup tool is native to the toolkit instead of a separate referenced project.

## [2026-07-20 20:15] ingest | Session note — refactor/dedup playbooks + s.wrap-up promotion auto-apply
- Session: [[syntheses/2026-07-20-session-refactor-playbooks-and-promotion-autoapply]]

## [2026-07-20 20:00] promote | Playbook — behaviour-preserving refactor workflow
- New page: [[playbooks/behaviour-preserving-refactor-workflow]]
- Updated: [[index]] (Playbooks entry added)
- Origin: Propex Trading (PNL analytics engine) — distilled from the I06 refactor audit's three
  tiers (Tier A/B/C, sessions 2026-07-04/07-06/07-20): tiered risk sequencing, live-counterpart
  recon/isolation, stale-audit re-verification, per-item behavioural-equivalence harnesses
  (mutation-tested), and the human-gate/merge-boundary rules. Scrubbed to a general pattern;
  automation counterpart is the `s.goal-run` skill.

## [2026-07-20 19:45] promote | Playbook — prove the diff is empty before consolidating diverged duplicates
- New page: [[playbooks/prove-empty-diff-before-consolidating]]
- Updated: [[index]] (Playbooks entry added)
- Origin: Propex Trading (PNL analytics webapp) — distilled from the BUG-W9a de-dup, where two diverged VWAP null-checks proved behaviourally identical (serializer never omits the key upstream; shared `fmt()` collapses null+undefined downstream). Scrubbed to a general upstream/downstream reachability checklist.

## [2026-07-20 14:44] ingest | Session note — wiki brain lint pass + log.md restructure + brain.base
- Session: [[syntheses/2026-07-20-session-wiki-brain-lint-and-log-restructure]]

## [2026-07-20 13:50] lint | 9 findings (4 high, 4 medium, 1 low) — 7 fixed, 2 findings rejected on review (misfile call on the deploy-lifecycle playbook: harness/README already cross-references it as the intentional runbook counterpart to its architecture note; the "unconditional harvest" wording issue lives in `s.ship-cc-tlkit` itself, not in any wiki page)

## [2026-07-20 13:50] promote | Concept — harvest mirrors disk, filters at commit
- New: [[concepts/harvest-mirrors-disk-filter-at-commit]]
- Origin: GKT cc-toolkit (harvest/deploy scanner design, 2026)
- Closes the promote-candidate thread flagged in the 2026-07-16 and 2026-07-18 session notes

## [2026-07-20 13:00] ingest | Session note — Obsidian tracking + workflow split decision (v1.22.0)
- Session: [[syntheses/2026-07-20-session-obsidian-tracking-and-workflow-decision]]
- `.gitignore`: removed the `.obsidian/*` exclusion — `app.json`/`appearance.json`/`core-plugins.json`/`workspace.json` now tracked alongside `graph.json`, so a fresh clone opens the wiki with the same workspace layout
- Decided (no code change): keep both editing workflows (repo-direct for toolkit-dev sessions, `~/.claude`+harvest for incidental edits) rather than collapsing to one — confirms existing `wiki-schema.md` guidance rather than changing it

## [2026-07-18 16:53] ingest | Session note — settings.json drift root-fix + harvest-reads-disk decision (v1.20.0)
- Session: [[syntheses/2026-07-18-session-settings-drift-runtime-keys]]
- `setup.ps1`: `model` + `effortLevel` added to `$SettingsRuntimeKeys` — the only two keys that ever
  drift are the two `/model`/effort-toggle rewrite at runtime; root-fixes the recurring SessionStart
  nag. Verified via `-Harvest` dry-run (CHANGED-UP → nothing to harvest).
- Decision (no code change): harvest reading the live `~/.claude` disk is the intended design, not a
  `.gitignore` bug — `.gitignore` filters noise out of the git repo at commit/push, not out of the
  folder, so the scanner reading the disk 1:1 is correct; the ship skill's stage-by-name is the filter.

## [2026-07-18 16:00] ingest | Harness pass 2 — session lifecycle + hooks/permissions/statusline — *backfilled 2026-07-20*
- New: [[harness/session-lifecycle]], [[harness/hooks-and-permissions]]
- Closes the "Harness pass 2" deferred item from the 2026-07-16 session note

## [2026-07-17 18:00] ingest | Session note — single-pass release flow, s.ship-cc-tlkit (v1.19.0)
- Session: [[syntheses/2026-07-17-session-single-pass-release-flow]]
- New skill `s.ship-cc-tlkit`: conducts the whole round-trip in one pass (harvest → docs authored in the repo → one gate → commit + push → deploy down); replaces the six-step prose close-out runbook
- Root-caused the STATUS drift: it stored commit/SHA state git already owns, so it was false at rest **by construction**. Removed the data (STATUS → state + intent only) — step 6 no longer exists
- `CHANGELOG.md` frozen to a signpost (a third copy of a record git + `syntheses/` already hold); `CLAUDE.md` gained the *retrieve, don't duplicate* rule (git = history, wiki = synthesis, web = cached answer + source URL)
- Anchor: `setup.ps1` persists `CC_TOOLKIT_HOME` on deploy; `drift-check.ps1` + the skill guard now read the **persisted scope**, not the process env — which is why the hook fired in some sessions and silently no-op'd in others
- Updated: [[incidents/2026-07-16-self-description-drift]] — Q5 answered at root (remove the false-able data rather than reorder the ritual), Q7 partial; [[playbooks/cc-toolkit-deploy-lifecycle]] + [[harness/skills-catalog]] rewritten to the single-pass flow

## [2026-07-17 00:00] ingest | Session note — s.wiki Bootstrap self-guard (v1.18.0)
- Session: [[syntheses/2026-07-17-session-bootstrap-self-guard]]
- Shipped incident Q2 for `s.wiki`: Bootstrap Step 0 safety gate refuses to scaffold into a non-empty `WIKI_ROOT` (repo root / project root / any pre-existing files) without explicit confirmation
- Verified by scratch-fixture simulation; true end-to-end run deferred (needs skill reload)
- Updated: [[incidents/2026-07-16-self-description-drift]] — Q2 marked shipped for `s.wiki`; `s.wrap-up` mirror failure (silent omission, not destruction) left open for a visibility fix

## [2026-07-16 02:30] manual | Incident update — Failure 3 recurred a 3rd time (v1.17.0 closeout)
- Updated: [[incidents/2026-07-16-self-description-drift]] — v1.17.0 (`ec8fb35`) was committed skipping its CHANGELOG entry + step-6 STATUS refresh: the identical drift, after the fix, same session
- Sharpest evidence for open Q5/Q7: step 6 is unenforced prose, so it did not fire
- Closeout paperwork done (CHANGELOG v1.17.0 + STATUS refresh); incident stays `open`

## [2026-07-16 02:00] manual | Incident capture — self-description drift (new incidents/ zone)
- New: [[incidents/2026-07-16-self-description-drift]] (`status: open`), [[incidents/README]]
- Schema: [[wiki-schema]] — `incidents/` registered under the self-documentation charter; `incident` page type with its own lifecycle vocabulary (`open`/`analyzed`/`resolved`, overriding the brain-wide reliability statuses); graph colour group 🔴 `path:incidents/`
- Captures three failures + the agent-behaviour layer; finding is that none were detectable — the toolkit has drift detection for files, none for semantic self-description
- **Open, not resolved** — parked for deliberate design work; highest-leverage unshipped candidate is a Bootstrap self-guard (refuse to scaffold into a populated folder)

## [2026-07-16 01:00] ingest | Session note — harness zone + wiki detection (v1.15.0 + v1.16.0)
- Session: [[syntheses/2026-07-16-session-harness-zone-and-wiki-detection]]
- Covers both versions in one note (precedent: the 2026-07-15 note covered v1.12.0 + v1.13.0)

## [2026-07-16 00:30] manual | Fix wiki detection — subfolder brains + scope-gated global pointer
- Global `CLAUDE.md`: new scope-gated `## Wiki` section (applies only to `cc-toolkit` / `~/.claude` roots)
- `s.wiki` + `s.wrap-up` probes: glob one level down for `*/wiki-schema.md` before concluding "no wiki"
- Root cause: `/s.wiki` from the cc-toolkit root would bootstrap a fresh vault over the repo — both probes missed the subfolder brain, and cc-toolkit's CLAUDE.md *is* the global contract so it carried no pointer
- Updated: [[playbooks/cc-toolkit-deploy-lifecycle]] — session close-out runbook (work → harvest → wrap-up → harvest → commit)

## [2026-07-16 00:00] manual | Dual charter — add harness/ zone for toolkit self-documentation
- Schema: [[wiki-schema]] amended — dual charter declared, `harness` page type registered, 2 house-style carve-outs added, curation invariant amended (local editing via `-Harvest` now explicitly supported)
- New: [[harness/README]], [[harness/harness-overview]], [[harness/memory-architecture]], [[harness/skills-catalog]]

## [2026-07-15 23:43] ingest | Session note — three-tier memory architecture (v1.14.0) — *backfilled 2026-07-19*
- Session: [[syntheses/2026-07-15-session-three-tier-memory-architecture]]
- Reconstructed from commit `2378a73`, not written live — this session sat in the gap between the 2026-07-10 and 2026-07-15 notes
- Global `CLAUDE.md` gained the `## Memory architecture` contract (CLAUDE.md/STATUS.md/wiki brain, split by rate-of-change); `s.wiki` bootstrap now scaffolds `STATUS.md` + wires a `## Memory` pointer; `s.wrap-up` orients on and writes to `STATUS.md`
- Its own STATUS.md flagged two open threads at the time (settings.json harvest decision, setup.sh parity) — both finally closed 2026-07-18/19
- Updated: [[playbooks/cc-toolkit-deploy-lifecycle]] — general file-harvest runbook, drift-check hook runbook, invariant amendment, harness cross-links
- Graph: `.obsidian/graph.json` — new colour group for `path:harness/`

## [2026-07-15 19:00] ingest | Session note — cc-toolkit harvest systematization (v1.12.0 + v1.13.0)
- Session: [[syntheses/2026-07-15-session-harvest-systematization]]
- Promote candidate flagged (local↔source sync needs a harvest-up path + drift detection); not yet filed

## [2026-07-10 23:51] promote | Concept — declarative intent over materialized state
- New: [[concepts/declarative-intent-over-materialized-state]]
- Origin: GKT cc-toolkit (plugin harvest + hydrate, 2026)

## [2026-07-10 23:51] ingest | Session note — cc-toolkit plugin harvest + hydrate
- Session: [[syntheses/2026-07-10-session-plugin-harvest]]

## [2026-07-06 00:00] promote | Seed 3 concepts from Propex PTA wiki (scrubbed to patterns)
- New: [[concepts/fifo-vs-vwap-cost-basis]], [[concepts/convert-at-edge-display-lens]], [[concepts/cost-layer-as-derived-view]]
- Origin: Propex Trading (PNL analytics engine, 2026)
- Scrub: client name, file/function/line references, and raw rate data removed from bodies; origin retained in frontmatter

## [2026-07-06 00:00] bootstrap | Global brain — cross-project distilled patterns & lessons

## [2026-08-09 01:30] promote | CSS custom-property substitution scope + pixel-diff regression for no-build frontends
- New pages: [[concepts/css-custom-property-substitution-scope]], [[playbooks/pixel-diff-regression-for-no-build-frontends]]
- Updated: [[index]] (Concepts + Playbooks entries, Last updated)
- Origin: Propex Trading (PNL analytics webapp, 2026) — W09 visual cleanup session, 2026-08-09.
- Scope: The concept captures a CSS trap that cost two live-theme regressions in one session — `var()` inside a custom property is substituted at the element that DECLARES it, so a `:root`-only `--alias: var(--text)` bakes in the dark literal and inherits it into light theme, where a `body.light` override arrives too late. Failure is one-sided and invisible in the theme you authored in; worse, the aliases were previously *undefined*, and an undefined var() on an inherited property computes to `inherit` and accidentally tracked the theme correctly — so "fixing" it is what broke it. Corollary recorded: undefined vars fail loudly on non-inherited `background` (transparent surface) and silently on `color`. The playbook generalises the verification harness built alongside it: reuse the app's own persisted state snapshots as fixtures instead of capturing from production, prove zero noise by running twice unchanged before trusting anything, check surface reachability before believing a zero diff (a gated surface passes falsely), measure element geometry rather than eyeballing pixel counts (a font swap is a density change unless line-height is pinned), and treat "the harness says don't ship this step" as the tool working.

## [2026-08-18 23:05] promote | Independent diagnostic field + build-then-swap for write-once state
- New pages: [[concepts/independent-diagnostic-field]], [[playbooks/build-then-swap-for-write-once-state]]
- Origin: a historic PNL reconciliation replay compared against a live record written incrementally over months. Two transferable lessons, both scrubbed of project specifics. (1) Aggregate field-agreement rates between two versions of a computed record are near-useless — they cannot separate "new calculation wrong" from "old record incomplete" from "inputs changed". Pick a field independent of whatever you changed and read the DIRECTION of its disagreements; 138-to-2 one-way inverted the conclusion from "the rebuild is suspect" to "the original was incomplete on these dates". (2) A long-running job writing incrementally into a write-once store leaves partial state on interruption that blocks its own retry, because the guard protecting the data also blocks recovery — build into a scratch file and os.replace on success, which also makes every run start from empty and therefore reproducible.

## [2026-08-19 00:15] ingest | Session note — promote diagnostic-field + build-then-swap
- New page: [[syntheses/2026-08-19-session-promote-diagnostic-field-and-build-then-swap]]
- Updated: [[index]] (Syntheses entry added), [[STATUS]] (Latest + Next step refreshed)
- Scope: documentation-only pass closing out the two promotions authored earlier in the session. No harvest UP was needed — the pages were written directly into the repo per the ship-skill's model, so `setup.ps1 -Harvest` correctly reported nothing to pull. No skill, command, or CLAUDE.md contract change came out of it; both lessons are prose. The open thread worth watching is whether the concept's own caveat holds up — a one-directional finding establishes the SHAPE of a discrepancy, never an individual case — or whether the page needs a worked counter-example where direction misleads.

## [2026-08-19 15:30] ingest | Session note — AXI ecosystem review + quota-axi vendored (Model A)
- New page: [[syntheses/2026-08-19-session-axi-quota-vendored-model-a]]
- Updated: [[index]] (Syntheses entry added, Last updated), [[STATUS]] (Latest → v1.28.0, bgIsolation thread refined, AXI follow-on candidates added)
- New: `skills/quota-axi/` — third-party agent-quota CLI wrapper vendored as a native skill, pinned to `quota-axi@0.1.29`; CLI fetched on demand via npx, never vendored. Backed out the skills.sh symlink/`~/.agents` install so cc-toolkit is the single manager (Model A).
- Instance of [[concepts/declarative-intent-over-materialized-state]] (pin intent, rehydrate the engine on demand). Confirmed two open threads: `bgIsolation` never applies to a bg session here (project root is the home dir, not this repo, so the repo-local opt-out is unread), and the ship Step-1 harvest-no-op when authoring directly in the repo.

## [2026-08-21 19:18] ingest | Session note - AXI follow-on: lavish + chrome-devtools vendored, quota-axi wired into s.goal-run
- New page: [[syntheses/2026-08-21-session-axi-lavish-chrome-and-goalrun-runway-gate]]
- Updated: [[index]] (Syntheses entry added, Last updated), [[STATUS]] (Latest -> v1.29.0, AXI follow-on + runway-wiring next-steps closed out)
- New: `skills/lavish/` (`lavish-axi@0.1.54`) and `skills/chrome-devtools-axi/` (`chrome-devtools-axi@0.1.29`), both Model A; `skills/s.goal-run/SKILL.md` gained a Stage 3 runway gate + optional Stage 1 "Runway guard" dimension.
- Third and fourth Model A applications, and the first consumer wiring of quota-axi's runway number inside the toolkit. The no-worktree/bg-isolation and ship Step-1 harvest-no-op threads both recurred.

## [2026-08-22 16:02] ingest | Session note - running-processes rule tiered (unblocks browser AXI tools)
- New page: [[syntheses/2026-08-22-session-running-processes-tiered-rule]]
- Updated: [[index]] (Syntheses entry added, Last updated), [[STATUS]] (Latest -> v1.30.0)
- Changed: `CLAUDE.md` "Running processes" section (hard rule -> tiered rule); one-line "Process ownership" note added to `skills/lavish/SKILL.md` and `skills/chrome-devtools-axi/SKILL.md`.
- Reframing: the 2026-08-06 incident was five stacked properties (invisible, unkillable, unbounded, lock-contending, unowned), not "long-lived" alone; the tools need only persistence, so Tier 2 permits it under invariants that neutralise all five. Closes the usage-caveat thread from the 2026-08-21 note.

## [2026-08-26 09:40] promote | Concept — fingerprint the decision, not just the file
- New page: [[concepts/fingerprint-the-decision-not-just-the-file]]
- Updated: [[index]] (Concepts entry added)
- Scope: Distilled from an incremental historic-replay pipeline whose skip check was driven by input fingerprints. Adding an `--include-x`-style option exposed the gap: the flag changes which rows the job consumes but leaves every hashed file byte-identical, and the comparator compared by hash only — so the precheck would have reported "provably nothing to redo", skipped the expensive rebuild, and returned a green run over stale output with no error anywhere. Fix: record the *decision* in a scope/method marker so the comparator reports "incomparable" rather than a false "unchanged"; and hash exactly what the consumer reads (when the flag makes a file unconsumed, stop hashing it, or unrelated edits force pointless full re-runs). Generalises to any content-addressed cache, build system, or incremental pipeline with options. The failure mode is uniquely dangerous because a skip-mechanism that is wrong fails by *not doing work* — silent and self-confirming.

## [2026-08-26 18:10] ingest | Session note — promote "fingerprint the decision, not just the file"
- New page: [[syntheses/2026-08-26-session-promote-fingerprint-the-decision]]
- Updated: [[index]] (Syntheses entry added)
- Scope: Docs-only promotion session, no version bump. One concept distilled from an incremental replay pipeline in another project. Harvest was a correct no-op (page authored directly in the repo) — second session confirming the open thread about `s.ship-cc-tlkit` Step 1's wording.

## [2026-09-03 01:05] ingest | Session note — chrome-devtools-axi pin repair (0.1.29 -> 0.1.33)
- New page: [[syntheses/2026-09-03-session-chrome-devtools-axi-pin-repair]]
- Updated: [[index]] (Syntheses entry added)
- Scope: Bug-fix session. A pinned wrapper spawning an unpinned `@latest` dependency broke when that dependency went 0.x -> 1.x and made `pageId` required. Pin bumped and verified against the failing commands; root cause + symptom signature recorded on the skill card. Concept promotion considered and declined this session — revisit if a second vendored tool hits the same class of break.

## [2026-09-10 15:40] ingest | Session note — cost redefined from time to complexity; reply-style copies re-synced
- New page: [[syntheses/2026-09-10-session-cost-means-complexity-not-time]]
- Updated: [[index]] (Syntheses entry added)
- Scope: An agent quoted a build in development hours and the operator rejected the unit, not the number: quality and longevity should drive implementation choices, never human effort. The finding was that two existing rules already contradicted each other — `## Conventions` says weigh maintainability **over development cost**, while `## Output style`'s cost section named **time** as the first thing to report — so every quoted hour was smuggling back the input the conventions rule bans. Fixed as edits to both bullets rather than a new section. Cost is now a three-tier complexity grade (Contained / Moderate / Structural) anchored on **structure rather than effort**, so the grade cannot decay into an effort estimate under a new name, each tier carrying one line of justification because an unjustified tier is unfalsifiable. Two hard rules added: never quote hours, session time or elapsed days; and **cost is reported, never argued** — a higher tier is never grounds to recommend the smaller solution. A `You:` line now counts the operator's touchpoints, the one currency he actually spends and the one never previously quoted. ⚠ The load-bearing operational finding is that the **2026-09-03 drift thread materialised on the very next contract edit**: `hooks/reply-style.js` named "The cost" but defined nothing, so the new rule would have shipped living only in the file that drifts, and it was caught by that file's own header comment rather than by any mechanism. Second data point for folding a real check into `drift-check.ps1`. Deferred: a `concepts/` page on cost-quoted-in-a-currency-the-reader-does-not-spend, and restating an estimate already filed in another project's backlog in the now-banned unit (flagged, not silently corrected).

## [2026-11-28 16:09] promote | Spreadsheet dashboard porting checklist; commands in code blocks
- New pages: [[playbooks/port-spreadsheet-dashboard-against-pinned-numbers]], [[playbooks/hand-over-commands-in-code-blocks]]
- Updated: [[index]]

## [2026-11-29 14:19] ingest | Session note - setup script safety
- New page: [[syntheses/2026-11-29-session-setup-script-safety]]
- Updated: [[index]], [[harness/hooks-and-permissions]], [[playbooks/cc-toolkit-deploy-lifecycle]]

## [2026-12-02 16:01] promote | Parallel agent sessions on one project
- New page: [[playbooks/parallel-sessions-on-one-project]]
- Updated: [[index]]

## [2026-12-02 16:04] ingest | Session note - parallel agent sessions rule
- Source: [[syntheses/2026-12-02-session-parallel-sessions-rule]]
- New pages: [[syntheses/2026-12-02-session-parallel-sessions-rule]]
- Updated: [[index]]

## [2026-12-08 00:02] ingest | Session note - lean subagent roles
- Source: [[syntheses/2026-12-08-session-lean-subagent-roles]]
- New pages: [[syntheses/2026-12-08-session-lean-subagent-roles]]
- Updated: [[index]]

## [2026-12-10 12:49] promote | Front door with a boundary test; prove leftovers unused before deleting
- Source: BBQ Sales Analytics session note 2026-12-10 (FeedMe pipeline folder move)
- New pages: [[concepts/front-door-with-boundary-test]], [[playbooks/prove-leftovers-unused-before-deleting]]
- Updated: [[index]]

## [2026-12-10 12:57] ingest | Session note - agent roles locked, enforced by a hook
- New pages: [[syntheses/2026-12-10-session-locked-agent-roles]]
- Updated: [[index]]

## [2026-12-10 15:01] ingest | Session note - every push needs the owner's own yes
- New pages: [[syntheses/2026-12-10-session-push-gate]]
- Updated: [[index]]

## [2026-12-10 21:39] update | Session note - push gate follow-up: loud prompt, quoted text ignored
- Updated: [[syntheses/2026-12-10-session-push-gate]]
