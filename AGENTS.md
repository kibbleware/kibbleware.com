# Kibbleware

The portfolio site for Kibbleware's small apps, at https://kibbleware.com. Visitors browse the apps and read
about the person who makes them.

The brand guide, shared assets and an index of every app are in the private `kibbleware/kibbleware` repo. When a page here
changes what is said about an app, update its page there too.

## Rules Level: solo

**Launched:** 2026-12-26
**Stage:** launched
**Developers:** 1

Rules: `~/.claude/RULES.solo.md`. `RULES.md#section` means that section of this file.

## Active Skillset: typescript

Rules: `~/.claude/rules/typescript.md`. Its NestJS, Next.js and database parts don't apply.

## Platform

- Repo: github
- Cloud: none
- IaC: none
- SRE: none

Rules: `~/.claude/platform/repo/github.md`. Read it before CI or PR work.

## Tech Stack

| Concern   | Choice                                                           |
| --------- | ---------------------------------------------------------------- |
| Framework | Astro 7, static output, no browser JavaScript                    |
| Language  | TypeScript 6, strictest (`@astrojs/check` doesn't support 7 yet) |
| Styling   | One plain CSS file                                               |
| Fonts     | Google Fonts                                                     |
| Runs on   | GitHub Pages, production only                                    |

## Commands

| Task            | Command                                                                 |
| --------------- | ----------------------------------------------------------------------- |
| Install         | `npm ci`                                                                |
| Run             | `npm run dev`                                                           |
| Build           | `npm run build`                                                         |
| Test            | `npm test` (after a build: pages exist, local links and images resolve) |
| Lint and format | `npm run check`; `npm run format` fixes formatting                      |

**CI runs on pull requests:** yes, `.github/workflows/ci.yml`. The `Protect main` ruleset needs a PR and its `check` job to
pass, and allows only squash merges. If that job is renamed, update the ruleset.
**Publishing:** merging to `main` publishes to https://kibbleware.com, through `.github/workflows/deploy.yml`
**Version:** in `package.json`

## Structure

- `src/pages/`: one file per page
- `src/layouts/`: the shared head, header and footer, and the layout of an app's details page
- `src/styles/`: the stylesheet
- `public/`: files served as they are, such as icons, images, logos and `CNAME`. The logos, icons, images and
  `kiki-splash.js` are copies: change the master in `assets/` in the private `kibbleware/kibbleware` repo first, then
  copy it here. This site doesn't play the splash
- `tests/`: checks on the built site

## Conventions

- Page addresses have no `.html`, such as `/about` and `/my-story`. Start local links with `/`.
- The repo is public, so commit nothing private.

## Project Records

- [`docs/decisions/README.md`](docs/decisions/README.md): settled decisions
- [`docs/devlog.md`](docs/devlog.md): questions asked along the way, with their answers
- [`docs/onboarding-gaps.md`](docs/onboarding-gaps.md): where the project still differs from the rules

**Compliance framework:** none

## Project-Specific Overrides

| Rule            | Override                         | Why                              |
| --------------- | -------------------------------- | -------------------------------- |
| Web app updates | No refresh or "What's new" popup | A static site with no saved data |
