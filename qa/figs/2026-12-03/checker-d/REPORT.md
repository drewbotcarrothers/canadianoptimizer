# Independent source check, 2026-12-03 part d

Checker: cloud checker 2026-12-03 d (fresh, not the drafter). Branch `check-2026-12-03-d`. Pages fetched 2026-12-03 with headless Chrome (Playwright), America/Toronto. Every `.url` file records the requested URL, final URL, HTTP status, start time, and fetch time. No page text was invented.

The prompt's GST / LLP / Quebec sales-tax / `/ebooks/tax-guide/` $49 notes are not in these two posts. Both CTAs use `/ebooks/government-benefits-guide/` at $29 CAD. The built sales page title is "The Canadian Government Benefits Guide (2026 Edition, PDF) · $29 CAD". `src/data/ebooks.ts` prices that book at 29. There is no Quebec tax rate, no "register within 29 days", and no student-loan interest credit in either post.

`src/data/posts.ts` already imports `batch20261203Posts`, and `batch-2026-12-03.ts` already spreads parts A–E. Part B's export is `batch20261203BPosts` (an empty array). The name `batch20261202BPosts` is not in the repo. A second import was not added, because these two posts are already in the day file and a duplicate spread would double-count them if part B is filled later.

## oas-living-outside-canada — PASS

Checklist script verdict: **PASS (manual items open)**. No FAIL row.

| Kind | Rows | Match |
|---|---|---|
| Sourced | 158 | 158 |
| Derived | 23 | 23 |
| Example | 9 | 9 |

Distinct sources in the Sources list: **13**. All 13 returned HTTP 200 on 2026-12-03 with a full body (about 4,000–11,000 characters). Dead links: none.

`node scripts/content/figures.mjs check oas-living-outside-canada --date 2026-12-03` PASS (`numbers` 217, `rows` 190, `missing` 0). Repeated numbers in one sentence share a row, which is why 217 numbers sit in 190 rows.

### What was wrong, and the fix

Values that were already the published ones were left as published. Ten sourced rows cited a page that states the same digits for a different rule. Each was re-pointed to a page already in the Sources list that states that meaning:

- "5 to 10 business days" (`10`) was on the qualify page (the 10-year residence test). Re-pointed to the managing-pensions page, which says to wait 5 to 10 business days.
- Thomas's age `65` was on the OAS eligibility page. Re-pointed to the agreements page, which is the Thomas example.
- Four `20` rows that are the when-to-start page's own "20 divided by 40, or 50%" example were on the qualify or agreements pages (the 20-year export test). Re-pointed to when-to-start.
- The maximum-table ages `65` and the "do not use the tables if at least 10 and under 40" pair were on eligibility or when-to-start. Re-pointed to the payment page, which prints that table and that instruction.

Wording narrowed to the page, without new numbers:

- The CRA sentence now uses "home country", says the Part XIII tax deducted is the final obligation on that income if the correct amount is deducted, and adds the same page's note that an OAS recipient may have to file the Old Age Security Return of Income. The old sentence said not to file a Canadian return, which is stronger than that page.
- "Applied automatically when you file" now says "when you file your income tax".
- The NR5 sentence now includes the page's requirement to file an income tax return each year. The 5-year validity and the October 31 deadline were already right.
- The 12-year residence case is labelled "An illustration" at first use. 12, 14, 22 and 28 stay example rows. 16 (Thomas) and 20/40 = 50% stay sourced, because those pages print them.

Derived products were recomputed in `recheck.py` from $762.50, not from the drafter's `model.py`. 10/40 × $762.50 = $190.625, 12/40 = $228.75, 16/40 = $305.00, 20/40 = $381.25, 28/40 = $533.75, 40/40 = $762.50. Unrounded where the product is not a whole cent. The pages do not print a rounding rule.

### Checklist (17 PASS, 1 MANUAL, 2 N/A)

| # | Result |
|---|---|
| 1–5, 7–13, 15–19 | PASS |
| 6 Evidence-first money page | N/A (family core, `money: false`) |
| 14 Core Web Vitals | MANUAL. Lighthouse was not run. The post adds no scripts or embeds beyond the template. |
| 20 Pilot gate | N/A (family core) |
| 2a, 4a | PASS, recorded in the brief |

Item 2: the answer paragraph is 65 words. The checklist band is 35–75. The style guide's 40–60 band is tighter; the paragraph was not cut because it is the sourced answer (20 years, 1/40, one CPP contribution, usual 25%).

Item 18: 3,795 words before Sources. The floor is 2,000. The guide's aim is about 2,000–3,000. The extra length is the residence table, the five-row withholding selection, and the FAQ restating the 10-versus-20-versus-40 tests. It is one topic, and it is longer than the aim. It was not trimmed, because those repetitions are the correction (10 years does not export a pension; 20 years is half, not a full pension).

### Hero — PASS

`public/images/blog/oas-living-outside-canada.png`: 1024×1024, 313,555 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a canvas suitcase and a wool coat on the snowy porch of a brick house, maple tree, Canadian street. No text, logos, screens, documents, banknotes, coins, or people. Topic link is leaving home. `tesseract` is not installed, so there was no OCR pass.

### Left standing on purpose

- Italy's OAS cell is 25% and Italy is a treaty country. The recovery page uses "lower than 25%" for whether an Old Age Security Return of Income is required. The international taxes page says a person in a treaty country may not need that return, and that the return is due before April 30. Both sentences are printed. The post does not pick a winner.
- The while-receiving page and the GIS page print "Canada Border Service Agency" (singular). The post says that is the name printed there. It was not rewritten to the agency's usual plural name.
- The qualify page's Allowance income lines ($42,144 in prose, and a survivor figure that does not match the payment-page $31,152 / $42,768 tables) are not used in this post.
- The CRA non-residents page, dated 2026-01-20 on the page, still points the OASRI guide at a pension received "at any time in 2024". This post does not cite that guide year.
- No count of social security agreements, and no January to March 2027 OAS dollars. The pages do not print them. The post does not estimate them.

## oas-increase-age-75-canada — PASS

Checklist script verdict: **PASS (manual items open)**. No FAIL row.

| Kind | Rows | Match |
|---|---|---|
| Sourced | 234 | 234 |
| Derived | 48 | 48 |
| Example | 0 | 0 |

Distinct sources in the Sources list: **4**. All 4 returned HTTP 200 on 2026-12-03. Dead links: none. The partial-pension box is an illustration, and its products are derived rows, not example rows. The recovery page's $100,000 / $6,546 / $981.90 calculation is sourced, and the post says the page labels it as reference only and not official.

`figures.mjs check` PASS (`numbers` 291, `rows` 282, `missing` 0).

### What was wrong, and the fix

Published dollars were confirmed on the payment page and the recovery tax page read today:

- October to December 2026 full maximums: $762.50 (65 to 74, 2025 net world income under $152,062) and $838.75 (75 and over, under $157,923).
- July 2022 permanent 10% for ages 75 and over. Ten percent of $762.50 is $76.25, and $762.50 + $76.25 = $838.75.
- Indexation stated on the page as 1.4% (October to December 2026; CPI averages 169.5 and 167.1) and 0.4% (January to March 2027). The page does not print January dollar maximums. (169.5 − 167.1) / 167.1 is about 1.436%, and the page states 1.4%. The post keeps the stated 1.4%.
- Recovery tax 15%. 2025 income, recovered July 2026 to June 2027: minimum $93,454, full repayment $152,062 and $157,923. 2026 income, recovered July 2027 to June 2028: minimum $95,323, full repayment $155,320 and $161,320. The footnote marks those 2026 full-repayment amounts, and says October to December figures are final. Today is in that window.
- Deferral: 0.6% a month, 7.2% a year, 36% and $1,037.00 at age 70 for this quarter. The when-to-start page has no 75 column.

Eleven rows cited the wrong page for that meaning:

- Four `75` rows in the deferral section were on when-to-start, which never says 75. Re-pointed to the amount page, which says the automatic 10% arrives the month after the 75th birthday.
- The "payment page says at least 10 years but less than 40 after age 18" triple (`10`, `40`, `18`) was on when-to-start. Re-pointed to the payment page, which prints that sentence.
- The 20-year illustration's `20` (three rows) and the heading's `18` were on the payment page, which does not print the 20-year example. Re-pointed to when-to-start.

Wording:

- "The amount moves four times a year" now says the amount is reviewed four times a year and does not go down when prices fall. The payment page says rates are reviewed in January, April, July and October, increase when the cost of living goes up, and do not decrease when it goes down.
- "You do not file a form whose only job is the 10%" now says the amount page does not describe a separate application. The page's word is "automatic".

Derived, recomputed here: 12 × $762.50 = $9,150; 12 × $838.75 = $10,065; gap $915; also 12 × $76.25 = $915. 157,923 − 152,062 = $5,861; 15% is $879.15. 161,320 − 155,320 = $6,000; 15% is $900. Half of $762.50 is $381.25; 10% of that is $38.125; the sum is $419.375, which is also half of $838.75. $915 is not $879.15 and not $900. The post already says a recovery period is not twelve copies of this quarter.

The sentence that said "you do not file a form whose only job is the 10%" was removed, so that extra `10%` row is gone. The 10% remains on the amount page and the payment page in the sentences that still state it.

### Checklist (17 PASS, 1 MANUAL, 2 N/A)

Same pattern as the other post. Item 6 N/A. Item 14 MANUAL (Lighthouse not run; no extra scripts). Item 20 N/A. Items 2a and 4a PASS in the brief.

Item 2: the answer paragraph is 64 words (checklist allows 35–75; the guide's aim is 40–60).

Item 18: 3,479 words before Sources, above the 2,000–3,000 aim. The extra length is the recovery-gap explanation ($915 versus $879.15 versus $900) stated in the table, the information-gain line, and the following section. It was not cut. The gap is the information gain, and the pages do not print a blended annual pension that would make the gaps equal.

### Hero — PASS

`public/images/blog/oas-increase-age-75-canada.png`: 1024×1024, 166,675 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: one plain cake, one unlit candle, wooden table, winter light, snow and brick houses outside. No text, logos, screens, documents, banknotes, coins, or people. Hands and faces are absent. Topic link is a birthday, which is the month-after-75 rule. No OCR binary.

### Left standing on purpose

- No combined dollar for a pension deferred to 70 and then increased 10% at 75. The pages do not print it. The post says the combined figure is not published.
- No January to March 2027 dollar maximums. The page prints 0.4% only.
- The 20-year products $381.25, $38.125 and $419.375 are not on the pages. They stay labelled as an illustration and unrounded.

## Builds

- `npm run build:preview` exit 0. Log: `build-preview.log`.
- `node scripts/content/sisters.mjs` succeeded (1,969 sister URLs). `content/sisters.json` is gitignored and was not committed.
- `npm run content:check -- --date 2026-12-03 --out out --sisters content/sisters.json` exit 0. Report: `checklist-report.md`.
- `npm run build` exit 0. Log: `build.log`.
- `out/` and `.next/` were not committed.

## Could not verify

- Lighthouse (checklist item 14). Both posts add no page-specific scripts.
- OCR. Review of the heroes is the full-size view plus the file checks above.
- A dollar maximum for January to March 2027, and a deferred-pension amount after the 10% at 75. Not published on the pages read today.
