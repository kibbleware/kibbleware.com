# 0002: Shared assets move to the kibbleware repo

**Date:** 2026-12-29
**Status:** Accepted
**Decided by:** the owner, 2026-12-29
**Replaces:** [0001](0001-keep-shared-app-assets-here.md)

## Context

Decision 0001 kept the master of the splash screen here, beside the logos. The owner then set up `kibbleware/kibbleware`, a
private repo for the brand, the shared assets and an index of the apps.

## Decision

The masters of the logos, icons, screenshots, artwork and `kiki-splash.js` live in `assets/` in that repo. This site keeps
copies of the ones it publishes.

## Rationale

One place holds everything that is shared, with history and review. This repo is public and every merge publishes, so it
suits a website better than a store of originals.

## Consequences

- **Positive:** changing a master no longer publishes this site. A daily check in the other repo lists copies that differ.
- **Trade-offs:** a changed asset is copied here by hand, in a pull request.
- The original artwork in `images/` is removed, because nothing here used it. It stays in this repo's history.
