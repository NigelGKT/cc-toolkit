---
type: playbook
tags: [data-ingest, schema, robustness, parsing]
origin: Bursa Website Scrapes (daily derivatives CSV scraper, 2026)
updated: 2026-08-04
status: stable
---

# Ingest drifting feeds by column name, not position

External feeds you don't control **change shape over time** — columns get added, removed, or
reordered between one period and the next. Code that reads by fixed position silently misaligns
the day the layout changes: it keeps "working" while mapping the wrong field to the wrong name,
and the error surfaces much later as bad numbers.

## The checklist
1. **Read by header name, never by index.** Bind columns from each file's own header row.
2. **Keep a canonical union.** Maintain the superset of every column ever seen; align each file to
   it by name, so columns a given file lacks come through as null. This absorbs
   added / removed / reordered fields without special-casing each era.
3. **Accept subset-of-canonical; flag the genuinely unknown.** A file whose columns are a subset
   of the union is fine. A file with a *new, unrecognised* column is the real signal — surface it
   loudly (log + alert) so a human decides what the new field means, instead of dropping it
   silently.
4. **Validate identity by a small essential set.** To tell a real record from an error/challenge
   page, check for a few must-have columns, not the exact schema — so every historical layout
   still validates.

## Bonus lesson — profile signal-vs-noise before designing the output
Before choosing an output structure, measure how much of the raw data is actually live. A feed
can be overwhelmingly dead rows (listed-but-never-active records); filtering them first can
dissolve a scaling constraint entirely — e.g. a per-sheet row limit that looked binding stops
mattering once the noise is dropped. Profile first, then design the shape.

## Related
- [[concepts/file-exists-means-valid-fetch]] — the download-side validity predicate that should
  tolerate exactly this drift.
