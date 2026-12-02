# Independent source check, 2026-12-02 part A

Checker: cloud checker 2026-12-02 a (fresh, not the drafter). Sources were opened on 2026-12-02 with Playwright (canada.ca and Justice Laws) and saved under `pages/` with a `.url` file (requested URL, final URL, HTTP status, UTC fetch time). Derived amounts were recomputed in `recheck.py`. That script does not import the drafter's `model.py`.

No Sources URL returned a non-200 status. `account-individuals.html` answered 200 and redirected to `cra-login-services.html`; the capital-loss post now cites the final page. The T1A fillable PDF (`t1a-25e.pdf`) failed to download (`curl` HTTP/2 `INTERNAL_ERROR`). The Form T1A HTML page returned 200 and is the page cited. No claim depends on the unread PDF.

## capital-loss-carryforward-canada

**Verdict: PASS**

| | |
|---|---|
| Rows | 91: sourced 61, derived 10, example 20. All 91 match. |
| Distinct sources in the Sources list | 12 |
| Checklist | 18 PASS, item 14 MANUAL, items 6 and 20 N/A. Agent 2a and 4a PASS. 6a recorded in the brief and not scored (not a money page). No FAIL, no WARN. |
| Words before Sources | 3,996 (above the 2,200–3,000 aim) |
| Hero | PASS |
| Dead links | none |

### What was wrong, and the fix

- The highlight said a capital loss shrinks a gain by "only the allowable half." The CRA inclusion table is one-half for 2025, but two-thirds for 1988–1989 and three-quarters for 1990–1999. The highlight now says "allowable portion." The next paragraph still states the 2025 one-half rate.
- "Two kinds of property never produce a usable capital loss" and "a loss on personal-use property is not allowed" are stronger than the capital-losses page, which says special rules apply to depreciable property and personal-use property and does not spell them out. The post now says that.
- "You do not multiply it by one-half a second time, unless the rates differ" read as a second halving. The adjustment is section 111's A × B/C. The sentence now says that.
- "A net capital loss does not go to line 12700 as a negative" is not printed on the Schedule 3 page. The post now says a taxable capital gain is reported on line 12700, and a net capital loss is carried back on Form T1A or claimed later on line 25300.
- "File Form T1A with the 2025 return, or send it on its own" is not in the net-capital-loss paragraph. "Send one separately" is in the ABIL paragraph. The net-capital-loss sentence now keeps only the printed instruction: do not file an amended return for the year that receives the loss.
- "The deduction cannot exceed the taxable capital gains" omitted the pre-1986 amount the line 25300 page allows against other income. The sentence now points at that exception.
- A sentence about a purchase inside a registered plan was not on the capital-losses page. It was removed.
- "A denied superficial loss never becomes a net capital loss" was narrowed to the page's rule: a superficial loss cannot be deducted in the year.
- The note that lists the corporation, the shares or debt, and the insolvency date is on the lines 21699 and 21700 page, not the capital-losses page. The post now attributes the chart to the capital-losses page and the note to the lines page.
- The "15 percent" inside the July 1, 2025 footnote was sourced to the all-years brackets page. That footnote is on the 2025 rates page. `sourceUrl` now points there. The 15 percent rates for 2022, 2023, and 2024 remain sourced to the all-years page.
- "The consolidated Act read on December 2, 2026" was sourced to the CRA sign-in page. It now points at section 38. The date is the day this check re-read the statute. The page itself prints "Act current to 2026-11-12."
- The sign-in link was the old `account-individuals.html` URL, which redirects to `cra-login-services.html`. The post cites the final page. That page describes registration and multi-factor authentication and does not print a loss balance.

### Confirmed, including the drafter's flags

- CRA capital-losses inclusion table, read today: before May 23, 1985, 1/2; after May 22, 1985 and before 1988, 1/2; 1988 and 1989, 2/3 (66.6667%); 1990 to 1999, 3/4 (75%); 2000, the Schedule 3 line 16 rate; 2001 to 2025, 1/2 (50%). The table stops at 2025. There is no 2026 row.
- Section 38, consolidation current to 2026-11-12 and last amended 2026-06-18, still says an allowable capital loss is 1/2 of the capital loss. The page does not replace that with two-thirds. The post says the 2026 illustration is not resized for that reason, and the FAQ says the page does not invent a 2026 rate beyond that statute text. That is as far as the statute page goes.
- Line 25300: "Your available losses are usually shown on your notice of assessment or reassessment." The post says the same thing. It does not describe a My Account screen.
- Section 111(1)(b) is net capital losses of preceding years and the three following years. Subsection 111(1.1) is A × B/C, plus the least of $2,000, the pre-1986 balance, and the portion of the claim not needed to absorb taxable capital gains. Subsection 111(2), "Year of death," rewrites both for the year of death and the year before it, drops the $2,000 cap, and subtracts capital gains deductions under sections 110.6, 110.61, and 110.62. The post tracks that text.
- Federal brackets read today: 2025, 14.5% on $0 to $57,375, with the footnote that the rate fell from 15% to 14% on July 1, 2025; 2026, 14% on $0 to $58,523; 2022, 15% to $50,197; 2023, 15% to $53,359; 2024, 15% to $55,867.
- Independent arithmetic, all match: $10,000 × 14.5% = $1,450; × 15% = $1,500; × 14% = $1,400; $6,000 × (1/2) / (3/4) = $4,000. The $225 / $450 / $375 / $750 / $150 figures are the CRA page's own 2025 example.
- The CRA worked example ($225, $450, $375, $750, $150) is labelled "Example" on the capital-losses page. The post calls them the page's worked figures for 2025. The $20,000 / $10,000 table is inside an `example-calculation` block captioned as an illustration.

### Length

3,996 words before Sources, over the 2,200–3,000 aim. The extra length is the inclusion-rate table, section 111, the death rewrite, the superficial-loss list, and the ABIL carry. I did not find a paragraph that repeats a rule without adding a condition. The FAQ restates the same rules in short answers, which is the format. I did not cut sourced rules to hit the aim.

### Hero

PASS. `public/images/blog/capital-loss-carryforward-canada.png` is 1024×1024, 165,777 bytes, JPEG data under the `.png` name, IPTC `DigitalSourceType` `trainedAlgorithmicMedia`. Full-size view: a blank laptop screen, a closed blank notebook, keys, and a mug on a wooden table, with a snowy residential street through the window. No readable text, logos, documents, banknotes, or coins. Tesseract returned character noise, not words. Topic link is a tax-prep desk in a Canadian winter.

## principal-residence-exemption-canada

**Verdict: PASS**

| | |
|---|---|
| Rows | 105: sourced 60, derived 31, example 14. All 105 match. |
| Distinct sources in the Sources list | 10 |
| Checklist | 18 PASS, item 14 MANUAL, items 6 and 20 N/A. Agent 2a and 4a PASS. 6a recorded in the brief and not scored (not a money page). No FAIL, no WARN. |
| Words before Sources | 4,400 (above the 2,200–3,000 aim) |
| Hero | PASS |
| Dead links | none |

### What was wrong, and the fix

- The principal residence page says a late designation may be accepted and a penalty may apply, and it does not print the amount. Folio paragraph 2.15.1 also does not print a dollar amount. It points to the CRA page on late, amended, or revoked elections. That trail does state an amount. Information Circular IC07-1R1, paragraph 51, says the penalty under subsection 220(3.5) is the lesser of $8,000 and $100 for each complete month from the original due date to the date the request is made in a form satisfactory to the CRA. Paragraph 55 says those rules also apply to the section 54 principal residence designation, which subsection 220(3.21) treats as a prescribed election. The "which tax elections qualify" page, page date July 24, 2025, restates the same lesser-of amounts and the 10-year limit. The post now cites both pages. The circular is dated August 18, 2017, and the page says it is in the process of being updated. That limit on the source is in the post. The amount is not an estimate.
- "Putting either property in a corporation drops the exemption" is not said on the principal residence page or the folio. The folio says a partnership cannot use the exemption and discusses personal trusts. The corporation sentence was removed.
- The takeaway said both change-in-use elections "fail if capital cost allowance was claimed." Subsection 45(3) is unavailable if CCA was deducted after 1984 and on or before the change. Subsection 45(2) means you do not claim CCA while the election is in effect. The takeaway now splits those.
- The undesignated cottage is still kept out of the formula. Folio paragraph 2.17 applies the formula to property that was a principal residence at any time after the acquisition date. The post now cites that sentence. The illustration numbers did not change.
- Paragraph 2.17 had been tagged as an example amount because the same paragraph contains the word "illustration." It is a folio paragraph number and is now a sourced row.

### Confirmed

- One home per family for 1982 and later; the "before 1982" accordion (opened separately, because the first pass left it collapsed) says more than one housing unit per family can be designated, so spouses can designate different homes, with a special rule the page sends to the folio. The 1982–1992 "spouse" wording and the same-sex partner dates match the page.
- Formula A × (B ÷ C). B is 1 plus the designated years if the taxpayer was resident in the year that includes the acquisition date. For dispositions before October 3, 2016 the extra one was available even without that residence. A negative result in the folio's land example is deemed zero under section 257. Variable D requires an acquisition date before February 23, 1994 and a Form T664 election.
- Independent arithmetic, all match, using house gain $200,000, cottage gain $80,000, C = 10 (2016 through 2025), inclusion one-half, and 14.5%:
  - Nine and one: house left $0, cottage left $64,000, included $32,000, federal tax $4,640.
  - Eight and two: house left $20,000, cottage left $56,000, remaining $76,000, included $38,000, tax $5,510.
  - Five and five: house left $80,000, cottage left $32,000, remaining $112,000, included $56,000, tax $8,120.
  - House all ten years (B = 11, gain nil) and cottage never designated (full $80,000): included $40,000, tax $5,800.
- $56,000 is under the 2025 first-bracket ceiling of $57,375. The 14.5% rate and that ceiling are on the 2025 rates page.
- Reporting: Schedule 3 and Form T2091(IND), page 1 only when the property was the principal residence for every year or every year but one; line 15800 when two properties are sold in the same year; line 13800 for the income portion; home day care is the page's ancillary-use example; Form T1255 for a legal representative.
- Change in use: four-year designation, 40 kilometres by the shortest public route, 90 days for the subsection 45(3) letter, and partial-change elections starting March 19, 2019. All of those are on the principal residence page. The folio's paragraph 2.48, 2.54, and 2.60.1 say the same elections.
- Flipping rule: for 2023 and later, profit is business income, not the 50-per-cent inclusion and not the principal residence exemption, if owned for less than 365 consecutive days, unless a listed life event applies. The definitions page uses the same 365-day test. A loss on flipped property is deemed nil under subsection 12(14). The life-event list, including 90 days of separation and the principal residence page's "at least 40 kilometres closer" relocation bullet, matches the pages.

### Length

4,400 words before Sources, over the aim. The folio formula, the two elections, the land rule, the flipping life events, and the penalty citation are the length. Adding the penalty citation made the post longer than the draft. I did not find filler. I did not cut a sourced rule to hit 3,000 words.

### Hero

PASS. `public/images/blog/principal-residence-exemption-canada.png` is 1024×1024, 376,138 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia`. Full-size view: a brick house in the foreground and a wooden cottage across a frozen lake, winter daylight, no signs or lettering. Tesseract returned character noise, not words. Topic link is a house and a second home, which is the designation problem in the post.

## Checklist

`npm run content:check -- --date 2026-12-02 --out out --sisters content/sisters.json` after `npm run build:preview`. Sister sitemaps: 1,968 URLs (`sisters.log`). Full table: `checklist-report.md`.

Both posts: items 1–5, 7–13, 15–19 PASS, plus agent 2a and 4a PASS. Item 14 Core Web Vitals is MANUAL (Lighthouse is not run; the posts add no scripts). Items 6 and 20 are N/A (family `core`, not a money page and not a programmatic family). No WARN. A MANUAL item is not a FAIL. Agent check 6a is in each brief (`pass: true`, not a money page) and the script does not score 6a unless the page is a money page.

`node scripts/content/figures.mjs check <slug> --date 2026-12-02` passed for both slugs. Output is in `figures-check-capital-loss.txt` and `figures-check-principal-residence.txt`.

## What this check could not verify

- Lighthouse. Item 14 stays MANUAL.
- A signed-in CRA account. The sign-in page does not print a loss balance, and no session was opened. The post does not describe one.
- The body of Form T1A's PDF. The HTML form page was read. The "send separately" claim that would have needed the PDF, or the ABIL paragraph, was removed from the net-capital-loss section.
- Any 2026 inclusion rate beyond section 38 as consolidated to November 12, 2026. The CRA capital-losses table does not print one. The post does not invent one.
- The IC07-1R1 penalty is the amount on that circular today. The circular says it is being updated. A later revision of the circular could change the figure. The post says so.
