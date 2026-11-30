# Draft B notes, 2026-11-30

Drafter B. Branch `draft-2026-11-30-b`. No PR. Figures are classified and **not** stamped `verify.status = match`. Item 3 of the checklist fails only because sourced and derived rows are still `unverified`. Item 14 is MANUAL (no Lighthouse). Every other applicable item passed on `npm run content:check -- --date 2026-11-30`. `npm run build:preview` and `npm run build` both exited 0. Logs: `build-preview.log`, `build.log`, `checklist-report.md`.

Page text saved under `pages/` with a `.url` sidecar (requested URL, final URL, HTTP status, fetch time America/Toronto). A few candidate URLs returned 404; those files are kept so the miss is visible. They are not cited.

## rdsp-grants-bonds-canada

- Title: RDSP Grants and Bonds: How to Get the Most Government Money (59 characters)
- Family: core. Subcategory: government-benefits / disability
- Words before Sources: 4,125 (family floor 2,000; above the 2,200–3,000 aim because the repayment and DTC-loss rules are long and I did not cut them down to a summary)
- Figures: 249 rows. Sourced 194, derived 29, example 26. Arithmetic in `model.py`.
- Hero: yes. `public/images/blog/rdsp-grants-bonds-canada.png`. A man in a wheelchair and a child in a bright Canadian living room, Canadian loonies and one toonie on a side table, no readable text. OCR on the compressed file returned noise, not words.

Sources, all reviewed November 30, 2026:

- ESDC, how much you could get in grants and bonds (2026 thresholds): https://www.canada.ca/en/employment-social-development/programs/disability/savings/how-much.html
- CRA, grant and bond page (2025 thresholds, which the page still labels 2025, plus repayment): https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/canada-disability-savings-grant-canada-disability-savings-bond.html
- CRA, RDSP rules: https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html
- CRA, eligibility and contributions: https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/eligibility-contributions.html
- CRA, limits, transfers and rollovers: https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/rdsp-limits-transfers-rollovers.html
- CRA, cessation or death: https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/cessation-disability-death-a-beneficiary.html
- ESDC, withdrawals: https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html
- ESDC, loss of DTC approval: https://www.canada.ca/en/employment-social-development/programs/disability/savings/dtc-approval.html
- ESDC, who can open a plan: https://www.canada.ca/en/employment-social-development/programs/disability/savings/apply.html
- Justice Laws, Canada Disability Savings Act (bond formula): https://laws-lois.justice.gc.ca/eng/acts/C-3.5/FullText.html

Unsure:

- The Act formula uses "phase-out income" and "first threshold" and does not print $38,237 or $58,523. ESDC prints those dollars for 2026 in the same three-band shape (full bond, declining portion, no bond). The $500 midpoint row treats ESDC's two cutoffs as the formula's B and C. A checker should confirm those dollars are the Act's phase-out income and first threshold for 2026, not only that the bands line up.
- CRA and ESDC do not use the same sentence for the shortened-life-expectancy $10,000 withdrawal. Both wordings are in the post.
- CRA says a rollover after DTC loss must be done before the end of the fifth taxation year throughout which the beneficiary is no longer approved. ESDC says within 4 years after the year approval is lost. Both phrases are quoted. I did not collapse them into one deadline.
- The CRA grant page, read the same day, still labels its income lines as 2025 ($114,750, $37,487, $57,375). The 2026 lines in the post are the ESDC ones.

## maternity-parental-benefits-standard-vs-extended

- Title: EI Maternity and Parental Benefits: Standard vs Extended (56 characters)
- Family: vs. Subcategory: government-benefits / employment-insurance
- Words before Sources: 3,327 (family floor 1,800; a bit over the 3,000 aim)
- Figures: 278 rows. Sourced 161, derived 97, example 20. Arithmetic in `model.py`.
- Hero: yes. `public/images/blog/maternity-parental-benefits-standard-vs-extended.png`. Two parents in a bright apartment kitchen, one holding a newborn, the other rinsing an unlabelled bottle. No readable text. OCR returned noise.

Sources, all reviewed November 30, 2026:

- Service Canada, what these benefits offer: https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html
- Service Canada, how much you could receive: https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/benefit-amount.html
- Service Canada, eligibility: https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/eligibility.html
- Service Canada, apply: https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/apply.html
- Service Canada, after you apply (waiting period): https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/after-applying.html
- Service Canada, special circumstances: https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/special-circumstances.html
- CRA, EI premium rates and maximums (2026 maximum insurable earnings $68,900): https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html
- Gouvernement du Québec, QPIP overview (no rates on the page): https://www.quebec.ca/en/family-and-support-for-individuals/pregnancy-parenthood/financial-support-pregnant-women-families/quebec-parental-insurance-plan

Unsure / deliberate departures:

- $68,900 / 52 = $1,325 exactly. 55% of that is $728.75 and 33% is $437.25. Service Canada prints the 2026 weekly maximums as $729 and $437. The post shows both and uses $729 and $437 in the ceiling totals. I did not find a published rounding rule, so I did not claim one.
- Extended does **not** pay less in total at every salary if all 61 weeks are taken. It pays less each week at every earnings level, and less in total than a full 35-week standard claim until 58.33 weeks below the ceiling (35 × 55% / 33%) and 58.39 weeks at the published maximums (35 × $729 / $437, rounded to two decimals). Taking all 61 weeks pays more in total than taking all 35, at the two example earnings and at the ceiling. That is the break-even in the post. I did not write the shorter claim that extended pays less in total at every salary, because the arithmetic does not support it.
- The tables assume flat average insurable weekly earnings. Service Canada uses 14 to 22 best weeks. The post says so.
- QPIP dollar amounts are not in the post. The Quebec overview read today does not print them.
- The after-you-apply page mentions temporary EI measures and links elsewhere. Those measures are not restated here.

## Checklist

| Post | Words | Verdict | Fail |
|---|---|---|---|
| rdsp-grants-bonds-canada | 4125 | HOLD | 3 only (unverified figures) |
| maternity-parental-benefits-standard-vs-extended | 3327 | HOLD | 3 only (unverified figures) |

Overlap: 0.6% against `disability-tax-credit-canada-guide`, 0.7% against `emergency-fund-calculator-canada`.
