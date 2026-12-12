# Independent source check — 2026-12-12 part A

Checker: cloud checker 2026-12-12 a (fresh, not the drafter). Sources re-opened 2026-12-12. Branch `check-2026-12-12-a`. Posts registered in `src/data/nov2026/batch-2026-12-12-a.ts`: `home-accessibility-tax-credit-canada`, `northern-residents-deductions-canada`.

HTML pages were read in headless Chrome (Playwright). Canada.ca PDFs were fetched through that browser (HTTP 200) and converted with `pdftotext`. Plain `curl` to the PDF host timed out or returned an HTTP/2 stream error, so the PDF bytes are the Chrome fetch, not a curl body. Saved text and `.url` files (requested URL, final URL, status, fetch time) are in `pages/`. Nothing below is carried over from the drafter's rearranged line 31285 file.

| Post | Verdict |
|---|---|
| home-accessibility-tax-credit-canada | **PASS** |
| northern-residents-deductions-canada | **PASS** |

## home-accessibility-tax-credit-canada

**PASS.**

Figures: 62 sourced, 10 derived, 8 example. All 80 rows `verify.status` `match`, `checkedOn` 2026-12-12, verifier named above. `node scripts/content/figures.mjs check home-accessibility-tax-credit-canada --date 2026-12-12` PASS (log: `figures-hatc.log`).

Distinct sources in the Sources list and the figures log: **8**, all HTTP 200 today.

- CRA line 31285 (tax year 2025; page details 2026-07-24). Cap $20,000. Prior-year table $20,000 for 2022–2024 and $10,000 for 2015–2021. Age 65 at year-end or disability tax credit at any time in the year. 1.24 acres. No rate on this page.
- CRA 2025 Federal Worksheet 5000-D1. Chart line 1 is the invoice total, line 2 is the lesser of that total or $20,000, line 3 subtracts other claims, line 4 is entered on line 31285. The chart does not multiply.
- CRA Guide RC4064 (2025). Up to $20,000, Step 5, "65 years of age or older" or "eligible for the DTC," and the same expense can be a medical expense and a home accessibility expense. It points to canada.ca/line-31285.
- CRA Guide RC4065. Renovation test, ramp / halls / cabinets examples, and both credits.
- Folio S1-F1-C1, effective August 15, 2025. Paragraphs 1.95, 1.97 (hardwood, hot tubs, pools), 1.154 (subsection 118.041(4)), 1.154.1, 1.156. Read on the folio page. The Act itself was not read (see dead links).
- CRA 2025 federal rates. First $57,375 at 14.5%. Footnote: the federal rate decreased from 15% to 14% on July 1, 2025.
- CRA 2026 federal rates. First $58,523 at 14%.
- Finance Canada, June 2026 report. Table 2, Maximum Credit Amount (2026): home accessibility expenses $20,000. Credit rate on that table is the lowest rate, 14 percent in 2026. Top-up keeps 15 percent above the first-bracket threshold for 2025 to 2030. A non-refundable credit cannot generate a refund.

Derived, recomputed in `recheck.py` (not the drafter's `model.py`): $20,000 × 14.5% = $2,900; $20,000 × 14% = $2,800; $8,600 × 14.5% = $1,247; $8,600 × 14% = $1,204. The $8,600 invoice is an example row. The illustration is labelled and says it does not compute the top-up.

### Mismatch fixed

One sourced row for "14 percent" sat on the sentence "the footnote says the rate fell from 15 percent to 14 percent on July 1, 2025" and cited the 2026 rates page. That page does print 14%, but for the 2026 first bracket, which is a different claim. `sourceUrl` / `sourceName` were re-pointed to the 2025 federal rates page, which is already in the Sources list and which states the footnote. No post wording changed for this. No other sourced value was missing from its own URL.

Checklist: **17/20 PASS, 0 FAIL.** Item 6 N/A (not a money page; family core). Item 14 MANUAL (Lighthouse is not run; the post adds no scripts). Item 20 N/A (family core). Items 2a and 4a PASS in the brief. Item 6a is recorded in the brief and skipped by the script because this is not a money page.

Hero: **PASS.** `public/images/blog/home-accessibility-tax-credit-canada.png` is JPEG data under the `.png` name, 1024×1024, 209,214 bytes, IPTC `trainedAlgorithmicMedia` present. Full-size view: a wooden ramp to the front door of a bungalow in snow. No text, logos, banknotes, coins, screens, or people. Topic link is the accessibility renovation. No OCR binary (`tesseract` is not installed).

## northern-residents-deductions-canada

**PASS.**

Figures: 42 sourced, 13 derived, 0 example. All 55 rows `match` on 2026-12-12. Figures check PASS (`figures-northern.log`). Extract after the wording edit dropped 3 stale rows and added 3; those three were re-stamped (the takeaway and the FAQ sentence that now say the 2026 amounts are not published).

Distinct sources: **4**, all HTTP 200 today.

- CRA line 25500, labelled tax year 2025 (page details 2026-01-20). Zone A $11.00 basic and $11.00 additional. Zone B $5.50 and $5.50. Days between January 1 and December 31 in 2025. Six consecutive months. $1,200 standard amount per person for the year. Yellowknife is a prescribed northern zone; Vanrena, Alberta, is a prescribed intermediate zone. The page's own move example is March 15, 2025, counted there as 292 days. Box 31 / box 124, 30 kilometres, population 40,000. All of Yukon, Nunavut, and the Northwest Territories are zone A. Sable Island is the only Nova Scotia row, and it is zone B.
- Form T2222 (2025 PDF). Zone A lines multiply days in 2025 by $11.00. Zone B lines multiply by $5.50. The instructions repeat the $1,200 standard amount and "at least six years." Line 19 is entered on line 25500. The only "2026" on the form is an example of when a six-month period would be complete (May 31, 2026) for a 2025 return. It is not a 2026 daily rate.
- T2222 form index. Current file is the 2025 PDF. No 2026 form is listed.
- Meal and vehicle rates. Simplified method: $23 a meal, maximum $69 a day, labelled for the 2025 tax year. The previous-year table runs 2024 back to 2013. No 2026 row.

Derived, recomputed here: 2025-01-01 through 2025-12-31 is 365 days (not a leap year, and not a number the CRA prints). 365 × $11.00 = $4,015. 365 × $22.00 = $8,030. 365 × $5.50 = $2,007.50. The full-year Yellowknife and Vanrena rows are labelled illustrations in the post and in the caption. They stay `derived` rather than `example` because each dollar is that multiplication. The CRA's own example remains the March 15 move, which this page does not reuse as the worked file.

2026 daily amounts, the 2026 standard amount, and the 2026 meal rate are **not published** on the pages read today. The post says "not published" in the takeaways, the Form T2222 section, the FAQ, and the disclaimer, and it tells the reader not to carry $11.00 forward.

### Mismatch fixed

No sourced figure was the wrong dollar. The open item was the wording: the draft said the line page "does not print" 2026 amounts and did not use the words "not published." Those sentences now say not published. No 2025 amount was indexed to 2026.

Checklist: **17/20 PASS, 0 FAIL.** Item 6 N/A. Item 14 MANUAL (Lighthouse). Item 20 N/A. Items 2a and 4a PASS. Item 6a recorded in the brief and skipped by the script (not a money page). Closest clone overlap after the older-post edits: `tax-deductions-employees` at 1.3%.

Hero: **PASS.** `public/images/blog/northern-residents-deductions-canada.png` is JPEG data under the `.png` name, 1024×1024, 215,939 bytes, IPTC `trainedAlgorithmicMedia` present. Full-size view: a plowed residential street in a snowy northern town, spruce, low houses, mountains. No text, signs, logos, banknotes, coins, or people. No OCR binary.

## Older posts

Confirmed against line 25500 today, then corrected in `src/data/posts.ts`:

- `missed-tax-credits` said the northern deduction is worth **$2,187 a year**. That figure is not on the 2025 line 25500 page. The paragraph now states the 2025 daily amounts ($11.00 and $11.00 in zone A, $5.50 and $5.50 in zone B), the six-month rule, and that 2026 amounts are not published.
- The same page said a full home accessibility claim "gets a $2,900 credit" and "requires the T2201 (DTC) first." Line 31285 does not print $2,900, and 65 at year-end is a qualifying path that does not require T2201. That paragraph now states the $20,000 cap, both qualifying paths, and that $2,900 is $20,000 × 14.5% of federal tax reduced only when tax remains.
- `tax-deductions-employees` said **$11 or $16.50** a day and **two consecutive months**, called Yukon only partly prescribed, and showed a July 1 example of 184 × $11 = $2,024 plus a table range of **$1,540–$6,022**. None of those match line 25500 for 2025. There is no $16.50 rate. The section and the summary row now use the 2025 daily amounts, six consecutive months, and "not published" for 2026. The July 1 product was removed rather than kept as a claim the page does not make.

`tax-deduction-checklist` already said six consecutive months and did not print a conflicting dollar. It was left as it was.

## Dead links

Justice Laws section 118.041, `https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.041.html`, returned **HTTP 403** twice today (12:34Z and 12:44Z, the second after a 25-second wait). The body is a browser-validation page, not the Act. The section is **not** in either post's Sources list and was not added. Subsection 118.041(4) is cited only where Folio S1-F1-C1 paragraph 1.154 names it, and that folio page was read (HTTP 200). Line 31285 lists "ITA: 118.041" as a legislation label; that label was read, and it is not a substitute for the Act text.

Every URL that is actually in the two Sources lists returned HTTP 200.

## Checks run

- `npm ci` — exit 0
- `npm run build:preview` — exit 0 (`build-preview.log`)
- `node scripts/content/sisters.mjs` — exit recorded in `sisters.log`; `content/sisters.json` has 1,604 URLs (not committed; it is gitignored)
- `npm run content:check -- --date 2026-12-12 --out out --sisters content/sisters.json --report qa/figs/2026-12-12/checker-a/checklist-report.md` — exit 0
- `npm run build` — exit 0 (`build.log`)

## Not verified

- Lighthouse (checklist item 14). Manual, as the script states. No extra scripts were added.
- OCR. `tesseract` is not installed. Hero verdicts are from a full-size view plus the file checks.
- The Income Tax Act section 118.041 text, because Justice Laws returned 403. The posts do not link it.
- Province-by-province cents-per-kilometre figures. The meal page's 2025 table was on the page. The northern post does not copy it, so those cents were not checked row by row.
