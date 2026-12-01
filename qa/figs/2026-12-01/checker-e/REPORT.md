# Independent source check, 2026-12-01 part e

Fresh checker. Not the drafter. Sources re-read on December 1, 2026 (America/Toronto) in headless Chrome. Page text and `.url` files (requested URL, final URL, HTTP status, fetch time) are in `pages/`. Every fetch returned HTTP 200. No dead links. `curl` was not used for canada.ca.

| Post | Verdict |
|---|---|
| `cpp-disability-benefit-canada` | **PASS** |
| `oas-allowance-60-64-canada` | **PASS** |

No unresolved mismatch, dead source, unsourced extracted number, or checklist FAIL remains. Item 14 is MANUAL (Lighthouse was not run). Items 6 and 20 are N/A.

## cpp-disability-benefit-canada

**PASS.**

Figures after the text edits and `recheck.py`: sourced 93 (93 match), derived 6 (6 match), example 0. Distinct figure `sourceUrl`s: 13. Sources list on the post: 17, all fetched today at HTTP 200 (the four without a figure row are the Social Security Tribunal homepage, Canada Pension Plan section 42, the Canada Disability Benefit payments page, and the disability tax credit page). `node scripts/content/figures.mjs check cpp-disability-benefit-canada --date 2026-12-01` PASS (104 numbers, 99 rows, 0 missing).

Checklist: 17 PASS, item 6 N/A (not a money page; family core), item 20 N/A (family core), item 14 MANUAL. 0 FAIL, 0 WARN. Overlap with `cpp-survivor-benefit-canada` 2.2%. Words before Sources 3,956. Answer paragraph 75 words. Agent checks 2a and 4a recorded in the brief by `cloud checker 2026-12-01 e (fresh)` on 2026-12-01. 6a recorded there as not a money page; the checklist script does not print 6a unless `money` is true.

Hero: **PASS.** `public/images/blog/cpp-disability-benefit-canada.png`, 1024×1024, 152,217 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a wooden cane on a kitchen chair, a mug, and a blank notebook, with snow outside. No text, logos, screens, documents, banknotes, coins, or people. Topic link is the disability (the cane) in a Canadian winter kitchen. `tesseract` is not installed, so there was no OCR pass.

### Mismatches found and what changed

- The amount page still labels the $1,236.32 average "as of October 2025". The overview and the payment-amounts table label the same dollar July 2026, with a 2026 maximum of $1,741.20. The dollar was not changed. Rows whose sentence is the July 2026 label now cite the payment-amounts page. The October 2025 sentence still cites the amount page.
- The receiving page still prints the 2026 earnings middle cell as `$7,400-$20,971.54.09`. The next row is `$20,971.45 or above`. The post already quotes the cell and does not repair it. Confirmed again today. Left as printed.
- The toolkit's visible eligibility text says a substantially gainful job is earnings equal to or more than the maximum annual CPP disability pension, and for 2026 it prints **$20,971.45**. Section 42 still says "substantially gainful" has the meaning that may be prescribed and prints no dollar. The toolkit glossary also says "more than 12 times the maximum monthly amount" and does not multiply that out. Twelve times the $1,741.20 January maximum is $20,894.40, which is not $20,971.45. The post had said it does not supply a dollar the statute does not print. It now cites the toolkit's $20,971.45 and says the January-maximum product is not that line. The $20,894.40 figure stays labelled as our multiplication.
- The visible toolkit glossary does not say the incapacity provision has a time limit after capacity returns, and it does not name a Declaration of Incapacity or a physician's report. It says an application can be treated as received earlier if the person was incapable of forming or expressing the intent to apply. The time-limit and form-name sentences were removed.
- "Severe only if it usually or always prevents any substantially gainful work" is in the visible toolkit glossary. The same string is in the apply page's `textContent` and not in its visible text. The citation was moved to the toolkit.
- "You can cancel … up to 12 months after the first payment" is on the receiving page. It had been classified as derived. It is now sourced.
- Wrong-page figure URLs were re-pointed to a page that states the same number for the same benefit: 11 months of retroactive payments (was the Allowance for the Survivor page; now the receiving page), box 16/17/20 (now CRA line 11400, 2025 T4A(P)), volunteering over 15 hours (now the receiving page), the overview's "over 18 and under 65" (now the overview), the appeal's 90 days (now the reconsideration page; the after-you-apply page has the reconsideration 90 days only), and the 60-to-64 Allowance mention (now the receiving page, which says a partner aged 60 to 64 may qualify for the Allowance).
- "People are approved for one and refused for the other in both directions" is not on the pages. Narrowed to: an approval for one is not an approval for the other.
- "You do not file a separate retirement application" is not printed. The receiving page says the benefit automatically changes to a retirement pension and that the pension is less. The FAQ now says that, and that the page does not describe a separate application.

Derived rows recomputed in `recheck.py` (not the drafter's `model.py`): 1741.20 − 610.46 = 1130.74; 1741.20 × 12 = 20894.40.

### Left as published, and not a post error

The amount page's October 2025 label and the payment page's July 2026 label are both still live. The malformed earnings cell is still live. The toolkit also prints a Disability Basic Exemption of $7,100 for 2026 beside a separate 2026 "earn to contribute" figure of $7,400. The post uses $7,400 only as the receiving page's return-to-work threshold, which that page and the toolkit both print for 2026. The post does not mention $7,100.

## oas-allowance-60-64-canada

**PASS.**

Figures: sourced 107 (107 match), derived 14 (14 match), example 12 (12 match). Distinct figure `sourceUrl`s: 9. Sources list: 11, all fetched today at HTTP 200. The survivor apply and survivor receiving pages are in the Sources list and were read; their dollar and date figures are the same ones cited from the payment page, the Allowance apply page, and the Allowance receiving page. `figures.mjs check` PASS (136 numbers, 133 rows, 0 missing).

Checklist: same pattern as the other post. 17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. 0 FAIL, 0 WARN. Overlap with `how-to-apply-for-gis` 3.7%. Words before Sources 3,508. Answer paragraph 64 words. Agent checks 2a, 4a, and 6a (not a money page) recorded the same way.

Hero: **PASS.** `public/images/blog/oas-allowance-60-64-canada.png`, 1024×1024, 264,289 bytes, JPEG under the `.png` name, `trainedAlgorithmicMedia` present. Full-size view: two wooden chairs, a teapot and two mugs on a bungalow porch, maple leaves, no house number. No text, logos, screens, documents, banknotes, coins, or people. Topic link is a couple's household before 65. No OCR tool was installed.

### Mismatches found and what changed

- January to March 2027 dollar maximums are still not on the payment page. The page says benefits will increase 0.4% that quarter (3.1% from January 2026 to January 2027). The post does not estimate the dollars. Confirmed, not changed.
- Neither Allowance receiving page says the payment converts to Old Age Security on the 65th birthday. The age test on the eligibility pages is 60 to 64. The sentence "At 65 the survivor benefit's age test ends" was narrowed to: the survivor eligibility page uses the same 60 to 64 age test. The one automatic conversion the overview does print, Allowance to Allowance for the Survivor when the spouse dies, is unchanged.
- The survivor eligibility page says "You live in Canada." It does not say "Canadian citizen or a legal resident." The payment-amounts page does say Canadian citizen or legal resident for the Allowance for the Survivor. The post had attributed citizenship to the eligibility page. It now gives each sentence to the page that prints it. The Allowance eligibility page does require citizenship or legal residence, and the takeaway now says so only for that page.
- CRA line 14600 says the GIS and "the net amount of a spouse's allowance" are in box 21. It does not use the words "Allowance for the Survivor." The post already said that. Confirmed today. The $93,454 on that page is not labelled 2025 there; the payment page labels $93,454 as the 2025 recovery threshold. Rows follow that split.
- Figure rows for the 6-to-11-month application window, the 11 months before a 60th birthday, the October 1, 2025 sponsorship change (10 years to 20 years), December 22, 2026, and several age-65 mentions had been pointed at CPP disability or CPP payment pages. Those CPP pages contain an 11 or a 65 for a different benefit (CPP retirement retroactivity, or the disability age band). They were re-pointed to the Allowance overview, the survivor overview, the Allowance eligibility page, or the OAS payment page, whichever states that fact.
- ISP-3505, ISP-3506, and ISP-3507 are on the application pages, not the receiving pages. The sentence now says that.

Derived rows recomputed independently: 1448.06 + 685.56 = 2133.62; 2133.62 × 12 = 25603.44; 1726.18 × 12 = 20714.16; 1448.06 × 12 = 17376.72; 685.56 × 12 = 8226.72; labelled $8,000 earnings give 8000 − 5000 = 3000, × 0.50 = 1500, / 12 = 125. Example ages and incomes (Pat 62, Jordan 67, $28,000; Sam 63, $18,000; $8,000) are labelled illustrations in the post and are not Service Canada cases.

The Allowance receiving page's sample cancellation letter still says "Allowance for Survivor." The post already tells the reader to name the benefit they actually receive. Confirmed, not changed. The same page prints "Canada Border Service Agency." The post already says that is the name printed there.

## Checks run

- `npm ci`
- `npm run build:preview` (exit 0) → `build-preview.log`
- `node scripts/content/sisters.mjs` (1,968 sister URLs) → `sisters.log`
- `npm run content:check -- --date 2026-12-01 --out out --sisters content/sisters.json --report qa/figs/2026-12-01/checker-e/checklist-report.md` (exit 0)
- `npm run build` (exit 0) → `build.log`. Both posts are in the production `out/blog/` HTML.
- `out/` and `.next/` were not committed. `content/sisters.json` is generated and was not committed.

## Not verified

Lighthouse was not run (checklist item 14 MANUAL). No OCR binary was installed; hero review is the full-size visual check plus the file metadata. The apply page's hidden glossary string was not treated as a visible statement.
