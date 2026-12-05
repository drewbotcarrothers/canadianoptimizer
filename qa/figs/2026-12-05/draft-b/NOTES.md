# Draft B, 2026-12-05

Drafter notes for the source checker. Figure rows are classified. `verify.status` is left `unverified` on purpose so a fresh pass can stamp `match`. Checklist item 3 is the only FAIL, for that reason. Item 14 is MANUAL. Both posts are otherwise PASS (see `checklist-report.md`).

Word counts are about 3,560 before Sources, above the 2,200–3,000 aim. The extra length is the published tiers, the gift-versus-loan split, the Bank Act cap, and the labelled arithmetic. It is not filler.

## gifted-down-payment-canada

- Title: Gifted Down Payments in Canada: Gift Letters, Lender Rules and Tax
- Family: core
- Subcategory: first-time-buyers (`/category/real-estate/first-time-buyers/`)
- Words before Sources: 3,575
- Figures: 90 sourced, 12 derived, 7 example (109 rows)
- Hero: yes. Kitchen table, house keys, a loonie and a toonie, brick house through the window. Raw at `qa/draft-2026-12-05/heroes/raw/gifted-down-payment-canada.png`.

Sources, all read December 5, 2026:

- FCAC, How much you need for a down payment (page detail date on the page: 2025-10-15)
- Finance Canada backgrounder, September 24, 2024 (insured parameters from December 15, 2024)
- CMHC Purchase fact sheet PDF, ©2025, code 20250827-003A
- CMHC purchase page (premium schedule, including 4.00% and 4.50%)
- OSFI Guideline B-20 (page date October 31, 2017, modified March 30, 2023)
- CRA, Amounts that are not reported or taxed (page detail 2026-09-17)
- Income Tax Act sections 74.1 and 74.2 (Act current to 2026-11-12)
- CRA, Contributing to your FHSA
- CRA, The Home Buyers' Plan (page detail 2026-02-17)
- Sagen home page
- Canada Guaranty home page

Worked example (model.py): illustration price $850,000. 5% of $500,000 = $25,000. Remainder $350,000 × 10% = $35,000. Minimum $60,000. Loan before premium $790,000. Loan-to-value 92.94%. FCAC's own $400,000 and $600,000 examples are quoted as FCAC's, not recalculated as if they were new. $300,000 is 20% of $1.5 million, FCAC's top row.

Unsure / left as printed:

- The FCAC page's table uses the $1.5 million tiers, and a later sentence on the same page still says mortgage loan insurance is not available at $1 million or more. CMHC's 2025 fact sheet says the price must be under $1,500,000 when loan-to-value is above 80%, and under $1,000,000 when loan-to-value is 80% or below. The post reports all three and tells the reader the insurer's sheet is what an application is written against.
- No number of days the gift must sit in the account is printed on the OSFI, CMHC, or FCAC pages opened. The post says not published.
- Sagen's home page names Homebuyer 95 and a 5% down payment and points lenders at an underwriting manual. It does not print a gift-letter rule. Canada Guaranty's home page does not either. Neither insurer's gift rule is described.
- FINTRAC guidance URLs tried (`sof-eng`, a mortgage path, and the real-estate path) returned 403 or 404. The anti-money-laundering paragraph is OSFI B-20's instruction to apply the PCMLTFA and to consider a suspicious transaction report to FINTRAC. No FINTRAC field list was invented.
- OSFI's gift sentence requires a letter confirming no recourse. It does not, in that sentence, limit the giver to a relative. CMHC's fact sheet does, for the traditional row. The post keeps those as two different sentences.
- A gift to a spouse can attribute income (74.1) and capital gains (74.2). The post does not apply the principal residence exemption to that gain.

## refinance-mortgage-debt-consolidation-canada

- Title: Refinance a Mortgage to Consolidate Debt: The 80% Limit
- Family: core
- Subcategory: mortgages-renewal (`/category/real-estate/mortgages-renewal/`)
- Words before Sources: 3,561
- Figures: 76 sourced, 0 derived, 45 example (121 rows). The break-even results are classified as example because every input is a labelled illustration. The arithmetic is still in `model.py`.
- Hero: yes. Snowy brick house, green door, no text or house numbers. Raw at `qa/draft-2026-12-05/heroes/raw/refinance-mortgage-debt-consolidation-canada.png`.

Sources, all read December 5, 2026:

- Bank Act section 418 (Act current to 2026-11-12, page modified 2026-11-26)
- OSFI Guideline B-20
- OSFI advisory on combined loan plans (June 30, 2022)
- OSFI minimum qualifying rate (page modified 2026-01-29): greater of contract + 2% or 5.25%
- CMHC Refinance (secondary suite; equity take-out not permitted; premium schedule through 90% loan-to-value)
- FCAC prepayment penalties, including the $200,000 / 6% / 36-month example ($3,000 versus $12,000)
- FCAC preparing to get a mortgage (stress test on a refinance or a new HELOC)
- FCAC breaking your mortgage contract
- FCAC discharging a mortgage (unregulated discharge fee typically up to $400; professional fees typically $400 to $2,500)
- FCAC renewing your mortgage
- FCAC home equity line of credit (65% of value; equity minimums of more than 35% standalone and 20% combined)
- FCAC debt consolidation
- FCAC prepayment rights
- Interest Act section 10

Illustration break-even (model.py), not a quote: home $640,000, mortgage $400,000 at 5%, other debt $30,000 at 18%, three months' interest $5,000, other costs $2,000, cash cost $7,000, interest gap $3,900 a year ($325 a month). 21 months covers $6,825. New loan $430,000 is 67.1875% loan-to-value. 80% of $640,000 is $512,000. The $2,000 is a stand-in, not FCAC's fee. It sits inside FCAC's $400 to $2,500 professional-fee range. If the interest-rate differential is the larger charge, this break-even is too optimistic. The post says so.

Unsure / left as printed:

- CMHC's insured refinance is for a secondary suite and does not permit equity take-out. It is not a way to consolidate credit cards above 80%. Sagen and Canada Guaranty home pages did not print a refinance loan-to-value rule, so none is stated.
- The straight-switch exemption (no increase in loan or amortization) does not cover a refinance that adds other debt. That is OSFI's page, not an inference about a specific lender.
- Blend-and-extend is described only as FCAC describes it (no penalty, possible administrative fees). FCAC's own blend arithmetic ($200,000, 5.5%, 4.6%) is not reprinted, so this post does not re-teach the renewal-rate formula.
