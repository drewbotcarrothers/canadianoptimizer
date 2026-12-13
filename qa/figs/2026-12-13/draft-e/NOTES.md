# Draft E notes, 2026-12-13

Hub used for both posts: Investing → `accounts-asset-location` (`/category/investing/accounts-asset-location/`). There is no subcategory slug `accounts/registered-accounts`. That hub is the one whose intro is which account to open and which investment belongs where. Tax mechanics are linked to the Taxes hubs rather than filed there. Ebook CTA is `/ebooks/investing-guide/` ($29 CAD), the price in `src/data/ebooks.ts`.

Checklist (`qa/figs/2026-12-13/draft-e/checklist-report.md`): every item PASS except item 3 (figures left unverified for the fresh checker), item 14 (Lighthouse, MANUAL), and N/A items 6 and 20. `npm run build` exited 0 (`build.log`). Preview build was the `out/` the checklist read.

CIRO's investor page on transferring accounts between firms (`https://www.ciro.ca/office-investor/investing-basics/transferring-accounts-between-firms`) returned a Cloudflare bot-check to headless Chrome on December 13, 2026 (`pages/ciro-transfer.txt`, HTTP 403 from curl). No day count and no fee range is stated. Bright Data scrape was unavailable (invalid API token). Brokerage fee schedules were not quoted.

Form RC240 is not the TFSA-to-TFSA transfer form. The CRA page titles it Designation of an Exempt Contribution, for a survivor payment. A qualifying transfer is defined separately and is requested from the receiving institution. The post says that explicitly.

Guide RC4466 is marked cancelled on Canada.ca and was not used as a current source.

Word counts are above the 2,200–3,000 aim (about 4,100–4,200 before Sources). Overlap with the nearest post is about 1%. The length is the two-account comparison, the form distinction, CIPF, and, for the crypto post, the 2023 staff notice plus the July 16, 2025 amendments.

## transfer-tfsa-rrsp-between-brokerages

- Title: How to Transfer a TFSA or RRSP Between Brokerages Without Tax Trouble
- Family: core. Subcategory: accounts-asset-location.
- Words before Sources: 4,185.
- Sources: CRA TFSA transfer, TFSA definitions, TFSA excess examples, What is a TFSA, Form RC240, Form T2033, property from an unmatured RRSP, RRSP transferring overview, making withdrawals, tax rates on withdrawals, CIPF about coverage, CIPF FAQ. All reviewed December 13, 2026.
- Figures: 35 sourced, 1 derived (9% = 1% × 9 months, April through December), 19 example. `verify.status` left unverified. Arithmetic in `model.py` (monthly $180, nine months $1,620, same-month $180, RRSP withholding illustration $5,400 = 30% of $18,000).
- Unsure: CIRO timeline and any national transfer fee, as above. Quebec provincial RRSP withholding is extra on top of the parenthetical federal rates; the CRA page does not print the provincial percentage, and the post does not invent one.
- Hero: yes. Two closed laptops and a plain cardboard box on a kitchen table, snowy brick houses through the window. No text.

## crypto-etfs-tfsa-canada

- Title: Crypto ETFs in a TFSA or RRSP: What's Allowed and What to Watch
- Family: core. Subcategory: accounts-asset-location.
- Words before Sources: 4,075.
- Sources: CRA folio S3-F10-C1, Finance Canada designated stock exchanges, CRA crypto-asset income page, CRA crypto-asset obligations page, What is a TFSA, TFSA issuer taxes, RRSP making withdrawals, OSC copy of CSA Staff Notice 81-336 (July 6, 2023), OSC news release the same day, OSC copy of the April 17, 2025 NI 81-102 crypto amendments, CIPF about coverage, CIPF FAQ. All reviewed December 13, 2026.
- Figures: 28 sourced, 0 derived, 0 example. The information gain is a category table, not a dollar illustration. `verify.status` left unverified.
- Unsure: Saskatchewan in-force date. The OSC notice says the amendments come into force July 16, 2025 if ministerial approvals are obtained, and that a later Saskatchewan filing would move that province's date to the filing day. This draft does not confirm the Saskatchewan filing. The July 6, 2023 notice's "bitcoin and ether only" sentence is dated as the market then, not as the rule after the 2025 amendments. No fund names or fees.
- Hero: yes. Unmarked black USB-shaped device on a sunlit wood desk, closed laptop and plant behind it, brick wall. No text, no logos.
