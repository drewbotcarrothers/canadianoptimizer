# Draft D notes, 2026-12-03

Drafter D. Branch `draft-2026-12-03-d`. Posts are registered only in `src/data/nov2026/batch-2026-12-03-d.ts`. `batch-2026-12-03.ts` was not edited. Page text is under `pages/*.txt` with `pages/*.url`. Canada.ca was read on December 3, 2026 with headless Chrome `--dump-dom` (curl was not used as the body source). HTTP status is not exposed by dump-dom; each `.url` file records document completeness and the page title. Arithmetic is in `model.py`. `verify.status` is left `unverified` for the fresh checker.

Checklist (`checklist-report.md`): item 3 FAIL because figures are not yet re-verified. Item 14 MANUAL. Items 6 and 20 N/A. Every other item PASS. `build-preview.log` and `build.log` both exit 0.

Both posts are longer than the 2,200–3,000 aim and above the 2,000 core minimum. The length is the residence table, the recovery-tax gaps, and the withholding rows, not a second topic. 5-gram overlap is 3.3% between the two new posts and 4.9% between the age-75 post and `oas-gis-clawback-canada`.

## oas-living-outside-canada

- Title: OAS and CPP if You Live Outside Canada: Residency Rules and Payments Abroad (75 characters)
- Family: core. Subcategory: `seniors-cpp-oas`. Ebook: government-benefits-guide.
- Words before Sources: 3,741. Direct answer: 65 words.
- Figures: sourced 158, derived 23, example 9.
- Hero: yes. A canvas suitcase and wool coat on the snowy porch of a Canadian brick house, maple tree, no people, no text.
- The brief's shorthand "10 years for a partial pension abroad, 20 years to keep a full pension" is not how Canada.ca states the tests. Living in Canada, the floor is 10 years after age 18. Living outside Canada, any OAS requires 20 years after age 18, or a social security agreement that fills that 20-year test. The amount is still years in Canada divided by 40. The when-to-start page's own example is 20 years = 50%, not a full pension. Forty years is the full pension. The post follows the pages.
- Sources, all reviewed December 3, 2026:
  - Service Canada, pensions outside Canada, do you qualify (`intl-qualify.txt`)
  - Service Canada, social security agreements (`intl-agreements.txt`), including the Thomas (16 years, Austria) and Liam examples
  - Service Canada, taxes on pensions outside Canada (`intl-taxes.txt`), including the country withholding table
  - Service Canada, managing pensions outside Canada (`intl-manage.txt`)
  - Service Canada, OAS do you qualify (`eligibility.txt`)
  - Service Canada, OAS how much you could receive (`benefit-amount.txt`)
  - Service Canada, when to start OAS (`when-start.txt`)
  - Service Canada, OAS payment amounts (`payments.txt`)
  - Service Canada, apply for OAS (`apply.txt`): an application from outside Canada is on paper
  - Service Canada, while receiving OAS (`while-receiving.txt`)
  - Service Canada, GIS while receiving (`gis-while.txt`): no GIS after more than 6 months outside Canada
  - Service Canada, OAS recovery tax (`recovery-tax.txt`)
  - CRA, non-residents of Canada (`nr-canada.txt`): usual Part XIII rate 25%
- Info gain: labelled residence histories at 10, 12, 16, 20, 28 and 40 years times the October to December 2026 full maximum of $762.50. Products that are not whole cents ($190.625) are left unrounded. 12, 22, 14 and 28 are illustration year-counts. 16 and the Liam figures are the agreements page's own examples.
- Withholding table in the post is a selection (United States, United Kingdom, Australia, Italy, and "All other countries"), not the full country list. Italy's OAS cell is 25% and Italy is also a treaty country. The recovery tax page uses a "lower than 25%" test for whether an Old Age Security Return of Income is required. The international taxes page says a person in a treaty country may not need that return. Those two sentences are both printed and not reconciled here.
- Unsure: the pages do not print a count of social security agreements, a direct-deposit country list in a form worth copying, or January to March 2027 OAS dollars. A combined deferred-and-age-75 dollar is not on these pages.

## oas-increase-age-75-canada

- Title: OAS Increase at 75: The 10% Boost and Current Pension Amounts (61 characters)
- Family: core. Subcategory: `seniors-cpp-oas`. Ebook: government-benefits-guide.
- Words before Sources: 3,474. Direct answer: 64 words.
- Figures: sourced 235, derived 48, example 0. The partial-pension products are derived, and the box is labelled as an illustration.
- Hero: yes. A plain cake with one unlit candle on a wooden table in a bright winter Canadian kitchen, snow outside, no people, no text, no writing on the cake.
- Sources, all reviewed December 3, 2026:
  - Service Canada, OAS payment amounts (`payments.txt`): October to December 2026 maximums $762.50 (65 to 74) and $838.75 (75 and over); 10% dated to July 2022; indexation 1.4% this quarter and 0.4% for January to March 2027, with no dollar amounts for that next quarter; CPI averages 169.5 and 167.1
  - Service Canada, how much you could receive (`benefit-amount.txt`): automatic 10% the month following the 75th birthday; the 10% does not affect the GIS payment amount
  - Service Canada, OAS recovery tax (`recovery-tax.txt`): 15%; 2025 minimum $93,454, full repayment $152,062 and $157,923; 2026 minimum $95,323, full repayment $155,320 and $161,320, final for October to December; reference example $981.90
  - Service Canada, when to start OAS (`when-start.txt`): 0.6% a month up to 36% and $1,037.00 at 70 for this quarter; 20/40 = 50%
- Info gain: twelve times the quarterly maximums is $9,150 and $10,065, a gap of $915. The 2025 full-repayment incomes differ by $5,861, and 15% of that gap is $879.15. The 2026 incomes differ by $6,000, and 15% of that gap is $900. $915 is not the pension the recovery tax is written against, because a recovery period is not twelve copies of this quarter.
- The 20-year illustration is left exact: half of $762.50 is $381.25; 10% of that is $38.125; the sum is $419.375, which is also half of $838.75. No rounding rule is printed, so nothing was rounded.
- Unsure: the pages do not print a dollar for a deferred pension after the 10% at 75. That product was not estimated. January to March 2027 dollar maximums are not published.
