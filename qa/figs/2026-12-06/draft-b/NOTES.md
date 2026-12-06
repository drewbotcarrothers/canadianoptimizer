# Draft B, 2026-12-06

Drafter B. Branch `draft-2026-12-06-b`. No pull request. Item 3 of the checklist is left unverified on purpose for the fresh checker. Item 14 is manual. Every other checklist item passed.

`npm run build:preview` and `npm run build` both exited 0. Log: `build.log`. Checklist: `checklist-report.md`. Arithmetic: `model.py` (ran clean).

## treasury-bills-canada

- Title: Treasury Bills in Canada: How T-Bills Work and How to Buy Them
- Family: core
- Subcategory: investing / fixed-income-cash
- Words before Sources: 3,400 (above the 2,200–3,000 aim; the auction rules and the two Bank of Canada yield series are the extra length; 5-gram overlap with the closest live post is 2.2%)
- Figures: sourced 97, derived 3, example 30
- Hero: yes. A winter kitchen counter, a jar of Canadian coins (loonie with a loon, toonie), and a numeral-free clock. No people, no banknotes, no readable signs. Alt text is the post title, because the post record has no separate alt field and `src/lib/site.ts` was left alone.

Sources, all read December 6, 2026:

- Bank of Canada Valet treasury-bill auction results, December 1, 2026 (98-day, 182-day, 364-day)
- Bank of Canada Valet selected yields (auction averages that day, and the weekly series dated November 25, 2026)
- Bank of Canada government securities auctions page (distributor and primary-dealer lists)
- Standard Terms for Auctions, effective September 2, 2025, and the one-page participation overview of the same date
- Finance Canada, market debt instruments (page date July 16, 2026)
- Finance Canada, bond and treasury-bill price and yield formulas, including the guide's own $990.13 / 91-day / 4.00 percent example
- CRA line 12100, modified January 20, 2026 (the treasury-bill sentences are still written for 2025)
- CRA 2026 federal brackets, page modified June 25, 2026

Derived: Bank purchase share 268 / 13,400 = 2 percent; Finance formula on price 99.25092 and 98 days rounds to the published 2.811 percent; 2.811 × (1 − 0.14) = 2.417 percent. The $10,000 face amount is an illustration.

Unsure:

- The line 12100 page names Guide T4037 for a sale before maturity. This draft did not re-read T4037, and it says so on the page.
- Finance Canada's worked example is printed as 4.00 percent. Recomputing (1000 − 990.13) / 990.13 × 365 / 91 gives about 3.998 percent, which rounds to the 4.00 percent the guide states. The post quotes the guide's 4.00 percent rather than the unrounded recomputation.
- A dealer's retail commission and the live brokerage quote are not on these pages. The post says that.

## real-return-bonds-canada

- Title: Real Return Bonds in Canada: How They Work and Why Issuance Stopped
- Family: core
- Subcategory: investing / fixed-income-cash
- Words before Sources: 2,872
- Figures: sourced 67, derived 2, example 57
- Hero: yes. A grocery tote and winter boots on a snowy Canadian step, standing in for the CPI. No people, no text, no coins, no banknotes. Alt text is the post title, for the same reason as the other post.

Sources, all read December 6, 2026:

- Finance Canada, market debt instruments: CPI indexation, reference CPI lagged three months, linear interpolation, maturity payment
- Fall Economic Statement 2022, Annex 2, issued November 3, 2022: "The government has decided to cease issuance of Real Return Bonds (RRBs) effective immediately."
- Standard Terms effective September 2, 2025, which still describe how a real-return auction would be priced
- Bank of Canada Valet real-return auction results: last row with an allotment yield is September 1, 2022 (30-year, maturity December 1, 2054, coupon 0.250 percent, price 73.043, yield 1.272 percent, $300 million)
- Bank of Canada Valet index ratio for the 2050 series and reference CPI
- Bank of Canada Valet long-term real-return yield and 10-year benchmark, December 3, 2026: 2.03 and 3.84
- Statistics Canada product 18100004, vector v41690973, Canada all-items, not seasonally adjusted: 170.0 for September 2026 (released October 19, 2026) and 170.4 for October 2026 (released November 16, 2026), from the Web Data Service. The Daily pages for those release dates were opened; they report the percentage change, not the index level.
- Income Tax Act subsection 248(1) and subsection 16(6), current to November 12, 2026
- Income Tax Regulations section 7001, current to November 12, 2026
- CRA TFSA page, CRA RRSP page, CRA 2026 federal rates

Derived: reference CPI on December 6, 2026 = 170.0 + (5/31) × (170.4 − 170.0) = 170.064516, which the Bank prints as 170.06452; the yield gap 3.84 − 2.03 = 1.81 percentage points, labelled as this page's subtraction and not a Bank of Canada breakeven. The $10,000 principal, the $392.40 change between the December 31 index ratios, and the $54.94 of federal tax are illustrations. The page says $392.40 is not the Regulation 7001 amount to file.

Unsure:

- The Valet series `BD.CDN.RRB.DQ.YLD` is labelled "Real Return Bonds yield, long-term" and its unit field is Percent. The description field also contains a sentence about holdings "reported in millions of Canadian dollars." The observation on December 3, 2026 is 2.03. The post uses the label and the unit, and it says so.
- No CRA folio read today names "real return bond." The tax section is the Act and the Regulations read against Finance Canada's description of the bond. The post says that.
- The Standard Terms still contain real-return auction mechanics after the 2022 decision to stop issuing. The post reports both facts and does not treat the terms as a new auction.
- The index levels 170.0 and 170.4 are from the StatCan data-service response saved under `pages/statcan-cpi-all-items-v41690973.txt` (POST). The public table URL is what the post links.
