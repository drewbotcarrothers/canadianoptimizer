# Independent source check, 2026-12-06 part e

Checker: cloud checker 2026-12-06 e (fresh, not the drafter). Sources re-opened 2026-12-06 (America/Toronto) with headless Chrome via Playwright. The Bank of Canada Valet JSON is a download, so Playwright did not return a body; that one file was fetched with curl (HTTP 200). Page text and `.url` files (requested URL, final URL, status, fetch time) are in `pages/`.

No dead links.

## lif-withdrawal-limits-canada — PASS

Rows after the wording fixes: 183. Sourced 134, all match. Derived 39, all match (recomputed in `recheck.py`, not the drafter's `model.py`). Example 10, all match, including the caption's review date. Distinct sources in the Sources list: 7, all HTTP 200. Sourced rows use 6 of those URLs. The CRA minimum-amount page is the seventh. It is cited for the spouse-or-partner age election. The numbers in those sentences are the prescribed-factor rules, which section 7308 and IC78-18R7 also state, and the rows point at those pages.

Checklist: 17 PASS, item 14 MANUAL (Lighthouse is not run here; the post adds no scripts), items 6 and 20 N/A. No WARN. No FAIL. `node scripts/content/figures.mjs check lif-withdrawal-limits-canada --date 2026-12-06` PASS. Answer paragraph is 71 words.

Hero PASS. `public/images/blog/lif-withdrawal-limits-canada.png` is 1024×1024, 136.6 KB, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: an empty steel lockbox and a brass key on a maple kitchen table, snow outside a Canadian window. No text, logos, screens, documents, banknotes, coins, or people.

### What was wrong, and the fix

The dollar results and the cited percentages were already the published ones. The problems were wording that was stronger than the page, and two rows aimed at the wrong page.

- The opening and the excerpt said Ontario's percentage is higher because Ontario uses 6.00%. That is true at the printed ages in the comparison (55, 65, 71, 80). It is not true at every same printed age. On the tables read today, the federal percentage is higher from printed age 82 through 89 (federal age 89 is 100.0000%; Ontario's 100% row is age 90 attained). The answer and the excerpt now limit "higher" to the printed ages compared below, and the gap sentence is limited to those four rows. It says the pattern does not describe printed ages past 80. The answer was then shortened to 71 words so item 2 stays inside 35–75.
- The Bank of Canada series description was quoted with commas. The Valet feed says `Government of Canada marketable bonds - average yield - over 10 years`. The quote now matches. The November 2025 observation is 3.49 on 2025-11-01.
- Small-balance unlocking said "all of the holder's federally locked-in accounts." Paragraph 20.1(1)(l) lists locked-in RRSPs, life income funds, restricted locked-in savings plans and restricted life income funds created by the transfers the paragraph names, at or under 50% of the YMPE. The sentence now says that.
- "Financial-hardship withdrawal" is not the regulation's label. Paragraph 20.1(1)(m) allows a withdrawal capped by the formula in subsection 20(1.1), and it requires a physician's certificate in the case that paragraph describes. The sentence now says that and still does not restate the formula.
- FSRA also says that after December 31, 2008 money could not be transferred into an existing pre-2009 LIF or LRIF. That clause was added next to the purchase stop the post already had.
- The federal table heading was called "the holder's age." OSFI's heading is "Age on December 31, 2025." The FAQ now quotes that heading. The survivor is named only in OSFI's interest-rate sentence, which is where the 90 for that sentence is sourced.
- The unlocking age 55 had been sourced to the OSFI percentage table. It is paragraph 20.1(1)(l). Re-pointed to the PBSR page.
- The `1.1` in subsection 20(1.1) had been sourced to FSRA, where "1.1" is Schedule 1.1. Re-pointed to the PBSR page, which names subsection 20(1.1).
- The table caption now says reviewed December 6, 2026. That date is the check date, not a figure on OSFI or FSRA, so the row is an example row with that note. Sources and the disclaimer already said December 6, 2026.

Confirmed on the pages today, and left as published: OSFI 2026 cells 5.2096%, 6.0272%, 7.0804%, 11.6128%, and 100.0000% at age 89; table runs from age 20; November 2025 V122487 rate 3.49%; November 2024 rate on the 2025 table 3.26%; 6.00% after the first 15 years; minimum overrides the maximum when it is higher; a mid-year transfer does not raise that year's maximum. FSRA PE0196INF is marked Active, effective January 1, 2021; cells 6.45234%, 7.25513%, 7.37988% (age 66), 8.22496%, 11.96160%; 6.00% is the greater of the November yield and 6.00% for the first 15 years. Section 20.1 is a ceiling (less than or equal to the November yield for the first 15 years, not more than 6% after). OSFI's FAQ says the sections require that yield and 6.00%, and that the Act or regulations govern if the FAQ conflicts. The post states both and uses OSFI's published percentages. It does not recompute F. Section 7308: under 71, 1/(90 minus age); age 71 factor 0.0528; a qualifying fund (entered before 1993, no property after 1992 except from another qualifying fund) uses 1/(90 minus age) while under 72. PBSR current to 2026-11-12, last amended 2024-05-27. Income Tax Regulations current to 2026-11-12, last amended 2026-11-04. IC78-18R7 paragraphs 10, 11 and 12 match the minimum-zero, election, and withholding sentences.

Illustration, recomputed: 200000/25 = 8000; 200000 × 0.060272 = 12054.40; 200000 × 0.0737988 = 14759.76; gaps 4054.40 and 6759.76; 12054.40 × 10/12 = 10045.33. Percentage-point gaps at printed ages 55, 65, 71 and 80 are 1.24274, 1.22793, 1.14456 and 0.34880.

## pension-adjustment-canada — PASS

Rows: 126. Sourced 55, all match. Derived 46, all match. Example 25, all match. Distinct sources in the Sources list: 8, all HTTP 200. Sourced rows use 6 of those URLs. The where-to-find page and the line 20600 questions page are the other two. They are cited for Form T1028's 2026 title and for the warning that a missing pension adjustment overstates the next year's limit. Those sentences do not add a separate extracted dollar figure.

Checklist: 17 PASS, item 14 MANUAL, items 6 and 20 N/A. No WARN. No FAIL. Figures check PASS. Answer paragraph is 57 words.

Hero PASS. `public/images/blog/pension-adjustment-canada.png` is 1024×1024, 117.5 KB, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: two plain stainless bottles of different heights on a table in a bright workplace lunchroom. No labels, text, logos, screens, coins, or people. The link to the topic is the workplace comparison of two different amounts (the Morgan and Quinn contrast), not a picture of a T4. No prohibited element, so it was not regenerated.

### What was wrong, and the fix

The 2026 and 2027 limits match the CRA limits table read today (page detail date 2026-12-01). No dollar in the post had to be changed, and the illustration did not have to be recomputed against a new ceiling.

| Item | 2026 | 2027 |
|---|---|---|
| Money-purchase limit | $35,390 | $36,390 |
| Defined-benefit limit | $3,932.22 | $4,043.33 |
| RRSP dollar limit | $33,810 | $35,390 |
| YMPE | $74,600 | $76,700 (on the table; the post does not use it) |

The deduction-limit page also states the 2026 annual RRSP limit as $33,810, and it states the 18% / pension adjustment / prescribed amount for a connected person / reversal / net past service pension adjustment structure, and Chart 3 of Guide T4040.

- T4084 says members cannot contribute to a DPSP. The post said "do not." It now says "cannot," and it cites T4084 for that sentence.
- The where-to-find page prints "Home Buyer's Plan." The post had "Home Buyers' Plan." It now follows that page. The T4 page still names Form T1028, Your RRSP/PRPP Information for 2025. The where-to-find page, and the questions page, name Form T1028, Your RRSP Information for 2026. The post quotes both titles and does not collapse them.
- Line 20600 is headed Tax year: 2026 and describes benefits earned in 2026. It says the amount is not income and not a deduction, and that it generally reduces the following year's RRSP deduction limit. Box 52 and box 034 match.

T4084, read today, still prints the defined-benefit credit as (9 × benefit earned) − $600, zero if that result is negative, a pension adjustment that can be zero and is never negative, the $600 offset so that in most cases a defined-benefit member still has at least $600 of RRSP room, rounding to the nearest dollar with a halfway amount up, box 52 by February 28, box 50, and Guide RC4137 for the reversal. The calculation sheet (date modified 2019-01-15) still prints the money-purchase lines and its own examples of 2% of $45,000 = $900 and $45 a month = $540. The post calls those the sheet's examples and does not reuse them. Guide T4084's own dollar examples are older years. The post takes the dollar limits from the limits table, not from those examples.

Illustration, recomputed: 0.02 × 72000 = 1440; 9 × 1440 = 12960; 12960 − 600 = 12360; 0.18 × 72000 = 12960; new room 600. Quinn: 0.04 × 72000 = 2880 each side; credit 5760; new room 7200. The gap between the new-room figures is 6600. 1440 is under the 2026 defined-benefit limit of 3932.22, and 12960 is under the 2027 RRSP dollar limit of 35390, so neither ceiling changes the arithmetic.

## Builds

`npm ci` exit 0. `npm run build:preview` exit 0. `node scripts/content/sisters.mjs` exit 0 (1972 sister URLs). `npm run content:check -- --date 2026-12-06 --out out --sisters content/sisters.json` exit 0. `npm run build` exit 0. Logs: `npm-ci.log`, `build-preview.log`, `sisters.log`, `checklist-stdout.txt`, `checklist-report.md`, `build.log`, `figures-lif.txt`, `figures-pa.txt`.

## Not verified, and not a fail

- Item 14, Lighthouse, is MANUAL. No performance trace was run.
- The annuity factor F was not recomputed. Every LIF percentage the post prints was read off OSFI's 2026 table or FSRA's active table.
- Subsection 20(1.1)'s formula was not opened as its own page. Section 20.1 names it, and the post does not restate it.
- Other provinces were not fetched. The post says they are not stated.
- No OCR binary. Hero judgments are from the full-size images plus the file checks.
- OSFI's page says "Date modified: 2025-12-17" and a publication year of 2025 in the header. The 2026 table, the 3.49% rate, and the 2025 comparison table are on that page today.
- T4084 and the calculation sheet are older HTML dates. The sentences used were on those pages today. Current dollar limits were taken from the limits table.
