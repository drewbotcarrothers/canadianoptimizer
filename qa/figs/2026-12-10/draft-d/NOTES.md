# Draft D notes — 2026-12-10

Drafter d. Fresh checker still has to set `verify.status` on every sourced and derived figure. Item 3 of the checklist is FAIL only because those rows are `unverified`. No other checklist item FAILs. Item 14 is MANUAL (Lighthouse is not run here). Item 4 is PASS (no first-person "I").

Both posts are family `core`, category real-estate, subcategory `selling-downsizing`. `date` and `updated` are 2026-12-10. Byline Andrew. No affiliate offers.

Word counts are above the 2,200–3,000 aim (checklist minimum for core is 2,000, and both pass). The extra length is the rate table, the OAS threshold table, and the worked arithmetic, not a second topic.

## cost-of-selling-a-house-canada

- Title: The Real Cost of Selling a House in Canada: Seller Fees Line by Line (68 characters)
- Family: core. Subcategory: selling-downsizing
- Words before Sources: 4,223
- Figures: 35 sourced, 11 derived, 30 example (76 rows)
- Hero: yes. A brass key on a wooden sill, a white house out of focus through the window. No people, no text.
- Ebook CTA: `/ebooks/tax-guide/` at $49 CAD (category mapping is null for real estate; the button is in the post)

Sources, all reviewed December 10, 2026, page text in `qa/figs/2026-12-10/draft-d/pages/`:

- Ontario, Trust in Real Estate Services Act, 2002, sections 31, 33, and 36 (agreed amount or percentage; not the list-to-sale gap; unexpired listing; pay flows through the brokerage)
- RECO: signing a representation agreement; choosing a seller's agent; Bulletin 6.2 on a remuneration clause
- CRA charge-and-collect rate table (Ontario HST 13 percent; Nova Scotia 14 percent on or after April 1, 2025; NB/NL/PEI 15 percent; 5 percent GST elsewhere; PST column including Quebec 9.975 percent). PST on a commission is not asserted, because the page says to confirm PST with the province. The illustration is Ontario, where the PST column is not applicable.
- CRA type of supply: a sale of housing last used as a residence is exempt. The loaded examples do not name a real estate commission. Most services are taxable. The illustration treats the commission as a taxable service.
- CRA place of supply: a service in relation to real property is taxed where the property is. The page's example is painting a warehouse, not the word "commission."
- FCAC prepayment penalties, including a payout on sale. No national administration-fee dollar is printed. The illustration's $9,600 and $350 are assumptions.
- CRA principal residence page, Form T2091(IND), capital-gains definitions (outlays do not reduce other income; a home loss is not allowed)
- CRA flipping rule (365 days; business income; no 50 percent inclusion; no exemption)
- CRA line 21900 (40 kilometres; commission and a mortgage penalty can be moving expenses only for an eligible work or school move, and not against investment income)
- Ontario land transfer tax calculating page, cited to say the tax is on the purchase

BCFSA returned access denied. A RECA consumers URL returned page-not-found. OACIQ stopped on a bot check. This post does not state BC, Alberta, or Quebec commission rules.

Worked net, labelled illustration, not an average commission: $800,000 sale, 5 percent commission assumption ($40,000), 13 percent HST on that commission ($5,200), legal $2,200, prepayment $9,600, administration $350, mortgage $240,000, cash after the mortgage $502,650. Arithmetic in `model.py`.

## downsizing-home-retirement-canada

- Title: Downsizing Your Home in Retirement: Tax, OAS and Cash-Flow Math (63 characters)
- Family: core (scenario would have failed the pilot gate; the brief says core)
- Words before Sources: 3,720
- Figures: 80 sourced, 34 derived, 39 example (153 rows)
- Hero: yes. A small bungalow with one plain cardboard box on the step. No people, no readable text.
- Ebook CTA: `/ebooks/retirement-guide/` at $29 CAD

Sources, reviewed December 10, 2026:

- CRA principal residence page, and the type-of-supply exempt used-housing line
- Service Canada OAS recovery tax, page details September 29, 2026. Minimum thresholds: 2024 income $90,997 (July 2025–June 2026); 2025 income $93,454 (July 2026–June 2027); 2026 income $95,323 (July 2027–June 2028). Repayment is 15 percent of the excess. Maximums for July 2026–June 2027: $152,062 (65 to 74) and $157,923 (75 and over). The July 2027–June 2028 maximums $155,320 and $161,320 carry the page's note that January-to-September figures are estimates and October-to-December figures are final. The details date is still September 29, 2026. The illustration uses $93,454 and 15 percent, not those maximums.
- Service Canada's own reference box: $100,000 − $93,454 = $6,546; × 0.15 = $981.90. The page says that box is reference only and points non-residents to the T4155 chart. Our couple uses different numbers.
- CRA line 23500: the resident test is line 23400 minus lines 11700 and 12500, plus line 21300 or an RDSP repayment, compared with $93,454. The illustration treats the stated incomes as already in that shape.
- CRA TFSA limits: $7,000 for 2026, $7,500 for 2027. Two people with at least that much 2026 room can contribute $14,000 from new room alone. Cumulative room is not guessed.
- CRA TFSA benefits page: earnings and withdrawals do not affect OAS or GIS
- CRA RRIF minimum: fair market value at January 1 times a prescribed factor. Receiving-income page: more than the minimum is allowed, less is not. A house outside the RRIF does not change that value.
- Ontario land transfer tax bands for agreements after November 14, 2016. On an assumed $410,000 purchase outside Toronto: $4,675. No first-time refund is claimed.
- CRA line 31285: qualifying individual is 65 or older at year-end, or eligible for the disability tax credit. Eligible expenses capped at $20,000. The federal credit in dollars is not computed, because that page does not print the worksheet's multiplication.
- CRA 2026 rates: 14 percent on taxable income from $0 to $58,523, then 20.5 percent to $117,045. Income tax on the interest is not computed.
- CRA line 21900 and the flipping-rule page, as limits on what this move is not

Illustration couple, labelled: sell $920,000, cost bundle $68,000 (not the other post's line-by-line table), mortgage $180,000, buy $410,000, legal $1,800, cash before TFSAs $255,525. Spouse A at a labelled $93,000 plus $4,000 of labelled interest owes $531.90 of recovery tax for July 2026–June 2027. The same $4,000 inside a TFSA does not enter that income. Arithmetic in `model.py`.

## Checklist

`npm run build:preview` and `npm run build` both exited 0. Logs: `build-preview.log`, `build.log`, `checklist.log`, `checklist-report.md`.

Overlap: selling post closest to `principal-residence-exemption-canada` at 2.8 percent. Downsizing post closest to the selling post at 2.6 percent.
