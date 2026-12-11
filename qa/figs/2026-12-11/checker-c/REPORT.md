# Independent source check, 2026-12-11 part c

Verifier: cloud checker 2026-12-11 b (fresh, not the drafter).
Branch: `check-2026-12-11-c`, started from `draft-2026-12-11-c`.
Posts registered in `src/data/nov2026/batch-2026-12-11-c.ts`: `bc-family-benefit-guide`, `alberta-child-and-family-benefit-guide`.
Checked on Friday December 11, 2026 (America/Toronto). Every source below was opened today with headless Chrome via Playwright. Page text and a `.url` file (URL, final URL, HTTP status, fetch time) are in `pages/`.

These are government-benefits posts, not insurance posts. The ebook CTA is the live Government Benefits Guide at `/ebooks/government-benefits-guide/` ($29 CAD in `src/data/ebooks.ts`). Item 19 passed on that CTA. It was not switched to the insurance guide.

## bc-family-benefit-guide — PASS

Figures: 154 sourced, 41 derived, 6 example. All 201 rows `verify.status` `match`, `checkedOn` `2026-12-11`. `node scripts/content/figures.mjs check bc-family-benefit-guide --date 2026-12-11` PASS (log: `figures-bc.log`).

Distinct sources: 5, all HTTP 200 today.

| Source | Status | Fetched (Toronto) |
|---|---|---|
| gov.bc.ca B.C. family benefit | 200 | 2026-12-11T07:22:58-05:00 |
| CRA Province of British Columbia | 200 | 2026-12-11T07:23:06-05:00 |
| Guide T4114, July 2026 to June 2027, T4114(E) Rev. 26 | 200 | 2026-12-11T07:23:14-05:00 |
| CRA benefit payment dates | 200 | 2026-12-11T07:23:22-05:00 |
| British Columbia 2025 tax package (5010-pc) | 200 | 2026-12-11T07:23:30-05:00 |

The prior-year accordions on gov.bc.ca are `display:none`, so the first `innerText` capture omitted them. A second Playwright read of those panels' `textContent` is in `pages/bc-accordion-panels.txt` (same URL, HTTP 200). That text confirms the July 2025 to June 2026 maximums and floors are the same $1,750 / $1,100 / $900 and $775 / $750 / $725, with 2024-income bands $29,526 and $94,483, and that July 2024 to June 2025 prints a higher bonus set ($2,188 / $1,375 / $1,125) which this article does not reprint. The page says the amounts "return to the usual levels" for July 2025 to June 2026.

Derived rows were recomputed in `recheck.py` (not the drafter's `model.py`). Two-child maximum $2,850, floor $1,525, floor-binding income $63,301, zero at $134,687, and the $40,076 example ($2,454 a year, $204.50 a month) all match. Cent gaps: 145.83 × 12 = $1,749.96 ($0.04 under $1,750); 41.66 × 12 = $499.92 ($0.08 under $500); (145.83 + 41.66) × 12 = $2,249.88 ($0.12 under $2,250).

Checklist: 17 PASS, item 14 MANUAL, items 6 and 20 N/A. No WARN. No FAIL. Script summary: PASS (manual items open). See below.

Hero: PASS. `public/images/blog/bc-family-benefit-guide.png` is 1024×1024 JPEG data under the `.png` name, 195,276 bytes, IPTC `trainedAlgorithmicMedia` present. Full-size view: a rainy British Columbia kitchen, wooden table and chairs, a bowl of apples, cedars and a mountain. No text, logos, banknotes, coins, screens, documents, or people. Tesseract is not installed, so there was no OCR pass.

### Mismatches found and fixed

No published dollar, rate, or date was wrong. These wording fixes were made after the pages were read:

1. **Policy phone.** 1-877-387-3332 and ITBTaxQuestions@gov.bc.ca are on the CRA British Columbia page ("tax policy question"), not on the provincial page captured today. The sentence now cites the CRA page. The payment number 1-800-387-1193 remains cited to gov.bc.ca, which prints it. Section 13.092 remains cited to the provincial page, which prints it.
2. **"Do not apply" was stronger than the guide.** T4114 says "You do not need to apply to a province." The tax package says "You do not need to apply for the BC Family benefit." The takeaway, the T4114 sentence, and the FAQ now say "do not need to apply."
3. **RC66SCH timing.** T4114 says a person who became a resident of Canada in the last 2 years, or a citizen in the last 12 months, completes Form RC66SCH. The old sentence could be read as applying "12 months" to residency. It now states the 2-year residency test and the 12-month citizenship test separately.
4. **"A 2026 payment" was too broad.** January 20 through June 19, 2026 are the previous benefit year ($29,526 / $94,483). The sentence now says a payment in the July 2026 to June 2027 benefit year is checked against $30,176 and $96,562.
5. **"Returned to the usual levels"** was changed to the page's wording, "return to the usual levels."
6. **Example labels.** The heading and the household sentence that carry $40,076 now say "example," matching the worked box that already did.

Sources, the caption, and the disclaimer already said reviewed December 11, 2026. Figure `asOf` dates are 2026-12-11.

### Still not published (not mismatches)

The post already says these are not printed, and today's pages still do not print them: the July 2027 children and youth disability supplement amount; the exact month a payment stops when a living child turns 18; Canada child benefit dates for January through June 2027 (the payment-dates page lists 2026 only, through December 11, 2026). $63,301 and $134,687 remain labelled as this page's arithmetic.

## alberta-child-and-family-benefit-guide — PASS

Figures: 106 sourced, 26 derived, 10 example. All 142 rows `match` on 2026-12-11. `figures.mjs check` PASS (log: `figures-ab.log`).

Distinct sources: 5, all HTTP 200 today.

| Source | Status | Fetched (Toronto) |
|---|---|---|
| alberta.ca Alberta child and family benefit | 200 | 2026-12-11T07:23:37-05:00 |
| CRA Province of Alberta | 200 | 2026-12-11T07:23:45-05:00 |
| Guide T4114 (same booklet as above) | 200 | 2026-12-11T07:23:14-05:00 |
| CRA benefit payment dates | 200 | 2026-12-11T07:23:22-05:00 |
| Alberta 2025 tax package (5009-pc) | 200 | 2026-12-11T07:23:53-05:00 |

The July 2026 to June 2027 table on alberta.ca matches the post: one child $1,529 / $782, two children $2,293 / $1,494, three $3,057 / $1,920, four or more $3,821 / $2,061. The July 2025 to June 2026 column also matches. The CRA Alberta page, headed "For July 2026 to June 2027," prints the per-child lines that add to those family totals, including $127.41 a month beside $1,529. No phase-out percentage is printed on alberta.ca, the CRA Alberta page, or T4114. T4114 does pair the base reduction with adjusted family net income over $28,116 and the working-component reduction with adjusted family net income over $47,115. Alberta's table note says "family net income" and "or." The post keeps that distinction.

Derived rows recomputed in `recheck.py`: 127.41 × 12 = $1,528.92 ($0.08 under $1,529); two-child working maximum reached at $12,720 of family employment income if the unpublished reduction has not started (1,494 / 0.15 = 9,960, plus 2,760); example $6,760 and $20,000 produce a $600 working component, $2,893 for the year, $723.25 if split in four. 3,821 + 2,061 = 5,882, which T4114 states as the combined maximum. 1,529 + 764 = 2,293 and 782 + 712 = 1,494.

Checklist: same pattern as the B.C. post. 17 PASS, item 14 MANUAL, items 6 and 20 N/A. Closest overlap is the B.C. post at 4.6%. No WARN. No FAIL.

Hero: PASS. `public/images/blog/alberta-child-and-family-benefit-guide.png` is 1024×1024 JPEG data, 183,662 bytes, IPTC `trainedAlgorithmicMedia` present. Full-size view: an Alberta mudroom, children's boots and adult boots, coats, snow and a fence. No text, logos, banknotes, coins, screens, documents, or people. No OCR tool was installed.

### Mismatches found and fixed

No published dollar, rate, or date was wrong.

1. **"Do not apply" narrowed** to "do not need to apply," matching T4114 and the Alberta tax package.
2. **40%, 50%, and 60% were logged as examples.** They are the guide's shared-custody rules (40% to 60% of the time; 50% of the provincial amount), not illustration inputs. They now sit in their own paragraph and are sourced to T4114.
3. **Example labels.** The sentences that carry the chosen $6,760 and $20,000 now say "illustration." The published points $28,116 and $47,115 in that comparison sentence stay sourced to alberta.ca. They are not example amounts.
4. **"Automatically"** was already the page's word ("You are automatically considered") and was left.

### Still not published (not mismatches)

The phase-out percentage above $28,116 and $47,115 is still not on the three pages. The post does not estimate it. February 2027 and May 2027 are named in T4114; the day is not on the payment-dates page, which lists February 27, May 27, August 27, and November 27, 2026 only. The post does not invent the 2027 day. $12,720 remains labelled as this page's arithmetic.

## Checklist (both posts)

| # | Result | Note |
|---|---|---|
| 1–5, 7–13, 15–19 | PASS | |
| 6 | N/A | Not a money page (`family: core`). Agent check 6a is recorded in each brief: no offers. |
| 14 | MANUAL | Lighthouse was not run. The posts add no scripts. |
| 20 | N/A | Family `core`, not a programmatic pilot. |
| 2a, 4a | PASS | Recorded in each brief by this checker, on 2026-12-11. |

No dead links. No unsourced numbers. `npm run build:preview` completed (`build-preview.log`). `node scripts/content/sisters.mjs` refreshed 1,852 sister URLs (`sisters.log`). `content/sisters.json` is gitignored and was not committed. `npm run build` then exited 0 (`build.log`). `out/` and `.next/` were not committed.

## What this pass could not verify

- Item 14 Lighthouse scores. Not run.
- OCR on the heroes. No Tesseract binary. The verdict is from a full-size view plus the file checks.
- Canada child benefit dates after December 11, 2026, the February 2027 and May 2027 day of the month, the Alberta phase-out percentage, the July 2027 B.C. disability supplement amount, and the exact month a living child's payment stops at 18. Those facts are not on the pages read today, and the posts do not invent them.
