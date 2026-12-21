# Independent source check — 2026-12-21

Fresh check by a separate agent that did not write these posts. Every Sources URL was opened on December 21, 2026 (America/Toronto) with headless Chrome via Playwright. Collapsed sections and details were expanded where that did not navigate away from the cited page. Page text, HTTP status and fetch time are under `pages/`. Fetch log: `fetch.log`. The Ad Standards guidelines and the CMF guidelines URL both served PDFs; text was extracted with pdftotext.

The local branch was fast-forwarded to `c7cf8e30` before this check, so the travel-post disclaimers already name only the agencies those posts cite.

`content/sisters.json` was generated today. Item 15 passed on every post.

No post was held. Checklist and `figures.mjs check --date 2026-12-21` passed for all 10.

## Verdicts

| Post | Verdict | Sources | Closest overlap |
|---|---|---|---|
| `trip-cancellation-vs-trip-interruption-insurance-canada` | PASS | 4 | travel-advisories-and-travel-insurance-canada 5.7% |
| `super-visa-health-insurance-parents-grandparents-canada` | PASS | 5 | trip-cancellation-vs-trip-interruption-insurance-canada 1.7% |
| `travel-advisories-and-travel-insurance-canada` | PASS | 5 | trip-cancellation-vs-trip-interruption-insurance-canada 6.8% |
| `lost-delayed-baggage-compensation-canada` | PASS | 2 | flight-delay-cancellation-compensation-canada 1.9% |
| `flight-delay-cancellation-compensation-canada` | PASS | 1 | lost-delayed-baggage-compensation-canada 1.9% |
| `influencer-disclosure-rules-canada` | PASS | 5 | affiliate-link-disclosure-creators-canada 10.0% |
| `affiliate-link-disclosure-creators-canada` | PASS | 4 | influencer-disclosure-rules-canada 10.4% |
| `online-reviews-testimonials-rules-creators-canada` | PASS | 5 | influencer-disclosure-rules-canada 6.4% |
| `youtube-partner-program-requirements-canada` | PASS | 4 | digital-creator-funding-canada-media-fund 1.8% |
| `digital-creator-funding-canada-media-fund` | PASS | 3 | youtube-partner-program-requirements-canada 1.6% |

All fetched Sources URLs returned HTTP 200. Figure stamps: sourced rows `match`, checkedOn `2026-12-21`, verifier `fresh source checker 2026-12-21 (separate agent, not the writer)`. Example rows were left unstamped. The extractor records comma-group tails such as `519` for `1,519` and `000` for `1,000` / `4,000` / `3,000`; the full printed numbers were checked in the post context.

## Fixes

1. **Trip cancellation 100% and 24-hour figures.** Those values are printed on the trip interruption and travel health insurance page, not on the safe-travel-planner page the figure log had cited. The paragraph now links the page that prints them, and the figure rows cite that URL.
2. **Trip cancellation 24/7 and pregnancy example.** The Emergency Watch and Response Centre 24/7 line and the 34-week / $75,000 pregnancy case are printed on the Say Yes to Travel Insurance factsheet, which was not in the draft Sources list. That page was fetched today (HTTP 200) and added to Sources, and both sentences now cite it.
3. **Travel advisories 24/7.** The advisories FAQ prints that the government monitors conditions 24/7. It does not print that the Emergency Watch and Response Centre is available 24/7. The steps list now cites the factsheet, which does print that line.
4. **Super visa pre-existing conditions.** The post cited Government of Canada travel-insurance wording on written agreements and stability clauses. That page was fetched today and added to Sources.
5. **Affiliate $1 example.** The $1 wording is printed in the Ad Standards guidelines, not on the Competition Bureau page the figure log had cited. The figure rows now cite the guidelines PDF.
6. **Affiliate 2019 Bureau statement.** The 2019 release prints that businesses share responsibility with influencers. That page was fetched today and added to Sources.
7. **Influencer employee-review warning.** The employee-review sentence is printed on the January 2024 Competition Bureau release. That page was fetched today and added to Sources.
8. **YouTube $40,000.** The CMF program page fetched today does not print $40,000. The 2026-2027 guidelines do. The sentence now cites the guidelines, and that PDF was added to Sources.
9. **CMF shareholder age.** Age 18 is printed in the guidelines, not on the program page. The figure row now cites the guidelines. The labelled “18 months” illustration was reclassified as an example.

## Derived arithmetic recomputed

- Trip illustration: day 4 of a 10-day trip leaves 6 unused days.
- Super visa: the instructions print LICO $72,560 for 6 persons and 75% of that as $54,420. 0.75 × 72,560 = 54,420.
- Flight delay illustration: 7 hours late on a large airline falls in the printed 6-to-under-9-hour band, $700.
- YouTube illustration: 600 ≥ 500 and 3,400 ≥ 3,000, but 2 uploads is short of 3; 600 < 1,000 and 3,400 < 4,000.
- CMF illustration: 52,000 < 70,000; 125,000 ≥ 120,000; 18 months ≥ 12 months. 75% of $40,000 = $30,000, remainder $10,000.

## Checklist WARNs read

- Item 4 WARN on trip cancellation, travel advisories, baggage, flight delay, YouTube and CMF: first-person “I” appears only in reader-question FAQ headings.
- Item 4 WARN on influencer disclosure: first-person “I” appears in the Competition Bureau’s suggested self-check question and in reader-question FAQ headings.
- Item 4 WARN on affiliate disclosure: first-person “I” appears only in quoted Ad Standards example disclosure wording and in reader-question FAQ headings.
- Super visa and online reviews: item 4 PASS, 0 first-person “I”.

## Hero images

All ten heroes are 1024×1024, under 400 KB, JPEG data under the `.png` name. No banknotes or coins. No OCR tool was installed.

- Trip cancellation: suitcase, winter coat and passport by a frosted door. Passport cover has no readable text.
- Super visa: family greeting in an airport. No readable text.
- Travel advisories: hands holding a phone over a world map. Phone screen is blank. Map labels are not readable.
- Baggage: traveller at a carousel. Bag tag is blank.
- Flight delay: passengers waiting at a snowy gate. No readable text.
- Influencer disclosure: creator holding a jar toward a phone. Jar label is not readable.
- Affiliate disclosure: hands using a phone on a table. Phone screen is blank. Book cover has no readable title.
- Online reviews: person using a blender while filming. No readable text.
- YouTube Partner Program: creator at a desk with camera and laptop. Camera screen shows a face, no readable text. Book spines are not readable.
- CMF funding: creator at a laptop with camera and light. Camera screen is not readable. Framed picture has no readable text.

## What was not verified

- Lighthouse / Core Web Vitals (checklist item 14, MANUAL).
- OCR.
