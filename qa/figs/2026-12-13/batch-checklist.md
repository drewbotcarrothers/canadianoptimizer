# Dec 13, 2026 batch: combined checklist (10 posts)

All ten posts PASS (manual items open). Figure rows are sourced / derived / example; every row has `verify.status = match` on 2026-12-13. Word counts are before Sources. Item 15 (no duplicate here or on 1,604 sister-site URLs) PASS for all ten. Highest 5-gram overlap: 5.5% (short-term-rental-income-tax-canada vs renting-a-room-tax-canada); highest against an older live post: 5.2% (renting-a-room-tax-canada vs secondary-suite-house-hacking-canada).

| Part | Title | Slug / link after deploy | Subcategory | Words | Sourced / derived / example | Sources | Closest overlap | Checker result |
|---|---|---|---|---|---|---|---|---|
| a | Individual Pension Plans in Canada: When an IPP Beats an RRSP | [`individual-pension-plan-canada`](https://canadianoptimizer.com/blog/individual-pension-plan-canada/) | Retirement / pensions-lira | 4,067 | 49 / 6 / 0 | 7 | 1.8% (pension-adjustment-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| a | Retiring Abroad as a Canadian: OAS, CPP, Taxes and Health Coverage | [`retiring-abroad-canadian`](https://canadianoptimizer.com/blog/retiring-abroad-canadian/) | Retirement / retirement-planning | 3,868 | 95 / 0 / 0 | 13 | 4.2% (oas-living-outside-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| b | Segregated Funds in Canada: Guarantees, Fees and Creditor Protection | [`segregated-funds-canada`](https://canadianoptimizer.com/blog/segregated-funds-canada/) | Insurance / life-insurance | 4,205 | 77 / 4 / 1 | 14 | 0.8% (universal-life-insurance-canada) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| b | Universal Life Insurance in Canada: How It Works and When It Makes Sense | [`universal-life-insurance-canada`](https://canadianoptimizer.com/blog/universal-life-insurance-canada/) | Insurance / life-insurance | 3,837 | 20 / 2 / 3 | 4 | 0.9% (segregated-funds-canada) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| c | Quebec Solidarity Tax Credit: Who Qualifies and How Much You Get | [`quebec-solidarity-tax-credit`](https://canadianoptimizer.com/blog/quebec-solidarity-tax-credit/) | Government Benefits / provincial-programs | 4,232 | 121 / 4 / 3 | 12 | 0.8% (ontario-trillium-benefit-guide, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| c | Government Benefits for Newcomers to Canada: What to Apply For in Year One | [`benefits-for-newcomers-canada`](https://canadianoptimizer.com/blog/benefits-for-newcomers-canada/) | Government Benefits / credits-low-income | 4,108 | 82 / 0 / 0 | 9 | 1.7% (gst-hst-credit-groceries-essentials-benefit, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| d | Renting Out a Room in Canada: How the Income Is Taxed | [`renting-a-room-tax-canada`](https://canadianoptimizer.com/blog/renting-a-room-tax-canada/) | Real Estate / landlords-rental | 4,861 | 13 / 0 / 19 | 5 | 5.2% (secondary-suite-house-hacking-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| d | Airbnb Income Tax in Canada: Rules, Deductions and the Denial | [`short-term-rental-income-tax-canada`](https://canadianoptimizer.com/blog/short-term-rental-income-tax-canada/) | Real Estate / landlords-rental | 3,317 | 77 / 0 / 0 | 9 | 5.5% (renting-a-room-tax-canada) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| e | How to Transfer a TFSA or RRSP Between Brokerages Without Tax Trouble | [`transfer-tfsa-rrsp-between-brokerages`](https://canadianoptimizer.com/blog/transfer-tfsa-rrsp-between-brokerages/) | Investing / accounts-asset-location | 4,189 | 35 / 1 / 19 | 12 | 1.1% (crypto-etfs-tfsa-canada) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| e | Crypto ETFs in a TFSA or RRSP: What's Allowed and What to Watch | [`crypto-etfs-tfsa-canada`](https://canadianoptimizer.com/blog/crypto-etfs-tfsa-canada/) | Investing / accounts-asset-location | 4,168 | 30 / 0 / 0 | 13 | 1.1% (transfer-tfsa-rrsp-between-brokerages) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |

## Assembly

- Merged `origin/check-2026-12-13-a` (d7f229a), `-b` (864fdd1), `-c` (c6f9a3e), `-d` (057dcc4), `-e` (5cca7f8) into `batch-2026-12-13` with `--no-ff`, in that order. No merge conflicts. Files touched by more than one part (`src/data/posts.ts`, `src/data/retirement-cluster.ts`, `src/data/taxonomy.ts`) auto-merged; every line each part added is present in the result, and no existing link was removed.
- `BLOG_HERO_VERSION` set to `20261213a` (main had `20261212a`).
- Footer cross-links were not touched.
- `npm ci` exit 0; `npm run build:preview` exit 0; `node scripts/content/sisters.mjs` exit 0 (1,604 URLs); `npm run content:check -- --date 2026-12-13 --out out --sisters content/sisters.json` exit 0, all 10 PASS (manual items open); `node scripts/content/figures.mjs check <slug> --date 2026-12-13` PASS for all 10, 0 missing, 0 unclassified; `npm run build` exit 0, all 10 posts exported.

## Checker fixes (brief)

- a: IPP wording narrowed to Guide T4099 and Newsletters 14-2 and 21-1 (collective bargaining agreement, 10% of shares of any class, "more than 2.5 times" the YMPE, revocation notice separated). Retiring abroad: Alberta absence sentence now says to contact AHCIP. Regulations s.8503 read from the same-day WebFetch copy (Cloudflare 403).
- b: segregated funds: five Assuris figures re-pointed from the AMF URL to Assuris; article 2457 row re-pointed; FCAC Quebec "check off the revocable box"; T3 Trust Guide 2025 and paragraph 138.1(1)(a) named; CIPF Quebec "registered". Universal life: removed "Insurers use both structures" (not on the FCAC page).
- c: Quebec solidarity credit: direct-deposit registration now lists the three methods on the line-by-line page; owner count attributed to Schedule D; rows re-pointed to the components and QST pages. Newcomers: figure rows re-pointed to RC4210, OAS eligibility and the newcomers page; permit renewal, SIN, dental and tax-return sentences narrowed to the page wording; Ontario work-permit example completed.
- d: room post: no text change required. Short-term rental: platform exclusion now follows the "more than two thousand" services test; recapture now follows folio 2.64; principal-residence designation follows T4036; profit sentence narrowed; T2125 added to Sources. Section 67.7 still blocked (HTTP 403); checked against the CRA tax tip of January 22, 2025 and T4036.
- e: transfer post: "because the CRA does not treat it as a withdrawal". Crypto ETFs: fund classification, bitcoin-and-ether wording dated to the 2023 notice, RRSP/RRIF business-income carve-out and TFSA joint liability added, Saskatchewan in-force date confirmed as July 16, 2025 from the FCAA page, news-release row re-pointed.

## Open notes

- Lighthouse was not run (item 14 MANUAL for all ten).
- Justice Laws returned HTTP 403 (Cloudflare) for Regulations s.8503 (a), ITA s.12.2, s.148 and Regulations s.306 (b), and ITA s.67.7 (d). Same-day official copies or CRA pages were used instead; no blocked page is cited as a dead source.
- CIRO transfer page returned HTTP 403 (e); it is not in Sources and no fee or day count is stated.
- Held posts: none.

## Per-post checklist (from `content:check --date 2026-12-13 --out out --sisters content/sisters.json`)

| Post | Family | Words | Verdict | Fails |
|---|---|---|---|---|
| `individual-pension-plan-canada` | core | 4067 | PASS (manual items open) | — |
| `retiring-abroad-canadian` | core | 3868 | PASS (manual items open) | — |
| `segregated-funds-canada` | core | 4205 | PASS (manual items open) | — |
| `universal-life-insurance-canada` | core | 3837 | PASS (manual items open) | — |
| `quebec-solidarity-tax-credit` | core | 4232 | PASS (manual items open) | — |
| `benefits-for-newcomers-canada` | core | 4108 | PASS (manual items open) | — |
| `renting-a-room-tax-canada` | core | 4861 | PASS (manual items open) | — |
| `short-term-rental-income-tax-canada` | core | 3317 | PASS (manual items open) | — |
| `transfer-tfsa-rrsp-between-brokerages` | core | 4189 | PASS (manual items open) | — |
| `crypto-etfs-tfsa-canada` | core | 4168 | PASS (manual items open) | — |

### Individual Pension Plans in Canada: When an IPP Beats an RRSP (`individual-pension-plan-canada`, 2026-12-13)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "Labelled illustration, not a contribution and not anyone's RRSP room. Guide T4084 computes…" |
| 2 | Answer first | PASS | answer 75 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":56,"rows":55,"missing":0,"sourced":49,"example":0,"derived":6,"unclassified":0,"sources":7};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest pension-adjustment-canada 1.8% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 61 chars; query words matched 3/3 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/retirement/pensions-lira/ in first 150 words: yes; 7 posts linked; 4 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 13, 2026 \| Category: Retirement \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4067 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: retirement-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-13 a (fresh) 2026-12-13 The paragraph under the hook answers what an IPP is. Each question heading and FAQ opens with the answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-13 a (fresh) 2026-12-13 No invented quotes, experience, tests, or statistics. The pension-credit dollars are labelled as an illustration of the T4084 formula. The IPP factor is described as not published. |

### Retiring Abroad as a Canadian: OAS, CPP, Taxes and Health Coverage (`retiring-abroad-canadian`, 2026-12-13)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "Labelled checklist, built only from the pages linked in the table, for a person retiring o…" |
| 2 | Answer first | PASS | answer 61 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":101,"rows":95,"missing":0,"sourced":95,"example":0,"derived":0,"unclassified":0,"sources":13};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest oas-living-outside-canada 4.2% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 66 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/retirement/retirement-planning/ in first 150 words: yes; 9 posts linked; 3 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 13, 2026 \| Category: Retirement \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 3868 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: retirement-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-13 a (fresh) 2026-12-13 The paragraph under the hook answers how pensions, residency, tax, and the health card are separate tests. Each question heading and FAQ opens with the answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-13 a (fresh) 2026-12-13 No invented quotes, experience, tests, or statistics. The OAS recovery dollars are the CRA OASRI page's own 2025 example. Service Canada's unofficial example is not used. |

### Segregated Funds in Canada: Guarantees, Fees and Creditor Protection (`segregated-funds-canada`, 2026-12-13)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "The comparison below lines the insurance contract up against a mutual fund and an ETF on t…" |
| 2 | Answer first | PASS | answer 66 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":94,"rows":82,"missing":0,"sourced":77,"example":1,"derived":4,"unclassified":0,"sources":14};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest universal-life-insurance-canada 0.8% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 68 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/insurance/life-insurance/ in first 150 words: yes; 7 posts linked; 6 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 13, 2026 \| Category: Insurance \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4205 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: insurance-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-13 b (fresh) 2026-12-13 The hook is followed by a direct definition. Each question H2 and each FAQ heading opens with the answer, then the source. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-13 b (fresh) 2026-12-13 No invented experience, quotes, tests or statistics. Byline is Andrew. Examples are labelled illustrations. |

### Universal Life Insurance in Canada: How It Works and When It Makes Sense (`universal-life-insurance-canada`, 2026-12-13)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "The decision table uses the agency's descriptions of term, whole life and universal life, …" |
| 2 | Answer first | PASS | answer 75 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":27,"rows":25,"missing":0,"sourced":20,"example":3,"derived":2,"unclassified":0,"sources":4};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest segregated-funds-canada 0.9% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 72 chars; query words matched 3/3 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/insurance/life-insurance/ in first 150 words: yes; 6 posts linked; 6 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 13, 2026 \| Category: Insurance \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 3837 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: insurance-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-13 b (fresh) 2026-12-13 The hook is followed by a direct definition. Each question H2 and each FAQ heading opens with the answer, then the source. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-13 b (fresh) 2026-12-13 No invented experience, quotes, tests, premiums or statistics. Byline is Andrew. The Assuris numbers are labelled an illustration. |

### Quebec Solidarity Tax Credit: Who Qualifies and How Much You Get (`quebec-solidarity-tax-credit`, 2026-12-13)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "Labelled example, not a notice: a person who lived alone all of 2025 in an eligible dwelli…" |
| 2 | Answer first | PASS | answer 68 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":130,"rows":128,"missing":0,"sourced":121,"example":3,"derived":4,"unclassified":0,"sources":12};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest ontario-trillium-benefit-guide 0.8% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 64 chars; query words matched 3/3 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/government-benefits/provincial-programs/ in first 150 words: yes; 6 posts linked; 5 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 13, 2026 \| Category: Government Benefits \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4232 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: government-benefits-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-13 c (fresh) 2026-12-13 Each question H2 and each FAQ answer opens with the direct answer: who qualifies, the three components and the July 2026 to June 2027 amounts, the income cap, the labelled sum, Schedule D, payment frequency, and the debt limit. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-13 c (fresh) 2026-12-13 No invented quotes, experience, tests or statistics. The $40,000 household is inside an example box and is called an example. The $1,281 figure is identified as our addition of three published component amounts. No reduction percentage is stated. Registration is the three methods on the line-by-line page, not a fourth method the eligibility page does not print. |

### Government Benefits for Newcomers to Canada: What to Apply For in Year One (`benefits-for-newcomers-canada`, 2026-12-13)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "First-year checklist from the pages above, not a personal file: Canada child benefit on Fo…" |
| 2 | Answer first | PASS | answer 70 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":85,"rows":82,"missing":0,"sourced":82,"example":0,"derived":0,"unclassified":0,"sources":9};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest gst-hst-credit-groceries-essentials-benefit 1.7% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 74 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/government-benefits/credits-low-income/ in first 150 words: yes; 9 posts linked; 6 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 13, 2026 \| Category: Government Benefits \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4108 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: government-benefits-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-13 c (fresh) 2026-12-13 Each question H2 and each FAQ answer opens with the direct answer: tax residency, the SIN, RC66 versus RC151, the July 2026 to June 2027 amounts, the first return, the two provincial health waits, and CPP, OAS and dental care. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-13 c (fresh) 2026-12-13 No invented quotes, experience, tests or statistics. The checklist is labelled as a map of official pages. T4114 and the newcomers overview are each quoted for their own child-benefit maximums. OAS ceilings are not assigned a tax year the eligibility page does not print. A sentence that said a missing return leaves July with nothing to calculate was removed. |

### Renting Out a Room in Canada: How the Income Is Taxed (`renting-a-room-tax-canada`, 2026-12-13)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "Illustration, not an assessment and not the guide's Patrick example: one bedroom in an eig…" |
| 2 | Answer first | PASS | answer 71 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":33,"rows":32,"missing":0,"sourced":13,"example":19,"derived":0,"unclassified":0,"sources":5};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest secondary-suite-house-hacking-canada 5.2% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 53 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/real-estate/landlords-rental/ in first 150 words: yes; 7 posts linked; 5 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 13, 2026 \| Category: Real Estate \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4861 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: none (category has no book) |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-13 d (fresh) 2026-12-13 The opening paragraph and each question heading, including each FAQ, open with the direct answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-13 d (fresh) 2026-12-13 No invented quotes, experience, tests, or review claims. The one-room dollars are labelled as an illustration, not a CRA example. No dollar cutoff is invented for a small amount of cost-sharing. |

### Airbnb Income Tax in Canada: Rules, Deductions and the Denial (`short-term-rental-income-tax-canada`, 2026-12-13)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "The CRA's 2025 example treats January 1 through June 30 as 181 non-compliant days and July…" |
| 2 | Answer first | PASS | answer 72 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":77,"rows":77,"missing":0,"sourced":77,"example":0,"derived":0,"unclassified":0,"sources":9};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest renting-a-room-tax-canada 5.5% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 61 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/real-estate/landlords-rental/ in first 150 words: yes; 6 posts linked; 5 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 13, 2026 \| Category: Real Estate \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 3317 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: none (category has no book) |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-13 d (fresh) 2026-12-13 The opening paragraph and each question heading, including each FAQ, open with the direct answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-13 d (fresh) 2026-12-13 No invented quotes, experience, tests, or review claims. The dollar example is the CRA tax tip's, labelled as such. Section 67.7 is not quoted because Justice Laws returned only a browser check. |

### How to Transfer a TFSA or RRSP Between Brokerages Without Tax Trouble (`transfer-tfsa-rrsp-between-brokerages`, 2026-12-13)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "Worked illustration, not a CRA assessment: Nia has no unused TFSA room and moves $18,000 i…" |
| 2 | Answer first | PASS | answer 65 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":62,"rows":55,"missing":0,"sourced":35,"example":19,"derived":1,"unclassified":0,"sources":12};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest crypto-etfs-tfsa-canada 1.1% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 69 chars; query words matched 2/4 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/investing/accounts-asset-location/ in first 150 words: yes; 8 posts linked; 6 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 13, 2026 \| Category: Investing \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4189 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: investing-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-13 e (fresh) 2026-12-13 The opening paragraph and every question H2 and FAQ answer the question in the first sentence. The receiving-institution script is a template, not a quoted conversation. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-13 e (fresh) 2026-12-13 No first-person experience, invented quotes, tests or review claims. Nia and the dollar figures are labelled illustrations. RC240 is the survivor exempt-contribution form, not a transfer form. |

### Crypto ETFs in a TFSA or RRSP: What's Allowed and What to Watch (`crypto-etfs-tfsa-canada`, 2026-12-13)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "Reading of the CRA folio, not a product list: ETF units listed on a designated exchange, a…" |
| 2 | Answer first | PASS | answer 57 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":33,"rows":30,"missing":0,"sourced":30,"example":0,"derived":0,"unclassified":0,"sources":13};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest transfer-tfsa-rrsp-between-brokerages 1.1% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 63 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/investing/accounts-asset-location/ in first 150 words: yes; 7 posts linked; 6 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 13, 2026 \| Category: Investing \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4168 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: investing-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-13 e (fresh) 2026-12-13 The opening paragraph and every question H2 and FAQ answer the question in the first sentence. The category table is labelled as this page's reading of the folio. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-13 e (fresh) 2026-12-13 No first-person experience, invented quotes, tests, fund names or fees. The bitcoin-and-ether sentence is dated to the 2023 notice's market description. |
