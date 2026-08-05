---
type: playbook
tags: [wiki, documentation, consolidation, decommissioning]
origin: Propex Trading (PNL analytics — wiki consolidation ahead of a satellite scraper repo decommission, 2026)
updated: 2026-08-05
status: stable
---

# Folding an external wiki brain into the primary one before decommissioning its source repo

When a satellite repo (a scraper, a utility, a small standalone tool) that carries its own small
wiki/notes folder gets absorbed into a primary project — ported in full rather than kept as a
dependency — its wiki content needs a deliberate migration step. Left alone, it just evaporates
whenever the old repo eventually gets deleted.

## The checklist
1. **Verify the underlying data first.** Before touching any notes, confirm the raw artifacts the
   satellite repo held (caches, scraped files, generated data) are byte-identical / fully accounted
   for in their new home. Migrating documentation about data you haven't verified made the trip is
   how you end up with confident-sounding pages describing something that no longer exists.
2. **Migrate durable knowledge near-verbatim, under the same filename.** Entity and concept pages
   (the "what is this thing" and "how does this pattern work" notes) usually still apply as-is in
   the new home — copy them close to verbatim, keeping the original filename/slug, so any existing
   citation or link path still resolves without a rewrite pass.
3. **Condense low-value session history into one provenance note — don't replay it.** A satellite
   repo's own session notes ("fixed X", "renamed Y") are rarely worth carrying forward
   individually. Fold the handful that still matter into a single note in the new wiki recording
   what was folded in, from where, and that the old repo is now safe to retire. This is a
   provenance record, not a changelog replay.
4. **Record the decommission judgment explicitly, but hand off the decision.** State plainly, in
   the fold-in note, that the source repo has no unique content left that the absorbing project
   depends on — but leave the actual deletion to whoever owns that call. A documentation migration
   is evidence for the decision, not authorization to act on it.

## Related
- [[concepts/file-exists-means-valid-fetch]] — the download-side validity predicate for exactly the
  kind of feed a satellite scraper repo tends to hold.
- [[playbooks/ingest-drifting-feeds-by-name]] — schema-drift handling for the same class of feed,
  from the same lineage of satellite-repo work.
