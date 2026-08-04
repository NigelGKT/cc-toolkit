// PreToolUse fallback for Bash/PowerShell: auto-allows commands that are
// unambiguously read-only, even when compounded with && / || / ; / | / |& / &.
// Anything not recognized as safe, or matching a write/destructive signal,
// falls through untouched so normal permission rules (ask/deny) still apply.
// Default-on-doubt is "do nothing" (=> ask), never a silent allow.

const READ_VERBS = [
  'ls', 'dir', 'cat', 'head', 'tail', 'find', 'grep', 'wc', 'du', 'pwd',
  'which', 'date', 'echo', 'file', 'stat', 'diff', 'tree', 'env', 'whoami',
  'hostname', 'basename', 'dirname', 'realpath', 'type',
  'node', 'python', 'python3', 'npm', 'pip', 'pip3', 'git',
  'get-childitem', 'get-content', 'get-command', 'test-path',
  'get-cimintance', 'get-ciminstance', 'get-location', 'select-string',
  'get-item', 'get-process', 'get-date', 'write-output'
];

// git/npm/pip subcommands that are safe; anything else for these verbs is NOT auto-allowed
const SCOPED_SUBCOMMANDS = {
  git: ['status', 'log', 'diff', 'show', 'branch', 'remote', 'worktree', '--version'],
  npm: ['list', 'ls', 'view', '--version'],
  pip: ['list', 'show', '--version'],
  pip3: ['list', 'show', '--version']
};

const WRITE_SIGNALS = [
  /\brm\b/i, /\bmv\b/i, /\bcp\b/i, /\bsed\b.*-i\b/i, /\bchmod\b/i, /\bchown\b/i,
  /\btaskkill\b/i, /\bshutdown\b/i, /\bmkdir\b/i, /\btouch\b/i,
  /\bnpm\s+(install|i|uninstall|update|publish)\b/i,
  /\bpip\d?\s+(install|uninstall)\b/i,
  /\bgit\s+(push|commit|reset|checkout|merge|rebase|tag\s+-d|branch\s+-[dD]|clean)\b/i,
  /remove-item/i, /move-item/i, /copy-item/i, /set-content/i, /add-content/i,
  /new-item/i, /stop-process/i, /restart-computer/i, /set-itemproperty/i,
  /\breg\s+add\b/i, /\bicacls\b/i,
  /curl\s+.*-X\s*(POST|PUT|DELETE|PATCH)/i,
  /invoke-webrequest.*-method\s+(post|put|delete|patch)/i
];

// A bare `>` / `>>` to a real path is a write; redirecting to /dev/null or $null is safe.
const UNSAFE_REDIRECT = /(?<!\d)>{1,2}(?!\s*(\/dev\/null|\$null|&1))/;

function splitCompound(cmd) {
  return cmd.split(/&&|\|\||\|&|[|;&]/).map(s => s.trim()).filter(Boolean);
}

function isSafeToken(token) {
  if (UNSAFE_REDIRECT.test(token)) return false;
  if (WRITE_SIGNALS.some(re => re.test(token))) return false;

  const words = token.replace(/^\(|\)$/g, '').trim().split(/\s+/);
  const verb = (words[0] || '').toLowerCase();
  if (!READ_VERBS.includes(verb)) return false;

  if (SCOPED_SUBCOMMANDS[verb]) {
    const sub = (words[1] || '').toLowerCase();
    if (!sub) return false; // bare "git" with no subcommand: don't guess
    return SCOPED_SUBCOMMANDS[verb].some(s => sub === s || sub.startsWith(s));
  }

  return true;
}

function main() {
  let raw = '';
  process.stdin.on('data', c => (raw += c));
  process.stdin.on('end', () => {
    try {
      const event = JSON.parse(raw);
      const command = event?.tool_input?.command;
      if (!command || typeof command !== 'string') {
        process.stdout.write(JSON.stringify({}));
        return;
      }

      const tokens = splitCompound(command);
      const allSafe = tokens.length > 0 && tokens.every(isSafeToken);

      if (allSafe) {
        process.stdout.write(JSON.stringify({
          hookSpecificOutput: {
            hookEventName: 'PreToolUse',
            permissionDecision: 'allow',
            permissionDecisionReason: 'read-classifier: all subcommands are recognized read-only verbs'
          }
        }));
      } else {
        process.stdout.write(JSON.stringify({}));
      }
    } catch (err) {
      process.stdout.write(JSON.stringify({}));
    }
  });
}

main();
