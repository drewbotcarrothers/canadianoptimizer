# Independent source check — 2026-12-09 part e

Checker: cloud checker 2026-12-09 e (fresh, not the drafter).
Sources re-opened 2026-12-09 with headless Chrome (Playwright). Page text and `.url` files (URL, final URL, HTTP status, fetch time) are in `pages/`. Arithmetic is `recheck.py` (not the drafter's `model.py`).

Both posts: **PASS**. No unresolved mismatch, dead source, unsourced number, or failing checklist item. Item 14 is MANUAL (Lighthouse not run). Items 6 and 20 are N/A.

## long-term-disability-benefits-taxable-canada — PASS

- Figures: 48 sourced, 10 derived, 9 example. All 67 rows `verify.status = match`, `checkedOn = 2026-12-09`.
- Sources list: 10 distinct URLs, all HTTP 200 today. Seven of them carry sourced figure rows. IT-428, Form T1198 and the FCAC page are cited for rules that the extractor does not turn into multi-digit figures (archived bulletin, form description, "generally" tax split, "many plans" offset).
- Checklist: 17 PASS, 2 N/A (6 money page, 20 pilot), 1 MANUAL (14 Lighthouse). No WARN. 2a and 4a PASS. 6a recorded in the brief as not a money page (the script omits 6a for non-money families).
- Hero: PASS. 1024×1024 JPEG-in-PNG, 157 KB, IPTC `trainedAlgorithmicMedia` present. Full-size view: work jacket and boots by a Canadian winter door. No text, logos, people, hands, faces, screens, documents, banknotes or coins.

### Mismatches fixed

- Paragraph 6(1)(f) running totals said "from" / "since" the last inclusion year and 1967/1971. The consolidation (current to 2026-11-12) says **after** the last inclusion year, **after 1971** for payments, and **after 1967** for contributions. The body and the key takeaway now say "after".
- An eligible taxation year "cannot be a year you became bankrupt" was narrowed to the Act: a year that ended in a calendar year the person became bankrupt, and a year included in an old averaging period.
- Paragraph 6(1)(e.1) now says the carve-out is tested as if subparagraph (v) were ignored, which is what section 6 prints.
- The FCAC employee-pay-all sentence now keeps FCAC's "generally". The employer-pays sentence on that page does not say "generally", and the post does not add it.
- The CPP answer no longer says the offset "usually" happens. FCAC says many long-term plans reduce the benefit when other disability income starts.
- The hook no longer says the cheque shrinks in April. No page in the Sources list states an April deadline for this payment.
- The T1198 landing page does not print keywords, and it does not mention wage-loss replacement. That claim was removed. The page does describe the form as the statement of a qualifying retroactive lump-sum payment, for a payer who paid one to an individual other than a trust in 1995 or a later year. Wage-loss remains on the qualifying-lump-sum page, which lists it.
- Two `$0` rows ("Included amount $0" and "Federal tax on the benefit $0") were classified as sourced to the 2026 rates page. That page prints `$0` as the bottom of the federal bracket, not as tax on an employee-paid plan. Those rows are now `example`. The bracket-floor `$0` row stays sourced.

Derived rows recomputed in `recheck.py`: 12 × $2,000 = $24,000; $24,000 − $7,200 = $16,800; 0.14 × those amounts = $3,360 and $2,352. The 14% rate and the $58,523 / $58,523.01 / $117,045 / 20.5% brackets match the federal 2026 table for income earned in 2026 (return filed in 2027). Provincial tax and the basic personal amount are still not applied.

### Drafter items closed

- The cumulative restart is in paragraph 6(1)(f), not in a worked CRA multi-year example. Line 10400 still says to subtract contributions after 1967 that were not reported on a previous return, and it does not name a separate current-year premium line. The post says that.
- IT-428 landing page is live (HTTP 200). It says archived, last update 1995-01-01, and links to `it428-e.html`. The bulletin paragraphs are not in the landing-page text. The post already says that and does not reconstruct them.
- Line 11400 is still written for CPP/QPP benefits received in 2025 (page details 2026-01-20). Box 16 is the disability benefit, included in box 20; box 20 goes on line 11400; box 16 goes on line 11410 and is not added again; the disability benefit is earned income for RRSP/PRPP. The post says to use the slip for the year being filed.
- Workers' compensation tax is not stated. The lump-sum page mentions workers' compensation only as a deduction that keeps an amount from being a qualifying retroactive lump-sum. That is not a tax result for the benefit itself.

### Dead links

None.

## short-term-disability-vs-ei-sickness-canada — PASS

- Figures: 96 sourced, 19 derived, 17 example. All 132 rows `match` on 2026-12-09.
- Sources list: 9 distinct URLs, all HTTP 200 today. Eight carry sourced figure rows. FCAC's "up to 6 months" is a one-digit figure the extractor skips; the sentence was checked in prose and matches the FCAC page.
- Checklist: 17 PASS, 2 N/A (6, 20), 1 MANUAL (14). No WARN. 2a and 4a PASS. 6a recorded as not a money page. Closest 5-gram overlap is the live EI sickness post at 2.8%.
- Hero: PASS. 1024×1024, 154 KB, IPTC `trainedAlgorithmicMedia` present. Full-size view: bright kitchen, two empty chairs, one with a blanket, a closed blank notebook, snow outside. No text, logos, people, hands, faces, screens, banknotes or coins.

### Mismatches fixed

- The overview does not put 26 weeks, 55% and $729 in one sentence. It states up to 26 weeks, then "55% of your earnings up to a maximum of $729 a week." The sentence was rewritten, and the 55% and $729 rows in that sentence now cite the overview (`ei-sickness.html`), which is the page that sentence is about. The amount page still states the same 2026 rate, the $729 cap, 26 weeks, and best weeks of 14 to 22.
- "Available for work in every respect" was narrowed to the qualify page: otherwise available for work if it were not for the medical condition.
- "Report every two weeks" is not on the overview, qualify, amount, temporary-measures or section 12 pages read today. That cadence was removed. Application and the medical certificate stay pointed at the EI sickness guide.

Derived rows recomputed in `recheck.py`: 0.55 × $1,040 = $572 (under $729); 20 × $572 = $11,440; 8 × $700 = $5,600; 12 × $572 = $6,864; $5,600 + $6,864 = $12,464; half of $700 = $350; $572 − $350 = $222; $700 + $222 = $922. The $1,040, $700, eight weeks and 20 weeks are labelled illustrations.

### Confirmed on the pages, left as written

- Subsection 12(3)(c): prescribed illness, injury or quarantine, maximum 26 weeks. Act current to 2026-11-12.
- Qualify page: guideline, not a decision; more than 40% drop for at least one week; 600 insured hours in 52 weeks or since the last claim, whichever is shorter.
- Waiting period waived for claims starting between March 30, 2025 and October 9, 2027, unless a Supplemental Unemployment Benefit top-up makes it useful to serve the week. A claim dated December 9, 2026 is inside that window. The waiver is not a repeal.
- Premium Reduction Program: at least 15 weeks, match or exceed EI, benefits within 8 days so the elimination period cannot exceed 7 consecutive days, accessible within 3 months, 24-hour coverage, five-twelfths returned to employees, standard multiple 1.4, categories 1–4 (75 days, 125 days, 15 weeks, 52 weeks for public and para-public employers of a province). Alert: since December 18, 2022, EI sickness rose from 15 to 26 weeks and the basic reduction requirements are unchanged for the time being.
- 2026 full-year rows (column header "Rate (percentage)", employee premium 1.63%): category 1, 0.2056 and 1.274; category 2, 0.3804 and 1.167; category 3, 0.3798 and 1.167; category 4, 0.4182 and 1.143. Pro-rated and Quebec Parental Insurance Plan rows were not copied. The rates page also says pro-rated category 4 is rarely used and that only Quebec public or para-public employers are registered for it. The post's category 4 sentence follows the program page ("public and para-public employers of a province"), which is the page it cites for that limit.
- Exception page: registered employers, wage-loss or paid sick leave in the same week is deducted in full; otherwise 50 cents per dollar. Page details still show 2019-01-22. The dollar examples on that page are not repeated.

### Dead links

None.

## Checklist (both posts)

| # | Result | Note |
|---|---|---|
| 1–5, 7–13, 15–19 | PASS | |
| 6 | N/A | Not a money page (`qa` and `vs`). |
| 14 | MANUAL | Lighthouse was not run. Neither post adds a script or an embed. |
| 20 | N/A | Not a programmatic family. |
| 2a, 4a | PASS | Recorded in each brief, by cloud checker 2026-12-09 e (fresh), on 2026-12-09. |
| 6a | N/A | Recorded in each brief as not a money page. The checklist script does not emit 6a unless the family is a money page. |

Scored as 17/20 PASS, plus the two N/A items and the one manual item. No FAIL and no WARN.

`node scripts/content/figures.mjs check <slug> --date 2026-12-09` PASS for both (logs saved). `npm run build:preview` and `npm run build` exited 0. `node scripts/content/sisters.mjs` ran (1,986 sister URLs). Item 15 PASS; sister topic overlap is allowed (Andrew, Nov 20) and none was a same-title duplicate.

## Not verified, and not used as a figure

- Lighthouse / Core Web Vitals (item 14).
- The operative paragraphs of archived IT-428. The landing page does not include them.
- The prescribed rate under subsection 164(3) that section 120.31 uses for the interest addition. The post does not print a rate.
- The working-while-on-claim earnings cap. The illustration says it does not apply that cap, and that page is not in this post's Sources.
- A separate tax result for workers' compensation. The post says it does not state one.
- Family supplement on the EI amount page ($25,921 net family income, at least one child under 18, total weekly amount still cannot exceed $729). The post states the basic 55% rate and the $729 ceiling. It does not claim there is never a supplement.

Visible dates: every Sources entry and both disclaimers say reviewed December 9, 2026. Verified figure rows have `asOf` 2026-12-09. Table captions describe the comparison and do not add a second "December 9, 2026" in the body, because the figure extractor would treat that date as a number with no government source. The review date sits on the Sources list and in the disclaimer.
