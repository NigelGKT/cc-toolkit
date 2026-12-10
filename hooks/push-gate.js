// PreToolUse gate for Bash/PowerShell: any git push to a remote (including
// deleting a remote branch) forces a permission prompt, in every permission
// mode, whatever was said earlier in the conversation. Written after a wrap-up
// pushed 33 commits and deleted an online branch on a bundled confirmation.
// A push to "." (moving a local branch, nothing leaves the machine) passes.
// Default-on-doubt is "ask": a false prompt is cheap, a silent push is not.
//
// The prompt reason opens with a loud "PUSH TO ONLINE COPY" line naming the
// repo, branch and commit count, because a routine-looking prompt got clicked
// through. Quoted text, heredocs and PowerShell here-strings are data and are
// ignored (a commit message mentioning "git push" no longer triggers), except
// when handed to a shell runner (bash -c "...", a heredoc fed to sh, iex ...),
// where they are commands and are checked too.

const { execFileSync } = require('child_process');
const path = require('path');

const SHELLS = /^(bash|sh|zsh|dash|cmd|cmd\.exe|powershell|powershell\.exe|pwsh|pwsh\.exe|wsl|eval|iex|invoke-expression|xargs)$/i;
const isShell = t => SHELLS.test(path.basename(t || ''));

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

// Heredocs (<<EOF ... EOF) and PowerShell here-strings (@' ... '@) are data,
// unless the heredoc is fed to a shell runner, where its body is a script.
function stripBlocks(cmd) {
  cmd = cmd.replace(/@(['"])\r?\n[\s\S]*?\r?\n\1@/g, ' __HERE__ ');
  return cmd.replace(/(^|\n)([^\n]*?)<<-?\s*(['"]?)(\w+)\3([^\n]*)\n([\s\S]*?)\n\s*\4(?=\s|$)/g,
    (m, lead, before, q, tag, after, body) => {
      const first = before.trim().split(/\s+/)[0];
      return isShell(first)
        ? lead + before + ' ; ' + body
        : lead + before + ' __HEREDOC__ ' + after;
    });
}

// Replace quoted strings with placeholders, keeping their text for paths and
// shell-runner arguments. A quoted git executable path becomes plain "git".
function maskQuotes(cmd, store) {
  return cmd.replace(/"((?:[^"\\]|\\.)*)"|'([^']*)'/g, (m, dq, sq) => {
    const text = dq !== undefined ? dq : sq;
    if (/(^|[\/\\])git(\.exe)?$/i.test(text)) return 'git';
    store.push(text);
    return `__Q${store.length - 1}__`;
  });
}

const unmask = (tok, store) => tok.replace(/__Q(\d+)__/g, (m, i) => store[+i]);

// Git Bash paths (/c/Users/...) -> Windows (C:/Users/...) for child_process.
function toNative(p) {
  const m = /^\/([a-zA-Z])\/(.*)$/.exec(p);
  return m ? `${m[1].toUpperCase()}:/${m[2]}` : p;
}

function git(dir, args) {
  try {
    return execFileSync('git', ['-C', dir, ...args],
      { encoding: 'utf8', timeout: 3000, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch { return ''; }
}

// Parse one segment's tokens. Null if it is not a git push, else its parts.
function parsePush(tokens) {
  const gi = tokens.findIndex(t => /(^|[\/\\])git(\.exe)?$/i.test(t));
  if (gi < 0) return null;
  let i = gi + 1, dir = null;
  while (i < tokens.length && tokens[i].startsWith('-')) {
    if (tokens[i] === '-C') { dir = tokens[i + 1]; i += 2; continue; }
    if (tokens[i] === '-c') { i += 2; continue; }
    i++;
  }
  if (tokens[i] !== 'push') return null;
  // Arguments end at the first redirect (2>&1, > file, < file).
  let rest = tokens.slice(i + 1);
  const cut = rest.findIndex(t => /^\d*[<>]|^&>/.test(t));
  if (cut >= 0) rest = rest.slice(0, cut);
  const positional = rest.filter(t => !t.startsWith('-'));
  return {
    dir,
    del: rest.some(t => t === '--delete' || t === '-d'),
    remote: positional[0] || null,
    refspecs: positional.slice(1)
  };
}

function describe(p, dir) {
  const top = git(dir, ['rev-parse', '--show-toplevel']);
  const repo = top ? path.basename(top) : 'unknown repo';
  const head = git(dir, ['rev-parse', '--abbrev-ref', 'HEAD']);
  const remote = p.remote || (head && git(dir, ['config', `branch.${head}.remote`])) || 'origin';
  if (p.del || p.refspecs.some(r => r.startsWith(':'))) {
    const names = p.refspecs.map(r => r.replace(/^:/, '')).join(', ') || '?';
    return `DELETE ONLINE BRANCH ${names} on ${remote} (${repo})`;
  }
  if (!p.refspecs.length) {
    const n = git(dir, ['rev-list', '--count', '@{u}..HEAD']);
    return `${repo}, branch ${head || '?'} -> ${remote}, ${n === '' ? 'unknown number of' : n} commit(s)`;
  }
  return p.refspecs.map(r => {
    const [src, dst] = r.replace(/^\+/, '').split(':');
    const target = dst || src;
    const n = git(dir, ['rev-list', '--count', `${remote}/${target}..${src}`]);
    return `${repo}, branch ${src} -> ${remote}/${target}, ` +
      (n === '' ? 'new branch or unknown count' : `${n} commit(s)`);
  }).join('; ');
}

function analyze(cmd, cwd, depth) {
  const store = [];
  const masked = maskQuotes(stripBlocks(cmd), store);
  const found = [];
  for (const seg of masked.split(/&&|\|\||[;|\n]/)) {
    const tokens = seg.trim().split(/\s+/).filter(Boolean);
    if (tokens[0] === '&') tokens.shift();
    if (!tokens.length) continue;

    // A quoted argument to a shell runner is a command: check it too.
    if (depth < 3 && tokens.some(isShell)) {
      for (const t of tokens) {
        const m = /^__Q(\d+)__$/.exec(t);
        if (m && /push/i.test(store[+m[1]])) found.push(...analyze(store[+m[1]], cwd, depth + 1));
      }
    }

    const verb = tokens[0].toLowerCase();
    if ((verb === 'cd' || verb === 'set-location' || verb === 'pushd') && tokens[1]) {
      cwd = path.resolve(cwd, toNative(unmask(tokens[1], store)));
      continue;
    }

    const p = parsePush(tokens);
    if (!p || p.remote === '.') continue;
    p.remote = p.remote && unmask(p.remote, store);
    p.refspecs = p.refspecs.map(r => unmask(r, store));
    const dir = p.dir ? path.resolve(cwd, toNative(unmask(p.dir, store))) : cwd;
    found.push(describe(p, dir));
  }
  return found;
}

let raw = '';
process.stdin.on('data', c => { raw += c; });
process.stdin.on('end', () => {
  let input;
  try { input = JSON.parse(raw); } catch { process.exit(0); }
  const cmd = String((input.tool_input || {}).command || '');
  if (!/push/i.test(cmd)) process.exit(0);

  const found = analyze(cmd, toNative(input.cwd || process.cwd()), 0);
  if (!found.length) process.exit(0);

  reply('ask', 'PUSH TO ONLINE COPY: ' + found.join(' | ') +
    '. Approve only if you asked for this push yourself.');
});
