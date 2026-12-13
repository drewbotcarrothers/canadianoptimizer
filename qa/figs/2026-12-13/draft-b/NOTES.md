# Draft B, 2026-12-13 — insurance

Drafter notes for the fresh source check. Figures are classified and not stamped `verify.status = match`. Checklist item 3 fails only because that stamp is missing. Item 14 is manual. Item 4 passed after the FAQ headings were rewritten so they are not in the first person.

Subcategory: both posts use `insurance` / `life-insurance` (`/category/insurance/life-insurance/`). There is no `investments-and-annuities` subcategory under Insurance. Annuities on this site sit under Retirement, `decumulation-rrif`. Segregated funds are individual variable insurance contracts, so the life-insurance hub is the closest existing one.

Bright Data search was not available (invalid credentials). Pages were retrieved the same day with curl or a browser-style fetch. `laws-lois.justice.gc.ca` later returned HTTP 403 behind Cloudflare. Section 148 was saved in full from the retrieval that succeeded. Section 306 subsections (1) and (2) were saved from the retrieval that succeeded. Subsection 12.2 was not retrieved as clean text and is not quoted.

## segregated-funds-canada

- Title: Segregated Funds in Canada: Guarantees, Fees and Creditor Protection
- Family: core
- Subcategory: life-insurance
- Words before Sources: 4,198 (above the 2,200–3,000 aim; the provincial creditor comparison, the AMF worked cases and the Assuris phases are the length)
- Sources: AMF segregated funds; Assuris guarantees on segregated funds; CLHIA IVIC suitability; CLHIA Guideline G2 (CCIR copy); O. Reg. 132/97; Ontario Insurance Act ss. 110, 191, 196; BC Insurance Act s. 65; Civil Code of Québec articles 2449, 2457, 2458; CIPF FAQ; OSC investor protection funds; CRA T3 Trust Guide (insurance segregated fund trust); FCAC life insurance (Quebec spouse presumption and estate beneficiary)
- Figures: sourced 77, derived 4, example 1
- Derived: illustration deposit $160,000 × 75% = $120,000; $120,000 × 90% = $108,000. Model: `qa/figs/2026-12-13/draft-b/model.py`
- Hero: yes. Glass sunroom on a brick Canadian house, seedlings inside, snow outside. No text.
- Unsure:
  - Ontario's current variable-contract regulation does not print 75% as a statutory minimum. CLHIA's suitability document calls 75% death and maturity benefits mandatory and says many contracts go to 100 percent. Assuris says a typical individual guarantee is 75% or 100%. The AMF describes the 75/75, 75/100 and 100/100 labels. The post does not say a statute locks every contract at 75%.
  - Section 7 of the regulation is marked revoked. The post does not say what the revoked section used to require.
  - Assuris's consumer examples apply the $100,000 or 90% test to the guarantee, not to market value above it. The sentence that the fund value will not be impacted sits in the guaranteed-withdrawal section and is quoted only there.
  - Alberta and the other provinces' Insurance Acts were not re-read.
  - No national MER is published on the pages read. The post says the AMF's "generally higher" and stops.
  - A partial-withdrawal formula is not printed as one national fraction on the AMF page, so none is supplied.

## universal-life-insurance-canada

- Title: Universal Life Insurance in Canada: How It Works and When It Makes Sense
- Family: core
- Subcategory: life-insurance
- Words before Sources: 3,841 (above the aim, for the same reason: the exempt test and section 148 are quoted rather than summarised into a rate card)
- Sources: FCAC Life insurance; Assuris How am I protected; Income Tax Regulations section 306; Income Tax Act section 148
- Figures: sourced 20, derived 2, example 3
- Derived: illustration death benefit $2,400,000 × 90% = $2,160,000. The $70,000 cash value is an example under the $100,000 floor. Model: `qa/figs/2026-12-13/draft-b/model.py`
- Hero: yes. Canadian backyard, mature maple and a younger tree, garden hose, empty wooden chair. No text, no people.
- Unsure:
  - A yearly-renewable versus level cost-of-insurance schedule is not published on the FCAC page. Insurer rate cards were not used. The post says the schedule is not published.
  - Subsection 12.2 (annual accrual on a non-exempt policy) was not retrieved as clean text. The post says so and does not quote an accrual formula. What it does quote is section 306 and the deemed disposition in subsection 148(2) when a policy last acquired after December 1, 1982 ceases to be exempt.
  - FCAC calls the death benefit a one-time tax-free payment. The Act's exclusion from "disposition" is the exempt-policy branch (and a pre-December 2, 1982 branch that the post does not treat as the rule for a new policy). Both are attributed separately.
  - Assuris cash-value and death-benefit lines are from the consumer "How am I protected" page, which names universal life. The memorandum PDF was not used for the percentages because one cash-value line in the text extract dropped the percent sign.
  - No premiums are stated.

## Checklist

`npm run build:preview` exit 0. `node scripts/content/sisters.mjs` exit 0. `npm run content:check -- --date 2026-12-13` exit 1 only on item 3 (verification status left `unverified` for the fresh checker). Item 14 manual. `npm run build` exit 0.

Overlap on the checklist: segregated funds closest to universal life at 0.8%; universal life closest to segregated funds at 0.9%.

## Inbound links added

Related lines pointing at these posts were inserted in:

- `term-vs-whole-life-insurance-canada`
- `corporate-owned-life-insurance-canada`
- `life-insurance-need-analysis-canada`
- `infinite-banking-canada`
- `annuities-canada-guide`
