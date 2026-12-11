# Independent source check — 2026-12-11 part d

Checker: cloud checker 2026-12-11 b (fresh, not the drafter).
Posts registered in `src/data/nov2026/batch-2026-12-11-d.ts`: `low-cost-bank-account-canada`, `cheque-hold-periods-canada`.
Sources were opened on December 11, 2026 (America/Toronto). Canada.ca, TD, and RBC HTML were read with Playwright (system Chrome). PDFs with curl + pdftotext. Justice Laws HTML that Playwright timed out or returned HTTP 503 was re-read with curl. SOR/2021-181 section 10 HTML did not return a body; the official Justice Laws XML did (HTTP 200, 247,228 bytes).

Derived arithmetic is in `recheck.py` (integer cents and a weekday count). It does not import the drafter's `model.py`.

## low-cost-bank-account-canada — PASS

Rows: 107 sourced, 8 derived, 5 example. All 120 rows `verify.status = match`, `checkedOn = 2026-12-11`.
Sources list: 13 distinct URLs, each reviewed December 11, 2026. Sourced rows use 10 of those URLs.
Checklist: 18 PASS, item 6 N/A (not a money page), item 20 N/A (family core), item 14 MANUAL (Lighthouse not run). No WARN. No FAIL. Script verdict: PASS (manual items open).

### Mismatches fixed

- The bullet "No-cost means those same features at $0" was sourced to RBC's chequing page. That page prints $0 for its own rebates, not for the commitment's mandatory groups. Re-pointed to FCAC's April 13, 2026 committee package, which says eligible groups for $0 accounts include the five mandatory groups plus at least one optional group.
- The FAQ questions "pay $0" (students and youth; newcomers after the first year) were sourced to the consumer page. That page says "no monthly fee" and does not print the token $0. Re-pointed to the same April 13, 2026 package, which prints $0 for those groups. The answers still say the commitment's free period is the first year and that a marketing page may use a different product.
- "Online banks that charge $0" is not a figure FCAC prints. Those sentences are now labelled an illustration, and the rows are `example`.
- "or receive the GIS under 65 in cases the GIS rules allow" was not on the booklet, the commitment, or the consumer page. Removed. What remains is what the booklet prints: the Day to Day seniors rebate is age 65, applied without an application. The commitment's senior test is GIS.
- RBC's newcomer clock was only the booklet (first year, and a newcomer who arrived within 5 years). The chequing page, read the same day, is different: footnote 9 waives Advantage for 24 months after opening for a newcomer who arrived within the previous 5 years, and footnote 1 prints a 24-month Advantage opening waiver more generally. Both clocks are now on the page. They are not collapsed into one rule. Two new sourced `24` rows point at the chequing page.
- The cross-link sentence stated "the first $100" with no source on this page and the row was typed `example` without an example label. The number was removed. The cheque-hold post carries that amount.
- Financial Consumer Protection Framework Regulations FullText HTML returned HTTP 503. The NSF citation now points at the live section 10.1 page, which prints "not more than $10", "not more than once within a period of two business days", "unauthorized overdraft by less than $10", current to 2026-11-29, last amended 2026-03-12.

### Confirmed and left as printed

- Commitment: $4.00 cap, effective December 1, 2025, five mandatory groups, three optional groups, 12 + 6 = 18 debits, social-assistance list of 13 programs.
- News release and the April 13, 2026 package: the same 14 signatories, in the same order. "Up to 50%" is only the news release's comparison with 2014. The page uses 12 + 6 when it counts transactions.
- TD Minimum Chequing: $3.95, 12 transactions (up to 2 in branch or EasyLine), extra $1.25, non-TD ATM in Canada $2.00, Interac e-Transfer send at no fee. No monthly fee for GIS, RDSP, Indigenous peoples from Canada, and first-year newcomers. Students and youth are not named on that page.
- RBC Day to Day: $4 and 12 debits on the chequing page; booklet dated August 3, 2026 prints $4.00, excess debit $1.25, seniors rebate $4.00 to $0.00 at age 65, footnote 29 tying that rebate to the commitment, RDSP waiver to $0.00, Advantage fee $12.95, Signature No Limit $16.95.
- Derived, recomputed here: 16.95×12 = 203.40; 4×12 = 48; 16.95−4 = 12.95; 203.40−48 = 155.40; 3.95×12 = 47.40; 14−2 = 12.
- Access to Basic Banking Services Regulations FullText (curl, after a Playwright timeout): repealed, SOR/2021-181, s. 122, 2022-06-29; current to 2026-11-29.
- Bank Act s. 627.18 (curl, after Playwright HTTP 503): seven years, and bankruptcy alone is not grounds. Section 627.19 (curl, after a Playwright timeout): written refusal plus paragraphs 627.65(a) to (c).
- Twelve signatories stay "see bank's page." TD and RBC were the only product pages opened.

### Hero

PASS. `public/images/blog/low-cost-bank-account-canada.png`: JPEG data, 1024×1024, 149,781 bytes, IPTC `DigitalSourceType` `trainedAlgorithmicMedia`. Full-size view: kitchen counter, blank black card, canvas tote, mug. No text, logos, banknotes, coins, screens, or people. Topic link is a blank debit card. No OCR binary was installed.

### Checklist non-PASS

- Item 6 N/A. Not a money page. `6a` recorded, not scored.
- Item 14 MANUAL. Lighthouse was not run. The post adds no script.
- Item 20 N/A. Family core.
- Item 19 PASS. Budgeting has no mapped book. The button points at `/ebooks/tax-guide/`, which is a live book. The script's detail "end CTA: none" is the category map, not a missing button.

## cheque-hold-periods-canada — PASS

Rows: 84 sourced, 8 derived, 39 example. All 131 rows `match` on 2026-12-11.
Sources list: 12 distinct URLs. Sourced rows use 8 of those URLs.
Checklist: same pattern as the other post. 18 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. No WARN. No FAIL. Closest overlap with the low-cost post is 3.6%. Sister check used 1,852 URLs.

### Mismatches fixed

- SOR/2021-181 FullText HTML returned HTTP 503, and `section-10.html` returned no body. Section 9 ($1,500 for Bank Act s. 627.21; current to 2026-11-29; last amended 2026-03-12) now links to the live section 9 page. Section 10 ($1,750, marginal note "Cashing", paragraph 627.25(1)(c)) now links to the official XML, which states that sentence. The $1,750 rows were re-pointed to that XML. They are not the hold threshold.

### Confirmed and left as a conflict, not a wrong number

- FCAC: first $100 for each cheque, in person immediately, otherwise the next business day. $1,500 or less: 4 business days in person, 5 another way. Over $1,500: 7 and 8. Account open less than 90 days, foreign cheques "often" 30 days, policy notice 60 days posted and 30 days written.
- Bank Act s. 627.22: first $100 of all funds deposited by cheque, if no prescribed amount. In person immediate; otherwise the next business day. No regulation found that replaces that $100.
- Bank Act s. 627.21: 4, 5, 7 and 8 business days after the day of the deposit, unless a prescribed period replaces them. Section 9 prescribes the dollar amount only.
- Access to Funds Regulations, current to 2026-11-29, last amended 2022-06-29. Business day excludes Saturday and a holiday and does not name Sunday. Section 4 is the first $100 of all cheque funds on any one day. Eligible enterprise: authorized credit under $1 million, fewer than 500 employees, revenues under $50 million. Paragraphs (a) and (b) of "institution" are repealed (SOR/2021-181, s. 117). Section 5's credit-risk exception is the eligible enterprise and section 3 only. Section 6: fraud, account open less than 90 days, endorsed more than once, deposited at least six months after the date. Sections 7 to 9 match the disclosure and the 60-day / 30-day notice, including the fifth business day after the postmark when the change shortens the hold.
- Complaint page: bank written response within 56 calendar days; OBSI 30 calendar days if outside its terms; final recommendation within 120 calendar days. FCAC does not resolve the individual complaint.
- One cheque on one day is $100 on all three texts. Two cheques the same day stay the unresolved reading. The page does not pick a winner.
- Example arithmetic, recomputed here: 400−100 = 300; 2,000−100 = 1,900. Monday, December 14, 2026 plus 4, 5, 7 and 8 weekdays, skipping Saturday and Sunday and with no holiday in the window: December 18, 21, 23 and 24. The example says it skips Sunday even though the regulation does not name Sunday.

### Hero

PASS. `public/images/blog/cheque-hold-periods-canada.png`: JPEG data, 1024×1024, 155,342 bytes, `trainedAlgorithmicMedia`. Full-size view: empty lobby, clock with hands and tick marks and no numerals, sealed blank envelope, snow outside. No text, logos, banknotes, coins, or people. Topic link is waiting on a deposit. No OCR binary was installed.

### Checklist non-PASS

- Item 6 N/A. Item 20 N/A. Item 14 MANUAL (Lighthouse). Item 19 PASS on the same basis as the other post: the button is the live tax guide; the category has no mapped book.

## Dead links

None left in either Sources list.

Recovered today, not left dead:

| URL | First result | What was used |
|---|---|---|
| SOR/2021-181 FullText HTML | HTTP 503 | Not linked. Section 9, section 10.1, and the official XML are linked instead. |
| SOR/2021-181 section-10 HTML | empty reply / timeout | Official XML, HTTP 200. |
| SOR/2003-184 FullText HTML | Playwright timeout | curl HTTP 200. Repeal text is on the page. |
| Bank Act s. 627.18 | Playwright HTTP 503 | curl HTTP 200. Section text is complete. |
| Bank Act s. 627.19 | Playwright timeout | curl HTTP 200. Section text is complete. |

## Builds

- `npm ci` exit 0.
- `npm run build:preview` exit 0.
- `node scripts/content/sisters.mjs` exit 0 (1,852 sister URLs). `content/sisters.json` is gitignored and was not committed.
- `npm run content:check -- --date 2026-12-11` exit 0. Report: `checklist-report.md`.
- `npm run build` exit 0. Log: `build.log`.

## Not verified

- Lighthouse (checklist item 14).
- No tesseract install, so hero review is the full-size view plus the file checks, not OCR.
- An ESDC GIS eligibility page was not opened. The under-65 GIS sentence was removed because none of this post's sources said it, not because a GIS page was checked today.
