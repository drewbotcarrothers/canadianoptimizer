# Independent source check — 2026-12-11 part b

Checker: cloud checker 2026-12-11 b (fresh, not the drafter).
Branch: `check-2026-12-11-b`, started from `draft-2026-12-11-b`.
Posts registered in `src/data/nov2026/batch-2026-12-11-b.ts`: `credit-card-grace-period-canada`, `credit-card-minimum-payment-canada`.
Every source below was opened on 2026-12-11 (America/Toronto). Page text and `.url` files (requested URL, final URL, HTTP status, fetch time) are in `pages/`.

These are credit-card posts. `CATEGORY_EBOOKS` maps `credit-cards` to `default: null`. Checklist item 19 is "end CTA: none (category has no book)". No Insurance Guide CTA was added.

## credit-card-grace-period-canada — PASS

Figures: 36 sourced, 16 derived, 39 example (91 rows). All 91 `verify.status` = `match`, `checkedOn` 2026-12-11, `asOf` 2026-12-11.
Distinct sources in the Sources list: 8, all live today.

| Source | Fetch |
|---|---|
| Bank Act s. 627.34 | HTTP 200. Act current to 2026-11-29. Subsection (2) is 21 days after the last day of the cycle. Subsection (4) bars interest on purchases of goods or services if the outstanding balance is paid in full by the due date. |
| Bank Act s. 627.01 | HTTP 200. Institution means a bank or an authorized foreign bank. Business day does not include a Saturday or a holiday. |
| SOR/2009-257 s. 3 | HTTP 200. Minimum payment not earlier than 21 days. Paragraphs (a) and (b) of "institution" are repealed by SOR/2021-181. What remains is a retail association, an insurance company, a foreign insurance company, and a trust and loan company. The making clause still prints the original title, which included banks and authorized foreign banks. |
| SOR/2021-181 page 4 (ss. 59, 60, 64, 66) | HTTP 200. Grace-period length in the information box, interest-calculation description, charge-card grace-period disclosure, statement grace-period amount, and the under-$10 quarterly statement. Regulations current to 2026-11-29. |
| SOR/2001-101 (repealed) | First request HTTP 503 (empty "Service Unavailable"). Retry HTTP 200. Page prints `[Repealed, SOR/2021-181, s. 122] - 2022-06-29`. |
| FCAC, Paying off your credit card | HTTP 200. `dcterms.modified` 2025-10-15. Interest from the purchase date if the balance is not paid by the due date. Payments processed Monday to Friday. Weekend or holiday due date: next business day counts as on time. Methods: online, telephone, ATM, branch, pre-authorized debit, mail with a cheque. |
| FCAC, right to information | HTTP 200. `dcterms.modified` 2025-10-15. Statement at least monthly after the cycle ends. Under-$10 quarterly statement. 30 days' written notice. Extension of the grace period is disclosed on the next statement and does not need that advance notice. |
| Quebec Consumer Protection Act, CQLR c. P-40.1 | HTTP 200. Final URL is the English text (`langCont=en`). S. 127.1: at least 21 days after the end of the period; that paragraph does not apply to an advance of money. Ss. 119.1, 125, 126 and 127 match the disclosure and "no credit charges until the statement arrives, except advances of money" claims. |

Derived rows recomputed in `recheck.py` (not the drafter's `model.py`): 10 February 2026 is a Tuesday, 27 February and 20 March 2026 are Fridays, 2026 is not a leap year, cycle gap is 21 days, purchase-to-due is 38 days, `round(800 * 0.20 / 365 * 38, 2) = 16.66`, remainder `800 + 16.66 - 300 = 516.66`.

Checklist: 17 PASS, item 6 N/A (core, not a money page), item 14 MANUAL (Lighthouse not run; the post adds no scripts), item 20 N/A (core family). Items 2a and 4a PASS. No FAIL. Overlap with the minimum-payment post 1.9%. Sister-site check against 1,852 URLs. Hub link in the first 150 words. Words before Sources: 4,365.

Hero: PASS. `public/images/blog/credit-card-grace-period-canada.png` is 1024×1024, 124,662 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a blank white card on a wooden kitchen table, a mug, and a house key. No text, logos, banknotes, coins, screens, or people.

### Fixes

- SOR/2009-257 no longer says the repealed paragraphs "used to name banks" on their face. The sentence now says paragraphs (a) and (b) are marked repealed by SOR/2021-181, and that the making clause still prints the original title, which included banks and authorized foreign banks.
- The claim that a federal credit union "is a bank" is not on s. 627.01. That sentence now quotes the definition that is printed: a bank or an authorized foreign bank. A provincially incorporated credit union is still described as unnamed on the two federal texts.
- FCAC's payment-method list was missing "at an ATM" and shortened "in person at a branch" and "by mail with a cheque". The sentence now follows the page.

### Dead links

None remaining. The repealed-regulation URL failed once with HTTP 503 and then returned the repeal notice.

## credit-card-minimum-payment-canada — PASS

Figures: 49 sourced, 69 derived, 64 example (182 rows). All 182 `verify.status` = `match`, `checkedOn` 2026-12-11, `asOf` 2026-12-11.
Distinct sources in the Sources list: 7, all live today.

| Source | Fetch |
|---|---|
| SOR/2021-181 ss. 59, 60 and 66 | HTTP 200. Information box must describe the minimum and the method. S. 66 estimate: minimum paid on each due date, purchase rate after any promotion, balance rounded up to the nearest hundred dollars, year of not less than 360 and not more than 366 days. Estimate not required when the balance must be paid in full. Under-$10 quarterly statement. |
| FCAC, Paying off your credit card | HTTP 200, modified 2025-10-15. Usually $10 plus interest and fees, or the higher of typically $10 or typically 3%. Since August 1, 2025, the Quebec resident minimum is 5%. Table: $2,000 at 18%, $60 a month, 3 years and 11 months, $793 interest; minimum plus $100 is $160, 1 year and 2 months, $231 interest. Minimum typically hits the lowest rate; anything above the minimum goes to the highest rate or proportionally. A federally regulated institution can decide how the minimum is applied. |
| FCAC Credit Card Payment Calculator | First request timed out. Retry HTTP 200, final URL `https://itools-ioutils.fcac-acfc.gc.ca/CCPC-CPCC/CCPC-CPCC-eng.aspx` (the http URL in the post redirects there). Page title is the calculator. Date modified 2026-01-27. No figure was taken from the tool. Its on-page note about rounding up to the next $100 is consistent with s. 66 and was not copied as a new number. |
| FCAC, right to information | HTTP 200, modified 2025-10-15. Quiet-account exceptions, including an unpaid balance of less than $10. |
| Quebec CPA ss. 126, 126.1, 127.2 | HTTP 200. S. 126.1: minimum may not be less than 5% of the outstanding balance; special-term instalments are excluded. The consolidation says "See transitional provision, 2017, c. 24, s. 82" and does not print the phase-in percentages. S. 127.2: high-rate-first allocation, with the instalment step when a special-term plan is on the account. |
| Bank Act s. 627.35 | HTTP 200. Amount above the minimum: highest rate first, or in proportion. Proportional pieces may be rounded to the nearest dollar at 50 cents. |
| Bank Act s. 627.34 | HTTP 200. Added to this post's Sources list. The "21 days" in the grace-period cross-reference is this section, and it was not previously listed (only the same Justice Laws host, via s. 627.35). |

Derived rows recomputed in `recheck.py`. Monthly half-up, interest `round(balance * 0.20 / 12, 2)`, percentage payment `max(round(balance * percent, 2), 10)` capped at balance plus interest. All 69 derived values match, including the checkpoints:

- 3% or $10: 251 months, interest $5,990.56, paid $10,990.56. Month 1 ends at $4,933.33. Month 12: payment $129.41, interest $71.89, balance $4,256.12, interest so far $929.82. Month 60: $67.94, $37.75, $2,234.59, $3,456.76. The $10 floor first binds in month 203 at a balance of $332.17 (3% is $9.97). Last payment $7.99, interest $0.13.
- Fixed $150: 50 months, interest $2,359.09, paid $7,359.09. Gap versus the shrinking 3% path: $3,631.47.
- 5%: 120 months, interest $2,445.36, paid $7,445.36. Month 1 ends at $4,833.33.
- Fixed $250: 25 months, interest $1,133.05, paid $6,133.05. Gap versus the shrinking 5% path: $1,312.31.

Checklist: 17 PASS, item 6 N/A, item 14 MANUAL, item 20 N/A. Items 2a and 4a PASS. No FAIL. Overlap 2.3%. Hub link in the first 150 words. Words before Sources: 3,496. Sources list now has 7 links (s. 627.34 added).

Hero: PASS. `public/images/blog/credit-card-minimum-payment-canada.png` is 1024×1024, 129,332 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a stack of blank cards, one blank card, a blank notepad, and a pen on a kitchen counter. No text, logos, banknotes, coins, screens, or people. Tesseract is not installed, so this is a full-size visual check rather than OCR.

### Fixes

- The $10 in the quiet-account sentence ("unpaid balance is less than $10") was sourced to the payoff page, whose $10 is the "usually $10" minimum-payment formula. Re-pointed `sourceUrl` to the FCAC rights page, which states the quarterly-statement threshold. S. 66(5) states the same threshold.
- "A Quebec contract cannot use the federal proportional option" was stronger than s. 127.2. It now says s. 127.2 requires the high-rate-first order and does not set out the proportional method in s. 627.35.
- A comma glued to `$100` and `$10` was being read by the figures extractor as part of the number (`$100,`). Those two sentences were split so the FCAC table amounts stay sourced and the illustration's $10 stays an example. The stray comma in "held fixed, takes" was removed.
- Bank Act s. 627.34 was added to the Sources list for the 21-day cross-reference.

### Dead links

None remaining. The calculator URL timed out once and then returned HTTP 200.

## What was not verified

- Item 14, Lighthouse. MANUAL on both posts. Neither post adds a script or an embed beyond the template.
- No OCR binary. Hero verdicts are from a full-size view plus the file checks above.
- The calculator's own arithmetic was not re-run. The post does not use a figure from it.

## Commands

- `node scripts/content/figures.mjs check` for both slugs, `--date 2026-12-11`: PASS (`figures-check.log`).
- `npm run build:preview`: exit 0 (`build-preview.log`).
- `node scripts/content/sisters.mjs`: exit 0, 1,852 sister URLs (`sisters.log`). `content/sisters.json` is gitignored and was not committed.
- `npm run content:check -- --date 2026-12-11 --out out --sisters content/sisters.json`: exit 0 (`checklist-report.md`).
- `npm run build`: exit 0 (`build.log`).
