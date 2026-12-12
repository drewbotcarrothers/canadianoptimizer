# Draft A notes — 2026-12-12

Drafter A. Branch `draft-2026-12-12-a`. Both posts use subcategory `credits-deductions` (Taxes › Credits & Deductions), hub `/category/taxes/credits-deductions/`. That slug exists in `src/data/taxonomy.ts`. Both slugs were added to that hub's `startHere`, with one decision question each.

Checklist (`qa/figs/2026-12-12/draft-a/checklist-report.md`): every item PASS except item 3 (figures left `unverified` for the fresh checker) and item 14 (Lighthouse, MANUAL). Item 15 PASS against `content/sisters.json` (1,604 URLs). `npm run build:preview` and `npm run build` both exited 0. Logs are beside this file.

canada.ca timed out from this VM (curl). Bright Data rejected the API token. Pages were read on December 12, 2026 with WebFetch. Saved text is under `pages/`. The line 25500 file is the WebFetch markdown. The line 31285 file is the WebFetch body rearranged into the sections the post uses, not a raw HTML dump. Justice Laws returned 403 for section 118.041, so the Act is not cited except where Folio S1-F1-C1 names subsection 118.041(4).

## home-accessibility-tax-credit-canada

- Title: Home Accessibility Tax Credit (HATC): What Qualifies in Canada
- Family: core
- Subcategory: credits-deductions
- Words before Sources: 3,912 (above the 2,200–3,000 aim; the qualifies table and the eligible-individual paths are the length)
- Figures: sourced 62, derived 10, example 8
- Hero: yes. A wooden accessibility ramp to the front door of a bungalow in snow. No people, no text. Raw at `qa/draft-2026-12-12/heroes/raw/home-accessibility-tax-credit-canada.png`.
- Sources (reviewed December 12, 2026):
  - CRA line 31285, home accessibility expenses (tax year 2025 on the page)
  - CRA 2025 Federal Worksheet 5000-D1, line 31285 chart
  - CRA Guide RC4064 (2025)
  - CRA Guide RC4065, Medical Expenses
  - CRA Income Tax Folio S1-F1-C1 (effective August 15, 2025)
  - CRA 2025 federal rates (14.5 percent; footnote: 15 percent to 14 percent on July 1, 2025)
  - CRA 2026 federal rates (14 percent on the first $58,523)
  - Department of Finance, June 2026 report on the lowest-rate cut and non-refundable credits (home accessibility maximum amount $20,000 for 2026; credit rate is the lowest rate; top-up keeps 15 percent above the first-bracket threshold for 2025–2030)

Unsure / for the checker:

- The line 31285 page does not print a percentage. $2,900 is $20,000 × 14.5 percent. $2,800 is $20,000 × 14 percent. $1,247 and $1,204 apply those rates to a labelled $8,600 invoice. The illustration does not compute the top-up.
- The 2026 expense cap is the $20,000 in the Finance report's 2026 table. The CRA line page is still labelled tax year 2025 and its prior-year table stops at 2024.
- Live posts that mention this credit in a sentence (`seniors-tax-credits-canada`, `downsizing-home-retirement-canada`, `medical-expense-tax-credit-canada`, `disability-tax-credit-canada-guide`, `missed-tax-credits`, `tax-deduction-checklist`) now link here. Their bodies were not rewritten.

## northern-residents-deductions-canada

- Title: Northern Residents Deductions: Residency and Travel Amounts Explained
- Family: core
- Subcategory: credits-deductions
- Words before Sources: 3,312
- Figures: sourced 42, derived 13, example 0
- The full-year Yellowknife and Vanrena results are labelled illustrations. They are classified derived, not example, because each dollar is 365 × the printed daily rate. 365 is the 2025 calendar (not a leap year), not a CRA-printed day count. The CRA's own example is a March 15, 2025 move counted on that page as 292 days. This page does not use that file as the worked example.
- Hero: yes. A plowed residential street in a snowy northern town, spruce trees, low houses, no people, no signs. Raw at `qa/draft-2026-12-12/heroes/raw/northern-residents-deductions-canada.png`.
- Sources (reviewed December 12, 2026):
  - CRA line 25500, northern residents deductions (tax year 2025): zone A $11.00 basic and $11.00 additional; zone B $5.50 and $5.50; six consecutive months; $1,200 standard amount; lowest of three travel amounts; up to two non-medical trips; special work site rule (box 31 / box 124, 30 kilometres, population 40,000)
  - CRA Form T2222 (2025 PDF) and the T2222 form index (2025 PDF listed; no 2026 form on that index)
  - CRA meal and vehicle rates page: 2025 simplified meals $23, maximum $69 a day. No 2026 row. The cents-per-kilometre table was read and is not restated.

Unsure / for the checker:

- 2026 daily residency amounts and the 2026 standard amount are not published on the tax-year-2025 line 25500 page. The post says not published. Do not index $11.00.
- Zone B places used in the illustration are ones the CRA page itself names: Yellowknife as a prescribed northern zone, Vanrena, Alberta as a prescribed intermediate zone. All of Yukon, Nunavut, and the Northwest Territories are zone A on that page. The full place list is not copied into the post.
- Older live copy still prints other northern figures (`missed-tax-credits` says $2,187 a year; `tax-deductions-employees` says $11 or $16.50 and two consecutive months). Those bodies were not rewritten. Related lines were added so they point here. A later refresh of those paragraphs is outside this draft.
- A deduction is not multiplied by a marginal rate on this page. No province's northern credit is stated.
