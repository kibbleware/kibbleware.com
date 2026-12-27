# Onboarding gaps

| #   | Gap                                                                               | Evidence                                       | Rule               | Risk                                                 | Size  |
| --- | --------------------------------------------------------------------------------- | ---------------------------------------------- | ------------------ | ---------------------------------------------------- | ----- |
| 1   | Google receives each visitor's IP address                                         | `src/layouts/Base.astro`, fonts link           | `RULES.md#privacy` | Third party gets personal data, with no privacy note | Small |
| 2   | A 5.5 MB original picture is in the repo                                          | `images/coding_mama_noBG.png`, used by no page | None               | Slower clones; not published                         | Small |
| 3   | An unused style                                                                   | `src/styles/global.css`, `.mystory`            | None               | None                                                 | Small |
| 4   | npm reports 5 advisories in Astro's SVG tools (`svgo`), with no fixed Astro 7 yet | `npm audit`, 2026-12-27                        | None               | Low: they run only at build time, on our own files   | Small |
