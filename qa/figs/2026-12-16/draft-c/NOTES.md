# Draft C notes — 2026-12-15

Drafter only. Figure `verify.status` is left `unverified` for the fresh checker. Item 3 of the checklist fails for that reason. Item 14 is MANUAL (Lighthouse). Every other checklist item passed.

Direct canada.ca fetches with urllib timed out. Page bodies were read the same day through a fetch tool that returned the content (and returned 404 for an older line 12000 URL). Saved text is under `pages/`. HTTP status in the `.url` files is the successful content return, not a curl status line.

`npm run build:preview` and `npm run build` both exited 0. Sister list refreshed (1,621 URLs). Checklist report: `checklist-report.md`.

## t5-slip-explained-canada

- Title: T5 Slip Explained: Every Box and Where It Goes on Your Return (61 characters)
- Family: core
- Subcategory: taxes/forms-slips (`/category/taxes/forms-slips/`)
- Words before Sources: 4,178 (above the 2,200–3,000 aim; the extra length is the box table, the payer rules, and the worked gross-up)
- Sources: CRA T5 page for individuals; guide T4015 (HTML and T4015-25E); lines 12000/12010; line 12100; line 40425 (tax year 2025); Federal Worksheet 5000-D1 (2025); Federal Income Tax and Benefit Guide 5000-G (2025); CRA tax slips page. All reviewed December 15, 2026.
- Figures: 190 sourced, 21 derived, 14 example (225 rows)
- Hero: yes. A bowl of loonies and toonies on a wooden windowsill, snow outside. Raw: `qa/draft-2026-12-15/heroes/raw/t5-slip-explained-canada.png`
- Unsure:
  - Guide T4015 does not print one national due date for 2025 slips. The post states the last-day-of-February rule, the next-business-day rule, and the guide's own example that a 2025 T5 is issued on or before the last day of February 2026. It does not assert March 2.
  - Gross-up factors in T4015 are "2012 and later" (eligible, 38% and 15.0198% or 6/11) and "2019 and later" (other than eligible, 15% and 9.0301% or 9/13). No separate 2026 or 2027 factor was on those pages. The no-slip shortcuts 138% and 115% are on the 2025 lines 12000 page and the 2025 worksheet.
  - Provincial dividend tax credit rates are not restated. The page points at line 61520 and the live provincial post.
  - Cents on the illustration credits are this page's half-up rounding of the published fractions. 6/11 of $380 and 15.0198% of $1,380 both round to $207.27. 9/13 of $30 and 9.0301% of $230 both round to $20.77. See `model.py`.
  - Return of capital is linked, not re-explained.

## t4e-slip-explained-canada

- Title: T4E Slip Explained: Taxes on EI Benefits and Repayments (55 characters)
- Family: core
- Subcategory: taxes/forms-slips (`/category/taxes/forms-slips/`)
- Words before Sources: 3,511
- Sources: CRA T4E page for individuals; T4E (25) fillable PDF including the repayment chart; line 11900; line 11905; line 23500; ESDC Employment Insurance tax information; My Service Canada Account EI page; CRA tax slips page. All reviewed December 15, 2026.
- Figures: 153 sourced, 9 derived, 13 example (175 rows)
- Hero: yes. A winter entryway with a wool coat, boots, and a folded blanket on a bench, snow visible through the sidelight. No people and no text. Raw: `qa/draft-2026-12-15/heroes/raw/t4e-slip-explained-canada.png`
- Unsure:
  - The 30% rate and the $82,125 threshold are printed for the 2025 T4E and for benefits received in 2025. A 2026 repayment threshold is not on the line 23500 page. The post does not guess one.
  - My Service Canada Account says paper slips are mailed by the end of February. The ESDC tax-information page says a mailed slip should arrive before mid-March. Both sentences are in the post.
  - The chart's Old Age Security instruction ($93,454 on line 23400) is quoted so the reader knows when to leave the T4E chart for the Federal Worksheet. There is no OAS worked example.
  - Who is outside the 30% charge (special benefits, the ten-year rule) is left to the live EI overpayment page. This page uses the gates printed on the slip: box 7 at 30%, an amount in box 15, and the income test.
  - Illustration result $2,362.50 is 30% of $7,875, and $7,875 is $90,000 minus $82,125. See `model.py`.

## Not dropped

Both topics stayed. They are slip-routing pages. The live return-of-capital, T5008, and dividend-tax-credit-by-province posts answer different questions. The live EI overpayment page answers debt versus the income test. Overlap on the checklist was 4.5% (T5 vs the T4 page) and 1.8% (T4E vs the T5 page).
