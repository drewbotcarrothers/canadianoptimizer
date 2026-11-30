# Independent re-check, 2026-11-30 part D

Checker: cloud checker 2026-11-30 d (fresh, not the drafter).
Branch: `check-2026-11-30-d`, started from `draft-2026-11-30-d` at `652c858`.
Publish date under test: 2026-11-30. Fetches were made the same morning with Playwright driving system Chrome (not the drafter's WebFetch text). Each capture is in `pages/` with a `.url` file (requested URL, final URL, HTTP status, start time, fetch time, America/Toronto).

| Post | Verdict |
|---|---|
| `rrsp-at-death-canada` | **PASS** |
| `working-while-collecting-cpp` | **PASS** |

No dead source remains. No figure row is `mismatch` or unverified. Checklist item 14 is MANUAL (Lighthouse was not run). Items 6 and 20 are N/A. Nothing else is WARN or FAIL.

## How the pages were read

All of these returned HTTP 200 on 2026-11-30. `recheck.py` then checked that the saved text still contains the thresholds the posts use.

| File | Status | What it is |
|---|---|---|
| `rc4177.txt` | 200 | CRA RC4177 |
| `rc4178.txt` | 200 | CRA RC4178 |
| `t4rsp.txt` | 200 | CRA T4RSP slip instructions |
| `rates2026.txt` | 200 | CRA 2026 federal and provincial brackets |
| `t4032on.txt` | 200 | CRA T4032-ON, effective January 1, 2026 |
| `t4127.txt` | 200 | CRA T4127 payroll formulas, 122nd edition, January 1, 2026 (confirming read; not added to the post's Sources) |
| `work.txt` | 200 | CRA CPP working beneficiaries |
| `cpprates.txt` | 200 | CRA CPP rates, maximums, exemptions |
| `cpp2.txt` | 200 | CRA CPP2 rates |
| `prb-amount.txt` | 200 | Canada.ca post-retirement benefit, how much |
| `prb-receive.txt` | 200 | Canada.ca post-retirement benefit, receiving |
| `cpp-payments.txt` | 200 | Canada.ca CPP monthly payment amounts |
| `ohp.txt` | 200 | Ontario.ca health premium (confirming read; the post cites T4032-ON) |

`python3 qa/figs/2026-11-30/checker-d/recheck.py` reproduced the bracket slices, the surtax, the health premium, and the $40,000 CPP arithmetic, and reported `PAGE NEEDLES PASS`. That script does not import the drafter's `model.py`.

## rrsp-at-death-canada — PASS

Figures after the text edit and re-extract: **125 rows, all `match` on 2026-11-30**. Sourced 75, derived 41, example 9. Five distinct source URLs, all listed under Sources and all reviewed November 30, 2026. `node scripts/content/figures.mjs check rrsp-at-death-canada --date 2026-11-30` PASS (log: `figures-check-rrsp.txt`).

The rollover rules were re-read on RC4177, RC4178, and the T4RSP instructions. They still say what the post says: deemed receipt immediately before death; RRIF successor annuitant versus the unmatured-RRSP sole-beneficiary transfer by December 31 of the following year; qualifying survivor (spouse, or a financially dependent child or grandchild, including the infirm test and the school-away-from-home sentence); annuity of not more than 18 years minus the child's age; transfer in the year or within 60 days, and by December 31 of that year if the survivor is 71; RDSP rollover in T4RSP box 28 / T4RIF box 22, Form RC4625, lifetime limit $200,000, child or grandchild only; T4RSP box 34 and box 18; T4RIF boxes 18, 16, and 24; lines 12900, 13000, and 11500; Forms T2019, T1090, and RC249; the beneficiary-does-not-pay-tax sentence; the post-death decline carryback and the case-by-case waiver. The Quebec designation sentence is on the T4RSP page only. RC4178, searched today, still does not contain it, and the post does not copy it onto a RRIF.

### Mismatches found and fixed

1. **The $300,000 Ontario example understated the bill.** It reported federal bracket tax $72,976.05 plus Ontario bracket tax $31,403.99, combined $104,380.04, and said the Ontario surtax and the Ontario health premium were left out. Both apply at this income. T4032-ON, effective January 1, 2026, says the surtax on basic provincial tax over $7,446 is 20% of the tax over $5,818 plus 36% of the tax over $7,446, and that above $200,000 of taxable income the health premium is the lesser of $900 and $750 plus 25% of the excess. Ontario.ca's health-premium page (updated November 12, 2026) says the premium is $900 when taxable income is more than $200,600, which is the same result at $300,000.

   Recomputed in `recheck.py`, with each slice and each surtax term rounded half-up to the cent:
   - Federal bracket tax stays **$72,976.05**.
   - Ontario bracket tax stays **$31,403.99**.
   - Surtax: 20% of ($31,403.99 − $5,818) = **$5,117.20**; 36% of ($31,403.99 − $7,446) = **$8,624.88**; surtax **$13,742.08**.
   - Health premium **$900**.
   - Combined **$119,022.12**.

   The surtax base on T4032 is basic provincial tax after provincial credits (worked step: line 20 is line 16 minus the credits). This example still claims no non-refundable credits, so that base is the full bracket tax. The caption, the example text, the disclaimer, and the information-gain line now say that. T4032 prints the 2026 Ontario basic personal amount as **$12,989**, and the post says a return that claims the credit for it would owe less Ontario tax and less surtax. The Ontario tax reduction is nil here: the basic amount in that test is $300, and the reduction is nil when provincial tax is more than twice the personal amounts.

2. **"Never" on the successor annuitant.** "A spouse who is successor annuitant never creates that split" was narrowed to what RC4178 says: the deceased is not treated as receiving the value at death.

3. **Source added.** T4032-ON is now in the post's Sources, because the rates page does not print the surtax or the health premium.

Bracket thresholds on the rates page match the post (federal 14% to $58,523, 20.5% to $117,045, 26% to $181,440, 29% to $258,482, 33% above; Ontario 5.05% to $53,891, 9.15% to $107,785, 11.16% to $150,000, 12.16% to $220,000, 13.16% above). Quebec brackets are still not on that page.

### Checklist — 17 PASS, 2 N/A, 1 MANUAL, 0 FAIL

| # | Result |
|---|---|
| 1–5, 7–13, 15–19 | PASS |
| 6 Evidence-first money page | N/A (family core, `money: false`) |
| 14 Core Web Vitals | MANUAL. Lighthouse was not run. The post adds no scripts or embeds beyond the template. |
| 20 Pilot gate | N/A (family core) |
| 2a, 4a | PASS, recorded in the brief |
| 6a | Recorded in the brief as pass. The script does not score 6a on a non-money page. |

Words before Sources: 3,879. Closest 5-gram overlap: `inheritance-tax-canada` 0.7%. Hub `/category/retirement/estate-legacy/` is in the first 150 words. Eight posts linked out, five link in. Byline Andrew. Ebook `/ebooks/retirement-guide/` is a live book. Rendered at `out/blog/rrsp-at-death-canada/` in both the preview build and `npm run build`.

### Hero — PASS

`public/images/blog/rrsp-at-death-canada.png`: 1024×1024, 129.2 KB, JPEG data under the `.png` name, IPTC `Iptc4xmpExt:DigitalSourceType` = `trainedAlgorithmicMedia`. Full-size view: an empty wooden chair and a white mug at a kitchen table, snow and a house outside. No text, logos, banknotes, coins, screens, or people. The scene is the empty place after a death, which is the estate subject, and it avoids a readable document. No OCR binary was installed (`tesseract` absent); the verdict is from that full-size view plus the file checks. Checklist item 13 PASS.

## working-while-collecting-cpp — PASS

Figures: **112 rows, all `match` on 2026-11-30**. Sourced 88, derived 13, example 11. Six distinct source URLs, all listed under Sources and reviewed November 30, 2026. Figures check PASS (`figures-check-cpp.txt`).

Confirmed on today's pages, for 2026:

- YMPE **$74,600**, basic exemption **$3,500**, maximum contributory earnings **$71,100**, employee/employer rate **5.95%**, employee maximum **$4,230.45**, self-employed maximum **$8,460.90**. The 2027 row on the same table is a different rate (5.75%) and was not used.
- YAMPE / additional ceiling **$85,000**, CPP2 rate **4%**, employee maximum **$416**, self-employed maximum **$832**.
- Post-retirement benefit at age 65: maximum **$54.69**, average for new beneficiaries in July 2026 **$26.25**, on both the how-much page and the payment-amounts page. The payment-amounts page says those maximums are for benefits beginning in January 2026 and that maximums rise monthly with the enhancement. Later months are not printed, and the post does not invent them.
- CPT30: election only at 65 or older and under 70; employee gives the form to every employer and sends the original to the CRA; a form given in June 2026 takes effect July 1, 2026; cannot revoke in the same calendar year (the page's 2025-election example); self-employed filers do not use CPT30; an election that begins in 2025 must be filed by June 15, 2027. The post keeps that 2025 start year and does not invent a 2026 filing deadline.
- Receiving page: paid monthly, automatically added effective January 1, first payment usually early April with January through April, does not decrease if the cost of living falls, no contributions after age 70.

Derived, from `recheck.py` only: ($40,000 − $3,500) × 5.95% = **$2,171.75**; both shares **$4,343.50**; $2,171.75 / $4,230.45 = **51.34%**; $85,000 − $74,600 = **$10,400**; 4% of that is the published **$416**. The $40,000, and ages 62, 63, 64, and 69, are labelled examples or illustrations. The post does not turn the 51.34% into a benefit.

### Mismatches found and fixed

1. **"You cannot sign it before the day after you turn 65" and "you cannot backdate it."** The working-beneficiaries page does not say that. It says you cannot elect to stop until you are at least 65, and that an employee election takes effect on the first day of the month after the employer receives the form. For a self-employed person the earliest month is the month they turn 65. The sentence now follows that wording.
2. **"Proof of age and proof that a pension is in pay."** That requirement is not on the working-beneficiaries page read today. The sentence was removed rather than left unsourced.
3. **"Working does not shrink the pension you have already started."** The page does not say that in those words. It now says the page adds contributions on top of a pension already in pay and does not describe a reduction.
4. **"You do not apply" / "you do not file a second application."** Narrowed to the receiving page's own words: the benefit is automatically added, and that page does not describe a separate application.
5. **Wrong page for the $54.69 and $26.25.** A paragraph had "both that page and the payment-amounts table" where "that page" was the receiving page. The receiving page does not print those dollars. The sentence now names the how-much page and the payment-amounts table, which do.
6. **Figure `sourceUrl`s that pointed at a page that did not state that meaning.** After re-extract, rows were re-stamped so that: the age-65 label on the maximum cites the how-much page or the payment-amounts table; "after 70" cites the receiving page; "age on January 1" cites the how-much page; "effective January 1" cites the receiving page; contribution ages 60, 65, and 70 cite the working-beneficiaries page.

### Checklist — 17 PASS, 2 N/A, 1 MANUAL, 0 FAIL

Same pattern as the RRSP post. Item 6 N/A, item 14 MANUAL (Lighthouse not run; no extra scripts), item 20 N/A. Items 2a and 4a PASS in the brief. Item 6a is recorded there as pass and is not scored, because this is not a money page.

Words before Sources: 2,816. Closest overlap: `how-much-cpp-will-i-get` 1.5%. Hub `/category/retirement/cpp-oas-timing/` is in the first 150 words. Six posts linked out, five link in. Byline Andrew. Same live Retirement Guide. Rendered at `out/blog/working-while-collecting-cpp/`.

### Hero — PASS

`public/images/blog/working-while-collecting-cpp.png`: 1024×1024, 136.2 KB, same IPTC digital-source metadata. Full-size view: a person in their sixties stocking a shelf in a bright shop, plain apron, no logos or readable labels. Face and both hands look natural. No banknotes or coins. The subject is someone still working. No OCR binary was available. Checklist item 13 PASS.

## Builds

- `npm ci` then `npm run build:preview`: exit 0 (`build-preview.log`). Both posts are in `out/blog/<slug>/`.
- `node scripts/content/sisters.mjs`: exit 0, 1,967 sister URLs (`sisters.log`). `content/sisters.json` is gitignored and was not committed.
- `npm run content:check -- --date 2026-11-30 --out out --sisters content/sisters.json --report qa/figs/2026-11-30/checker-d/checklist-report.md`: exit 0.
- `npm run build`: exit 0 (`build.log`). The machine date was Monday, November 30, 2026, so the normal build includes these posts. `out/` and `.next/` were not committed.

## What was not verified, or was left labelled on purpose

- Lighthouse (checklist item 14). Not run.
- No `tesseract` binary, so the hero check is the full-size image view plus the file metadata the checklist already measures.
- The federal basic personal amount was read on T4127 (maximum $16,452 when net income is at or under $181,440; $14,829 when net income is at least $258,482) and was not put into the example. The example says every non-refundable credit, including the basic personal amount, is left out, and it prints the Ontario amount that would change the surtax. A real final return that claims those credits would be lower than $119,022.12. That is stated in the table caption and the example.
- QPP contribution rates and any QPP post-retirement dollar were not on the pages read. The CPP post says they are not published there and does not invent them.
- The payment-amounts page does not print a February or December 2026 post-retirement maximum. The post does not estimate one.
- Service Canada does not print the post-retirement benefit produced by $40,000 of earnings. The post does not derive one.
