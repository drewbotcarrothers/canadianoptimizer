# Independent source check, 2026-12-14 part a

Checker: cloud checker 2026-12-14 b (fresh, not the drafter). Pages opened with headless Chrome on 2026-12-14. Text, HTTP status, and fetch time are under `pages/`. Arithmetic is in `recheck.py` (not the drafter's model).

Both posts stay in Taxes, subcategory **Life Events & Estates** (`life-events-estates`). That hub is the better fit: the U.S.-citizen page is the filing map for someone living in Canada, and the cottage page is death, a spouse rollover, a gift, and Ontario estate administration tax. Investment & Capital Gains Tax is the sale-year and inclusion-rate hub; those mechanics stay on the pages already linked. Ebook CTA: `/ebooks/tax-guide/` (live product).

Listed sources all returned HTTP 200 today. Two pages the drafter could not open are still blocked and are not in either Sources list. See Dead links.

## us-citizen-living-in-canada-taxes — PASS

- Figures: 85 sourced, 0 derived, 0 example. **85/85 match.** No unclassified rows. `figures.mjs check` PASS.
- Distinct sources: 16 links in the Sources list (12 of those URLs carry a logged figure; the foreign-tax-credit, streamlined-overview, residency, and treaty pages are cited for rules that did not extract as a number).
- Checklist: 17 PASS, item 6 N/A (not a money page), item 14 MANUAL (Lighthouse not run; the post adds no scripts), item 20 N/A (family `core`). 2a PASS, 4a PASS. 6a recorded in the brief as not a money page; the script does not emit 6a when item 6 is N/A. No FAIL.
- Hero: PASS. Two snow-covered brick houses on a Canadian lane. 1024×1024, 262 KB, IPTC `trainedAlgorithmicMedia`. No text, coins, banknotes, logos, or people.
- Review dates: Sources say reviewed December 14, 2026. Every sourced row has `asOf` 2026-12-14.

### What was wrong, and the fix

The relief-procedure sentence (net worth under $2 million, aggregate tax of $25,000 or less) was pointed at the expatriation-tax page. That page prints the covered-expatriate tests ($206,000 and $890,000 for 2025, net worth of $2 million or more). It does not print the $25,000 aggregate. Both figures were re-pointed to the relief-procedures page, which states them. The post's words did not change.

Treaty paragraph 13 was narrowed by one clause the paragraph actually contains: the U.S. deduction or exclusion applies only to the extent the contributions or benefits qualify for tax relief in Canada.

### Confirmed on the pages today

- Figuring page (last reviewed 14-Mar-2026): exclusion $126,500 (2024 example), $130,000 (2025), $132,900 (2026), and $260,000 together for 2025. Partial-year divisor 365, or 366 in a leap year.
- Exclusion overview (12-Jun-2026): the parenthetical list still ends at $120,000 for 2023. Physical presence is 330 full days in 12 consecutive months. Self-employment tax is not reduced by the exclusion.
- FBAR: more than $10,000 at any time; due April 15, automatic extension to October 15, no request required.
- Form 8938: U.S.-resident tests $50,000 / $75,000 and $100,000 / $150,000; living-abroad tests $200,000 / $300,000 and $400,000 / $600,000; 330 days or bona fide residence for the whole year. No Form 8938 if no income-tax return is required.
- Streamlined foreign: no U.S. abode and 330 full days in any one of the last three years; both spouses on a joint return. Domestic page: Title 26 miscellaneous offshore penalty of 5 percent. The 5 percent figure is not on the foreign page.
- Expatriation page (04-Oct-2026): $206,000 and $890,000 for 2025 only. No 2026 average-tax amount and no 2026 mark-to-market exclusion. Net worth test $2 million. Form 8854 penalty $10,000 may be imposed. Covered-expatriate rules from June 17, 2008.
- Relief page (01-Sep-2026): after March 18, 2010; net worth under $2 million; aggregate tax $25,000 or less. The page states the Department of State certificate-of-loss fee as $2,350 and says it cannot be waived.
- CRA dates: 2025 return filing April 30, 2026, self-employed filing June 15, 2026, payment April 30, 2026.
- T1135: cost over $100,000; Part A more than $100,000 but less than $250,000 throughout the year; Part B $250,000 or more at any time.
- Folio S5-F1-C1: worldwide income; sojourner rule 183 days. Residency page: the significant and secondary ties the post lists.
- Finance Canada consolidated convention: Article XXIX(2)(a) saving clause, the ten-year former-citizen rule, and pensions paragraph 13, including the Canadian tax-relief limit added above.
- Citizens-abroad page (20-Oct-2026): April 15 to June 15 automatic extension, Form 4868 to October 15, Form 3520 gift threshold more than $100,000, RRSP/RRIF relief under Revenue Procedure 2014-55, proposed-regulation reliance for tax years ending after May 8, 2024. The page does not name a TFSA, an RESP, or an FHSA.

## cottage-tax-succession-canada — PASS

- Figures: 52 sourced, 0 derived, 42 example. **52/52 sourced match. 42/42 example match.** `figures.mjs check` PASS.
- Distinct sources: 7 links in the Sources list (5 of those URLs carry a logged figure; the definitions page and the income-after-death page are cited for "one-half" and for a deemed disposition, which the extractor does not pick up as a digit).
- Checklist: same pattern as the other post. 17 PASS, item 6 N/A, item 14 MANUAL, item 20 N/A. 2a PASS, 4a PASS. Closest 5-gram overlap is 8.9% with `principal-residence-exemption-canada` (under the 30% fail line). No FAIL.
- Hero: PASS. A wooden lake cottage, dock, and canoe on a rocky shore. 1024×1024, 323 KB, IPTC `trainedAlgorithmicMedia`. No text, coins, banknotes, logos, or people.
- Review dates: Sources say reviewed December 14, 2026. Sourced rows have `asOf` 2026-12-14. Example rows have no as-of date, which the figures check allows.

### What was wrong, and the fix

1. Family unit. The post said a child "not in a partnership and under 18." Folio ¶2.13 also excludes a child who was married, or 18 or older, during the year. The sentence now uses that exception.
2. Capital cost allowance under a subsection 45(2) election. "Cannot claim" was stronger than the folio. The sentence now says the folio says CCA should not be claimed, and that claiming it rescinds the election on the first day of that year (¶2.48).
3. A short rental. The folio's practice (¶2.59) needs three conditions: the income-producing use is ancillary to use as a residence, no structural change, and no CCA. The post now says all three.
4. Rounding. The Ontario page says the estate value is "rounded up to the nearest thousand." The post said "the next thousand." It now uses the page's words.
5. Six Ontario figures in the FAQ (January 1, 2020, $50,000, $15, $1,000, and the page's own $240,000 / $2,850 worked estate) had been tagged `example` because that paragraph also says "illustration." They are the Ontario page's published rule and its own example. They are now `sourced` to `https://www.ontario.ca/page/estate-administration-tax`.
6. The new family-unit "18" and the new "2.48" were extracted after the wording edits and stamped sourced to Folio S1-F3-C2.

### Illustration, recomputed in recheck.py

City home: 18 tax years, example gain $360,000. Cottage: the last 8 of those years, example gain $240,000. Resident in the acquisition year, so B = 1 + years designated. Reduction = A × (B / C). A negative result is zero, as the folio's section 257 example says.

| Designation | City left | Cottage left | Total | Half (2025 rate) |
|---|---:|---:|---:|---:|
| City all 18 (B 19 / C 18); cottage none | $0 (19/18 × $360,000 = $380,000) | $240,000 | $240,000 | $120,000 |
| City first 10 (B 11); cottage all 8 (B 9 / C 8) | $140,000 | $0 (9/8 × $240,000 = $270,000) | $140,000 | $70,000 |
| City 14 (B 15); cottage 4 (B 5 / C 8) | $60,000 | $90,000 | $150,000 | $75,000 |

One year off the city home is $20,000 of the example gain. One year onto the cottage, once the extra year is already inside B, is $30,000. The post labels the table an illustration. These dollars are not a CRA statistic.

Ontario's own worked estate, quoted separately: ($240,000 − $50,000) / $1,000 × $15 = $2,850. That is the page's example, not this table.

### Confirmed on the pages today

- Folio S1-F3-C2: one property per family unit after 1981; formula A × (B ÷ C) at ¶2.20; extra year in B only with Canadian residence in the acquisition year; before October 3, 2016 the extra year did not need that residence; acquisition date the later of December 31, 1971 and the last acquisition; variable D only if acquired before February 23, 1994 and Form T664 or T664 (Seniors) was filed; land of one-half hectare; ¶2.48 and ¶2.54 fair-market-value change in use; four tax years; partial change and the March 19, 2019 election; ¶2.69 lists the spouse, former spouse, and qualifying trusts for subsections 73(1) and 70(6), not a child; the folio's own example uses proceeds equal to cost for a subsection 70(6) spousal trust. A gift's acquisition date is when the recipient obtains a right to possess the property. That sentence does not state the donor's proceeds.
- Principal residence page: a cottage is a housing unit; one home per family for 1982 and later years; Form T2091(IND) for most individuals; Form T1255 for the legal representative (executor, administrator, or liquidator in Quebec); a loss on a home is not allowed; a housing unit held less than 365 consecutive days can be flipped property, and the page lists the life events.
- Line 12700 definitions: generally the inclusion rate for 2025 is 1/2. No 2026 rate on that page.
- Capital losses table: from 2001 to 2025, 1/2 (50%). The two-thirds line is 1988 and 1989. The three-quarters line is 1990 to 1999.
- Income after a death: taxable capital gains on property deemed disposed of even if not sold. That sentence does not print proceeds or "fair market value."
- Prime Minister's release, March 21, 2025: the government will cancel the proposed inclusion-rate hike. It does not print the remaining fraction or a 2026 rate. It does print a lifetime capital gains exemption limit of $1,250,000 for small business shares and farming and fishing property, with legislation to follow. A cottage is not that exemption.
- Ontario estate administration tax: from January 1, 2020, no tax at $50,000 or less; an Estate Information Return is still due within 180 days. Over $50,000, the page's sentence is $15 per $1,000 of the value of the estate, and its worked example charges $0 on the first $50,000 and $15 per $1,000 on the remaining $190,000, which is $2,850. Values are fair market value at death. The pre-2020 schedule is $5 per $1,000 on the first $50,000 and $15 per $1,000 above that, with no tax at $1,000 or less. A certificate limited to one will, and a resealing or ancillary certificate, limit which assets are counted.

## Dead links

Not in either Sources list. Both posts already say these fetches failed, and neither post quotes a figure from them.

| URL | Status | What came back |
|---|---|---|
| `https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-38.html` | 403 | Browser-validation interstitial, not the Act |
| `https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-69.html` | 403 | Same |
| `https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-70.html` | 403 | Same |
| `https://travel.state.gov/content/travel/en/passports/how-apply/fees.html` | 403 | Cloudflare bot check, not a fee schedule |

Section 70(5)'s fair-market-value deemed disposition at death is still not quoted. The cottage post does not supply that rule. The $2,350 fee is only what the IRS relief page attributes to the State Department.

Every URL under the two Sources lists returned HTTP 200 with a real body. Saved under `pages/` with a `.url` file (URL, status, final URL, fetch time).

## Checklist

Both posts: **17/20 PASS**, plus 2a and 4a PASS.

| Item | Result | Why it is not PASS |
|---|---|---|
| 6 | N/A | Not a money page (`family core`, `money: false`). No offers. |
| 14 | MANUAL | Lighthouse is not run by the checklist. The posts add no scripts or embeds beyond the template. |
| 20 | N/A | Family `core` is not a programmatic family. |
| 6a | Recorded, not emitted | The script skips 6a when item 6 is N/A. The brief records pass, by `cloud checker 2026-12-14 b (fresh)`, on 2026-12-14: not a money page. |

No WARN. No FAIL. Sister check ran (`sisters.log`: 1,606 URLs). `npm run build:preview` and `npm run build` both exited 0. Logs: `build-preview.log`, `build.log`, `checklist.log`, `checklist-report.md`, `figures-us.txt`, `figures-cottage.txt`.

## Could not verify

- The text of Income Tax Act sections 38, 69, and 70. Justice Laws returned a 403 validation page.
- A State Department fee page for the $2,350 certificate-of-loss charge. travel.state.gov returned a 403. The IRS relief page still states that figure.
- A 2026 capital-gains inclusion rate. The CRA pages print one-half for 2025 and stop the one-half row at 2025. The post does not invent a 2026 rate.
- A 2026 covered-expatriate average-tax amount or mark-to-market exclusion. The expatriation page prints 2025 and says to use the Form 8854 instructions for other years. The post does not invent 2026 amounts.
- Core Web Vitals (checklist item 14).
