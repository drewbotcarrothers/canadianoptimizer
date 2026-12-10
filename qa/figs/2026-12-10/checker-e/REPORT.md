# Independent source check — 2026-12-10 part e

Checker: cloud checker 2026-12-10 e (fresh, not the drafter). Sources were re-opened on 2026-12-10. HTML pages were read with headless Chrome (Playwright). PDFs were read with curl and pdftotext. Page text, final URL, HTTP status and fetch time are in `pages/`. Arithmetic is in `recheck.py`, which is not the drafter's `model.py`.

Both posts are **PASS**. Checklist: 17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. No FAIL and no WARN. Item 14 is Lighthouse, which this script does not run. Neither post adds a script or embed. That manual item is not a failed check. `figures.mjs check`, `build:preview` and `build` each exited 0.

## free-credit-report-canada — PASS

Figures: 53 sourced, 9 derived, 2 example. All 64 rows `verify.status = match` on 2026-12-10. `figures.mjs check` PASS (65 numbers, 0 missing).

Distinct sources in the Sources list: 20, all read today. Derived rows are the review date (recomputed as 2026-12-10) only. The two example rows are the labelled illustration limit of $2,000 and balance of $400.

| # | Result |
|---|---|
| 1–5, 7–13, 15–19, 2a, 4a | PASS |
| 6 | N/A (family how-to, not a money page) |
| 14 | MANUAL — Lighthouse not run |
| 20 | N/A (family how-to) |

Hero: PASS. `public/images/blog/free-credit-report-canada.png` is 1024×1024 JPEG data, 140 KB, IPTC `trainedAlgorithmicMedia`. Full-size view: winter kitchen table, closed laptop, two blank envelopes, a pen, a mug, snow outside. No readable text, logos, coins, banknotes, screens or people.

### Mismatches fixed

- Ontario's page does not say a monthly online report and a twice-yearly phone or mail score are stacked. It says a report from any agency is free online once a month, and that a report and score from Equifax or TransUnion are free online once a month, or by phone or mail twice a year. The post now says that. The page is still updated June 30, 2026. Extra requests may still cost up to $5.
- Alberta's credit-bureau section does not print a fee for a second copy in the same year. That sentence was removed. The page still says one free copy on demand once a year, usually with two pieces of signed identification, and that a protest and an explanation can be filed. It still prints no day count.
- The Halifax FAQ said "two pieces of original ID" for Equifax. Equifax's page says at least two forms of identification: one current photo ID and proof of address under 90 days old that arrived by mail. The FAQ now says that.
- The Credit Assessment Agents Act HTML viewer returned HTTP 200 and said the legislative document is not intact. The official PDF (`/en/pdf/cs/A-8.2.pdf`, updated to October 15, 2026) was read instead. Section 15 says a right under the Act, other than a security freeze, must be exercisable free of charge. Section 18 says the reasonable fees the agent may demand are submitted, if applicable, with the freeze request. The AMF page still says a freeze is currently free. Both remain in the post. The Sources link now points at the PDF.
- The Yukon laws PDF and the CanLII copy of the Nunavut Act returned HTTP 403 to curl, Playwright and, for CanLII, WebFetch. The post no longer says those consolidations contain no credit-reporting part, and those two URLs are no longer in Sources. The Northwest Territories MACA list that did load does not name a credit-reporting statute, and the page says that site is no longer being updated.

### Confirmed, not changed

- FCAC order page: Equifax score free in every province and territory, including a non-electronic score by phone or mail. TransUnion score free for Quebec or Ontario residents as part of the consumer disclosure. Checking the report or score does not affect the rating. Reports can be downloaded or printed with information updated every month. Phone numbers 1-800-465-7166 and 1-800-663-9980.
- FCAC basics: scores usually 300 to 900. The report is updated at least once a month. Bureaus collect Canadian credit activity only. The who-can-see list matches the post. Nova Scotia, Prince Edward Island and Saskatchewan only have to be told. Judges or police can see a file without consent in some cases.
- FCAC retention: Equifax closed accounts paid as agreed up to 10 years; TransUnion up to 20 years even after closing. Late or unpaid cards and loans up to 6 years. Lender inquiries 3 years at Equifax and 6 years at TransUnion. Debt-management plans come off 2 years after the debts are paid. Consumer proposals come off 3 years after the included debts are paid or 6 years after signing, whichever is first. A bankruptcy usually comes off 6 years after discharge, and 7 years after discharge at TransUnion in Newfoundland and Labrador, Ontario, Prince Edward Island and Quebec. A repeat bankruptcy stays 14 years. Judgments usually stay 6 years; TransUnion keeps them 7 years in Newfoundland and Labrador, Ontario and Quebec, and 10 years in Prince Edward Island.
- Equifax how-to: phone and mail both 5 to 10 days; mail address Box 190, Montreal, Quebec H1S 2Z2; SIN required on the phone line and optional on the mail form; three offices named in the lead, with only Halifax (1718 Argyle Street, Suite 720, 9:00 am to 4:30 pm, Lyle Tilley Davidson) and Charlottetown (BDO, 155 Belvedere Avenue, Suite 200) printed. Charlottetown hours on the page end June 30, 2025. English only, weekdays excluding holidays.
- Equifax what-is-on-a-report: four sections, soft inquiries visible to you and not to lenders, hard inquiries may remain 36 months.
- Equifax hard-inquiry page: same-type shopping inquiries, such as a mortgage, generally count as one inside 14 to 45 days depending on the model, and that exception does not apply to credit cards.
- Equifax dispute page, used here only for retention: a credit account purges 6 years from last activity. That is not the FCAC's "up to 10 years" for a closed account paid in full. Both remain quoted.
- TransUnion disclosure (second Playwright pass, HTTP 200; the first pass was a Cloudflare 403): no-cost file, Box 338, LCD1, Hamilton, Ontario L8L 7W2, no mail-day count, Ontario in-person service ended July 1, 2026, PEI in-person service ended September 30, 2026, Halifax walk-in still listed 9 am to 5 pm Atlantic for the disclosure only. Score and score factors for Ontario and Quebec residents. Executor, power-of-attorney and third-party rules match the post, including the SIN added to the high-risk fraud database indefinitely.
- Ontario, Nova Scotia, British Columbia, Saskatchewan section 19, Manitoba (once every 6 months), and PEI (consolidation current to March 30, 2026, disclosure without charge on a written request) match the access rules that stayed in the post.

Dead links left in Sources: none. Yukon and Nunavut were dead and were removed rather than re-pointed, because no live official page stating the same negative finding was retrieved.

## credit-report-error-dispute-canada — PASS

Figures: 63 sourced, 9 derived, 2 example. All 74 rows match on 2026-12-10. `figures.mjs check` PASS (79 numbers, 0 missing).

Distinct sources in the Sources list: 22, all read today. Derived rows are the review dates plus 13 = 10 provinces + 3 territories, recomputed in `recheck.py`. The two example rows are the labelled illustration card ending 1234 and the 30-day late mark.

| # | Result |
|---|---|
| 1–5, 7–13, 15–19, 2a, 4a | PASS |
| 6 | N/A (family how-to, not a money page) |
| 14 | MANUAL — Lighthouse not run |
| 20 | N/A (family how-to) |

Overlap with the free-report post is 2.8% of 5-grams.

Hero: PASS. `public/images/blog/credit-report-error-dispute-canada.png` is 1024×1024 JPEG data, 155 KB, IPTC `trainedAlgorithmicMedia`. Full-size view: home-office desk, open folder of blank paper, a pen, a plant, winter trees outside. No readable text, logos, coins, banknotes, screens or people.

### Mismatches fixed

- TransUnion's hours sentence put "excluding major holidays" on both languages. The page attaches that phrase to the French hours (8:30 am to 5 pm Eastern). English hours are Monday to Friday, 8 am to 8 pm Eastern, without that phrase in the same sentence. The post now follows that split.
- Ontario's credit-reports page says recent recipients are notified of a correction upon request. The table now says "if you ask."
- "Consumer Affairs sits in Government Services" is not on the Newfoundland and Labrador Act page that was read. The director under that Act remains. Section 39 still bars unfavourable personal information once it is 7 years old, bankruptcies 7 years from discharge unless there was more than one, and debt information 6 years after it became due unless acknowledged.
- "The Act leaves the word cap to regulation" is stronger than the text. Sections 11 and 12 of the Act do not print a word limit. The post now says the Act does not print one. The AMF page still says the statement is free, must not be defamatory, and stays until the parties agree or a decision settles the disagreement.
- Section 42 says conciliation or mediation may not continue more than 60 days after the first session unless the parties consent. The post said "agree." It now says "consent."
- The Act citation was re-pointed to the official PDF updated to October 15, 2026, for the same reason as the other post.
- Yukon chapter and amendment citations, and Nunavut's June 3, 2025 consolidation date, were taken off the table. Those pages returned HTTP 403, so the article no longer quotes them. The Northwest Territories row now includes the MACA banner that the site is no longer being updated.

### Confirmed, not changed

- Equifax dispute page: online about 15 to 20 days, mail about 20 to 25 days, Box 190, Montreal H1S 2Z2, at most three files, proof of address under 90 days, statement of 800 characters or less. The two Canada Post notices are in the page HTML even though `innerText` omitted them: 1-866-828-5961 and 1-800-871-3250. A collection purges 6 years from first delinquency. A judgment purges 6 years from the date filed.
- TransUnion disputes: typically within 30 days, 100 words or 200 in Saskatchewan, kept 6 years unless removed in writing, Box 338, Quebec complaints at 3115 Harvester Road, Suite 201, Burlington, Ontario L7N 3N8. A score is not part of the report. An account with no adverse information stays 20 years from last activity. An account not paid as agreed reports 6 years from the first delinquency. Credit repair companies do not change the result. A divorce decree does not override a joint contract. A credit freeze in the online tools is only for Quebec and Ontario.
- FCAC errors page: bureaus must correct errors for free. Fraud alert, then the National Fraud Reporting System. The federal government does not regulate credit bureaus. A consumer statement is free, and the bureaus set the length.
- Ontario: freeze free, including before any fraud; 2 business days electronic, 5 by phone, 15 by mail; temporary lift available after July 1, 2027; alert up to $5 and expires after 6 years; 200-word statement free and expires after 6 years. The Act says a dispute is investigated within a reasonable time and does not print a day count. The Registrar may order the agency to get proof from the source and may order an amendment or deletion. The complaint page says contact within 15 business days. Credit-repair cooling-off is 10 days from receipt of the contract, and 1 year if no written contract was given.
- AMF: Equifax and TransUnion must reply within 30 days. Fraud alert is free and needs a phone number. Freeze is currently free, with no credit card, and stays until the person asks for it to come off. Employers, collection agencies, governments, landlords and insurers can still see the report with permission.
- British Columbia (step text is in the HTML inside `div.step-content.hidden`; Playwright `innerText` missed it; curl returned it): free written copy, two pieces of identification, fees for online requests may exist, dispute-of-alleged-debt form, 3 to 5 business days, then the bureau, then a complaint, 100-word statement, no authority over how scores are calculated, privacy complaints to the Office of the Information and Privacy Commissioner for BC. The page also says the site is moving on December 10, 2026.
- Saskatchewan: if the agency cannot confirm the item, it notifies recipients from the previous 12 months unless the consumer opts out. A statement of dispute goes to recipients from the past 6 months unless the consumer says not to. The Registrar may order an amendment or deletion. Bankruptcy information is barred 6 years after discharge unless there was more than one.
- PEI: consolidation current to March 30, 2026. After a correction, notice goes to the Registrar and to everyone who received the report in the 60 days before the change. The 30-day appeal to the Island Regulatory and Appeals Commission is the licensing appeal.
- New Brunswick FCNB: fair and accurate summary, and repairers are restricted, including advance fees. No consumer dispute deadline on that page.
- CAFC report page: reportcyberandfraud.canada.ca, including anonymously; local police as soon as possible; 1-888-495-8501; Monday to Friday 10 am to 4:45 pm Eastern; closed on holidays; the centre does not investigate in place of local police and shares information with the National Cybercrime Coordination Centre. The home page says the CAFC does not contact individuals to request money. The post does not treat that intake as the same system as the FCAC's National Fraud Reporting System.

Dead links left in Sources: none.

## Could not verify

- Yukon Consumers Protection Act PDF and the Yukon laws home page: HTTP 403, Cloudflare. Bright Data rejected the API token, so there was no unlocker fallback. The posts no longer describe the Act.
- Nunavut Consumer Protection Act on CanLII, and nunavutlegislation.ca: HTTP 403. WebFetch was refused on CanLII. The posts no longer describe the Act.
- The Northwest Territories justice URL that the curl redirect reached returned an HTML page, not the Consumer Protection Act PDF. The claim that remains is limited to the MACA list and the consumer-affairs guide, both of which loaded.
- Lighthouse was not run (checklist item 14).
- Item 19's detail line says the Credit Cards category has no default ebook. Both posts still link `/ebooks/tax-guide/`, which is a live book, and that link check passed.
- Word counts before Sources are 4,801 and 4,802, above the 1,500 how-to minimum and above the 2,200–3,000 aim. The checklist does not fail them.
