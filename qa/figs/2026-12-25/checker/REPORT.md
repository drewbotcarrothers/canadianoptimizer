# Independent source check, 2026-12-25

Checker: fresh source checker 2026-12-25 (separate agent, not the writer).
Branch checked: `batch-2026-12-25` at `5d980f59ad4ccaeeeab27920622b661ea1002a5b`.

Every Sources URL was opened on December 25, 2026 (America/Toronto). HTML was fetched with Playwright and system Chrome. The FSRA joint-and-survivor PDF (`https://www.fsrao.ca/media/9331/download`) did not download as a PDF in headless Chrome; WebFetch returned the six-page guidance text the same day. OSFI LIF and unlocking pages keep the tables and charts behind collapsed `<details>`; those were read from the saved HTML and from WebFetch. FSRA leaving-job accordions were read from the saved HTML. Page text is under `pages/`.

Bright Data `scrape_batch` failed because the API token was rejected.

`node scripts/content/figures.mjs check <slug> --date 2026-12-25` passed for all 10. `npm run build:preview` and `npm run build` both exited 0. Checklist: `checklist-report.md`.

## Verdicts

| Post | Verdict | Checklist |
|---|---|---|
| `open-vs-closed-mortgage-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `collateral-charge-mortgage-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `variable-rate-mortgage-trigger-rate-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `mortgage-blend-and-extend-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `assumable-mortgage-canada` | PASS | PASS, item 14 MANUAL, items 6 and 20 N/A |
| `workplace-survivor-pension-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `lira-vs-lif-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `pension-vesting-locked-in-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `lira-vs-rrsp-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `employer-pension-leaving-job-options-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |

Passed: 10. Held: 0.

## Live figures confirmed on December 25, 2026

- FCAC open/closed, privilege, penalty example `$200,000` / `6%` / `36` months / `$3,000` / `$12,000`, 21-day renewal, standard vs collateral charge, assumable rules, blend illustration `5.5%` / `24` / `4%` / `4.6%`, trigger rate and trigger point, `$300,000` payment table `$1,745` / `$2,009` / `$2,101`.
- Bank of Canada December 9, 2026: overnight target `2.75%`, Bank Rate `3%`, deposit rate `2.70%`, next announcement January 27, 2027.
- OSFI: immediate vesting, two-year locking-in, 60% joint-and-survivor, Jack illustration `$1,000` / `$850` / `$510` / `$930`, 30-day and 60-day clocks, 2026 YMPE `$74,600`, 2026 LIF maxima `5.2096%` / `6.0272%` / `7.0804%` using November 2025 V122487 `3.49%`.
- FSRA: Ontario 60% survivor minimum, 12-month waiver window, January 1, 1988 start, 30-day statement, 50% cost rule, 4% / 20% small-amount tests, 24-month MEPP clock with December 1, 2018 and December 1, 2020.
- CRA: locked-in RRSP / LIRA wording, 2026 RRSP limit `$33,810`, 18%, withholding `10/20/30%` and Quebec `5/10/15%`, age-71 options, December 31 contribution deadline.

## Fixes

1. **Grammar.** `assumable-mortgage-canada` said "In a ordinary purchase". Changed to "In an ordinary purchase".
2. **Figure logs.** Site review dates classified as example. Wrong source URLs re-pointed when another Sources page printed the same value: OSFI LIF table ages, OSFI unlocking ages and YMPE dollars, CRA December 31 contribution deadline. Derived blend steps and `$14,920` recomputed. Every row is stamped `match` on 2026-12-25.

No sourced dollar, rate, or statutory threshold in the posts was wrong against the live page.

## Checklist WARNs read

Item 4 WARN is first-person "I" in FAQ headings and in quoted reader scripts. Those lines are reader questions or scripts, not Andrew's experience. Item 4a passed.

Item 14 remains MANUAL. Lighthouse was not run. The posts add no scripts.

Item 15 passed against 1,836 sister-site URLs. Highest in-site 5-gram overlap is 6.0% (`lira-vs-lif-canada` vs `lira-vs-rrsp-canada`).

## Heroes

All ten heroes are 1024×1024, under 400 KB, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia`. `BLOG_HERO_VERSION` is `20261225`. Images were not regenerated.

## What was not verified

- Lighthouse / Core Web Vitals (checklist item 14).
- Bright Data, because the API token was rejected.
- Headless Chrome did not save the FSRA PDF bytes. WebFetch returned the guidance text on December 25, 2026, including the 60 percent minimum and the 12-month waiver window.

## Page status, December 25, 2026

All 26 Sources URLs returned HTTP 200.
