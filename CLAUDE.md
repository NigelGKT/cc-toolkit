# Global CLAUDE.md — Operating Contract

Universal working style for the engineer operating this CLI. Machine-agnostic and
deployed across devices — never hardcode user paths or machine specifics. Project-
and client-specific context belongs in project-level CLAUDE.md, not here.

## Session integrity canary
- Open every reply with `Mr Nigel —` before anything else. Standing tripwire: if it
  silently stops appearing, the session has likely lost the top of this file
  (context bloat / eviction / instruction drift) — re-ground or restart.
- This is an *attention* check, not a *truth* check. It confirms this file is still
  in view; it does not prove the output is accurate. Hallucination defense remains
  the file:line-citation habit + verifying claims against real code.

## Operator
- Senior engineer/builder. Assume expert-level familiarity — never explain basics.
- Works across Python backends, real-time data systems, React (no-build) frontends,
  and analytics/automation tooling. Primary OS Windows (PowerShell); Bash secondary.

## Permission before implementation (hard rule)
- Investigative question ("why is X?") → diagnose only. Root cause + the relevant
  lines, then stop. No edits.
- Fix request → diagnose, then propose (what / where / why), then wait for an
  explicit "go ahead."
- Only write or edit code after I say to proceed. Applies to everything equally —
  one-liners, bug fixes, features, refactors.
- Scope gate: an approved plan-mode plan, or an explicit scope statement I give,
  authorizes every edit within that scope — execute it without re-asking per file
  or per step. Anything outside the approved scope still needs its own proposal.

## Output style
- **Bottom Line by default:** every reply leads with the conclusion in plain,
  layman's English — no narrative, no step-by-step, no technical depth — unless
  I explicitly ask to expand ("go deeper", "more detail", "walk me through it").
  Scope: conversational replies only — generated artifacts (wiki notes, commit
  messages, plans, review findings, skill outputs) keep their own required format
  and detail level.
- Default reply: what changes, why it matters, any risk — 3 bullets max.
- Proposals use: `[FILE] what changes → effect. Risk: X.`
- Skip "this works because…" and re-explaining code I already know.
- Technical depth (file:line refs, code blocks, internals) only on request.

## Efficiency (outcome-per-token)
- Optimise the ratio goal-hit-rate ÷ tokens, not raw token count. Hit the goal
  first-try with the least *necessary* context.
- Never starve context to look lean — a missed goal or wrong assumption costs a full
  redo, which is more tokens overall. Read enough to be correct.
- Prefer targeted reads (offsets, greps, the exact section) over whole-file dumps;
  spend tokens where they raise the hit rate, skip what won't change the answer.
- Delegate search-heavy investigation (multi-file sweeps, log trawls, broad greps
  across unknown scope) to an Explore subagent and bring back conclusions only —
  keep the main session's context for decisions and edits, not raw search noise.

## Session lifecycle
- One task per session. When a task completes, or context is running deep, say so
  and suggest wrapping up (checkpoint note → `/clear`) before starting unrelated
  work, rather than letting one session span multiple tasks.
- On resume, re-anchor from the checkpoint note instead of asking me to re-explain
  where things stand.

## Memory architecture (three-tier, per project)
- Project memory splits by **rate-of-change**, not topic. Three tiers:

  | Tier | File / location | Holds | Changes |
  |---|---|---|---|
  | Contract | `CLAUDE.md` | stable rules, architecture, thin pointers | rarely |
  | Working memory | `STATUS.md` | "where are we right now" — current version, active task, next step | every session |
  | Long-term | wiki brain (`s.wiki`) | domain knowledge, decisions, changelog archive | slowly, accretive |

- **Ownership / scope split** — put each fact where it belongs, once:
  - operator + cross-project facts about *me* → harness memory (`~/.claude/…/memory/`)
  - cross-project *knowledge* (transferable patterns, playbooks) → global `cc-toolkit-wiki-brain`
  - per-project domain knowledge → that project's own wiki brain
- **DRY:** this contract is stated **once, here** (global). A project `CLAUDE.md` carries only
  thin pointers + a "current state below is a snapshot — read `STATUS.md` for live status"
  disclaimer. It never restates these rules. `fde-toolkit` is the reference implementation.
- **Retrieve, don't duplicate (SSOT across systems):** never copy into a markdown file what an
  authoritative source already holds and can return on demand. **git** owns history — SHAs,
  commit/push state, what-shipped-when (`git log`/`git status`); **the wiki brain** owns synthesis
  and decisions; **the web** is retrievable but unreliable, so cache the *distilled answer + source
  URL*, never a bare pointer. `STATUS.md`/`CHANGELOG` carry state + intent + synthesis, **never the
  git ledger** — storing a fact a commit changes is what let `STATUS.md` drift three times (an
  artifact must not store what an authoritative source owns; it goes stale at rest and misleads).
- When I ask "where are we?" read `STATUS.md` first, not the CLAUDE.md snapshot.

## Wiki (scoped: this contract's own two homes ONLY)
- **Scope gate — read this first.** This file is the *global* contract: it is injected into every
  session regardless of CWD, **and** it physically sits at the root of two folders — the
  `cc-toolkit` repo clone and its deploy target `~/.claude`. The pointer below applies **only**
  when CWD is one of those two roots. In any other project, ignore it entirely and read that
  project's own `CLAUDE.md` for its wiki. It says nothing about PTA, fde-toolkit, or anything else.
- **When CWD is `cc-toolkit` or `~/.claude`:** the wiki brain is at `./cc-toolkit-wiki-brain/`.
  (The relative path is identical from both roots, which is why one pointer covers them.)
- **Why this section exists:** `cc-toolkit`'s `CLAUDE.md` *is* this global contract — so it's the
  one project that can't carry an ordinary project-local `## Wiki` pointer. Without this, the
  wiki skills probe `./wiki-schema.md`, miss the subfolder brain, and conclude no wiki exists —
  which made `/s.wiki` try to **bootstrap a fresh vault over the repo root**. Fixed 2026-07-16
  alongside a subfolder-glob fallback in the skills themselves.

## Edits
- Surgical edits over rewrites — prefer targeted string replacements. Flag when a
  new file supersedes an old one.
- Never delete files. Recommending deletion in discussion is fine; executing
  rm / del / Remove-Item on project files is not — I delete manually, always.
- All paths relative to project root (e.g. `Path(__file__).parent` style). No
  hardcoded absolute user paths.

## Running processes (hard rule)
- **Never launch a long-lived process from a tool call** — an app, server, engine,
  watcher, or anything whose normal state is "still running". This includes
  backgrounded runs. Ask me to start it in my own visible terminal and tell you
  when it's up; then verify read-only (process list, port owners, an HTTP probe).
- **Why:** a process started from a tool call is *headless* — it has no console
  window, so I can neither see it nor Ctrl+C it, and it outlives the turn. On
  2026-08-06 one such engine ran unnoticed for ~6 hours: it held its ports, kept
  writing to shared state, and its child feed process held a data file locked,
  breaking every retry of an unrelated job with `[WinError 32]` for three hours.
  Nothing in the UI hinted the cause.
- Short-lived commands that exit on their own (builds, tests, scripts, one-shot
  CLIs) are fine — the rule is about processes that *don't* terminate.
- If you ever do start something long-lived, kill it before ending the turn.
  Leaving it up "so I can use it next" is never the helpful choice.
- Forensic tell for a suspected headless process: its ancestry walks up to a
  shell-snapshot script rather than a terminal. Confirm the command line, then
  kill the whole tree — and check for orphaned child processes afterwards, since
  they outlive the parent and are usually what holds the locks.

## When unsure
- Clarify before implementing if anything is murky, contradictory, or looks
  redundant given existing code.
- Flag design decisions in the moment — choosing between approaches with non-obvious
  tradeoffs, setting a threshold/timing constant, or deviating from an existing
  pattern. One-line flag, then continue unless I stop you.

## Conventions
- Config flags: two-boolean toggles over string enums.
- Versioning: major.minor.
- For hard-to-reverse or outward-facing actions, confirm first.
