# Draft C notes, 2026-12-05

Drafter C. Checker has not stamped `verify.status = match`. Item 3 of the checklist is the expected FAIL. Item 14 is MANUAL. Item 6 and item 20 are N/A.

`www.canada.ca` GET from this environment timed out with 0 bytes. Justice Laws, Ontario.ca, and the National Student Loans Service Centre returned HTTP 200 to curl. Canada.ca pages used below were read through the WebFetch reader on December 5, 2026. Saved text is under `qa/figs/2026-12-05/draft-c/pages/`.

## canada-student-loan-repayment

- Title: Canada Student Loan Repayment: Interest, RAP and Payoff
- Family: core
- Category: Budgeting & Saving
- Subcategory: debt-payoff (payoff versus investing is this hub's question; saving-goals and budgeting-systems are a worse fit)
- Words before Sources: 4,030 (over the 3,000-word aim; the extra length is the two threshold tables and the section 28 forgiveness schedule)
- Figures: sourced 89, derived 6, example 29
- Hero: yes. A navy backpack on a wooden chair beside a speckled mug in a bright apartment kitchen. No coins, no text, no people.
- Inbound links added on: debt-payoff-vs-investing-canada, tuition-tax-credit-canada, lifelong-learning-plan-llp-canada, saving-rate-targets-canada
- Ebook: in-post CTA to `/ebooks/tax-guide/` at $49 CAD, matching other budgeting posts. The category mapping has no automatic book, so checklist item 19 reports "end CTA: none".

Sources, all reviewed December 5, 2026:

- Justice Laws, Canada Student Financial Assistance Act, sections 7 and 9.2 (current to November 12, 2026)
- Justice Laws, Canada Student Financial Assistance Regulations, sections 19, 20, 20.11, and 28 (current to November 12, 2026, last amended August 1, 2026)
- Justice Laws consolidated XML of SOR/95-329, Schedule 1
- Canada.ca Repayment Assistance Plan page
- Ontario, Pay back OSAP
- CRA line 31900 (2025 tax year) and Income Tax Act section 118.62
- National Student Loans Service Centre, loan repayment options

Unsure / left for the checker:

- The Canada.ca RAP table prints monthly gross family income thresholds and does not print a year. Schedule 1 of the consolidated regulations prints a lower table. Section 20.11 says column 2 is adjusted each August 1 beginning in 2023. This page shows both and does not compute an indexed Schedule 1.
- Ontario's zero-payment table also has no year printed on the page. Today's prime is not printed, so no Ontario interest cost is calculated. The Ontario rate is stated only as prime plus 1%.
- Section 29 (forgiveness conditions) was not quoted. The yearly ceilings are section 28 only.
- No other province's rate page was read. The Saskatchewan $20,000 / $4,000 figure is what the NSLSC page prints, not a Saskatchewan government page.
- The payoff example uses a labelled 4% return. Future value $13,259.80 is in `model.py`.

## resp-vs-tfsa-vs-in-trust-account

- Title: Saving for Kids in Canada: RESP vs TFSA vs In-Trust Account
- Family: core
- Category: Budgeting & Saving
- Subcategory: saving-goals
- Words before Sources: 3,449 (a bit over the 3,000-word aim)
- Figures: sourced 111, derived 6, example 53
- Closest 5-gram overlap: resp-grants-cesg-clb-canada at 5.0% (under the 30% fail line, at the edge of the under-5% aim)
- Hero: yes. Children's rubber boots and a wooden toy train on a rug in a sunlit Canadian room, snow outside. No text, no people, no coins.
- Inbound links added on: resp-grants-cesg-clb-canada, gifting-money-to-children-canada, resp-investing-age-glide-path-canada, tfsa-strategies, saving-rate-targets-canada
- Ebook: same tax-guide CTA, $49 CAD.

Sources, all reviewed December 5, 2026:

- Government of Canada, estimating RESP amounts (2026 CESG chart, Canada Learning Bond, July 1, 2026 to June 30, 2027 income line for 1 to 3 children)
- CRA, RESP payments
- CRA, RESP contributions ($50,000 lifetime limit)
- CRA, Opening a TFSA (age 18, and 19 where a contract requires it)
- CRA, TFSA contribution room (2026 dollar limit $7,000)
- Income Tax Act section 74.1(2)
- Archived Interpretation Bulletin IT-510 (December 30, 1987). The CRA page says it will not be updated and that bulletins do not have the force of law. Paragraph 19 is the wording that a taxable capital gain is not attributed. Paragraph 4 is the wording that income on the income is not attributed.

Unsure / left for the checker:

- No investment return is estimated. The ten-year totals are grant arithmetic only (`model.py`).
- "In-trust account" is used for a transfer by means of a trust under section 74.1. This page does not say every bank "in trust for" label is a valid trust.
- The 2027 TFSA dollar limit was not used. Only the 2026 limit of $7,000 was read on the contribution-room page.
- British Columbia and Quebec grant dollars are left to the grants article. This page does not restate them.
