---
name: bbq-financials-summary
description: Use when consolidating multiple yearly P&L / income-statement sheets (varying line-item labels across years) into one cross-year Summary sheet with live formulas — triggers on "consolidate the yearly P&L sheets", "rebuild the Summary with all description items", "roll up all years into one summary", or any request to merge per-year financial-statement tabs where line-item labels aren't perfectly consistent year to year.
---

# BBQ Financials Summary

## Overview
Build a single Summary sheet with one row per unique description item (deduplicated across years) and one column per year, where every cell is a live formula pointing at that item's TOTAL cell in the matching year sheet — never a pasted value. Adapted for this CLI environment: reads happen via Python (`xlrd` for legacy binary `.xls`, `openpyxl` for `.xlsx`), writes happen via `openpyxl` in a script run through Bash, and clarifying questions go through the AskUserQuestion tool.

**Key constraint vs. a live spreadsheet app: `openpyxl` never evaluates formulas.** A formula written to a cell is inert until the file is opened in Excel. Verification in Step 6 below is designed around this — never trust a written formula string without an independent Python-side value check.

## When to Use
- One tab per year (2019, 2020, 2021…), each a P&L/income-statement layout: a Description column (usually A) and a per-month grid ending in a TOTAL column (position can shift year to year).
- Line-item labels drift across years (renames, reworded categories, template changes) — a naive stack or VLOOKUP would silently miscount.
- Not for: a single year, or years with byte-identical row layouts (a straight formula reference per row is enough, skip the merge-mapping machinery).

## Inputs
- **Year sheets** — one workbook or one file per year, each with Description + TOTAL columns.
- **Target** — where the consolidated view goes (default: a sheet/tab named "Summary"). If one already exists with different content, ask before overwriting.

## Goal
Every item that ever appeared, in any year, represented once, in P&L structure order (Sales → Sales Adjustment → Direct Expenses/COS → Gross Profit → Other Income → Expenses → Net Profit → Taxation → Net Profit After Tax → Retained Earnings), with section headers and subtotal rows bolded/shaded to match the source sheets.

## Steps

### 1. Clarify scope before building (ask, don't assume)
Ask via AskUserQuestion:
- **Renamed/reworded items** — yearly sheets almost always rename some labels (e.g. "SIP CONTRIBUTION" → "EIS/SIP CONTRIBUTION", "TOTAL SALES" → "TOTAL OF SALES", "TOTAL LESS: DIRECT EXPENSES" → "TOTAL LESS: COST OF SALES"). Merge into one canonical row, or keep as separate literal-text rows?
- **Subtotal/section rows** — include section totals (TOTAL SALES, GROSS PROFIT, NET PROFIT…) alongside granular line items, or granular items only?
- **Layout** — items as rows / years as columns, or the reverse?
- **Row ordering** — P&L structure order (mirrors source flow) vs. alphabetical within section?
- **Existing Summary content** — if a Summary sheet/tab already exists with different content: replace, keep both, or new sheet?
**Done when:** all five answered and restated back to the user in a one-line plan.

### 2. Read every year sheet's full structure
For each year file/tab, read the Description column and the TOTAL column together — legacy `.xls` via `xlrd.open_workbook(...).sheet_by_index(0)`, modern `.xlsx` via `openpyxl.load_workbook(...)`. Capture section boundaries (header rows with no values, item rows, subtotal/TOTAL rows) in original sheet order. Note the TOTAL column's exact index per year — it shifts if a sheet has extra or fewer line items above it (don't assume it's always the last column without checking `ncols`/`max_column`).
**Done when:** for every year you have an ordered list of (section, item label, TOTAL cell value/address).
**Watch for:** a TOTAL value stored as text (e.g. `"1,253,156.17"` with commas, or a lone `"-"` placeholder) instead of a real number — this breaks downstream sums/formulas silently. Check `isinstance(value, (int, float))` per cell, don't assume numeric. If found, flag it to the user and either normalize the source value during read (strip commas/parens, parse `-` as 0) or wrap the summary formula's reference — don't silently drop the row.

### 3. Build the canonical merge mapping
In a Python script (not by hand), build:
- `rename_map`: raw label → canonical label, for every merge case agreed in Step 1.
- Per-section ordered union lists: walk years oldest→newest, append each canonicalized label the first time it's seen. This preserves "introduced in year X" ordering within each section.
- `lookup`: keyed by `(section, canonical_label)` → `{year: total_value}` (or cell address, if formulas will reference another sheet in the same workbook rather than cross-file).
Print row counts per section, then spot-check with `difflib.SequenceMatcher` across each section's item list to catch near-duplicate labels missed in Step 1 — don't auto-merge on fuzzy score alone, eyeball the pairs (shared suffix words like "EXPENSES" produce false positives).
**Done when:** total row count and the full ordered item list are printed and sanity-checked against the raw year reads.

### 4. Write the Summary sheet
Using `openpyxl`:
- Header row: item-label column header + one column per year.
- Column-A labels: indented items, bold section headers, bold+shaded subtotal rows.
- Cross-sheet formulas: `f"='{year}'!{col}{row}"` — one per year per item, left blank where an item didn't exist that year.
For large sheets, write in a few passes (header, then labels, then formulas) rather than one giant nested loop, so a bug in one pass is easy to isolate.
**Rule:** never paste a computed total as a static value — every year/item cell must be a formula referencing the source year sheet's TOTAL cell, so it stays live if the source changes.

### 5. Apply consistent formatting
Match the finance-sheet conventions already in the workbook: bold section headers, bold+grey-fill (`F2F2F2`) subtotal rows, number format `#,##0.00;(#,##0.00);"-"` on data cells, a wide label column (~40), fixed width on year columns (~13-15).
**Done when:** a read-back of the saved file (`openpyxl.load_workbook`) confirms the styles and formulas landed as written — don't just trust the save call succeeded.

### 6. Verify before reporting done
Since `openpyxl` never evaluates formulas, verification has to be done independently in Python, not by scanning for `#`-prefixed error strings in the file:
- For every formula written, independently compute the value it *should* resolve to from the Step 2 read, and diff against what the formula's target cell holds in the source sheet. Report any mismatch by name, not silently.
- Spot-check 2-3 section/grand totals this way explicitly.
- If the sheet has a roll-forward chain (e.g. Retained Earnings B/F this year = Retained Earnings C/F last year), verify it ties out across every year boundary in Python — this is a strong integrity check that catches misaligned row mappings.
- Tell the user to do one live open-in-Excel check afterward — that's the only way to catch a `#REF!`/`#VALUE!` that only Excel's own calc engine would surface (a bad sheet name with special characters, a typo'd cell address, etc).
**Done when:** zero mismatches found in the Python-side check, at least one roll-forward or cross-total tie-out confirmed, and the user has been told to do the live Excel check.
