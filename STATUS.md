# cc-toolkit — Live Status (working tier)

> **Read this first when picking up cc-toolkit.** The working-memory tier: where we are right now
> and what's next — **state + intent only**. History, SHAs, and commit/push state live in `git`
> (`git log`, `git status`), not here; per-session synthesis and the changelog archive live in
> `cc-toolkit-wiki-brain/syntheses/`. This project's `CLAUDE.md` **is** the global operating
> contract (deployed to `~/.claude`), so it carries no project pointer — this file is it.
> Last updated: 2026-08-19.
>
> *(Scope split: this file = cc-toolkit's live working state. Meta-roadmap / phase direction lives
> in the `fde-toolkit` brain.)*

## Where we are

- **Latest: two lessons promoted to the global brain** (docs-only — no version bump; nothing in the
  toolkit's behaviour changed).
  - **`concepts/independent-diagnostic-field`** — comparing two versions of a computed record,
    aggregate agreement rates cannot separate "new calculation wrong" from "old record incomplete".
    Pick a field independent of whatever changed and read the **direction** of its disagreements;
    a near-unanimous direction is the strongest signal available, and an aggregate percentage
    destroys it.
  - **`playbooks/build-then-swap-for-write-once-state`** — a long job writing incrementally into a
    write-once store leaves partial state on interruption that **blocks its own retry**. Build into
    a scratch file, swap atomically on success; idempotence comes free.
- **Prior: v1.27.0 — read/write permission split via `PreToolUse` classifier hook.**
  - **`hooks/read-classifier.js`** (new) — `PreToolUse` fallback for `Bash`+`PowerShell`: splits
    compound commands on shell separators, auto-allows only if every token is a recognized
    read-only verb (git/npm/pip subcommand-scoped), treats a redirect to a real path as a write
    signal. Default-on-doubt is `ask`, never a silent `allow` — closes the gap where a compound
    or redirected read command (e.g. `ls -d "..." 2>/dev/null`) couldn't match a static prefix
    rule and prompted anyway, without adopting a default-allow-unless-denylisted model.
  - **`settings.json` `permissions.allow`** expanded (more safe Bash/PowerShell prefixes) plus
    6 `WebFetch(domain:...)` rules chosen from mining real transcript history (37 calls, 8
    domains) rather than guessing.
  - **`setup.ps1`'s `$ToolkitItems`** gained `'hooks'` — real gap found mid-session: the
    directory wasn't tracked by harvest/deploy at all, so the new hook file wouldn't have
    round-tripped without this.
- **Prior: v1.26.0** — superpowers integration: `s.goal-run` hooks the `superpowers` plugin's
  process skills (TDD option, review-cadence dimension, `systematic-debugging`,
  `verification-before-completion`); `plugins.json` registers `superpowers` + `frontend-design`;
  `skills-catalog.md` stale line fixed. Run `git log` for the full trail.

## Next step

- **Watch whether the new concept's caveat survives use** — it claims a one-directional finding
  establishes the *shape* of a discrepancy but never an individual case. If a future comparison has
  direction mislead, the page needs a worked counter-example rather than a caveat sentence.
- **Watch `read-classifier.js`'s false-fallthrough rate** — the verb whitelist is deliberately
  narrow; if legitimate reads keep landing on `ask`, extend `READ_VERBS`/`SCOPED_SUBCOMMANDS`
  rather than widening the write-signal denylist (keeps default-on-doubt at `ask`).
- **Smoke-test `/s.venv-setup`** against a real project once deployed (e.g. re-run against the
  Bursa derivatives scraper, which already has a `.venv`) to confirm the skill's path resolution
  works end-to-end, not just the standalone script.
- **First real `s.goal-run` exercise of the superpowers hooks** — next autonomous run should
  confirm the review-cadence dimension and failure-path `systematic-debugging` load behave as
  written.

## Open threads

- **Follow-up (flagged, not started):** audit whether "prefer the repo clone" should remain the
  *stated default* in `wiki-schema.md`/`cc-toolkit-deploy-lifecycle.md` — recent practice
  increasingly authors `~/.claude`-first, and the 2026-07-20 13:00 decision already chose to keep
  both workflows rather than collapse to one.
- **`worktree.bgIsolation: "none"` didn't hot-reload mid-session** — a background session hit the
  isolation guard, the setting was added to this repo's `.claude/settings.json` to disable it, but
  the guard kept firing for the rest of that same session (worked around by capturing the diff and
  replaying it in a worktree instead). Unconfirmed whether it takes effect from the next session
  onward — worth a quick re-check next time this repo is touched from a background job.
- **`s.ship-cc-tlkit` Step 1 wording** — it implies `-Harvest -Force` is unconditional. When a
  session authors **directly in the repo** (as several recent sessions' own did), harvest is a
  correct no-op and the dry-run says so; forcing it would only import noise. The skill should state
  that explicitly.
- **Cross-platform `SessionStart` hook wiring** — the hook command is hardcoded to
  `powershell -NoProfile -File ~/.claude/drift-check.ps1` in the one shared `settings.json`, so
  even with `setup.sh --check` now built, nothing auto-invokes it on a Mac/Linux machine. Needs a
  `drift-check.sh` plus a way for the hook to pick the right script per OS — a real design question,
  not a mechanical port. Zero live impact today (Windows-primary); found during the v1.21.0
  `setup.sh` parity work.
- **`settings.json` working-tree copy still dirty** — pre-existing unrelated drift (key reorder +
  runtime keys), excluded from every commit by name. `git checkout -- settings.json` would clear it
  outright; low priority since it never rides along.
- **Deploy-DOWN still overwrites live `model`/`effortLevel`** from the master on `-Force`/`--force`
  (both Windows and now Unix) — rare, and arguably fine; a merge-instead-of-copy for those two keys
  is a separate optional fix. Noted since v1.20.0.

## Reference

- Global brain: `cc-toolkit-wiki-brain/` (rides to every machine via deploy) — dual charter:
  transferable knowledge (`concepts/`/`playbooks/`) + self-documentation (`harness/`, `incidents/`).
- Lifecycle: `/s.ship-cc-tlkit` conducts the round-trip; the primitives underneath are `setup.ps1`
  (`-Force` deploy down, `-Harvest` copy up, `-Check` drift). Full runbook:
  `cc-toolkit-wiki-brain/playbooks/cc-toolkit-deploy-lifecycle.md`.

---

*History → `git`. Synthesis/decisions → `cc-toolkit-wiki-brain/`. This file is state + intent only —
keep it short and current.*
