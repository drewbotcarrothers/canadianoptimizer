# Draft A, 2026-12-06

Drafter notes for the checker. Figures are classified and not stamped `verify.status = match`. Item 3 of the checklist fails only because that re-check has not been done. Item 14 is manual. Every other checklist item passed on the preview build.

## vacation-pay-canada

- Title: Vacation Pay in Canada: How Much You Get, Federally and by Province
- Family: core
- Subcategory: career-employment-rights
- Words before Sources: 4,848
- Figures: 111 sourced, 12 derived, 11 example (134 rows). The post is longer than the 2,200–3,000 aim because the wage-base lists and the payment deadlines are different in each statute and cutting them would drop rules that were actually read.
- Hero: yes. A suitcase and a wool coat on the steps of a brick house in snow, no people and no text. Raw file `qa/draft-2026-12-06/heroes/raw/vacation-pay-canada.png`. Final `public/images/blog/vacation-pay-canada.png` (1024×1024 JPEG-in-PNG, IPTC DigitalSourceType trainedAlgorithmicMedia).
- Illustration: a labelled wage base of $52,000. 4% is $2,080, 6% is $3,120, 8% is $4,160, and Manitoba's additional 2% is $1,040. Arithmetic is in `model.py`. The $52,000 figure is not a median.
- Saskatchewan: the government page prints three weeks after each year and four weeks after 10 years. It does not print a percentage. The cell says "not printed on the page." The calculator on that page was not run.
- Provinces and territories left out of the table: Quebec, New Brunswick, Prince Edward Island, Newfoundland and Labrador, Yukon, the Northwest Territories and Nunavut. Nova Scotia's vacation-and-holidays index loaded and does not print the weeks or the percentage, so it is linked and not filled in. Several other addresses returned 404, 403, or a directory that did not state a rate. Those fetches are in `pages/` and were not used as sources.
- Unsure: the federal wages definition is "every form of remuneration for work performed" except tips. The Labour Program page points to an interpretation guide for more detail. That guide was not opened, so the post does not add exclusions the Code section does not name. Section 230 of the Code is a different article. Whether overtime is inside the federal vacation base is left at the statutory definition.
- The Canada Revenue Agency vacation-pay page, the T4 page, the Labour Program vacation page, the British Columbia annual-vacation page and the British Columbia quitting page were read through a page reader on December 6, 2026. `curl` to `www.canada.ca` from this machine connected and then returned 0 bytes. The T4 text, the EI earnings text and the British Columbia section 63 text are saved under `pages/`. The Labour Program page, the CRA vacation-pay page, the British Columbia annual-vacation page and the British Columbia quitting page were read in full in this session; their HTML was not written to disk because `www.canada.ca` and `www2.gov.bc.ca` did not return a body to `curl`. The statutes, Ontario guides, Alberta pages, the Manitoba fact sheet and the Saskatchewan page were saved from successful fetches.

### Sources

- Justice Laws, Canada Labour Code sections 166, 167, 168, 183, 184, 184.01, 185, 186, 187 and 188
- Justice Laws, Canada Labour Standards Regulations (annual-vacation sections 12 to 14 in the full text)
- Labour Program, annual vacations and general holidays
- Ontario ESA vacation guide
- British Columbia annual vacation
- Alberta vacations and vacation pay
- Manitoba vacations fact sheet
- Saskatchewan vacations and vacation pay (weeks only)
- Nova Scotia vacation and holidays index (no amount on that page)
- CRA vacation pay and public holiday payments
- CRA T4 slip instructions
- Service Canada, various types of earnings

## termination-pay-notice-canada

- Title: Termination Notice and Pay in Canada: What Your Employer Owes
- Family: core
- Subcategory: career-employment-rights
- Words before Sources: 4,918
- Figures: 40 sourced, 22 derived, 13 example (75 rows). Length is above the aim for the same reason: four notice scales, two statutory severance formulas, and the Ontario mass-termination lengths are all printed on the pages that were read.
- Hero: yes. An empty desk, a mug and a plant in front of a bright window, no people, no paper and no readable screen. Raw file `qa/draft-2026-12-06/heroes/raw/termination-pay-notice-canada.png`. Final `public/images/blog/termination-pay-notice-canada.png`.
- Illustration: four completed years and a regular week of $860, assumed to be five equal days so a day is $172. Four weeks paid out is $3,440 in each of the four jurisdictions on those assumptions. Federal severance is the greater of eight days ($1,376) and five days ($860), so $1,376. The two federal amounts add to $4,816. Ontario four per cent of the termination pay is $137.60. Ontario severance pay is not reached at four years. Arithmetic is in `model.py`.
- Section 230, as printed, does not itself contain the just-cause sentence that section 235 contains. The post says that and does not conclude that notice is owed on every dismissal for cause. Section 232 does mention dismissal for just cause, in the rule about a notice date that has passed.
- Federal group-termination lengths were not copied. The regulations mention a group notice and the article stops there. Ontario's 8 / 12 / 16 week mass scale was on the Ontario guide and is included, with the October 26, 2023 home-office rule and the July 1, 2025 information-sheet rule, both as the guide prints them.
- Common-law notice is described only as something a court can set above the statute. No case amount is stated.
- The record-of-employment deadlines are not restated. The live ROE article is linked. The Service Canada earnings page was read and its own dollar example was not copied.
- Alberta's notice table is the termination and lay-off page (`https://www.alberta.ca/employment-standards-termination-and-lay-off`), which is where `https://www.alberta.ca/termination-pay` redirected (HTTP 200).

### Sources

- Justice Laws, Canada Labour Code sections 167, 230, 231, 232 and 235
- Ontario ESA termination guide and severance guide
- British Columbia, quitting or getting fired
- British Columbia, Employment Standards Act section 63 interpretation page
- Alberta, termination and lay-off
- Service Canada, various types of earnings

## Checklist

`npm run build:preview` succeeded. `node scripts/content/sisters.mjs` succeeded (1,972 URLs). `npm run content:check -- --date 2026-12-06 --out out --sisters content/sisters.json` held both posts on item 3 only (sourced and derived rows are `unverified`, which is the checker's pass). Overlap was 1.5% and 2.1%. No broken internal links. Each post has 5 inbound links.

`content/sisters.json` is generated and was not committed.
