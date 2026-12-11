# Draft C notes, 2026-12-11

Drafter: part c only. Branch `draft-2026-12-11-c`. No pull request.

Family in the brief is `core`, not `province`. The province family is programmatic and has not passed review (`content/pilots.json`), so item 20 would fail. These are single-topic guides in the same shape as the Ontario Trillium Benefit post. Subcategory is `provincial-programs` (`/category/government-benefits/provincial-programs/`). Family & Child is the federal Canada child benefit cluster; these two payments are provincial.

## bc-family-benefit-guide

- Title: BC Family Benefit: 2026–27 Amounts, Income Thresholds and Payments
- Family: core. Subcategory: provincial-programs
- Words before Sources: 3,168 (checklist). Slightly above the 3,000 aim. The extra length is the floor arithmetic and the cent reconciliation between the annual and monthly schedules.
- Sources (reviewed December 11, 2026):
  - https://www2.gov.bc.ca/gov/content/family-social-supports/affordability/family-benefit (curl HTTP 200)
  - https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-british-columbia.html
  - https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4114/canada-child-benefit.html (July 2026 to June 2027, T4114(E) Rev. 26)
  - https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html
  - https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/british-columbia/5010-pc.html
- Figures: 154 sourced, 41 derived, 6 example (`content/figures/bc-family-benefit-guide.json`). `verify.status` left `unverified` for the fresh checker. Arithmetic is in `model.py`.
- Hero: yes. Rainy British Columbia kitchen, two wooden chairs, apples, cedars and mountains. No people, no text.
- Unsure / not published:
  - The children and youth disability supplement announced for July 2027 has no dollar amount on the provincial page.
  - The exact month a payment stops when a child turns 18 is not printed on the pages read.
  - `$63,301` (where the two-child floor starts to bind) and `$134,687` (where that benefit reaches zero) are this page's arithmetic from the printed maximums, floors and 4 percent rate. The province did not print them.
  - Twelve times the CRA monthly lines sits a few cents under the annual figures on gov.bc.ca (`$145.83` × 12 = `$1,749.96`, `$0.04` under `$1,750`; `$41.66` × 12 = `$499.92`). The worked example uses the annual dollars.
  - January to June 2027 Canada child benefit dates are not on the payment-dates page read today. The page lists through December 11, 2026.
  - gov.bc.ca and the CRA page describe the exact threshold dollars (`$30,176` and `$96,562`) with a one-dollar difference in wording. At those exact points, 4 percent of zero is zero.

## alberta-child-and-family-benefit-guide

- Title: Alberta Child and Family Benefit: 2026–27 Amounts and How It's Paid
- Family: core. Subcategory: provincial-programs
- Words before Sources: 2,703 (checklist).
- Sources (reviewed December 11, 2026):
  - https://www.alberta.ca/alberta-child-and-family-benefit (curl HTTP 200)
  - https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-alberta.html
  - Guide T4114, same URL as above
  - Payment-dates page, same URL as above
  - https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/alberta/5009-pc.html
- Figures: 103 sourced, 26 derived, 13 example (`content/figures/alberta-child-and-family-benefit-guide.json`). `verify.status` left `unverified`. Arithmetic is in `model.py`.
- Hero: yes. Alberta prairie mudroom, children's boots and adult boots, snow and a fence. No people, no text.
- Unsure / not published:
  - The phase-out percentage above `$28,116` (base) and `$47,115` (working component) is not printed on alberta.ca, the CRA Alberta page, or guide T4114. It is written as not published. The worked example stays under both points and uses only the printed 15 percent phase-in.
  - Alberta's page says "family net income" in the reduction sentence. The CRA page and T4114 say "adjusted family net income." The example uses the guide's adjusted-family-net-income definition and says so.
  - "Family employment income" is not tied to a tax line on alberta.ca. T4114's related-programs section lists what working income includes for certain provincial benefits.
  - February 2027 and May 2027 are named in guide T4114. The day is not on the payment-dates page, which lists 2026 dates only. February 27, 2026 and May 27, 2026 are on that page but fall before this benefit year.
  - Twelve times `$127.41` is `$1,528.92`, `$0.08` under the `$1,529` printed beside it.
  - `$12,720` is this page's arithmetic for the employment income at which the two-child working maximum is reached if the phase-out has not started. Alberta did not print it.
  - `$5,882` is the combined ceiling in guide T4114. It matches four-or-more children at both maximums (`$3,821` + `$2,061`). It is not a one-child payment.

## Fetch note

curl from this VM to canada.ca returned no HTTP status. Those pages were read through a normal page fetch on December 11, 2026, and the text used is saved under `qa/figs/2026-12-11/draft-c/pages/`. gov.bc.ca and alberta.ca returned HTTP 200 to curl.

## Checklist

Item 3 fails until a fresh checker sets `verify.status` to `match`. Item 14 is manual (Lighthouse). Overlap between the two posts was brought under 5 percent by rewriting the Alberta definitions. No other fails on the preview checklist.
