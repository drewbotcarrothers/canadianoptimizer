# Independent source check, 2026-12-02 part C

Fresh checker. Not the drafter. Every source URL in both posts was opened on December 2, 2026 (America/Toronto). canada.ca pages were opened in headless Chrome. Justice Laws HTML was fetched with curl (HTTP 200, body present). Collapsed CRA tabs and "read full text" panels were opened in a second Chrome pass; where the claim lived in the DOM but not in `innerText`, it was read from the HTML saved from that same fetch.

Verifier string on every figure row: `cloud checker 2026-12-02 c (fresh, not the drafter)`. `checkedOn` and `asOf`: `2026-12-02`.

No dead sources. No unresolved figure mismatches.

## separation-divorce-taxes-canada

**Verdict: PASS**

Checklist script: PASS (manual item open). 17 PASS, item 14 MANUAL, items 6 and 20 N/A. Agent checks 2a, 4a, and 6a recorded in the brief (the script prints 6a only for money families).

| Figures | Count | verify |
|---|---|---|
| sourced | 78 | 78 match |
| derived | 0 | — |
| example | 0 | — |

The drafter's "77 sourced, 0 derived, 0 example" was honest for the draft. This check added one sourced row: the benefits page's "more than 90 days," which the draft did not quote. There is still no derived math and no example household. CRA's own named illustrations (Gene, Terry, Jordan, Julie) are not used.

Distinct sources in the Sources list: 17. All returned HTTP 200 today. Figure rows use 11 of those URLs. The other six (support hub, registration, T1158, T1157, custody, T2220) are cited for rules that are not extracted as numbers.

### Mismatches found and fixed

1. **90-day wording.** The return page (`marital-status.html`, page date 2026-09-17) says separated means living apart because of a breakdown for **at least 90 days**, and that you must wait at least 90 days before informing the CRA. The benefits page (page date 2026-03-20) says you must tell the CRA if you are separated for **more than 90 days**. The draft quoted only "at least 90 days" and did not quote the benefits sentence, so the two wordings were not both on the page. The tell-the-CRA section now quotes each sentence on the page that prints it and says they are not the same quote. The new "more than 90 days" row (`980f18809c6c`) is sourced to the benefits page. The return-page "at least 90 days" rows stay on the return page.

2. **Eligible dependant relationship.** The line 30400 text version (2025 tax year) says the person must be related by blood, marriage, common-law partnership, or adoption, and must have been a parent or grandparent, a child, grandchild, brother, or sister under 18, or one who is 18 or older with a mental or physical infirmity. Net income must be less than the basic personal amount, or that amount plus **$2,687** if the dependant was dependent because of a mental or physical infirmity. The draft's "under 18 or who has an infirmity" dropped the relationship qualifier and the "18 or older" branch. The sentence now follows the text version. $2,687 is on that page and, for 2025, on the indexation table's Canada caregiver row.

3. **FAQ heading.** Both posts used a custom H2, so `extractFaq` (which looks for "faq" or "frequently asked") returned nothing. The H2 is now "Frequently asked questions." Answers were already direct.

### Confirmed, not changed

- Folio S1-F3-C3, read today, still says: "This updated Chapter, which may be referenced as S1-F3-C3, is effective May 16, 2019." It is the page CRA is serving. Paragraphs 3.13, 3.18, 3.21, 3.22, 3.26, 3.35, 3.44, 3.46, 3.75, 3.76, and 3.78 through 3.84 match the claims that cite them. The separate Chapter History link was not opened; the chapter page itself still states that effective date.
- Indexation table columns are 2027, 2026, 2025, 2024. Eligible-dependant maximums at or below the 29% bracket: $16,879 / $16,452 / $16,129. At the 33% bracket: $15,214 / $14,829 / $14,538. Bracket starts: 29% at $186,157 / $181,440 / $177,882; 33% at $265,203 / $258,482 / $253,414. The 2025 caregiver amount on that row is $2,687.
- Income Tax Act subsections 73(1) and 73(1.01), 74.5(3) and 74.5(4), and 146(16)(b) and (c), read today on Justice Laws (Act current to 2026-11-12), match the post. Form T2220's HTML summary does not list the court-order test; subsection 146(16) does, and the post says so.
- Page dates checked: marital status 2026-09-17, benefits 2026-03-20, RC65 2026-07-02. Phone numbers, hours, and the 4-to-6-week mail time are in the benefits page HTML from today's fetch.
- Sources list, disclaimer, and footer already say reviewed or read on December 2, 2026.

### Length

4,797 words before Sources (was 4,720). Core minimum is 2,000, so item 18 PASSes. The guide's aim is about 2,000–3,000. The extra length is the support, fee, rollover, and attribution conditions, plus a 12-row checklist that repeats those rules with the form or line on each row. That table is the information-gain block, not a sample family. It was not cut: cutting it would drop sourced conditions. Flagged, not a checklist failure.

### Hero

PASS. `public/images/blog/separation-divorce-taxes-canada.png`, 1024×1024, 166,152 bytes, JPEG data under the `.png` name, IPTC `DigitalSourceType` / `trainedAlgorithmicMedia` present. Full-size view: two empty wooden chairs, a set of keys, and an unmarked cardboard box in a room with snow outside. No text, logos, screens, documents, banknotes, coins, or people. Topic link is a household that has split. Tesseract is not installed, so there was no OCR pass.

## cra-payment-arrangement-tax-debt-canada

**Verdict: PASS**

Checklist script: PASS (manual item open). 17 PASS, item 14 MANUAL, items 6 and 20 N/A. Agent checks 2a, 4a, and 6a are in the brief.

| Figures | Count | verify |
|---|---|---|
| sourced | 55 | 55 match |
| derived | 8 | 8 match |
| example | 31 | 31 match |

Distinct sources in the Sources list: 13. All HTTP 200 today.

### Derived dollars, recomputed here

`recheck.py` is a new script. It does not import the drafter's `model.py`.

CRA, read today: overdue rate **7%** from October 1, 2026 to December 31, 2026, and again from January 1, 2027 to March 31, 2027. The late-tax page says compound daily interest from the day after the due date. Subsection 161(1) states interest at the prescribed rate for the period the excess is outstanding. It does not say "compounded daily." Neither page prints 365 or these dollars.

This illustration's method, which the post labels as its own: daily factor `(1 + 0.07/365)`, charge a day while unpaid and not on the day the payment is treated as received, half-up to the cent once at the end.

| Path | Result | Raw interest before the one rounding |
|---|---|---|
| Paid October 1 | $0.00 | 0 days |
| 30 days, then 29, then 30, with $1,600 off after the first two stretches | $55.19 interest; last payment $1,655.19 | 55.18768… |
| October 1 through December 30 inclusive (91 days), paid December 31 | $84.50 | 84.49693… |
| Gap between those two interest amounts | $29.31 | 84.50 − 55.19 |

Rounding each stretch first would be $55.18 ($27.69 + $18.00 + $9.49). The post says it rounds once at the end, and $55.19 is that method. The post says the quarter page prints 7% as an annual rate, the late-tax page says compounded daily, and neither page says to divide by 365. The bullet that could be read as "7% per day" now says "the 7% annual rate" and points at the 365 divisor in the next bullet.

### Mismatches found and fixed

1. **5% overpayment on the wrong page.** "The same page sets 5% on non-corporate overpayments" (`772b3a7d6357`) was sourced to the late-filing page. That page's 5% is the late-filing penalty, a different thing. The sentence is about the fourth-quarter page, which prints 5% on non-corporate overpayments and 3% on corporate overpayments. `sourceUrl` is now the Q4 2026 page.
2. **The Q1 sentence's 5%** (`b171f6c1536d`) was also on the late-filing page. The first-quarter 2027 page prints the same 5% and 3%. `sourceUrl` is now that page.
3. **October 1 in the opening rate sentence** (`ab1a9c4353dc`) was sourced to the filing-dates page, which does not mention October 1. The Q4 page states October 1, 2026 to December 31, 2026 at 7%. `sourceUrl` is now the Q4 page, and the date in the sentence is linked there.
4. **Weekend payment sentence.** The filing-dates page has two sentences under "Exception to the due date." The return is on time if a Saturday, Sunday, or public holiday recognized by the CRA falls on the due date and the CRA receives it, or it is postmarked, on the next business day. The payment sentence says the payment is on time if received on the first business day after the due date. It does not repeat the weekend clause. The post now quotes those two sentences instead of merging them.
5. **FAQ heading.** Same schema fix as the other post.

### Confirmed, not changed

- April 30, 2026 filing and payment for most people; June 15, 2026 filing when the business rule applies; the balance is still due April 30, 2026. The page does not say April 30, 2026 was moved.
- Late-filing penalty 5% + 1% a month up to 12 months; repeat 10% + 2% a month up to 20 months if penalized in 2022, 2023, or 2024 and a demand to file was issued. The 10-year relief window is on that same page.
- Payment arrangement page (2026-10-27): TeleArrangement for personal income tax debt only, 1-866-256-1147, Monday to Friday 7 am to 10 pm ET, and a first payment is required to start. Those lines were behind a collapsed "By phone" block; today's second fetch opened it.
- $1,000 Manage balance threshold and 1-888-863-8657; legal warning valid 180 days; offset table for individual tax debt does not automatically apply child benefits and does list a refund and CRA benefits other than child benefits (GST/HST credit as the example). The if-you-don't-pay page uses the Canada Groceries and Essentials Benefit as its example of a credit that can be applied.
- Cancel-or-waive page: events beyond your control; current average processing time approximately 16 months, some less and some more. It does not say a request pauses interest.
- Instalment page: more than $25, penalty only if 2026 instalment interest is more than $1,000, then the higher of $1,000 and 25% of the no-payment interest, subtract, divide by 2. The page's own example uses $2,500 of actual instalment interest. This article does not redo that example. The row stays sourced because the page prints $2,500.
- Q4 page date on the page is 2026-08-28.

### Length

3,336 words before Sources. How-to minimum is 1,500, so item 18 PASSes. That is a few hundred words over the 2,000–3,000 aim, mostly the labelled quarter illustration and the collection conditions. Not treated as a failure.

### Hero

PASS. `public/images/blog/cra-payment-arrangement-tax-debt-canada.png`, 1024×1024, 162,888 bytes, JPEG data under the `.png` name, `trainedAlgorithmicMedia` present. Full-size view: five blank kraft envelopes in a row on a kitchen table, snow outside. No text, logos, screens, documents, banknotes, coins, or people. Topic link is a series of payments. No OCR tool was installed.

## Checklist (both posts)

Script: `npm run content:check -- --date 2026-12-02 --out out --sisters content/sisters.json`. Report: `checklist-report.md`. `npm run build:preview` and `npm run build` both exited 0. `node scripts/content/sisters.mjs` fetched 1,968 sister URLs.

| # | Result | Note |
|---|---|---|
| 1–5, 7–13, 15–19 | PASS | Item 5 closest overlaps: common-law post 1.0% (separation); late-filing post 5.7% (payment arrangement). Both under 30%. |
| 6 | N/A | Not money pages. |
| 14 | MANUAL | Lighthouse was not run. Neither post adds a script or embed. |
| 20 | N/A | Families are core and how-to, not programmatic pilots. |
| 2a, 4a | PASS | In the checklist report and the briefs. |
| 6a | PASS in the brief | The script skips 6a unless the family is a money family. |

A MANUAL item is not a FAIL. Nothing in the script's Fail column.

## What was not verified

- Lighthouse / Core Web Vitals (item 14).
- OCR. `tesseract` is not installed. Hero review is the full-size image plus the file checks.
- The folio's separate Chapter History page. The chapter page fetched today still says the chapter is effective May 16, 2019.
- Bright Data was not used. Pages were read with Chrome and curl.
