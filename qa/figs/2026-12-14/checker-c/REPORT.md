# Independent source check, 2026-12-14 part c

Checker: cloud checker 2026-12-14 b (fresh, not the drafter).
Branch: `check-2026-12-14-c`. Date read: December 14, 2026 (America/Toronto).
Posts registered in `src/data/nov2026/batch-2026-12-14-c.ts`: both slugs below. Neither was dropped.

Hubs, confirmed in `src/data/taxonomy.ts`:

- `raise-higher-tax-bracket-myth-canada` uses `taxes` / `brackets-basics` (`/category/taxes/brackets-basics/`).
- `cpp-disability-vs-dtc-vs-ltd` uses `government-benefits` / `disability` (`/category/government-benefits/disability/`).

Ebook CTAs: the tax post stays on `/ebooks/tax-guide/`. `CATEGORY_EBOOKS` maps `taxes` to `tax-guide`. `raise-guide` is only the `earning-more` / `employee` book. Both `/ebooks/tax-guide/` and `/ebooks/government-benefits-guide/` are live routes in the production export.

Fetches: 26 official HTML pages, Playwright + system Chrome, saved under `pages/` with a `.url` file (requested URL, final URL, HTTP status, fetch time). Every cited source returned HTTP 200 with a body. No PDFs were cited. No dead source remains in either post.

| Post | Verdict | Sourced match | Derived match | Example match | Distinct sources |
|---|---|---|---|---|---|
| raise-higher-tax-bracket-myth-canada | **PASS** | 161/161 | 58/58 | 22/22 | 10 URLs, all live |
| cpp-disability-vs-dtc-vs-ltd | **PASS** | 64/64 | 3/3 | 0 | 19 URLs in Sources, all live (14 carry a figure) |

Derived rows were recomputed in `recheck.py` (half-up to the cent). All 58 raise-post results and the disability credit `$10,341 × 14% = $1,447.74` matched. `445 + 234 = 679` and `2 × 445 = 890` also match the guide maximums. Output: `recheck.log`.

## raise-higher-tax-bracket-myth-canada

**PASS.** 241 rows, all `verify.status` match, `checkedOn` 2026-12-14, `asOf` 2026-12-14. Figures check PASS. Checklist 17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. No FAIL.

Federal and Ontario 2026 brackets on the CRA rates page match the tables, including `$58,523` at 14% and `$53,891` at 5.05%. Indexation columns are 2027, 2026, 2025, 2024. The 2026 basic personal amount `$16,452`, the 2027 bracket starts (`$60,044`, `$120,088`, `$186,157`, `$265,203`), the 2.6% / 2.0% indexation rates, the page date 2026-11-26, the 2026 CPP / CPP2 / EI rows, the July 2025–June 2026 CCB percentages, RC4210's July 2026–June 2027 maximums (`$679`, `$890`, `$234`, under 19), the March 1, 2027 RRSP deadline, and the 2026 RRSP dollar limit `$33,810` (that column, not the 2026 money-purchase limit `$35,390`) all match the pages fetched today.

Mismatches fixed:

- The rates page does not say a 2027 table "will be posted later" and it does not print a placeholder. It prints 2026 only. The body and the FAQ now say that. The 2027 starting points stay attributed to the indexation page.
- The sentence that July 2026 child-benefit payments look at the 2025 return was stronger than the calculation page. That page still walks through July 2025–June 2026 from 2024 income. Guide RC4210 does base July 2026–June 2027 groceries payments on the 2025 return. The post now says those two things separately.

Ontario surtax and the Ontario health premium are still absent from the CRA rates table. The worksheet still does not invent them. The groceries phase-out cents-per-dollar rate is still not on the indexation chart or in the RC4210 sections read. The post still says it is not published there. The overview also proposes a 2027 supplement of up to 50% of the 2026-27 amount and says that measure has not received royal assent. The post does not mention it and does not contradict the 25% increase the same page still prints for 2026 to 2031.

Checklist: 17/20 PASS. Item 6 N/A (not a money page). Item 20 N/A (family core). Item 14 MANUAL (Lighthouse is not run; the post adds no scripts). 2a and 4a PASS. 6a is recorded in the brief and is not scored, same as item 6. Closest 5-gram overlap 1.3%. Hero PASS (below). No dead links.

## cpp-disability-vs-dtc-vs-ltd

**PASS.** 67 rows for 68 extracted numbers: one value repeats inside one sentence and hashes to one row, and `missing` is 0. All rows match, dated 2026-12-14. Figures check PASS. Same checklist shape as the raise post: 17 PASS, 6 N/A, 20 N/A, 14 MANUAL. No FAIL. Closest overlap `cpp-disability-benefit-canada` 7.1%.

Confirmed on the pages: 2026 CPP disability `$610.46` and `$1,741.20`, combined maximum `$1,756.14` as of January 2026, ages 18–65, the 15-month retirement test, the 4-of-6 / 3-of-6 with 25 years contribution test, line 31600's 2025 amounts `$10,138` and `$5,914`, indexation `$10,341` / `$10,610` and supplements `$6,032` / `$6,189`, child disability benefit `$3,480` (2026) and `$3,570` (2027), calculation-page `$3,411` for July 2025–June 2026, Canada Disability Benefit `$204.20`, `$10,210` and `$14,294` for July 2026–June 2027, and the page's own warning that its examples and estimator are still on July 2025–June 2026 (`$200`, `$10,000`). FCAC's 60–85% and 60–70% ranges match. `$7,400` before tax in 2026, 15 hours a week, 120 calendar days, `$175`, and 90 days match.

Mismatches fixed:

- The "under 18" in the Canada Disability Benefit application sentence was sourced to line 31600. That line's 18 is the 2025 supplement. The row now points at the Canada Disability Benefit eligibility page, which is the page that says someone under 18 may apply up to six months early, that processing waits until the birthday, and that no decision or payment is made until after it.
- Line 10400 says contributions after 1967 that were not reported on a previous return are subtracted. The post said "did not deduct." It now follows the page.
- Form T2201's page describes the paper route. The digital-form-or-mail rule, and the ban on the submit-documents area, are on the disability tax credit overview. The sentences now say that.
- "After that only if you cannot do any job" was stronger than FCAC, which says some plans may pay for up to two years if you cannot return to your own job, and after two years you may continue if you cannot do any job. Narrowed to that.
- "Tax is not taken off automatically" now includes the page's condition: if you live in Canada.
- Volunteering or school is "more than 15 hours a week for 4 months or longer," not "more than four months."
- The three-month work trial is "may be able," matching the receiving page. Automatic reinstatement within two years is labelled as that page's example.
- The child disability benefit was called tax-free. The calculation page says Canada child benefit payments are not taxable; it does not use that sentence for the child disability benefit. The post now cites the calculation page for the not-taxable line and for `$3,411`, and the indexation chart for the maximums and the phase-out line. That calculation page was missing from Sources. It is listed now, reviewed December 14, 2026.
- The unlock sentence said "a child's supplement inside the Canada child benefit," which collides with the under-18 disability-amount supplement. It now names the child disability benefit.

The receiving page's earnings table rendered with a broken upper band (`$7,400-$20,971.54.09` beside `$20,971.45 or above`). The post does not state an upper dollar threshold. `$7,400` itself is printed clearly as the 2026 contact line.

Checklist: 17/20 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. 2a and 4a PASS. Hero PASS. No dead links.

## Heroes

Both files are 1024×1024 JPEG data under the `.png` name, under 400 KB, with IPTC `DigitalSourceType` `trainedAlgorithmicMedia`.

- `raise-higher-tax-bracket-myth-canada.png`: 224,803 bytes. Full-size view: a hand holding a blank envelope against a wool coat, brick house, snow. No text, logos, screens, documents, banknotes, or coins. The hand looks natural. Topic link is a pay envelope.
- `cpp-disability-vs-dtc-vs-ltd.png`: 206,368 bytes. Full-size view: an empty wheelchair by a sunlit window, snow and trees outside, a sofa and a blanket. No people, text, logos, screens, documents, banknotes, or coins. Topic link is the disability.

`tesseract` is not installed, so there was no OCR pass. The verdict is from the full-size view plus the file checks.

## Checks run

- `node scripts/content/figures.mjs check <slug> --date 2026-12-14` PASS for both (`figures-raise.log`, `figures-cppd.log`).
- `npm run build:preview` PASS (`build-preview.log`).
- `node scripts/content/sisters.mjs` PASS, 1,606 sister URLs (`sisters.log`). `content/sisters.json` is gitignored.
- `npm run content:check -- --date 2026-12-14 --out out --sisters content/sisters.json` PASS with item 14 MANUAL (`checklist-report.md`).
- `npm run build` PASS (`build.log`). Both posts are in `out/sitemap.xml`. `out/` is not committed.

## Could not verify, and not used as a figure

- Lighthouse (checklist item 14).
- OCR.
- The garbled upper CPP-disability earnings band, which the post does not quote.
- Canada Pension Plan section 42. The post does not cite it. It uses Service Canada's plain-language disability test.
- Ontario ministry bracket pages. They are not in the Sources list. The Ontario brackets in the post are the ones the CRA rates page prints under "Ontario rate: 2026."
