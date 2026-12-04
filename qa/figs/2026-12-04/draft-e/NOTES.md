# Draft E, 2026-12-04

Drafter notes for the fresh source check. Figures are classified and not stamped `verify.status = match`. Checklist item 3 fails only because that verification is still open. Item 14 is manual. Item 4 warns on reader-voice "I" in a quoted test and in FAQ headings, not on a first-person experience claim.

`npm run build:preview` and `npm run build` both exited 0. Sister list refreshed (1,969 URLs). Checklist report: `checklist-report.md`. Arithmetic: `model.py` (asserts passed).

## first-time-home-buyers-tax-credit-canada

- Title: First-Time Home Buyers' Tax Credit: Who Qualifies and How to Claim (66 characters)
- Family: core. Subcategory: `credits-deductions`. Words before Sources: 3,880.
- Target query: first time home buyers tax credit.
- Figures: 44 sourced, 8 derived, 21 example (73 rows).
- Derived: $10,000 × 14.5% = $1,450 (2025); $10,000 × 14% = $1,400 (2026). The line 31270 page does not print those credit dollars.
- Sources (reviewed December 4, 2026):
  - CRA line 31270, 2025 tax year. Claim up to $10,000 for a 2025 acquisition. Four-year test. Disability rule. Split only if each claimant is eligible. Total cannot exceed the year's maximum. Do not send receipts. Provincial column: not applicable. History: $10,000 for 2022–2025, $5,000 for 2015–2021.
  - Income Tax Act s. 118.05, consolidation current to 2026-11-12. Credit is $10,000 × the appropriate percentage. s. 248 defines that percentage as the lowest rate in s. 117(2).
  - CRA federal rates: 14.5% for 2025 (15% to 14% on July 1, 2025); 14% for 2026.
  - Guide RC4028: first-time GST/HST rebate, with the new-housing rebate, may reach 100% of the GST or federal HST on homes valued at or under $1 million, phases down to $1.5 million, and is zero at $1.5 million or more. New or substantially renovated housing, not the line 31270 credit.
  - Revenu Québec source-deduction page: no Quebec withholding on a Home Buyers' Plan withdrawal up to $60,000. That sentence is used only as a withholding exclusion, not as the federal HBP rule.
- Unsure:
  - The line 31270 URL still served the 2025 page. A 2026 instruction page was not there. The 2026 credit in the post is the Act's $10,000 times the published 2026 lowest rate, labelled as that arithmetic.
  - RC4028's "what's new" section was used for the $1 million / $1.5 million thresholds. The sibling GST-rebate post's $50,000 maximum was not copied, because that dollar was not in the RC4028 passage used here.
  - FHSA dollar limits were not restated. They are not on the line 31270 page.
- Hero: yes. Brass key on the worn wooden step of a red-brick house with a red door. No text, no people.
- Inbound Related lines: first-time home buyer guide, Home Buyers' Plan guide, first-time GST/HST rebate post.

## rrif-withdrawal-withholding-tax-canada

- Title: RRIF Withdrawals and Withholding Tax: What Gets Held Back and Why (65 characters)
- Family: core. Subcategory: `decumulation-rrif`. Words before Sources: 3,788.
- Target query: rrif withdrawal withholding tax.
- Figures: 108 sourced, 5 derived, 73 example (186 rows).
- Derived: Quebec single-payment stacks 5+14=19, 10+14=24, 15+14=29 (not printed as one combined rate). 2025 pension credit $2,000 × 14.5% = $290. The worked dollars ($10,560, $1,600, $1,040, $1,920, $5,568, $3,968) are labelled example; the same arithmetic is in `model.py`.
- Sources (reviewed December 4, 2026):
  - CRA registered-plans FAQ, item 7. No withholding on the RRIF minimum. Lump-sum rates on the excess: 10% (5% Quebec) up to $5,000; 20% (10% Quebec) over $5,000; 30% (15% Quebec) over $15,000. Rates called estimates. Tax on the minimum due April 30 unless instalments are required. One request paid in instalments uses the rate for the whole excess (their example: $1,500 a month, $18,000, 30% not 10%). A separate later request is its own rate (their $4,000 example at 10%). TD1 to increase withholding, or to certify that credits will wipe out the tax.
  - Guide T4079. Withhold on the excess paid in the annuitant's lifetime. Do not withhold on the minimum. Minimum = FMV at January 1 × prescribed factor. Under the chart's rule the factor is 1/(90 − age) at 70 or younger.
  - Guide RC4157(E) Rev. 26. Same 10/20/30 composite bands, with the $15,000 ceiling written out, on the amount above the RRIF minimum. Extra withholding if the recipient asks. No withholding when earnings are below the TD1 claim. That waiver does not apply to non-residents.
  - Income Tax Regulations s. 103, current to 2026-11-12. A RRIF payment is a lump sum except to the extent it is the minimum. For a resident reporting in a province other than Quebec the printed rates are 7%, 13%, and 20%, not 10%, 20%, and 30%. Quebec's federal column is 5%, 10%, and 15%. Subsection (5) prints a pension-income reduction of $1,000, then $727, $615, and $552 at the thresholds in the text. The FAQ does not mention that reduction. The worked example does not apply it.
  - Prescribed-factor chart. Age 71, all other RRIFs, 0.0528.
  - Revenu Québec. No source deduction on the minimum. Single payment: 14% of the excess. Periodic payment: "the usual method" on the excess, with no flat percent printed on that page.
  - Guide T4061. Part XIII tax is 25% unless the Act or a treaty reduces it. NR4 codes 26 and 27 are RRIF periodic and lump-sum payments. No treaty rate is quoted.
  - Guide T4058. RRIF payments are in the list of amounts subject to 25% non-resident withholding, subject to a treaty. The resident "no withholding on the minimum" rule is not stated there as a Part XIII exemption.
  - Line 31400, 2025. Federal pension income amount is the lesser of $2,000 and the worksheet. RRIF income qualifies at 65, or under 65 if received because a spouse died. A 2026 amount is not on that page.
  - Pension income splitting page. Up to 50%. Withholding moves in the same proportion. CRA will not lower withholding because of the election. 90-day separation test includes December 31.
- Unsure:
  - The regulation and the CRA payer guides disagree for provinces other than Quebec (7/13/20 versus 10/20/30). Both are quoted. The post does not say which rate a carrier's system uses.
  - "Reports for work at an establishment of the employer" is the regulation's own wording. It is an awkward fit for a retiree. The post says so and does not invent an establishment.
  - Quebec periodic excess uses "the usual method." No percentage was invented for it.
- Hero: yes. Two mugs on a wooden table by a snowy window, one full and one empty, for the amount paid and the amount held back. The calculator version was rejected because the keys carried lettering. No people, no text.
- Inbound Related lines: RRIF minimum guide, RRSP-to-RRIF conversion, pension income splitting, the minimum-only post, and the RRSP withdrawal-tax post.

## Checklist

Both posts HOLD only on item 3 (verification still `unverified`, as instructed). Item 14 is MANUAL. Item 4 is WARN (reader-voice "I"). Overlap: home buyers' post closest to the tuition credit post at 1.4%; RRIF post closest to the RRIF minimum post at 1.4%.
