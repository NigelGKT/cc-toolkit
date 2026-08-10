---
type: concept
tags: [scraping, idempotency, robustness, io]
origin: Bursa Website Scrapes (daily derivatives CSV scraper, 2026)
sources: []
updated: 2026-08-04
status: stable
---

# File-exists ⟺ valid: the idempotent, resumable fetch

## Definition
A re-runnable downloader should treat **a file's presence on disk as proof it holds good,
complete data** — so a second run can safely skip what it already has. That invariant does not
hold by default: interrupted writes, error/challenge pages served with a `200`, and naive
"retries" can each leave a file that *exists* but is garbage. You have to engineer the invariant.

## Mechanics — three moves that establish it
1. **One validity predicate, used twice.** Write a single `is_valid(path)` (right shape + at
   least one real record) and call it for *both* the pre-fetch skip check and the post-download
   check. "Should I skip this?" and "did this download succeed?" then share one definition of good.
2. **Atomic write.** Stream to a temp sibling (`.part`), validate the temp, then `rename` /
   `os.replace` onto the final name. A rename is atomic on one volume, so a partial or garbage
   download never appears under the real filename — nothing half-written is ever skippable.
3. **Retry by re-issuing the request.** On a rate-limit (`429`) or transient error, wait (honour
   `Retry-After`, else backoff + jitter) and **make a fresh request**. Re-reading the
   already-consumed error response instead is a classic bug: it saves the rate-limit page as if it
   were the payload and reports success.

## Why it matters
Once `exists ⟺ valid`, the skip is free and safe: a re-run touches the network only for missing
items, which doubles as **resume/backfill** and sharply cuts rate-limit exposure and
bot-detection surface. The predicate is also the natural place to notice a source that has begun
returning something unexpected.

## Transfer note
Reach for this whenever a job fetches many discrete artifacts over a flaky or rate-limited source
and may be re-run — daily scrapers, backfills, mirror jobs, dataset downloaders. The cost is one
predicate plus a temp-rename; the payoff is idempotency and cheap resumability. For a single
one-shot fetch with no re-run, it is overkill.

## Related
- [[playbooks/ingest-drifting-feeds-by-name]] — what the validity predicate should tolerate when
  the source's schema drifts underneath you.
- [[concepts/declarative-intent-over-materialized-state]] — shares the "don't trust materialized
  state blindly; re-derive it" instinct.

## Sources
- Distilled from a daily derivatives-CSV scraper (see `origin`).
