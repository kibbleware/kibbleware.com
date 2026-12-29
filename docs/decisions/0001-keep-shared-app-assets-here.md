# 0001: Keep shared app assets in kibbleware.com

**Date:** 2026-12-29
**Status:** Superseded by [0002](0002-shared-assets-move-to-the-kibbleware-repo.md), 2026-12-29
**Decided by:** the owner, 2026-12-29

## Context

The Kiki splash screen, `kiki-splash.js`, is the first file that every Kibbleware app can use. It is code, so it needs
version history and review. Apps such as Papercut Tales work offline, so they can't depend on loading it from another
site. The logo it is drawn from is already in `public/` here.

## Options Considered

### Option A: The master here, and a copy in each app

- **Pros:** version history and pull requests. It sits beside the logos. Apps work offline, and each one takes a
  change when it is ready.
- **Cons:** copies can fall behind, and each app is updated by hand.

### Option B: The design system only

- **Pros:** one place for everything about the brand.
- **Cons:** no pull requests for code.

### Option C: A separate shared repo or package

- **Pros:** clear ownership, and a version number of its own.
- **Cons:** more to look after, for one file.

### Option D: Apps load it from kibbleware.com

- **Pros:** no copies.
- **Cons:** it doesn't work offline, and a bad change reaches every app at once.

## Decision

Shared app assets live in `public/` in this repo. Each app keeps its own identical copy, and the design system says how
to use the asset and where its master is.

## Rationale

It gives the code history and review without another repo to look after, and the apps keep working offline. With one
shared file that isn't expected to change often, copying by hand is a small cost.

## Consequences

- **Positive:** one place to change a shared asset, and no app breaks because of a change here.
- **Trade-offs:** a change to the master is copied by hand into each app, and into the design system, whose preview has a
  copy too. Merging a change here publishes the file on the site, though no page uses it.
- **Look at this again if:** several shared files start changing often, or copies fall behind. Option C is then the
  likely choice.

## Related

- The question behind it is in the [devlog](../devlog.md).
- The master was added in [kibbleware.com#13](https://github.com/kibbleware/kibbleware.com/pull/13).
