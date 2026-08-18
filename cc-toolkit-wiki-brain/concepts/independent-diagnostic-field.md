---
type: concept
tags: [debugging, verification, data-migration]
origin: "Historic PNL reconciliation — comparing a replayed shadow record against a live one written incrementally over months"
updated: 2026-08-18
status: stable
query: "How do you tell whether two versions of a computed record disagree because the calculation changed or because the inputs did?"
---

# Independent Diagnostic Field

When comparing two versions of a computed record, find a field that is **independent of the thing
you changed**, and read *that* field's disagreements instead of the aggregate.

## The problem with aggregate agreement

Rebuild a derived dataset — a replay, a migration, a re-import — and you compare it against the old
one. Say 68% of fields agree. That number is nearly useless. It cannot distinguish:

- the new calculation is wrong
- the old record was incomplete
- the inputs changed
- both were right at different times

Every one of those produces "some fields differ", and the percentage looks equally bad for all four.
Worse, it invites the wrong instinct: chase the biggest category of difference, which is usually a
*downstream* field where several causes have already compounded.

## The technique

Identify a field that:

1. **Does not depend on what you changed.** If you corrected prices, pick something priceless — a
   count, a timestamp, a row tally.
2. **Is computed the same way in both versions.** Something so simple that no plausible code change
   between the two would alter it.
3. **Is derived from the inputs.** So that if it moves, the *inputs* moved.

Then look not just at whether it agrees, but at the **direction and shape** of its disagreements.

## Why direction matters more than rate

Aggregate agreement rates are symmetric — they hide which side is wrong. Direction is not:

- **Roughly balanced disagreements** → noise, rounding, timing jitter, genuinely different-but-valid.
- **Overwhelmingly one-directional** → one record is systematically missing or gaining something.
  That is a *structural* explanation, and it usually names its own cause.
- **Clustered on particular keys** (same dates, same entities) → an event, not a drift. Something
  happened on those specific occasions.

A near-unanimous direction is the strongest signal available in this kind of comparison, and an
aggregate percentage destroys it completely.

## Worked shape

A rebuilt record showed 68% overall field agreement — apparently a failing rebuild. But one field
was a pure count, untouched by the corrections that had been applied. It agreed 90%, and its
disagreements ran **138 to 2 in one direction**, concentrated on a minority of dates with several
entities affected on the same date.

That inverted the conclusion. The rebuild was not wrong; the **old record had been incomplete** on
those specific occasions. Checking the raw inputs for the worst date confirmed a complete, ordinary
day's data — which the old record had only partially captured.

The aggregate said "your rebuild is suspect". The independent field said "your original is
incomplete, and here are the dates". Opposite conclusions from the same comparison.

## When it does not apply

- **No field is truly independent.** If everything downstream of the change is contaminated, this
  gives nothing. Look instead for an *upstream* invariant — input row counts, checksums, cardinality.
- **The independent field also disagrees heavily and symmetrically.** Then the inputs genuinely
  differ in both directions, and you have a data-provenance question rather than a calculation one.
- **Establishes direction, not individual cases.** A one-directional finding tells you the shape of
  the discrepancy. It does not explain any single row, and it is a mistake to treat it as though it
  does — the remaining differences will still contain multiple mixed causes.

## Related

- [[playbooks/build-then-swap-for-write-once-state]] — the other half of making rebuilds trustworthy:
  guaranteeing a rebuild is reproducible in the first place.
