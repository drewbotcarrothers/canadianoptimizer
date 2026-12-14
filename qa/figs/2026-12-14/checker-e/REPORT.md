# Independent source check — 2026-12-14 part e

Checker: cloud checker 2026-12-14 b (fresh, not the drafter). Branch `check-2026-12-14-e`, started from `draft-2026-12-14-e`. Posts registered in `src/data/nov2026/batch-2026-12-14-e.ts` (both kept; nothing dropped).

Hubs, confirmed in `src/data/taxonomy.ts`:

- Joint life: subcategory `life-insurance`, hub `/category/insurance/life-insurance/`
- Landlord: subcategory `home-tenant`, hub `/category/insurance/home-tenant/`

Ebook CTA `/ebooks/insurance-guide/` is live in `src/data/ebooks.ts` at $29 CAD.

Every listed source was opened on 2026-12-14. Canada.ca pages were read with headless Chrome (Playwright). The AMF glossary and the F-301 PDF returned HTTP 403 to curl and to headless Chrome (Cloudflare). Their text was then read the same day with a second fetch and saved under `pages/`. IBC sections that sit behind accordions (homeowners block, glossary letter R) were expanded in the browser before the text was saved. Fetch time and status are in each `pages/*.url` file.

## joint-vs-individual-life-insurance-canada — PASS

Checklist: 18/20 PASS, item 14 MANUAL (Lighthouse not run; the post adds no scripts), items 6 and 20 N/A. No WARN. No FAIL. Script verdict: PASS (manual items open).

Figures: 20 sourced, 0 derived, 0 example. 20/20 match. 8 distinct sources in the Sources list.

| Source | What was confirmed |
|---|---|
| FCAC life insurance | Joint first-to-die term pays when the first partner dies, both have the same coverage, the survivor must apply again, usually less expensive than two identical single policies, less flexible on separation. Single policies are usually more expensive and a beneficiary change is relatively easy. Death benefit is a one-time tax-free payment. Revocable / irrevocable / Quebec spouse / estate default match the page. Page modified date on the fetch: 2025-10-16. |
| AMF financial glossary | First-death and last-death definitions match the French entries (at least two people; the insured amount is paid at the first death, or at the last death). |
| AMF Addenda F-301 | Header is first edition 2007, update December 2012. Two last-death premium patterns (premiums can stop at the first death, or continue). The descendant example is the course text's own example. No premium is printed. |
| CRA amounts not reported | "most amounts received from a life insurance policy following someone's death" are not reported. Income later earned on those amounts, including interest, is taxable. Page date 2026-09-17. |
| Archived IT-87R2 | A death payment under a life policy other than an annuity is not a disposition, and is received tax-free, if the policy was last acquired before December 2, 1982, or is an exempt policy. |
| CRA capital gains at death | Deemed disposition just before death. Spousal transfer can defer the gain if the property is locked-in no later than 36 months after death. |
| Assuris protection | Canadian citizen or resident who bought from a member is automatically protected. Death benefit: up to $1,000,000 or 90%, whichever is higher. Term, universal, and whole life are named. Cash value row is $100,000 with the same column rule "or 90%, whichever is higher". No joint-life example. |
| Assuris term life | The page labels Example 1 and Example 2. $750,000 is kept in full. $1,500,000 is kept at 90%, printed as $1,350,000 ($1,500,000 × 90%). |

### Mismatches found and fixed

- "Group cover ends with the job" is not on the FCAC page. The page only says to look at coverage you may already have through an employer. The sentence now says the page does not say whether that cover ends with the job.
- "Who is billed is the owner the contract names" is not in the AMF glossary. The sentence now says the glossary does not say who is billed.
- The 36-month row cited `.../deemed-disposition-property.html`. On 2026-12-14 that URL returned HTTP 200 and redirected to `.../report-income/capital-gains.html`, which is the page that states the 36-month lock-in. The post link, the Sources line, and the figure `sourceUrl` now point at the live page. The figure's value did not change.

No dollar figure was wrong. No dependent number needed recomputing (there are no derived rows).

### Dead links

None in the Sources list. Justice Laws section 148 of the Income Tax Act returned HTTP 403 to curl and to a second fetch on 2026-12-14 (21 KB challenge page, not the Act). It is not a cited source. The post already says the current subsection is not quoted. That disclosure is still accurate. The death-benefit sentence rests on the live CRA "most amounts" page and archived IT-87R2.

AMF glossary and the F-301 PDF are bot-blocked (HTTP 403) for curl and headless Chrome. The text was retrieved the same day and matches the claims, so they are not treated as dead.

### Hero

`public/images/blog/joint-vs-individual-life-insurance-canada.png`. PASS. 1024×1024, 250 KB, IPTC `trainedAlgorithmicMedia` present. Full-size view: a snowy Canadian semi-detached brick house with two front doors. No text, logos, people, hands, coins, or banknotes. No OCR binary was installed; the read was visual.

### Not verified

Lighthouse (checklist item 14). The current text of Income Tax Act section 148 (the consolidation refused the request).

## rental-property-insurance-canada — PASS

Checklist: 18/20 PASS, item 14 MANUAL, items 6 and 20 N/A. No WARN. No FAIL. Script verdict: PASS (manual items open).

Figures: 24 sourced, 2 derived, 5 example. 24/24 sourced match, 2/2 derived match, 5/5 example rows are labelled illustrations. 8 distinct sources.

Derived arithmetic, recomputed in `recheck.py` (not the drafter's `model.py`): the guide's 4 rooms out of 10 is 40 percent. Illustration premium $1,500 × 0.40 = $600 rental deduction. $1,500 − $600 = $900 personal portion. The $1,500 is not in the guide. Catherine's $2,100 and $700 are the guide's own prepaid example, kept as sourced and labelled on the page as the guide's file.

| Source | What was confirmed |
|---|---|
| IBC types of home coverage | Owner-occupied, rented-to-others, and seasonal forms, including the same three for a condo. Homeowners cover the policyholder, spouse or partner, and children (age limited; the age is not printed), relatives in the household, and dependants under 21 who are students at home or temporarily away from the principal residence. Tenant possessions in the unit and away, liability up to the chosen limit plus defence, additional living expenses with limits not printed as dollars, all-risks or named perils. Condo corporation policy does not cover contents, improvements, or the unit owner's liability. Away more than four days in heating season: drain the plumbing or have the home checked, or freezing is likely excluded. Failing to tell the insurer before a rental can void coverage. |
| IBC renting a room (May 22, 2025) | Covers you, your spouse, and your dependants, not the tenant's contents or liability. Non-disclosure may void the policy; a tenant-started fire the insurer did not know about could void it. A property you do not live in needs a separate policy. Appropriate landlord cover replaces lost rent and pays defence costs. The lease should require the tenant's insurance, with annual proof. |
| IBC in-law suite (December 11, 2024) | Boarders, roomers, and tenants means non-family. Renter's property is excluded. The unit and lost rent can be insured if additional-living-expense cover is on the policy, after you tell the insurer. The insurer may cover short-term use. A direct family member (example: a mother-in-law) and a person under 21 in your care stay on the home policy. "A specified amount" of liability is not printed as a dollar. |
| IBC March break (March 12, 2026) | Most homeowner, tenant, and condo policies continue on vacation. Unoccupied more than 30 days: tell the insurer. Away over 30 days without notice: you may not have coverage. Standard home and seasonal policies often restrict or exclude cover once the property is rented. Earning income makes it a commercial risk. Short-term rental coverage may be available. |
| IBC Atlantic short-term rental (July 23, 2024) | Not disclosing a change in occupancy can void the policy, including after a fire, for the building and contents. An owner might be responsible for stolen items, damage to shared areas, or harm to a pet. |
| IBC glossary, letter R | Rent insurance is loss-of-use cover for loss of rental income, described as useful where rent pays the mortgages. In a fire the rents may cease while the mortgage obligation continues. No number of months is printed. |
| FSRA property-insurance questions | A list of questions to ask an agent: what the policy covers, what it excludes, and an example of when an exclusion would apply. No landlord wording and no dollar limit. |
| CRA Guide T4036, 2025 | "What's new for 2025" is the edition on the page. Line 8690: deduct premiums for the current year; a multi-year policy is spread. Catherine's example is $2,100 over three years and $700 a year on the accrual method. 4 of 10 rooms: 100 percent of room-only expenses plus 40 percent of whole-building expenses such as insurance. Personal portion goes to line 9949. Short-term portion totals on line 9365; Chart A lands on line 9366. Cash method needs almost no receivables and no expenses outstanding, and net income or loss almost the same as accrual. In most cases the guide uses accrual. No 2026 edition was on the page. |

The linked IBC brochure "Are you a Residential Landlord?" (PDF, HTTP 200, dated accurate as of July 2022) repeats the separate-policy, lost-rent, and defence-cost points. It does not print a premium or a number of months of lost rent. It was not added as a ninth source because it does not change a figure.

### Mismatches found and fixed

- The types page says student dependants under 21 may be "temporarily living away from the insured principal residence." The post said "temporarily away at school." It also omitted the page's "(age limited)" on children. Both are now the page's wording. The figure value is still 21. The row was re-keyed after the sentence change (`8236cf53180a`) and pointed at the types page.
- The room note says non-disclosure "may void" the policy and that a fire the insurer did not know about "could be voided." The lead and the meta description said hiding the tenant "can void" it. Both now say not telling the insurer may void it.
- "Most landlords are on the accrual method" is stronger than the guide's "In most cases." The cash-method sentence omitted the second condition (net rental income or loss almost the same as under accrual). Both now follow the guide. No dollar changed, so the $600 and $900 illustration was not recomputed for a new rule; it was recomputed and still equals 40 percent of $1,500 and the remainder.

No sourced dollar, percent, age, or day-count was the wrong number.

### Dead links

None. All eight Sources URLs returned HTTP 200 on 2026-12-14. The glossary's rent-insurance entry is on that live page behind the letter R control.

### Hero

`public/images/blog/rental-property-insurance-canada.png`. PASS. 1024×1024, 257 KB, IPTC `trainedAlgorithmicMedia` present. Full-size view: a Canadian house in patchy snow with a main door and a separate lower entrance. No text, logos, people, hands, coins, or banknotes.

### Not verified

Lighthouse (checklist item 14). No OCR binary; the hero was read visually at full size.

## Drafter notes left open

- Justice Laws section 148: still HTTP 403 on 2026-12-14. The post does not quote it. Left as disclosed, not as a source.
- Last-to-die is the AMF glossary, not FCAC. Confirmed. FCAC still does not use those words.
- The two premium patterns are only in the 2012 addendum. Confirmed from the retrieved text. Direct PDF download is still 403; the text fetch is what this check used.
- No published right to split or convert a joint policy. Confirmed. The post already says so.
- Assuris prints no joint-life example and no second ceiling. Confirmed. The $750,000 / $1,500,000 / $1,350,000 figures are the term-life page's own examples.
- No premium is printed on the life pages. None was added.
- FSRA prints no landlord wording. Confirmed. It is used only as the list of questions.
- IBC prints no specimen "landlord policy," no premium, and no number of months of lost rent on the pages read, or on the landlord PDF linked from the types page.
- Guide T4036 on the CRA URL is the 2025 edition. Amounts stay named as 2025.
- No near-duplicate was dropped. Both registered posts were checked.

## Builds

- `npm ci` completed (366 packages).
- `npm run build:preview` exit 0 (`build-preview.log`).
- `node scripts/content/sisters.mjs` exit 0 (`sisters.log`; 1,606 sister URLs). `content/sisters.json` is gitignored and was not committed.
- `npm run content:check -- --date 2026-12-14` exit 0 (`checklist.log`, `checklist-report.md`).
- `node scripts/content/figures.mjs check <slug> --date 2026-12-14` PASS for both (`figures-joint.log`, `figures-rental.log`).
- `npm run build` exit 0 (`build.log`). `out/` and `.next/` were not committed.
