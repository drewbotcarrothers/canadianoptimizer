# Draft D notes, 2026-12-06

Drafter d. Figures are classified but `verify.status` is left `unverified` for the fresh checker. `model.py` asserts the derived arithmetic.

## us-estate-tax-canadians

- Title: US Estate Tax for Canadians: Who Owes It and How the Treaty Helps
- Family: core. Subcategory: investing / us-global
- Words before Sources: 4,112 (above the 2,200–3,000 aim; the extra length is the treaty, situs, and Canadian deemed-disposition sections, not filler)
- Sources: IRS nonresident estate-tax page; Instructions for Form 706-NA; Instructions for Form 706 (2026 basic exclusion $15,000,000, basic credit $5,945,800, 2025 row $13,990,000 / $5,541,800, Table A); IRS What's new estate and gift tax (July 4, 2025, 2026 exclusion); Finance Canada consolidated Canada-US convention, Articles XIII and XXIX B; Income Tax Act section 70, current to 2026-11-12
- Figures: sourced / derived / example counted in `content/figures/us-estate-tax-canadians.json` after classification (59 sourced, 15 derived, 5 example at classification time)
- 2027 basic exclusion: not published on the Form 706 instructions or the What's new page
- Unsure: units of a Canadian mutual fund trust are not given a situs sentence in the Form 706-NA instructions. The post says that, and does not treat them as US stock. The regulated-investment-company look-through applies only to deaths after 2004 and before 2012.
- Subsection 20 is not in this post. Article XXIX B paragraph 6 is a deduction from Canadian tax, not Form T2209. The Act's paragraph 20(11)(b) cross-reference is discussed only on the foreign-tax-credit post.
- Hero: yes. Snow-covered grey Canadian house, wooden door, no people, no text.

## foreign-tax-credit-canada

- Title: Foreign Tax Credit in Canada: Claiming Tax Paid Abroad (Form T2209)
- Family: core. Subcategory: taxes / investment-tax
- Words before Sources: 4,371
- Sources: CRA line 40500 (2025 tax year), Form T2209, Form T2036, Folio S5-F2-C1, Income Tax Act section 20 (current to 2026-11-12), line 11500, line 25600, line 23200 (read to confirm it does not name subsection 20(11) or 20(12)), RRSP page, What is a TFSA, Bank of Canada exchange-rates index (no rate copied), Finance Canada treaty for the Article X 15 per cent dividend sentence
- Figures: 60 sourced, 16 example, 10 derived at classification time
- The folio states the 15% property limit as 15% of gross income. Subsection 20(11)(b) says "15% of the amount referred to in paragraph 20(11)(a)." The post quotes both and labels the worked example as following the folio.
- Line 23200 for 2025 does not name subsection 20(11) or 20(12). The post does not assign those deductions to a line.
- Quebec's form was not opened. The post says Revenu Québec, not Form T2036.
- No Bank of Canada rate is printed. Curl got HTTP 403 on the exchange index; WebFetch returned the index (daily, monthly, annual averages).
- Hero: yes. Kitchen table, blank notebook, mug, Canadian loonie, toonie, and a silver maple-leaf coin. No documents.

## Open

- Checklist on the production build: every item PASS except item 3 (figures left `unverified` for the fresh checker) and item 14 (Lighthouse, manual). Item 20 is N/A. Logs: `build.log`, `build-preview.log`, `checklist-report.md`.
- canada.ca curl returned an empty body. Those pages were read with WebFetch and the text used is under `pages/`. IRS HTML for the nonresident page and the What's new page was also fetched with curl (HTTP 200); the `.txt` files keep the WebFetch rendering that was used to draft.
- Inbound Related lines were added on the withholding guide, the buying-US-stocks guide, the should-Canadians-sell guide, Form T1135, and the final-return guide.
