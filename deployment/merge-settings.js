// Deploy settings.json without wiping this machine's own preferences.
// Used by both deployment/windows/setup.ps1 and deployment/unix/setup.sh.
//
//   node merge-settings.js <toolkit settings.json> <machine settings.json>
//
// The toolkit file wins for everything except MACHINE_KEYS, which keep the machine's
// value when it has one. With nothing to carry over (or an unreadable file) the toolkit
// file is copied byte for byte.
const fs = require("fs");

const MACHINE_KEYS = ["model", "effortLevel", "modelSettings"];

function read(path) {
  return JSON.parse(fs.readFileSync(path, "utf8").replace(/^﻿/, ""));
}

const [source, dest] = process.argv.slice(2);
if (!source || !dest) {
  console.error("usage: node merge-settings.js <toolkit settings.json> <machine settings.json>");
  process.exit(2);
}

let merged = null;
if (fs.existsSync(dest)) {
  try {
    const toolkit = read(source);
    const machine = read(dest);
    const keep = MACHINE_KEYS.filter(
      (k) => k in machine && JSON.stringify(machine[k]) !== JSON.stringify(toolkit[k])
    );
    if (keep.length) {
      for (const k of keep) toolkit[k] = machine[k];
      merged = JSON.stringify(toolkit, null, 2) + "\n";
      console.log("  kept this machine's: " + keep.join(", "));
    }
  } catch (e) {
    console.log("  [warn] could not merge settings.json (" + e.message + "); previous file is in the backup");
  }
}

if (merged === null) fs.copyFileSync(source, dest);
else fs.writeFileSync(dest, merged, "utf8");
