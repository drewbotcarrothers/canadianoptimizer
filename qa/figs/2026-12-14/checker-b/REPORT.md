# Independent source check — 2026-12-14 part b

Checker: cloud checker 2026-12-14 b (fresh, not the drafter). Branch `check-2026-12-14-b`. Posts registered in `src/data/nov2026/batch-2026-12-14-b.ts`: `espp-canada-tax`, `online-seller-taxes-canada`. No post was dropped or renamed.

Every source URL under both Sources lists was opened today with headless Chrome (Playwright). Each fetch is in `pages/*.url` (requested URL, final URL, HTTP status, start and fetch time, America/Toronto). Body text is in `pages/*.txt`. `*.full.txt` is `textContent` from the same fetch, which includes Canada.ca tabs that `innerText` leaves collapsed. All 13 URLs returned HTTP 200. No dead links.

Hubs, confirmed in `src/data/taxonomy.ts`: ESPP is `taxes/investment-tax`. Online selling is `taxes/self-employed-business-tax`. Ebook CTAs, confirmed live in `src/data/ebooks.ts`: ESPP → `/ebooks/tax-guide/` ($49). Online seller → `/ebooks/self-employed-guide/` ($29).

## espp-canada-tax — PASS

Figures: 39 sourced, 0 derived, 47 example (86 rows). 39/39 sourced match. 47/47 example match. 0 mismatch left open. Distinct sources: 3, all listed and all used on sourced rows (Guide T4130, Guide T4037 Capital Gains – 2025, Form T1135 page).

Checklist: 17 PASS, 2 N/A, 1 MANUAL, 0 FAIL. Item 6 N/A (family core, not a money page). Item 20 N/A (family core). Item 14 MANUAL (Lighthouse is not run by the script; the post adds no scripts). 2a PASS, 4a PASS, 6a recorded N/A in the brief. Words before Sources: 4,055. Overlap with the closest post: 2.0% (`foreign-property-t1135-canada`).

Hero: PASS. `public/images/blog/espp-canada-tax.png` is 1024×1024, 307,125 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a brick-and-glass office, a bicycle at a rack, snow, bare tree. No text, logos, screens with readable content, documents, banknotes, coins, or people. Topic link is a Canadian workplace, which is the employment side of a purchase plan. Tesseract is not installed, so there was no OCR pass.

Reviewed December 14, 2026 is on the Sources list, and the disclaimer says the guides were read that day. Verified rows have `asOf` 2026-12-14.

### Mismatches found and fixed

1. The March 4, 2010 sentence said the deferral election is unavailable for options "not granted by such a corporation," and "such" picked up the previous sentence's arm's-length qualifier. Guide T4037 says the election is no longer available for an option exercised after 4 pm Eastern Time on March 4, 2010 that was not granted by a Canadian-controlled private corporation. The sentence now says that, and leaves the arm's-length condition on the deferral sentence where the guide puts it. No figure value changed.

No sourced amount was wrong. The illustration (80 shares, $25, $21.25, benefit $300, cash $1,700, cost base $2,000, sale $28, proceeds $2,240, commission $40, gain $200) recomputes in `recheck.py`. The one-half deduction is not applied. Those dollars are labelled as an illustration.

### Drafter items left open, resolved

- The adjusted-cost-base addition in Guide T4037 is printed under eligible securities (purchase price plus the benefit included, even if the deduction was claimed). The guide does not print a second addition for a plan that fails the price test. The post already says that. Left as written.
- A 2026 inclusion rate is still not stated. On the 2025 guide read today, the March 13, 2025 share example says fifty percent of that capital gain would be taxable, the glossary defines the inclusion rate for 2024 as one-half, and a later sentence says the inclusion rate for 2025 is 50%. None of those is a 2026 rate. The post was not given one.
- Income Tax Folio S5-F4-C1 is only the pointer Guide T4037 names. This check did not quote the folio. Justice Laws was not needed; the post quotes the guides, not the Act.
- In-kind RRSP/TFSA results are still not stated. The post links the existing in-kind page.

### What this check confirmed on the pages

Guide T4130: ESPP benefit is value minus the amount paid; inclusion generally in the year of acquisition; box 14 and code 38; code 90 instead of 38 for a benefit received in 2025 or from June 25, 2024 to December 31, 2024; codes 90, 91, and 92 not used after 2025; paragraph 110(1)(d) including the price-not-below-fair-market-value condition and July 1, 2021; code 39; one-half deduction; CCPC timing after May 22, 1985; paragraph 110(1)(d.1); code 41; security options not insurable, no EI premiums. The guide's own wording on CPP and withholding for an arm's-length CCPC disposition is "no CPP contribution or no income tax withholding requirement." The next sentence requires both CPP and income tax in all other cases. The post's "and" follows that contrast. It was not rewritten.

Guide T4037: eligible-employee 10% specified-shareholder line; line 24900 one-half of the 2025 benefit; the employee-option benefit is not eligible for the capital gains deduction; eligible-security cost base; lines 1 and 4 of Part 3; foreign-currency conversion at each step; the $200 foreign-currency reporting line; Bank of Canada, with Bloomberg, Thomson Reuters, and OANDA named.

Form T1135 page: more than $100,000; Part A more than $100,000 but less than $250,000 throughout the year; Part B $250,000 or more; April 30 for individuals who are not in the self-employed filing group; three-year reassessment extension.

## online-seller-taxes-canada — PASS

Figures: 47 sourced, 0 derived, 49 example (96 rows). 47/47 sourced match. 49/49 example match. 0 mismatch left open. Distinct sources on the Sources list: 11, all fetched today. Sourced rows use 8 of those URLs. Form T2125 and the inventory line numbers (8300, 8500, 8320, 8340, 8360, 8519, 9275) are in the prose and on the chapters, and the figures extractor skips a number that follows "line" or "Form", so they are not rows. They were checked in the prose against the chapters.

Checklist: 17 PASS, 2 N/A, 1 MANUAL, 0 FAIL. Same pattern as the ESPP post (items 6 and 20 N/A, item 14 MANUAL). 2a PASS, 4a PASS, 6a recorded N/A. Words before Sources: 3,952. Overlap with the closest post: 2.6% (`gst-hst-registration-small-supplier-canada`).

Hero: PASS. `public/images/blog/online-seller-taxes-canada.png` is 1024×1024, 119,040 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: blank cardboard boxes and a roll of kraft paper on a dining table, plant, winter light, no labels, no people, no logos, no text. Topic link is packing goods to ship. No OCR pass (tesseract is not installed).

Reviewed December 14, 2026 is on every Sources item. Verified rows have `asOf` 2026-12-14.

### Mismatches found and fixed

1. The export paragraph was shorter than the imports-and-exports page. It said goods "may be zero-rated, taxed at 0%, when they are exported," and it dropped two conditions the page prints: the common carrier or consignee must be retained by the supplier (on the recipient's behalf) or by the recipient's employer, and electricity, crude oil, natural gas, or a good moved by a wire, pipeline, or other conduit also needs a purchaser who is not registered. The paragraph now follows the page, including "depending on the situation." The 0% figure is unchanged and is on that page.
2. The non-resident rebate sentence omitted "other than excisable goods, wine, and gasoline" and that other conditions apply. Both are now in the sentence. The 60 days and Form GST189 are on the same page.
3. "The page says you may have to pay interest and a penalty if you do not pay the full amount on time" is stronger than the instalment page. That page's visible line is a section heading, "How instalment interest and penalty is charged." The sentence now says the page includes that section. The $3,000 / $1,800 test, the 2026-and-either-2025-or-2024 years, and the dates (March 15, June 15, September 15, December 15, farmers and fishers December 31, April 30 lump sum) match the instalment page and were not changed.
4. The illustration said the $720 workspace amount is allowed "because $8,540 of income remains before it." $8,540 is the net after the $720. Income before that claim is $9,260 ($12,500 − $2,160 − $900 − $180), which is above $720, so the guide's loss limit does not cut the example. The sentence now says $8,540 is the net after the claim and that income before the claim is higher. $9,260 is not printed, so no new figure was added. `recheck.py` asserts both.
5. The 0% row had an empty `sourceUrl` because that paragraph did not link the exports page. The 60-day row pointed at the GST/HST registration page, which is the paragraph's first link and does not state the 60 days. Both rows now point at `charge-collect-imports-exports.html`, which states them. The opening sentence of the export section now links that page.

No published threshold was wrong. The seller-year illustration ($18,400 − $400 = $18,000; $1,200 + $6,400 − $2,100 = $5,500; gross profit $12,500; expenses $3,960; net $8,540) recomputes in `recheck.py`. The $5,500 is this page's subtraction of the three amounts Guide T4002 says you need. The chapter does not print that equation. The post already says so.

### Drafter items left open, resolved

- Cost of goods sold is opening, purchases, and closing, and gross profit is gross business income minus that cost. Confirmed in Guide T4002 Chapter 2. The equation is the illustration's, labelled as such.
- The chapters do not name Etsy, eBay, Shopify, Amazon, or a platform fee. The post does not assign a selling fee to a line number. Inbound freight is the purchases sentence. Outbound freight is line 9275. Confirmed.
- Form T777 is the employee home-office form on the existing employee page this post links. A T2125 seller is not told to use it. Guide T4002's workspace rule (principal place, or only for the business and used regularly to meet clients; 24-hour split; cannot create a loss; lesser of the carryforward plus current expenses and the net income on the form) matches Chapter 3.
- A June 15 T1 filing date is still not stated. June 15 on this page is an instalment date from the instalment page. The T1135 page does give self-employed filers June 15 for that form; this post is not the T1135 page and does not borrow that date.
- The $30,000 tests match the registration page: four consecutive calendar quarters; one calendar quarter; end of the month following the quarter; calendar quarters start January, April, July, October; zero-rated supplies count; financial services, capital property, and goodwill do not; a sole proprietor includes worldwide supplies and associates associated at the start of the quarter. Charities are a separate section on that page ($250,000 gross-revenue test and a $50,000 taxable-supplies test). The post says only that charities use different thresholds, and does not quote those figures.

Guide T4002 Chapter 1's "dates to remember" box says instalments when net tax owing is more than $3,000 in each of 2024, 2025, and 2026. The instalment page, which the post cites, says more than $3,000 ($1,800 in Quebec) for 2026 and in either 2025 or 2024. The post follows the instalment page. That box was not used to overwrite it.

## Builds and checks

- `python3 qa/figs/2026-12-14/checker-b/recheck.py` — illustration arithmetic and 80 source needles, exit 0.
- `node scripts/content/figures.mjs check <slug> --date 2026-12-14` — both PASS. Logs: `figures-espp.log`, `figures-seller.log`.
- `npm ci` — exit 0 (`npm-ci.log`).
- `npm run build:preview` — exit 0 (`build-preview.log`). Both posts are in `out/blog/`.
- `node scripts/content/sisters.mjs` — exit 0 (`sisters.log`): 199 + 151 + 39 + 1,221 URLs fetched. Checklist item 15 reports 1,606 sister URLs after slugs are kept. `content/sisters.json` is gitignored.
- `npm run content:check -- --date 2026-12-14 --out out --sisters content/sisters.json --report qa/figs/2026-12-14/checker-b/checklist-report.md` — exit 0.
- `npm run build` — exit 0 (`build.log`). Compiled successfully.

## Could not verify

- No OCR. Hero verdicts are from a full-size view plus the file checks.
- Lighthouse (checklist item 14) was not run.
- The folio URL and Justice Laws were not opened. Neither post quotes them.
- The instalment interest-and-penalty section was not opened as its own page. The claim was narrowed to the heading the instalment page actually prints.
