# Independent source check, 2026-12-09 part b

Checker: cloud checker 2026-12-09 b (fresh, not the drafter). Pages re-read 2026-12-09 (America/Toronto). Fetches, status codes and times are in `pages/*.url`. Headless Chrome for HTML. `curl` + `pdftotext` for PDFs. Arithmetic is `recheck.py` (not the drafter's `model.py`).

Verdicts: both posts **PASS**. Mismatches below were fixed in the posts or in the figure source URLs, then `figures.mjs check --date 2026-12-09` passed. No unresolved mismatch, dead source, or unsourced number remains.

## provincial-health-coverage-waiting-period-canada — PASS

Figures: 39 sourced, 0 derived, 4 example. All 43 rows `verify.status = match`, checkedOn 2026-12-09. Distinct sources in the Sources list: 20.

Checklist: 17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL (Lighthouse not run; the post adds no scripts). Script verdict: PASS (manual items open). Words before Sources: 4,261. Agent checks 2a, 4a and 6a recorded in the brief (6a is N/A because this is not a money page, so the checklist does not score it).

Hero: PASS. `public/images/blog/provincial-health-coverage-waiting-period-canada.png` is 1024×1024, 116.5 KB, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: blank health cards, a house key and a moving box on a sunlit floor. No text, logos, banknotes, coins, screens or people.

### Mismatches fixed

- Ontario's "apply as soon as you arrive" and "you do not have to be present for 153 days before you apply" are in the emergency-authorization section of the apply page (including the Canada-Ukraine Authorization for Emergency Travel). The general section says there is no longer a waiting period and that coverage is immediate if you are eligible, and it still lists the 153-day / 183-day presence tests. The takeaway, table, timeline and FAQ were narrowed to that split. The table no longer says every child needs a separate application. The emergency section says each applicant, including a child, needs their own IRCC document, and that children under 16 do not need proof of residency or identity.
- Prince Edward Island's hospital-regulations PDF, office consolidation current to April 23, 2022, is marked revoked on the copy fetched today. The post had been using that PDF's first-day-of-the-third-month formula and its day-one rule for landed immigrants as the current rule. Those formulas are no longer stated as current. The January 2026 seniors' guide is the current public statement used here: a three-month waiting period for residents moving from another province, and at least six months plus a day on the Island. The health-card application guide (added to Sources) says you must be legally in Canada, make your home on the Island, and be present at least six months plus a day each year. It does not print a separate start date for someone arriving from outside Canada, and the post now says that.
- Nova Scotia's move page does not say the card is mailed, that the decision comes before the card, or that this takes about four weeks. That cell now says the page does not print a processing time.
- Newfoundland and Labrador's "two weeks" sentence is on the Medical Care Plan page, not the FAQ. That page was added and the sentence now points at it ("typically have a response time of two weeks" for a complete application with the documents). The date-of-arrival rule for a person entering from other than a participating province is in the beneficiaries regulation the department posts, not in the FAQ. That PDF was added and the cell now points at it. The FAQ remains the source for the interprovincial "remainder of the month plus two months" sentence.
- New Brunswick's apply page says the Director deems that permanent residence has been established, and that the person must meet the eligibility requirements. It does not say "Medicare is satisfied" or "not keeping permanent residence elsewhere." The table and the later paragraph were narrowed to the page's words.
- The Northwest Territories general-information page describes students who leave the NWT. It does not tell students arriving from another province to keep the home plan. Manitoba and New Brunswick do. NWT was removed from that sentence.
- Alberta's move page says an IRCC entry document is taken to a registry office, not a "registry agent."
- Alberta's move page says that if a spouse and dependants join before 12 months, coverage for everyone switches on the earlier of the two dates. The FAQ had limited that date to the spouse and dependants. It now says everyone.
- Figure source URLs that the extractor attached to the wrong link in a multi-link sentence were re-pointed: April 23, 2022 to the regulations PDF; the prose June 17, 2010 to the New Brunswick page; the Alberta 12-month spouse sentence to the Alberta move page.

## snowbird-health-coverage-absence-rules-canada — PASS

Figures: 97 sourced, 9 derived, 6 example. All 112 rows `verify.status = match`, checkedOn 2026-12-09. Distinct sources in the Sources list: 24.

Derived rows recomputed in `recheck.py`: inclusive days 2026-12-01 through 2027-05-31 = 182 (2027 is not a leap year); 212 − 182 = 30; 182 + 31 = 213; 4 × 200 = 800; 36,000 − 800 = 35,200. The dates, the extra 31 days and the $36,000 bill are labelled examples.

Checklist: 17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. Script verdict: PASS (manual items open). Words before Sources: 3,400. Overlap with `travel-medical-insurance-canada` is 1.3%. Agent checks 2a, 4a and 6a recorded (6a N/A, not a money page).

Hero: PASS. `public/images/blog/snowbird-health-coverage-absence-rules-canada.png` is 1024×1024, 206 KB, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a suitcase and winter boots on a snowy Canadian porch. No text, logos, banknotes, coins, screens or people.

### Mismatches fixed

- Regulation 84-20 says the Director may enlarge the temporary-absence time. The post said the Minister. Regulation 84-167 uses the same 212-day vacation line and the same 182-day business line, and the same $100 / $50 outside-Canada rates (printed as "one hundred dollars" and "fifty dollars"). It does not repeat the Director's power to enlarge the time. The cell now says that.
- Manitoba's leaving page says the absence request should be made 6 to 8 weeks before departure. The post said "ideally." It now uses "should."
- The 12-month window in the Alberta vacation sentence was sourced to Ontario's apply page. It is on Alberta's absence page, and the row now points there.
- The OHIP permission for more than 7 months outside Canada (up to 2 years, Ontario as primary home, 153 days in each of the two 12-month periods before departure) is on the outside-Canada page. Those 12 and 153 rows had pointed at the apply page. They now point at the outside-Canada page. The 212-day reapplication line remains on the apply page.

Amounts checked on the pages and left as written: Ontario $400 / $200 / $50; British Columbia $75.00 a day; Alberta $100 and $50; Saskatchewan $100 CAD and $50 CAD; Quebec 100, 50 and 220 Canadian dollars (the RAMQ page prints CA$); Nova Scotia up to $525 plus 50% of ancillary inpatient fees; New Brunswick $100 and $50. Manitoba prints an average daily rate and no dollars. Newfoundland and Labrador pays at MCP rates and prints no daily cap. Yukon's application page and PEI's January 2026 seniors' guide print no daily out-of-country hospital amount. Nunavut's $1700.00 / $287.00 / $300.00 / $90.60 figures are the page's own example, and the page says the reimbursement can change.

## Dead links and fetch notes

No source stayed dead. Every URL in both Sources lists returned a page that states the claim now attached to it.

- Nunavut's two pages returned HTTP 403 to headless Chrome (Cloudflare "Performing security verification"). The same URLs were read the same day through a page reader. The saved text is that body. The about page prints eligibility and does not print a waiting period. The travelling page prints the six-month contact line, the fee-schedule limit, no ambulance coverage, and the worked example above.
- Saskatchewan's health-card URL redirects to `https://www.ehealthsask.ca/residents/health-cards/apply-for-a-health-card` and returned 200 with the five-month presence test and the third-month start lines.
- The Northwest Territories host says the site is no longer being updated. Both posts already say so. The pages still print the rules cited.
- Prince Edward Island's health-card HTML topic page was blocked or truncated in Chrome. The seniors' guide PDF and the application-form PDF, which are the pages the post now relies on, were read in full. The revoked regulations PDF was also read in full.

## What was not verified

- Item 14, Lighthouse. Not run. The posts add no scripts or embeds beyond the template.
- Items 6 and 20 are N/A (family core, not a money page, not a programmatic family).
- A separate live click-through of every provincial web form was not done. The rules cited are the ones printed on the pages saved under `pages/`.
