# Independent source check, 2026-12-24

Checker: fresh source checker 2026-12-24 (separate agent, not the writer).
Branch checked: `batch-2026-12-24` at `6e699c7f11caa318ca46fb473355e1c05d55b1a1`.
Work branch: `cursor/dec24-source-check-0a5c`.

Every Sources URL was opened on December 24, 2026 (America/Toronto). HTML was fetched with Playwright and system Chrome, with WebFetch used where Cloudflare or a certificate error blocked headless Chrome. The CSA Client Focused Reforms notice was read from the ASC PDF. Page text is under `pages/`.

Bright Data `scrape_batch` failed because the API token was rejected.

`node scripts/content/figures.mjs check <slug> --date 2026-12-24` passed for all 10. `npm run build:preview` and `npm run build` both exited 0. Checklist: `checklist-report.md`.

## Verdicts

| Post | Verdict | Checklist |
|---|---|---|
| `sewer-backup-insurance-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `tenant-insurance-canada-guide` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `earthquake-insurance-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `home-insurance-deductible-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `vacant-home-and-snowbird-home-insurance-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `fee-only-financial-planner-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `crm3-total-cost-reporting-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `mutual-fund-mer-and-trailing-commissions-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `switching-financial-advisors-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |
| `robo-advisor-vs-bank-advisor-canada` | PASS | PASS, item 4 WARN, item 14 MANUAL, items 6 and 20 N/A |

Passed: 10. Held: 0.

## Fixes

1. **Earthquake facility sentence.** The November 2026 legislation claim was not on the cited November 12, 2025 IBC article. IBC's live page `https://www.ibc.ca/issues-and-advocacy/climate/canada-must-prepare-for-a-catastrophic-earthquake` says that in November 2026 the federal government tabled legislation to establish the Canadian Earthquake Insurance Facility. That URL was added to Sources and the sentence now cites it.
2. **Deductible two-year window.** The IBC glossary does not print a two-year claim window. IBC's severe-weather FAQ does. That URL was added and the sentence now cites it.
3. **DSC ban wording.** The OSC May 7, 2021 release anticipated June 1, 2022. GetSmarterAboutMoney says the DSC option is banned as of that date. The mutual-fund answer and FAQ now use that split.
4. **CRM3 effective-date wording.** The opening now attributes January 1, 2026 to the CSA and CCIR notice, and January 1, 2027 to CIRO.
5. **Answer length.** After those wording fixes, the CRM3 and mutual-fund answer paragraphs were over 75 words. Both were shortened to 63 and 66 words.
6. **Figure logs.** Illustration dollars, review dates, and arithmetic were reclassified. Wrong source URLs were re-pointed when another Sources page printed the same value. Every row is stamped `match` on 2026-12-24.

## Checklist WARNs read

Item 4 WARN is first-person "I" in FAQ headings and in quoted reader scripts. Those lines are reader questions or scripts, not Andrew's experience. Item 4a passed.

Item 14 remains MANUAL. Lighthouse was not run. The posts add no scripts.

Item 15 passed against 1,836 sister-site URLs.

## Heroes

All ten heroes are 1024×1024, under 400 KB. `BLOG_HERO_VERSION` is `20261224`. No banknotes. Images were not regenerated.

## What was not verified

- Lighthouse / Core Web Vitals (checklist item 14).
- Bright Data, because the API token was rejected.
- NRCan Earthquakes Canada pages returned HTTP 403 to headless Chrome. WebFetch returned the western and eastern zone text on December 24, 2026.
- `aretheyregistered.ca` returned a certificate error and HTTP 403 to headless Chrome. WebFetch returned the National Registration Search page on December 24, 2026.
