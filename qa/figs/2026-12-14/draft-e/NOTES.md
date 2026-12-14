# Draft e — 2026-12-14

Drafter only. Figures are classified and left `verify.status: unverified` for the fresh checker. Item 3 of the checklist fails for that reason. Item 14 is MANUAL (Lighthouse not run). Every other checklist item passed. `npm run build:preview` and `npm run build` both exited 0. Logs: `build-preview.log`, `build.log`, `checklist.log`, `checklist-report.md`.

Hubs used, both confirmed in `src/data/taxonomy.ts`:

- Life insurance: `/category/insurance/life-insurance/`
- Home and tenant: `/category/insurance/home-tenant/`

Ebook CTA: `/ebooks/insurance-guide/` ($29 CAD), live in `src/data/ebooks.ts`.

## joint-vs-individual-life-insurance-canada

- Title: Joint vs Individual Life Insurance: First-to-Die or Last-to-Die (63 characters; the brief's longer title was 97)
- Family: core
- Subcategory: life-insurance
- Words before Sources: 4,730 (checklist). Above the 2,200–3,000 aim. The extra length is the four-contract table, the rollover timing, and the Assuris examples, not a second product guide.
- Sources: FCAC life insurance; AMF financial glossary (first-death and last-death definitions); AMF Addenda du manuel F-301 (2007, update December 2012) for the two last-to-die premium patterns; CRA amounts that are not reported; archived IT-87R2; CRA capital gains when someone has died; Assuris protection page; Assuris term-life page.
- Figures: 20 sourced, 0 derived, 0 example.
- Hero: yes. A Canadian semi-detached brick house in snow, two front doors, no text and no people.
- Inbound Related lines: life-insurance need analysis, term vs whole life, universal life, wills and powers of attorney, RRSP at death.

Unsure / not stated as fact:

- Justice Laws section 148 returned HTTP 403 on December 14, 2026, so the current Act is not quoted. The death-benefit sentence is the live CRA "most amounts" page, plus archived IT-87R2 (exempt policy, or last acquired before December 2, 1982).
- FCAC describes joint first-to-die term and two single term policies. It does not define last-to-die. The definition is the AMF glossary. The premium-stops versus premium-continues split is only in the 2012 course addendum. Direct download of that PDF returned 403; the text used is the fetch-tool extraction.
- A right to split or convert a joint policy is not published on those pages. The post says so.
- Assuris does not print a joint-life example or a second ceiling. The post does not invent one. The $750,000 / $1,500,000 / $1,350,000 figures are Assuris's own term-life examples.
- No premium is stated. None of the pages printed one.

## rental-property-insurance-canada

- Title: Landlord Insurance in Canada: What a Home Policy Doesn't Cover on a Rental (74 characters)
- Family: core
- Subcategory: home-tenant
- Words before Sources: 4,404 (checklist). Above the 2,200–3,000 aim for the same reason: the eight-event table plus the 2025 guide's deductibility rules.
- Sources: IBC types of home coverage; IBC renting out a room (May 22, 2025); IBC in-law suite (December 11, 2024); IBC March break note (March 12, 2026); IBC Atlantic short-term rental note (July 23, 2024); IBC glossary (rent insurance); FSRA property-insurance questions page; CRA Guide T4036, 2025 edition.
- Figures: 24 sourced, 2 derived, 5 example.
- Derived: illustration $1,500 × 40 percent = $600 rental deduction; $1,500 − $600 = $900 personal portion. See `model.py`. The $1,500 is an illustration. The 40 percent is the guide's 4-out-of-10 example.
- Catherine's $2,100 and $700 are the guide's prepaid example, marked sourced, and labelled on the page as the guide's file.
- Hero: yes. A Canadian house with a main door and a separate basement entrance, snow, no text and no people.
- Inbound Related lines: home and tenant coverage gaps, condo insurance, overland flood, secondary suites, renting a room.
- Differentiated from `home-tenant-insurance-coverage-gaps-canada` (closest overlap on this post was `renting-a-room-tax-canada` at 0.8 percent). That gaps page maps four forms plus water and rebuild cost. This page is occupancy plus line 8690.
- `renting-a-room-tax-canada` and `short-term-rental-income-tax-canada` are dated 2026-12-13 and are linked. The non-compliant-day arithmetic is not rebuilt here.

Unsure / not stated as fact:

- FSRA does not print a landlord wording. The post uses it only as the regulator's instruction to ask what a policy excludes.
- IBC does not print a specimen "landlord policy" or a premium or a number of months of lost rent. Those are written as not published.
- A 2026 edition of Guide T4036 was not the page retrieved. Amounts are named as the 2025 guide.
- canada.ca curl timed out. Those CRA and FCAC bodies were read through the fetch tool. IBC, Assuris term-life, and the room/suite/March/Atlantic/glossary/types pages returned HTTP 200 to curl. AMF glossary and the F-301 PDF returned HTTP 403 to curl and were read through the fetch tool.
- No near-duplicate was dropped. Joint life insurance had no existing live post. Landlord insurance is a different question from the coverage-gaps map.
