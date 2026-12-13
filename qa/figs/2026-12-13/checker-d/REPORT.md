# Independent source check, 2026-12-13 part d

Verifier: cloud checker 2026-12-13 d (fresh, not the drafter).
Pages were fetched with headless Chrome on 2026-12-13. Text and `.url` files (requested URL, final URL, HTTP status, fetch time) are in `pages/`. Arithmetic was recomputed in `recheck.py`, not the drafter's `model.py`.

Justice Laws section 67.7 was fetched twice, plus the Act XML. All three returned HTTP 403 and only the browser-check page. The Act is not quoted. The denial, the non-compliant definition, the A × B / C formula, the 2024 transition, and the 2025 example were checked against the CRA tax tip of January 22, 2025 and, where that guide prints them, Guide T4036.

## renting-a-room-tax-canada — PASS

Renting Out a Room in Canada: How the Income Is Taxed.

Figures: 13 sourced, 0 derived, 19 example. All 32 rows are `verify.status` `match`, `checkedOn` 2026-12-13. No value was wrong. No source URL had to be re-pointed.

Distinct sources in the Sources list: 5. All HTTP 200 today.

| Source | Status | Fetched (UTC) |
|---|---|---|
| Guide T4036 | 200 | 2026-12-13T12:28:13Z |
| Form T776 | 200 | 2026-12-13T12:28:22Z |
| Folio S1-F3-C2 | 200 | 2026-12-13T12:28:30Z |
| Folio S3-F4-C1 | 200 | 2026-12-13T12:28:38Z |
| GST/HST travel and convention | 200 | 2026-12-13T12:28:47Z |

Sourced rows matched the page for the same meaning: December 31 year-end and January 1 after the first year; Patrick's 25% (3 of 12 rooms) and 75% personal portion; Class 1 (4%) for most buildings acquired after 1987; the March 19, 2019 partial-change election under subsections 45(2) and 45(3); a short-term rental under 90 consecutive days; $20 or less per day of occupancy. Form-line identifiers the extractor skips (line 8299, line 9949) are on T4036 and were read. The guide prints "a small amount" for cost-sharing and no dollar cutoff; the post does not invent one.

Example rows are inside the labelled illustration (`example-box`, and the information-gain line says "Illustration, not an assessment and not the guide's Patrick example"). Independent recompute: 3200 + 1200 + 2400 = 6800; 6800 / 8 = 850; 6800 − 850 = 5950; 850 + 180 + 90 = 1120; 6000 − 1120 = 4880.

Prose that is not a figure was read against the same pages: cost-sharing versus a below-market loss, basic services (heat, light, parking, laundry) versus extra services and Guide T4002, the three change-in-use conditions, folio paragraphs 2.58–2.60 (rooms versus a structural change), CCA any amount up to the maximum with the unused amount left in UCC, CCA cannot create or increase a rental loss, interest on money borrowed to buy or improve the rental and no deduction when the funds are for personal use, principal not deductible, and the GST/HST month-long and $20 exemptions. "Usually" on the change-in-use practice is the guide's own word. No text change was required on this post.

Checklist: 17 PASS, item 6 N/A (core, not a money page), item 20 N/A (core), item 14 MANUAL (Lighthouse not run; the post adds no scripts). Agent 2a and 4a PASS. 6a is recorded in the brief; the checklist script does not print 6a unless the page is a money page. Item 19 PASS with "end CTA: none (category has no book)". The in-body tax-guide button is present (`/ebooks/tax-guide/`, $49 CAD). The preview and production exports both include `/ebooks/tax-guide`. No FAIL item.

Hero: PASS. `public/images/blog/renting-a-room-tax-canada.png` is 1024×1024 JPEG data, 156,157 bytes, IPTC `DigitalSourceType` `trainedAlgorithmicMedia`. Full-size view: a spare bedroom, made bed, wooden chair, hallway. No people, text, screens, documents, banknotes, coins, or logos. Tesseract returned a few window-muntin marks, not words.

Words before Sources: 4,861. That is above the 2,200–3,000 aim and above the 2,000 minimum. The extra length is the sourced explanation (cost-sharing, the two guide illustrations, the folio, the election). It was not trimmed. Five-gram overlap with `secondary-suite-house-hacking-canada` is 5.2%.

Dead listed sources: none.

## short-term-rental-income-tax-canada — PASS

Airbnb Income Tax in Canada: Rules, Deductions and the Denial.

Figures: 77 sourced, 0 derived, 0 example. All 77 rows are `match` on 2026-12-13. No printed dollar, day count, or threshold was wrong. "More than two thousand" stays in words. The who-is-affected page says "more than 2,000"; digits would let the extractor split off a stray `000`.

Distinct sources in the Sources list: 9 (8 original, plus Form T2125 added today). All HTTP 200.

| Source | Status | Fetched (UTC) |
|---|---|---|
| Guide T4036 | 200 | 2026-12-13T12:28:13Z |
| Form T776 | 200 | 2026-12-13T12:28:22Z |
| Form T2125 | 200 | 2026-12-13T12:31:48Z |
| CRA tax tip, January 22, 2025 | 200 | 2026-12-13T12:29:03Z |
| GST/HST travel and convention | 200 | 2026-12-13T12:28:47Z |
| GST/HST registration | 200 | 2026-12-13T12:28:55Z |
| Digital-platform rules | 200 | 2026-12-13T12:29:12Z |
| Who is affected | 200 | 2026-12-13T12:29:20Z |
| Folio S1-F3-C2 | 200 | 2026-12-13T12:28:30Z |

Guide T4002's table of contents was also read (HTTP 200, 2026-12-13T12:31:43Z). It is not a Sources line. It names "How to fill in Form T2125". The form page says T2125 reports business or professional income. T4036 says a rental that is a business uses Guide T4002, not T4036.

The tax tip prints the 2025 example exactly as the post uses it: offered all year for periods of less than 30 consecutive days; 300 nights at $250; revenue $75,000; expenses $60,000; licence on July 1, 2025; January 1 to June 30 is 181 days; July 1 to December 31 is 184 days; C is 365; $60,000 × 181 ÷ 365 = $29,753; deductible $30,247; profit $44,753; compliant profit $15,000. The 2024 transition is compliance by December 31, 2024, for that year only, and the tip says the same formula applies to 2024 if the rental was still non-compliant on that date. Independent recompute: 300 × 250 = 75,000; 60,000 × 181 / 365 = 29,753.4246…, which half-up rounds to the 29,753 the tip prints; 60,000 − 29,753 = 30,247; 75,000 − 30,247 = 44,753; 75,000 − 60,000 = 15,000; 181 + 184 = 365. 2025 is not a leap year.

T4036 defines the non-compliant amount as A × B ÷ C for a tax year, with the same A, B, and C the post uses, and defines a non-compliant short-term rental as a location that does not permit the rental or that requires registration, a licence, or a permit the rental does not meet. Lines 9365, 9366, and 9367 and Chart A are on that guide. The "after 2023" and "tax year after 2023" effective-date words are the tax tip's, which is how the post attributes them.

The registration page prints both $30,000 tests the post uses: not over the threshold across four consecutive calendar quarters, and over $30,000 inside one calendar quarter (charge tax on the supply that crossed it; effective registration no later than that day). Crossing only by adding quarters ends small-supplier status at the end of the month following that quarter. The footnote excludes financial services, sales of capital property, and goodwill from the sale of a business. The post's earlier "goodwill" was tightened to that phrase.

The who-is-affected exclusion is in a collapsed section. Visible inner text did not show it; the page's textContent did: "An entity seller with more than 2,000 relevant services for the rental of real or immovable property in respect of a property listing during the reportable period." Saved as `platform-who.full.txt`.

### Wording fixed (no figure value changed)

- The platform sentence said a person with one listing is not excluded. The test is more than two thousand relevant services on a property listing, so one listing can still meet it. The sentence now follows that count.
- "You do not recapture an amount the statute did not let you deduct" cited an Act section that was not read. It now follows folio 2.64: recapture is capital cost allowance previously claimed. The next sentence had said a failed folio condition means you do not get a principal-residence designation. Guide T4036 still lets you designate the portion that changed, in the year of the change, on page 2 of Schedule 3 and page 2 of Form T2091(IND). That is what the post says now.
- "The profit gets larger, not smaller" was narrowed: the denial reduces expenses, does not erase the revenue, and does not make the profit smaller.
- Business income is now tied to Form T2125's own page, and Guide T4036 is cited for sending a business to Guide T4002. Form T2125 was added to Sources, reviewed December 13, 2026.
- The body says the Justice Laws page returned only a browser check, so section 67.7 is not quoted.

Not added, because the cited pages used here do not carry them: the sharing-economy page's shorter "$30,000 over four quarters" sentence, Revenu Québec administering GST and QST, and municipal penalties for an unlicensed listing.

Checklist: 17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. Agent 2a and 4a PASS. 6a is in the brief and is omitted from the printed checklist because this is not a money page. Item 19 PASS with the same expected "end CTA: none (category has no book)" note. The tax-guide button is present and the book page is in the export. No FAIL item.

Hero: PASS. `public/images/blog/short-term-rental-income-tax-canada.png` is 1024×1024 JPEG data, 348,092 bytes, IPTC `trainedAlgorithmicMedia`. Full-size view: a wooden cottage porch, two empty chairs, gravel, autumn leaves. No people, signs, text, screens, documents, banknotes, coins, or logos. Tesseract read wood grain and leaves as letter-like noise; the picture itself has no readable text.

Words before Sources: 3,317 (was 3,207 before the wording fixes). Still above the 2,200–3,000 aim and above the 2,000 minimum. Five-gram overlap with the room post is 5.5%, under the 30% fail line.

Dead listed sources: none. The uncited Justice Laws URL is blocked (HTTP 403). It is not in the Sources list.

## Checks run

- `node scripts/content/figures.mjs check <slug> --date 2026-12-13` PASS for both. Logs: `figures-renting-a-room.log`, `figures-short-term.log`.
- `npm run build:preview` exit 0. `build-preview.log`.
- `node scripts/content/sisters.mjs` exit 0 (1,604 URLs: 199 + 149 + 39 + 1,221). `sisters.log`. `content/sisters.json` is gitignored.
- `npm run content:check -- --date 2026-12-13 --out out --sisters content/sisters.json --report qa/figs/2026-12-13/checker-d/checklist-report.md` exit 0.
- `npm run build` exit 0. `build.log`. Both posts are in `out/blog/`. `out/` and `.next/` are not committed.

## What was not verified

- The text of Income Tax Act section 67.7. Three fetches today returned only the Justice Laws browser check (HTTP 403). The post follows the January 22, 2025 tax tip and Guide T4036 instead, and says so.
- Lighthouse (checklist item 14). MANUAL. Neither post adds a script or an embed.
- The sharing-economy page was not re-fetched. Its shorter threshold sentence and the Revenu Québec note are not used.
