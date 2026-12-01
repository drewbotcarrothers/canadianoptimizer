Daily batch for **Sunday November 29, 2026** (ceiling 7/day, not a quota: **3 passed, 0 held**). Two hubs: Investing › Passive ETF Investing (`/category/investing/passive-etf/`: `best-all-in-one-etfs-canada`, `vgro-vs-xgro-canada`) and Credit Cards › Balance Transfer & Low-Interest Cards (`/category/credit-cards/balance-transfer-low-interest/`: `balance-transfer-vs-consolidation-loan-canada`). Base: `main` (b3ac2ff). **Please don't merge without Andrew's explicit go.**

These three posts were drafted for Nov 28, but that batch was cut off (the box hung) and never got a PR. They were moved to this branch, re-dated `2026-11-29` everywhere (post `date`/`updated`, briefs, figures logs, batch file `batch-2026-11-29.ts`), and run through a **fresh** source check and the full checklist today. Because the date is today, a production `npm run build` includes them, so they go live on the first deploy after merge (checked: all three are in `out/blog/` and the sitemap).

**Why only 3:** the high-priority queue (the 3 posts held in #116 and `credit-score-canada-guide` / `tfsa-withdrawal-rules` from #121) is already live on canadianoptimizer.com (all five return 200), so there was nothing left to pull from it. The 7/day number is a ceiling, and no weaker post was added to fill it.

## Checklist report

| Post (slug) | Subcategory | Family | Words | Checks (20-item) | Sources | Figures (sourced / derived / example, all re-verified 2026-11-29) | Similarity (closest 5-gram here / max vs sister pages) | Preview (live after merge) |
|---|---|---|---|---|---|---|---|---|
| Best All-in-One ETFs in Canada: Vanguard and iShares Compared (`best-all-in-one-etfs-canada`) | Investing › passive-etf | best-of (money page) | 2,743 | PASS 17/20 (item 14 MANUAL; item 20 N/A; item 4 WARN = "I" in one reader-voice FAQ question) + 2a, 4a, 6a PASS | 11 | 60 / 97 / 8 | 2.8% `vgro-vs-xgro-canada` / 0.0% | [link](https://canadianoptimizer.com/blog/best-all-in-one-etfs-canada/) |
| VGRO vs XGRO: What Each 80/20 All-in-One ETF Holds (`vgro-vs-xgro-canada`) | Investing › passive-etf | vs | 1,928 | PASS 16/20 (item 14 MANUAL; items 6 and 20 N/A; item 4 WARN = "Can I / Should I" FAQ questions) + 2a, 4a PASS | 4 | 69 / 67 / 8 | 4.0% `best-all-in-one-etfs-canada` / 0.0% | [link](https://canadianoptimizer.com/blog/vgro-vs-xgro-canada/) |
| Balance Transfer vs Consolidation Loan: Which Costs Less? (`balance-transfer-vs-consolidation-loan-canada`) | Credit Cards › balance-transfer-low-interest | vs | 2,145 | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 5 | 32 / 44 / 74 | 0.3% `best-balance-transfer-credit-cards-canada` / 0.9% | [link](https://canadianoptimizer.com/blog/balance-transfer-vs-consolidation-loan-canada/) |

Full report: `qa/figs/2026-11-29/checklist-report.md`. Commands run, in order, after merging the checker's branch: `npm run build:preview` → `node scripts/content/sisters.mjs` (1,967 sister URLs) → `npm run content:check -- --date 2026-11-29 --out out --sisters content/sisters.json` (exit 0, no FAIL) → `node scripts/content/figures.mjs check <slug> --date 2026-11-29` for all three (PASS) → `npm run build` (exit 0). Every date in the run is 2026-11-29.

## Held

**None.** All three posts drafted for this batch passed. (No other posts were drafted today.)

## Source check (separate fresh-checker pass, 2026-11-29)
Done by a new cloud agent that didn't write the posts (its branch `check-2026-11-29` is merged into this one). Artifacts are in `qa/figs/2026-11-29/checker/` (`REPORT.md`, `pages/`, `recheck.py`, `stamp.mjs`).
- **Re-opened today:** all 16 cited URLs returned HTTP 200: the Vanguard VEQT/VGRO/VBAL/VCNS pages, the VGRO ETF Facts PDF, Vanguard's Nov 18, 2025 fee-cut press release, Vanguard's "Built for investors" page, the BlackRock XEQT/XGRO/XBAL/XCNS pages and their holdings tables, four FCAC pages on canada.ca (read in headless Chrome) and the OBSI balance-transfer bulletin.
- **Every row checked:** a sourced row passes only if its own `sourceUrl` states that value, for the same fund and with the same meaning. Derived rows were recomputed independently, and example rows were checked for an example label on the page. Totals: VGRO vs XGRO 69/69 sourced, 67/67 derived, 8/8 example; all-in-one 60/60, 97/97, 8/8; balance transfer 32/32, 44/44, 74/74.
- **The Nov 28 independent check** found 43 sourced rows citing the wrong fund's page or making unsupported "all eight" claims, plus 13 numbered problems. The Nov 28 fix commit hadn't finished them. All 13 are now resolved (one, the "five steps" sentence, was fixed today). The truncated net-asset values were restored (5,272,287,718 and 3,571,121,567). Combo rows that cited the wrong fund now cite only the pages that state each claim. Three FCAC figures that had been mis-tagged as examples are now sourced.
- **Changed on the sources since Nov 28, and updated:** BlackRock's holdings moved from Nov 25 to **Nov 27, 2026**. In XGRO, stocks are now 80.03% (was 79.70%) and bonds 19.82% (was 20.14%). Its U.S. share of stocks is 45.4% and its emerging-markets share 4.9%, so $100,000 in XGRO now holds $20,020 in XIC and $19,740 in XEF. XBAL's universe bond ETF is now 26.45% and XCNS's 38.34%. All dependent arithmetic was recomputed. The Vanguard figures (as at Oct 31, 2026) and the net-asset dollar figures didn't change.
- **Prose fixes today:** the switching paragraph no longer says a sale leaves you out of the market until settlement. The all-in-one definition no longer says the funds "rebalance automatically" without the issuers' caveat. Review dates now read November 29, 2026.

## Sister sites (Andrew's rule 2026-11-20: topic overlap is fine, only copied text matters)
Item 15 checked 1,967 sister-site URLs and found no duplicate slug or title. No sister site has an ETF page. The balance-transfer post was compared with the 8 closest sister pages (CCCF balance transfers explained, grace period and minimum payment, low-interest vs rewards; Saving Optimizer revolve cycle, debt payoff plan, snowball vs avalanche, LOC vs cards, pay off debt or TFSA). The highest overlap is **0.9%**, and the only shared 8-word runs are FCAC wording ("into a lower interest product may save money") and the agency's name.

## Money and ebooks
- **No affiliate links or offer markers** in any of the three posts (none needed; nothing outside the offer registry).
- **Ebook CTAs:** both ETF posts end with the `index-investing-guide` CTA (item 19 PASS). Credit Cards has no ebook, so the balance-transfer post has no book CTA ("category has no book").
- **Byline:** "Andrew" only. Spelling is en-CA, and investing-advice disclaimers are on all three posts (items 8, 16 and 19 PASS).
- **Hero images:** all three are 1024×1024 JPEG data with IPTC `trainedAlgorithmicMedia`, under 400 KB (two misty canoes at a dock; a packed hiking backpack on a lake dock; hands holding blank cards at a winter window). The balance-transfer hero was **re-cropped today** to remove a calculator whose keys showed digits and fake lettering. OCR on all three found no text. `BLOG_HERO_VERSION` is now `20261129a`.
- **Fix today:** the on-page "On this page" `<nav>` in all three posts was closed with `</div>` and is now closed with `</nav>`.

## Hubs and sibling links
- `investing/passive-etf`: startHere adds `best-all-in-one-etfs-canada` and `vgro-vs-xgro-canada` (it was empty), plus the decision question "VGRO or XGRO for an 80/20 mix?".
- `credit-cards/balance-transfer-low-interest`: startHere adds `balance-transfer-vs-consolidation-loan-canada`.
- "Related:" lines were added in 5 live investing posts (including `all-in-one-etfs-vs-diy-canada`) and 4 live credit and debt posts (including `credit-card-utilization-applications-credit-score-canada` and `debt-payoff-vs-investing-canada`). Item 12 passes for all three posts: hub link in the first 150 words, 4–9 posts linked out, 4–5 posts linking in, no broken links.

## Open items
- Item 14: Lighthouse wasn't run. None of the posts adds scripts or embeds beyond the template.

## Backlog
**#130 (Nov 25 batch: 4 posts) and #134 (Nov 27 batch: 2 posts) are still open and waiting for Andrew's go.** This PR doesn't touch their slugs. #139 (OAS/GIS clawback refresh) is also open and unrelated.

**Please don't merge without Andrew's explicit go.**
