# Independent source check, 2026-12-03 part C

Checker: cloud checker 2026-12-03 c (fresh, not the drafter). Sources re-read 2026-12-03 (UTC fetch times in each `pages/*.url`) with headless Chrome via Playwright. Page text is in `pages/`. Arithmetic is in `recheck.py`, which parses the CRA tables from those pages and does not import the drafter's `model.py`.

Both posts are already reachable from `src/data/posts.ts` through `batch20261203Posts`, which spreads `batch20261203CPosts`. Part B on this branch (`batch20261203BPosts` in `batch-2026-12-03-b.ts`) is an empty array and is already spread by the same day file. A second import would either do nothing (part B) or duplicate these two slugs (part C). No import was added.

The GST “register within 29 days” note, the student-loan 15% credit, the QST rate, and the `/ebooks/tax-guide/` $49 CTA are not in these two posts. They describe the 2026-12-02 part B pages. They were checked for and are absent here.

No dead links. Every source URL returned HTTP 200.

## ei-premiums-maximum-insurable-earnings-canada — PASS

Checklist: **17/20 PASS**, item 6 N/A (not a money page), item 14 MANUAL (Lighthouse is not run; the post adds no scripts), item 20 N/A (family `core`). No WARN. No FAIL. Script verdict: `PASS (manual items open)`. Words before Sources: **3,514**. Above the 2,200–3,000 aim; see padding below. Item 18 is a 2,000-word minimum and passed. 5-gram overlap closest is `ei-sickness-benefits-canada` at 2.6%.

Figures: **157 sourced, 34 derived, 9 example** (200 rows). All 200 `verify.status` = `match`, `checkedOn` 2026-12-03, `asOf` 2026-12-03. `node scripts/content/figures.mjs check ei-premiums-maximum-insurable-earnings-canada --date 2026-12-03` passed (`figures-ei.log`).

Distinct sources: **4**, all read today, all carry at least one sourced figure.

- CRA EI premium rates and maximums. Rendered table includes the “New 2027” row. `dcterms.modified` is **2025-09-16**. The post does not claim a later modified date. The 2027 dollars below are what the rendered table showed today.
- Service Canada self-employed premiums. Page details 2025-12-31. 2026 only.
- Service Canada self-employed eligibility. Page details 2025-12-31.
- Service Canada benefits for self-employed people. Page details 2026-08-07.

### What the pages say, and what was fixed

Published pairs, confirmed on the rendered CRA table and recomputed (half-up to the cent):

| Year | Outside Quebec | Quebec |
|---|---|---|
| 2026 | 1.63% of $68,900 = $1,123.07 employee, $1,572.30 employer | 1.30% = $895.70 employee, $1,253.98 employer |
| 2027 | 1.64% of $70,800 = $1,161.12 employee, $1,625.57 employer | 1.29% = $913.32 employee, $1,278.65 employer |

The 2025 federal row is still on the table: $65,700, 1.64%, $1,077.48. Employer is “1.4 times” the employee amount. No dollar in the post was changed. Derived cells (example incomes $40,000 and $60,000, the under-ceiling 2027 cells at $68,900, and the unrounded 1.4 products $1,572.298 and $1,625.568) match `recheck.py`.

Self-employed page, 2026 only: $1.63 per $100 up to $1,123.07, and in Quebec $1.30 per $100 up to $895.70. The Quebec paragraph says “This premium rate changes annually.” No 2027 self-employed premium is printed. Schedule 13’s name matches. After a benefit is paid, the page says you must keep paying for the duration of the self-employment and will not be able to withdraw.

Eligibility page: Canadian citizen or permanent resident; more than 40% of the voting shares; time on the business down more than 40% for at least one week; at least $9,254 of net self-employed earnings from January 1 to December 31, 2025; agreement in place at least 12 months. No 2026 earnings minimum is printed. The agreement path is My Service Canada Account, “View my agreement status (self-employed)”, then a letter.

Benefits page: up to 55% of earnings, maximum $729 a week in 2026. Six special benefits, named as the post lists them. Maternity cannot be shared. Parental can be shared. Sickness up to 26 weeks. Quebec is responsible for maternity, paternity, parental and adoption benefits. Insurable earnings are described as most compensation from employment, such as wages, tips, bonuses and commissions, and the CRA determines what counts.

Wording narrowed, no figures changed:

1. Dividends. The post said a person who pays themselves only dividends should not expect an EI deduction or an EI benefit. The benefits page does not say that. It now says the page does not name a dividend and that the CRA determines what is insurable.
2. Quebec split. The post said the self-employed page states that sickness, compassionate care, family caregiver benefits and regular EI stay with Service Canada. That page assigns maternity, paternity, parental and adoption to Quebec and still describes the other special benefits. It does not say regular EI stays federal. The sentence now follows that page. “Is not paid as an EI parental benefit” was dropped.
3. “The rate changes annually” is now attributed to the Quebec paragraph, which is where the page says it.
4. The opt-in steps now quote “View my agreement status (self-employed)” from the eligibility page.
5. “Does not insure a lost contract” and “regular benefits after a layoff are the employee program” now say the benefits page describes special benefits and does not describe regular benefits for a lost contract or a layoff.

### Hero

PASS. `public/images/blog/ei-premiums-maximum-insurable-earnings-canada.png` is 1024×1024, 154,733 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a kitchen table in winter, hands holding a blank envelope, a mug, a calculator with a blank screen. Button legends are not readable. No banknotes, coins, logos, or warped hands. Topic link is a pay-stub calculation. No OCR binary (`tesseract` is not installed).

### Open

- Length is 3,514 words before Sources, over the 2,200–3,000 aim. The extra length is the second year, the Quebec table, and the worked rows. Not cut. Not a checklist failure.
- Item 14 Lighthouse was not run.
- The CRA EI page’s `dcterms.modified` is 2025-09-16 while the rendered table includes 2027. Both were read today. The post relies on the rendered table and does not date the page as modified in 2026.
- $40,000 is also the 2007 maximum insurable earnings on the same CRA table. The post uses it as a labelled example income multiplied by the 2026 and 2027 rates. It does not cite the 2007 row.

## cpp-contributions-employees-self-employed-canada — PASS

Checklist: **17/20 PASS**, item 6 N/A, item 14 MANUAL, item 20 N/A. No WARN. No FAIL. Script verdict: `PASS (manual items open)`. Words before Sources: **3,440**. Same padding note. Item 18 passed. 5-gram overlap closest is the EI post at 1.2%.

Figures: **195 sourced, 32 derived, 14 example** (241 rows). All 241 match, checked and as-of 2026-12-03. Figures check passed (`figures-cpp.log`).

Distinct sources: **6** URLs in the Sources list, all read today. **5** carry a sourced figure. Line 30800 is cited for the base-credit title and was read; it does not own a separate logged dollar. The 2025 base-credit ceilings on that page ($3,356.10 outside Quebec, $3,661.20 for QPP only) are not restated. The post does not invent a 2026 or 2027 line 22215 maximum.

### What the pages say, and what was fixed

CRA rates page, `dcterms.modified` **2026-11-09** (the post’s “November 9, 2026”; the page prints `2026-11-09`):

| Year | YMPE | Exemption | Contributory | Rate | Employee max | Self-employed max |
|---|---|---|---|---|---|---|
| 2026 | $74,600 | $3,500 | $71,100 | 5.95% | $4,230.45 | $8,460.90 |
| 2027 | $76,700 | $3,500 | $73,200 | 5.75% | $4,209.00 | $8,418.00 |

CPP2 page, same modified date 2026-11-09. Rate 4% in 2024, 2025, 2026 and 2027. 2026: YAMPE $85,000, employee $416, self-employed $832. 2027: YAMPE $87,400, employee $428, self-employed $856. 2025 employee maximum on that table is $396 (the post’s $396.00).

The about-CPP page says: 4.95% from 2003 to 2018; from 2019 to 2023 the rate rose from 4.95% to 5.95%, described as the 4.95% base plus a first additional contribution of 1%; from 2024, CPP2 at 4.0% between the two ceilings. It does not print a 2027 split of 5.75%. The post does not invent 4.75%. Self-employed: more than $3,500, calculate on line 22200, line 31000, line 42100 and Schedule 8.

Line 22215 (page details 2026-01-20), written with 2025 figures: maximum deduction $1,074.00 = $678.00 + $396.00. 2025 YMPE $71,300, YAMPE $81,200. No 2026 or 2027 deduction maximum. CPP and QPP base rates are different. The post does not state a QPP rate, ceiling, or a QST rate.

Line 22200 (2025 return): boxes 16, 16A, 17 and 17A; losses do not reduce CPP already paid on employment; proration includes turning 18 or 70, a CPP disability pension, a working-beneficiary election, and a 2025 death; the CRA may prorate the basic exemption if CPP retirement benefits started in 2025. Related links title line 31000 as the base on self-employment and line 42100 as contributions payable. The page also shows the line “For individuals 60 to 70 years of age only” above the working-beneficiary link. The calculation body is the general 2025 return, including age 18. The post does not claim the page is limited to ages 60–70.

Derived rows were recomputed from the parsed 2026 and 2027 rates: exemption $3,500; $26,500 and $51,500; $1,576.75, $1,523.75, $3,064.25, $2,961.25; CPP2 bands $10,400 and $10,700; $216.00 and $132.00 at $80,000; both halves at $55,000 are $6,128.50. Published maximums equal the same formulas. No dollar in the post was changed.

Wrong `sourceUrl` values, re-pointed. The dollars were already right. The block’s first link had been line 22215, which does not print these figures:

1. “4.95% base plus a 1% first additional contribution” (both sentences) now cites the about-CPP page.
2. “4.0%” from 2024 now cites the about-CPP page.
3. “more than $3,500, you have to contribute” now cites the about-CPP page.
4. “$87,400 in 2027” now cites the CPP2 table.
5. “The 5.95% you see on a 2026 pay stub” and “the entire $4,230.45” now cite the CPP rates table.
6. “Adding $678.00 and $396.00 gives the $1,074.00” now cites line 22215, which prints those three figures. The comparison with the 2025 CPP2 maximum stays on the CPP2 table, which prints $396.

Wording narrowed:

1. Line titles. The about page names line 22200, line 31000, line 42100 and Schedule 8. It does not print the line titles. Those titles are now attributed to the line 22200 page and its related links.
2. The pension section no longer says the pension uses dropouts and start age, or that paying both halves records earnings once and does not record them twice. The rates page prints one self-employed maximum. It does not print the pension.
3. The earlier “does not double the earnings that count” sentence now says the rates page prints one self-employed maximum and does not print a second maximum for having paid both halves.

### Hero

PASS. `public/images/blog/cpp-contributions-employees-self-employed-canada.png` is 1024×1024, 185,366 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a workshop bench, hands sorting blank envelopes, a thermos and a tape measure, a maple outside the window. Hands are not warped. No readable text, logos, screens, banknotes, or coins. Different composition from the EI hero. Topic link is a self-employed pay stack. No OCR binary.

### Ebook CTA

Both posts link `/ebooks/government-benefits-guide/` at **$29 CAD**. That book is in `src/data/ebooks.ts` at price 29, and the preview build exports `/ebooks/government-benefits-guide`. The government-benefits category map points at the same book. Item 19 passed with `end CTA: government-benefits-guide`. These posts do not use `/ebooks/tax-guide/`.

### Title

The CPP title is “CPP Contributions: 2026 and 2027 Rates, YMPE and What You Pay” (61 characters). Item 9 matched 3/3 query words for “cpp contributions 2026 2027”. The slug has no year. The brief on this branch already uses this title.

### Open

- Length is 3,440 words before Sources, over the 2,200–3,000 aim. Not cut. Not a checklist failure.
- Item 14 Lighthouse was not run.
- Line 22200’s “For individuals 60 to 70 years of age only” line is not restated. The post’s proration sentence follows the 2025 body (18 or 70), which is on the page.
- Line 30800’s 2025 base-credit ceilings ($3,356.10 and $3,661.20) are not restated. No 2026 base-credit maximum is invented.
- QPP rates are not stated. No provincial sales-tax rate is stated.

## Builds

- `npm ci` succeeded.
- `npm run build:preview` exited 0 (`build-preview.log`). `/ebooks/government-benefits-guide` is in the export.
- `node scripts/content/sisters.mjs` exited 0 (`sisters.log`): 1,969 sister URLs.
- `npm run content:check -- --date 2026-12-03 --out out --sisters content/sisters.json --report qa/figs/2026-12-03/checker-c/checklist-report.md` exited 0.
- `npm run build` exited 0 (`build.log`).

`out/` and `.next/` are not part of the commit. `content/sisters.json` is gitignored.
