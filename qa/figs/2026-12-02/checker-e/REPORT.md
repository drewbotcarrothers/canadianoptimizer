# Independent source check, 2026-12-02 part e

Fresh checker. Not the drafter. Sources re-read on December 2, 2026 (America/Toronto) in headless Chrome via Playwright. Page text and `.url` files (requested URL, final URL, HTTP status, fetch time) are in `pages/`. Every final page returned HTTP 200. No dead link remains. `curl` was not used for canada.ca.

| Post | Verdict |
|---|---|
| `cpp-pension-sharing-spouses-canada` | **PASS** |
| `cpp-child-rearing-provision-canada` | **PASS** |

No unresolved mismatch, dead source, unsourced extracted number, or checklist FAIL remains. Item 14 is MANUAL (Lighthouse was not run). Items 6 and 20 are N/A. The checklist's own verdict line is "PASS (manual items open)" because item 14 is MANUAL. That is not a FAIL.

Arithmetic was recomputed in `recheck.py`. The drafter's `model.py` was not imported.

## cpp-pension-sharing-spouses-canada

**PASS.**

Figures after the text edit and `recheck.py`: sourced 77 (77 match), derived 31 (31 match), example 16 (16 match). Distinct figure `sourceUrl`s: 8, the same eight pages as the Sources list. `node scripts/content/figures.mjs check cpp-pension-sharing-spouses-canada --date 2026-12-02` PASS (129 numbers, 124 rows, 0 missing). One stale row was dropped on re-extract: the digit 60 in the single-assignment sentence, which now follows the statute's "sixty years of age."

Checklist: 17 PASS, item 6 N/A (not a money page; family core), item 20 N/A (family core), item 14 MANUAL. 0 FAIL, 0 WARN. Overlap with `pension-income-splitting-canada` 2.0%. Words before Sources 4,401. Answer paragraph 73 words. Agent checks 2a and 4a recorded in the brief by `cloud checker 2026-12-02 e (fresh)` on 2026-12-02. 6a is recorded there as not a money page; the checklist does not print 6a unless `money` is true.

Hero: **PASS.** `public/images/blog/cpp-pension-sharing-spouses-canada.png`, 1024×1024, 195,467 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: two empty wooden chairs, two mugs and a teapot at a kitchen table, snow and spruce through the window. No text, logos, screens, documents, banknotes, coins, or people. Topic link is a couple's household. `tesseract` is not installed, so there was no OCR pass.

### Drafter flags, confirmed and left as written

- The pension-sharing page says "Pension sharing starts as soon as we approve your application. A pension-sharing arrangement cannot be backdated." Subsection 65.1(10) says an assignment "commences with the month following the month in which the application for the assignment is approved." Both sentences are in the post, and the post says they are not the same and does not collapse them. The practical reading only states the overlap both sources support (nothing is paid for months before approval) and the statute's commencement month. It does not claim the public page says "the following month."
- The mail block still names the survivor's pension and children's benefits application, ISP1300, and the deceased contributor's social insurance number. The same page's online steps say to select "Apply for Canada Pension Plan pension sharing." The post points readers to that online application and tells them not to file ISP1300 for two living spouses. The cancellation form the page names is ISP1014. That is the right instruction.
- The public page's CPP-and-QPP branch still adds the month of a legal separation. Subsection 65.1(11) still does not print that branch as its own paragraph. The post already says so.
- Section 65.1, read today, is current to November 12, 2026 and was last amended October 31, 2026. The Sources line matches. The Act index page says the same dates and is not a cited source.

### Mismatches found and what changed

- 9.9%, 11.9%, and the January 1, 2019 introduction of the enhanced contribution rate were logged against section 65.1. Section 65.1 does not print those rates. They are in the amount page's "Base component" and "Enhanced component" definitions (the popups opened from those words): a 9.9% rate shared equally, and an 11.9% rate shared equally, introduced January 1, 2019. The three rows now cite `https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html`. The dollars in the example did not depend on these rates, so nothing was recomputed from them.
- In the labelled-example paragraph, 360 months, 480 months, $80,000 and $30,000 had been logged as sourced facts. They are chosen example inputs. $3,600 and $234 in that same sentence had been logged against the CRA rates page. They are the example's own arithmetic. They are now example and derived rows. The 14% and 20.5% in that sentence stay sourced: the 2026 federal table taxes the portion up to $58,523 at 14% and the portion from $58,523.01 to $117,045 at 20.5%. Both example incomes, before and after the $3,600 move, stay inside those bands.
- The single-assignment sentence said the non-contributor "has reached 60." Subsection 65.1(7) says "sixty years of age." The sentence now uses the statute's words. The digit 60 elsewhere in the post is the public page's "at least age 60."
- `cpp-benefit/amount.html` returns HTTP 301 to `/cpp/amount.html`, which is the page that states the amount-page claims. The Sources link now uses the 200 URL.

Derived rows recomputed in `recheck.py`: 0.5 × (360/480) × 1,200 = 450; 0.5 × (360/480) × 400 = 150; 1,200 − 450 + 150 = 900; 400 − 150 + 450 = 700; combined 1,600; net monthly move 300; 300 × 12 = 3,600; 80,000 − 3,600 = 76,400; 30,000 + 3,600 = 33,600; 3,600 × 0.205 = 738; 3,600 × 0.14 = 504; 738 − 504 = 234.

### Length

4,401 words before Sources, above the guide's about 2,000–3,000. Checklist item 18 is a floor of 2,000 and PASSes. I did not find a section added only to lengthen the page. The long sections are the three joint periods in section 65.1 and the credit-splitting tests (12, 36 and 48 months) that keep sharing from being confused with a credit split. The post already refuses to restate the pre-1987 credit-split branches. The answer paragraph is 73 words: inside the checklist's 35–75, above the guide's 40–60. It is one condition per sentence, so it was not cut.

### Left as published, and not a post error

The amount page still prints "spouse ro common-law partner." The post does not copy that typo. The credit-splitting case study still says the last calendar year a couple is together is always excluded. The post attributes that sentence to the case study. Line 11400 is still the instruction for benefits received in 2025. Box 20 is total CPP or QPP benefits. The page still does not print a 2026 slip layout or a separate box titled retirement pension.

## cpp-child-rearing-provision-canada

**PASS.**

Figures: sourced 27 (27 match), derived 18 (18 match), example 5 (5 match). Distinct figure `sourceUrl`s: 5. Sources list: 6, all fetched today at HTTP 200. The credit-splitting page is in the Sources list and was read; the post uses it for the qualitative overlap with the general drop-out and the child-rearing provision, and that page contributes no extracted number. `figures.mjs check` PASS (53 numbers, 50 rows, 0 missing).

Checklist: 17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. 0 FAIL, 0 WARN. Overlap with `cpp-disability-benefit-canada` 2.7%. Words before Sources 2,952. Answer paragraph 75 words, the top of the checklist's 35–75 band and above the guide's 40–60. Agent checks 2a, 4a, and 6a (not a money page) recorded the same way.

Hero: **PASS.** `public/images/blog/cpp-child-rearing-provision-canada.png`, 1024×1024, 199,545 bytes, JPEG under the `.png` name, `trainedAlgorithmicMedia` present. Full-size view: a small pair of rubber boots beside a larger pair, a knit cardigan on a coat hook, a maple through a glass door. No text, logos, screens, documents, banknotes, coins, or people. Topic link is a child and a caregiver at home. No OCR tool was installed.

### Drafter flags, confirmed

- Neither the child-rearing page nor the amount page says whether dropped caregiving months sit inside the "up to 8 years" of lowest earnings or on top of them. The post does not add them. The labelled example removes only the seven zero years.
- No sample drop-in credit, percentage, or dollar is published. None was added. The drop-in remains: enhanced contributions from the five years before caregiving, only when those credits are higher than actual earnings, for low or no earnings after January 1, 2019.
- The 70% disability credit (six years before the disability) is on the amount page, and that page says you do not apply for it. It is not used as a child-rearing rate.
- The 28-day and 120-day clocks are on the retirement apply page, for that application. The child-rearing page prints no processing time of its own. The post says that.
- The child-rearing page does not say two parents can both be the primary caregiver for the same months, and it does not print a rule for a child born on or before December 31, 1958. The post does not invent either rule.

### Mismatches found and what changed

- The FAQ's "after January 1, 2019" had been cited to the amount page. That page's January 1, 2019 is the date the enhanced contribution rate was introduced. The child-rearing page is the page that limits the drop-in to months of low or no earnings after January 1, 2019. The row now cites the child-rearing page. The date did not change.
- `cpp-benefit/amount.html`, `cpp-benefit/apply.html`, and `cpp-benefit/eligibility.html` each return HTTP 301 to `/cpp/amount.html`, `/cpp/apply.html`, and `/cpp/eligibility.html`. The Sources links and the figure rows now use the 200 URLs. The figures on those pages are unchanged: base 9.9% and enhanced 11.9% introduced January 1, 2019; up to 8 years and the best 40 years; 70% of the six years before disability; contributions stop at 70; age 60 and at least one valid contribution; 28 days online and 120 days on paper for the retirement application.
- The payment-amounts table still shows a 2026 retirement maximum at 65 of $1,507.65 and a July 2026 average for new beneficiaries of $858.34. The note still says the maximums are for benefits beginning in January 2026 and that maximums increase every month because of the enhancement.

Derived rows recomputed in `recheck.py`: 32 × 50,000 = 1,600,000; 32 + 7 = 39; 1,600,000 / 39 = 41,025.6410…, rounded to the cent = 41,025.64; 1,600,000 / 32 = 50,000; 50,000 − 41,025.64 = 8,974.36. These are averages of the labelled earnings, not a CPP formula and not a pension.

## Checks run

- `npm ci`
- `npm run build:preview` (exit 0) → `build-preview.log`
- `node scripts/content/sisters.mjs` (exit 0; `content/sisters.json` has 1,968 URLs) → `sisters.log`
- `npm run content:check -- --date 2026-12-02 --out out --sisters content/sisters.json --report qa/figs/2026-12-02/checker-e/checklist-report.md` (exit 0)
- `node scripts/content/figures.mjs check` for both slugs (exit 0) → `figures-check.log`
- `npm run build` (exit 0) → `build.log`. Both posts are in the production `out/blog/` HTML and in `out/sitemap.xml`.
- `out/` and `.next/` were not committed. `content/sisters.json` is generated and was not committed.

## Not verified

Lighthouse was not run (checklist item 14 MANUAL). No OCR binary was installed; hero review is the full-size visual check plus the file metadata. The 9.9% and 11.9% sentences are in the amount page's definition popups, which are in the page HTML and in `textContent`, and are not in the collapsed-body `innerText` until the definition is opened. Paragraphs 49(c), 49(d) and 55.1(2) are cross-referenced by section 65.1 and are not restated; those other sections were not fetched as separate pages.
