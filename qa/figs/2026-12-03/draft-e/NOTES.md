# Draft E notes, 2026-12-03

Drafter E. Pages were fetched with Node `fetch` on December 3, 2026 (HTTP 200). curl against canada.ca returned an HTTP/2 internal error or a timeout, so it was not used as the body. Saved text is under `pages/`. Arithmetic is in `model.py` (`python3 qa/figs/2026-12-03/draft-e/model.py` prints `model ok`). `verify.status` is left `unverified` for the fresh checker. Checklist item 3 is the expected FAIL. Item 14 is MANUAL. Every other item PASS. Production `npm run build` exited 0.

## cpp-enhancement-explained-canada

- Title: The CPP Enhancement: How the Bigger Pension Is Phasing In
- Family: core
- Subcategory: government-benefits / seniors-cpp-oas
- Words before Sources: 3,610 (above the 2,200–3,000 aim; the phase-in rate table and the ceiling table are the substance)
- Ebook: government-benefits-guide
- Figures: sourced 140, derived 5, example 0
- Derived: 1.00 percentage point = 5.95 − 4.95; 28 = 2046 − 2019 + 1; 2058 = 2019 + 39 (40th calendar year)
- Sources (reviewed December 3, 2026):
  - Service Canada, CPP enhancement
  - CRA, CPP enhancement and CPP2 ceilings
  - CRA, CPP contribution rates, maximums and exemptions
  - CRA, YMPE and YAMPE limits
  - Service Canada, how much you could receive
  - Service Canada, CPP monthly payment amounts
- Hero: yes. Three plain glass jars of dried beans, left to right nearly empty, half full, full, on a wooden counter by a bright window. No text, people, or money.
- Unsure / not published:
  - No page prints the share of the enhancement a 2026 or 2046 retirement has earned. The seven-year, 28-year and 2058 counts are our calendar counts, labelled as such, not a pension formula.
  - A 2027 age-65 retirement maximum is not on the payment-amounts page. CRA has printed 2027 ceilings (YMPE $76,700, YAMPE $87,400) and a 5.75% first-ceiling rate. That payroll row does not say the replacement rate moves.
  - Service Canada says the protected-earnings level increased by 14% over 2024 and 2025. CRA says the second ceiling is approximately 7% above the first in 2024 and approximately 14% above it in 2025 and later, and prints the dollar ceilings. Both sentences are quoted. No extra decimal was calculated.
  - Quebec Pension Plan enhancement rules are not stated.
- Overlap: closest post is cpp-child-rearing-provision-canada at 2.5%.

## cpp-credit-splitting-canada

- Title: CPP Credit Splitting After Divorce or Separation: How It Works
- Family: core
- Subcategory: retirement / cpp-oas-timing
- Words before Sources: 3,890
- Ebook: retirement-guide (model posts in this hub use that book)
- Figures: sourced 52, derived 6, example 34
- Derived: $7,000 = 2 × $3,500 Year's Basic Exemption; $37,600 = $23,400 + $14,200 from the Service Canada 1985 case-study row (half is the printed $18,800)
- Example: Pat and Quinn, 2014–2018, labelled. 2016 combined $4,000 is left unsplit because it does not exceed $7,000. 2018 is the last calendar year together and is excluded, following the case-study rule. Years are before 2019 so only the base stream is in the example.
- Sources (reviewed December 3, 2026):
  - Service Canada, credit splitting after a divorce or separation
  - Justice Laws, Canada Pension Plan section 55.1 (Act current to November 12, 2026; last amended October 31, 2026)
  - Justice Laws, Canada Pension Plan section 55.2 (same currency)
  - Service Canada, CPP pension sharing
  - CRA, CPP contribution rates, maximums and exemptions (Year's Basic Exemption)
- Hero: yes. A Canadian kitchen in winter, two wooden chairs and two plain mugs set apart, snow and a fence outside the window. No text, people, papers, or money.
- Unsure / not published:
  - The credit-splitting page does not print how many days a reader has to ask for reconsideration. No deadline was borrowed from another CPP page.
  - Section 78 (and the first-additional and second-additional determination sections) are not restated. The example is the case study's add-and-halve method, not a Service Canada award.
  - Subsection 55.2(8.2) does not apply the twice-the-exemption test to second additional earnings. The example does not illustrate a 2024-or-later year.
  - The survivor bar is quoted only as the page states it: a separated legal spouse, split received and approved in January 2025 or later, same contributor, with the 12-month reunion exception. It was not extended to divorce, common-law, or earlier approvals.
  - Quebec Pension Plan division rules are not stated.
- Overlap: closest post is cpp-pension-sharing-spouses-canada at 7.8%. Under the 30% gate, above the 5% aim. The shared 5-grams are the Service Canada eligibility wording both pages quote (12 consecutive months, January 1, 1987, the last calendar year together). The credit-split page is the long version; pension sharing only contrasts the programs.

## Checklist

Item 3 FAIL on both posts because `verify.status` is `unverified`. That is for the fresh checker. Item 14 MANUAL. No other FAIL.
