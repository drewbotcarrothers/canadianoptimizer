# Independent source check, 2026-12-05 part c

Checker: cloud checker 2026-12-05 c (fresh, not the drafter). Sources were opened on December 5, 2026 (America/Toronto). Pages and HTTP records are in `pages/`. Arithmetic is in `recheck.py` (not the drafter's `model.py`).

| Post | Verdict | Sourced match | Derived match | Example match | Distinct sources | Checklist |
|---|---|---|---|---|---|---|
| canada-student-loan-repayment | **PASS** | 89/89 | 6/6 | 29/29 | 13 in the Sources list | 17 PASS, 1 MANUAL, 2 N/A, 0 FAIL |
| resp-vs-tfsa-vs-in-trust-account | **PASS** | 114/114 | 6/6 | 50/50 | 8 in the Sources list | 17 PASS, 1 MANUAL, 2 N/A, 0 FAIL |

No unresolved mismatch, dead source, or unsourced number remains. Item 14 is MANUAL by design (Lighthouse is not run). Items 6 and 20 are N/A (family `core`, not a money page and not a programmatic family).

## canada-student-loan-repayment — PASS

Rows: 89 sourced, 6 derived, 29 example. All `verify.status` are `match`, `checkedOn` 2026-12-05, `asOf` 2026-12-05.

Sources read today (13):

- Canada Student Financial Assistance Act s.7 and s.9.2. HTML says current to 2026-11-12 and last amended on 2026-03-26. Section 7: no interest beginning April 1, 2023; interest that accrued before that date remains; the fee-free period runs through the last day of the sixth month.
- Regulations s.19, s.20, s.20.11, s.28. HTML says current to 2026-11-12 and last amended on 2026-08-01. Affordable payment is $0 at or under the threshold. First stage is capped at 60 months. Second stage is after 60 months, or 120 months since leaving school, or at once with a permanent or persistent or prolonged disability. Section 28 yearly ceilings match.
- Consolidated XML of SOR/95-329 (HTTP 200). Schedule 1 is 1: $3,334 / $250; 2: $3,911 / $350; 3: $4,790 / $425; 4: $5,530 / $500; 5: $6,183 / $575; 6: $6,773 / $650; 7 or more: $7,316 / $725. Schedule 1 does not itself state the August 1 indexation. That sentence is section 20.11. This page does not index Schedule 1.
- Canada.ca Repayment Assistance Plan. Table is 1: $3,866; 2: $4,535; 3: $5,556; 4: $6,412; 5: $7,170; 6: $7,854; 7+: $8,483. The table prints no year. Page date modified 2026-07-31. The 6-month reapplication, the 60-month / 10-year principal paydown, RAP-D without that wait, and the 15-year / 10-year repayment caps match.
- Ontario, Pay back OSAP. Ontario portion is prime plus 1%. Federal portion is 0% from April 1, 2023. The page does not print a prime percentage, and this article does not state one. Zero-payment table, with no year: $2,083, $3,254, $4,205, $4,959, $5,652. The page itself says the payment "will never be more than 20% of your family income." Default is 270 days. Interest-only payments are a maximum of 12 months. Standard term is 9½ years, called the average time to repay, extendable to 14½ years. Dependants are children under 21.
- CRA line 31900, tax year 2025. Five preceding years, the named statutes, student-only claim, no fixed maximum, five-year carry-forward, line 31900 and line 58520 of Form 428 match.
- Income Tax Act s.118.62. Appropriate percentage times interest paid in the year or any of the five preceding years after 1997. No rate is restated.
- NSLSC repayment options. A lower payment on a Canada-Ontario or Canada-Saskatchewan integrated loan increases interest. No Saskatchewan rate is stated. Medical and parental leave is interest-free and payment-free for six-month periods, up to 18 consecutive months. Saskatchewan forgiveness, as this page prints it, is up to $20,000 over five years, $4,000 a year. A Saskatchewan government page was not read.
- CRA income-tax landing page (see the re-point below).

Derived rows are the three section 28 sums, each stated twice: 8,000+10,000+12,000+14,000+16,000 = 60,000; 4,000+5,000+6,000+7,000+8,000 = 30,000; 2,000+2,500+3,000+3,500+4,000 = 15,000.

Example rows are inside the labelled payoff box. Future value of $200 a month for 60 months at 4% compounded monthly recomputed as **$13,259.80**. The 4% rate is labelled as an example, not a published return.

### Mismatches fixed

- The FAQ said Schedule 1 "says" column 2 is adjusted each August 1. Schedule 1 prints the lower amounts. Section 20.11 says the adjustment. The FAQ now says that, and the August 1 row points at section 20.11.
- Ontario's page says that if interest rates change, the monthly payment stays the same and the amount applied to principal changes. The post had said the "split between interest and principal" changes. It now uses the page's wording.
- `https://www.canada.ca/en/revenue-agency/services/tax/individuals.html` returned HTTP 200 with title "Individuals - Canada.ca" and an empty article (no `<main>`, `innerText` length 0), including on a networkidle retry. The same empty result hit `topics.html` and `about-your-tax-return.html`. No figure cited that URL. The Sources link now points at `https://www.canada.ca/en/services/taxes/income-tax.html`, which returned readable text the same day (personal, business, corporation, trust, and non-resident income tax). Recorded in `pages/cra-ind.url` and `pages/cra-income-tax.url`.

### Checklist

17 PASS, item 14 MANUAL (Lighthouse not run; the post adds no scripts), item 6 N/A, item 20 N/A. Item 19 PASS with detail "end CTA: none (category has no book)". The in-post button still goes to `/ebooks/tax-guide/`. That slug is a live book at $49 CAD in `src/data/ebooks.ts`, the checklist accepted the link, and the preview build prerendered `/ebooks/tax-guide`.

Words before Sources: **4,032**, over the 3,000-word aim. The extra length is the two threshold tables, the section 28 forgiveness schedule, and the line 31900 rules. It is not repeated filler. Item 18 is a minimum (2,000 for core) and passed. Flagged, not a fail.

Hero: **PASS**. `public/images/blog/canada-student-loan-repayment.png` is a 1024×1024 JPEG (149 KB) with IPTC `trainedAlgorithmicMedia`. Full-size view: navy backpack on a wooden chair, speckled mug, apartment kitchen. No text, lettering, screens, banknotes, coins, hands, faces, or logos. Topic link is a student backpack.

## resp-vs-tfsa-vs-in-trust-account — PASS

Rows: 114 sourced, 6 derived, 50 example. All `verify.status` are `match`, `checkedOn` 2026-12-05, `asOf` 2026-12-05. The sourced count rose by 3 because three bulletin facts had been filed as examples (below).

Sources read today (8):

- Estimating-amounts page. 2026 chart: basic grant 20% = $500 on the first $2,500 in every column; extra on the first $500 is 20% = $100 under $58,523 (yearly $600) and 10% = $50 from $58,523 to $117,045 (yearly $550); over $117,045 the extra is not available and the yearly total stays $500; lifetime $7,200 in every column. Grant through the year the beneficiary turns 17. Age 16 or 17 tests are on this page ($2,000 total, or $100 in any four years, before the end of the year the child turns 15). This article does not rebuild those tests. CLB: $500 in the first year, $100 each later year through age 15, up to $2,000; accumulates through December 31 of the year the beneficiary turns 15; caregiver until the day before 18; from 18 until the day before 21. For July 1, 2026 to June 30, 2027, 1 to 3 children are at adjusted income of $58,523 or less. Adjusted family income is line 23600 of the caregiver and spouse, minus UCCB and RDSP income, plus repayments of those amounts. The page also prints higher cut-offs for 4 and 5 children ($66,036 and $73,577). Those dollars are not restated here. British Columbia and Quebec amounts are not restated.
- CRA RESP payments. Refund of contributions is not income and gets no T4A. EAP is box 042. Qualifying program: $8,000 for the first 13 consecutive weeks, then no limit, and the cap returns after 12 months without 13 consecutive weeks. Specified program: $4,000 for the 13-week period. Qualifying: at least three weeks and 10 hours a week. Specified: at least three weeks and 12 hours a month. Age 16 is the specified-program EAP rule on this page. AIP: after the year of the 9th anniversary once beneficiaries have reached 21, or the 35th anniversary (40th for a specified plan), or after every beneficiary has died. Additional tax 20%, or 12% for a Quebec resident, on Form T1172. Up to $50,000 can come out of that additional tax via an RRSP, PRPP, or SPP, or a spouse's RRSP or SPP, in the year or the first 60 days of the next year.
- CRA RESP contributions. For 2007 and later years there is no annual cap. Lifetime limit $50,000. Canada Education Savings Act payments and designated provincial payments are not included. Interest on money borrowed to contribute is not deductible.
- CRA opening a TFSA. Resident, 18 or older, with a SIN. No earned-income test. In some provinces and territories the age to enter a contract is 19, and room from the year the person turned 18 carries.
- CRA TFSA contribution room. 2026 dollar limit $7,000, added January 1, 2026. A withdrawal is added back on January 1 of the next year. Records from 2025 are processed by April 2026. The page's own Moira and Alex examples were not copied.
- Income Tax Act s.74.1(2), current to 2026-11-12. Income or loss from transferred property is the transferor's while the recipient was under 18 and is non-arm's-length or a niece or nephew, unless that person turned 18 before the end of the year. The subsection does not say "capital gain." The "unless" applies to the year's deeming, so the whole year drops out once the birthday falls before year-end.
- Archived IT-510, dated December 30, 1987. The page says it will not be updated and that bulletins do not have the force of law. Paragraph 4: income on the income, including accumulated interest on interest, is not attributed. Paragraph 19: a taxable capital gain or allowable capital loss on a later sale is not attributed, with a farm-property carve-out under s.75.1 that this page does not apply to a savings account. Paragraph 22: an attributed dividend is grossed up and the dividend tax credit is claimed by the giver. Section 74.1 is the current rule.
- CRA income-tax landing page, same re-point as the other post.

Derived rows, recomputed: 10 × $500 = $5,000; 10 × $2,500 = $25,000; $7,000 − $2,500 = $4,500. Example rows in the labelled table also recompute to $30,000 before growth and $2,200 of the $7,200 ceiling left. No return is estimated.

### Mismatches fixed

- The FAQ sentence "the account opens at 19 and the room from the year the person turned 18 carries over" was sourced to section 74.1. That section's age 18 is the attribution rule. The contract-age rule is on the TFSA opening page. Both the 19 and the 18 in that sentence now cite the opening page.
- The "16" in "the 16 and 17 tests are on the estimating-amounts page" was sourced to the RESP payments page, whose age 16 is the specified-program EAP rule. It now cites the estimating-amounts page, which has the heading "CESG eligibility for children aged 16 or 17."
- December 30, 1987 and two paragraph-19 rows in the IT-510 paragraph were `kind: example` because the same paragraph says "as the example:" about interest on interest. They are bulletin facts. They are now sourced to IT-510. That is why sourced is 114 and example is 50, against the drafter's 111 and 53.
- "Creditors of the parent can reach it" is not on the TFSA page. The sentence now says the parent can withdraw the parent's own TFSA.
- "A minor does not have a TFSA" is now "A minor cannot open a TFSA," which is what the opening page says.
- "The original subscriber is the person who can use" the $50,000 AIP reduction was too narrow. The payments page also allows a person who took the subscriber's rights on a marriage breakdown, and the spouse of a deceased subscriber when the plan has no subscriber, and it refuses the reduction to someone who became a subscriber only after the original subscriber died. The post now says that.
- Same empty `individuals.html` hub as the other post. Re-pointed to the live income-tax page. No figure cited the empty URL.

### Checklist

Same 17 PASS / 1 MANUAL / 2 N/A pattern. Closest 5-gram overlap is `resp-grants-cesg-clb-canada` at 4.9%, under 30%. Item 19 is the same "end CTA: none" note, with the in-post `/ebooks/tax-guide/` link accepted as a live book.

Words before Sources: **3,487**, over the 3,000-word aim. The extra length is the 2026 chart, the CLB income line, the EAP and AIP rules, and the attribution split between section 74.1 and the archived bulletin. Flagged, not a fail.

Hero: **PASS**. `public/images/blog/resp-vs-tfsa-vs-in-trust-account.png` is a 1024×1024 JPEG (177 KB) with IPTC `trainedAlgorithmicMedia`. Full-size view: children's rubber boots and a wooden toy train on a rug, snow outside. No text, lettering, screens, banknotes, coins, hands, faces, or logos.

## Dead links

None left in either Sources list. `www.canada.ca/.../tax/individuals.html` is the one that did not yield an article. It was HTTP 200 and titled correctly, and the body had no article text. It is no longer cited. Justice Laws, Ontario, the NSLSC, the RAP page, the estimating-amounts page, the CRA RESP and TFSA pages, line 31900, and IT-510 all returned HTTP 200 with the text used above. The regulation XML returned HTTP 200.

## What was not verified

- Lighthouse (checklist item 14). Both posts add no scripts or embeds beyond the template.
- A current prime rate. Ontario prints "prime plus 1%" and does not print prime. No prime number was added.
- An indexed Schedule 1. The consolidated XML still prints the lower table. Section 20.11 says column 2 is adjusted each August 1 beginning in 2023. The Canada.ca table is higher and has no year. The posts show both and do not compute an index.
- A Saskatchewan government forgiveness page. The $20,000 / $4,000 figure is quoted as what the NSLSC page prints.
- Other provinces' student-loan rates. The student-loan post says those pages were not read.
- The 2027 TFSA dollar limit. Only the 2026 limit of $7,000 was on the contribution-room page.
- The article body of the new GC Design System hubs (`individuals.html`, `topics.html`, `about-your-tax-return.html`). Static HTML contained no `<main>`.

## Builds

- `npm ci` completed.
- `node scripts/content/sisters.mjs` completed (1,972 sister URLs). `content/sisters.json` is gitignored and was not committed.
- `npm run build:preview` exit 0. Log: `build-preview.log`.
- `node scripts/content/figures.mjs check <slug> --date 2026-12-05` PASS for both. Log: `figures-check.log`.
- `npm run content:check -- --date 2026-12-05 --out out --sisters content/sisters.json` produced `checklist-report.md`.
- `npm run build` exit 0. Log: `build.log`.
