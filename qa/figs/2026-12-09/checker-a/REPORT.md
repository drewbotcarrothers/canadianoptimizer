# Independent source check, 2026-12-09 part A

Checker: cloud checker 2026-12-09 a (fresh, not the drafter).
Date read: December 9, 2026 (America/Toronto).
Posts: `provincial-drug-plans-canada`, `national-pharmacare-canada`.
No other posts were edited. No pull request was opened.

## Verdicts

| Post | Verdict | Sourced | Derived | Example | Sources in the list |
|---|---|---|---|---|---|
| provincial-drug-plans-canada | **PASS** | 192, all match | 0 | 47, all labelled illustrations | 19 |
| national-pharmacare-canada | **PASS** | 49, all match | 0 | 1 (the December 9, 2026 table caption) | 12 |

`node scripts/content/figures.mjs check <slug> --date 2026-12-09` passes for both. Logs: `figures-provincial.txt`, `figures-national.txt`. Arithmetic: `recheck.py` / `recheck.txt`. There were no derived rows. The Trillium $1,600 / $400 split, the RAMQ invoice, the B.C. Garcia walk-through, and Newfoundland and Labrador's $1,500 example were recomputed in that script, which does not call the drafter's model.

Checklist, both posts: **17 PASS, 2 N/A (items 6 and 20), 1 MANUAL (item 14), 0 WARN, 0 FAIL.** Script line: `PASS (manual items open)`. Report: `checklist-report.md`. Preview build and `npm run build` both exited 0. `node scripts/content/sisters.mjs` completed (1,986 sister URLs). Item 5 overlap is 1.6% and 2.9%. Item 15 found no copied sister-site page.

A MANUAL Lighthouse item is not a failing checklist item under CONTENT-QA. Neither post adds a script or an embed.

## provincial-drug-plans-canada

**PASS.** 192 sourced rows match the page named on the row, for the same plan and the same period. 47 example rows are the Trillium illustration, B.C.'s Garcia walk-through, RAMQ's published invoice, or the December 9, 2026 caption. Hero passes. Sources list says reviewed December 9, 2026. Verified rows have `asOf` 2026-12-09.

### Mismatches found and fixed

1. **Nunavut policy date.** The post and the sources line said the Extended Health Benefits policy was revised March 13, 2025. The policy PDF retrieved today does not print that date. The date was removed. The sunset clause in the PDF (31 March 2027) was not added, because the post was not making that claim.
2. **Alberta diabetes maximum.** The seniors page says coverage is up to $2,400 per person depending on the method of diabetes management, for the July 1 to June 30 benefit year, with no co-payment on those supplies. Continuous glucose monitors are not in that maximum, and co-payments apply to them. The post now says both qualifiers. The $2,400, the 30 percent co-payment, and the $35 maximum, effective April 1, 2026, are in the page HTML.
3. **New Brunswick wording.** "A 30 percent co-payment that both rise with income" was stronger than the page. The rate is 30 percent. The premium and the maximum co-payment rise with income. The sentence now says that. The November 1, 2026 endpoints ($7.42 / $5.25 and $257.25 / $36, with $19,571, $39,141, $95,976, $162,625, and $3,087) match the premiums page.
4. **Nova Scotia family definition.** The registration page itself defines a dependant child as 17 or younger. The post had pointed only at the form. It now states that age as Nova Scotia's definition.
5. **Quebec children and students.** Ages 18 and 25, and the free-of-charge conditions, are on the amount-to-pay page. The overview page states the duty to join a private plan if you are under 65, and that the public plan covers over 8,000 drugs. The children sentence now cites the amount-to-pay page. The July 1, 2026–June 30, 2027 invoice ($21.25, 30 percent, $60, $38.75, $11.63, $27.12, $32.88) and the later "$22" line are both on that page. They were not averaged.
6. **Nunavut generic exception.** Section 10 requires a documented adverse reaction, director approval, and "no substitution" on the prescription. The post now says all three. "Not aboriginal", age 65, the Nunavut Health Care Plan, full cost of formulary and pre-approved exception drugs, the third-party opt-out rule, and the reduction by what the third-party plan pays are in the policy. The seniors page says non-indigenous residents 65 or older may be entitled to formulary drugs, including exception drugs. It does not print a drug co-payment. It does print a $1,000 dental maximum, which the post does not use.
7. **Source URLs on bundled sentences.** These values were right and the first link in the sentence was the wrong page. `sourceUrl` was re-pointed to a page already in Sources: Trillium's "about 4 percent" and $2 to the Trillium page; Non-Group $63.50 and $118 to the Non-Group page; the payment-page deductible, co-insurance, ages, and $22 to the amount-to-pay page; OHIP+ "24" to the OHIP+ page; the recap of Alberta, Saskatchewan, PEI, and Newfoundland amounts to those governments' pages; Nunavut policy sentences to the policy PDF.

### RAMQ rounding, not changed

Thirty percent of $38.75 is $11.625, which rounds to the page's $11.63. Seventy percent on its own is $27.125, which rounds to $27.13. The page prints $27.12, which is $38.75 minus $11.63. The post quotes the page's invoice, including "$27.12". That figure was left as printed.

### Hero

`public/images/blog/provincial-drug-plans-canada.png`: 1024×1024, JPEG data under the `.png` name, 129,450 bytes, IPTC `trainedAlgorithmicMedia` present. A pharmacy counter, blank amber bottles, a blank paper bag, daylight, no people. OCR returned only noise. No readable text, coins, banknotes, or logos. **PASS.**

## national-pharmacare-canada

**PASS.** 49 sourced rows match. The one example row is the caption "Pharmacare agreements as of December 9, 2026." Hero passes. Sources list says reviewed December 9, 2026.

### Mismatches found and fixed

1. **Section 11's 30 days** was cited to Health Canada's about page. That page does not say 30 days. The Act does: a committee within 30 days of royal assent. `sourceUrl` now points at Justice Laws. The consolidation is S.C. 2024, c. 24, assented to 2024-10-10, date modified 2026-11-26. No section on the full-text page was marked not in force.
2. **Dates in shared sentences** (the status line and the FAQ) had been given British Columbia's agreement URL even when the number was Manitoba's, Prince Edward Island's, or Yukon's. Each was re-pointed. Confirmed on the agreements: B.C. both parties March 6, 2025, implementation March 1, 2026, end March 31, 2029, hormone replacement therapy effective March 1, 2026. Manitoba both parties February 27, 2025, implementation April 15, 2025. PEI signed March 5, 2025 and Canada March 7, 2025, implementation May 1, 2025. Yukon signed March 19, 2025 and Canada March 20, 2025, implementation window April 15 to May 5, 2026, written confirmation at least 45 days ahead. Manitoba's pharmacare home page says the Enhanced Pharmacare Program was implemented effective April 15, 2025. Yukon's news release, published April 15, 2026, says the program launches that day.
3. **Health Canada cost ranges** (3.8 million, $27 billion in 2018, $39 billion by 2028, metformin about $100, insulin $900 to $1,700, sulfonylureas and SGLT-2 inhibitors $100 to over $1,000) were logged as examples. The about page states them as estimates ("were estimated", "can cost about"), not as a worked example. They are now sourced rows. The post already calls them estimates and illustrations of cost, not a pharmacy quote.
4. **"This list never included"** was narrowed to "does not include."

Yukon's program page, last updated 2026-10-19, says covered formulary medications are free, a lower-cost alternative is what the program pays, and the program does not cover diabetes equipment, supplies, or glucose monitors, pain or anti-anxiety drugs for an IUD insertion, or GLP-1 products such as Ozempic. Insulin-pump eligibility is granted every 5 years. Fills are limited to a 100-day supply, with a refill once 66 percent has been used. The single digit 5 is not extracted by the figures script (bare numbers need two digits). It was checked in the prose against that page.

### Hero

`public/images/blog/national-pharmacare-canada.png`: 1024×1024, JPEG data under the `.png` name, 200,827 bytes, IPTC `trainedAlgorithmicMedia` present. A kitchen table, water glass, blank pill organizer, two unlabelled bottles, morning light, no people. OCR returned only noise. **PASS.**

## Checklist items that are not PASS

Both posts, same result:

- **Item 6, N/A.** Not a money page. `agentChecks.6a` is recorded as not a money page, by this checker, on 2026-12-09. The script does not score 6a for family `core`. Ebook CTA is `/ebooks/insurance-guide/`, which is live in `src/data/ebooks.ts`.
- **Item 14, MANUAL.** Lighthouse was not run. The posts add no scripts.
- **Item 20, N/A.** Family is core, not a programmatic pilot.

No WARN.

## Dead links

None left in the posts. These hosts blocked one client and answered another, all on December 9, 2026:

- Fair PharmaCare: first headless load returned `ERR_EMPTY_RESPONSE`. A second load was HTTP 200. The Garcia walk-through is in the page HTML (January 2026, income $30,589, deductible $650, maximum $900, $833, PharmaCare $583, family $250).
- RAMQ overview: first load HTTP 403 (Cloudflare). A later load in the same browser was HTTP 200 and contains the under-65 private-plan duty and "over 8,000" drugs.
- Yukon program page: one load was a Cloudflare 403. A later load was HTTP 200. The covered-products and supply-limit tabs were opened in the article.
- Nunavut seniors page and the policy PDF: curl and headless Chrome received HTTP 403. A separate fetch returned the page body and the full policy text. Those bodies are `pages/nu.txt` and `pages/nu-policy.txt`. The claims above were checked against those texts. The seniors page and the PDF remain the URLs in the post.

The Northwest Territories page is live and still carries the banner that the site is no longer being updated. The drug cost-share text (no cost-share for band 1, seniors 60 or older, and bands 1 to 10, with bands 2 to 10 described as a temporary move; above band 10 a deductible, then 30 percent while the plan pays 70 percent, then 100 percent) was on the page retrieved today. The post says so.

## What was not verified

- Lighthouse / Core Web Vitals (item 14).
- The figures script does not log the single digit in "every 5 years." That sentence was read on Yukon's page.
- Sister-site topic overlap was not treated as a failure. The duplicate check looks for copied text and matching slugs. Item 15 passed.
