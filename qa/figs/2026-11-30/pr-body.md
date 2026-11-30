Daily batch for **Monday November 30, 2026** (ceiling 10/day, not a quota: **9 passed, 0 held**). No tenth post was drafted; quality beats quota, so this PR ships the nine that already passed their independent source checks. Base: `main` (ecb42cc). **Please don't merge without Andrew's explicit go.**

Because the publish date is today, a production `npm run build` includes all nine posts, so they go live on the first deploy after merge (checked: all nine are in `out/blog/` and the sitemap).

Hubs touched: Taxes › Filing, CRA & Disputes (`/category/taxes/filing-cra/`: three CRA posts); Government Benefits › Disability (`/category/government-benefits/disability/`: RDSP grants), Employment Insurance (`/category/government-benefits/employment-insurance/`: standard vs extended parental), Family & Child (`/category/government-benefits/family-child/`: RESP grants), and Seniors / CPP & OAS (`/category/government-benefits/seniors-cpp-oas/`: CPP survivor); Retirement › Estate & Legacy (`/category/retirement/estate-legacy/`: RRSP/RRIF at death) and CPP & OAS timing (`/category/retirement/cpp-oas-timing/`: working while collecting CPP).

## Checklist report

| Post (slug) | Subcategory | Family | Words | Checks (20-item) | Sources | Figures (sourced / derived / example, all re-verified 2026-11-30) | Similarity (closest 5-gram here / max vs sister pages) | Preview (live after merge) |
|---|---|---|---|---|---|---|---|---|
| How to File a Notice of Objection With the CRA (`cra-notice-of-objection`) | Taxes › filing-cra | how-to | 3,781 | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 11 | 44 / 3 / 33 | 1.2% `late-filing-penalty-canada` / 0.7% | [link](https://canadianoptimizer.com/blog/cra-notice-of-objection/) |
| CRA Late-Filing Penalty: How It's Calculated and How to Avoid It (`late-filing-penalty-canada`) | Taxes › filing-cra | core | 2,960 | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 8 | 96 / 2 / 48 | 1.5% `cra-notice-of-objection` / 1.6% | [link](https://canadianoptimizer.com/blog/late-filing-penalty-canada/) |
| CRA Taxpayer Relief: How to Ask to Cancel Penalties and Interest (`cra-taxpayer-relief-penalties-interest`) | Taxes › filing-cra | how-to | 3,343 | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 8 | 28 / 5 / 3 | 0.9% `cra-notice-of-objection` / 0.2% | [link](https://canadianoptimizer.com/blog/cra-taxpayer-relief-penalties-interest/) |
| RDSP Grants and Bonds: How to Get the Most Government Money (`rdsp-grants-bonds-canada`) | Government Benefits › disability | core | 4,163 | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 11 | 193 / 30 / 26 | 0.6% `disability-tax-credit-canada-guide` / 1.0% | [link](https://canadianoptimizer.com/blog/rdsp-grants-bonds-canada/) |
| EI Maternity and Parental Benefits: Standard vs Extended (`maternity-parental-benefits-standard-vs-extended`) | Government Benefits › employment-insurance | vs | 3,386 | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 8 | 160 / 99 / 18 | 0.7% `emergency-fund-calculator-canada` / 2.9% | [link](https://canadianoptimizer.com/blog/maternity-parental-benefits-standard-vs-extended/) |
| RESP Grants Explained: CESG, Canada Learning Bond and Provincial Grants (`resp-grants-cesg-clb-canada`) | Government Benefits › family-child | core | 3,589 | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 7 | 215 / 33 / 15 | 0.5% `rdsp-grants-bonds-canada` / 1.1% | [link](https://canadianoptimizer.com/blog/resp-grants-cesg-clb-canada/) |
| CPP Survivor's Pension and Death Benefit: Who Gets What (`cpp-survivor-benefit-canada`) | Government Benefits › seniors-cpp-oas | core | 3,827 | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 5 | 130 / 16 / 5 | 0.6% `how-much-cpp-will-i-get` / 1.5% | [link](https://canadianoptimizer.com/blog/cpp-survivor-benefit-canada/) |
| What Happens to Your RRSP or RRIF When You Die (`rrsp-at-death-canada`) | Retirement › estate-legacy | core | 3,879 | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 5 | 75 / 41 / 9 | 0.7% `inheritance-tax-canada` / 0.2% | [link](https://canadianoptimizer.com/blog/rrsp-at-death-canada/) |
| Working While Collecting CPP: The Post-Retirement Benefit (`working-while-collecting-cpp`) | Retirement › cpp-oas-timing | core | 2,816 | PASS 17/20 (item 14 MANUAL; items 6 and 20 N/A) + 2a, 4a PASS | 6 | 88 / 13 / 11 | 1.5% `how-much-cpp-will-i-get` / 0.4% | [link](https://canadianoptimizer.com/blog/working-while-collecting-cpp/) |

Full report: `qa/figs/2026-11-30/checklist-report.md`. Commands run, in order, after merging the four check branches: `npm run build:preview` (exit 0) → `node scripts/content/sisters.mjs` (1,967 sister URLs) → `npm run content:check -- --date 2026-11-30 --out out --sisters content/sisters.json` (exit 0, no FAIL, no WARN) → `node scripts/content/figures.mjs check <slug> --date 2026-11-30` for all nine (PASS) → `npm run build` (exit 0). Every date in the run is 2026-11-30. `BLOG_HERO_VERSION` is `20261130`.

## Held

**None.** All nine posts drafted for this batch passed. A tenth post was not written (the 10/day number is a ceiling).

## Source check (separate fresh-checker passes, 2026-11-30)

Done by four new cloud agents that did not write the posts. Their branches are merged into this one: `check-2026-11-30-a` (ee350fa), `check-2026-11-30-b` (a990da6), `check-2026-11-30-c` (9e5b164), `check-2026-11-30-d` (0f1c252). Reports and fetched pages are in `qa/figs/2026-11-30/checker-{a,b,c,d}/`. Every sourced row was confirmed on its own `sourceUrl` today; derived rows were recomputed in each checker's own `recheck.py`; example rows are labelled as examples. No dead source remains.

- **Part A (CRA filing):** all 80 + 146 + 36 figure rows match. Form T400A's catalogue page, read today, says it was cancelled as of 2026-10-26 and replaced by RC592; the objection post already pointed readers to My Account, RC592, or a signed letter, and the "not in the browser" wording was narrowed to the catalogue's Acrobat Reader 10 sentence. The two 90-day counts were split and re-pointed to Income Tax Act sections 165 and 169. The late-filing post cites the newly published January–March 2027 prescribed rate, which stays at 7%, and drops a 20% penalty-ceiling claim the CRA page does not make. The 2026 cutoff for asking to cancel penalties and interest is labelled as the CRA's own examples moved forward 10 years, not as a date the CRA printed.
- **Part B (RDSP; EI parental):** all 249 + 277 rows match. Bond endpoints were aligned to the Canada Disability Savings Act (the $1,000 bond is paid at or below the phase-out income). The CRA's $10,000 shortened-life withdrawal is now cited to the CRA, not to ESDC's different "up to $10,000" wording. Parental-benefit sentences that went further than the Service Canada pages were narrowed.
- **Part C (RESP grants; CPP survivor):** all 215 + 33 + 15 and 130 + 16 + 5 rows match. Saskatchewan SAGES is described from the live official page; the draft's January 1, 2018 "wound down" / remaining-grant-as-EAP wording was not on that page and was removed. Quebec's yearly QESI rate is still not stated on the official pages, so the post keeps only the $3,600 lifetime figure those pages print. The death-benefit online path now uses the page's words: select "Apply for Canada Pension Plan pension sharing," and the paper form is ISP1200. Later-2026 survivor maximums are not in the published table, and the post does not invent them.
- **Part D (RRSP/RRIF at death; working while collecting CPP):** all 125 + 112 rows match. The $300,000 RRIF example now includes the Ontario surtax and health premium, which raises the illustrated tax from $104,380.04 to $119,022.12, and it still says tax credits (including the basic personal amount) are left out. CPP sentences about stopping contributions, backdating, and "you do not apply" were narrowed to the working-beneficiaries and receiving pages. Service Canada does not publish the post-retirement benefit produced by $40,000 of earnings, and the post does not derive one.

## Sister sites (Andrew's rule 2026-11-20: topic overlap is fine, only copied text matters)

Item 15 checked 1,967 sister-site URLs and found no duplicate slug or title. Text similarity was run against the closest topical sister pages (Saving Optimizer RESP, RDSP, EI parental, and CPP death-benefit guides; Make Money Optimizer CRA side-hustle pages). The highest 5-gram overlap is **2.9%**, on the EI parental post versus Saving Optimizer's standard-vs-extended page; the shared 8-word runs are official program phrases such as "maternity is up to 15 weeks." Next are 1.6% (late-filing versus an MMO CRA page; shared CRA deadline wording such as "spouse or common-law partner") and 1.5% (CPP survivor versus Saving Optimizer's CPP death-benefit page; "within 60 days of the date of death"). All are well under the 30% clone gate. A few 0.2% hits are shared site disclosure wording ("may earn a commission at no extra cost"), not copied article text.

## Money and ebooks

- **No affiliate links or offer markers** in any of the nine posts (nothing outside the offer registry).
- **Ebook CTAs:** the three CRA posts end with the `tax-guide` CTA; the four Government Benefits posts end with `government-benefits-guide`; the two Retirement posts end with `retirement-guide` (item 19 PASS).
- **Byline:** "Andrew" only. Spelling is en-CA. Advice disclaimers are on all nine posts (items 8, 16 and 19 PASS).
- **Hero images:** all nine are 1024×1024 JPEG data under the `.png` name, under 400 KB, with IPTC `trainedAlgorithmicMedia`. The independent checkers viewed each at full size and found no prohibited text, banknotes, logos, or warped hands or faces (hands posting a blank envelope; a person at a kitchen table with a closed blank folder; a person walking a snowy street with a closed bag; a man in a wheelchair with a child and Canadian loonies and a toonie on a side table; two parents and a newborn in a kitchen; a child's navy backpack and lunch bag; one wooden chair and a mug at a snowy window; an empty wooden chair and a white mug at a kitchen table; a person in their sixties stocking a shop shelf).

## Hubs and sibling links

Hub `startHere` and decision lines were updated on all seven hubs listed above. Related links were added on live sibling posts in the same PR (including `how-to-apply-for-cpp` and `how-much-cpp-will-i-get`, which now point at both the survivor post and the working-while-collecting post). Footer cross-links were not touched. Item 12 passes for all nine: hub link in the first 150 words, 6–9 posts linked out, 3–7 posts linking in, no broken links.

## Open items

- Item 14: Lighthouse wasn't run. None of the posts adds scripts or embeds beyond the template.

## Backlog

**#130 (Nov 25 batch: 4 posts) and #134 (Nov 27 batch: 2 posts) are still open and waiting for Andrew's go.** This PR doesn't touch their slugs. #142 (land transfer tax video refresh) is also open and unrelated.

**Please don't merge without Andrew's explicit go.**
