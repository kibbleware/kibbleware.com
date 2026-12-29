# Devlog

Questions asked while building Kibbleware, with the answers and the decisions they led to.
Newest last. Each entry links to where the decision is recorded in full (an ADR, a proposal or
a PR); this log only keeps the reasoning short enough to reread.

---

## 2026-12-29 — Shared assets

### Where should the shared splash screen (`kiki-splash.js`) be stored: in a repo, or in the design system?

**In a repo.** Keep the master at [public/kiki-splash.js](../public/kiki-splash.js) in kibbleware.com, and have the design system describe it and point to it. A separate repo isn't worth it yet.

- **It is code.** It needs version history, review and a diff when it changes. The design system isn't a repo, so it suits the rules for the splash (look, motion, sound, Reduce Motion) better than the source.
- **It sits with its source art.** The logos are already in `public/`, and the script's comments say its Kiki is `public/logo.svg`.
- **Each app takes a copy,** so the splash works offline. The [file's header](../public/kiki-splash.js) gives the steps.

The decision below compares this with the other options: the design system only, a separate repo, and loading it from kibbleware.com.

The master was added in [kibbleware.com#13](https://github.com/kibbleware/kibbleware.com/pull/13), and the design system now describes the splash and points to it.

- **Decided:** [0001, Keep shared app assets in kibbleware.com](decisions/0001-keep-shared-app-assets-here.md).

**Changed the same day:** the masters moved to the private kibbleware repo. See
[0002](decisions/0002-shared-assets-move-to-the-kibbleware-repo.md).
