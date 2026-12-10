// PreToolUse guard for the Agent tool: locks subagents to the four global roles.
//   lean-builder    sonnet, high   (plan tasks)
//   lean-reviewer   opus,   high   (reviews)
//   lean-researcher opus,   xhigh  (investigation)
//   lean-planner    opus,   xhigh  (planning)
// The model and effort come only from each role's own definition, so any
// model or effort passed in the dispatch is denied. Built-in catch-all types
// are denied with the role to use instead. Unknown types ask the owner.
// Pure utility types (web-fetch and the like) pass through.

const ROLES = new Set(['lean-builder', 'lean-reviewer', 'lean-researcher', 'lean-planner']);
const PASS = new Set(['web-fetch', 'claude-code-guide', 'statusline-setup']);
const REDIRECT = {
  'general-purpose': 'lean-builder (build), lean-researcher (investigate) or lean-planner (plan)',
  'claude': 'lean-builder (build), lean-researcher (investigate) or lean-planner (plan)',
  'explore': 'lean-researcher',
  'plan': 'lean-planner',
  'fork': 'lean-builder or lean-researcher'
};

function reply(decision, reason) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: decision,
      permissionDecisionReason: reason
    }
  }));
  process.exit(0);
}

let raw = '';
process.stdin.on('data', c => { raw += c; });
process.stdin.on('end', () => {
  let input;
  try { input = JSON.parse(raw).tool_input || {}; } catch { process.exit(0); }

  const type = String(input.subagent_type || 'general-purpose').trim();
  const key = type.toLowerCase();

  if (PASS.has(key)) process.exit(0);

  if (input.model !== undefined || input.effort !== undefined) {
    reply('deny', `Agent role lock: do not pass model or effort. Each role carries its own (builder sonnet/high, reviewer opus/high, researcher and planner opus/xhigh). Re-dispatch "${type}" without them.`);
  }
  if (ROLES.has(key)) process.exit(0);
  if (REDIRECT[key]) {
    reply('deny', `Agent role lock: "${type}" is not a locked role. Use ${REDIRECT[key]} instead.`);
  }
  reply('ask', `Agent role lock: "${type}" is not one of the four locked roles. Allow this dispatch?`);
});
