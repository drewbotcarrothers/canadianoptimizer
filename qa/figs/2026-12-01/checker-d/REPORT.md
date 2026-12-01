# Independent source check — 2026-12-01 part d

Fresh check by cloud checker 2026-12-01 d. The drafter's pages and `model.py` were not used as evidence. Every source URL was opened again on December 1, 2026 (America/Toronto) with headless Chrome via Playwright. Text and a `.url` file (requested URL, final URL, HTTP status, fetch time) are under `pages/`.

| Post | Verdict |
|---|---|
| `ei-sickness-benefits-canada` | **PASS** |
| `ei-caregiving-benefits-canada` | **PASS** |

No unresolved mismatch, dead source, or unsourced number remains. Checklist item 14 is MANUAL (Lighthouse is not run by the script). Items 6 and 20 are N/A. No WARN and no FAIL.

## ei-sickness-benefits-canada

**PASS.**

Figures after the wording fixes and re-extract: **103 sourced, 16 derived, 11 example. 130/130 match** on 2026-12-01. `node scripts/content/figures.mjs check ei-sickness-benefits-canada --date 2026-12-01` PASS (log: `figures-sickness.check.txt`).

Distinct sources in the Sources list: **15**. All 15 returned HTTP 200 today. Figure `asOf` on sourced rows is 2026-12-01. The Sources list, disclaimer, and footer say December 1, 2026.

Derived rows were recomputed in `recheck.py` (not the drafter's `model.py`): 0.55 × $900 = $495; $495 × 26 = $12,870; $729 × 26 = $18,954; 90% of $900 = $810; half of $200 = $100; $495 − $100 = $395; $395 + $200 = $595; $495 − $200 = $295. All 16 derived rows match.

Example rows ($900 earnings, $200 sick pay) sit in sentences the post labels as illustrations.

Checklist: **17/20 PASS**, item 6 N/A (not a money page), item 14 MANUAL, item 20 N/A (family core). Agent checks 2a and 4a PASS. 6a recorded N/A in the brief. Words before Sources: 3,839. Closest 5-gram overlap: maternity post, 3.2%.

Hero: **PASS.** `public/images/blog/ei-sickness-benefits-canada.png` is 1024×1024, 170,652 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: empty wooden chair, folded grey blanket, mug of tea, snowy houses through the window. No text, logos, banknotes, coins, screens, or people. Topic link is being home while unwell. Tesseract is not installed, so there was no OCR pass.

### Mismatches fixed

1. **Report timing.** The after-you-apply page says you indicate hours and earnings on the report, and that you have 3 weeks from the date given for the next report. The draft said "for the week they were earned" and "three weeks from the date on the report." Narrowed to the page. No digit changed.
2. **Who may sign.** The qualify page says the illness or injury being treated must be in the practitioner's field. The draft said "condition." Narrowed.
3. **Travel.** The after-you-apply page encourages contact with Service Canada. "Ask before you go" was stronger than that. Narrowed. The treatment exception and the Absence from Canada form are on the page.
4. **90% cap attributed to the wrong page.** The Premium Reduction exception page states the default 50-cents-per-dollar rule. It does not print the 90% cap. That cap is on the working-while-on-claim page. The table cell now cites each page for what it says. The 90% figure row points at the working-while-on-claim URL. The 50-cent rows in that cell point at the exception page, which does state 50 cents.
5. **Exception-page dollar examples.** Example 1 (Samir) assumes an unpaid first week. Example 2 (Maria) pays a partial EI week in the first week of the claim. The draft said both examples assume a waiting week was served. Corrected. Neither example's dollars ($600/$330, $850/$468/$340/$298) are used.
6. **Paid medical leave accrual.** The Canada Labour Code page gives up to 10 paid days a year, but not all 10 on day 31: the first 3 days are earned after 30 days of continuous employment, then 1 further day at the start of each later month, up to 10. The draft said only "earned after 30 days." The accrual is now in the post. The new 30 and 10 rows are sourced to the leave page.
7. **Two benefit types.** The regular-benefits "while receiving" page says you cannot receive more than one type of benefit at the same time. The draft said "the same week." Aligned to the page's wording.

### Drafter flags, confirmed and left in place

- Temporary-measures page: waiting period waived for all new EI claims that start between March 30, 2025, and October 9, 2027. You may still serve it if a Supplemental Unemployment Benefit top-up makes that better. The sickness after-you-apply page still describes one unpaid week. Both are stated. A claim opened December 1, 2026 is inside the window.
- CRA table: 2026 maximum insurable earnings $68,900; 2027 maximum insurable earnings $70,800. The sickness amount page prints a 2026 weekly maximum of $729 and no 2027 weekly amount. None is calculated.
- Provincial paid-sick-day counts are not on the federal leave page. None are stated. Group long-term disability offsets are not on the sickness pages. None are stated.
- Apply page: more than 4 weeks after the last day of work may cost benefits. Stated only on this post, not copied onto caregiving.

## ei-caregiving-benefits-canada

**PASS.**

Figures: **127 sourced, 28 derived, 13 example. 168/168 match.** The sourced count is one lower than the draft, and the example count one higher, because a "15" was reclassified (below). `figures.mjs check` PASS (`figures-caregiving.check.txt`). Extracted numbers are 175 and rows are 168 because repeated value-plus-context keys collapse; missing rows: 0.

Distinct sources in the Sources list: **13**. All 13 returned HTTP 200 today. Sourced `asOf` is 2026-12-01. Sources, disclaimer, and footer say December 1, 2026.

Derived rows recomputed in `recheck.py`: the sickness products above, plus $495 × 35 = $17,325, $495 × 15 = $7,425, $729 × 35 = $25,515, $729 × 15 = $10,935, $495 × 18 = $8,910, $495 × 8 = $3,960, 16+16 = 32, 20+20 = 40, 10+10 = 20. All 28 match. The 18-and-8 split is labelled an illustration and sums to the shared 26.

Checklist: **17/20 PASS**, item 6 N/A (family vs, not a money page), item 14 MANUAL, item 20 N/A. 2a and 4a PASS. 6a N/A in the brief. Words before Sources: 3,283. Closest overlap: the sickness post, 3.7%.

Hero: **PASS.** `public/images/blog/ei-caregiving-benefits-canada.png` is 1024×1024, 148,403 bytes, JPEG data under the `.png` name, `trainedAlgorithmicMedia` present. Full-size view: two pairs of hands (an older person and a younger person) across a wooden kitchen table, teapot and two mugs. No faces, text, logos, coins, or banknotes. Hands are not warped. Topic link is caregiving. No OCR tool was installed.

### Mismatches fixed

1. **The "15" in "They can collect 20 and 15."** That 15 was logged as sourced to the caregiving overview, with a note that the adult benefit is 15 weeks. The sentence is an illustration of a split of the child's 35 weeks (20+15), not the adult cap. Reclassified as example, and the sentence now says "of the child's weeks." The adult cap of 15 remains sourced everywhere the post actually states that cap.
2. **How-much page.** "That sentence is the whole of the how-much page" is too strong. The page states 55% of earnings up to $729 a week for 2026, and it links the estimator. It does not print best-weeks steps or a family supplement. The post now says that. The $729 and 55% are unchanged.
3. **Two benefit types in one week.** The caregiving pages say each benefit has its own conditions. They do not say two types are unpaid together, and they do not say two types are paid for one week. The draft's "they do not pay two benefit types for one week" was narrowed to what those pages say.
4. **Family-member list.** The medical-professionals page says current or former foster parents, foster children, wards, and guardians. "Current or former" was missing. Added. The sentence still says the page is the full list and this sentence is not a substitute.

### Drafter flags, confirmed and left in place

- Same waiting-period waiver (March 30, 2025 through October 9, 2027) on the temporary-measures page. The caregiving after-you-apply page still describes one unpaid week, and only one caregiver serves it when people share. Both are stated. The option to serve the week is tied to a Supplemental Unemployment Benefit top-up, which is what the temporary-measures page says, not to the unregistered caregiving supplement.
- CRA 2027 maximum insurable earnings $70,800 are printed. The caregiving amount page states a weekly maximum for 2026 only ($729). No 2027 weekly maximum is stated.
- The apply page says to apply as soon as work stops or earnings are reduced, or benefits may be lost. It does not print a four-week outer limit. The post does not borrow the sickness four-week line.
- Provincial job-protection weeks are not on the federal leave page. Not stated. Federal unpaid leave on that page is 28 / 37 / 17 weeks inside 52 weeks, which is what the post uses.

## Checklist (both posts)

| # | Result | Note |
|---|---|---|
| 1–5, 7–13, 15–19 | PASS | |
| 6 | N/A | Not money pages |
| 14 | MANUAL | Lighthouse is not run by the script. The posts add no scripts or embeds beyond the template |
| 20 | N/A | Families core and vs |
| 2a, 4a | PASS | Recorded in each brief, by cloud checker 2026-12-01 d (fresh), on 2026-12-01 |
| 6a | N/A | Recorded in each brief. The script skips 6a when the page is not a money page |

`npm run build:preview` and `npm run build` both exited 0 (`build-preview.log`, `build.log`). Sister sitemaps refreshed: 1,968 URLs (`sisters.log`). `content/sisters.json` is gitignored.

## Dead links

None. All 22 URLs returned HTTP 200 with a body. Fetch times are in `pages/*.url`.

Shared pages: temporary measures, working while on claim, CRA premium rates, self-employed eligibility, Canada Labour Code leaves, Employment Insurance Act section 12.

Page-details dates on some live pages are older than today (exception page 2019-01-22, working-while-on-claim 2025-06-06, CRA premiums 2025-09-16, self-employed eligibility 2025-12-31, Act current to 2026-11-12). The figures used are on the text fetched today. Those older dates are not dead links.

## What was not verified

- Lighthouse / Core Web Vitals (checklist item 14, MANUAL).
- OCR. No Tesseract binary. Hero verdicts are from the full-size images plus the file checks.
- The extended-parental conversion on the regular-benefits page (33% weeks converted after 50 weeks at 55%). The sickness post uses that page's own word "normally" for the 50-week combined cap and does not restate the conversion. Not treated as a mismatch.
- No 2027 weekly EI maximum was published on the benefit pages read today, so none was estimated. That absence is stated in both posts.
