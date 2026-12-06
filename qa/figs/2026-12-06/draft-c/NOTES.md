# Draft C notes — 2026-12-06

Drafter C. Branch `draft-2026-12-06-c`. No pull request. Figures are classified and left `verify.status: unverified` for the fresh checker. Checklist item 3 fails only because of that. Item 14 is Lighthouse MANUAL. Items 6 and 20 are N/A. Everything else passed, including the sister-site check (1,972 URLs).

`npm run build:preview` and `npm run build` both exited 0. Logs: `build-preview.log`, `build.log`, `checklist-report.md`, `sisters.log`.

## unclaimed-bank-balances-canada

- Title: Unclaimed Bank Balances in Canada: How to Find and Claim Your Money
- Family: how-to. Subcategory: budgeting-saving / banking
- Words before Sources: 4,111 (above the 2,200–3,000 aim; the extra length is the statute-versus-Info-Source clocks and the three provincial programs, not filler)
- Figures: 99 sourced, 11 derived, 6 example (116 rows)
- Hero: yes. Empty teller counter, shutter half down, snow outside, two blank cards, no text
- Illustration dates are counted in `model.py` from a made-up last activity of June 1, 2016

Sources, all read December 6, 2026:

- Bank Act s. 438, s. 439, s. 558 (Justice Laws; Act current to November 12, 2026)
- Bank of Canada Act s. 22 (current to November 12, 2026; last amended June 20, 2024 on the page header)
- Bank of Canada Info Source (last modified October 2026)
- Unclaimed Properties Office: institutions page, search, resources for claimants, inquiry form
- Alberta.ca unclaimed property
- British Columbia Office of the Comptroller General unclaimed property page (updated August 28, 2025) and the B.C. Unclaimed Property Act s. 1
- Revenu Québec claiming-a-financial-asset page

Unsure / do not smooth over:

- Section 22 ends liability for amounts under $1,000 after 40 years from the later of the last transaction and the last statement request, then requires payment to the Receiver General within two months after that calendar year, without interest. Amounts of $1,000 or more: not liable after 100 years from the day the Bank was paid. The Receiver General sentence names the 40-year period only.
- Info Source still says balances under $1,000 go to the Receiver General after 30 years unclaimed, and balances of more than $1,000 after 100 years. That is not the same test. The post prints both and tells the reader to use section 22 for the legal limit.
- The search page says balances under $2.00 are not searchable. That floor was not in the brief; it is on the page, so it is in the post.
- A numeric post-transfer interest rate is not published in section 438 (the Minister determines it; interest, if the terms provided it, cannot run more than ten years).
- Whether an app login counts as a statement request is not published in the Act.
- Quebec deadline ($500 / 10 years from remittance to the Minister of Finance) is from the claiming page. Headless Chrome returned only the app shell; the text used is the WebFetch of that URL on December 6, 2026. The register page did not render, so the post does not cite it for the deadline.
- The B.C. government page (WebFetch; Chrome returned an empty body) lists forgotten credit-union deposits as an example. Section 1 of the Act excludes deposits received by a savings institution, and excludes bank instruments. The post states both and does not invent a credit-union dormancy period.
- Alberta's page says claims are reviewed within 120 days and that more documents can add time, and a notice on the same page says a claim may take up to 120 days and may take longer. Both sentences are in the post.

## bank-complaint-process-canada

- Title: How to Complain About a Bank in Canada: Steps, Deadlines and the Ombudsman (74 characters)
- Family: how-to. Subcategory: budgeting-saving / banking
- Words before Sources: 3,187
- Figures: 45 sourced, 2 derived, 4 example (51 rows)
- Hero: yes. Person on a phone at a kitchen table, screen dark, closed blank notebook, winter coats, no text
- March 3, 2026 is January 6, 2026 plus 56 days (`model.py`). January 6, 2026 is a made-up receipt date.

Sources, all read December 6, 2026:

- Financial Consumer Protection Framework Regulations s. 14 (current to November 12, 2026): 56 days after the day the complaint is received
- Bank Act s. 627.43 and s. 627.49 (current to November 12, 2026)
- FCAC how to file a complaint; filing a complaint, your rights; external complaints body
- FCAC news release of November 1, 2024 (OBSI is the single external complaints body; ADR Chambers finishes files open as of that date; six named banks transferred)
- FCAC complaint-handling guideline: dated January 27, 2022, revised June 23, 2026, effective June 23, 2027

Unsure / kept separate on purpose:

- The regulation, the rights page, and the how-to page do not use identical surrounding words for the 56 days (after the day of receipt; within 56 days after they receive it; within 56 calendar days from when you first made it; more than 56 calendar days since you first filed). The post quotes them separately and does not collapse them onto one calendar day.
- Section 627.43 requires a written acknowledgement of the receipt date and does not print a day-count for sending it. A shorter acknowledgement deadline is not published there. The guideline's "without delay" acknowledgement and the "Notice of Final Decision" title take effect June 23, 2027. They are not described as rules already in force.
- No new complaint path through ADR Chambers. The November 1, 2024 release is the page that states the single-ECB change.
- Provincial credit-union complaint deadlines are not printed on the FCAC pages read today, so they are not in the post.
- This page does not restate the investment-firm windows from the live advisor/OBSI/CIPF guide. It links that guide instead.

## Inbound links added

Related lines pointing at these posts were added on `cdic-coverage-explained-canada` (unclaimed), `best-no-fee-chequing-account-canada` (both), `eq-bank-review` (both), `koho-review` (both), and `advisor-complaint-obsi-cipf-canada` (complaint). The two new posts also link each other. Checklist item 12: 5 inbound each.

Banking hub `startHere` and two decision questions were updated in `src/data/taxonomy.ts`. Ebook CTA is the live tax guide, matching the other budgeting posts. No `data-offer` markers.
