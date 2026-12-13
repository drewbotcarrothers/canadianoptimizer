# Independent source check, part A, 2026-12-13

Checker: cloud checker 2026-12-13 a (fresh, not the drafter). Sources re-read December 13, 2026. Posts checked: `individual-pension-plan-canada`, `retiring-abroad-canadian`. No other posts were edited.

Verdicts: **PASS** and **PASS**. Neither post has an unresolved numeric mismatch, an unsourced number, a 404 source, or a failing checklist item. Item 14 stays MANUAL (Lighthouse is not run here). Items 6 and 20 are N/A for family `core`.

## individual-pension-plan-canada — PASS

Figures: 49 sourced, 6 derived, 0 example. All 55 rows are `verify.status: match`, `checkedOn: 2026-12-13`, verifier `cloud checker 2026-12-13 a (fresh, not the drafter)`. `node scripts/content/figures.mjs check individual-pension-plan-canada --date 2026-12-13` PASS (56 number hits, 55 rows, 0 missing; duplicate hits share a row). Distinct sources in the Sources list: 7 (CRA limits table, Guides T4099, T4084 and T4104, Income Tax Regulations s.8503, Newsletters 14-2 and 21-1).

Checklist: 17/20 PASS, item 6 N/A, item 14 MANUAL, item 20 N/A, items 2a and 4a PASS. Script verdict: PASS (manual items open). Words before Sources: 4,067. Closest 5-gram overlap: `pension-adjustment-canada` 1.8%. Hub `/category/retirement/pensions-lira/` is in the first 150 words. Ebook CTA is `/ebooks/retirement-guide/` (live product).

Hero: PASS. `public/images/blog/individual-pension-plan-canada.png` is 1024×1024 JPEG data under the `.png` name, 152,592 bytes, IPTC `DigitalSourceType` `trainedAlgorithmicMedia`. Full-size view: a bright woodworking bench, chisels, a vice, and a white hard hat, with evergreens outside. No text, logos, screens, documents, banknotes, coins, or people. The scene is an owner-operated workshop, which is the audience for an IPP; a pension document would have been prohibited text. Tesseract is not installed, so there was no OCR pass.

### What was checked and what changed

The CRA limits table fetched today prints the 2026 row as money purchase $35,390, defined benefit $3,932.22, RRSP $33,810, YMPE $74,600, and the 2027 row as $36,390, $4,043.33, $35,390, $76,700. The 2028 defined-benefit cell is "1/9 the money purchase limit," not a dollar. No 2028 amount was added.

Independent arithmetic in `recheck.py` (not the drafter's `model.py`): 9 × 3932.22 = 35389.98; 35389.98 − 600 = 34789.98; 2.5 × 74600 = 186500; 2.5 × 76700 = 191750. 35390 / 9 = 3932.222…, so nine times the cent the table prints is two cents under the 2026 money purchase limit. Guide T4084 prints `(9 × benefit earned) − $600` and the $600 offset from 1997. Those derived rows are labelled illustrations in the post.

Guide T4099 and Newsletter 14-2 shorten the IPP minimum to a greater-of test (retirement benefits or the IPP minimum amount, after the year the member turns 71). Subsection 8503(26) is the three-part test: benefits in pay, the person attained 71 before the year, and the plan did not pay the greater of the year's retirement benefits and the lesser of the IPP minimum amount and the actuarial surplus at the start of the year. The post states both and does not collapse them. Neither T4099 nor Newsletter 14-2 prints the age factor. The post still says that factor is not published.

Playwright received HTTP 403 and a Cloudflare check page for Justice Laws section 8503, including a second try that waited 25 seconds. The text used is the WebFetch copy saved earlier today at `qa/figs/2026-12-13/draft-a/pages/reg8503.txt` (that file's `.url` records HTTP 200 at 2026-12-13T12:40:00Z; regulations current to 2026-11-12, last amended 2026-11-04). It is copied to `pages/reg8503.txt`. The challenge page is `pages/reg8503-cloudflare.txt`. This is a bot block, not a 404, and the same-day official text states subsection 8503(26).

Wording narrowed to the pages, with no figure changed:

- "collective agreement" is now "collective bargaining agreement," which is Guide T4099's phrase for the designated-plan test.
- The connected-person takeaway now says "10% of the issued shares of any class," matching the guide.
- Newsletter 21-1 does not use the guide's "2½ times the YMPE or more." It says "more than 2½ times." The post now states both wordings. The newsletter's 2021 YMPE of $61,600 is still not used as a current figure. The added conditions are subsection 147.1(5).
- Newsletter 14-2 tells the administrator to contact the Registered Plans Directorate when a pension regulator's rules block the minimum. A minimum larger than actuarial surplus is the newsletter's example of a conflict, not a separate instruction. Failure to follow subsection 8503(26) makes the plan revocable; the notice of intent to revoke registration is under section 147.1. The post used to fold those into one sentence. It no longer does.
- "Plan as registered" now follows the guide: terms that are not in the plan documents but are considered terms under the Pension Benefits Standards Act, 1985, or a similar provincial law.

The page stays on the IPP membership, funding, and minimum-payment rules. It points to `db-vs-dc-pensions-canada` and `commuted-value-pension-canada` instead of restating them. Length is above the 2,200–3,000 aim. The extra length is the regulation test, the two limit years, and these wording fixes. Padding was not trimmed out of that explanation. The checklist minimum for `core` is 2,000 words, which the page meets.

## retiring-abroad-canadian — PASS

Figures: 95 sourced, 0 derived, 0 example. All 95 rows match, checked on 2026-12-13, same verifier. Figures check PASS (101 number hits, 95 rows, 0 missing). Distinct sources: 13.

Checklist: 17/20 PASS, item 6 N/A, item 14 MANUAL, item 20 N/A, items 2a and 4a PASS. Script verdict: PASS (manual items open). Words before Sources: 3,868. Closest overlap: `oas-living-outside-canada` 4.2%. Hub `/category/retirement/retirement-planning/` is in the first 150 words. Ebook CTA is the same live Retirement Guide.

Hero: PASS. `public/images/blog/retiring-abroad-canadian.png` is 1024×1024 JPEG data under the `.png` name, 218,688 bytes, IPTC `trainedAlgorithmicMedia`. Full-size view: a suitcase and a wool coat on the snowy front step of a Canadian house. No people, text, passport, logos, banknotes, or coins. No OCR binary.

### What was checked and what changed

Service Canada qualify page (updated on the page as 2026-12-07): CPP retirement needs one valid contribution and age 60, and can be paid outside Canada. OAS outside Canada needs 20 years of residence after age 18, and citizenship or legal residence the day before leaving. OAS in Canada needs 10 years after age 18. GIS, the Allowance, and the Allowance for the Survivor require life in Canada and are payable abroad for six months.

Agreements page: Thomas is the page's example (age 65, 16 years in Canada after 18, Austria, 20-year test, payment still based on the 16 Canadian years). The United States and the United Kingdom are on the country index. The payment fraction and the rest of the withholding table stay on `oas-living-outside-canada`; this post links there.

International taxes page: default 25%. United States row is 0% on OAS, 0% on CPP/QPP pensions, 0% on CPP/QPP death benefits. United Kingdom row is 0%, 0%, and 25%. All other countries are 25% on each column. NR5 is due October 31. NR4 slips are viewable from February 1; a mailed slip missing by February 28 is a reason to contact International Social Security Agreements.

Guide T4061 says non-residents pay 25% on amounts taxable under Part XIII unless the Act or a treaty lowers that rate. RRIF periodic payments and RRIF lump-sum payments are NR4 income codes 26 and 27. The footnote tells the payer to contact the CRA. The post does not present 25% as a RRIF-specific rate printed beside those codes.

CRA OAS Return of Income, 2025: threshold $93,454, rate 15%, chart then multiplies the lesser amount by 75%. The page's own example is OAS of $5,000, net world income $94,779, excess $1,325, 15% equals $198.75, 75% of that is $149.06, due April 30, 2026, with a possible deduction from the July 2026 payment. Late-filing penalty is 5% plus 1% per full month up to 12 months. Treaty-list residents, including the United States and the United Kingdom, do not file when the page's other conditions are met, including no move before July 1, 2027 to a country off the list. Service Canada's recovery page states the same $93,454 and 15%. Its own example ($100,000, $6,546, $981.90) is marked "not official" and is not used.

Ontario OHIP apply page, updated November 9, 2026: more than 212 days outside Ontario in any 12-month period may mean reapplying; qualification uses 153 days in any 12-month period and 153 of the first 183 days. Alberta AHCIP: contact the plan if you will not be present for at least 183 days in a 12-month period. A temporary stay outside Canada that keeps coverage is less than six consecutive months, with a return and a permanent residence. A recurring vacation of up to 212 days might keep coverage if you contact AHCIP before leaving and when you return. The page does not print a calendar day coverage ends for someone who will not return. One sentence that said extended absences "still assume a return" now says the page tells you to contact AHCIP about those absences. No day was invented.

Leaving Canada: the non-resident date is the latest of the three dates on the emigrants page, Form T1161 is for total fair market value over $25,000, and the departure date goes on page 1. Form NR73 asks for an opinion; it does not create the status.

## Checklist non-PASS items (both posts)

| Item | Result | Why it is not a fail |
|---|---|---|
| 6 | N/A | Family is `core`, not a money page. No offers. Agent check 6a is recorded in the brief as pass for that reason; the script does not print 6a unless the page is a money page. |
| 14 | MANUAL | Lighthouse is not run by the checklist. The posts add no scripts or embeds beyond the template. |
| 20 | N/A | Family `core` is not a programmatic pilot family. |

Items 1–5, 7–13, 15–19, 2a, and 4a are PASS. No WARN.

## Dead links

No source returned 404. Every Canada.ca, Ontario, and Alberta URL returned HTTP 200 to Playwright on December 13, 2026, with a non-empty body. Justice Laws section 8503 returned HTTP 403 (Cloudflare) twice. The regulation text read today is the same-day WebFetch copy described above. Subsection 8503(26) in that copy matches the post.

## Could not verify

- Lighthouse / Core Web Vitals (item 14), by design.
- OCR on the heroes. The review is a full-size visual read. Tesseract is not installed.
- A live browser rendering of section 8503. The Cloudflare wall blocked Playwright. The consolidated text used is the December 13 WebFetch copy, current to November 12, 2026.

## Commands

Logs in this folder: `fetch.log`, `npm-ci.log`, `extract-ipp.log`, `extract-abroad.log`, `stamp.log`, `figures-check-ipp.log`, `figures-check-abroad.log`, `build-preview.log` (EXIT 0), `sisters.log`, `checklist.log`, `checklist-report.md`, `build.log` (EXIT 0, including the htaccess copy). `recheck.py` exited 0. `node scripts/content/sisters.mjs` fetched 1,604 sister URLs. `content/sisters.json` is gitignored and was not committed.
