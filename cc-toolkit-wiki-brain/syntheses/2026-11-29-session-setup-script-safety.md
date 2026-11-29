---
type: synthesis
tags: [session-note]
sources: []
updated: 2026-11-29
status: stable
query: "Session note - setup script safety"
---

# Session Note - 2026-11-29 - Setup script safety

## What was attempted
Release two playbooks promoted from a dashboard project, and fix what releasing them exposed.

## What shipped
- A harvest preview had installed a second Claude Code (stale PATH in the calling shell); previews, audits and harvests now only report missing prerequisites.
- `skills/synced/` excluded from drift and harvest, and gitignored.
- `modelSettings` added to runtime keys; deploy merges `settings.json` through `deployment/merge-settings.js` so model preferences survive.
- Playbooks: [[playbooks/port-spreadsheet-dashboard-against-pinned-numbers]], [[playbooks/hand-over-commands-in-code-blocks]].
- Docs brought in line: [[harness/hooks-and-permissions]], [[playbooks/cc-toolkit-deploy-lifecycle]], README, STATUS.

## Lesson
A dry run is only dry if everything before the dry-run branch is side-effect free too; read a script before running its preview.

## Open threads
- Whether the harvested BBQ skill belongs in the toolkit.
- `setup.sh` lacks `hooks` and `drift-check.ps1`; not tested on a real Mac or Linux.
