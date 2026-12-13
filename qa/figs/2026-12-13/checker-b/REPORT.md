# Independent source check, 2026-12-13 part b

Checker: cloud checker 2026-12-13 b (fresh, not the drafter).
Branch: `check-2026-12-13-b`, started from `draft-2026-12-13-b`.
Posts checked: `segregated-funds-canada`, `universal-life-insurance-canada`.
Date of the reads: December 13, 2026 (America/Toronto).

Both posts are general information, not insurance, tax or legal advice. No insurer rate card was used.

## Verdicts

| Post | Verdict | Figures | Sources list | Checklist |
|---|---|---|---|---|
| segregated-funds-canada | **PASS** | 77 sourced, 4 derived, 1 example; 82/82 match | 14 distinct URLs | 17 PASS, 2 N/A, 1 MANUAL, 0 FAIL |
| universal-life-insurance-canada | **PASS** | 20 sourced, 2 derived, 3 example; 25/25 match | 4 distinct URLs | 17 PASS, 2 N/A, 1 MANUAL, 0 FAIL |

Item 14 (Lighthouse) is MANUAL on both. Items 6 and 20 are N/A (not a money page; family `core`). No WARN. Agent checks 2a and 4a are PASS. 6a is not scored because neither post is a money page.

## segregated-funds-canada — PASS

Words before Sources: 4,205 (above the 2,200–3,000 aim). The length is the provincial creditor comparison, the AMF worked cases and the Assuris phases. No unsourced padding was cut.

Hub `/category/insurance/life-insurance/` is in the first 150 words. Ebook CTA is `/ebooks/insurance-guide/` (live). Byline Andrew. Disclaimer labels the $160,000 illustration. Sources lines say reviewed December 13, 2026. Figure `asOf` is 2026-12-13.

### Figures

Independent arithmetic in `recheck.py` (not the drafter's `model.py`):

- 160,000 × 75% = 120,000
- 120,000 × 90% = 108,000, which is above the $100,000 floor, so the protected guarantee in the illustration is $108,000
- AMF's printed cases, checked and not recomputed as our rows: 50,000 × 75% = 37,500; 53,000 × 75% = 39,750

Assuris's own examples on the segregated-fund page apply 90% to the guarantee, not to market value above it. Example 2 is a $150,000 deposit with a 75% guarantee ($112,500); the protected amount is 90% of $112,500 ($101,250). Example 3 is a $200,000 deposit with a 100% guarantee; the protected amount is 90% of $200,000 ($180,000). The post says the same thing about its $160,000 illustration.

75% is not a statutory minimum in current O. Reg. 132/97 (consolidation period from January 1, 2026; currency date November 27, 2026). Section 7 is marked revoked. The post does not say what the revoked section used to require, and it does not say a statute locks every contract at 75%. CLHIA's suitability page says the protection is mandatory 75% death and maturity benefits and that many contracts go to 100 percent. Assuris says a typical individual guarantee is 75% or 100% of what was invested. The AMF page lists 75/75, 75/100 and 100/100. Each statement is attributed to that source.

No national MER is on the AMF page or in Guideline G2. The post stops at the AMF's "generally higher" / "usually have higher management fees". The AMF page does not print one national partial-withdrawal fraction. The post does not supply one. The DSC description (a percentage of the investment or of market value, declining with the holding period, banned for contracts entered into on or after June 1, 2023) is on the AMF page, including a labelled 6% example that the post does not copy.

Alberta and the other provinces are not given rules. The post says those Insurance Acts were not re-read.

### Mismatches fixed

1. Five Assuris figures were logged against the AMF URL (the $100,000 / 90% protection line, and the payout-phase $5,000 / 12-month / 90% test, including the FAQ sentence). The values are on the Assuris segregated-fund page. `sourceUrl` was re-pointed there. The FAQ sentence now links that page, so a re-extract keeps the Assuris URL.
2. The figure "2457" in the spouse FAQ was logged against the article 2449 URL. Article 2449 does not state article 2457. The row now cites the article 2457 page, and the sentence links both articles.
3. FCAC says a Quebec resident who names a spouse must "check off the revocable box" to keep the designation changeable. The post said "clear the revocable box", which reads as the opposite action. It now says "check off".
4. The CRA page is the T3 Trust Guide 2025, and the segregated-fund sentence cites "the meaning assigned by 138.1(1)(a)". The post now names the 2025 guide and paragraph (a) of subsection 138.1(1).
5. CIPF says coverage is unavailable for a mutual-fund-dealer account located in Québec unless the firm is also registered as an investment dealer. The post now says "registered".

### Checklist

17 PASS, 2 N/A (6, 20), 1 MANUAL (14 Lighthouse). 2a PASS. 4a PASS. Closest 5-gram overlap is universal life at 0.8%. Six posts link in. No broken internal links.

### Hero

`public/images/blog/segregated-funds-canada.png`: 1024×1024, 227,254 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a glass sunroom on a brick house, seedlings in clay pots, snow outside. No text, logos, screens, documents, banknotes, coins, or people. The protected plants in winter are the guarantee subject. PASS.

### Dead links

None. Every Sources URL returned a page. Playwright on this VM got HTTP 403 from the AMF (Cloudflare). A same-day web fetch of the official AMF URL returned the body used for the check. Légis Québec's article text did not render in Playwright; the same-day web fetch of each article URL did, and that text is what was checked.

## universal-life-insurance-canada — PASS

Words before Sources: 3,837. Same reason as the other post: section 306 and section 148 are quoted rather than turned into a rate card. No unsourced padding was cut. No premium is stated.

Hub link is in the first 150 words. Ebook CTA is the Insurance Guide. Byline Andrew. Disclaimer labels the $2,400,000 / $70,000 illustration and names the Act consolidation date. Sources lines say reviewed December 13, 2026.

### Figures

Independent arithmetic:

- 2,400,000 × 90% = 2,160,000, which is above the $1,000,000 death-benefit floor
- $70,000 is under the $100,000 cash-value floor, so the illustration's cash value is covered in full

The Assuris "How am I protected" page, read today with the benefit rows expanded, says:

- Death benefit: term life, universal life and whole life; the policyholder retains up to $1,000,000 or 90% of the benefit amount, whichever is higher.
- Cash value: the amount from the savings built into the policy, or on surrender; universal life and whole life are named; $100,000 or 90%, whichever is higher.
- Accumulated value: includes universal life overflow accounts; the same $100,000 or 90% test.

The post keeps those as three lines and says the 90% test is applied to the benefit, not stacked onto a different line. It does not copy Assuris's "tax-sheltered" adjective. The tax result is attributed to the Act and the Regulations, not to Assuris.

FCAC's life-insurance page, read today (page date 2025-10-16), describes universal life, whole life and term as the post does, and calls the death benefit a one-time tax-free payment. The Act's exclusion from "disposition" for a death payment is the exempt-policy branch (and a separate pre-December 2, 1982 branch that the post does not treat as the rule for a new policy). The post attributes those two sources separately. A yearly-renewable versus level cost-of-insurance schedule is not on the FCAC page. The sentence "Insurers use both structures" was not on that page and was removed.

### Tax quotations

Income Tax Act subsection 148(2), the policy-loan proceeds rule (the lesser of the loan, ignoring the part applied at once to a premium, and the room between cash surrender value and loans already outstanding), the March 31, 1978 loan date, the 60-day lapse window, the exempt-policy death-payment exclusion, and the partial-surrender proration in subsection 148(4) match the Justice Laws text of section 148. Income Tax Regulations subsection 306(1) conditions (a) through (d), the post-2016 expectation test that ignores later automatic adjustments, and subsection 306(2) (exempt on the first anniversary, deemed exempt back to issue) match the regulations text. The post does not quote an accrual formula.

The header on the section 148 text says the Act is current to 2026-11-29 and was last amended on 2026-06-18. The section 306 retrieval says the regulations are current to 2026-11-12 and were last amended on 2026-11-04. The disclaimer uses those dates.

### Mismatches fixed

The only wording change on this post is the removal of "Insurers use both structures." No figure value changed. Derived and example rows were recomputed and stamped.

### Checklist

17 PASS, 2 N/A (6, 20), 1 MANUAL (14). 2a PASS. 4a PASS. Closest overlap is segregated funds at 0.9%. Six posts link in.

### Hero

`public/images/blog/universal-life-insurance-canada.png`: 1024×1024, 339,430 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a Canadian backyard, a mature maple and a younger tree, a coiled garden hose, an empty wooden chair, a deck. No text, logos, screens, documents, banknotes, coins, or people. The lasting tree is the permanent-coverage subject. PASS.

### Dead links

The four Sources URLs are the right official pages. FCAC and Assuris returned full text today. `laws-lois.justice.gc.ca` returned HTTP 403 to curl, to Playwright (the browser-check page never completed), and to a second web fetch. CanLII also returned HTTP 403. Section 148 and Regulations section 306 were re-read from the Justice Laws bodies retrieved earlier on December 13, 2026, before that block, and saved under `pages/`. Those URLs are still the official citations. They are not 404s.

## What could not be verified live on this machine

- Income Tax Act section 12.2. Playwright and the web fetch both stopped on the Cloudflare check. The post does not quote an accrual formula and says the page was not retrieved as clean text. That sentence is still accurate.
- A fresh Justice Laws render of section 148 and Regulations section 306, for the reason above. The quotations were checked against the same-day official text, not against a different statute.

## Builds

`npm ci` exit 0. `npm run build:preview` exit 0. `node scripts/content/sisters.mjs` exit 0 (1,604 sister URLs). `npm run content:check -- --date 2026-12-13` exit 0. `npm run build` exit 0. Logs are in this folder. `out/`, `.next/` and `content/sisters.json` were not committed.
