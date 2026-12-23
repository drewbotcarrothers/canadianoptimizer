# Independent source check, 2026-12-23

Checker: fresh source checker 2026-12-23 (separate agent, not the writer).
Branch checked: `batch-2026-12-23` at `6fd5b742bd548f85f099efd0b679a01cb13409dc`.
Work branch: `cursor/dec23-source-check-07b9`.

Every Sources URL was opened on December 23, 2026 (America/Toronto). HTML was fetched with Playwright and system Chrome. PDFs used Playwright or curl plus `pdftotext`. Page text, HTTP status, and fetch time are under `pages/`. Fetch log: `fetch.log`. Arithmetic is in `recheck.py`.

Bright Data `web_fetch` failed because the API token was rejected. Sun Life returned HTTP 403 and an empty body to headless Chrome, curl HTML, and WebFetch. Headed Chrome then opened the cited Sun Life page and two related Sun Life pages with HTTP 200. The 60-day Health Coverage Choice window is printed on the cited page.

`node scripts/content/figures.mjs check <slug> --date 2026-12-23` passed for all 10. `npm run build:preview` and `npm run build` both exited 0. Checklist: `checklist-report.md`.

## Verdicts

| Post | Verdict | Figures after re-check | Checklist |
|---|---|---|---|
| `winter-tire-discount-car-insurance-canada` | PASS | 102 sourced, 12 derived, 7 example. All 121 match. | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `at-fault-accident-car-insurance-canada` | PASS | 42 sourced, 22 example. All 64 match. | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `comprehensive-vs-collision-car-insurance-canada` | PASS | 17 sourced, 30 example. All 47 match. | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `gap-insurance-and-depreciation-waiver-canada` | PASS | 46 sourced, 25 example. All 71 match. | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `young-and-new-driver-car-insurance-canada` | PASS | 35 sourced, 15 example. All 50 match. | PASS, item 14 MANUAL, items 6 and 20 N/A |
| `cpp-dropout-years-early-retirement-canada` | PASS | 158 sourced, 38 example. All 196 match. | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `sequence-of-returns-risk-early-retirement-canada` | PASS | 60 sourced, 16 derived, 23 example. All 99 match. | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `bridging-early-retirement-before-cpp-oas-canada` | PASS | 139 sourced, 5 derived, 28 example. All 172 match. | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `health-insurance-early-retirement-canada` | PASS | 100 sourced, 19 example. All 119 match. | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `coast-fire-and-barista-fire-canada` | PASS | 79 sourced, 42 example. All 121 match. | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |

Passed: 10. Held: 0.

## Fixes

1. **Sun Life 60-day window.** Headless fetches returned 403. Headed Chrome opened `https://www.sunlife.ca/en/choices/leaving-group-benefits/` on December 23, 2026. The page says Health Coverage Choice must be applied for within 60 days of when workplace coverage ends, with no medical exam and no health questions, for Canadian residents ages 18 to 74 covered by a provincial or territorial health plan. It also says 31 days for guaranteed-issue life conversion. The figure stayed. Screenshots are in `screenshots/`.
2. **Bridging 14 percent bracket.** The CRA indexation chart lists the income where the 20.5 percent bracket begins. It does not print 14 percent. The post now cites the CRA 2026 rates page, which taxes $0 to $58,523 at 14 percent. That URL was added to Sources.
3. **Comprehensive provincial claims.** The $200,000 Basic Vehicle Damage figure is on ICBC's not-responsible page, not the responsible page. Manitoba all-perils wording is on MPI's Basic all-perils page. Both URLs were added and the sentences now cite them.
4. **OPCF 43A.** The industry forms URL returned HTTP 403. The post now cites FSRA's live OPCF 43A page, last updated February 1, 2026.
5. **Health coverage.** RAMQ's compulsory drug-coverage sentence is on the prescription-drug hub, which was added. The AHCIP sentence now uses the not-covered list the Alberta page prints, instead of an unsourced "supplementary insurance" line.
6. **Coast FIRE groceries benefit.** The July 2026 replacement date is on the CGEB overview page, which was added. The $60,012 threshold stays on the eligibility page.
7. **Winter-tire example wording.** The lead-in said the examples used 2 percent and 5 percent. The Ontario box uses 3 percent. The lead-in now says 3 percent.
8. **Figure logs.** Illustration dollars, review dates, and arithmetic that had been marked sourced were reclassified. Wrong source URLs were re-pointed when another Sources page printed the same value.

## Sun Life live quotes, December 23, 2026

From `https://www.sunlife.ca/en/choices/leaving-group-benefits/`, headed Chrome, HTTP 200:

- "You will have 31 days to do so for guaranteed issue life insurance and 60 days for other insurance coverage."
- "Are you or your spouse a Canadian resident ages 18 - 74? Are you also covered by a provincial or territorial health plan? If so, you can apply to replace your workplace medical and dental coverage. You must do so within 60 days of when your workplace coverage ends. There's no medical exam, and we won't ask any health questions when you apply."

## Checklist WARNs read

Item 4 WARN is first-person "I" in FAQ headings and in quoted broker or reader scripts. Those lines are reader questions or scripts, not Andrew's experience. Item 4a passed.

Item 14 remains MANUAL. Lighthouse was not run. The posts add no scripts.

Item 15 passed against 1,836 sister-site URLs (399 + 151 + 68 + 1,222).

## Heroes

All ten heroes are 1024×1024, under 400 KB, and carry IPTC `trainedAlgorithmicMedia`. No banknotes. Images were not regenerated.

- Winter tire: snow tire on a dark car. No readable text.
- At-fault: two cars after a winter crash. A Toyota grille emblem is visible.
- Comprehensive: tree limb on a blue car. No readable text.
- Gap: new silver crossover in a driveway. Plate area is blank.
- Young driver: teen at the wheel with an adult passenger. Faces are visible. No readable text.
- CPP dropout: hands dropping coins into a jar. Coins read as mixed gold and silver pieces; some faces are not clearly Canadian.
- Sequence of returns: couple at a table with wooden blocks. Topic link is indirect.
- Bridging: two empty chairs on a dock. Topic link is the waiting gap, not a pension form.
- Health: pharmacist handing a blank bag to a couple. No readable text.
- Coast FIRE: person pouring coffee. Matches the Barista FIRE label.

## What was not verified

- Lighthouse / Core Web Vitals (checklist item 14).
- OCR. No OCR tool was installed. Heroes were viewed at full size.
- Bright Data, because the API token was rejected.
- FSRA media PDFs and the RAMQ covered-services page returned 403 to Playwright. WebFetch returned the form text, the certificate data elements, and the RAMQ covered-services text on December 23, 2026.
