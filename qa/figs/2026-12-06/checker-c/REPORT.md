# Independent source check — 2026-12-06 part c

Checker: cloud checker 2026-12-06 c (fresh, not the drafter).
Branch: `check-2026-12-06-c`, started from `draft-2026-12-06-c`.
Pages read 2026-12-06 (America/Toronto). Fetches and `.url` files are in `pages/`.
Derived dates were recomputed in `recheck.py` (not the drafter's `model.py`). `recheck.py` printed `recheck ok`.

Neither post is a money page. No offer markers. Byline is Andrew. Both disclaimers label the illustrations and say the sources were read on December 6, 2026. Every verified figure row has `asOf` 2026-12-06 and `verify.checkedOn` 2026-12-06.

`npm run build:preview`, `node scripts/content/sisters.mjs` (1,972 sister URLs), `npm run content:check`, and `npm run build` all exited 0. Logs: `build-preview.log`, `sisters.log`, `checklist.log`, `checklist-report.md`, `build.log`.

## unclaimed-bank-balances-canada — PASS

Figures: 99 sourced, 11 derived, 6 example (116 rows). All 116 `verify.status` = match. `node scripts/content/figures.mjs check unclaimed-bank-balances-canada --date 2026-12-06` PASS.
Distinct sources in the Sources list: 14.
Checklist: 17 PASS, item 14 MANUAL (Lighthouse not run; the post adds no scripts), items 6 and 20 N/A (how-to, not a money page, not a programmatic family). No WARN. No FAIL. Agent 2a, 4a and 6a recorded in the brief. Words before Sources: 4,240. Hub link is in the first 150 words.

Hero: PASS. `public/images/blog/unclaimed-bank-balances-canada.png` is a 1024×1024 JPEG saved under the `.png` name, 154,649 bytes, IPTC `trainedAlgorithmicMedia` / `DigitalSourceType` present. Closed teller counter, snow outside, two blank cards. No readable text, banknotes, coins, logos, or warped hands or faces.

### What was wrong, and the fix

- The opening said a balance under $1,000 "stays payable for 40 years from the last activity." Section 22 has two under-$1,000 clocks (later of the last transaction and the last statement request, for a debt; 40 years after issue or acceptance, for an instrument) and a separate 100-year clock from payment to the Bank. The opening now says section 22 ends liability after 40 years if the amount paid was under $1,000, and after 100 years from payment if it was $1,000 or more. The later section still prints both under-$1,000 clocks. Those four opening figures were re-pointed to section 22. The extractor had attached them to section 438 because that link appears first in the paragraph.
- Section 438(5) limits the transfer duty to deposits and instruments made, issued, certified or accepted in the ten-year period before the section came into force, or on or after that day. The consolidation does not print the in-force date. That limit is now in the transfer section, so the 10-year rule is not stated as covering every older deposit.
- The resources page does not say a claim closed after 12 months can be opened again. The sentence that said a closed request can be started again was narrowed to what the page does not say: closing a request is not described there as the end of section 22 liability, and the page prints neither a revival fee nor a rule for a new request.
- Section 1 of the Unclaimed Property Act includes a deposit other than one received by a savings institution, and only if there is a right to a cash refund. It also excludes a money order or similar instrument issued by a bank or by a company under the federal Trust and Loan Companies Act. The post now uses that wording. The Interpretation Act, section 29, defines a savings institution to include a bank and a credit union, which is why a deposit at either is outside that paragraph. The unread claim that "the regulation's table" states no credit-union dormancy period was removed. Sections 9 and 10 leave that date to a regulation, and the regulation is not quoted.
- The Quebec heir table also names probate minutes for a holograph will, a marriage contract, and a social insurance number where a search needs it. The post no longer stops at homologation "where one exists."

### Confirmed, not changed

- Section 22, consolidation current to November 12, 2026 (last amended June 20, 2024): under $1,000, not liable after 40 years; $1,000 or more, not liable after 100 years from payment to the Bank. The Receiver General payment, without interest, is within two months after the calendar year in which the 40-year period expired. That sentence does not set a matching payment date for the 100-year balances. The post's "use section 22 for the legal limit" matches that text.
- Info Source, last modified October 2026, still says less than $1,000 after 30 years unclaimed, and more than $1,000 after 100 years. That is not the section 22 test. The post prints both and does not collapse them.
- Bank Act sections 438, 439 and 558, current to November 12, 2026: 10 years, payment not later than December 31, January notices after two, five and nine years, foreign-bank notice parallel in section 558.
- Institutions page: inactive 10 years, transfer at year-end, mail and email when both contacts are on file.
- Search page: balances under $2.00 are not searchable. Canada Savings Bonds and the other named products are not in that search.
- Resources page: over $5,000 by mail, documents within 12 months, average 120 days, claimant types as printed.
- Inquiry form: response within 20 business days.
- Alberta.ca: March 31, 2026, approximately 325,631 items, $178 million, $250 intangible, $1,000 tangible, table 1 to 15 years, demand deposits / GICs / savings deposits 5 years, traveller's cheque 15 years, wages 1 year, notice 3 to 8 months, claim within 10 years of receipt by TRA, review within 120 days and a separate notice that a claim may take up to 120 days and may take longer, return within 30 days if nothing is owing, locator fee not greater than 10%, no charge to search or to submit a claim.
- Revenu Québec claiming page: BD-81.1-V, BD-81.2-V, BD-81.3-V, BD-81.7-V, My Account only when the register has already identified the asset, less than $500 within 10 years of remittance to the Minister of Finance, $500 or more with no time limit, fees required but the dollar schedule is not in that section.
- B.C. Comptroller General page, updated August 28, 2025: examples include forgotten credit-union deposits. HTTP 200.
- Illustration dates from a made-up June 1, 2016 match `recheck.py`: June 1, 2018 / 2021 / 2025 / 2026, payment by December 31, 2026, June 1, 2056, December 31, 2056, December 31, 2126. The post labels them as an illustration.

### Access problems that are not an unresolved mismatch

- Playwright and curl against `https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/99048_01` returned HTTP 502. A second retrieval of that same official URL on December 6, 2026 returned the full Act, including section 1. The Sources line says so. The live Comptroller General page links to that URL.
- The current Interpretation Act consolidation URL also returned HTTP 502 to curl. The point-in-time consolidation retrieved the same day is current to January 2, 2026, and section 29 includes a bank and a credit union. The Sources line gives that date. A consolidation header newer than January 2, 2026 was not readable from this environment.
- Playwright against the Revenu Québec claiming page returned HTTP 403 (error `a65b4f8ded20241e`). A second retrieval of the same URL the same day returned the full page, including the $500 / 10-year rule. The register page was not used for that rule.

## bank-complaint-process-canada — PASS

Figures: 45 sourced, 2 derived, 4 example (51 rows). All 51 `verify.status` = match. `node scripts/content/figures.mjs check bank-complaint-process-canada --date 2026-12-06` PASS.
Distinct sources in the Sources list: 9.
Checklist: 17 PASS, item 14 MANUAL, items 6 and 20 N/A. No WARN. No FAIL. Agent 2a, 4a and 6a recorded in the brief. Words before Sources: 3,244. Hub link is in the first 150 words.

Hero: PASS. `public/images/blog/bank-complaint-process-canada.png` is a 1024×1024 JPEG saved under the `.png` name, 158,869 bytes, IPTC `trainedAlgorithmicMedia` / `DigitalSourceType` present. Person on a phone at a kitchen table, dark phone screens, closed blank notebook, winter coats. No readable text, banknotes, coins, logos, or warped hands or face.

### What was wrong, and the fix

- "More than 56 calendar days since you filed" is FCAC's how-to wording, not section 14. Section 14 says "56 days after the day on which the complaint is received." The answer sentence now cites the how-to page, and that figure row, the "FCAC's consumer pages also say 56 days" row, and the "since you first filed" row were re-pointed off the regulation onto the how-to page.
- "FCAC expects the 56-day prescribed period not to be paused" is guideline paragraph 27.1, effective June 23, 2027. That row was re-pointed to the guideline.
- Section 627.49 says "the external complaints body," not "OBSI." The takeaway now says that, and says the body is OBSI. The 30-day and 120-day duties match paragraphs (e) and (h).
- "You do not have to finish a third internal appeal that the bank's process invented" was stronger than the how-to page. It now says you may contact OBSI on the printed dates, that the page says you can generally escalate inside the bank, and that the page does not say you must finish every later internal step first.
- Section 627.43(4) cross-refers to section 627.65. It does not itself say "the information its public complaint procedure has to contain." Section 627.65, read today (HTTP 200), is the public list: the procedures, the external complaints body's name and contact, and the Agency's mailing address, website and telephone number. The post now says that, and section 627.65 is in the Sources list. The Act still prints no day-count for the acknowledgement.

### Confirmed, not changed

- Regulations section 14, current to November 12, 2026: prescribed period is 56 days after the day the complaint is received.
- Rights page: written final response within 56 days after the bank receives it.
- How-to page: detailed written response within 56 calendar days from when you first made the complaint; a tracking line says within 56 days after you first made it; OBSI on the earlier of more than 56 calendar days since you first filed, or a detailed written response that closed the file; usually 2 internal steps; OBSI 30 calendar days if outside its terms; final recommendation within 120 calendar days after receiving the information needed. FCAC does not resolve individual complaints.
- External-complaints page: OBSI is the external complaints body; all banks and federal credit unions must be members; same "earlier of" dates; summary within 90 calendar days. The page's shorter "within 120 calendar days" sentence does not repeat the information-received qualifier. The post quotes the statute and the how-to page for that qualifier, not this shorter sentence.
- November 1, 2024 news release: OBSI assumed the single-ECB role that day; the six named banks transferred; ADR Chambers finishes files open as of that date; FCAC does not resolve individual disputes; supervision includes a fair, timely and accessible complaint-handling process. No new complaint path through ADR Chambers.
- Guideline: dated January 27, 2022, revised June 23, 2026, effective June 23, 2027. "Without delay" acknowledgement, the date of receipt, and "Notice of Final Decision" are expectations in that text. The post does not describe them as rules already in force.
- Illustration: January 6, 2026 plus 56 days is March 3, 2026 (`recheck.py`). The post labels the date as made up and says not to treat the other official phrases as falling on that day unless the dates match.

## Could not verify

- Lighthouse (checklist item 14) was not run.
- A B.C. Laws consolidation header newer than January 2, 2026 for the Interpretation Act. Direct requests returned HTTP 502. The definition used is the consolidation current to January 2, 2026.
- The B.C. unclaimed-property regulation. The post no longer cites a number from it.
- Quebec's register page. The $500 / 10-year rule was re-read on the claiming page, which is the page the post cites.
