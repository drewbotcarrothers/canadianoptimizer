# Draft C notes, 2026-12-14

Drafter only. Figure `verify.status` is left `unverified` for the fresh checker. Checklist item 3 fails for that reason. Item 14 is Lighthouse, not run.

Hubs used: `taxes/brackets-basics` (`/category/taxes/brackets-basics/`) and `government-benefits/disability` (`/category/government-benefits/disability/`). Both slugs exist in `src/data/taxonomy.ts`.

## raise-higher-tax-bracket-myth-canada

- Title: Will a Raise Push You Into a Higher Tax Bracket and Cut Your Take-Home Pay? (75 characters)
- Family: core
- Subcategory: brackets-basics
- Words before Sources: 3,479
- Ebook: `/ebooks/tax-guide/`
- Figures: 161 sourced, 58 derived, 22 example (241 rows)
- Hero: yes. Hands sliding a blank envelope into a wool coat on a snowy sidewalk beside a brick house. No text.
- Closest 5-gram overlap: benefits-for-newcomers-canada 1.2%

Sources, all reviewed December 14, 2026:

- CRA current-year tax rates and income brackets (2026 federal and Ontario tables)
- CRA indexation adjustment page (2026 and 2027 bracket starting points, basic personal amount, CCB and groceries chart)
- CRA CPP contribution rates, maximums and exemptions
- CRA second additional CPP (CPP2) rates and maximums
- CRA EI premium rates and maximums
- CRA Canada child benefit calculation page (July 2025 to June 2026 percentages)
- CRA Canada Groceries and Essentials Benefit overview
- CRA guide RC4210
- CRA line 20800, RRSP deduction
- CRA registered-plans limits table (2026 RRSP dollar limit $33,810)

Worked example (labelled, Sam, Ontario, 2026): salary $50,000 to $62,000. Arithmetic is in `model.py`. Of the $12,000 raise, $8,245.92 is left after federal bracket tax, Ontario bracket tax, employee CPP and employee EI. Taxing the whole raise at the new bracket rates would be $3,558 of income tax; the brackets add $2,844.48.

Unsure / not on a page I could use:

- ontario.ca pages tried (`/document/tax-rates-and-credits`, `/page/personal-income-tax`, `/document/ontarios-tax-system/personal-income-tax`) returned a not-found page. Ontario brackets are the ones the CRA rates page prints under "Ontario rate: 2026". The surtax and the Ontario health premium are not on that table, so the worksheet does not apply them.
- The groceries benefit reduction percentage (cents per extra dollar) is not printed on the indexation chart or in the RC4210 sections read. The chart does print the 2026-column phase-out start of $46,432. The post says the percentage is not published on those pages.
- The CCB calculation page still walks through July 2025 to June 2026 (7% for one child, 13.5% for two). The indexation 2026 column has newer thresholds and a base phase-out amount, and does not restate a percentage. The post does not apply the older percentages to the newer column.
- The current-year rates page says the 2027 rate table is not up yet (a placeholder). The indexation page does list where the 20.5%, 26%, 29% and 33% brackets begin in 2027. The example uses 2026.

## cpp-disability-vs-dtc-vs-ltd

- Title: CPP Disability vs Disability Tax Credit vs Long-Term Disability (63 characters)
- Family: core
- Subcategory: disability
- Words before Sources: 3,393
- Ebook: `/ebooks/government-benefits-guide/`
- Figures: 64 sourced, 3 derived, 0 example (67 rows; the checker count of extracted numbers was 68 because one value repeats inside a shared sentence and hashes to one row)
- Hero: yes. An empty wheelchair by a sunlit window in a living room, snow and trees outside. No people, no text.
- Closest 5-gram overlap: cpp-disability-benefit-canada 7.1% (under the 30% fail line; above the 5% aim). The post is the three-way comparison, not a second CPP disability guide. Shared official phrases (ages, the $1,741.20 maximum) drive most of that overlap.

Sources, all reviewed December 14, 2026:

- Service Canada: CPP disability eligibility, amount, apply, after you apply, receiving benefits, overview
- CRA: disability tax credit overview, who is eligible, Form T2201, line 31600 (2025 return amounts), indexation chart (2026 and 2027 disability amounts), 2026 federal rates page (14%), RDSP overview, line 10400, line 11400
- Canada.ca: Canada Disability Benefit eligibility and amount
- CRA: Canada child benefit calculation page (child disability benefit maximum for July 2025 to June 2026, and that CCB payments are not taxable)
- Financial Consumer Agency of Canada: disability insurance (60% to 85%, most long-term plans 60% to 70%, offset language, who-paid-the-premium tax split)

Derived: $10,341 × 14% = $1,447.74, labelled as this page's multiplication, not a CRA refund figure.

Unsure / limits:

- Justice Laws section 42 of the Canada Pension Plan returned HTTP 403 to this fetch. The post uses Service Canada's plain-language disability test instead of quoting the statute.
- The Canada Disability Benefit amount page states the July 2026 to June 2027 maximum and exemptions. It does not, in the text retrieved, say whether the payment is taxable. The post does not call it taxable or non-taxable.
- FCAC's 60% to 85% and 60% to 70% ranges are that agency's general description, not a plan term. The post says so and does not name an insurer's offset percentage.
- Line 31600 still prints the 2025 disability amount ($10,138) and the under-18 supplement ($5,914). The 2026 and 2027 amounts are the indexation chart, not that line page.
- A first wage-loss URL (`.../wage-loss-replacement-plans.html`) and the first FCAC path (`.../disability-insurance.html`) were not found. The live pages used are line 10400 and `.../insurance/disability.html`.
