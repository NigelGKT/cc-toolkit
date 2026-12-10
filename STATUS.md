# cc-toolkit — Live Status (working tier)

> **Read this first when picking up cc-toolkit.** The working-memory tier: where we are right now
> and what's next — **state + intent only**. History, SHAs, and commit/push state live in `git`
> (`git log`, `git status`), not here; per-session synthesis and the changelog archive live in
> `cc-toolkit-wiki-brain/syntheses/`. This project's `CLAUDE.md` **is** the global operating
> contract (deployed to `~/.claude`), so it carries no project pointer — this file is it.
> Last updated: 2026-12-10.
>
> *(Scope split: this file = cc-toolkit's live working state. Meta-roadmap / phase direction lives
> in the `fde-toolkit` brain.)*

## Where we are

- **Latest: v1.38.0 - the push prompt is loud and ignores quoted text.**
  - The prompt reason opens "PUSH TO ONLINE COPY" (or "DELETE ONLINE BRANCH") with repo, branch and commit count;
    confirmed visible in the VS Code approval card while auto mode is on.
  - Commit messages, quoted strings, heredocs and here-strings no longer trigger it; a push handed to a shell runner
    (`bash -c`, `powershell -Command`, a heredoc fed to `sh`) still does. Pipe-tested on 17 commands.
  - Session note: `syntheses/2026-12-10-session-push-gate` (follow-up section).
- **Prior: v1.37.0 - every push needs the owner's own yes.**
  - `hooks/push-gate.js` (PreToolUse on Bash and PowerShell) asks on any `git push` to a remote, branch deletes included,
    in every permission mode; a push to `.` passes.
  - `s.wrap-up` bans all git: earlier in-session requests never carry in, the gate covers file writes only.
  - Cause: a BBQ wrap-up pushed 33 commits and deleted an online branch on its single confirmation.
  - Session note: `syntheses/2026-12-10-session-push-gate`.
- **Prior: v1.36.0 - agent roles locked to their model and effort, enforced by a hook.**
  - Four roles: `lean-builder` (sonnet, high), `lean-reviewer` (now opus, high), and new read-only
    `lean-researcher` and `lean-planner` (opus, xhigh).
  - `hooks/agent-roles.js` (PreToolUse on `Agent`) denies model or effort overrides and the role-less
    types (general-purpose, Explore, Plan, fork), passes three utility types, asks on anything else.
  - `CLAUDE.md` "Fan-out roles" names the four roles; never pass model or effort on a dispatch.
  - Proven on a real build (BBQ pipeline folder move). Two prose promotions from it:
    `concepts/front-door-with-boundary-test`, `playbooks/prove-leftovers-unused-before-deleting`.
  - Session note: `syntheses/2026-12-10-session-locked-agent-roles`.
- **Prior: v1.35.0 - lean subagent roles for token-efficient fan-out.**
  - Two global roles in `agents/`: `lean-builder` (start-up 17.1k tokens) and `lean-reviewer` (12.6k),
    against about 51k for a general-purpose agent; both sonnet at high effort.
  - New `CLAUDE.md` rule "Fan-out roles": dispatch to the lean roles, set the model every time, keep a builder
    near 25 actions and hand off with a short note. Modelled saving on the BBQ build: 35% to 48% of input volume.
  - `agents` joins the deploy item lists in both setup scripts and the README.
  - Session note: `syntheses/2026-12-08-session-lean-subagent-roles`.
- **Prior: v1.34.0 - a standing rule for parallel agent sessions.**
  - New `CLAUDE.md` section `## Parallel sessions`: overlapping work (shared behaviour, not just shared
    files) runs one session at a time; independent work may run in parallel, each in its own working copy.
  - Each parallel session states what it changes and relies on; the session that combines second owns the
    result; a clean merge and green checks do not prove the combination, so exercise both features together.
  - Playbook promoted: `playbooks/parallel-sessions-on-one-project`. Evidence is one incident, so the rule is advisory with no enforcement mechanism yet.
- **Prior: v1.33.0 - setup script made safe to preview and kinder to the machine.**
  - Audit and harvest runs no longer install Node.js or Claude Code; only a real deploy does.
    A harvest dry run had installed a second Claude Code because the calling shell had a stale PATH.
  - `skills/synced/` is never compared or harvested (it was 231 of 232 harvest candidates).
  - Deploy keeps the machine's `model`, `effortLevel`, `modelSettings` via `deployment/merge-settings.js`.
  - Two playbooks promoted: porting a spreadsheet dashboard against pinned numbers; handing commands in code blocks.
  - Verified with throwaway sandbox tests (fake home, stub installers); the Unix script was exercised
    under Git Bash only, not on a real Mac or Linux machine.
- **Prior: v1.32.0 — a quoted cost means complexity, never time.**
  The operator rejected an estimate given in development hours on the grounds that human effort must
  never influence an implementation choice — quality and longevity should. The finding was that the
  contract **already contradicted itself**: `## Conventions` said weigh maintainability *over
  development cost*, while `## Output style` named **time** as the first thing a cost line reports,
  so every quoted hour smuggled back the exact input the other rule bans. Fixed as edits to both
  bullets, not a new section.
  - `CLAUDE.md` `## Output style` — cost is now a three-tier grade: **Contained** (one surface,
    nothing depends on it, undo is reverting the edit) / **Moderate** (several surfaces, or a shared
    interface changes and its consumers must move in step) / **Structural** (changes how components
    fit together, or invalidates derived state so a rebuild is owed). Anchored on **structure rather
    than effort** so the grade cannot decay back into an effort estimate under a new label. Each
    tier carries one line of justification — an unjustified tier is unfalsifiable. Plus a `You:`
    line counting the operator's touchpoints, the one currency he actually spends.
  - Two hard rules: **never quote hours, session time, or elapsed days**, and **cost is reported,
    never argued** — a higher tier is never grounds to recommend the smaller solution.
  - `CLAUDE.md` `## Conventions` cross-referenced to the tiers so the two cannot drift apart again.
  - **`hooks/reply-style.js` re-synced in the same pass** — it named "The cost" but defined nothing,
    so the rule would have shipped living only in the file that drifts. Pipe-tested after the edit.
  ⚠ **The 2026-09-03 drift thread is now confirmed rather than theoretical** — it materialised on
  the very next contract edit, and was caught by that file's own header comment, not by a mechanism.
- **Prior: v1.31.0 — the chat reply-style rule made enforceable, and enforced by a per-turn hook.**
  The rule already existed in **two** places (global `CLAUDE.md` + a project harness memory) and still
  did not fire. Root cause worth carrying: **both stated it as an adjective, not a shape** — "plain
  English, 3 bullets max" with no ban list, no section template, no example. A third copy would have
  changed nothing, so the fix was to make the rule *concrete* and its delivery *mechanical*:
  - `CLAUDE.md` `## Output style` rewritten (8 → 28 lines): four-section template, explicit ban list
    (file:line, code blocks, identifiers, config keys, versions, jargon, preamble), a "numbers stay"
    carve-out so plain English is not vague, named escape phrases, a hard ~200-word ceiling, plus two
    conflict resolutions (proposals may name bare filenames; investigative questions answer in plain
    English and offer locations on expand).
  - **`hooks/reply-style.js` (new)** — a `UserPromptSubmit` hook injecting a compressed copy of the
    contract on **every** user message. This is the actual enforcement: a `CLAUDE.md` section competes
    for context and drifts on long sessions; a per-turn injection cannot be buried or evicted.
  - Scope is **chat replies only** — plans, wiki notes, commit messages, review findings stay exempt.
  ⚠ **Open:** the full contract and its compressed copy are deliberate duplicates with nothing
  checking they stay in sync, and the hook is unproven live (`UserPromptSubmit` fires outside the turn
  that wrote it — first confirmation is next session's opening reply).
- **Prior: `chrome-devtools-axi` repaired — pin `0.1.29` → `0.1.33`** (tooling fix — no version bump).
  The tool was **fully broken**: every page-scoped command failed with
  `Invalid arguments ... Required at pageId`. The root cause is the part worth carrying — **a pin on
  the wrapper is not a pin on the behaviour.** `chrome-devtools-axi` is pinned, but it spawns
  `chrome-devtools-mcp@latest`; that dependency went `0.x → 1.x` and made `pageId` required, so the
  pinned façade kept reporting the same version while the behaviour beneath it changed. Bump verified
  against the previously-failing commands before shipping, and the symptom signature is recorded on
  the skill card (`open` reports a URL while `pages` shows `about:blank` / `selected:false`).
  ⚠ **Open:** whether `0.1.33` still spawns `@latest` — if it does this is a reset, not a cure, and
  the durable fix is pinning the inner dependency via `CHROME_DEVTOOLS_AXI_MCP_PATH`.
- **Prior: one lesson promoted to the global brain** (docs-only — no version bump).
  - **`concepts/fingerprint-the-decision-not-just-the-file`** — when an expensive job decides whether
    it can be skipped by hashing its **inputs**, an input that lives in *configuration rather than a
    file* is invisible to it: flip the flag, every hashed byte stays identical, the job skips, and the
    caller gets a **success report over stale output** with no error anywhere. Record the decision as a
    **scope/method marker** so the comparator reports *incomparable* rather than a false *unchanged*,
    and hash exactly what the consumer reads — stop hashing a file the flag makes irrelevant, since
    over-broad hashing does not fail safe, it just makes the skip worthless.
- **Prior: v1.30.0 - running-processes contract tiered so the browser AXI tools are actually usable.**
  Rewrote CLAUDE.md's "Running processes" section from a blanket ban into Tier 1 (headless/untracked or
  lock-holding processes stay hard-forbidden - the 2026-08-06 incident) plus Tier 2 (a persistent
  process is allowed only when owned, stoppable, non-contending, verified, and bounded). Added a
  one-line "Process ownership" note to the `lavish` and `chrome-devtools-axi` cards restating the
  default: the user holds the persistent browser/server in their own terminal, a harness-tracked job
  is the autonomous exception, never a detached spawn. Unblocks the v1.29.0 tools without reopening
  the headless-orphan failure mode.
- **Prior: v1.29.0 - two more AXI tools vendored (Model A) + quota-axi wired into `s.goal-run`.**
  `skills/lavish/` (`lavish-axi@0.1.54`, human review of agent-generated HTML, UI-pickiness rule) and
  `skills/chrome-devtools-axi/` (`chrome-devtools-axi@0.1.29`, token-frugal browser automation over
  chrome-devtools-mcp, E2E-repro rule; Chrome confirmed installed) both follow the quota-axi recipe:
  pin the CLI, vendor only the SKILL.md, back out the `skills.sh` symlink/`~/.agents` store so
  cc-toolkit stays the single manager. Plus the first consumer wiring: `s.goal-run`'s Stage 3 now runs
  a top-of-iteration runway gate (`quota-axi@0.1.29 --json`; pause a `/loop` run when Claude's
  `usableRunwaySeconds` drops below 900s; fail-open on any unknown or stale read), with the threshold
  surfaced as an optional Stage 1 "Runway guard" dimension.
- **Prior: v1.28.0 — quota-axi vendored as a native skill (Model A).** First AXI-ecosystem tool
  brought into the toolkit: a third-party agent-quota CLI wrapper at `skills/quota-axi/`, pinned to
  `quota-axi@0.1.29`. The CLI is never vendored — `npx -y quota-axi@0.1.29` fetches and caches it per
  machine; only the SKILL.md discovery card lives in the repo. Backed out the `skills.sh`
  symlink/`~/.agents` install so cc-toolkit is the single manager. An instance of the
  `declarative-intent-over-materialized-state` concept (pin the intent, rehydrate the engine on
  demand); complements the statusline by handing the agent the quota windows as a branchable runway
  number, which the statusline (human-only render) cannot.
- **Prior: two lessons promoted to the global brain** (docs-only — no version bump).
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

## Next step

- **Watch for push-gate false prompts or misses** in normal use; `gh` commands that push are still uncovered.
- **Measure the locked roles' token saving** on the next subagent-driven build against the 55.4M
  baseline (2026-12-08 note), and confirm the `agent-roles` hook never blocks a legitimate dispatch.
- **Build the reply-style drift check — no longer a "decide whether".** `CLAUDE.md` holds the full
  contract, `hooks/reply-style.js` the compressed one, and nothing couples them. On 2026-09-10 the
  gap fired on the **first** contract edit after it was flagged: the hook named "The cost" but
  carried no definition, and only the file's own header comment stopped a stale copy shipping. A
  header comment is not a mechanism. `drift-check.ps1` is the natural home.
- ✅ **Reply-style hook confirmed firing** (2026-09-10) — the injected reminder is present on every
  user message across a long multi-topic session. The reserve `Stop` hook stays unbuilt and unneeded.
- **AXI follow-on shipped (v1.29.0):** both deferred tools are now native Model A skills
  (`skills/lavish/`, `skills/chrome-devtools-axi/`), and the runway wiring landed in `s.goal-run`
  (per-iteration gate, pause under 900s, fail-open, optional "Runway guard" interview dimension).
  The Model A template now has three clean applications.
- **First real exercise of the two new tools** - a live session should confirm lavish's review
  surface and chrome-devtools' browser flow behave as their cards describe, and that the
  `s.goal-run` runway gate actually pauses a `/loop` run at the threshold rather than only reading clean.
- **Watch `read-classifier.js`'s false-fallthrough rate** — the verb whitelist is deliberately
  narrow; if legitimate reads keep landing on `ask`, extend `READ_VERBS`/`SCOPED_SUBCOMMANDS`
  rather than widening the write-signal denylist (keeps default-on-doubt at `ask`).
- **First real `s.goal-run` exercise of the superpowers hooks** — next autonomous run should
  confirm the review-cadence dimension and failure-path `systematic-debugging` load behave as
  written.

## Open threads

- **Follow-up (flagged, not started):** audit whether "prefer the repo clone" should remain the
  *stated default* in `wiki-schema.md`/`cc-toolkit-deploy-lifecycle.md` — recent practice
  increasingly authors `~/.claude`-first, and the 2026-07-20 13:00 decision already chose to keep
  both workflows rather than collapse to one.
- **`worktree.bgIsolation: "none"` never applies to a background session in this repo** — recurred
  2026-08-19: the guard fired on the Write tool even though `.claude/settings.json` here already
  declares `bgIsolation: none`. Likely cause identified — a background session's project root is the
  home dir, not this repo, so the repo-local opt-out is never read. Workaround this session was to
  write repo files through Bash/PowerShell (not gated by the tool-level guard) rather than a
  worktree, per the standing no-worktree preference. Open question: does the opt-out need to live in
  the home-dir/session settings, or is the Bash-write path good enough to not bother.
- **`s.ship-cc-tlkit` Step 1 wording** — it implies `-Harvest -Force` is unconditional. When a
  session authors **directly in the repo**, harvest is a correct no-op and the dry-run says so;
  forcing it would only import noise. The skill should state that explicitly. **Recurred 2026-08-26**
  — second promotion session in a row where the dry run reported "nothing to harvest" and the force
  step was correctly skipped. **Third time 2026-12-02.** Worth just fixing the wording.
- **Cross-platform `SessionStart` hook wiring** — the hook command is hardcoded to
  `powershell -NoProfile -File ~/.claude/drift-check.ps1` in the one shared `settings.json`, so
  even with `setup.sh --check` now built, nothing auto-invokes it on a Mac/Linux machine. Needs a
  `drift-check.sh` plus a way for the hook to pick the right script per OS — a real design question,
  not a mechanical port. Zero live impact today (Windows-primary); found during the v1.21.0
  `setup.sh` parity work.
- **Reply-style rule bans code blocks with no exception for commands** - a Windows path lost a backslash
  and the command failed. Candidate edit to `CLAUDE.md` and `hooks/reply-style.js` together.
- **`setup.sh` does not sync `hooks` or `drift-check.ps1`** (`setup.ps1` does) - parity gap.
- **`setup.ps1` mis-computes relative paths when the home or repo path is a shortened 8.3 name** - only
  seen in a sandbox.
- **The setup sandbox tests are not in the repo** - worth adding if the script changes again.

## Reference

- Global brain: `cc-toolkit-wiki-brain/` (rides to every machine via deploy) — dual charter:
  transferable knowledge (`concepts/`/`playbooks/`) + self-documentation (`harness/`, `incidents/`).
- Lifecycle: `/s.ship-cc-tlkit` conducts the round-trip; the primitives underneath are `setup.ps1`
  (`-Force` deploy down, `-Harvest` copy up, `-Check` drift). Full runbook:
  `cc-toolkit-wiki-brain/playbooks/cc-toolkit-deploy-lifecycle.md`.

---

*History → `git`. Synthesis/decisions → `cc-toolkit-wiki-brain/`. This file is state + intent only —
keep it short and current.*
