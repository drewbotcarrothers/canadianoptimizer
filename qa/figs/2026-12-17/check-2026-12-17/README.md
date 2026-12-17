# Fresh source check, 2026-12-17 (separate from the drafters)

Re-run of the 2026-12-16 checker scripts (`qa/figs/2026-12-16/check-2026-12-16/`, dates changed to 2026-12-17) on every source page re-read on 2026-12-17.
The checking agent did not draft any of these posts. Its only edits to post files were the re-date (2026-12-16 -> 2026-12-17, including the "read/reviewed" dates of pages it re-read today) and removing links to the two held posts.

Order run:
1. `fetch.py $(cat html-urls.txt)` (headless Chrome, 75 HTML pages) and curl with browser headers for the PDFs and the CRA processing-times JSON (`binfetch3.log`; `pdftotext -layout`, `iconv` UTF-16 -> UTF-8). `.bin` files are not committed.
2. Page text diffed against the 2026-12-16 captures: no source used by the 8 shipped posts changed a cited value. Quebec CNESST (u27) and Nunavut (u17), read with WebFetch on 2026-12-16, were read in full with Chrome today and print the same values.
3. `match.py` (8 posts) -> `stamp.py` (run twice) -> `manual.py` (3 manual source overrides on t5 rows, reasons in the notes).
4. 921 of 937 sourced-row matches identical to 2026-12-16 (same page, same score); the 16 others were reviewed (better captures, or the 5000-D1 worksheet now read).
5. `node scripts/content/figures.mjs check <8 slugs> --date 2026-12-17`: PASS for all 8, 0 missing, 0 unclassified.

Held, not stamped today:
- how-bonds-work-canada: 4 sourced rows say the December 11, 2026 column is the newest on the Bank of Canada page. The page re-read today has later columns, so those rows fail (2026-12-16 checker: mismatch, STALE). It needs a redraft to the current column and a fresh check.
- paid-sick-days-canada: 26 rows cite Canada Labour Code s.239 on laws-lois.justice.gc.ca. That page returned 403 again today (curl, headless Chrome and WebFetch). The canada.ca federal leaves page covers most of the rule, but not the January 1 carry-forward or the calendar-year wording exactly. It needs re-sourcing and a fresh check.
