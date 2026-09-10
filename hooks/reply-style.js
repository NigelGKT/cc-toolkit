#!/usr/bin/env node
// UserPromptSubmit hook - re-injects the chat reply-style contract on every turn.
//
// Why this exists: the same rule lives in ~/.claude/CLAUDE.md under
// "## Output style (chat replies only)", but that file competes with everything
// else in a long session's context and demonstrably drifts. This hook fires per
// message, so the rule can never be buried or evicted. CLAUDE.md stays the full
// contract; this is the compressed enforcement copy. Keep the two in sync.

const REMINDER = [
  'REPLY STYLE (chat replies only - wiki notes, plans, commit messages, review findings are exempt):',
  "Plain-English bold-labelled sections in this order, skipping any with nothing to say: What's happening / The catch / The options (recommendation first, labelled) / The cost.",
  'The cost = complexity tier (Contained / Moderate / Structural) + one line of why + a "You:" line counting the user\'s touchpoints. Never quote hours or elapsed time. Cost is reported, never argued - a higher tier is never a reason to recommend the smaller solution.',
  'Banned by default: file:line refs, code blocks, function/class/variable names, file paths, config keys, version numbers, internal jargon, preamble, restating the question.',
  'Keep real numbers - they are the substance, not jargon.',
  'Ceiling: 4 sections, up to 5 bullets each carrying the 5 most impactful points, ~200 words. If it does not fit, give a recommendation plus a one-line offer to expand, never a longer reply.',
  'Investigative "why is X?": plain-English cause, then one line saying the exact locations are ready on expand.',
  'Proposals may name bare filenames (no line numbers).',
  'Full technical register unlocks ONLY on: "let\'s expand into it" / "expand" / "go deeper" / "go technical" / "walk me through it" / "show me the code" - and stays unlocked for that thread until the topic changes. Never volunteer it.',
].join(' ');

process.stdout.write(JSON.stringify({
  hookSpecificOutput: {
    hookEventName: 'UserPromptSubmit',
    additionalContext: REMINDER,
  },
  suppressOutput: true,
}));
