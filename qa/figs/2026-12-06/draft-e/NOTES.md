# Draft E notes, 2026-12-06

Drafter e. Figures are classified and left `verify.status: unverified` for the fresh checker. Item 3 of the checklist fails only because of that. Item 14 (Lighthouse) is MANUAL. Every other checklist item passed.

## lif-withdrawal-limits-canada

- Title: LIF Withdrawal Limits in Canada: Minimums, Maximums and Unlocking
- Family: core
- Subcategory: retirement / pensions-lira
- Words before Sources: 3,804 (above the 2,200–3,000 aim; the federal ceiling-versus-table distinction and the Ontario age test needed the length)
- Figures: 179 rows. Sourced 131, derived 39, example 9
- Hero: yes. Open empty steel lockbox and a brass key on a maple kitchen table, snow outside a Canadian window. No text, no people, no coins.

Sources, all read December 6, 2026:

- OSFI, life income funds, restricted life income funds and variable benefit accounts (2026 table, November 2025 V122487 rate 3.49%, 6.00% after the first 15 years, first-year month fraction, minimum-overrides-maximum note)
- Justice Laws, Pension Benefits Standards Regulations, 1985, section 20.1 (current to November 12, 2026). The interest rate is a ceiling: less than or equal to the November yield for the first 15 years, and not more than 6% after that. OSFI's FAQ says the sections require the yield and 6.00%, and says the statute governs if they conflict. The post states both and uses OSFI's published percentages. It does not recompute F.
- Justice Laws, Income Tax Regulations, section 7308 (current to November 12, 2026). Under 71, factor 1/(90 minus age). Age 71 factor 0.0528.
- CRA IC78-18R7, paragraphs 10 to 12 (minimum is zero in the year the fund is entered)
- CRA, minimum amount from a RRIF (spouse-age election)
- Bank of Canada Valet, series V122487, November 2025 observation 3.49
- FSRA guidance PE0196INF, Active, effective January 1, 2021 (greater of the November yield and 6.00% for the first 15 years; age attained during the year)

Illustration (labelled): Riley, age 65 on December 31, 2025, attains 66 in 2026, balance $200,000. Minimum $8,000. Federal maximum $12,054.40 (6.0272%). Ontario maximum at age 66 $14,759.76 (7.37988%). March opening: $12,054.40 × 10 / 12 = $10,045.33, rounded to the cent in the illustration. Arithmetic is in `model.py`.

Unsure:

- Other provinces were not read today and are not stated.
- A LIF is treated as using the RRIF minimum because OSFI points at the Income Tax Regulations and section 20.1 points at the Income Tax Act minimum. IC78-18R7 is the RRIF circular.
- The Ontario and federal age tests are not the same birthday. The comparison table uses the same printed age. The worked example applies each test to Riley.

## pension-adjustment-canada

- Title: Pension Adjustment in Canada: How Your Pension Cuts RRSP Room
- Family: core
- Subcategory: taxes / registered-accounts-tax
- Words before Sources: 3,242
- Figures: 126 rows. Sourced 55, derived 46, example 25
- Hero: yes. Two plain stainless bottles of different heights on a table in a bright workplace lunchroom. No labels, no text, no people.

Sources, all read December 6, 2026:

- CRA Guide T4084 (defined-benefit credit (9 × benefit earned) − $600; money-purchase credit; box 52; February 28; rounding)
- CRA pension-adjustment calculation sheets (money-purchase lines; defined-benefit 9 / benefit / $600; CRA's own examples of $45,000 and $45 a month)
- CRA limits table: 2026 RRSP dollar limit $33,810; 2027 RRSP dollar limit $35,390; 2026 money-purchase limit $35,390; 2027 money-purchase limit $36,390; 2026 DB limit $3,932.22; 2027 DB limit $4,043.33; 2026 YMPE $74,600
- CRA deduction-limit page (18% of previous year's earned income, minus the pension adjustment, plus a reversal, minus a net past service pension adjustment; 2026 annual limit $33,810)
- CRA where-to-find page (notice of assessment, CRA account, Form T1028 titled for 2026)
- CRA line 20600, headed as the 2026 tax year (box 52 and box 034; not income and not a deduction; reduces the following year's limit)
- CRA T4 slip page, box 52 (calculates next year's limit). That page names Form T1028 for 2025. The where-to-find page names Form T1028 for 2026. The post quotes both and does not collapse them.
- CRA line 20600 questions page (a missing pension adjustment overstates the following year's limit)

Illustration (labelled): Morgan and Quinn, earned income $72,000, no unused room, no reversal, no past service adjustment. Morgan's plan credits 2%. Benefit $1,440. Pension credit $12,360. New 2027 room $600. Quinn's plan is 4% plus 4%. Pension credit $5,760. New 2027 room $7,200. The $1,440 benefit is under the 2026 defined-benefit limit of $3,932.22, so the illustration does not test that ceiling. Arithmetic is in `model.py`.

Unsure:

- canada.ca timed out on direct curl from this host. Those pages were read through the reader fetch. Excerpts are in `qa/figs/2026-12-06/draft-e/pages/`. OSFI, Justice Laws, the Bank of Canada and FSRA were fetched directly (HTTP 200).
- The calculation sheet's sample earnings ($45,000, a $45 monthly flat benefit) are the sheet's examples, not this article's illustration.
- Guide T4084's HTML says it was last updated in 2023. The $600 formula and the credit definitions on that page were what it printed today. Dollar limits were taken from the limits table, not from the older examples inside T4084.

## Checklist

`qa/figs/2026-12-06/draft-e/checklist-report.md`

Both posts: PASS except item 3 (figures not yet re-verified; left unverified on purpose) and item 14 (Lighthouse, MANUAL). Overlap: LIF closest to `rrif-withdrawal-withholding-tax-canada` at 0.7%. Pension adjustment closest to `rrsp-deduction-limit-explained` at 0.8%.

`npm run build:preview` and `npm run build` both exited 0. Logs: `build-preview.log`, `build.log`.
