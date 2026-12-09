Saved QA scripts from earlier batches, copied for the 2026-12-09 fresh source check with every hard-coded date changed to 2026-12-09 (copied from qa/figs/2026-12-01/checker-templates; originals: qa/figs/2026-11-26/checker2, qa/figs/2026-11-29/checker, and the 2026-11-30 checker-a..d folders).
- 26-*: from qa/figs/2026-11-26/checker2 (government/CRA batch: fetch with headless browser, sourced-needle check, prose-claim regex check, run-check.sh).
- 29-*: from qa/figs/2026-11-29/checker (fetch, independent recompute, verify stamping via figures.mjs figureKey).
- box-*: generic classify/recheck helpers kept on the box under qa/figs/.
They are post-specific; adapt them to the 2026-12-09 posts (URLs, slugs, formulas). Never trust a drafter's model: recompute derived rows yourself.
