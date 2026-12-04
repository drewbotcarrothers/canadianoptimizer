# Independent source check, 2026-12-04 part d

Checker: cloud checker 2026-12-04 d (fresh, not the drafter). Sources re-read 2026-12-04 (America/Toronto) with headless Chrome. Page text and `.url` files (URL, final URL, HTTP status, fetch time) are in `pages/`. Derived arithmetic is in `recheck.py` (not the drafter's `model.py`).

No dead links. Every figures row is `verify.status: match`, `checkedOn: 2026-12-04`, `asOf: 2026-12-04`. `figures.mjs check --date 2026-12-04` passes for both slugs. The 20-item checklist has no FAIL. Item 14 is MANUAL (Lighthouse was not run). Items 6 and 20 are N/A.

## donating-securities-capital-gains-canada — PASS

| | |
|---|---|
| Rows | 118 sourced, 29 derived, 14 example (161). All 161 match. |
| Sources re-read | 12 pages in the Sources list, all HTTP 200, plus the 2025 T1170 standard-print PDF linked from the form page. Figure rows cite 8 of those URLs. The which-donations page, the line 34900 hub, and the T1170 form page are cited in prose; their claims are not separate numeric rows (form numbers and line numbers are skipped by the extractor). |
| Checklist | 18/20 PASS. Item 6 N/A (not a money page). Item 14 MANUAL (Lighthouse). Item 20 N/A (family core). No WARN. No FAIL. Words before Sources: 4,643. |
| Hero | PASS. 1024×1024, 182 KB, JPEG data in the `.png`, IPTC `trainedAlgorithmicMedia` present. Full-size view: winter Canadian kitchen, closed blank envelope, wooden spoons, small cedar. No text, logos, money, coins, or people. OCR returned only noise. Topic link is a gift (the blank envelope), not a brokerage screen. |
| Length | 4,643 words before Sources, above the 2,200–3,000 aim. The extra length is the statute formula, the 2025-versus-2026 rate reconciliation, and the worked comparison. Flagged. Not cut: those passages are the sourced claims, not filler statistics. Item 18 is a 2,000-word floor and it passes. |

### 14 percent chain (drafter flag)

Confirmed, and the attribution was corrected where a row pointed at the wrong page.

- The 2025 how-much page (tax year 2025, page date 2026-07-06) prints federal donation rates of 14.5 percent, 29 percent, and 33 percent. It does not print a 2026 donation table.
- The 2025 brackets page (page date 2026-06-25) taxes $0 to $57,375 at 14.5 percent, and its footnote says the federal rate decreased from 15 percent to 14 percent on July 1, 2025, making the 2025 rate 14.5 percent.
- Subsection 118.1(3) applies the appropriate percentage to the lesser of $200 and total gifts, sets E at 29 percent, and uses the highest individual percentage only on the top-bracket slice.
- Section 248 defines the appropriate percentage as the lowest percentage in subsection 117(2).
- Subsection 117(2), current to 2026-11-12, states that lowest rate as 14 percent and 33 percent on taxable income over $253,414. The dollars in that consolidated sentence are not the 2026 indexed thresholds.
- The 2026 brackets page (page date 2026-06-25) taxes $0 to $58,523 at 14 percent and income over $258,482 at 33 percent.
- The post uses 14.5 percent for a 2025 gift's first $200 because the donation page prints it. It uses 14 percent only for a 2026 gift's first $200, as that appropriate percentage, and it says this is not a full 2026 credit table.

### 100 percent ceiling (drafter flag)

The post does not claim a 100 percent of net income ceiling for an ordinary securities gift. The how-much page does print two 100 percent sentences: certain gifts of capital property "under certain circumstances," and the year of death plus the preceding year. Guide P113 is where that page sends the capital-property detail. P113 was not fetched. The post says so. In section 118.1, variable B of the 0.75A + 0.25(B+C+D−E) ceiling is a portion of the taxable capital gain. Paragraph 38(a.1) sets that taxable capital gain to zero, so B contributes nothing. The practical cap, if C, D, and E are also zero, is 75 percent of income.

### Mismatches found and fixed

No published figure was wrong. These were attribution or wording problems:

- The sentence that subsection 117(2) states 14 percent and 33 percent over $253,414 had those three figures pointed at the CRA bracket pages. Re-pointed to section 117. The 2026 page's top threshold is $258,482, not $253,414.
- In the sentence that lists the 2025 bracket rates, 14.5 percent and 29 percent were pointed at the donation page. Re-pointed to the 2025 brackets page. The donation page prints those percentages as credit rates, not as the rates on those income bands.
- The FAQ said the consolidated Act "shows a mid-year story only through the CRA's 2025 footnote." Rewritten: subsection 117(2) prints 14 percent; the July 1, 2025 blend is the 2025 brackets footnote.
- "The year-of-death rule is the 100 percent rule the how-much page actually prints" was too narrow. The page also prints the capital-property 100 percent sentence. The post now says both, and still tells the reader not to treat an ETF gift as a 100 percent claim.
- Paragraph 38(a.3) was described as if it capped the capital gain at the two amounts on the CRA page. The statute caps the taxable capital gain at the lesser of the taxable capital gain otherwise determined and one-half of the excess. The CRA page restates that limit at the capital-gain level. The post now says both.
- Qualified donees: "registered municipalities" is "registered municipalities in Canada" on the which-donations page, and that page says the United Nations, the federal government, and provinces and territories "automatically qualify" even though they are not on the list. The post now uses that wording.
- "A gift is claimed for the year it is made" was stronger than the how-much page, which allows a carryforward and does not publish a settlement-date rule. Narrowed.
- The sentence that alternative minimum tax "can still apply" was not on the pages read. Removed. The post states no minimum-tax percentage.
- Derived rows were recomputed independently: gain $18,000, taxable half $9,000, income with the gain $79,000, first tier $29, amount above $200 is $29,800, credit on that slice $8,642, federal credit $8,671, tax on the gain at 20.5 percent $1,845, sell-path net $6,826, 75 percent of $80,000 is $60,000, 2026 first tier $28. All exact, no rounding gap. The $12,000, $30,000, $70,000, and $80,000 inputs are labelled examples. The ballet $1,000 / $50 / $150 / $850 figures are the CRA's own example on the how-much page.

### Hero

PASS, as above.

### Not verified, and why it does not fail the post

- Guide P113 was not opened. The post says it was not re-read and does not apply P113's capital-property increase to the illustration.
- Lighthouse was not run (checklist item 14).
- No broker settlement timetable is on the pages read. The post does not invent one.
- The 2025 T1170 PDF's first page was read. It is the 2025 form ("donated ... in 2025") and it states a 50 percent inclusion rate for the portion that is not zero-rated, which matches section 38's one-half. The post does not retype form columns.

## property-flipping-rule-canada — PASS

| | |
|---|---|
| Rows | 59 sourced, 0 derived, 11 example (70). All 70 match. |
| Sources re-read | 6 pages in the Sources list, all HTTP 200. Figure rows cite 4 of them. The tax-effects page and the report-your-real-estate-income page were read for the prose claims (assignment GST/HST including the deposit, the four examples, the audit factors, reporting from 2016, and GST/HST on a new or substantially renovated house). |
| Checklist | 18/20 PASS. Item 6 N/A. Item 14 MANUAL. Item 20 N/A. No WARN. No FAIL. Words before Sources: 3,577. |
| Hero | PASS. 1024×1024, 326 KB, JPEG data in the `.png`, IPTC `trainedAlgorithmicMedia` present. Full-size view: red-brick house, snow, plain cardboard box, bicycle, no house number, no people, no text. OCR returned only noise. The scene is a Canadian house being left, which matches a short hold and a move. |
| Length | 3,577 words before Sources, above the 3,000-word aim. The extra length is the life-event table (the CRA list plus the Act's 40-kilometre test). Flagged. Not cut. Item 18 passes. |

### Assignment wording (drafter flag)

Confirmed. The flipping-rule page (page date 2024-10-21) still says, in question 4, that the 2022 Fall Economic Statement proposed extending the deeming rule to assignment sales. Question 3 already describes the 12-month clock resetting once a buyer who holds a right secures ownership. Subsection 12(13), current to 2026-11-12, already defines flipped property to include a right to acquire a housing unit located in Canada, held for less than 365 consecutive days. The post reports the FAQ's "proposed" and the Act's definition as two different texts. That is accurate.

### GI-120 and T2125 (drafter flag)

GST/HST Info Sheet GI-120 (sheet dated July 2011, page date 2022-07-07) says that effective May 7, 2022, all assignment sales of newly constructed or substantially renovated residential housing are taxable, that the sheet has not been rewritten, and that readers should see Notice 323. It does not print one national GST/HST rate. It points to the GST/HST calculator. The post does not invent a rate. A 50 percent figure on that sheet is an illustration of a price increase in 2011, not a tax rate, and the post does not use it.

The flipping-rule page, the tax-effects page, and the reporting page do not name a line on Form T2125. The post does not name one.

The tax-effects page says an assignment of a new build that is not yet occupied is subject to GST/HST on the total amount received, including any deposit. The reporting page says the sale of a newly constructed or substantially renovated house is taxable for GST/HST regardless of motive. The post does not extend that sentence to every resale.

### Other wording narrowed

- "There is no principal residence exemption on a right you never occupied as a residence" was stronger than the flipping-rule page. Replaced with the page's own statement: profit from property flipping, which includes reselling the rights to purchase, does not qualify for the exemption.
- "Even if you never moved in" became "whether or not you moved in." The 365-day test on the page is consecutive days of ownership.
- The 800-day illustration now uses the tax-effects page's own phrase, "always to buy, improve, and sell for a profit," instead of "always to sell for a profit."
- The FAQ heading now calls the 200-day hold the illustration's hold.

The nine life events match the CRA page, including the 90-day separation. Subsection 12(13) lists the same events and tells the reader to apply "eligible relocation" without the requirements that the new work location and the new residence be in Canada. Section 248 still requires the new work location to be at least 40 kilometres farther from the old residence than from the new residence. The FAQ does not print that 40-kilometre test. The post says that.

### Hero

PASS, as above.

### Not verified

- Lighthouse (item 14).
- Notice 323 was not opened. GI-120 names it, and the post only says the sheet points there. No rate was taken from it.

## Fetch

All 17 HTML sources returned HTTP 200 on 2026-12-04. The T1170 PDF `t1170-25e.pdf` also returned HTTP 200. None were empty shells. Page dates on the pages match the Sources lines (how-much 2026-07-06, which-donations 2026-07-07, line 34900 2026-07-06, capital-gains gifts 2026-01-20, both bracket pages 2026-06-25, flipping rule 2024-10-21, tax effects 2025-09-04, report real estate 2024-04-26, GI-120 2022-07-07). Each Act section says current to 2026-11-12.

## Builds

`npm run build:preview` exited 0. `node scripts/content/sisters.mjs` exited 0 (1,969 sister URLs). Checklist report: `checklist-report.md`. Production `npm run build` exited 0 (`build.log`).
