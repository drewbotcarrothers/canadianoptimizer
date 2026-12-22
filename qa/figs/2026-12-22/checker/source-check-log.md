# Independent source check — 2026-12-22

Fresh check by a separate agent that did not write these posts. Every Sources URL was opened on December 22, 2026 (America/Toronto) with headless Chrome via Playwright. Collapsed sections and details were expanded where that did not navigate away from the cited page. Page text, HTTP status and fetch time are under `pages/`. Fetch log: `fetch.log`.

The CIRO guidance URL first returned HTTP 403 with a Cloudflare challenge. A later Playwright wait cleared the challenge and saved the full guidance text (HTTP 200). Guide T4037 returned HTTP 200 and prints both the foreign-currency capital-property conversion rule and the $200 rule for capital transactions of foreign currency. That is the replacement for the earlier 404 CRA foreign-currencies URL in the USD-traded post.

`content/sisters.json` was generated today. Item 15 passed on every post.

No post was held. Checklist and `figures.mjs check --date 2026-12-22` passed for all 10.

## Verdicts

| Post | Verdict | Sources | Closest overlap |
|---|---|---|---|
| `mortgage-discharge-when-selling-home-canada` | PASS | 3 | selling-your-home-yourself-canada 1.6% |
| `selling-your-home-yourself-canada` | PASS | 4 | seller-disclosure-defects-home-sale-ontario 2.6% |
| `competing-offers-home-sellers-ontario` | PASS | 4 | selling-your-home-yourself-canada 2.7% |
| `seller-disclosure-defects-home-sale-ontario` | PASS | 7 | selling-your-home-yourself-canada 2.6% |
| `bridge-financing-canada` | PASS | 4 | selling-your-home-yourself-canada 1.7% |
| `foreign-currency-gains-losses-canada` | PASS | 5 | exchange-rates-for-foreign-investments-tax-canada 13.6% |
| `exchange-rates-for-foreign-investments-tax-canada` | PASS | 5 | foreign-currency-gains-losses-canada 13.5% |
| `american-depositary-receipts-canada` | PASS | 3 | international-investing-risks-canadians 2.6% |
| `international-investing-risks-canadians` | PASS | 3 | american-depositary-receipts-canada 2.5% |
| `usd-traded-securities-canadian-exchanges` | PASS | 3 | exchange-rates-for-foreign-investments-tax-canada 5.9% |

All fetched Sources URLs returned HTTP 200 after the CIRO retry. Figure stamps: sourced rows `match`, checkedOn `2026-12-22`, verifier `fresh source checker 2026-12-22 (separate agent, not the writer)`. Example rows were left unstamped. The extractor records comma-group tails such as `000` for `1,000` and splits `16:30` into `16` and `30`; the full printed numbers were checked in the post context.

## Fixes

1. **Disclaimers named agencies the post did not cite.** Each disclaimer now names only the agencies whose pages are in that post's Sources list.
2. **Mortgage discharge HELOC sentence.** The FCAC says a HELOC with the mortgage must be paid off and closed before discharge. The post now uses that wording instead of an unsourced "stall" claim.
3. **Selling-yourself GetSmarterAboutMoney questions.** The source lists five questions and says a no to any of them may mean more time and effort. The post had narrowed that to two questions.
4. **ADR and international investing Canadian tax claims.** Those posts stated Canadian-dollar conversion rules without a CRA source. Guide T4037 was fetched today, added to Sources, and the conversion sentences now cite it.
5. **International investing unsourced market-share sentence.** The claim that Canada's market is a small share of world markets was not on the cited SEC pages and was removed.
6. **USD-traded T4037 citation.** Guide T4037 prints the date-by-date conversion rule. The tax paragraph now names T4037. The URL is live.
7. **Figure logs.** Wrong source names (CRA, FCAC, Bank of Canada, bcfsa, CIRO on unrelated rows) were corrected. Illustration amounts that had been marked sourced, including the $150 / $500 / $450 examples, the 1.30 / 1.36 and 1.35 / 1.40 rates, and the TD timeline restatements, were reclassified as examples. The March 1, 2017 noon-rate rows now cite Folio S5-F4-C1, which prints that date. TD-only 90-day rows now cite the TD page.

## Derived arithmetic recomputed

- Mortgage discharge illustration: $300 is inside no-charge-to-$400; $600 is inside $400 to $2,500.
- Bridge illustration from TD: 90 − 30 = 60 days; $300,000 − $200,000 = $100,000 before closing costs.
- Foreign currency $200 rule: $150 is not more than $200; $500 − $200 = $300; $450 − $200 = $250.
- Exchange-rate illustration: US$10,000 × 1.30 = $13,000; US$11,000 × 1.36 = $14,960; $14,960 − $13,000 = $1,960. Sale-date conversion of cost would be US$10,000 × 1.36 = $13,600 and a $1,360 gain.
- USD ".U" illustration: 100 × US$20 = US$2,000; US$2,000 × 1.35 = $2,700; 100 × US$22 = US$2,200; US$2,200 × 1.40 = $3,080; $3,080 − $2,700 = $380. US-dollar gain is US$200.
- International illustration: 1,000 × 1.50 = $1,500; 1,100 × 1.30 = $1,430; $1,430 − $1,500 = −$70.
- Bank of Canada method printed on the background page: 480 observations; 2.5% of 480 = 12; Christmas Eve / New Year's Eve window uses 240 data points.

## Checklist WARNs read

- Item 4 PASS on every post: 0 first-person "I", 0 blockquotes.
- Item 6a is skipped by the checklist because these are core pages, not money pages. Briefs record 6a as pass with note "not a money page".

## Hero images

All ten heroes are 1024×1024, under 400 KB, JPEG data under the `.png` name. No banknotes. Images were not regenerated.

- Mortgage discharge: keys, folder and pen on a table, handshake outside a house. Keys show SCHLAGE lettering. Pen barrel has small lettering. Brand text fails the no-text / no-logo rule.
- Selling yourself: couple with a blank clipboard in front of a brick house. No readable text.
- Competing offers: several people viewing a living room. No readable text.
- Seller disclosure: person inspecting a cracked foundation with a flashlight. No readable text.
- Bridge financing: moving boxes and a snowy driveway. Box marks are not readable.
- Foreign currency: hands sorting Canadian coins beside a passport. Coins read as loonies, toonies and silver coins. No pennies or banknotes.
- Exchange rates: person reviewing papers with a calculator. Calculator keys show digits. Desk-and-paperwork composition.
- ADRs: downtown street scene. Weak link to depositary receipts.
- International investing: container port. Some container markings are visible. Topic link is trade rather than investing risk.
- USD-traded securities: hands at a keyboard with market charts on screens. Charts have no readable labels. Desk-and-screen composition.

## What was not verified

- Lighthouse / Core Web Vitals (checklist item 14, MANUAL).
- OCR. No OCR tool was installed.
- Bright Data Web Unlocker: the API token was rejected, so CIRO was fetched with Playwright after the Cloudflare wait.
