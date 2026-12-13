# Independent source check, 2026-12-13 part e

Checker: cloud checker 2026-12-13 e (fresh, not the drafter).
Branch: `check-2026-12-13-e` (from `draft-2026-12-13-e`). No pull request.
Posts checked: `transfer-tfsa-rrsp-between-brokerages`, `crypto-etfs-tfsa-canada`.
Pages re-read 2026-12-13 with headless Chrome (`google-chrome-stable --dump-dom`). Text and `.url` files are in `pages/`. PDFs were fetched with curl and read with `pdftotext`. `recheck.py` is this checker's own arithmetic; it does not import the drafter's `model.py`.

Canada.ca bodies loaded in Chrome (HTML from about 177 KB to 272 KB, text from about 12,000 to 76,000 characters). A later curl HEAD returned `000` and a urllib GET timed out, so those `.url` files do not contain an HTTP status code. The saved HTML is the page, not an error shell. OSC, CIPF and the Saskatchewan FCAA pages returned HTTP 200.

## transfer-tfsa-rrsp-between-brokerages

**Verdict: PASS**

Figures: 35 sourced match, 1 derived match, 19 example match (55/55). Distinct sources in the Sources list: 12.

Derived row recomputed here: 1% × 9 months (April through December inclusive) = 9%. Illustration arithmetic, also recomputed here and labelled in the post: $18,000 × 1% = $180 a month; × 9 = $1,620; a same-month withdrawal is still $180; $18,000 × 30% = $5,400. The 1% rate, the same-month rule, the absence of a $2,000 grace amount, and the 30% resident rate for an amount over $15,000 are on the CRA pages. The dollars are the post's illustration.

Checklist: 17 PASS, item 6 N/A (not a money page), item 14 MANUAL (Lighthouse not run; the post adds no scripts), item 20 N/A (family core). Agent 2a PASS, 4a PASS, 6a N/A. Script verdict: PASS (manual items open). 4,189 words before Sources. Floor for core is 2,000. The drafting aim of 2,200–3,000 was already exceeded by the sourced comparison. No padding was cut.

Hero: PASS. `public/images/blog/transfer-tfsa-rrsp-between-brokerages.png` is 1024×1024 JPEG data under the `.png` name, 146,853 bytes, with IPTC `DigitalSourceType` `trainedAlgorithmicMedia`. Full-size view: two closed laptops, a plain cardboard box and a mug on a wood table, snowy brick houses outside. No text, logos, screens, documents, banknotes, coins, or people. Tesseract is not installed; the review is visual.

### What was checked and what changed

- Form RC240 is titled Designation of an Exempt Contribution. The page says to use the current form if the survivor payment was received on or after January 1, 2026, and the December 2025 version if it was received before that date. The post does not call RC240 a transfer form. Guide RC4466 is not cited.
- Form T2033 is the direct-transfer record. The unmatured-RRSP page says the institution may use other documentation and must confirm the transfer. Cash or a cheque is reported on line 12900. Age gates match the pages: over 71 cannot transfer into an RRSP; a breakdown payment may go to an RRSP at 71 or younger, or to a RRIF if older than 71, on Form T2220, if the people are living separate and apart.
- Withholding matches the CRA table: 10% (5% in Quebec) up to $5,000, 20% (10% in Quebec) over $5,000 up to $15,000, 30% (15% in Quebec) over $15,000, and 25% for a non-resident unless a treaty reduces it. The page says Quebec also withholds provincial tax and does not print that provincial percentage. The post does not invent one. The parenthetical 5/10/15 figures are the rates the CRA page prints.
- CIPF: $1 million general (cash, margin, TFSA, FHSA), $1 million retirement (RRSP, RRIF, LIF), $1 million RESP where the client is the subscriber, 180-day claim deadline, crypto assets excluded, Quebec mutual-fund-dealer limit with a pointer to the Autorité des marchés financiers.
- CIRO `https://www.ciro.ca/office-investor/investing-basics/transferring-accounts-between-firms` returned HTTP 403 (Cloudflare) again today. It is not in Sources. The post states no day count and no fee range. The CRA transfer page says some institutions may charge a fee and prints no dollar.
- Wording narrowed: "because it was never a withdrawal" is now "because the CRA does not treat it as a withdrawal."

No unresolved figure mismatch. No dead URL in the Sources list.

## crypto-etfs-tfsa-canada

**Verdict: PASS**

Figures: 30 sourced match, 0 derived, 0 example (30/30). The drafter left 28 sourced rows. Two rows were added for facts the re-read made explicit (April 30, 2023 on the staff notice; July 16, 2025 on the Saskatchewan page). Distinct sources in the Sources list: 13.

Checklist: 17 PASS, item 6 N/A, item 14 MANUAL, item 20 N/A. Agent 2a PASS, 4a PASS, 6a N/A. Script verdict: PASS (manual items open). 4,168 words before Sources. Same length note as the transfer post: the extra length is the folio, the 2023 notice and the 2025 amendments, not filler that was safe to delete. No fund name and no fund fee is stated.

Hero: PASS. `public/images/blog/crypto-etfs-tfsa-canada.png` is 1024×1024 JPEG data under the `.png` name, 142,708 bytes, with IPTC `trainedAlgorithmicMedia`. Full-size view: an unmarked black USB-shaped device (hardware-wallet shape) on a wood desk, a closed laptop, a plant and a brick wall. No text, logos, screens, documents, banknotes, coins, or people. No OCR binary. The wallet shape next to a closed computer is the coins-versus-account subject.

### Mismatches found and how they were fixed

1. **Fund classification.** The draft said the 2023 notice treats the funds as "alternative mutual funds or conventional mutual funds." The notice says the existing funds that are structured as ETFs or conventional mutual funds are classified as alternative mutual funds. The sentence now follows that wording.
2. **Bitcoin and ether.** The draft dated "only bitcoin and ether" to the notice date and dropped the notice's "and/or". The notice's paragraph that counts the funds as of April 30, 2023 says those funds currently invest only in bitcoin and/or ether. The post now says that, and says it describes the market in the notice, not the rule after the 2025 amendments. The $2.86 billion and the count of 22 funds in that paragraph are not reprinted. New sourced row: April 30, 2023, OSC staff notice.
3. **Business income.** Folio paragraph 1.41 says an RRSP, RRIF, RDSP, FHSA or TFSA is generally taxable on business income. Paragraph 1.89 says an RRSP or RRIF is not taxable on business income from buying and selling qualified investments. Paragraph 1.94.1 says the TFSA holder is jointly and severally liable with the TFSA trust for tax on income from carrying on a business. The draft quoted the general rule and a warning. The body now includes the RRSP/RRIF carve-out and the TFSA joint liability. "A loss inside a TFSA does not come back as room" is now tied to the TFSA page: a drop in value is not a withdrawal, and the room formula adds the preceding year's withdrawals.
4. **Saskatchewan in-force date.** The OSC notice (April 17, 2025) says the amendments come into force July 16, 2025 if ministerial approvals are obtained, and that a Saskatchewan filing after July 16, 2025 would move that province's date to the filing day. The draft said it did not confirm the Saskatchewan date. The FCAA instrument page, read today, lists these crypto-asset amendments as "Effective Date: July 16, 2025. In Saskatchewan: July 16, 2025." The adopting-regulation PDF's coming-into-force section says the same July 16, 2025 date unless the filing is after that day. The post now cites the FCAA page and no longer says the date is unconfirmed. The OSC "if approvals were obtained" wording is still used for the national notice, because this check did not fetch every other province's approval. New sourced row points at the FCAA page.
5. **News-release date.** The July 6, 2023 figure in the sentence about the OSC news release was sourced to the staff notice. Both pages are dated July 6, 2023. `sourceUrl` is now the news release, which is already in Sources.

The category table matches the folio: listed ETF units and mutual fund trust units are qualified investments; cryptocurrencies such as bitcoins held directly are not; an OTC-only quote is generally not enough; a futures contract whose loss can exceed its cost is not. The 50% tax, June 30 return date, Forms RC243, RC339 and RC728, the refund conditions, and the 100% advantage tax on specified non-qualified investment income are in folio S3-F10-C1. Finance Canada's designated-exchange list includes the TSX, TSX Venture, the Canadian Securities Exchange, Cboe Canada (formerly NEO), the NYSE and Nasdaq, and says designation is not an endorsement. The capital-gain page still says half of a capital gain is included, and its 2025 worked figures use that half. CIPF's crypto answer is no for the coins, yes for cash in a member crypto account and for crypto ETF or fund units a member holds, up to the account limits, with no cover for market value.

No unresolved figure mismatch. No dead URL in the Sources list.

## Dead or blocked links

- CIRO transfer page: HTTP 403, Cloudflare. Not a Sources entry. No fee or timeline was taken from it.
- Saskatchewan Gazette PDF (`publications.saskatchewan.ca/.../126695`) failed TLS certificate verification from this environment and was not used. The FCAA HTML page (HTTP 200) and the FCAA adopting-regulation PDF (HTTP 200, text in `pages/sk-fcaa-order.txt`) are the Saskatchewan sources.
- Canada.ca: Chrome retrieved the bodies; curl did not return a status code. The pages are not empty and the claims above are in the saved text.

## What was not verified

- Checklist item 14, Lighthouse. MANUAL on both posts.
- Bright Data search was unavailable (invalid API token). The Saskatchewan pages were fetched directly after a web search pointed at the FCAA URLs.
- No OCR pass on the heroes (tesseract is not installed). The full-size images were viewed.
- Ministerial-approval records for provinces other than Saskatchewan were not fetched. The post still qualifies the OSC notice with "if approvals were obtained."

## Commands

- `node scripts/content/figures.mjs check` for both slugs, `--date 2026-12-13`: PASS. Logs: `figures-transfer.txt`, `figures-crypto.txt`.
- `npm run build:preview`: exit 0 (`build-preview.log`).
- `node scripts/content/sisters.mjs`: exit 0, 1,604 sister URLs (`sisters.log`). `content/sisters.json` is gitignored.
- `npm run content:check -- --date 2026-12-13 --out out --sisters content/sisters.json`: exit 0 (`checklist-report.md`).
- `npm run build`: exit 0 (`build.log`). `out/` and `.next/` are not committed.
