# Independent source check, 2026-12-04 part b

Checker: cloud checker 2026-12-04 b (fresh, not the drafter).
Branch: `check-2026-12-04-b`, started from `draft-2026-12-04-b`.
Every source URL below was opened today with headless Chrome (Playwright). Each saved page has a `.url` file (requested URL, final URL, HTTP status, fetch time in America/Toronto) under `pages/`. No source was dead. No PDF was cited; Guide T4040 is the HTML publication.

| Post | Verdict |
|---|---|
| `fhsa-transfer-to-rrsp-canada` | **PASS** |
| `in-kind-contributions-tfsa-rrsp-canada` | **PASS** |

Both are long. See "Length" below. Length is not a checklist failure (item 18 is a floor of 2,000 words). No unresolved figure mismatch, dead source, or unsourced number remains.

## fhsa-transfer-to-rrsp-canada

**PASS.**

Figures after the text edits and re-extract: 44 rows. **32 sourced, 6 derived, 6 example. All 44 match.** Distinct sources in the Sources list: **9**, all HTTP 200 on 2026-12-04.

| Source | Status | Fetched |
|---|---|---|
| CRA Closing your FHSAs | 200 | 2026-12-04 07:41 ET |
| CRA Withdrawals and transfers out of your FHSAs | 200 | 07:42 |
| CRA Transfers into your FHSAs | 200 | 07:42 |
| CRA What happens if you contribute or transfer too much | 200 | 07:42 |
| CRA Tax deductions for FHSA contributions | 200 | 07:42 |
| CRA Definitions for FHSAs | 200 | 07:42 |
| CRA First Home Savings Account overview | 200 | 07:42 |
| CRA Reporting FHSA activities | 200 | 07:42 |
| Justice Laws, Income Tax Act s. 146.6 (current to 2026-11-12) | 200 | 07:42 |

Sourced rows that were re-read on the cited page: December 31 and age 71 on the closing page; age 70 and the consolidation date on section 146.6; $8,000 first-year participation room on the overview; lifetime limit $40,000 on the definitions page; excess tax of 1% per month on the excess page. The withdrawals page says a taxable withdrawal is subject to income tax withholding and prints **no percentages**. The post does not apply the RRSP 10/20/30 table. That was confirmed, not smoothed over.

Derived rows were recomputed in `recheck.py` (not the drafter's `model.py`). The CRA clock (15th anniversary, year you turn 71, year after the first qualifying withdrawal) and the Act clock (end of the year after the 14th anniversary, attaining 70, or the first qualifying withdrawal) land on the same December 31 for the three illustration holders:

- Opened 2024 at age 28, no qualifying withdrawal: December 31, 2039
- Opened 2026 at age 62, no qualifying withdrawal: December 31, 2035
- Opened 2025 at age 35, first qualifying withdrawal in 2030: December 31, 2031

Example rows are the illustration ages 28, 62, and 35. The table caption and the information-gain line label them as illustrations. They are not the CRA page's worked examples.

### Wording fixed (values were already right)

- "Paragraph (g) of the definition of qualifying arrangement" was re-pointed. The sentence is paragraph (g) of the conditions in **subsection 146.6(2)**, which a qualifying arrangement must meet. The rule itself (the arrangement ceases to be an FHSA after the maximum participation period) is what the Act says.
- "Anniversary year" was tightened to "the year of the 15th anniversary," which is what the closing page's August 2025 example is measuring.
- "A separate letter" was changed to "confirmation," which is the closing page's word.
- Schedule 15 was incomplete. The reporting page's 2025 instructions also apply when you opened a first FHSA that year, claimed the deduction, or became a successor holder. Those triggers are now in the sentence.
- "A sale inside the FHSA is not a personal capital gain" was narrowed. No page reviewed says that sentence. The post now says the pages do not call an issuer sale inside the account a capital gain you report personally.

### Not a defect

The closing page's Pedro example contradicts itself (a qualifying withdrawal dated 2032 in one sentence and 2031 in the next, with the period ending December 31, 2032). The post does not copy Pedro's dates. The rule at the top of that page matches section 146.6. Amr (December 31, 2040) and Sophia (December 31, 2036) are internally consistent and were not copied into the illustration table.

Checklist: **17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL.** Agent 2a and 4a PASS. 6a is recorded in the brief (`money: false`); the checklist script skips 6a unless the page is a money page, so 6a has no checklist row. No WARN. No FAIL item. Words before Sources: **4,110**.

Hero: **PASS.** 1024×1024, 140,607 bytes, JPEG data in the `.png`, IPTC `trainedAlgorithmicMedia` present. Full-size view: wooden house model, blank envelope, key, snowy Canadian street. No text, logos, banknotes, coins, hands, or faces. Topic link is the unused home and the transfer.

## in-kind-contributions-tfsa-rrsp-canada

**PASS.**

Figures after the text edits and re-extract: 63 rows. **37 sourced, 10 derived, 16 example. All 63 match.** Distinct sources: **8**, all HTTP 200 on 2026-12-04. The sourced count rose by one because a narrowed sentence now states the 30-calendar-day window in its own words; that 30 is the capital-losses page's window.

| Source | Status | Fetched |
|---|---|---|
| CRA Before you contribute to a TFSA | 200 | 2026-12-04 07:42 ET |
| CRA Guide T4040 (HTML; chapters calculate the 2026 deduction) | 200 | 07:43 |
| CRA Capital losses and deductions | 200 | 07:42 |
| CRA Definitions for capital gains | 200 | 07:43 |
| CRA Income Tax Folio S3-F10-C3 | 200 | 07:43 |
| Justice Laws s. 38 (current to 2026-11-12) | 200 | 07:43 |
| Justice Laws s. 40 (current to 2026-11-12) | 200 | 07:43 |
| Justice Laws s. 54 (current to 2026-11-12) | 200 | 07:43 |

Confirmed on the pages, for the same meaning:

- TFSA page: in-kind contribution is a disposition at fair market value; report the gain; you cannot claim the loss; the contribution equals fair market value and reduces room immediately; non-resident contribution tax is 1% per month, other than a qualifying transfer or an exempt contribution.
- T4040: an RRSP contribution is the amount you pay, in cash or in kind, and in-kind contributions consist of the fair market value. The line 20800 deduction cannot exceed contributions already made and the RRSP deduction limit. **T4040 does not repeat the TFSA "report the gain / you cannot claim the loss" sentences.** The post no longer pretends that it does.
- Paragraph 40(2)(g): the loss is nil to the extent it is one of four listed amounts. Subparagraph (i) is a superficial loss. Subparagraph (iv) nils a loss on a disposition to a TFSA, FHSA, or RRIF trust of which you are or become a beneficiary, or to an RRSP trust of which you or your spouse or common-law partner is the annuitant, or becomes one within 60 days after the end of the taxation year.
- Section 54: superficial loss uses the period that begins 30 days before and ends 30 days after the disposition. The capital-losses page says 30 calendar days and says you cannot deduct a superficial loss for 2025. If you (not someone else) acquired the substituted property, you can usually add the loss to your adjusted cost base.
- Section 38, current to November 12, 2026: a taxable capital gain is one-half of the capital gain, subject to paragraphs (a.1) to (a.3), which zero the gain on certain gifts, including listed securities to a qualified donee. The capital-losses page prints 50 percent for 2025 and one-half from 2001 through 2025. It prints **no 2026 row**. The post does not invent a 2026 rate. The cancelled inclusion-rate increase is not stated on these pages, so it was not added.
- Folio S3-F10-C3 paragraphs 3.24, 3.25, 3.26, 3.16, 3.43, and 3.45: a swap is an advantage even at fair market value; contributions are not swaps; the tax is 100 percent of the benefit, the debt, or the strip; a caught fair-market-value increase may be measured on a calendar year.

Derived rows, recomputed in `recheck.py`: 6,000 − 4,000 = 2,000 capital gain; one-half under section 38 = 1,000 taxable capital gain; the mirror difference of 2,000 is not claimable; the sale-path capital loss is 2,000 only if the superficial-loss conditions are not met. Example dollar rows are the labelled illustration holding.

### Wording fixed (values were already right)

- The hook said "the gain is reported" for a move into a TFSA **or** an RRSP. Only the TFSA page says that. The hook now names the TFSA page. The answer paragraph already separated the two accounts.
- "Proceeds of disposition" was the wrong defined term. The sentence on the definitions page is **deemed** proceeds of disposition.
- "A gift of listed securities to a charity" was narrowed to a **qualified donee**, which is what paragraph 38(a.1) says.
- "Identical properties use average cost" and the claim that a partial contribution leaves the remaining average unchanged are not on the definitions page reviewed today. Those sentences now point at the adjusted-cost-base guide and do not restate the rule.
- "The CRA has not published a list of which funds are identical" was narrowed to what was actually read: the capital-losses page and section 54 do not name which funds are identical.
- The December-then-January rebuy is now tied to the 30-calendar-day window, instead of being described as a pattern the page names.
- Path 3 said the $2,000 capital loss is "claimable only against taxable capital gains." The gross loss is not what you deduct. The allowable portion uses the inclusion rate, and a net capital loss applies against taxable capital gains, not against other income.
- The FAQ said the account receives no T-slip for the personal gain and that an RRSP in-kind gain "is reported in the year of the contribution." T4040 does not say that. The FAQ now says you report the TFSA gain, and that T4040 does not repeat the reporting sentence.

Checklist: **17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL.** Agent 2a and 4a PASS. 6a recorded in the brief and omitted by the script because this is not a money page. No WARN. No FAIL item. Words before Sources: **3,959**.

Hero: **PASS**, with a weaker topic link than the FHSA image. 1024×1024, 140,601 bytes, JPEG data in the `.png`, IPTC `trainedAlgorithmicMedia` present. Full-size view: closed laptop (screen off), fern, three plain wooden blocks, office chair edge. No text, readable screen, document, logo, banknote, coin, hand, or face. The blocks do not depict a share or an ETF. A literal brokerage screen or certificate would have broken the no-text rule, so the image was not regenerated.

## Length

The guide's aim is about 2,000–3,000 words. These posts are 4,110 and 3,959 words before Sources. The extra length is the Act-versus-CRA clock, designated transfers, the swap folio, and the superficial-loss window. Takeaways, the body, and the FAQ restate the same rules. That is padding relative to the aim. Item 18 only tests the 2,000-word floor, so it still PASSes. The guide also asks for six to eight FAQ questions; both posts have five. The checklist does not count FAQ questions. No questions were added, because that would be more length.

## Checklist, both posts

| # | Result |
|---|---|
| 1–5 | PASS |
| 6 | N/A (not a money page) |
| 7–13 | PASS |
| 14 | MANUAL. Lighthouse was not run. The posts add no scripts. |
| 15–19 | PASS |
| 20 | N/A (family core) |
| 2a, 4a | PASS, recorded 2026-12-04 by this checker |
| 6a | Recorded in each brief as pass. The checklist does not emit a 6a row when `money` is false. |

Overlap: FHSA closest to the in-kind post at 0.9%. In-kind closest to `capital-loss-carryforward-canada` at 2.7%. Sister list: 1,969 URLs. `npm run build:preview` passed (455 static pages). `npm run build` passed. Logs: `build-preview.log`, `build.log`, `checklist.log`, `checklist-report.md`, `sisters.log`, `figures-fhsa.log`, `figures-inkind.log`.

## Dead links

None. Seventeen URLs, all HTTP 200, fetched 2026-12-04 between 07:41 and 07:43 America/Toronto.

## Not verified

- Lighthouse / Core Web Vitals (item 14), by design.
- Whether a particular issuer withholds a particular percentage on an FHSA taxable withdrawal. The CRA page does not publish one.
- A 2026 capital-gains inclusion rate other than the one-half fraction in section 38. The capital-losses page has no 2026 row.
- The adjusted-cost-base arithmetic for identical properties. Removed from this page's claims because the definitions page does not state it.
- The CRA closing page's Pedro example. Left unused because the page's own dates do not agree.
