# Draft E notes, 2026-12-05

Drafter E. Posts are on branch `draft-2026-12-05-e`. No pull request.

## reverse-mortgage-canada

- Title: Reverse Mortgages in Canada: How They Work and What They Cost (61 characters; the assigned title was 79 and would fail the 75-character check)
- Family: core
- Category: Retirement
- Subcategory: retirement-planning (`/category/retirement/retirement-planning/`)
- Words before Sources: 3,864
- Sources:
  - Financial Consumer Agency of Canada, Reverse mortgages (page date line 2025-10-15), reviewed December 5, 2026
  - Financial Consumer Agency of Canada, Home equity lines of credit (page date line 2025-10-15), reviewed December 5, 2026
  - Ontario e-Laws, Municipal Act, 2001, section 319 (consolidation period November 15, 2026 to e-Laws currency date November 27, 2026)
- Figures: 23 sourced, 12 derived, 11 example (46 rows). Item 3 is unverified on purpose; the fresh checker stamps `verify`.
- Derived balances are `round(100000 * (1.07 ** year), 2)` in `model.py`. The 7% rate and the once-a-year adding are a labelled example. FCAC says the lender adds interest and does not print a rate or a compounding frequency.
- Unsure: British Columbia's property-tax deferment page. The addresses tried on December 5, 2026 returned 404, so the post does not state BC age, interest or repayment terms. Ontario relief is only what section 319 prints: a municipal by-law for all or part of a tax increase, which may be a deferral, a cancellation or other relief. No provincial income cutoff is printed. FCAC names HomeEquity Bank and Equitable bank; no lender rate is quoted. The OAS/GIS sentence is FCAC's ("this money doesn't affect OAS or GIS" and "you don't pay tax on the money you borrow"). It is not restated as a CRA income-inclusion rule.
- Hero: yes. A two-storey brick-and-siding house with a wooden porch and a leaf-strewn walk, late-autumn daylight, no people and no text. Raw file `qa/draft-2026-12-05/heroes/raw/reverse-mortgage-canada.jpg`. Final `public/images/blog/reverse-mortgage-canada.png`.

## margin-investing-canada

- Title: Margin Accounts in Canada: How They Work and When Interest Is Deductible (72 characters; the assigned title was 88)
- Family: core
- Category: Investing
- Subcategory: brokerages-platforms (`/category/investing/brokerages-platforms/`). Chosen because the page is how a margin account works at a CIRO dealer, including margin calls, the equity margin schedule and CIPF. Interest deductibility is the second half, not a separate account-location guide.
- Words before Sources: 4,427
- Sources:
  - CIRO, Investment Dealer and Partially Consolidated Rules PDF, cover date August 11, 2026 (`https://www.ciro.ca/media/16/download?inline`), sections 3246, 3247, 3818, 5101, 5111, 5113, 5114, 5310 to 5315 and 5360
  - CIRO, Dealer Member Rules page (links that PDF)
  - CIRO, Office of the Investor, Risk of borrowing to invest
  - CRA, line 22100 (page date line 2026-01-20)
  - CRA, Folio S3-F6-C1 (page date line 2024-08-08)
  - CIPF, About CIPF coverage
- Figures: 73 sourced, 17 derived, 16 example (106 rows). Item 3 is unverified on purpose.
- Derived margin math, in `model.py`: 100 shares times $20 = $2,000; loan value at the 50% client rate = $1,000; at $12, market value $1,200 and loan value $600; shortfall $400. After-tax example: $10,000 times 8% = $800; times (1 minus 30%) = $560. The 50% rate is the rule for a client long position of $2.00 or more that is not on the reduced-margin list. The prices, the 8% and the 30% are labelled examples. No universal number of days to meet a margin call is printed in the sections read, so none is stated. The reduced-margin list and the floating index-margin schedule were not copied; only the rule that points at them, and the 10.00% / 15.00% floors (and the 2.00% / 3.00% tracking-error floors), are stated.
- Unsure: CIRO's HTML site sits behind Cloudflare. The rules were read from the PDF after a browser check, not from an HTML rule page. Folio and line 22100 page dates are the stamps on those pages (2024-08-08 and 2026-01-20), not a 2026 reissue. Ebook CTA is the tax guide ($49), which is what the live brokerage posts checked (best online brokerages, CIPF, Smith Manoeuvre) already use. The category map's default book for Investing is the investing guide; both books are live.
- Hero: yes. An empty oak desk, a closed dark laptop, a mug and a plant by a bright window. No people, no readable screen, no text. Raw file `qa/draft-2026-12-05/heroes/raw/margin-investing-canada.jpg`. Final `public/images/blog/margin-investing-canada.png`.

## Checklist

`npm run build:preview` passed (log `build-preview.log`). `node scripts/content/sisters.mjs` returned 1,972 URLs. `npm run content:check -- --date 2026-12-05` holds both posts only on item 3 (figures not yet verified by the fresh checker). Item 14 is MANUAL. Item 6 and item 20 are N/A. Overlap: reverse mortgage closest to the margin post at 0.4%; margin closest to `interest-income-tax-canada` at 1.6%.
