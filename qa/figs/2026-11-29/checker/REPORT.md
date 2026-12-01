# Independent fact check, 2026-11-29

Fresh check of the three posts carried onto `batch-2026-11-29`. This pass did not draft them. Every source URL in the three Sources lists was opened on 29 November 2026 (America/Toronto). Page text, HTTP status and fetch time are under `qa/figs/2026-11-29/checker/pages/`. Holdings weights were read from the tables on the issuer pages (BlackRock "Aggregate Underlying Holdings", saved as the `1464253357814.ajax?tab=top` JSON the page loads, plus the rendered table). Vanguard's fee press release and the VGRO ETF Facts were read with `pdftotext`.

Commit `08553bf` (the rebase of `ff4725d`) had not actually finished the November 28 findings. This pass re-checked that claim item by item.

## Verdicts

| Post | Verdict | Sourced | Derived | Example | Distinct sources |
|---|---|---|---|---|---|
| VGRO vs XGRO | **PASS** | 69/69 match | 67/67 match | 8/8 labelled | 4, all HTTP 200 |
| Best all-in-one ETFs | **PASS** | 60/60 match | 97/97 match | 8/8 labelled | 11, all HTTP 200 |
| Balance transfer vs consolidation loan | **PASS** | 32/32 match | 44/44 match | 74/74 labelled | 5, all HTTP 200 |

`npm run content:figures -- check … --date 2026-11-29` passed for all three (`figures-check.txt`). No dead source. No unsourced number left in the posts.

## What changed on the issuer pages since 28 November

Vanguard's allocation tables are still **as at 31 October 2026**. The holding weights, MERs, management fees, total assets and the VGRO stock line of **81.08%** are unchanged. Some Vanguard price lines on the same pages now say 29 November 2026. The posts do not cite those prices.

BlackRock's holding tables moved from **25 November 2026** to **27 November 2026**. Net assets are still dated 27 November 2026 and the dollar figures are unchanged (XEQT 24,169,949,662; XGRO 5,272,287,718; XBAL 3,571,121,567; XCNS 451,152,137). The weights moved. The posts and the figures logs now use the 27 November weights. Dependent arithmetic was recomputed in `recheck.py` from those weights.

XGRO, which is the only iShares fund whose individual weights are printed in a post:

| Bucket | 25 Nov | 27 Nov |
|---|---|---|
| ITOT | 36.23% | 36.34% |
| XIC | 19.92% | 20.02% |
| XEF | 19.70% | 19.74% |
| XEC | 3.85% | 3.93% |
| All stocks (sum) | 79.70% | 80.03% |
| XBB | 13.12% | 12.90% |
| XSH | 3.06% | 3.02% |
| GOVT | 1.99% | 1.96% |
| USIG | 1.97% | 1.94% |
| Canadian-dollar bonds | 16.18% | 15.92% |
| Foreign bonds | 3.96% | 3.90% |
| All bonds | 20.14% | 19.82% |
| US share of stocks | 45.5% | 45.4% |
| Emerging-markets share of stocks | 4.8% | 4.9% |
| $100,000 in XIC / XEF | $19,920 / $19,700 | $20,020 / $19,740 |

Canada's share of XGRO's stocks is still 25.0% at one decimal (20.02 / 80.03). Developed markets outside North America are still 24.7%. Cash is still 0.24% (0.14 + 0.10).

XEQT, XBAL and XCNS weights also moved. The one-decimal Canada shares printed in the all-in-one post did not: XEQT 25.6%, XGRO 25.0%, XBAL 25.2%, XCNS 24.6%. Two printed holding weights did change: XBAL's Canadian universe bond ETF from about 26.8% (26.78) to **26.45%**, and XCNS's from **38.66%** to **38.34%**. The "about 24.6% to 25.6%" and "roughly 5 to 6 points more Canada" sentences still match the new weights.

## Fixes made today

- Review lines, captions and disclaimers now say **read / reviewed 29 November 2026**. Figure rows re-checked today have `asOf` 2026-11-29. `const D` stays `2026-11-29`.
- Truncated net-asset `value` fields are the full figures: `5,272,287,718` and `3,571,121,567`. The log id is still the hash of the number the extractor emits (`272,287,718`, `571,121,567`), because the extractor stops at the comma. The stored value is the full amount the pages and the posts print.
- Combo rows that cited the wrong fund were narrowed to the pages that state that claim: XBAL/XCNS MER 0.18% no longer also requires XGRO's old 0.18% fee; "60% stocks" no longer requires the 40/60 funds; "40% stocks and 60% bonds" no longer requires the 60/40 funds; the VGRO/XGRO 0.17% sentence no longer requires all eight funds; the Vanguard "0.17% fee next to a 0.22% MER" sentence no longer requires the iShares pages.
- The "right one at 60" figure is an illustrative age, same as the 35 beside it, not a 60/40 target.
- The three FCAC "12" figures that had been tagged as our own example (the 12-month row in the $2,000 loan table, twice, and "usually 6 to 12 months") are sourced to the personal-loans page and the choosing-a-credit-card page. The $30 and $40 MER gaps are derived, not examples.
- Chart-series needles (a `Date.UTC` point that happened to equal 30.5, 26.8, 20.14 and similar) were removed. Those rows are recomputed from the holding weights.
- Prose: the switching paragraph no longer says a sale leaves you out of the market until settlement. The all-in-one definition no longer says the fund "rebalances automatically" with no caveat. "Choose in five short steps" now names all five steps.

## The 13 November 28 findings

1. **RESOLVED.** The mix section still says 81.09% is the sum of the rounded holding weights and that Vanguard's own stock line is 81.08%. Re-read on the VGRO page today: Stock 81.08%. The four equity weights still sum to 81.09.
2. **RESOLVED.** The country-table sentence still says 45.30% and 30.59% are close to the calculated 45.2% and 30.5% and that Vanguard's figures are the official ones. Both country weights are still on the VGRO page as at 31 October 2026.
3. **RESOLVED.** The takeaway says holding both "adds little."
4. **RESOLVED.** "How different are the stock and bond mixes?" opens with the proportions, then the 30.5% and 25.0% figures.
5. **RESOLVED.** The TFSA/RRSP answer opens "Generally yes, but confirm with your broker."
6. **RESOLVED.** VEQT is stated as 100% equity. "Approximately" is limited to VGRO, VBAL and VCNS. That matches the four pages.
7. **RESOLVED.** Both ETF posts say the XGRO and XBAL objective and fee structure changed on 11 December 2018. Both pages still say that.
8. **FIXED-NOW.** The sentence already said "five short steps" but only named three actions. It now names the mix, the family, payouts and broker costs, holding one fund, and the account. The list under it has those five items.
9. **RESOLVED.** The method sentence says each fund's figures come from its own issuer page, and that the ETF Facts and the fee-cut press release supply the 2025 cuts and the March 2026 expense date.
10. **RESOLVED.** "Most popular pairing" is gone. The sentence says "This is the 80/20 pair."
11. **RESOLVED.** The rebalancing answer opens "Yes, though the issuers word it differently," then quotes BlackRock's automatic rebalancing, the fund pages' "may … at its discretion," and the Built for investors line that the portfolios are automatically rebalanced. All three sentences are on the pages read today. The definition FAQ, which had still said "rebalances automatically" with no caveat, is fixed separately above.
12. **RESOLVED.** The takeaway and the risks bullet both say the FCAC totals include the $2,000 borrowed. The personal-loans page calls that column "Total cost of the loan" and tells the reader to multiply the payment by the number of payments.
13. **RESOLVED.** The early-end bullet attributes "most offers allow the card company to revoke the promotional rate if you miss payments or exceed your limit" to OBSI, and "in some cases the introductory rate ends as soon as you go over your limit or pay late" to the FCAC. Both pages say that.

Nothing in that list is still open.

## Checklist (items 1–20)

Built with `npm run build:preview`, sister list refreshed (`sisters.log`, 1,967 URLs), then `npm run content:check`. `npm run build` exited 0 (`build.log`). Item 4's WARN is the word "I" in question headings ("Can I hold…"), not an author claim. Item 14 is manual. Item 20 is N/A for these families.

| Post | Score | Not a straight PASS |
|---|---|---|
| Best all-in-one ETFs | 17/20 PASS, plus 2a, 4a and 6a PASS | 4 WARN (one "Can I" heading). 14 Lighthouse MANUAL. 20 N/A (family best-of). |
| VGRO vs XGRO | 16/20 PASS, plus 2a and 4a PASS | 4 WARN (two "Can I / Should I" headings). 6 N/A (not a money page). 14 MANUAL. 20 N/A. 6a recorded N/A in the brief. |
| Balance transfer vs loan | 17/20 PASS, plus 2a and 4a PASS | 6 N/A. 14 MANUAL. 20 N/A. 6a recorded N/A in the brief. |

Script verdict on each post: `PASS (manual items open)` because item 14 is MANUAL. No FAIL.

## Dead links and what was not verified

No dead links. All 16 distinct URLs returned HTTP 200 on 29 November 2026. canada.ca returned a body through headless Chrome; curl was not relied on for those four pages.

Not verified here: Lighthouse (item 14). The rendered pages were not clicked through in a browser; the checklist read the built HTML. BlackRock `tab=all` was not saved as a separate file because each holdings table already said "1 to N of N" and those rows are in the page text. Sister-site ETF pages were not fetched one by one; item 15 compared slugs to the 1,967-URL sister list and found no duplicate, which matches the note that there are no sister-site ETF pages.
