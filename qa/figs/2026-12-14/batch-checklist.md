# Dec 14, 2026 batch: combined checklist (10 posts)

All ten posts PASS (manual items open). Figure rows are sourced / derived / example; every row has `verify.status = match` on 2026-12-14. Word counts are before Sources. Item 15 (no duplicate here or on 1,606 sister-site URLs) PASS for all ten. Highest 5-gram overlap between two new posts: 2.1% (mortgage-porting-canada vs mortgage-broker-vs-bank-canada); highest against an older live post: 8.9% (cottage-tax-succession-canada vs principal-residence-exemption-canada).

| Part | Title | Slug / link after deploy | Subcategory | Words | Sourced / derived / example | Sources | Closest overlap | Checker result |
|---|---|---|---|---|---|---|---|---|
| a | U.S. Citizens Living in Canada: Tax Filing on Both Sides | [`us-citizen-living-in-canada-taxes`](https://canadianoptimizer.com/blog/us-citizen-living-in-canada-taxes/) | Taxes / life-events-estates | 4,861 | 85 / 0 / 0 | 16 | 1.5% (foreign-property-t1135-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| a | Cottage Tax in Canada: Gains and Passing It On | [`cottage-tax-succession-canada`](https://canadianoptimizer.com/blog/cottage-tax-succession-canada/) | Taxes / life-events-estates | 4,128 | 52 / 0 / 42 | 7 | 8.9% (principal-residence-exemption-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| b | Employee Stock Purchase Plans (ESPP) in Canada: How the Discount Is Taxed | [`espp-canada-tax`](https://canadianoptimizer.com/blog/espp-canada-tax/) | Taxes / investment-tax | 4,055 | 39 / 0 / 47 | 3 | 2.0% (foreign-property-t1135-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| b | Selling Online in Canada: Etsy, eBay, Shopify and Amazon Tax | [`online-seller-taxes-canada`](https://canadianoptimizer.com/blog/online-seller-taxes-canada/) | Taxes / self-employed-business-tax | 3,952 | 47 / 0 / 49 | 11 | 2.6% (gst-hst-registration-small-supplier-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| c | Will a Raise Push You Into a Higher Tax Bracket and Cut Your Take-Home Pay? | [`raise-higher-tax-bracket-myth-canada`](https://canadianoptimizer.com/blog/raise-higher-tax-bracket-myth-canada/) | Taxes / brackets-basics | 3,504 | 161 / 58 / 22 | 10 | 1.3% (benefits-for-newcomers-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| c | CPP Disability vs Disability Tax Credit vs Long-Term Disability | [`cpp-disability-vs-dtc-vs-ltd`](https://canadianoptimizer.com/blog/cpp-disability-vs-dtc-vs-ltd/) | Government Benefits / disability | 3,456 | 64 / 3 / 0 | 19 | 7.1% (cpp-disability-benefit-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| d | Mortgage Broker vs Bank in Canada: Who Pays Whom, Rates and What to Ask | [`mortgage-broker-vs-bank-canada`](https://canadianoptimizer.com/blog/mortgage-broker-vs-bank-canada/) | Real Estate / mortgages-renewal | 4,163 | 19 / 0 / 2 | 8 | 1.8% (mortgage-porting-canada) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| d | Porting a Mortgage in Canada: Keep Your Rate When You Move | [`mortgage-porting-canada`](https://canadianoptimizer.com/blog/mortgage-porting-canada/) | Real Estate / mortgages-renewal | 3,688 | 36 / 0 / 7 | 7 | 2.1% (mortgage-broker-vs-bank-canada) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| e | Joint vs Individual Life Insurance: First-to-Die or Last-to-Die | [`joint-vs-individual-life-insurance-canada`](https://canadianoptimizer.com/blog/joint-vs-individual-life-insurance-canada/) | Insurance / life-insurance | 4,732 | 20 / 0 / 0 | 8 | 2.3% (universal-life-insurance-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| e | Landlord Insurance in Canada: What a Home Policy Doesn't Cover on a Rental | [`rental-property-insurance-canada`](https://canadianoptimizer.com/blog/rental-property-insurance-canada/) | Insurance / home-tenant | 4,442 | 24 / 2 / 5 | 8 | 0.8% (renting-a-room-tax-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |

## Assembly

- Merged `origin/check-2026-12-14-a` (a9d4b68), `-b` (547c1f9), `-c` (1c3a73e), `-d` (75c8c59), `-e` (f24e591) into `batch-2026-12-14` with `--no-ff`, in that order. Two merge conflicts, both a Related line on an older post that two parts had edited: `src/data/nov2026/p-foreign-property-t1135-canada.ts` (a and b) and `src/data/nov2026/p-rrsp-at-death-canada.ts` (a and e). Each was resolved by keeping both parts' new links on the one Related line. Every other shared file (`src/data/posts.ts`, `src/data/earning-more-cluster.ts`, `src/data/taxonomy.ts`) auto-merged. A line-by-line check confirmed every line each check branch added is present in the result, and no line a branch removed is back (apart from one Related line that appears twice in `posts.ts`, where e edited only one copy).
- `BLOG_HERO_VERSION` set to `20261214a` (main had `20261213a`).
- Footer cross-links were not touched.
- `npm ci` exit 0; `npm run build:preview` exit 0; `node scripts/content/sisters.mjs` exit 0 (1,606 URLs); `npm run content:check -- --date 2026-12-14 --out out --sisters content/sisters.json` exit 0, all 10 PASS (manual items open); `node scripts/content/figures.mjs check <slug> --date 2026-12-14` PASS for all 10, 0 missing, 0 unclassified; `npm run build` exit 0, all 10 posts exported, each hero served with `?v=20261214a`.
- 5-gram overlap re-measured on the combined branch with the checklist's own `shingles`/`overlap` functions (body before Sources and footer): no post is over 30%, so none is held.

## Checker fixes (brief)

- a: U.S. citizens: the relief-procedure figures (net worth under $2 million, aggregate tax $25,000 or less) re-pointed from the expatriation page to the IRS relief-procedures page; treaty paragraph 13 narrowed to the Canadian tax-relief limit. Cottage: family-unit child exception, subsection 45(2) CCA wording, short-rental conditions and Ontario "rounded up to the nearest thousand" aligned to the folio and the Ontario page; six Ontario estate administration tax figures re-tagged sourced.
- b: ESPP: the March 4, 2010 deferral-election sentence now says the option was not granted by a Canadian-controlled private corporation, as Guide T4037 does. Online seller: export zero-rating conditions, non-resident rebate exclusions and instalment interest wording aligned to the CRA pages; workspace illustration corrected to the net after the claim; two figure rows re-pointed to the imports-and-exports page.
- c: raise post: 2027-table sentence now matches the rates page (prints 2026 only); child-benefit income-year sentence split between the calculation page and RC4210. Disability comparison: Canada Disability Benefit under-18 row re-pointed; line 10400, T2201 filing route, LTD "any job", tax withholding, volunteering hours, work-trial and child disability benefit wording narrowed to the source pages; calculation page added to Sources.
- d: broker vs bank: FSRA page loaded today and is now a source (the "did not return a page" sentences removed); collateral-charge and "no second lender" wording narrowed to FCAC. Porting: TD 120-day early-renewal clock kept apart from porting; prepayment-penalty sentence attributed to FCAC's reduce-prepayment-penalties page; CIBC and RBC waiver wording corrected; BMO "did not load" sentence removed.
- e: joint life: "group cover ends with the job" and "who is billed" narrowed to what FCAC and the AMF glossary say; 36-month row re-pointed to the live capital-gains page. Landlord: student-dependant and "(age limited)" wording, "may void" lead and meta description, and accrual-method wording aligned to IBC and Guide T4036.

## Open notes

- Lighthouse was not run (item 14 MANUAL for all ten).
- Justice Laws returned HTTP 403 for Income Tax Act sections 38, 69, 70 (a) and section 148 (e); travel.state.gov returned 403 (a). None of these is cited as a source.
- Checker reports label the checker "cloud checker 2026-12-14 b (fresh, not the drafter)" in every part, including a, c, d and e, because the template label was not changed per part. The checks themselves are per part.
- Held posts: none.

## Per-post checklist (from `content:check --date 2026-12-14 --out out --sisters content/sisters.json`)

| Post | Family | Words | Verdict | Fails |
|---|---|---|---|---|
| `us-citizen-living-in-canada-taxes` | core | 4861 | PASS (manual items open) | — |
| `cottage-tax-succession-canada` | core | 4128 | PASS (manual items open) | — |
| `espp-canada-tax` | core | 4055 | PASS (manual items open) | — |
| `online-seller-taxes-canada` | core | 3952 | PASS (manual items open) | — |
| `raise-higher-tax-bracket-myth-canada` | core | 3504 | PASS (manual items open) | — |
| `cpp-disability-vs-dtc-vs-ltd` | core | 3456 | PASS (manual items open) | — |
| `mortgage-broker-vs-bank-canada` | core | 4163 | PASS (manual items open) | — |
| `mortgage-porting-canada` | core | 3688 | PASS (manual items open) | — |
| `joint-vs-individual-life-insurance-canada` | core | 4732 | PASS (manual items open) | — |
| `rental-property-insurance-canada` | core | 4442 | PASS (manual items open) | — |

### U.S. Citizens Living in Canada: Tax Filing on Both Sides (`us-citizen-living-in-canada-taxes`, 2026-12-14)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "What this page adds: a filing map, built only from the IRS, FinCEN, CRA, and Finance Canad…" |
| 2 | Answer first | PASS | answer 62 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":86,"rows":85,"missing":0,"sourced":85,"example":0,"derived":0,"unclassified":0,"sources":16};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest foreign-property-t1135-canada 1.5% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 56 chars; query words matched 3/3 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/taxes/life-events-estates/ in first 150 words: yes; 7 posts linked; 4 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1606 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 14, 2026 \| Category: Taxes \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4861 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: tax-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 The lead answers both returns in one paragraph. Each question H2 and each FAQ opens with the direct answer (No, the printed amounts, the pages do not say so). |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 No invented quotes, experience, tests, or statistics. The relief hypothetical is identified as the IRS page's own hypothetical. Byline is Andrew. |

### Cottage Tax in Canada: Gains and Passing It On (`cottage-tax-succession-canada`, 2026-12-14)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "Illustration, not a family and not a final return. A city home owned for 18 tax years has …" |
| 2 | Answer first | PASS | answer 68 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":97,"rows":94,"missing":0,"sourced":52,"example":42,"derived":0,"unclassified":0,"sources":7};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest principal-residence-exemption-canada 8.9% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 46 chars; query words matched 1/1 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/taxes/life-events-estates/ in first 150 words: yes; 8 posts linked; 4 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1606 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 14, 2026 \| Category: Taxes \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4128 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: tax-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 The lead answers the one-property limit. Each question H2 and each FAQ opens with the direct answer, including that a 2026 inclusion rate is not printed. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 No invented quotes, experience, tests, or statistics. The city-home and cottage dollars are labelled an illustration. Byline is Andrew. |

### Employee Stock Purchase Plans (ESPP) in Canada: How the Discount Is Taxed (`espp-canada-tax`, 2026-12-14)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "Illustration, using Guide T4130's benefit (value minus amount paid) and Guide T4037's elig…" |
| 2 | Answer first | PASS | answer 66 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":87,"rows":86,"missing":0,"sourced":39,"example":47,"derived":0,"unclassified":0,"sources":3};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest foreign-property-t1135-canada 2.0% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 73 chars; query words matched 1/1 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/taxes/investment-tax/ in first 150 words: yes; 6 posts linked; 4 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1606 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 14, 2026 \| Category: Taxes \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4055 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: tax-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 The hook is followed by a direct answer. Each question H2 and each FAQ H3 opens with the answer, then the conditions. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 No invented quotes, experience, tests, or statistics. Dollar prices are labelled as an illustration. Byline is Andrew. |

### Selling Online in Canada: Etsy, eBay, Shopify and Amazon Tax (`online-seller-taxes-canada`, 2026-12-14)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "Illustration only, not a filing position. Example gross sales $18,400 minus example return…" |
| 2 | Answer first | PASS | answer 70 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":100,"rows":96,"missing":0,"sourced":47,"example":49,"derived":0,"unclassified":0,"sources":11};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest gst-hst-registration-small-supplier-canada 2.6% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 60 chars; query words matched 3/3 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/taxes/self-employed-business-tax/ in first 150 words: yes; 8 posts linked; 5 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1606 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 14, 2026 \| Category: Taxes \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 3952 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: self-employed-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 The hook is followed by a direct answer. Each question H2 and each FAQ H3 opens with the answer, then the conditions. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 No invented quotes, experience, tests, or statistics. The seller-year dollars are labelled as an illustration. Byline is Andrew. |

### Will a Raise Push You Into a Higher Tax Bracket and Cut Your Take-Home Pay? (`raise-higher-tax-bracket-myth-canada`, 2026-12-14)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "What this page adds: Sam, a labelled example, is an Ontario resident whose only income is …" |
| 2 | Answer first | PASS | answer 63 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":241,"rows":241,"missing":0,"sourced":161,"example":22,"derived":58,"unclassified":0,"sources":10};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest benefits-for-newcomers-canada 1.3% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 75 chars; query words matched 3/3 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/taxes/brackets-basics/ in first 150 words: yes; 12 posts linked; 5 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1606 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 14, 2026 \| Category: Taxes \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 3504 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: tax-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 The opening paragraph and each question heading answer the question in the first sentence. The 2027-table sentence now matches the rates page, which prints 2026 only. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 No invented quotes, experience, tests or review claims. Sam is labelled as an illustration. Byline is Andrew. |

### CPP Disability vs Disability Tax Credit vs Long-Term Disability (`cpp-disability-vs-dtc-vs-ltd`, 2026-12-14)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "What this page adds: one comparison of who qualifies, who administers the file, whether th…" |
| 2 | Answer first | PASS | answer 71 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":68,"rows":67,"missing":0,"sourced":64,"example":0,"derived":3,"unclassified":0,"sources":19};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest cpp-disability-benefit-canada 7.1% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 63 chars; query words matched 3/3 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/government-benefits/disability/ in first 150 words: yes; 8 posts linked; 5 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1606 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 14, 2026 \| Category: Government Benefits \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 3456 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: government-benefits-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 The opening paragraph and each question heading answer first. Tax-off wording now includes the Canada qualifier from the receiving page. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 No invented quotes, experience, tests or statistics. FCAC ranges and Service Canada examples are attributed. Byline is Andrew. |

### Mortgage Broker vs Bank in Canada: Who Pays Whom, Rates and What to Ask (`mortgage-broker-vs-bank-canada`, 2026-12-14)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "What this page adds: a question checklist that puts Ontario's written fee and lender-conce…" |
| 2 | Answer first | PASS | answer 50 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":21,"rows":21,"missing":0,"sourced":19,"example":2,"derived":0,"unclassified":0,"sources":8};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest mortgage-porting-canada 1.8% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 71 chars; query words matched 3/3 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/real-estate/mortgages-renewal/ in first 150 words: yes; 6 posts linked; 6 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1606 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 14, 2026 \| Category: Real Estate \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4163 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: none (category has no book) |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 The opening paragraph answers who a broker is and who pays. Each question H2 and each FAQ heading opens with the answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 No invented quotes, experience, tests, or statistics. FSRA's consumer page loaded on this read and is cited only for the licence duty and the up-front fee threshold it prints. |

### Porting a Mortgage in Canada: Keep Your Rate When You Move (`mortgage-porting-canada`, 2026-12-14)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "What this page adds: a dated table of what CIBC, RBC and TD each print about porting: the …" |
| 2 | Answer first | PASS | answer 69 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":46,"rows":43,"missing":0,"sourced":36,"example":7,"derived":0,"unclassified":0,"sources":7};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest mortgage-broker-vs-bank-canada 2.1% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 58 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/real-estate/mortgages-renewal/ in first 150 words: yes; 5 posts linked; 7 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | topic overlap allowed (Andrew 2026-11-20), text similarity checked separately: latestmortgagerates.ca/porting-mortgage-canada |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 14, 2026 \| Category: Real Estate \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 3688 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: none (category has no book) |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 The opening paragraph answers what porting keeps and which lender prints a day count. Each question H2 and each FAQ heading opens with the answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 No invented quotes, experience, tests, or statistics. Lender windows are quoted only from that lender's page. CIBC's 2.99 percent is labelled as CIBC's illustration. |

### Joint vs Individual Life Insurance: First-to-Die or Last-to-Die (`joint-vs-individual-life-insurance-canada`, 2026-12-14)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "The decision table lines up one individual policy, two individual policies, joint first-to…" |
| 2 | Answer first | PASS | answer 66 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":21,"rows":20,"missing":0,"sourced":20,"example":0,"derived":0,"unclassified":0,"sources":8};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest universal-life-insurance-canada 2.3% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 63 chars; query words matched 3/3 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/insurance/life-insurance/ in first 150 words: yes; 10 posts linked; 5 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1606 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 14, 2026 \| Category: Insurance \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4732 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: insurance-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 The opening answer and every question heading, including each FAQ, start with the direct answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 No invented quotes, experience, tests, or premiums. Employer cover ending with the job was narrowed to what the FCAC page actually says. |

### Landlord Insurance in Canada: What a Home Policy Doesn't Cover on a Rental (`rental-property-insurance-canada`, 2026-12-14)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "The gap table matches eight events to the home form, a landlord or rented-dwelling arrange…" |
| 2 | Answer first | PASS | answer 62 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":33,"rows":31,"missing":0,"sourced":24,"example":5,"derived":2,"unclassified":0,"sources":8};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest renting-a-room-tax-canada 0.8% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 74 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/insurance/home-tenant/ in first 150 words: yes; 7 posts linked; 5 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1606 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 14, 2026 \| Category: Insurance \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4442 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: insurance-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 The opening answer and every question heading, including each FAQ, start with the direct answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-14 b (fresh) 2026-12-14 No invented quotes, experience, tests, or premiums. The $1,500 split is labelled as an illustration. The student-age wording was narrowed to the IBC page. |
