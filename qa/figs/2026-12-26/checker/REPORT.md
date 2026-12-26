# Independent source check, 2026-12-26

Checker: fresh source checker 2026-12-26 (separate agent, not the writer).
Branch checked: `batch-2026-12-26` at `479563d0fc08c6838d2f5cc7c58729cc59de4528`.

Every Sources URL was opened on December 26, 2026. HTML was fetched with Playwright and system Chrome, and with WebFetch where a page hid tables behind collapsed sections. Bright Data `scrape_batch` failed because the API token was rejected.

`node scripts/content/figures.mjs check <slug> --date 2026-12-26` passed for all 10. `npm run build:preview` and `npm run build` both exited 0. Checklist: `checklist-report.md`.

## Verdicts

| Post | Verdict | Checklist |
|---|---|---|
| `ex-dividend-date-canada` | PASS | PASS, item 14 MANUAL, items 6 and 20 N/A |
| `canadian-reit-distributions-income-canada` | PASS | PASS, item 14 MANUAL, items 6 and 20 N/A |
| `split-share-corporations-canada` | PASS | PASS, item 14 MANUAL, items 6 and 20 N/A |
| `canadian-dividend-stocks-vs-etfs-tax-and-income` | PASS | PASS, item 14 MANUAL, items 6 and 20 N/A |
| `canadian-life-insurer-dividends` | PASS | PASS, item 14 MANUAL, items 6 and 20 N/A |
| `authorized-user-supplementary-credit-card-canada` | PASS | PASS, item 14 MANUAL, items 6 and 20 N/A |
| `credit-card-product-switch-downgrade-canada` | PASS | PASS, item 14 MANUAL, items 6 and 20 N/A |
| `two-player-credit-card-strategy-canada` | PASS | PASS, item 14 MANUAL, items 6 and 20 N/A |
| `credit-card-annual-fee-waiver-and-retention-canada` | PASS | PASS, item 14 MANUAL, items 6 and 20 N/A |
| `paying-taxes-and-bills-with-credit-card-canada` | PASS | PASS, item 14 MANUAL, items 6 and 20 N/A |

Passed: 10. Held: 0.

## Live figures confirmed on December 26, 2026

- CDS and OSC: T+1 from May 27, 2024.
- Manulife: Q3 2026 declared November 4, 2026, record November 20, 2026, payable December 21, 2026, CDN$0.48500; Q1–Q3 2025 CDN$0.440; Q4 2025 CDN$0.485 with record February 25, 2026 and payable March 19, 2026; eligible-dividend designation after December 31, 2005.
- Vanguard VDY: MER 0.22%, management fee 0.20%, 59 stocks, 12-month yield 3.21% as at November 30, 2026; Royal Bank 15.25860%; December 30, 2026 income $0.16173 payable January 7, 2027; 2025 mix $2.19840 / $0.76462 / $0.00151 / $2.96453.
- RioCan: 2025 $1.1540, 58.49% / 3.34% / 38.17%; 2024 $1.1075, 60.90% / 18.71% / 20.39%; T3 mailing by March 31, 2026.
- Quadravest DFN: preferred $0.05833 and 7.00%, Class A $0.10 and 8.0%, termination December 1, 2029, NAV $17.89 on December 15, 2026, Pfd-3 as of March 27, 2026; AIF issue prices $10.00 and $15.00.
- CRA: 138% eligible gross-up; 2025 Federal Worksheet 15.0198%; T3 boxes 21, 26, 42, 50 and 51; life-insurer additional tax 1.5% with $100 million exemption; card payments only through PaySimply or Plastiq.
- OSFI LICAT 2025: minimum Total 90% and Core 55%; supervisory targets 100% and 70%.
- FCAC: additional-cardholder liability and credit-history sentences, 30% utilization, $5,000 / $1,000 / 20% example, hard inquiries, 30-day cancellation reporting, 30-day change notice, $100 alert, surcharge up to 2.4% except Quebec, $85 / 1% / $4,800 / $48 / $37 fee example.
- Scotiabank Gold American Express: $120 fee, waived with an eligible account, $29 supplementary, 21.99% purchase rate; Platinum lounge split 10 vs 4 visits.
- Scotiabank Ultimate Package: $30.95 monthly, $6,000 or $100,000 waiver, senior $23.95, rebate up to $150.
- Aeroplan Family Sharing: 8 members, 6-month wait, 3-month stay, 6-month rejoin wait, 45-day invitation, 15% base-fare saving, 36-month activity.
- PaySimply, updated December 14, 2026: 2.49% CRA card, 2.5% other billers, 1.5% debit, 1.0% Interac, Canada Post $3.95 / $5.95 / $7.95.
- Plastiq CRA page: 2.49%. Plastiq pricing page: 2.99%.

## Fixes

1. **Split-share tax rates.** The 15.0198% federal credit is printed on CRA's 2025 Federal Worksheet, not on the line 40425 page. The post now cites and lists that worksheet.
2. **CRA card-fee sources.** The 2.99% Plastiq figure is now cited to Plastiq's pricing page and listed in Sources. The 2.4% merchant-surcharge sentence now cites FCAC's choosing-a-card page, which is the page that prints that figure.
3. **Grammar.** `credit-card-product-switch-downgrade-canada` said "A unused no-fee card". Changed to "An unused no-fee card".
4. **Figure logs.** Site review dates classified as example. Illustration arithmetic reclassified as example or derived. Rounded VDY chart labels 11.07% and 6.13% recorded as derived from 11.06768% and 6.12884%. After the remote Manulife Q4 2025 correction, the two new date rows were stamped `match`. Every row is stamped `match` on 2026-12-26.

No sourced dollar, rate, or statutory threshold in the posts was wrong against the live page.

## Checklist WARNs read

No item 4 WARN. Item 14 remains MANUAL. Lighthouse was not run. The posts add no scripts.

Item 15 passed against 1,836 sister-site URLs. Highest in-site 5-gram overlap is 3.3% (`authorized-user-supplementary-credit-card-canada` vs `two-player-credit-card-strategy-canada`).

## What was not verified

- Lighthouse / Core Web Vitals (checklist item 14).
- Bright Data, because the API token was rejected.

## Page status, December 26, 2026

All original 30 Sources URLs returned HTTP 200. The two sources added in this check, CRA 5000-D1 and Plastiq pricing, also returned HTTP 200.
