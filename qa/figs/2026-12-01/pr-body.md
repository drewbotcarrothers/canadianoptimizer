Daily batch for **Tuesday December 1, 2026** (ceiling 10/day, not a quota: **10 passed, 0 held**). Base: `main` (5943052). **Please don't merge without Andrew's explicit go.**

Because the publish date is today, a production `npm run build` includes all ten posts, so they go live on the first deploy after merge (checked: all ten are in `out/blog/` and the sitemap).

Hubs touched: Taxes › Credits & Deductions (`/category/taxes/credits-deductions/`: caregiver credit, child care deduction, moving expenses, employee home office, tuition credit); Earning More › Employee (`/category/earning-more/employee/`: Canada training credit); Government Benefits › Employment Insurance (`/category/government-benefits/employment-insurance/`: EI sickness, EI caregiving), Disability (`/category/government-benefits/disability/`: CPP disability) and Seniors / CPP & OAS (`/category/government-benefits/seniors-cpp-oas/`: OAS Allowance).

## Checklist report

| Post (slug) | Subcategory | Family | Words | Checker verdict | Checks (20-item) | Sources | Figures (sourced / derived / example, all match, re-verified 2026-12-01) | Similarity (closest 5-gram here) | Links out / in | Preview (live after merge) |
|---|---|---|---|---|---|---|---|---|---|---|
| Canada Caregiver Credit: Who Qualifies and How Much You Can Claim (`canada-caregiver-credit-canada`) | Taxes › credits-deductions | core | 4,175 | PASS (checker A) | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 11 | 163 / 14 / 9 | 1.0% `child-care-expense-deduction-canada` | 6 / 7 | [link](https://canadianoptimizer.com/blog/canada-caregiver-credit-canada/) |
| Child Care Expense Deduction: Limits, Who Claims and What Counts (`child-care-expense-deduction-canada`) | Taxes › credits-deductions | core | 3,845 | PASS (checker A) | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 8 | 57 / 32 / 17 | 1.1% `canada-caregiver-credit-canada` | 8 / 7 | [link](https://canadianoptimizer.com/blog/child-care-expense-deduction-canada/) |
| Moving Expenses Deduction in Canada: The 40 km Rule and What You Can Claim (`moving-expenses-deduction-canada`) | Taxes › credits-deductions | core | 3,963 | PASS (checker B) | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 4 | 48 / 6 / 60 | 0.5% `tuition-tax-credit-canada` | 8 / 5 | [link](https://canadianoptimizer.com/blog/moving-expenses-deduction-canada/) |
| Home Office Expenses for Employees: How to Claim With Form T777 (`home-office-expenses-employees-canada`) | Taxes › credits-deductions | how-to | 3,478 | PASS (checker B) | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 6 | 32 / 7 / 62 | 0.4% `moving-expenses-deduction-canada` | 8 / 5 | [link](https://canadianoptimizer.com/blog/home-office-expenses-employees-canada/) |
| Tuition Tax Credit in Canada: Claim, Transfer or Carry Forward (`tuition-tax-credit-canada`) | Taxes › credits-deductions | core | 3,903 | PASS (checker C) | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 14 | 50 / 0 / 50 | 1.7% `canada-training-credit-canada` | 7 / 6 | [link](https://canadianoptimizer.com/blog/tuition-tax-credit-canada/) |
| Canada Training Credit: How the $250-a-Year Room Works (`canada-training-credit-canada`) | Earning More › employee | core | 3,431 | PASS (checker C) | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 9 | 59 / 0 / 80 | 2.0% `tuition-tax-credit-canada` | 5 / 5 | [link](https://canadianoptimizer.com/blog/canada-training-credit-canada/) |
| EI Sickness Benefits: Eligibility, Weeks and How to Apply (`ei-sickness-benefits-canada`) | Government Benefits › employment-insurance | core | 3,839 | PASS (checker D) | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 15 | 103 / 16 / 11 | 3.2% `maternity-parental-benefits-standard-vs-extended` | 8 / 6 | [link](https://canadianoptimizer.com/blog/ei-sickness-benefits-canada/) |
| EI Caregiving Benefits: Compassionate Care vs Family Caregiver (`ei-caregiving-benefits-canada`) | Government Benefits › employment-insurance | vs | 3,283 | PASS (checker D) | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 13 | 127 / 28 / 13 | 3.7% `ei-sickness-benefits-canada` | 5 / 6 | [link](https://canadianoptimizer.com/blog/ei-caregiving-benefits-canada/) |
| CPP Disability Benefit: Who Qualifies, How Much and How to Apply (`cpp-disability-benefit-canada`) | Government Benefits › disability | core | 3,956 | PASS (checker E) | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 17 | 93 / 6 / 0 | 2.2% `cpp-survivor-benefit-canada` | 9 / 6 | [link](https://canadianoptimizer.com/blog/cpp-disability-benefit-canada/) |
| The Allowance and Allowance for the Survivor: OAS Money at 60 to 64 (`oas-allowance-60-64-canada`) | Government Benefits › seniors-cpp-oas | core | 3,508 | PASS (checker E) | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 11 | 107 / 14 / 12 | 3.7% `how-to-apply-for-gis` | 7 / 6 | [link](https://canadianoptimizer.com/blog/oas-allowance-60-64-canada/) |

Full report: `qa/figs/2026-12-01/checklist-report.md`. Commands run, in order, after merging the five check branches: `npm run build:preview` (exit 0) → `node scripts/content/sisters.mjs` (1,968 sister URLs) → `npm run content:check -- --date 2026-12-01 --out out --sisters content/sisters.json` (exit 0, no FAIL, no WARN) → `node scripts/content/figures.mjs check <slug> --date 2026-12-01` for all ten (PASS, 0 missing, 0 unclassified; logs in `qa/figs/2026-12-01/figures/`) → `npm run build` (exit 0). Every date in the run is 2026-12-01. `BLOG_HERO_VERSION` is `20261201`.

How the parts are wired: each part's file `src/data/nov2026/batch-2026-12-01-{a,b,c,d,e}.ts` is spread once in the new combined `src/data/nov2026/batch-2026-12-01.ts`, which `src/data/posts.ts` imports and spreads once (same pattern as Nov 30). The direct part imports the drafters added to `posts.ts` for their own builds were removed. Each slug is defined once.

## Held

**None.** All ten posts drafted for this batch passed.

## Source check (separate fresh-checker passes, 2026-12-01)

Done by five new cloud agents that did not write the posts. Their branches are merged into this one: `check-2026-12-01-a` (68cc92a), `check-2026-12-01-b` (eff844b), `check-2026-12-01-c` (2f42dff), `check-2026-12-01-d` (062c918), `check-2026-12-01-e` (03b4276). Reports and fetched pages are in `qa/figs/2026-12-01/checker-{a,b,c,d,e}/REPORT.md`. Every sourced row was confirmed on its own `sourceUrl` today; derived rows were recomputed in each checker's own `recheck.py`; example rows are labelled as examples. No sourced dollar was wrong in any post; the fixes were mostly citation targets re-pointed to the page that actually states the fact, and sentences narrowed to what the page says (for example, the section 118.81 tuition-transfer limit was described backwards and is now A − B as the Act and folio set it).

### Source discrepancies the checkers left as-is (the official pages disagree; the posts say so)

- **Non-refundable credit rate (tuition, training credit, caregiver):** Guide P105 still says credits are "currently 15%", and Folio S1-F2-C2 (effective May 3, 2021) still uses 15%. The CRA rate tables print 14.5% for 2025 (15% → 14% on July 1, 2025) and 14% for 2026. The posts follow the rate tables and note the P105 wording.
- **Tuition carry-forward lookback:** CRA pages disagree ("prior to 2024" on the transfer page, "prior to 2025" in P105). The post says "earlier years" and copies neither cutoff.
- **CPP disability average $1,236.32:** the amount page labels it "as of October 2025"; the overview and payment-amounts table label the same dollar July 2026 (2026 maximum $1,741.20). Each sentence cites the page whose label it uses. The receiving page's garbled 2026 earnings cell (`$7,400-$20,971.54.09`) is quoted as printed. The toolkit's $20,971.45 "substantially gainful" figure is not 12 × $1,741.20 ($20,894.40); the post cites the toolkit and does not derive its own.
- **EI waiting week:** the temporary-measures page waives the waiting period for new claims starting March 30, 2025 to October 9, 2027 (optional to serve it with a SUB top-up), while the sickness and caregiving after-you-apply pages still describe one unpaid week. Both posts state both.
- **Caregiver credit line 30425:** the January 20, 2026 overview says "up to $8,601 on line 30425"; the line 30425 page (modified 2026-09-18) prints no dollar and says use Schedule 5. The post tells readers to enter the Schedule 5 result.
- **Self-employed net eligible income (moving expenses):** the web page says lines 13499 to 14300; the 2025 T1-M says lines 13500, 13700, 13900, 14100 and 14300. The post states both.
- **OAS Allowance receiving page:** its sample letter says "Allowance for Survivor" and "Canada Border Service Agency"; the post flags those as the page's wording.

## Sister sites (Andrew's rule 2026-11-20: topic overlap is fine, only copied text matters)

Item 15 checked 1,968 sister-site URLs and found no duplicate slug or title. The only flagged topic overlap is Saving Optimizer's `child-care-expense-deduction-canada-t778.html` (allowed topic overlap; text similarity is under the clone gate). The highest same-site 5-gram overlap in the batch is 3.7%, well under the 30% gate.

## Money and ebooks

- **No affiliate links or offer markers** in any of the ten posts (item 7 PASS, 0 markers).
- **Ebook CTAs:** the five Credits & Deductions posts end with `tax-guide`; the training credit post ends with `raise-guide`; the four Government Benefits posts end with `government-benefits-guide` (item 19 PASS).
- **Byline:** "Andrew" only. Spelling is en-CA. Advice disclaimers are on all ten posts (items 8, 16 and 19 PASS).
- **Hero images:** all ten are 1024×1024 JPEG data under the `.png` name, with IPTC `trainedAlgorithmicMedia`. The independent checkers viewed each at full size and found no text, logos, banknotes, screens or warped hands or faces (no OCR binary was available, so the review was visual).

## Hubs and sibling links

Hub `startHere` and decision lines were updated on the five hubs listed above (the Credits & Deductions hub merges the A, B and C additions). Related links were added on live sibling posts in the same PR; where two parts edited the same Related line, both sets of links were kept. Footer cross-links were not touched. Item 12 passes for all ten: hub link in the first 150 words, 5–9 posts linked out, 5–7 posts linking in, no broken links.

## Open items

- Item 14: Lighthouse wasn't run. None of the posts adds scripts or embeds beyond the template.

## Backlog

**#130 (Nov 25 batch) and #134 (Nov 27 batch) are still open and waiting for Andrew's go.** This PR doesn't touch their slugs. #145 (EI maternity/parental video refresh) is also open; this PR adds one Related line to that post, and a test merge shows no conflict.

**Please don't merge without Andrew's explicit go.**
