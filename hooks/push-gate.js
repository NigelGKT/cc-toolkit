// PreToolUse gate for Bash/PowerShell: any git push to a remote (including
// deleting a remote branch) forces a permission prompt, in every permission
// mode, whatever was said earlier in the conversation. Written after a wrap-up
// pushed 33 commits and deleted an online branch on a bundled confirmation.
// A push to "." (moving a local branch, nothing leaves the machine) passes.
// Default-on-doubt is "ask": a false prompt is cheap, a silent push is not.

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

// git, git.exe, or a quoted/pathed git, then global options, then "push".
const PUSH = /(?:^|[\s"'&(\/\\])git(?:\.exe)?["']?((?:\s+(?:-C|-c)\s+(?:"[^"]*"|'[^']*'|\S+)|\s+--?[\w-]+(?:=\S+)?)*)\s+push\b(.*)$/i;

function isLocalOnly(args) {
  // First non-option argument after "push" is the remote; "." means this repo.
  const tokens = args.trim().split(/\s+/).filter(Boolean);
  for (const t of tokens) {
    if (t.startsWith('-')) continue;
    return t === '.';
  }
  return false; // bare "git push" goes to the upstream remote
}

let raw = '';
process.stdin.on('data', c => { raw += c; });
process.stdin.on('end', () => {
  let cmd;
  try { cmd = String((JSON.parse(raw).tool_input || {}).command || ''); } catch { process.exit(0); }
  if (!/push/i.test(cmd)) process.exit(0);

  const segments = cmd.split(/&&|\|\||[;|\n]/);
  const remote = [];
  for (const seg of segments) {
    const m = seg.match(PUSH);
    if (m && !isLocalOnly(m[2])) remote.push(seg.trim());
  }
  if (!remote.length) process.exit(0);

  reply('ask', 'push-gate: this sends changes to the online copy (' +
    remote.join(' | ').slice(0, 200) + '). Pushing needs the owner\'s own yes, every time.');
});
