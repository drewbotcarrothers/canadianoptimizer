# Independent source check — 2026-12-09 part e

Checker: cloud checker 2026-12-09 e (fresh, not the drafter). Sources re-opened 2026-12-09 with headless Chrome (Playwright). Page text, final URL, HTTP status and fetch time are in `pages/`. Arithmetic is in `recheck.py` (not the drafter's `model.py`).

Checklist command returned exit 0. Both posts are **PASS (manual items open)** on the 20-item script: 17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. No FAIL, no WARN. Item 14 is Lighthouse, which this script does not run; neither post adds a script or embed. That manual item is not a failed check.

## long-term-disability-benefits-taxable-canada — PASS

Figures: 48 sourced, 10 derived, 9 example. All 67 rows `verify.status = match` on 2026-12-09. `figures.mjs check` PASS (70 numbers, 0 missing).

Distinct sources in the Sources list: 10, all HTTP 200 today. Seven of those URLs are attached to figure rows. FCAC, Form T1198 and the IT-428 landing page are cited in prose and were read; they do not carry a numeric row.

| # | Result |
|---|---|
| 1–5, 7–13, 15–19, 2a, 4a | PASS |
| 6 | N/A (family qa, not a money page) |
| 14 | MANUAL — Lighthouse not run |
| 20 | N/A (family qa) |

Hero: PASS. `public/images/blog/long-term-disability-benefits-taxable-canada.png` is 1024×1024 JPEG data, 157 KB, IPTC `trainedAlgorithmicMedia`. Full-size view: winter entry, work jacket on a hook, boots by a Canadian door, snow outside. No text, logos, coins, banknotes, screens or people.

### Mismatches fixed

- The qualifying-retroactive URL redirects to the live lump-sum payments page (`…/special-payments/lump-payments.html`, final status 200, modified 2026-10-06). That page still lists wage-loss replacement benefits, the combined $3,000 test excluding interest, Form T1198, and the statement that taxing the lump in the year of receipt may produce a greater tax liability. Post and four figure rows now cite the final URL.
- Two `$0` rows ("Included amount $0" and "Federal tax on the benefit $0") were sourced to the 2026 rates page. That page prints the `$0` bracket floor, not a $0 inclusion. Both rows are now `example`. They sit in the labelled illustration. Line 10400 says an employee-pay-all plan is not taxable. The bracket-floor `$0` stays sourced.
- Paragraph 6(1)(f) was tightened to the consolidation read today (current to 2026-11-12). The running totals are amounts received after the last inclusion year, or after 1971, minus contributions after that year, or after 1967. The first-year cap is no longer described as this year's payments alone when earlier receipts were not inclusion years. "Never starts" is now "does not apply".
- FCAC says "Generally" when the person pays the whole premium. The post now says that. "Usually" on the CPP offset is now "many", which is the word on the FCAC page. "The page does not print a percentage" now says the page prints no percentage for that offset. FCAC does print "60% to 70%" as a typical long-term replacement rate. This tax article does not use that range.
- IT-428 landing page is live, archived, last update 1995-01-01. It does not print the bulletin. It links to a separate archived HTML file, which also returned 200. That file is headed archived and dated April 30, 1979 on its face. The post no longer says the bulletin text "did not load". It says the landing page links to a separate archived file and that this article does not use it. The 1979 date was not added to the post. The inclusion rule is taken from the Act and line 10400 (modified 2026-01-20).
- T1198's visible text describes the form and does not mention wage-loss plans. The wage-loss list stays on the lump-sum page. The keyword-metadata claim was removed.
- The hook no longer says the cheque shrinks in April. No source states an April deadline for this payment.
- The key takeaway now says contributions after the last inclusion year, or after 1967, matching paragraph 6(1)(f).
- Paragraph 6(1)(e.1) now says the carve-out is tested as if subparagraph (v) were ignored.
- An eligible year is one that ended in a calendar year the person became bankrupt, not merely "a year you became bankrupt."

### Confirmed, not changed

- 2026 federal brackets on the current-year rates page (modified 2026-06-25): `$0` to `$58,523` at 14%, `$58,523.01` to `$117,045` at 20.5%. Each rate is only its own slice. Provincial tax is not calculated.
- Line 10400: T4A box 107 for wage-loss plans, box 118, box 152, employee-pay-all not taxable, contributions after 1967 that were not reported on a previous return. The page is not labelled as the 2025 return for that wage-loss section. A GST-rebate note elsewhere on the page still mentions 2025.
- Line 11400 is still written for CPP/QPP benefits received in 2025 (page modified 2026-01-20). Box 16 is the disability benefit, entered on line 11410, and is already inside box 20, which goes on line 11400. It is earned income for RRSP/PRPP purposes. The post already frames the page as the 2025 slip instructions and does not rename the boxes for 2026.
- Section 110.2(2): specified portions of $3,000 or more, individual other than a trust, eligible years ended after 1977. Section 120.31 adds notional tax, and for an eligible year that ended before the year before the year of receipt it adds an interest-style amount from May 1 of the following year at the refund-interest prescribed rate (subsection 164(3)). The post describes that calculation and does not print a dollar result. No primary page used here prints a worked dollar example, so none was added.
- Derived, recomputed in `recheck.py`: 12 × $2,000 = $24,000; $24,000 − $7,200 = $16,800; 14% × $24,000 = $3,360; 14% × $16,800 = $2,352. All exact. Labelled as an illustration that assumes 2026 taxable income is not above $58,523, with no basic personal amount and no provincial tax.
- Sources list, caption path and disclaimer say reviewed December 9, 2026. Verified rows have `asOf` 2026-12-09.

Dead links: none.

## short-term-disability-vs-ei-sickness-canada — PASS

Figures: 96 sourced, 19 derived, 17 example. All 132 rows match on 2026-12-09. `figures.mjs check` PASS (134 numbers, 0 missing).

Distinct sources in the Sources list: 9, all HTTP 200 today. Seven of those URLs are attached to figure rows. The EI overview and the FCAC page were read; "up to 6 months" is a one-digit count and is not a figure row.

| # | Result |
|---|---|
| 1–5, 7–13, 15–19, 2a, 4a | PASS |
| 6 | N/A (family vs, not a money page) |
| 14 | MANUAL — Lighthouse not run |
| 20 | N/A (family vs) |

Overlap with the live EI sickness post is 2.8% of 5-grams.

Hero: PASS. `public/images/blog/short-term-disability-vs-ei-sickness-canada.png` is 1024×1024 JPEG data, 154 KB, IPTC `trainedAlgorithmicMedia`. Full-size view: bright kitchen, two empty chairs, a blanket on one, a closed blank notebook, snow outside. No readable text, logos, coins, banknotes or people.

### Mismatches fixed

- "Until October 9, 2027" is now "through October 9, 2027". The temporary-measures page waives the waiting period for claims that start between March 30, 2025 and October 9, 2027, and it names October 9, 2027 as the end of that window. A claim opened on December 9, 2026 is inside it. The waiver is not a repeal. A Supplemental Unemployment Benefit top-up can still make it useful to serve the week.
- The overview does not put 26 weeks, 55% and $729 in one sentence. It states up to 26 weeks, then 55% of earnings up to $729 a week. The post now says that, and those two figure rows cite the overview.
- "In every respect" is now "otherwise available for work if it were not for that medical condition," which is the qualify page's wording.
- "Report every two weeks" was not on the overview, qualify, amount, temporary-measures or section 12 pages. That cadence was removed. Application and the medical certificate stay pointed at the EI sickness guide.
- "The exact deposit is known only once the file has been worked" now follows the amount page: the exact amount is known once the application has been processed.
- The 2026 rates page says pro-rated category 4 rates are rarely used, and that only public or para-public employers in Quebec are registered. That limit is now in the post. Quebec Parental Insurance Plan multiples were not copied. The working-while-on-claim cap was not on the pages read for the sick-pay exception and is still not applied. The illustration says so.
- The sentence "before a 20-week absence" did not itself say the 20 weeks were the illustration. It now says "the illustration's 20-week absence".

### Confirmed, not changed

- Amount page (modified 2026-10-22) and overview (modified 2026-11-26): 55% of average insurable weekly earnings, 2026 maximum $729 a week, up to 26 weeks. Best weeks are 14 to 22, depending on the local unemployment rate.
- Qualify page: guideline, not a guarantee. Medical reason, regular weekly earnings down more than 40% for at least one week, 600 insured hours in the 52 weeks before the claim or since the last claim if shorter. No numeric hours formula for reopening a claim.
- Employment Insurance Act subsection 12(3), consolidation current to 2026-11-12: maximum 26 weeks because of a prescribed illness, injury or quarantine.
- Premium Reduction Program (modified 2026-10-27): at least 15 weeks, match or exceed EI, benefits within 8 days so the elimination period cannot exceed 7 consecutive days, accessible within 3 months, 24-hour coverage. Since December 18, 2022, EI sickness is 26 weeks and the premium-reduction requirements are unchanged for the time being. Employer rate without a reduction is 1.4 times employee premiums. Five-twelfths of the savings go back to covered employees. Categories: 1 day and 75 days; one and two-third days and 125 days; 15 weeks; 52 weeks for public and para-public employers of a province.
- 2026 full-year rows, employee premium rate 1.63%: category 1, 0.2056% and 1.274; category 2, 0.3804% and 1.167; category 3, 0.3798% and 1.167; category 4, 0.4182% and 1.143. Pro-rated monthly rows were not copied. The rate column is a percentage of employee insurable earnings.
- Exception page is still the current official page. It returned 200 and still shows modified 2019-01-22. Registered employers: wage-loss or paid sick leave in the same week is deducted in full. Other employers: 50 cents per dollar. The page's own dollar examples ($600 / $330 and $850 / $468) are not repeated.
- FCAC: short-term coverage typically up to 6 months; claim through the employer plan when one exists; long-term coverage generally begins when short-term coverage, employer sick leave or EI sickness ends. No national STD percentage was copied.
- Derived, recomputed in `recheck.py`: 55% × $1,040 = $572; 20 × $572 = $11,440; 8 × $700 = $5,600; 12 × $572 = $6,864; $5,600 + $6,864 = $12,464; half of $700 = $350; $572 − $350 = $222; $700 + $222 = $922. All exact, and $572 is under $729. Inputs $1,040, $700 and eight weeks are labelled illustrations, not a Canadian average.
- Sources and the disclaimer say reviewed December 9, 2026. Verified rows have `asOf` 2026-12-09.

Dead links: none.

## What was not verified

- Lighthouse (checklist item 14). Both heroes are within the file rules, and the posts add no page scripts.
- The special retroactive lump-sum tax was not computed in dollars. Section 120.31 and the CRA page describe the method. They do not print a worked assessment for this illustration, and the post does not invent one.
- Quebec premium-reduction multiples and the separate working-while-on-claim earnings cap were left out on purpose. The posts do not imply those figures.
- The archived IT-428 HTML was read far enough to confirm it is archived and that the article does not depend on it. It was not used to add rules beyond the Act and the current CRA pages.

## Commands

- `npm ci` (already required; log `npm-ci.log`, exit 0)
- `npm run build:preview` exit 0 (`build-preview.log`)
- `node scripts/content/sisters.mjs` exit 0 (`sisters.log`; 1,986 sister URLs)
- `npm run content:check -- --date 2026-12-09 --out out --sisters content/sisters.json --report qa/figs/2026-12-09/checker-e/checklist-report.md` exit 0
- `node scripts/content/figures.mjs check <slug> --date 2026-12-09` PASS for both (`figures-check.log`)
- `npm run build` exit 0 (`build.log`)
