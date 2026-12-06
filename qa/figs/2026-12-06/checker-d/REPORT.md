# Independent source check, 2026-12-06 part d

Checker: cloud checker 2026-12-06 d (fresh, not the drafter).
Branch: `check-2026-12-06-d`. Posts touched: `us-estate-tax-canadians`, `foreign-tax-credit-canada`.
Every source under both posts' Sources lists was opened on December 6, 2026 (America/Toronto). IRS and Justice Laws HTML came back on curl (HTTP 200). canada.ca and the Bank of Canada index were read with headless Chrome (`/opt/google/chrome/chrome`); curl does not return a body for canada.ca, and a curl HEAD to the Bank of Canada index was HTTP 403. Page text and a `.url` file (URL, final URL, status, fetch time) are in `pages/`. No source was dead. No figure was fabricated.

Arithmetic was recomputed in `recheck.py` (not the drafter's `model.py`). `figures.mjs check --date 2026-12-06` passes for both slugs. Log: `figures-check.log`.

## us-estate-tax-canadians — PASS

| | |
|---|---|
| Sourced rows | 60, all match |
| Derived rows | 15, all match (`recheck.py`) |
| Example rows | 5, all match (labelled illustration) |
| Distinct sources | 6, all HTTP 200 today |
| Checklist | 17/20 PASS. Item 6 N/A (not a money page). Item 14 MANUAL (Lighthouse not run; the post adds no scripts). Item 20 N/A (family core). Items 2a and 4a PASS. No WARN. No FAIL. |
| Hero | PASS. 1024×1024, 297 KB, JPEG data in the `.png` name, IPTC `trainedAlgorithmicMedia` present. Snow-covered grey house, wooden door, no people, no text, no coins, no documents. Topic link is a Canadian house as the estate. |
| Reviewed date | Sources list, disclaimer, and every figures row say December 6, 2026 / `asOf` 2026-12-06. |

2026 basic exclusion **$15,000,000** and basic credit **$5,945,800** are on the Instructions for Form 706 (What's New list and the 2026 row of the basic-exclusion table) and the What's new estate and gift tax page (Working Families Tax Cuts Bill, signed July 4, 2025, amending section 2010(c)(3)). The 2025 row is **$13,990,000 / $5,541,800**. The basic-exclusion tables on both IRS pages stop at 2026. The instructions say later years will be in annual revenue procedures. The only "2027" on the Form 706 instructions is a sample bond maturity, not an exclusion. The post states these are 2026 figures and that the 2027 basic exclusion is not published.

Table A row over $1,000,000 prints tax of $345,800 and 40% on the excess. The $60,000 row prints tax of $13,000, the same dollar amount as the nonresident unified credit. Filing threshold $60,000 is on the nonresident page and the Form 706-NA instructions; only the nonresident page says it is not indexed for inflation.

### Mismatches fixed

1. The takeaway said the Form 706-NA instructions say the $60,000 threshold is not indexed. That sentence is on the nonresident page. The takeaway now attributes each fact to the page that prints it.
2. "The $60,000 figure is also the amount sheltered by the credit" was an inference. Replaced with the Table A fact: tax of $13,000 on a taxable amount of $60,000. The unified-credit line is quoted as the smaller of the line 6 amount or the maximum unified credit, which is what the instructions say.
3. "A pro-rata credit larger than the US estate tax does not produce a refund" was stronger than the page. Narrowed to: the credit is the smaller of the line 6 amount and the maximum, so it does not reduce that amount below zero. The instructions do describe overpayment direct deposit for other reasons.
4. "They do not look through" Canadian corporate shares was too absolute. The general stock rule does not look through. The same instructions, section 2107(b), can treat an expatriate subject to section 877(b) as owning a share of US property inside a foreign corporation. The post now says that, including in the situs table and the ETF answer. Units of a Canadian mutual fund trust are still described as not covered by the stock sentence. The instructions do not use "ETF" or "mutual fund trust."
5. The small-estate takeaway said the relief was only on US securities. The instructions say "U.S. securities or certain other U.S. situs property." The takeaway now says both. Article XIII and Article XXIX B paragraph 8 were read on the Finance Canada consolidation: a US house stays taxable; a portfolio share that is not a US real property interest does not.
6. "So the same US tax is not relieved twice" was stronger than Article XXIX B paragraph 6, which says the deduction takes the Article XXIV income-tax deduction into account. The gloss was removed.
7. Subsection 70(6) proceeds for depreciable property are the lesser of capital cost and cost amount for depreciable property of a prescribed class. The post now says "of a prescribed class," and it no longer says the gain is "deferred, not erased." It says paragraphs 70(5)(a) and 70(5)(b) do not apply when the subsection's conditions are met. Section 70 is current to 2026-11-12.
8. "The same sentence covers a deposit in a foreign branch of a US bank" now says "the same rule." The instructions list that deposit as its own bullet under the deposit rule.

Derived illustration, recomputed: $5,000,000 / $20,000,000 × $5,945,800 = $1,486,450. Table A tax = $345,800 + 40% × $4,000,000 = $1,945,800. Tax after the treaty credit = $459,350. Tax with only the $13,000 credit = $1,932,800. The $1,945,800 figure is also the 2011 basic credit in the historical table, because that year's exclusion was $5,000,000. The post uses it as the Table A tax on the illustration, and the figures note says so.

Treaty checks that matched and were left in place: Article XXIX B paragraphs 2, 3, 4 (irrevocable waiver), 6 (including the $1.2 million branch and the March 17, 1995 situs sentence), and 8; Article XIII paragraphs 1, 3(a), 4, and 5 (permanent establishment and former residents).

Dead links: none.

## foreign-tax-credit-canada — PASS

| | |
|---|---|
| Sourced rows | 62, all match |
| Derived rows | 10, all match (`recheck.py`) |
| Example rows | 17, all match (labelled illustrations) |
| Distinct sources | 12, all HTTP 200 today |
| Checklist | 17/20 PASS. Item 6 N/A. Item 14 MANUAL (Lighthouse). Item 20 N/A. Items 2a and 4a PASS. No WARN. No FAIL. |
| Hero | PASS. 1024×1024, 173 KB, JPEG data in the `.png` name, IPTC `trainedAlgorithmicMedia` present. Kitchen table, blank notebook, mug, and three Canadian coins (loonie, toonie, silver maple leaf). Mint lettering on the coins is what makes them read as Canadian. No banknotes, no documents, no screens. |
| Reviewed date | Sources list, disclaimer, and every figures row say December 6, 2026 / `asOf` 2026-12-06. |

### Mismatches fixed

1. Article X was cited but the Finance Canada consolidation was not in the Sources list and was not linked. It is now linked on the sentence and listed under Sources. The sentence now quotes the article: 5 percent of the gross amount if the beneficial owner is a company owning at least 10 per cent of the voting stock, and 15 per cent of the gross amount in all other cases, subject to the rest of the article (permanent establishment and limitation on benefits). The old "many portfolio dividends" hedge is gone because the article states the two rates.
2. Subsection 20(11)(b) says "15% of the amount referred to in paragraph 20(11)(a)." Paragraph (a) is the foreign tax paid to the government of a country other than Canada in respect of an amount included in computing income from the property. It is the tax, not the income. The post now says that. Folio S5-F2-C1 paragraph 1.22 describes the deductible excess as tax above 15% of gross income under the Act, and says that excess is left out of non-business-income tax whether or not it is deducted. The worked example is still labelled as following the folio, not as a claim that paragraph (b) uses the word income. Act current to 2026-11-12.
3. "So that the withholding never arises" was stronger than any source on this page. The sentence now only points at the withholding guide.
4. The 50% Social Security conditions for a deceased person are three, and they are on line 25600. The post now states them: spouse or common-law partner immediately before death; the deceased was a resident of Canada receiving benefits under paragraph 5 of Article XVIII continuously from before January 1, 1996, until death; the survivor has been a resident of Canada receiving benefits continuously from the death through 2025. "Benefits paid to your children are their income" is on line 11500, and the post now says so. "Certificate of residency" is the page's "certification of residency."
5. Folio paragraph 1.69 says TFSA and RRSP income, and foreign tax on qualifying investments in those accounts, is not counted for the foreign tax credit. A sentence now quotes that. The account table still uses the RRSP page ("usually exempt from tax as long as the funds remain in the plan") and the TFSA page ("interest, dividends or capital gains ... generally tax-free, even when withdrawn").
6. The 15% and subsection 11 figures in the Article X paragraph had been given the treaty URL because that link is first in the block. The folio's 15% rows now point at the folio. The subsection 20(11) rows point at the Act. The treaty's 5 percent, 10 per cent, and 15 per cent point at the treaty.

Line 23200 for the 2025 return was read in full. It does not name subsection 20(11) or 20(12). The post does not assign those deductions to a line.

Line 40500 is marked tax year 2025. It says line 12 of Form T2209 goes to line 40500, "whichever amount is less," Form T2036 outside Quebec, Revenu Québec for a Quebec resident, the twelve Form 428 names without a line number on each form, Bank of Canada day-of-receipt or average annual rate, and the line 25600 treaty-exempt exclusion. Form T2209's current fillable file is `t2209-fill-25e.pdf`, with previous years listed from 2024 down. Form T2036's current file is `t2036-fill-25e.pdf`. The folio's non-business fraction is FNBI / WI(1) × CTOP(a), the lesser of that and the foreign non-business tax. Business-income tax is the least of three amounts. The paragraphs that draw the carry contrast (1.24 and 1.77) do not print the number of years; paragraph 1.98 later prints ten back and three forward. The post does not invent a carry period.

Derived illustrations, recomputed: 15% of $10,000 = $1,500; $2,500 − $1,500 = $1,000; $10,000 / $100,000 × $8,000 = $800; lesser of $1,400 and $800 = $800; unused $600.

No Bank of Canada rate is printed. The index, read today, publishes daily, monthly, and annual average rates.

Dead links: none.

## Could not verify

- Lighthouse / Core Web Vitals (checklist item 14) was not run. Both posts add no scripts beyond the template.
- Quebec's foreign-tax-credit form was not opened. The post says Revenu Québec and does not name a Quebec form. That matches line 40500.
- The 2027 US basic exclusion is not on the pages read. The post says it is not published. That is the published position, not a gap in the check.
- Form 706-NA's "line 6 amount" is quoted as the instructions write it. The instructions do not, in the unified-credit paragraph, define line 6 in words. The post no longer calls that amount "the tax."

## Logs

- `figures-check.log`, `recheck.py` output inside it
- `build-preview.log` (exit 0)
- `sisters.log` (four sister sites; the checklist compared 1972 URLs)
- `checklist.log`, `checklist-report.md`
- `build.log`
