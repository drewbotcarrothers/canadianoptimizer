# Independent source check, 2026-12-12 part b

Checker: cloud checker 2026-12-12 b (fresh, not the drafter). Sources re-read 2026-12-12 with headless Chrome (Playwright). Form T1172 PDF via the same browser, then `pdftotext`. No figure value was fabricated. Branch `check-2026-12-12-b` only.

Both posts are Taxes › registered-account tax, not insurance. Ebook CTA is the live Tax Guide (`/ebooks/tax-guide/`).

## resp-withdrawals-eap-canada — PASS

Figures: sourced 84, derived 20, example 17. All 121 rows `verify.status = match`, `checkedOn = 2026-12-12`.

Distinct sources in the Sources list: 11, all HTTP 200 today. Figure rows use 10 of those URLs (line 32300 is cited for Form T2202 and Schedule 11; those identifiers are not figure rows).

Checklist: 17/20 PASS. Non-PASS: item 6 N/A (not a money page), item 20 N/A (family core), item 14 MANUAL (Lighthouse is not run; the post adds no scripts). Items 2a and 4a PASS. No FAIL. 5-gram overlap 2.9%. Words before Sources: 4,010.

Dead links: none.

Hero: PASS. `public/images/blog/resp-withdrawals-eap-canada.png` is 1024×1024, 182,127 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia`. Full-size view: backpack, wool coat and winter boots on a wooden chair, snow and a brick house outside. No text, logos, banknotes, coins, screens, or people. Topic is a student heading out. No OCR binary (`tesseract` absent); the verdict is that view plus the file checks.

### What was wrong, and what changed

No published dollar, rate, age, or limit in this post disagreed with the page fetched today. EAP ceilings are still $8,000 for the first 13 consecutive weeks of a qualifying program and $4,000 for the 13-week period of a specified program, on both the CRA payments page and the ESDC paying-for-education page. Lifetime contributions are still $50,000. The 2025 lowest rate is still 14.5% to $57,375 (footnote: 15% to 14% on July 1, 2025). The 2026 lowest rate is still 14% to $58,523. Indexation columns are 2027, 2026, 2025, 2024; the post uses 2026 ($16,452 and $181,440) and 2025 ($16,129 and $177,882) and does not use the 2027 column.

Wording that was stronger or looser than the page, now narrowed:

- The six-month EAP window was written as if the CRA page also required the plan's terms. The CRA page does not say that. ESDC does. The sentence now splits the two.
- "The statute does not use" the PSE and non-educational labels. Those labels are not headings on the CRA page that was read. The sentence now says that, and stops there.
- The $5,000 tuition transfer was "minus the amount the student needs." The carry-forward page says minus the amount used to reduce tax owing. The sentence now says that.
- The 2026 tuition credit at 14% was leaning on the what's-new page, which is written for 2025. Finance Canada's report says the 2026 credit rate for most non-refundable credits in its table, including tuition, is the lowest rate, 14%. The example income is $36,000, inside the bracket that ends at $58,523, and the credit amounts used ($16,452 and $14,000) are also inside that threshold, so the top-up is not applied. The top-up sentence now cites Finance for 2025 through 2030 and the what's-new page for the 2025 threshold of $57,375.

Derived rows were recomputed in `recheck.py` (not the drafter's `model.py`). They match, including $1,160, $2,338.705, $2,303.28, $2,736.72, $1,960, $776.72, and the $600 grant example (1,800 / 9,000 × 3,000). Finance's own illustration rounds the basic-personal-amount credit to $2,303. This post's $2,303.28 is the exact product 16,452 × 0.14, labelled as arithmetic, not as Finance's rounded figure.

Saskatchewan's 10% SAGES repayment is on the InfoCapsule and is still not used. The capsule's page-details date is 2019-12-20; the live page still states the formula, the $50,000 limit, the 1% monthly tax, and the $4,000 over-contribution exception.

## resp-accumulated-income-payment-canada — PASS

Figures: sourced 65, derived 20, example 23. All 108 rows `match` on 2026-12-12.

Distinct sources in the Sources list: 7, all HTTP 200 today. Figure rows use 4 URLs (the payments page, the 2026 rates page, the ESDC managing page, and the T1172 PDF). The T1171 HTML page and the ESDC paying-for-education page are cited and were fetched; they do not supply a separate dollar row.

Checklist: 17/20 PASS. Same non-PASS items: 6 N/A, 20 N/A, 14 MANUAL. Items 2a and 4a PASS. No FAIL. 5-gram overlap 3.6%. Words before Sources: 3,279.

Dead links: none.

Hero: PASS. `public/images/blog/resp-accumulated-income-payment-canada.png` is 1024×1024, 149,223 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia`. Full-size view: kitchen table, two empty mugs, a plant, a closed laptop. No text, logos, banknotes, coins, open screens, or people. A small frame on the wall has no readable lettering. The scene is a household decision, which is as close as the image rules allow without a document. No OCR binary.

### What was wrong, and what changed

No published figure was stale. Confirmed on the CRA payments page today: additional tax 20% (12% for a Quebec resident), lifetime reduction $50,000, 60 days, usually April 30, box 040, and the CRA's own 2026 illustration ($16,000, $14,000, $2,000, 20%, $400, and $3,200 = $16,000 × 20%). The 2026 rates page still taxes $58,523.01 to $117,045 at 20.5%. The example $10,000 sits inside that band ($70,000 to $80,000). Quebec 12% is only the parenthetical on the payments page. The post does not add a further Quebec percentage on top of it.

The 2026 Form T1172 PDF does not print the digits "12%". It prints 20%, then Part C multiplies that tax by 60% for a Quebec resident on December 31. Twenty percent times 60% is 12% of the AIP. That 60% is the adjustment that produces the payments-page rate. It is not a third tax. The post now says so and links the PDF. The form also names a subscriber who acquired a public primary caregiver's rights under a written agreement. The payments page does not. The post now says the payments-page list is that page's list, and names the extra form case without calculating it.

"Two conditions always" was narrowed to the page's "both of the following conditions."

The CRA's Mary figures stay sourced. The $10,000 comparison stays a labelled example. Derived tax ($2,050, $2,000, $4,050, $820, $800, $1,620, and $0 when the deduction equals the AIP) was recomputed in `recheck.py`. An RDSP rollover is still named and not calculated. The payments page's $200,000 RDSP lifetime limit was read and left out.

## Checklist, both posts

| Item | Result |
|---|---|
| 1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19 | PASS |
| 2a, 4a | PASS, recorded in each brief |
| 6 | N/A (family core, not a money page). 6a is in the brief and is not scored |
| 14 | MANUAL. Lighthouse was not run. Posts add no scripts |
| 20 | N/A (family core) |

`node scripts/content/figures.mjs check <slug> --date 2026-12-12` PASS for both. `npm run build:preview` and `npm run build` exited 0. Sister sitemaps refreshed (1,604 URLs). Logs: `build-preview.log`, `build.log`, `checklist.log`, `checklist-report.md`, `figures-withdrawals.log`, `figures-aip.log`.

## Not verified

- Lighthouse (item 14).
- OCR on the heroes (`tesseract` is not installed). The verdict is the full-size view.
- The T1171 PDF body. The HTML form page was fetched (200, 2026-11-05) and matches the withholding-waiver description. The post does not quote a rate from that PDF.
