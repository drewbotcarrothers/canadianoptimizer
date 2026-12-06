# Independent source check — 2026-12-06 part A

Checker: cloud checker 2026-12-06 a (fresh, not the drafter).
Branch: `check-2026-12-06-a` (from `draft-2026-12-06-a`).
Fetch time: December 6, 2026 (UTC timestamps in each `pages/*.url`). Canada.ca, Ontario, British Columbia, and the blocked provincial pages were opened in headless Chrome (Playwright). Justice Laws, Alberta, Manitoba, Saskatchewan, and Nova Scotia returned a body to curl. Page text and `.url` files (URL, final URL, HTTP status, fetch time) are in `pages/`. Derived arithmetic is in `recheck.py`, which does not read the drafter's `model.py`.

## Verdicts

| Post | Verdict |
|---|---|
| vacation-pay-canada | **PASS** |
| termination-pay-notice-canada | **PASS** |

No unresolved figure mismatch, no dead URL in either Sources list, and no checklist item with status FAIL. Item 14 is MANUAL on both (Lighthouse was not run). Items 6 and 20 are N/A (family core).

## vacation-pay-canada

**PASS.**

Figures: sourced 111, derived 12, example 11. All 134 rows `verify.status` match, checkedOn 2026-12-06, asOf 2026-12-06. The extractor sees 136 numbers and 134 rows, missing 0: two numbers share a figure key with another number in the same sentence. `node scripts/content/figures.mjs check vacation-pay-canada --date 2026-12-06` PASS (`figures-vacation.log`).

Distinct sources in the Sources list: 21, all HTTP 200 today. Figure rows cite 12 of those URLs. The other nine (sections 166, 167, 168, 183, 185, 186 and 187, the Nova Scotia index, and the Service Canada earnings page) support wording that the extractor does not treat as digits: the wages definition, who Part III covers, the more-favourable rule, the year of employment, the ten-month vacation start, vacation pay deemed to be wages, a general holiday during vacation, and the EI allocation rule. Those pages were read today.

Federal vacation, read today on Canada Labour Code section 184, section 184.01, and the Labour Program page: at least two weeks after one year, three weeks after five consecutive years with the same employer, and four weeks after 10 consecutive years, with vacation pay of 4%, 6% and 8%. The Act pages banner the Act as current to 2026-11-12 and last amended on 2026-10-20. The regulations page banners the regulations as current to 2026-11-12 and last amended on 2026-10-20. The Labour Program page lists the same three steps and says there are 10 general holidays, then names ten days.

Saskatchewan's page prints three weeks after each year and four weeks after 10 years with the same employer. It links a vacation-pay calculator and does not print a percentage. The cell still says "not printed on the page."

Derived, recomputed in `recheck.py`: 52,000 × 0.04 = 2,080; × 0.06 = 3,120; × 0.08 = 4,160; × 0.02 = 1,040; and 2,080 + 1,040 = 3,120. The $52,000 wage base is labelled an illustration in the section, the information-gain line, the example box, and the disclaimer.

### Mismatches fixed

1. **Alberta's termination payout was cited to the federal Code.** The sentences "Before 12 months of employment, termination requires 4% of wages" and "plus at least 4% or 6%" are Alberta's vacations page, fetched today. Four figure rows had been pointed at section 184.01 or the Canada Labour Standards Regulations, which state a different 4% / 12-month rule. Those rows now use `https://www.alberta.ca/vacation-pay`. The paragraph links that page. The values did not change. Alberta's page also says the employer may choose the 10-consecutive-day or 31-consecutive-day payout.
2. **The federal waiver was sitting in a section 185 sentence.** Section 185 does not contain the waiver. Regulation section 14(1) says an employee may, by written agreement, postpone or waive the vacation for a specified year, and section 14(2) says the pay is then due within 10 months. The paragraph now names section 14 on the waiver sentence. The 10-month row is sourced to the regulations.
3. **Illustration title said four statutes.** The box uses the federal rule, Ontario, Alberta, Manitoba, and British Columbia. The title now says five.
4. **Ontario wage statement.** The guide says the wage statement may show the vacation pay separately, or the employer issues a separate statement. The post had said the statement "shows" it. It now says "may show."
5. **Ontario does print the words "eight per cent" once.** That sentence is a contract example ("for example, an employee might be entitled under their contract to four weeks' vacation, with eight per cent"), not a statutory step. The post now says Ontario, British Columbia, Alberta, and Manitoba do not print an 8% statutory step, and it points at that contract example. The 8% figure row stays on section 184.01, which is the statutory step.

### Provinces left out

Quebec, New Brunswick, Prince Edward Island, Newfoundland and Labrador, Yukon, the Northwest Territories, and Nunavut are still not in the table. Re-fetched today: Quebec CNESST vacation returned HTTP 403; Prince Edward Island's annual-vacation URL was intercepted by a bot-check page and did not return the standards text; New Brunswick's employment-standards URL returned HTTP 404; Newfoundland and Labrador's vacation URL returned HTTP 404; Yukon and Nunavut returned HTTP 403; the Northwest Territories employment-standards URL returned a services directory that does not state a vacation rate. Nova Scotia's vacation-and-holidays index returned HTTP 200 and still does not print the weeks or the percentage. The post already says which jurisdictions are in the table and that the others were left out because an official page stating the amount was not read. No rate was added from memory.

### Dead links

None in the Sources list. All 21 returned HTTP 200 today. The failures above are addresses that are not cited.

### Hero

`public/images/blog/vacation-pay-canada.png`. Viewed at full size. Brick house, snow, suitcase, and a wool coat on the steps. No text, lettering, screens, documents, banknotes, coins, logos, or people. 1024×1024 JPEG, 273,027 bytes, IPTC `trainedAlgorithmicMedia` present. **PASS.**

### Checklist

17 PASS, item 6 N/A, item 14 MANUAL (Lighthouse not run; the post adds no script), item 20 N/A. Agent 2a and 4a PASS. Agent 6a is in the brief: PASS, not a money page, no offers. The script does not print a 6a row for this family. Words before Sources: 4,871. Overlap with `termination-pay-notice-canada` 1.5%. Sisters: checklist checked 1,972 URLs. Five posts link here. No broken internal links.

## termination-pay-notice-canada

**PASS.**

Figures: sourced 40, derived 22, example 13. All 75 rows match, checkedOn 2026-12-06, asOf 2026-12-06. The extractor sees 79 numbers and 75 rows, missing 0, for the same shared-key reason. `figures.mjs check` PASS (`figures-termination.log`).

Distinct sources in the Sources list: 11, all HTTP 200 today. Figure rows cite 5 of those URLs (both Ontario guides, both British Columbia pages, and the Alberta termination page). The Canada Labour Code sections are cited for the week scale and the days formula, which the post writes in words, so they are not digit rows. Section 167, section 231, section 232, and the Service Canada earnings page were read today for the same reason. Section 230, as printed, has no just-cause sentence. Section 235 excepts a dismissal for just cause from the severance rate. Section 232 excepts dismissal for just cause when employment continues more than two weeks after the date in the notice. The post says that and does not conclude that notice is owed on every dismissal.

Federal individual notice on section 230, read today: two weeks after at least three consecutive months, then three weeks after three consecutive years, adding one week per year through eight weeks after eight consecutive years. No one-week step. Federal severance on section 235: after twelve consecutive months, the greater of two days' wages per completed year and five days' wages, except a dismissal for just cause. The Act page banners current to 2026-11-12 and last amended on 2026-10-20.

Ontario's individual scale and the mass scale were on the termination guide today: 8 weeks if 50 to 199 employees are terminated, 12 weeks if 200 to 499, and 16 weeks if 500 or more, for 50 or more employees at the establishment within a four-week period. The guide says the home-office count is effective October 26, 2023, and the employment-services information sheet is as of July 1, 2025. Ontario severance, on the severance guide: five or more years (continuous or not, active or not), global payroll of at least $2.5 million, or 50 or more employees in a six-month period because of a permanent closure, capped at 26 weeks. British Columbia's public page and the section 63 interpretation page print the same individual scale, to a maximum of eight weeks. The public page was last updated January 31, 2024. The section 63 page was last updated November 13, 2024. Alberta's employer table has no three-week step: one week after more than 90 days, two weeks from two years, four weeks from four years, five weeks from six years, six weeks from eight years, and eight weeks from 10 years.

Derived, recomputed in `recheck.py` from a labelled week of $860 and a five-equal-day assumption: one day is 860 / 5 = 172; four weeks are 3,440; eight days are 1,376; five days are 860, so the greater amount is 1,376; 3,440 + 1,376 = 4,816; 3,440 × 0.04 = 137.60; eight times the week is 6,880 and 6,880 / 8 = 860. The $860 week is labelled an illustration. Ontario's four per cent at less than five years is the vacation guide's statutory step, not the termination guide's Gerry example (that example uses six per cent at four years as its own assumed rate).

### Mismatches fixed

None in the dollar values or the week counts. No source URL on a termination row pointed at a page that states a different rule. Wording checked against the pages and left as written, including the section 230 / section 235 just-cause distinction.

### Not copied, and not a mismatch

- Federal group-termination week counts are still not in the post. The post says those lengths are not copied.
- The Ontario termination guide also describes, as of November 27, 2025, an approved layoff that can run longer than 35 weeks and less than 52 weeks in a 78-week period. The post states the 13-week / 20-week and 35-week / 52-week rules and says a further condition in the guide applies. It does not say 35 weeks is the only longer path. The November 27, 2025 approval was not added.
- Alberta's page also says a termination of 50 or more employees at a single location within a four-week period requires at least four weeks' written notice to the minister. The post does not give that week count. The disclaimer says group-termination rules outside Ontario are not given week counts here.

### Dead links

None in the Sources list. All 11 returned HTTP 200 today.

### Hero

`public/images/blog/termination-pay-notice-canada.png`. Viewed at full size. Empty desk, mug, plant, and a window onto a blurred street. No text, lettering, readable screen, documents, banknotes, coins, logos, or people. 1024×1024 JPEG, 109,558 bytes, IPTC `trainedAlgorithmicMedia` present. **PASS.**

### Checklist

17 PASS, item 6 N/A, item 14 MANUAL (Lighthouse not run; the post adds no script), item 20 N/A. Agent 2a and 4a PASS. Agent 6a is in the brief: PASS, not a money page, no offers. The script does not print a 6a row for this family. Words before Sources: 4,918. Overlap with `record-of-employment-roe-canada` 2.1%. Sisters: 1,972 URLs. Five posts link here. No broken internal links.

## Builds

`npm run build:preview` exit 0. `node scripts/content/sisters.mjs` exit 0 (site counts in `sisters.log`; the checklist used 1,972 URLs). `npm run content:check -- --date 2026-12-06 --out out --sisters content/sisters.json` exit 0 (`checklist-report.md`). `npm run build` exit 0 (`build.log`). `out/`, `.next/`, and `content/sisters.json` were not committed.

## Could not verify

Lighthouse (checklist item 14) was not run. Quebec, Prince Edward Island, New Brunswick, Newfoundland and Labrador, Yukon, and Nunavut vacation pages did not return the standards text, so those rates were not verified and were not added. No PDF was in either Sources list, so pdftotext was not used.
