# Independent check — 2026-11-30 part A

Checker: cloud checker 2026-11-30 a (fresh, not the drafter). Sources re-read on November 30, 2026 with Playwright (system Chrome). Page text and `.url` files (URL, final URL, HTTP status, fetch time) are in `pages/`. Arithmetic is in `recheck.py` (34/34). `checker-templates/` was not on `draft-2026-11-30-a`, so the fetch and stamp scripts were written for this pass. Every hard-coded date in them is 2026-11-30.

No dead links. Every URL in the three Sources lists returned HTTP 200 today. Justice Laws pages are current to 2026-11-12, which is the date already printed in the Sources lines.

Checklist (`checklist-report.md`, preview build, 1,967 sister URLs): no FAIL. Each post is 17/20 PASS, item 6 N/A (not a money page), item 14 MANUAL (Lighthouse is not run; the posts add no scripts), item 20 N/A (not a programmatic family). Agent checks 2a and 4a PASS. 6a is recorded in each brief as not a money page; the checklist skips 6a unless the family is a money family. 5-gram overlap is 1.2%, 1.5%, and 0.9%. `npm run build:preview` and `npm run build` both exited 0. `node scripts/content/sisters.mjs` exited 0.

Heroes, viewed at full size: all three are 1024×1024 JPEG data under the `.png` name, under 400 KB, with IPTC `trainedAlgorithmicMedia`. No text, banknotes, coins, logos, or warped hands or faces. The objection hero is hands posting a blank envelope. The relief hero is a person at a kitchen table with a closed blank folder. The late-filing hero is a person walking a snowy Canadian street with a closed bag. That last scene is an errand rather than a filing desk. It has no prohibited content, so it was not failed.

## cra-notice-of-objection — PASS

Figures: 44 sourced, 3 derived, 33 example (80 rows). All 80 `match` on 2026-11-30. Sources list: 11 distinct pages, all live. Figure rows cite 10 of them. Section 166.1 has no extracted number; the extension tests were read on that page and match the prose (within one year, unable to act or a bona fide intention to object, just and equitable, as soon as circumstances permitted).

Fixes:

- The how-to page still says to print Form T400A. The T400A catalogue page, read today, says the form was cancelled as of 2026-10-26 and replaced with RC592. RC592 says the fillable PDF must be downloaded and opened in Acrobat Reader 10 or higher. The post already told readers to use My Account, RC592, or the signed letter. "Not in the browser" was narrowed to the catalogue's own Acrobat Reader 10 sentence. The corporation panel in the page DOM is 90 days only, with no one-year alternative. The decision-tree answers, including "April 30 or June 15" and the change-request responses, are in the DOM and were saved as `obj-tree-full.txt`.
- "The Act counts 90 days after the day of sending" was cited to the objection page, which counts 90 days from the date on the notice. Re-pointed to Income Tax Act section 165. The FAQ sentence that mixed the two counts was split so each 90 has its own source. Section 169's appeal timing was cited to the CRA appeal page. Re-pointed to section 169, which states the 90-day rules. The appeal page still states the practical version and stays in Sources.
- "About 2% to 3%" was changed to the processing page's "only 2% to 3%."

Derived rows (April 30, 2027; June 15, 2027; the review date) were recomputed in `recheck.py`. Illustration notice dates and the later-of results match that script. The page does not print the informal-procedure dollar cutoff or the number of days inside the service standard. The post does not guess either.

## late-filing-penalty-canada — PASS

Figures: 96 sourced, 2 derived, 48 example (146 rows). All 146 `match` on 2026-11-30. Sources list: 8 distinct pages, all live. Figure rows cite 6. The "who has to file" page and the prescribed-rate index were read and are listed; they do not carry a sourced number of their own.

Fixes:

- The first-quarter 2027 prescribed-rate page is live (HTTP 200; footer date 2026-11-27). Overdue taxes, CPP contributions, and EI premiums are 7% from January 1, 2027 to March 31, 2027. Non-corporate overpayments are 5%. Corporate overpayments are 3%. The post had said the next quarter would appear on the index. It now cites that page. The fourth-quarter 2026 page still says 7% on overdue taxes from October 1, 2026 to December 31, 2026, with the same 5% and 3% overpayment rates.
- Three sentences used "20%" as a ceiling the CRA does not publish. Those sentences were rewritten. The cap on the CRA page and in subsection 162(2) is 20 months, not a percentage. Twenty months at 2% is 40 percentage points, which `recheck.py` recomputed, on top of the opening 10%.
- The 5%, 1%, and 12-month "complete months" sentences, and the 2% / 20-month "complete month" sentence, were cited to the CRA page. Re-pointed to section 162, which says "complete months, not exceeding 12" and "not exceeding 20," applied to tax unpaid when the return was required to be filed. The CRA page still states the 2025 formulas: 5% plus 1% a month up to 12 months, and 10% plus 2% a month up to 20 months if the person was penalized in 2022, 2023, or 2024 and received a demand to file. Subsection 162(2) requires a demand under subsection 150(2) and a penalty for any of the three preceding taxation years.
- Filing dates for the 2025 return match the CRA page: April 30, 2026 for most people, June 15, 2026 when business expenditures are not mostly a tax shelter, balance owing April 30, 2026 in either case. The day after April 30, 2026 is May 1, 2026.
- The file-a-return page lists the Canada Groceries and Essentials Benefit. It does not say that name replaced the GST/HST credit. That parenthetical was removed. The objection page does say "formerly the GST/HST credit," and that post keeps it. RRSP "room" was narrowed to the page's RRSP deduction limit and FHSA participation room. March, June, September, and December are not named on the late-filing page, so the instalment contrast now says "a quarterly instalment." The $1,000 instalment-interest gate for 2026 is on the page. Day 31 is labelled as an illustration of a partial month.

Subsection 161(1) charges the prescribed rate on unpaid tax after the balance-due day. Subsection 161(11) charges the prescribed rate on a section 162 penalty from the day the return was required to be filed. The quarter pages do not print a second percentage called penalty interest. The post does not turn 7% into a daily dollar amount. Illustration dollars on $2,000 and $500 match `recheck.py`.

## cra-taxpayer-relief-penalties-interest — PASS

Figures: 28 sourced, 5 derived, 3 example (36 rows). All 36 `match` on 2026-11-30. Sources list: 8 distinct pages, all live. Figure rows cite 6. The how-to page and RC4288 were read for the document table and the form route. Their counts (for example "3 months" of statements) are one digit, so the extractor does not log them. The table matches the how-to page, including Form RC376 and the business list that "could include, but is not limited to."

Fixes:

- The 2026 window is an application of the CRA's examples, not a CRA-printed 2026 example. Who can apply: a 2023 request covers a penalty for a year ending in 2013 or later, and interest that accrued in 2013 or later. The limitation page: a 2015 request covers 2005 and later, and interest before January 1, 2005 cannot be considered. The same subtraction is 2026 minus 10 equals 2016. The post's hook and table say that. Subsection 220(3.1) is ten calendar years after the end of the taxation year (or a partnership's fiscal period), or an application on or before that day. For a calendar-year individual, December 31, 2016 plus ten calendar years is December 31, 2026, and December 31, 2015 plus ten calendar years is December 31, 2025. `recheck.py` recomputed those dates. A fiscal period that ended earlier in 2016 can reach the Act's anniversary before December 31, 2026. The limitation page's penalty test is ten years from the end of the calendar year in which the tax year ended, which lands on the same day for a calendar-year individual. Interest follows the year the interest accrued, including interest on an older balance.
- "Both pages say the limit rolls forward every January 1" was too strong. Only the limitation page says that. Who can apply uses the 10-calendar-year count and links to that page. The sentence was narrowed. The Minister's "no authority" sentence now includes "or fiscal period," as the page does.
- The financial-hardship paragraph on Who can apply is about interest after the CRA has confirmed the person cannot pay. The post already said it is not a promise to cancel a penalty. A hypothetical quotation about a busy accountant was removed. Assessed tax is outside the program. The GST/HST gross-negligence penalty under Excise Tax Act section 285 is the page's example of a charge the CRA has no authority to waive.
- After you apply, and the overview, both say the current average is about 16 months. A final relief decision waits until an objection or appeal is finished and appeal rights have expired. Interest keeps accruing. The second review is done by different officials. Judicial review is 30 days on the judicial-review page and 30 calendar days on the after-you-apply page, on Form 301. The Court cannot replace the decision. The filing fee is not printed, and the post does not state it.

## Not verified

Lighthouse was not run (checklist item 14). No OCR program was run on the heroes; they were inspected visually at full size. The decision-tree and corporation-deadline text is in the page DOM and is not all visible until a choice is opened; `expand.py` saved `textContent` so those lines were read, not inferred.
