---
type: synthesis
tags: [session-note]
sources: []
updated: 2026-07-25
status: stable
query: "Session note — superpowers integration ship: s.goal-run hooks + plugin registration"
---

# Session Note — 2026-07-25 — Superpowers Integration Ship

## What was attempted
A sync-direction audit between `~/.claude` and the repo (harvest up vs deploy down), then a
`/s.ship-cc-tlkit` pass for the drift found. Deploy-down was empty (62 files identical);
all drift was up-direction.

## What shipped
- `skills/s.goal-run/SKILL.md` — superpowers-plugin integration (authored live in `~/.claude`,
  harvested up): optional TDD per-item verification, new review-cadence interview dimension
  (none / close-out / per-item), `systematic-debugging` on verification failure (loaded on
  failure only), `verification-before-completion` at close-out, `brainstorming` →
  `writing-plans` as the no-plan pre-step; explicit boundary — never chain
  `finishing-a-development-branch` (collides with never-merge/never-push).
- `plugins.json` — registered marketplace `claude-plugins-official` + plugins `superpowers`
  and `frontend-design` (via `-HarvestPlugins`), joining `obsidian@obsidian-skills`.
- [[harness/skills-catalog]] — two new plugin-bundle entries + `s.goal-run` hook note; fixed
  stale Part C line (v1.24.0 made prose promotions auto-apply, catalog still said flag-only).
- `STATUS.md` corrected — still described v1.25.0 as "uncommitted, ready to ship" after it
  had shipped.

## What was deferred
- `/s.venv-setup` smoke-test against a real project (carried from v1.25.0).
- `settings.json` working-tree drift left unstaged, as always.

## Open threads
- Carried unchanged: cross-platform SessionStart hook; deploy-DOWN overwriting live
  `model`/`effortLevel`; `s.ship-cc-tlkit` Step 1 wording.
