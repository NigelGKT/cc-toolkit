---
type: playbook
tags: [data, dashboard, migration, verification]
origin: BBQ Sales Analytics (restaurant sales dashboard ported from Excel to a web app, 2026)
updated: 2026-11-28
status: stable
---

# Port a spreadsheet dashboard against pinned numbers

A spreadsheet that people already trust is the specification.
The rebuild is correct only when it reproduces that spreadsheet's figures exactly.

## The checklist
1. **Prove the rules before building.** Re-implement the classification and aggregation rules against the source data and require an exact match with the spreadsheet's figures.
2. **Read the formulas, not only the written notes.** Notes drift from the workbook's saved state; formulas show denominators, gap handling and which rows each figure covers.
3. **Pin the matched figures as permanent tests.** Include totals, a per-group breakdown and at least one saved filtered view, so filters and averages are exercised too.
4. **Check whether the "raw" file is really raw.** Compare it with the cleaned sheet column by column; any merging or labelling already applied is work a live feed must repeat.
5. **Move typed reference tables out as data.** Lookup maps and notes become small editable files, not values written into code.
6. **Check what old build scripts overwrite before running any of them.** A script whose output path is the trusted workbook destroys the specification.

## Why it matters
Agreement proven up front turns every later mismatch into a code defect rather than a debate about which number is right.
