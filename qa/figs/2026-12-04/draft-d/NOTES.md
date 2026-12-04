# Draft D notes, 2026-12-04

Drafter d. Checker has not stamped `verify.status = match`. Item 3 of the checklist fails only because those rows are still `unverified`. Item 14 is manual (no Lighthouse). Every other checklist item passed on the preview build.

## donating-securities-capital-gains-canada

- Title: Donating Stocks or ETFs to Charity: Zero Capital Gains Tax Explained
- Family: core
- Subcategory: taxes / investment-tax
- Words before Sources: 4,515 (above the 2,200–3,000 aim; the extra length is the statute formula, the 2025-versus-2026 rate reconciliation, and the worked comparison)
- Hero: yes. Bright winter kitchen, closed blank envelope, wooden spoons, small cedar. No people, no text.
- Figures: 115 sourced, 29 derived, 14 example (158 rows)
- Info gain: illustration ETF-style mutual fund trust units, ACB $12,000, FMV $30,000. 2025 federal credit $8,671 either way. Selling first adds $1,845 of federal tax at the 20.5 percent bracket. Arithmetic in `model.py`.

Sources, all read 2026-12-04:

- CRA capital gains on gifts of certain capital property (page date 2026-01-20)
- CRA line 34900 how much you can claim, tax year 2025 (page date 2026-07-06): lowest donation rate 14.5 percent, middle 29 percent, highest 33 percent; 75 percent of net income; five-year carryforward; 10 years for ecological gifts; 100 percent in the year of death and the year before
- CRA which donations you can claim, tax year 2025
- CRA line 34900 hub
- CRA Form T1170 (2025 PDFs are the current files on the form page)
- CRA 2025 federal brackets (14.5 / 20.5 / 26 / 29 / 33; footnote: 15 percent fell to 14 percent on July 1, 2025)
- CRA 2026 federal brackets (14 percent to $58,523; 33 percent over $258,482)
- Income Tax Act ss. 38, 40, 117, 118.1, 248, current to 2026-11-12

Unsure / not published:

- The 2025 how-much page does not print a 2026 donation-rate table. The 2026 first $200 at 14 percent is the Act's "appropriate percentage" (lowest rate in s. 117(2)) applied to the 2026 brackets page, not a CRA donation table.
- Consolidated s. 117(2)(a) prints 14 percent. The CRA's 2025 donation page prints 14.5 percent. The post uses 14.5 percent for a 2025 return because that is the rate the donation page prints, and it explains the July 1, 2025 blend.
- Guide P113 is cited by the CRA for the capital-property increase to the 75 percent ceiling. This draft did not re-read P113 line by line, and it does not state a 100 percent ceiling for an ordinary securities gift. The Act's add-on (variable B) is a portion of the taxable capital gain, which is zero when paragraph 38(a.1) applies.
- The CRA pages read today do not publish a broker settlement timetable. The post does not invent one.
- Alternative minimum tax fractions were not re-read today. The post points at the existing AMT guide and states no AMT percentage.
- The federal credit is not 15 percent on the current pages. The brief's "15/29/33" is the pre-July 2025 shape. 15 percent appears only as the rate the 2025 footnote says was reduced.

## property-flipping-rule-canada

- Title: The Residential Property Flipping Rule: Selling a Home Within 365 Days
- Family: core
- Subcategory: taxes / investment-tax
- Words before Sources: 3,563 (a bit above the 3,000 aim; the life-event table is the CRA list plus the Act's 40-kilometre relocation test)
- Hero: yes. Red-brick Canadian house, snow, plain cardboard box, bicycle, no house numbers, no people, no text.
- Figures: 59 sourced, 0 derived, 11 example (70 rows)
- Info gain: five illustration sales at 200, 400, 180, 120, and 800 days. No dollar tax is computed.

Sources, all read 2026-12-04:

- CRA Residential property flipping rule (page date 2024-10-21). Transactions on or after January 1, 2023. Profit is business income. No 50-per-cent inclusion. No principal residence exemption. Loss deemed nil. Nine life events. The assignment extension is still worded as a 2022 Fall Economic Statement proposal on this FAQ.
- CRA Tax effects of buying real estate to sell for a profit (page date 2025-09-04). Intention test, four examples, audit factors, and GST/HST on a new-build assignment including the deposit.
- CRA Report your real estate income (page date 2024-04-26). Newly constructed or substantially renovated houses are taxable for GST/HST regardless of motive.
- GST/HST Info Sheet GI-120 (sheet dated July 2011; page date 2022-07-07). Effective May 7, 2022, assignment sales of newly constructed or substantially renovated residential housing are taxable. The sheet says it has not been rewritten and points to Notice 323. It does not print one national GST/HST rate.
- Income Tax Act s. 12(12) to 12(14) and s. 248 "eligible relocation", current to 2026-11-12. The right to acquire a housing unit is already in the definition. Eligible relocation keeps the 40-kilometre test; the flipping subsection drops only the "in Canada" requirements.

Unsure / not published:

- The flipping-rule FAQ is behind the statute on assignments (it still says "proposed"). The post reports both texts.
- No T2125 line number is named on the pages read today. The post does not invent one.
- A single GST/HST percentage is not published on GI-120.

## Checklist

`qa/figs/2026-12-04/draft-d/checklist-report.md`. Fails are item 3 only (figures not yet match-stamped). Item 14 is manual. Overlap: donation post 2.2 percent versus capital-loss-carryforward-canada; flipping post 4.1 percent versus principal-residence-exemption-canada.
