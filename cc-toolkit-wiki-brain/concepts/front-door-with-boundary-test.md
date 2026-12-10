---
type: concept
tags: [architecture, modularity, testing, refactor]
origin: BBQ Sales Analytics (FeedMe raw ingestion pipeline moved behind a front door, 2026)
updated: 2026-12-10
status: stable
query: "How do I stop a consumer (a dashboard, an app) from breaking every time the data pipeline behind it changes?"
---

# Front Door With a Boundary Test

When a consumer reaches into many internal parts of a subsystem, every internal rename or reshape can break it.
Give the subsystem one small module, the front door, that names the few operations the consumer actually needs, and make a test fail the build if the consumer imports anything else.

## The shape

- **One module, a short public list.** Name operations by what the consumer wants ("load the data", "apply new files", "the data version"), not by how the internals do them. Shared exception types are re-exported, not wrapped, so existing handlers keep working.
- **Import modules, never single functions, inside the front door,** under private aliases, and call them at call time. Tests that patch an internal function then still take effect through the door.
- **The consumer imports only the door,** under a name of its own.
- **A boundary test on the source text** (parse the imports, do not run them) fails when:
  - a consumer file imports any internal module;
  - it reaches a private name through the door (underscore attributes, a string lookup by name, a dynamic import);
  - the subsystem imports the consumer (the dependency must point one way).
  Include self-tests that feed the checker each bypass form, so a weakened checker is caught too.

## Why it pays

- The internals become free to move: a later folder move, rename or split touches the door, not the consumer.
- The door doubles as documentation: its public list is the whole contract.
- The boundary test turns "please don't reach in" from a convention into a build failure.

## Watch for

- A door that grows to mirror every internal function is no door; keep the list to what the consumer calls today.
- Locations (paths) belong in one plain module read at call time, so tests can redirect them; a value bound at import time silently keeps the old location.
- Reviewers will find bypasses the first checker missed (attribute access to private names, `getattr` with a literal, `importlib`); add each one to the self-tests when found.
