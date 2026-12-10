# Independent source check, 2026-12-10 part b

Checker: cloud checker 2026-12-10 b (fresh, not the drafter). Pages were opened on December 10, 2026. Playwright (system Chrome) saved the HTML pages. PDFs and a few bot-walled pages were retrieved the same day after curl and Playwright received Cloudflare or gateway errors; the `.url` sidecars record both attempts. Nothing below was copied from the drafter's saved pages.

Derived arithmetic was recomputed in `recheck.py` with decimal half-up rounding. It does not call `draft-b/model.py`.

## debt-management-plan-canada

**Verdict: PASS**

| | |
|---|---|
| Rows | 16 sourced, 36 derived, 44 example. All 96 `verify.status` = match on 2026-12-10 |
| Distinct sources | 8 (FCAC, two OSB pages, two Equifax pages, TransUnion, Service Alberta tips, ontario.ca) |
| Checklist | 18 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL (Lighthouse not run). No FAIL. Script verdict: PASS (manual items open) |
| Hero | PASS. 1024×1024, 172 KB, IPTC `trainedAlgorithmicMedia`. Kitchen table, blank notebook, mug, winter window. No text, logos, money, or people |
| Dead links | None left in Sources. TransUnion returned HTTP 403 to Playwright; the FAQ text was retrieved the same day and states the 2-year / 6-year counselling purge |

### Mismatches fixed

- Lifetime interest in the labelled illustration was 1 to 4 cents high. Float rounding in the drafter's loop drifted the balance (first divergence: month 90 on the $6,000 card, month 117 on the $4,000 card). The cent-rounded decimal loop gives **$7,232.34** (was $7,232.35), **$6,682.09** (was $6,682.13), and **$13,914.43** combined (was $13,914.48). Month counts (265 and 282), the month-12 balances, and the month-12 interest were already right.
- "The trustee's initial assessment is typically free, on both pages" was stronger than the OSB comparison, which says trustees **may** provide a free initial consultation. The FCAC line ("typically free") is now attributed only to the FCAC.

### Confirmed, not changed

FCAC: informal proposal, usually repay 100%, counsellor cannot force collection to stop, first meeting not charged by a reputable agency, no required specialized training, secured debts usually out, trustee assessment typically free. OSB comparison: voluntary agreement, entire debt, fees not regulated, 1 to 5 years, 2 years after completion on the credit report, under 30% of available credit, contractual release, cards in the plan closed. OSB help page: no obligation to agree, consolidation loan usually at a bank if the new terms are better, Alberta consolidation order, Quebec voluntary deposit with no dollar figure printed. Equifax purge: 2 years from paid in full or 6 years from the start, whichever first. Equifax Q&A: CRA, Quebec revenue, and student loans usually out; scores affected from 2 years after completion to 6 or 7 years for a first bankruptcy. TransUnion: 2 years from satisfied or 6 years after default, whichever first. Ontario debt-settlement caps: $50 upfront, 10% one-time, 15% of each payment in a series, written report within 15 days. Alberta tips: administration fee capped at the average monthly payment, 15% of payments received, 10% of a one-time settlement, OPD interest reduced to 5%, Money Mentors the only legislated OPD administrator.

## debt-collection-rules-canada

**Verdict: PASS**

| | |
|---|---|
| Rows | 18 sourced, 0 derived, 8 example. All 26 match on 2026-12-10 |
| Distinct sources | 18, including the Newfoundland and Labrador FAQ added today and CanLII for the BC collection statute |
| Checklist | 18 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. No FAIL. Closest overlap with the other post: 0.5%. Script verdict: PASS (manual items open) |
| Hero | PASS. 1024×1024, 120 KB, IPTC `trainedAlgorithmicMedia`. Back of a corded phone, keypad hidden. No text, logos, or money |
| Dead links | The BC Laws HTML viewer returned HTTP 502 to Chrome. The Limitation Act text of that same URL was still retrieved and matches sections 6 and 21. The collection-statute link was re-pointed to the CanLII consolidation, which displayed section 115. New Brunswick's browser open was HTTP 403; the page text was retrieved the same day and matched. Prince Edward Island, the Alberta PDF, and the Yukon PDF were bot-walled in Chrome and were read from the same-day text retrieval |

### Mismatches fixed

- Ontario "if you never got the letter, they send it again and wait another 6 days" is not on the ontario.ca page read today. That sentence was removed. Quebec's page does have a resend-and-wait-5-days rule; the post already stated Quebec's 5 days and was not given Ontario's missing sentence.
- "Without delay" is on the FCAC collection-agency page. The rights page says written confirmation on paper or electronically and does not say "without delay." The sentence now names each page.
- Saskatchewan's consumer page bars harassing an employer. It does not say the employer is contacted only to verify employment or about a wage assignment. That extra sentence was removed.
- British Columbia's pre-notice call is only for a home address or email address, and only if the collector lacks it or has reason to believe it is wrong. The table and the notice section now say that, instead of "a call only to get an address."
- Alberta's tips require written disclosure of an NSF-cheque fee before the cheque is submitted. They do not say a collector may charge nothing beyond the debt except that fee. The FAQ now uses the disclosure sentence. Manitoba's "service fees cannot be added unless the law provides" was left as printed.
- Civil Code article 2925: the version-viewer URL returned an integrity warning and did not display the article. The consolidated English text on Légis Québec did: "An action to enforce a personal right or movable real right is prescribed by three years, if the prescriptive period is not otherwise determined." Sources and the figure rows now use that URL.
- The BC collection statute link now points at CanLII's consolidation of the Business Practices and Consumer Protection Act. Section 115(2) is the 5-day wait. Consumer Protection BC's own page, which did load in Chrome, still supplies the debt-buyer and creditor exception and the hours.
- Figure rows: the takeaway "15" for British Columbia's ultimate period was cited to the Ontario Act. It now cites the BC Limitation Act, section 21. Two "10 p.m." rows about Alberta were cited to the Quebec OPC page. They now cite the Service Alberta tips.
- The Newfoundland and Labrador "no numeric cap, judged on the complaint" sentence is on the collection FAQ (`/gs/faq/collection-faq/`), which is now in Sources. The code of practice on the collection page still has no integer.

### Confirmed, not changed

Federal hours (Monday–Saturday 7 a.m.–9 p.m., Sunday 1 p.m.–5 p.m., not on a holiday) on both FCAC pages. Ontario: 6-day wait, 3 contacts in 7 days, Sunday 1 p.m.–5 p.m., Limitations Act section 4 (second anniversary) and section 15 (15th anniversary). Quebec OPC: Notice of Payment, 5 days, 8 a.m.–8 p.m. Monday–Saturday, Sundays listed as holidays, 10-day and 30-day document rights. Manitoba, Saskatchewan, Nova Scotia, Prince Edward Island (published July 21, 2017), Newfoundland and Labrador code of practice (10 p.m.–8 a.m.), and Yukon section 72 (Sunday, holiday, otherwise 7 a.m.–9 p.m.) match the table. Alberta's 6-year line is the collector rule on the tips (last payment or written acknowledgement), not a quotation of the Limitations Act. Northwest Territories and Nunavut still say the territorial page was not found. Cells that say "see the statute" are pages that did not print a lawsuit period.

## Checklist (both posts)

Items 1–5, 7–13, 15–19, 2a and 4a: PASS. Item 6: N/A (not a money page). Item 20: N/A (family core). Item 14: MANUAL. Lighthouse was not run. The posts add no scripts. Item 6a is not scored for this family; the briefs record it as not a money page.

The posts link `/ebooks/tax-guide/`. The preview build prerenders that book, and item 19 did not flag the link. The checklist's "end CTA: none" line means the category has no automatic book assignment.

`node scripts/content/sisters.mjs` completed (1,841 sister URLs). `npm run build:preview` and `npm run build` logs are in this folder.

## What was not a full browser render

- TransUnion, the Alberta PDF, the Yukon PDF, and Prince Edward Island: Chrome hit a bot wall. The text used for the check is the same-day retrieval saved beside the `.url` file.
- New Brunswick: Chrome saved an access-denied shell and a direct fetch was refused. The hours and contact rules were checked against the page text returned for that URL the same day.
- BC Laws HTML viewer: Chrome HTTP 502. The Limitation Act consolidation of the cited URL was retrieved in full. The debt-collection Part 7 link was moved to CanLII because that viewer did not return the Act.
