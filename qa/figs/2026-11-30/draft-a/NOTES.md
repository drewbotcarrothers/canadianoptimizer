# Draft A notes — 2026-11-30

Drafter A. Branch `draft-2026-11-30-a`. All three posts are in `src/data/nov2026/batch-2026-11-30-a.ts`. Sources were read on November 30, 2026 with headless Chrome (`qa/figs/2026-11-30/draft-a/fetch.py`). Page text is under `pages/*.txt` with URL, fetch time, and HTTP note in `pages/*.url`.

Curl to canada.ca returned no status (exit 28 / 92, often HTTP/2 stream errors). Headless Chrome returned full documents. Justice Laws pages returned HTTP 200 via curl. Figure `verify.status` is left `unverified` for the checker. Arithmetic is in `model.py`.

Checklist (`checklist-report.md`, preview build): every item PASS except item 3 (figures not yet matched by a fresh checker) and item 14 (Lighthouse MANUAL). Item 15 checked against 1,967 sister URLs. 5-gram overlap is 1.2%, 1.5%, and 0.9%.

## cra-notice-of-objection

- Title: How to File a Notice of Objection With the CRA
- Family: how-to. Subcategory: filing-cra. Words before Sources: 3,779 (above the 2,200–3,000 aim because the deadline, collection, and Tax Court sections each restate a different official rule).
- Figures: 44 sourced, 3 derived, 33 example (80 rows).
- Sources: File an income tax objection; income tax objections decision tree; filing due dates for the 2025 return; T400A (cancelled); RC592; processing times and complexity; appeal to the Court; Income Tax Act sections 165, 166.1, 169, 225.1. All reviewed November 30, 2026.
- Hero: yes. Hands sliding a blank envelope into a residential mailbox on a Canadian porch. No text.
- Unsure: The how-to page still tells people to print Form T400A. The T400A catalogue page says the form was cancelled as of 2026-10-26 and replaced by RC592. The post states both and tells the reader to use My Account, RC592, or the signed letter the how-to page still accepts. The complexity page prints September 2026 averages (153 / 386 / over 690 days) and the share of the service standard met in 2024–2025 (76% and 71%). It does not print the target number of days in that standard, so the post says the target is not published there. The appeal page does not print the informal-procedure dollar cutoff, so the post does not guess it. The extractor kept only the leading digits of the fax and enquiries numbers (705, 604, 613); the full numbers are in the prose.

## late-filing-penalty-canada

- Title: CRA Late-Filing Penalty: How It's Calculated and How to Avoid It
- Family: core. Subcategory: filing-cra. Words before Sources: 2,884.
- Figures: 87 sourced, 2 derived, 48 example (137 rows).
- Sources: Interest and penalties on late taxes; filing due dates for the 2025 return; who has to file a return; prescribed interest rates index; fourth-quarter 2026 rate page; Income Tax Act sections 162 and 161. All reviewed November 30, 2026.
- Hero: yes. A person walking a snowy Canadian residential street with a closed bag. No text, no signs.
- Unsure: The quarter page says the rate charged on overdue taxes, CPP contributions, and EI premiums is 7% from October 1, 2026 to December 31, 2026. It does not print a separate percentage labelled penalty interest. Subsection 161(11) says interest on a section 162 penalty runs at the prescribed rate from the filing-due date. The post states both and does not convert 7% into a daily dollar amount. Non-corporate overpayments on the same page are 5%; corporate overpayments are 3%. The repeat formula is 10% plus 2% a month for up to 20 months (not a 20% cap), and only if the person was penalized in 2022, 2023, or 2024 and received a demand to file. Derived rows: May 1, 2026 (the day after April 30, 2026) and 40 percentage points (2% × 20 months). Dollar rows are labelled illustrations on example balances of $2,000 and $500.

## cra-taxpayer-relief-penalties-interest

- Title: CRA Taxpayer Relief: How to Ask to Cancel Penalties and Interest
- Family: how-to. Subcategory: filing-cra. Words before Sources: 3,320.
- Figures: 26 sourced, 5 derived, 3 example (34 rows).
- Sources: Who can apply; How to apply; After you apply; Limitation period page; Cancel or waive penalties and interest overview; Judicial review; RC4288; Income Tax Act section 220. All reviewed November 30, 2026.
- Hero: yes. A person at a kitchen table in a bright Canadian home, closed blank folder and a mug. No text.
- Unsure: The CRA's printed examples are a 2015 request (2005 and later; interest before January 1, 2005 is out) and a 2023 request (2013 and later). The 2026 column is that same subtraction (2026 − 10 = 2016), labelled on the page as our application, not a CRA-printed 2026 example. For a calendar-year individual, subsection 220(3.1) lands on the same day: ten calendar years after December 31, 2016 is December 31, 2026, so a 2016 penalty is still open for a request made in 2026, and a 2015 penalty is not. Interest follows the year the interest accrued, which can include interest on an older balance. The financial-hardship paragraph says the CRA may cancel interest once it has confirmed the person cannot pay. It does not say a penalty disappears because money is tight. The Federal Court filing fee is not printed on the CRA page, so the post does not state it. Average processing time on the page is about 16 months. The Court deadline is 30 days from receipt, and the Court cannot replace the CRA's decision.

## Build

- `npm run build:preview` exit 0 (`build-preview.log`).
- `npm run build` log: `build.log`.
- `node scripts/content/sisters.mjs` exit 0 (`sisters.log`). `content/sisters.json` is gitignored.
