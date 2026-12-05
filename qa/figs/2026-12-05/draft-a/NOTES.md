# Draft A notes — 2026-12-05

Drafter A. Branch `draft-2026-12-05-a`. Canada.ca HTML was fetched with headless Chrome (`--dump-dom`, fresh user-data-dir) on December 5, 2026, because `curl` to www.canada.ca timed out or reset. Justice Laws and CMHC responded to `curl`. `verify.status` is left `unverified` for the fresh checker. Checklist item 3 fails only on that. Item 14 is MANUAL (Lighthouse not run).

Suggested titles were 83 and 78 characters. Published titles are shortened so checklist item 9 passes (67 and 57 characters). Slugs are unchanged.

## selling-rental-property-tax-canada

- Title: Selling a Rental Property in Canada: Gain, Recapture, Terminal Loss
- Family: core
- Subcategory: `landlords-rental`
- Words before Sources: 5,529 (above the 2,200–3,000 aim; the reserve, the below-cost building worksheets, and change-in-use are the length). Overlap with the closest live post, `principal-residence-exemption-canada`, was 4.4%.
- Figures: sourced 19, derived 0, example 45
- Hero: yes. Front porch of a beige Canadian house, keys on the railing, bright daylight. No people, no text, no signs, no banknotes.
- Sources (reviewed December 5, 2026):
  - CRA Guide T4036, Rental Income (HTML guide; page modified 2026-03-27). Class 1 at 4 percent, the $50,000 separate class, recapture on line 9947, terminal loss on line 9948, land not depreciable, 100 percent of a terminal loss versus 50 percent of a capital loss, Calculation A and B named but not run, change-in-use elections, 40 kilometres, 90 days, March 19, 2019, and fewer than 365 consecutive days.
  - Income Tax Act section 38 (current to 2026-11-12, last amended 2026-06-18): taxable capital gain is one half. The line 12700 definitions page says the inclusion rate for 2025 is generally one half and does not print a different 2026 fraction.
  - Income Tax Act section 40: gain formula and the reserve cap (one fifth of the gain times the amount by which 4 exceeds preceding years; subsection 40(1.1) reads that as one tenth and 9 for the child/farm cases).
  - Income Tax Act section 54: adjusted cost base and proceeds of disposition.
  - Income Tax Act subsection 20(16): terminal loss when the class is empty.
  - CRA Completing Schedule 3 (modified 2026-02-05): 2025 line 5, line 13599, line 13800. A 2026 Schedule 3 was not the page reviewed. The post says so.
  - CRA Claiming a capital gains reserve (modified 2026-04-01): four-year reserve period (gain included over five years); 10-year inclusion for the listed child and business-transfer cases; Form T2017; who cannot claim.

Illustration (not a sale): price $760,000, land cost $180,000, building cost $420,000, allowance already claimed $70,000, outlays $40,000, split 30/70. Result: gain $120,000, taxable half $60,000, recapture $70,000, amount included $130,000. Arithmetic is in `model.py`.

Unsure / not published:

- The 2026 return's Schedule 3 line numbers were not on the page reviewed.
- Calculation A and Calculation B are described, not computed. A below-cost building sale while the owner still holds the land is not given a dollar terminal loss.
- No provincial tax is computed.

## secondary-suite-house-hacking-canada

- Title: Secondary Suites in Canada: Rent, Tax and Financing Rules
- Family: core
- Subcategory: `landlords-rental`
- Words before Sources: 3,484. Closest overlap was the sale post, 2.1%.
- Figures: sourced 19, derived 2, example 24
- Hero: yes. Side door of a brick house, concrete landing, coir mat, bright daylight. No people, no text, no numbers on the door.
- Sources (reviewed December 5, 2026):
  - CRA Guide T4036: square-metre or room split, the guide's own 25/75 illustration of a personal portion, cost-sharing, reasonable expectation of profit, short-term rental under 90 consecutive days, ancillary use with no structural change and no CCA.
  - Income Tax Act section 122.92: multigenerational home renovation tax credit. Cap $50,000. Ages 65 and 18. Secondary unit needs a private entrance, kitchen, bathroom, and sleeping area. 12-month inhabit test. Exclusions include appliances, financing costs, and non-arm's-length suppliers who are not GST/HST registered.
  - Income Tax Act subsection 117(2): lowest rate for taxation years after 2024 is 14 percent. Section 248 defines appropriate percentage as that lowest rate (read in the consolidated Act XML).
  - CMHC rental-income page, date published May 22, 2024: owner-occupied subject property with 2 units uses up to 100 percent of gross rent; 3–4 units and the other rows use up to 50 percent or the net approach. The page does not say "secondary suite".

Derived: $7,000 = 14 percent of $50,000 (`model.py`). The post says application provisions are not in the consolidated text, so a 2025 filing should be checked against the rate that year's return uses before $7,000 is treated as the credit. A CRA rates page was not successfully fetched (Chrome returned an empty body). This page does not print 14.5 percent.

Illustration: 160 square metres, suite 40 square metres, shared bills $22,400, rental share $5,600, suite-only repair $900, deductible $6,500, rent $14,400, net $7,900. No CCA claimed in the illustration.

Unsure / not published:

- Canada Secondary Suite Loan Program: CMHC URLs using that name returned 404, and the CMHC search HTML did not include a program description. No amount, rate, lender list, province list, or open/closed status is stated.
- The CRA topic page tried for the credit (`line-45355-multigenerational-home-renovation-tax-credit`) returned Not Found. No form line number is stated.
- Municipal zoning and building-permit rules are not stated. They are local and were not read.

## Checklist

`npm run build:preview` exited 0. `node scripts/content/sisters.mjs` exited 0. `npm run content:check -- --date 2026-12-05` holds both posts only on item 3 (figures not yet verified) and item 14 (MANUAL). Overlap 4.4% and 2.1%.
