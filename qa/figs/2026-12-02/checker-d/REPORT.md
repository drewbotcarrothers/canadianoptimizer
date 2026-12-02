# Independent source check, 2026-12-02 part D

Checker: cloud checker 2026-12-02 d (fresh, not the drafter).
Pages re-read with headless Chrome (Playwright) on December 2, 2026, America/Toronto. Fetch log: `pages/*.url` (URL, final URL, HTTP status, start and fetch time). Text: `pages/*.txt`.

Every listed source returned HTTP 200 with a full document. No dead links.

## child-disability-benefit-canada — PASS

Figures: 102 rows. Sourced 87, all match. Derived 15, all match. Example 0.
Distinct sources in the Sources list: 4, all live today (child disability benefit page, July 2026–June 2027 guideline table, guide T4114, Form T2201). Figure rows cite the first three. T2201 is the form page the prose uses; it has no dollar figure.

Checklist: 17 PASS, item 6 N/A (not a money page), item 20 N/A (family core), item 14 MANUAL (Lighthouse not run; the post adds no scripts). Script verdict: PASS (manual items open). 2a, 4a and 6a recorded in the brief. Answer is 63 words (checklist band 35–75). Style-guide band of 40–60 is exceeded by 3 words.

Hero: PASS. `public/images/blog/child-disability-benefit-canada.png`, 1024×1024, 178,017 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: an empty wheelchair with a blanket, a child’s shoes, a winter kitchen. No people, text, logos, screens, documents, banknotes or coins. No OCR binary was installed.

Reviewed line on the Sources list says December 2, 2026. Sourced rows have `asOf` 2026-12-02.

### Mismatches fixed

- Shared custody said the CRA “will not use some other split” and “will not pay the full amount to one parent.” Guide T4114 states a 50% split and says a parent who was paid 100% only because the other parent did not apply may have to repay 50%. The absolute wording was narrowed to that.
- The $100,000 walkthrough said the unrounded year and twelve times the table’s monthly amount “differ by a fraction of a cent.” They differ by $0.104 ($2,931.104 versus $2,931.00). The sentence now says that. $0.104 is a derived row.
- One figure value was `$20,` because the extractor ate the comma after `$20`. The comma was removed from the sentence.

### Confirmed, not changed

- July 2026 to June 2027 maximum $3,480 ($290.00 a month), reduction above $82,847 at 3.2% (one child) or 5.7% (two or more). Same figures on the benefit page and in guide T4114.
- Guideline-table monthly amounts the post uses ($290.00, $580.00, $870.00, $244.25, $498.52, $124.25, $284.77, $0.00, $47.27) match the table. Annual column is those amounts times 12, recomputed here.
- The table prints `$17.591` at $185,000 for one child. The formula cut off at the cent is $17.59 (exact monthly quotient $17.592). That row is not used. The rows the post does use match the cent truncation.
- “Automatically” is the CRA’s own word for a child already on the Canada child benefit whose T2201 is approved, and for the current benefit year plus the two previous ones.

### Length

3,465 words before Sources. The 2,000–3,000 aim is exceeded. The extra length is the reduction walkthrough, the guideline table and the custody and payment rules, not a second program. It was not cut.

## ontario-trillium-benefit-guide — PASS

Figures: 258 rows. Sourced 207, all match. Derived 4, all match. Example 47, all match. Example inputs and steps were recomputed from the 2026 single and single-senior sheets and the sales-tax formula (renter $603.92 + $259.84 = $863.76, $71.98 a month; senior with no grant $1,488 + $259.84 = $1,747.84, $145.65 a month as half-up rounding of $145.6533).
Distinct sources in the Sources list: 9, all live today.

Checklist: 17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. Script verdict: PASS (manual items open). 2a, 4a and 6a recorded in the brief. Answer is 71 words (checklist band 35–75). Style-guide band of 40–60 is exceeded.

Hero: PASS. `public/images/blog/ontario-trillium-benefit-guide.png`, 1024×1024, 234,296 bytes, JPEG under the `.png` name, `trainedAlgorithmicMedia` present. Full-size view: a red-brick house, porch light, hydro meter, snow cleared along the walk. No readable text, logos, banknotes, coins or people. No OCR binary was installed.

Reviewed line says December 2, 2026. Sourced rows have `asOf` 2026-12-02.

### Mismatches fixed

- ontario.ca states $1,307 for ages 18 to 64 and $1,488 at 65 or older, with no December 31 date. The CRA 2026 sheet index assigns the senior worksheets, including the single-senior sheet whose components reach $1,488, to someone who was 64 or older on December 31, 2025. The post now says those are two published age tests for the same ceilings: a person who was 64 on December 31, 2025 turns 65 during 2026 and is on the senior sheet even if they are not yet 65 when the July 2026 payment starts. Someone under 64 on that date uses the non-senior sheet ($1,307). The worked example follows the CRA sheet.
- The senior example already assumed no Ontario senior homeowners’ property tax grant, and the page already said the married sheet is not walked through. That is now also in the example paragraph. The CRA Ontario page states a grant maximum of $500 for 2010 and later years. The sheet does not print that maximum. The $500 in the example is the grant maximum, and the example does not apply the grant step. It is not the $500 payment-choice line.
- The 2026 lump-sum line is $500 on ontario.ca and on the CRA questions and answers (over $500 can be delayed to June 10, 2027; $500 or less is one payment, usually in July). It is not $360. The seniors’ threshold page does print $360, as the maximum credit for payments based on the 2023 return, which this post does not use.
- Trailing commas the extractor had swallowed (`$500,`, `$290,`, `$36,309,` and the rest) were taken out of the sentences so the logged values are the amounts.
- The hook said the notice “does not always” show which credit did the work. No source says that. The sentence was removed.
- “The federal payment that replaced” the GST/HST credit was narrowed to what these pages say: ontario.ca says the sales tax credit does not affect GST/HST credit payments, and the CRA Ontario page lists booklet RC4210, Canada Groceries and Essentials Benefit.
- The delayed-payment choice now follows the questions and answers: only when the return is first filed, by December 31, 2026 if the 2025 return is not yet filed, and not available later for this year’s payments if it was forgotten. A missed Form ON-BEN can be requested in My Account or by Form T1-ADJ or a letter, which is what that answer says.

### Confirmed, not changed

- 2026 benefit year is July 2026 to June 2027, from the 2025 return. OEPTC components on the questions and answers: $290 energy plus $1,017 or $1,198 property tax. Single sheet: 20% of rent, 10% capped at $944 plus $73, income subtraction $29,047 at 2%. Senior sheet: 10% capped at $581 plus $617, subtraction $36,309 at 2%. Those sums ($1,017 and $1,198) were recomputed.
- OSTC from the 2025 return: $378, 4% over $29,047 (single, no children) or $36,309 (couple or single parent). Seniors’ family threshold $37,273. Prior benefit year on the same page: $371, $28,506, $35,632.
- NOEC: $189 single with no children, $290 for couples and single parents, then 1% over $50,833 or $65,356.
- The single calculation sheet’s payment sentence says “2025 Ontario trillium benefit payment” issued July 10, 2026. The senior sheet and the OEPTC questions and answers say the 2026 payment starts July 10, 2026. The post uses the 2026 wording.

### Length

3,962 words before Sources. Past the 2,000–3,000 aim. The extra length is the two calculation sheets and the two labelled households. It was not cut.

## Could not verify

- Item 14, Lighthouse. Not run. Both posts add no scripts.
- OCR. `tesseract` is not installed. Heroes were viewed at full size.
- No other source was unreachable.
