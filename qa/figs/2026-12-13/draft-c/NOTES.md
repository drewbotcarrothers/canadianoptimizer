# Draft C, 2026-12-13

Drafter notes for the fresh source check. Pages were read on December 13, 2026. Revenu Québec HTML returned HTTP 403 (Cloudflare) to curl; the article text was read with a page reader and saved under `pages/`. The Ministère des Finances parameters PDF, Schedule D (TP-1.D.D-V 2025-12) and the 2025 guide (TP-1.G-V) were downloaded with HTTP 200. canada.ca timed out on curl; those booklets and eligibility pages were read with a page reader. ontario.ca and the B.C. MSP page returned HTTP 200. Bright Data was not authenticated.

Subcategories used, both under Government Benefits:

- `quebec-solidarity-tax-credit` → `provincial-programs` (`/category/government-benefits/provincial-programs/`)
- `benefits-for-newcomers-canada` → `credits-low-income` (`/category/government-benefits/credits-low-income/`). The year-one map is the tax-delivered benefits (RC66, RC151, the return), not only the child benefit, so it is not filed under family-child.

Ebook CTA on both: `/ebooks/government-benefits-guide/` ($29 CAD).

## quebec-solidarity-tax-credit

- Title: Quebec Solidarity Tax Credit: Who Qualifies and How Much You Get
- Family: core. Subcategory: government-benefits / provincial-programs
- Words before Sources: 4,213 (checklist). Above the 2,200–3,000 aim because eligibility, the three components, the income cap, Schedule D, direct deposit, the payment bands and the debt rule each had to follow the page that states them.
- Sources: Revenu Québec eligibility, calculation, claiming, line-by-line help, components, QST, housing, northern villages, debt offset; Ministère des Finances parameters for 2026 (Table 4); Schedule D TP-1.D.D-V (2025-12); 2025 guide TP-1.G-V.
- Figures: 121 sourced, 4 derived, 3 example. The derived figure is $1,281 (363 + 172 + 746) in four sentences. The example figure is the chosen income of $40,000. Not stamped `match`.
- Info gain: labelled sum of the July 2026 to June 2027 component amounts for one adult who lived alone, at an example income under the published $43,195 reduction threshold. No reduction percentage is applied, because the calculation page and Table 4 do not print one.
- Hero: yes. Snow-covered concrete steps and a black metal rail against the red brick of a walk-up. No people, no text, no mailboxes.
- Unsure: Table 4 labels $43,195 a "reduction threshold" but does not say, in a sentence, that income below it is unreduced. The example therefore stops at the sum of the published components. The 2025 guide still shows a $356 callout ("amount may vary"); that matches Table 4's July 2025 to June 2026 basic amount, not the $363 July 2026 to June 2027 amount. Schedule D collects the number of tenants or owners and the parameters table does not print a per-person split of the housing amount, so this page does not invent one.

## benefits-for-newcomers-canada

- Title: Government Benefits for Newcomers to Canada: What to Apply For in Year One
- Family: core. Subcategory: government-benefits / credits-low-income
- Words before Sources: 4,078 (checklist). Above the aim because RC66 versus RC151, the two benefit booklets, the SIN, two provincial health pages, CPP, OAS and the dental qualify page are different tests.
- Sources: CRA newcomers page; booklet T4114 (July 2026 to June 2027); guide RC4210; CGEB overview; Canadian Dental Care Plan qualify page; OAS eligibility; CPP retirement eligibility; ontario.ca OHIP; B.C. MSP how to apply.
- Figures: 82 sourced, 0 derived, 0 example. The $1,358 couple-with-two-children line is sourced to the newcomers page. `model.py` checks that 890 + 234 + 234 equals 1,358 using the RC4210 components. Not stamped `match`.
- Info gain: labelled first-year checklist (benefit, form or office, who qualifies, where to apply).
- Hero: yes. A bright apartment kitchen with a kettle, a grocery bag of apples and bread, a winter coat on a chair, and a snowy street through the window. No people, no readable packaging.
- Unsure: the newcomers overview still prints Canada child benefit maximums of $7,997 and $6,748. Booklet T4114 for July 2026 to June 2027 prints $8,157 and $6,883. Both are quoted, and the page tells the reader to use T4114 for this payment period. The OAS eligibility page prints net-income ceilings of $152,062 (ages 65 to 74) and $157,923 (age 75 and older) and does not name a tax year beside them. Ontario has no OHIP waiting period if you are eligible, and it still requires 153 days of physical presence. B.C. says coverage may start three months after arrival and also defines the wait as the balance of the arrival month plus two months.

## Checklist

`npm run build:preview` passed. `node scripts/content/sisters.mjs` fetched 1,604 sister URLs. `npm run content:check -- --date 2026-12-13` holds both posts only on item 3 (figures left `unverified` for the fresh checker). Item 14 is MANUAL. Items 6 and 20 are N/A (family core). Five-gram overlap was 0.8% (Ontario Trillium) and 1.7% (groceries benefit). `npm run build` passed (log: `build.log`).

Posts are registered only in `src/data/nov2026/batch-2026-12-13-c.ts`. `batch-2026-12-13.ts` was not edited.
