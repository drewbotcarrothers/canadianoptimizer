# Draft D notes, 2026-12-15

Drafter d. Branch `draft-2026-12-15-d`. No pull request.

Checklist (`npm run content:check -- --date 2026-12-15 --out out --sisters content/sisters.json`) holds both posts only on item 3, because sourced and derived rows are left `unverified` for the fresh checker. Item 14 is MANUAL (Lighthouse not run). Items 6 and 20 are N/A. Every other item PASS. `npm run build:preview` and `npm run build` both exited 0. Logs: `build-preview.log`, `build.log`, `checklist.log`, `checklist-report.md`.

Justice Laws HTML for Income Tax Act section 12 and Income Tax Regulations section 7000 returned a security check (HTTP 403, "Just a moment") on December 15, 2026, including under headless Chrome. The statute text was not opened, so neither post quotes a subsection. Strip-bond accrual follows the CIRO strip-bond information statement's account of the Canada Revenue Agency position, plus the CRA line 12100 page. See `pages/ita-s12-blocked.url` and `pages/itr-7000-blocked.url`.

Both posts are longer than the 2,200–3,000 word aim. The checklist counts every table cell. The length is the CIRO worked prices, the Bank of Canada benchmark table, and the accrual walk-through, not a repeated introduction.

## strip-bonds-canada

- Title: Strip Bonds in Canada: How They Work and How They're Taxed
- Family: core. Subcategory: investing / fixed-income-cash (`/category/investing/fixed-income-cash/`).
- Words before Sources: 4,599.
- Figures: 118 sourced, 0 derived, 25 example. 143 rows. Item 3 fails only on unverified sourced rows.
- Hero: yes. Hands separating a blank perforated card into strips on a maple kitchen table, daylight, no text.
- Sources, all reviewed December 15, 2026:
  - CIRO, Strip bonds and strip bond packages information statement (PDF on ciro.ca, path dated May 2024)
  - Finance Canada, Government of Canada market debt instruments (page date July 16, 2026)
  - CRA line 12100 (modified January 20, 2026)
  - CIPF, About CIPF coverage
  - CDIC, What's covered
- Unsure:
  - No current strip yield is printed on those pages. The 5.5 percent and 6 percent figures are the statement's worked cases, not a market quote.
  - The statement's qualified-investment list names RRSP, RRIF, RESP, DPSP, RDSP, and TFSA. It does not name the FHSA. The post does not add it.
  - The statement does not print a minimum dollar amount, only "$1 multiples above the minimum."
  - The 21.49 percent rise on the 20-year strip matches the statement's unrounded prices more closely than the rounded dollar prices. The post quotes the statement's printed percent. It does not recompute it.
  - Finance Canada's market-debt page describes the underlying coupon bond ($1,000 multiples, semi-annual, non-callable, CDS). It does not define a strip.

## how-bonds-work-canada

- Title: How Bonds Work in Canada: Yield, Price and Duration Explained
- Family: core. Subcategory: investing / fixed-income-cash.
- Words before Sources: 3,834.
- Figures: 114 sourced, 3 derived, 68 example. 185 rows. Item 3 fails on unverified sourced rows and on the three derived rows (checker has not re-done the arithmetic).
- Derived, in `model.py`:
  - 103.717 per 100 = 4/1.03 + 4/1.03^2 + 4/1.03^3 + 104/1.03^4 (Finance Canada's printed cash flows). The guide does not print this digit in text. The image alt states the cash flows and the 1.03 factor.
  - 0.03 = 6 percent / 200, the guide's own semi-annual split, which produces the 1.03 factor the guide prints.
  - Illustration prices 100, 92.2054, and 108.5843, modified duration 8.1757, and the one-point changes 7.7946 and 8.5843 are labelled examples, not derived from the Bank of Canada yields.
- Hero: yes. Brass balance scale on a kitchen counter, one pan holding a loonie, a toonie, and a silver coin. No text.
- Sources, all reviewed December 15, 2026:
  - Bank of Canada, Selected bond yields. Newest column December 11, 2026. Valet recent observations of the same series also end that day. No later session was in the feed.
  - Finance Canada, Determining bond and treasury bill prices and yields (page date March 11, 2026)
  - Finance Canada, market debt instruments (page date July 16, 2026)
  - CRA line 12100 (modified January 20, 2026)
  - CIPF and CDIC, same pages as the strip post
- Benchmark issues named on the Bank page, with December 11, 2026 yields: 2-year November 1, 2028, 3.00 percent coupon, yield 3.15; 3-year September 1, 2029, 3.50 percent, yield 3.21; 5-year September 1, 2031, 3.00 percent, yield 3.29; 7-year December 1, 2033, 3.25 percent, yield 3.39; 10-year December 1, 2036, 3.50 percent, yield 3.59; long December 1, 2057, 3.50 percent, yield 4.01; real return December 1, 2050, 0.50 percent, yield 1.87.
- Unsure: the post does not price the December 1, 2036 benchmark. That would need the day count into the current coupon, which the yield page does not print.

## Not dropped

Neither topic is a near-duplicate of `treasury-bills-canada`, `real-return-bonds-canada`, or `bond-etfs-vs-gics-canada`. Five-gram overlap between the two new posts is 4.3 percent and 3.6 percent. Inbound Related lines were added on those three posts plus `interest-income-tax-canada`.

Hub `startHere` and two decision questions were updated in `src/data/taxonomy.ts`. Ebook CTA is `/ebooks/investing-guide/` at $29 CAD, matching the other fixed-income posts.
