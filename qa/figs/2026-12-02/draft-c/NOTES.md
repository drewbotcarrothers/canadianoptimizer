# Draft C, 2026-12-02

Drafter notes for the fresh source check. Every page below was fetched on December 2, 2026 with headless Chrome (canada.ca) or curl (Justice Laws). Saved text is in `pages/`. Bright Data was not authenticated in this environment.

## separation-divorce-taxes-canada

- Title: Separation and Divorce Taxes in Canada: What Changes and When
- Family: core. Subcategory: taxes / life-events-estates
- Words before Sources: 4,720 (checklist). Above the 2,200–3,000 aim because the support, dependant, fee, rollover, and attribution rules each needed the CRA's own conditions.
- Sources: marital status on the return; benefits marital-status change; RC65; support-payments hub; amount to claim or report; registering an order; lines 21999 and 22000; Folio S1-F3-C3; T1158; T1157; line 30400; custody and the eligible dependant; indexation table; T2220; Income Tax Act sections 73, 74.5, and 146.
- Figures: 77 sourced, 0 derived, 0 example. Not stamped `match`. The checker does that.
- Info gain: first-year checklist table (form or line on each row). Not a sample household.
- Hero: yes. Two empty kitchen chairs, keys, and an unmarked box in a snowy Canadian room. No people, no text.
- Unsure: the benefits page says "separated for more than 90 days" and the return page says "at least 90 days." Both wordings are reported. The folio's effective date is May 16, 2019; the chapter is still the CRA page that states the May 1997 / April 1997 support split. T2220's HTML summary does not list the court-order test; subsection 146(16)(b) and (c), read today, do. Guide P102's old URL 404'd.

## cra-payment-arrangement-tax-debt-canada

- Title: Can't Pay Your Tax Bill? CRA Payment Arrangements Explained
- Family: how-to. Subcategory: taxes / filing-cra
- Words before Sources: 3,296 (checklist).
- Sources: filing due dates for the 2025 return; interest and penalties on late taxes; prescribed-rate index; fourth quarter 2026 (overdue rate 7%, October 1 to December 31, 2026); first quarter 2027 (overdue rate still 7%); payment arrangements; call-us page; if you don't pay; offset page; collections hub; instalment interest and penalty; cancel or waive penalties and interest; Income Tax Act section 161.
- Figures: 55 sourced, 8 derived, 31 example. Derived dollars are $0.00, $55.19, $84.50, $29.31, and $1,655.19, from `model.py` (7% / 365, compound daily, half-up at the end). The CRA pages state the 7% annual rate and daily compounding. They do not print 365 or these dollars. Not stamped `match`.
- Info gain: the labelled quarter illustration (pay October 1 vs three payments vs December 31).
- Hero: yes. Five blank kraft envelopes in a row on a kitchen table, snow outside. No text, no people, no money.
- Unsure: subsection 161(1) states interest at the prescribed rate for the period the excess is outstanding. "Compounded daily" is the late-tax page, not the subsection text. The illustration does not include May–September interest, because those quarters have their own rates. Closest 5-gram overlap was `late-filing-penalty-canada` at 5.1% (under the 30% fail line, just over a 5% aim).

## Checklist

`npm run build:preview` passed. `node scripts/content/sisters.mjs` fetched 1,968 sister URLs. `npm run content:check -- --date 2026-12-02` holds both posts only on item 3 (figures left `unverified` for the fresh checker). Item 14 is MANUAL. Item 4 is PASS after the FAQ headings were rewritten without "I". `npm run build` passed (log: `build.log`).

Posts are imported from `batch-2026-12-02-c.ts` directly in `src/data/posts.ts` because `batch-2026-12-02.ts` does not exist yet. The day file was not created, so the orchestrator can add it without a conflicting part-C-only file.
