# Draft A, 2026-12-13

Drafter notes for the fresh source check. Every figure below was read on December 13, 2026. `verify.status` is intentionally unset. The checker stamps match or mismatch.

Subcategories used, both under Retirement:

- `individual-pension-plan-canada` → `pensions-lira` (`/category/retirement/pensions-lira/`). An IPP is a defined-benefit registered pension plan, which is what that hub is for.
- `retiring-abroad-canadian` → `retirement-planning` (`/category/retirement/retirement-planning/`). The page is the leaving checklist (residency, tax, health card, pensions), not the start-date decision in `cpp-oas-timing`. The payment fraction and the full country withholding table stay on the live post `oas-living-outside-canada`.

## individual-pension-plan-canada

- Title: Individual Pension Plans in Canada: When an IPP Beats an RRSP (61 characters). The assigned title was 88 characters, over the 75-character check, so it was shortened. The slug is unchanged.
- Family: core. Subcategory: pensions-lira.
- Word count before Sources: 3,959 (checklist). That is above the 2,200–3,000 aim. The extra length is the regulation's three-part minimum test, the 2026 and 2027 limits, and registration, not a second topic.
- Figures: 49 sourced, 6 derived, 0 example. Derived rows are in `model.py`: 9 × $3,932.22 = $35,389.98; minus $600 = $34,789.98; 2.5 × 2026 YMPE $74,600 = $186,500; 2.5 × 2027 YMPE $76,700 = $191,750. The two-cent gap versus the $35,390 money purchase limit is because the table prints the defined benefit limit to the cent ($3,932.22, while 35,390 / 9 = 3,932.222…).
- No actuarial contribution is stated. Newsletter 14-2 and Guide T4099 do not print the IPP minimum factor. That is written as not published.
- The regulation's minimum test includes "the lesser of the IPP minimum amount and the actuarial surplus." Guide T4099 and Newsletter 14-2 shorten that to a greater-of test. The post states both and does not collapse them.
- Hero: yes. Bright sunlit woodworking bench, vice, chisels, white hard hat, window onto evergreens. No people, no text. Stand-in for an owner-operated business, because a pension plan itself is not a photographable object and documents with text are not allowed.
- Unsure: Justice Laws returned 403 to WebFetch. The section 8503 text used here is the copy the search tool saved on December 13, 2026 (regulations current to November 12, 2026, last amended November 4, 2026), stored in `pages/reg8503.txt`. "Related to a participating employer" is quoted from Guide T4099. Section 251 is not restated, because that folio was not read today.

Sources, all reviewed December 13, 2026:

- CRA limits table (2026 and 2027 MP, DB, RRSP, YMPE rows; 2028 DB dollar amount not printed)
- Guide T4099
- Guide T4084 (9 × benefit − $600)
- Guide T4104 (past service described, no flat fee)
- Income Tax Regulations, section 8503
- CRA Newsletter 14-2 (IPP minimum amount)
- CRA Newsletter 21-1 (March 15, 2021 conditions; the 2021 YMPE printed there was not used as a current figure)

## retiring-abroad-canadian

- Title: Retiring Abroad as a Canadian: OAS, CPP, Taxes and Health Coverage (66 characters).
- Family: core. Subcategory: retirement-planning.
- Word count before Sources: 3,864 (checklist). Above the 2,200–3,000 aim because residency, section 217, the OASRI chart, and two provincial health rules are each spelled out from the page that states them.
- Figures: 95 sourced, 0 derived, 0 example. The OAS recovery arithmetic ($94,779, $1,325, $198.75, $149.06) is the CRA OASRI page's own 2025 example, not a household built for this page. Service Canada's recovery page prints a different example and labels it not official, so that example is not used.
- Alberta does not print a calendar day on which coverage ends for someone who will not return. The post says contact AHCIP, and quotes the 183-day presence test and the temporary rule (under six consecutive months outside Canada, with a return and a permanent residence).
- Ontario: more than 212 days outside the province in any 12-month period may mean reapplying; qualification uses 153 days, and 153 of the first 183 days. Page updated November 9, 2026.
- Hero: yes. Suitcase and wool coat on the snowy front step of a Canadian house. No people, no text, no passport.
- Unsure: Guide T4061 lists RRIF periodic and lump-sum payments as NR4 codes and tells the payer to contact the CRA about those payments, rather than printing a separate RRIF rate. The 25% figure used for a RRIF is the guide's general Part XIII rate. Treaty rates other than the United States row, the United Kingdom row, and the "all other countries" 25% row are not copied; the live OAS-abroad post and the Service Canada table hold the rest.

Sources, all reviewed December 13, 2026:

- Service Canada qualify page (CPP paid abroad, one contribution, age 60; OAS abroad 20 years after 18; in Canada 10 years; GIS payable abroad for six months)
- Service Canada social security agreements (Thomas example: age 65, 16 years in Canada, Austria)
- Service Canada international taxes (25% default; United States 0% on OAS and CPP/QPP pensions and death benefits; United Kingdom 0% on OAS and CPP/QPP pensions and 25% on death benefits; NR4; NR5 by October 31)
- CRA residency page and Form NR73
- CRA leaving Canada (emigrants), including the $25,000 T1161 line
- CRA section 217 page and who-can-elect page (OAS, CPP/QPP, most RRIF income)
- CRA Old Age Security Return of Income (2025 threshold $93,454, 15%, then 75% on the chart, due April 30, 2026, July 1, 2027 move test)
- Service Canada OAS recovery tax (same $93,454; its own dollar example marked not official)
- CRA Guide T4061
- Ontario OHIP apply page
- Alberta AHCIP absence page

Page text that was actually read is in `pages/t4084.txt`, `pages/t4099.txt`, `pages/t4104.txt`, `pages/t4061.txt`, `pages/reg8503.txt`, and `pages/limits.txt` (the 2026–2028 rows from the WebFetch markdown; older rows were on the page and are not all copied into that local file).

Several other files in `pages/` (`qualify`, `agreements`, `intltax`, `residency`, `nr73`, `leaving`, `s217`, `ohip`, `ababsence`, `ipp`, `designated`, and the Justice Laws section files other than `reg8503`) are failed headless-Chrome captures: HTTP 000 or 403 and an empty body. They are not the text the draft was written from. Those pages were read through WebFetch on December 13, 2026. Chrome on this machine aborted, and Bright Data rejected the API token. A checker should reopen the URLs in the posts, not those empty files.
