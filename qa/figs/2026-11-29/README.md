# Batch 2026-11-29 QA

Three posts carried from the unshipped Nov 28 batch (`batch-2026-11-28`, never a PR), re-dated 2026-11-29.

- `checker/`: FRESH independent source check (Cursor cloud agent bc-cafbc71f-6eee-5ad1-9df4-cbd9f3407f13, did not draft the posts). Every cited source re-opened 2026-11-29 (`checker/pages/`), `checker/recheck.py` (independent recompute of derived rows), `checker/stamp.mjs` (verify stamps), `checker/REPORT.md` (verdicts, fixes, status of the 13 Nov 28 findings).
- Orchestrator re-run after merging the checker branch: `build-preview.log` (npm run build:preview), `checklist-report.md` / `checklist-output.txt` (npm run content:check -- --date 2026-11-29 --out out --sisters content/sisters.json), `figures-check.txt` (figures.mjs check --date 2026-11-29), `sister/` (5-gram sim vs the 8 closest sister pages fetched 2026-11-28; no sister ETF pages exist), `build.log` (npm run build).
- Hero: balance-transfer hero re-cropped from the Nov 28 raw to remove a calculator with digits and fake key lettering (BLOG-IMAGE-GUIDE §4). Script on the box: qa/draft-2026-11-29/heroes/finish.py. OCR (RapidOCR) on all three heroes: no text found. Visual QA by eye at full size.
- Item 14 (Lighthouse) not run.
