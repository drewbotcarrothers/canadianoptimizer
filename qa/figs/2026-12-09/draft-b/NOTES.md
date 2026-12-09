# Draft B notes, 2026-12-09

Drafter B. Checker has not stamped `verify.status`. Item 3 of the checklist is FAIL for that reason only. Every other scored item passed on the preview build. Item 14 is MANUAL (Lighthouse). Item 6 and 20 are N/A (family core).

`npm run build:preview` and `npm run build` both exited 0. Logs: `build-preview.log`, `build.log`, `checklist.log`, `checklist-report.md`. Sister sitemaps: `sisters.log` (1,986 URLs). Arithmetic: `model.py`.

Word counts are above the 2,200–3,000 aim because each post is a 13-jurisdiction table plus the rules those pages actually print. The checklist floor for family `core` is 2,000.

## provincial-health-coverage-waiting-period-canada

- Title: Provincial Health Coverage Waiting Periods for Newcomers and Movers
- Family: core
- Subcategory: health-dental (`/category/insurance/health-dental/`)
- Words before Sources: 4,095
- Figures: 34 sourced, 0 derived, 4 example (the labelled January 15 / April 1 Ontario-to-B.C. dates)
- Hero: yes. Blank health cards, a house key and a moving box on a sunlit floor. No text.
- Ebook: `/ebooks/insurance-guide/` ($29)

Sources (reviewed December 9, 2026): Ontario apply for OHIP; B.C. MSP wait period and eligibility; Alberta moving-to-Alberta and AHCIP eligibility; eHealth Saskatchewan health-card application; Manitoba moving to Manitoba; RAMQ eligibility; New Brunswick Medicare application; Nova Scotia move-to page; PEI Hospital and Diagnostic Services Insurance Act regulations (office consolidation current to April 23, 2022) and the January 2026 seniors' guide; Newfoundland and Labrador MCP FAQ; Yukon health-card application (page last-updated line 2026-07-22); NWT general information for residents; Nunavut about-the-plan page; Canada Health Act section 11.

Unsure / not published:

- Nunavut's about-the-plan page does not print a waiting period for newcomers or for interprovincial movers. The cell says not published. A 2006 human-resources manual was not used.
- The NWT general-information page prints the first-day-of-the-third-month rule and also says the site is no longer being updated. The post says so.
- Ontario's apply page says there is no longer a waiting period. It does not print a last day of OHIP after someone moves out. The gap rule is the Canada Health Act and the destination province's page.
- Nova Scotia's move page was used for the start date. The temporary-absence page, used in the snowbird post, prints two different "live here first" tests (90 days and 183 days). Those are absence rules, not the start-date rule.

## snowbird-health-coverage-absence-rules-canada

- Title: Snowbird Rules: How Long You Can Leave Canada and Keep Health Coverage
- Family: core
- Subcategory: travel-insurance (`/category/insurance/travel-insurance/`)
- Words before Sources: 3,382
- Figures: 97 sourced, 9 derived, 6 example
- Derived (model.py): inclusive days December 1, 2026 through May 31, 2027 = 182; 212 − 182 = 30; 182 + 31 = 213; 4 × $200 = $800; $36,000 − $800 = $35,200
- Example: those dates, the extra 31 days, and the $36,000 illustration hospital bill
- Hero: yes. Suitcase and winter boots on a snowy Canadian porch. No text.
- Ebook: `/ebooks/insurance-guide/` ($29)
- Overlap with live `travel-medical-insurance-canada`: 1.3% (5-gram). That post's three-day Florida bill is not reused.

Sources (reviewed December 9, 2026): Ontario apply page and OHIP outside Canada; B.C. MSP eligibility and medical benefits outside B.C.; Alberta absence and coverage outside Canada; eHealth Saskatchewan health card and Saskatchewan outside-Canada coverage; Manitoba leaving temporarily and out-of-province coverage; RAMQ eligibility and services outside Quebec; Nova Scotia temporary absence and coverage outside Canada; New Brunswick regulations 84-20 and 84-167; PEI January 2026 seniors' guide; Newfoundland and Labrador MCP FAQ; Yukon health-card application; NWT general information and temporary-absence page; Nunavut travelling outside Canada; travel.gc.ca trip health insurance; CRA determining residency status (one link, tax test only).

Unsure / not published:

- Manitoba pays emergency hospital care outside Canada at an average daily rate and does not print the dollars.
- Prince Edward Island's seniors' guide prints the six-months-plus-a-day presence test and does not print a daily out-of-country hospital amount. No separate PEI out-of-country rate page was found in the pages read.
- Newfoundland and Labrador pays outside-Canada insured services at MCP rates and does not print a daily cap.
- Yukon's application page does not print a daily out-of-country hospital amount.
- Northwest Territories pays outside Canada at NWT rates only and does not print a daily cap. The host site says it is no longer being updated.
- Nunavut's travelling page gives one worked example ($1700.00 outpatient reimbursed at $287.00; physician $300.00 reimbursed at $90.60) and says the reimbursement can change. It is quoted as the page's example, not as a standing daily cap.
- RAMQ prints "CA$ 100", "CA$ 50" and "CA$ 220". The post says "100 Canadian dollars", "50 Canadian dollars" and "220 Canadian dollars" because the figure extractor treats a letter immediately before "$" as an identifier and drops the amount. The RAMQ page is the source.
- Nova Scotia's temporary-absence page prints both a 90-day and a 183-day "live here first" test for people who moved from outside Canada, and both a 6-month allowance and a possible 7-month vacation extension. Both are in the post.
- New Brunswick regulation 84-20 and hospital regulation 84-167, as fetched today, both use 212 days for a vacation or visit and 182 days for a business engagement. An older consolidation that lumped vacation and business at 182 days was not used.
- Tax residency is not a health-card rule. The CRA page is linked once. CBSA and IRCC are not described as health insurers.
