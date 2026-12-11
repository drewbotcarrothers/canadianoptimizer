# Independent re-check, 2026-12-11 part A

Checker: cloud checker 2026-12-11 b (fresh, not the drafter). Sources opened 2026-12-11. Branch `check-2026-12-11-a`. Posts registered in `src/data/nov2026/batch-2026-12-11-a.ts`: `basic-personal-amount-canada`, `quebec-abatement-canada`. These are tax posts. The ebook CTA is the live Tax Guide (`/ebooks/tax-guide/`), which is the book `src/data/ebooks.ts` assigns to taxes.

Fetched pages, HTTP status, and fetch time are in `pages/*.url`. Canada.ca and Justice Laws HTML was read with headless Chrome (Playwright). PDFs and CSVs were fetched from a loaded canada.ca page because direct curl timed out with 0 bytes; `pdftotext` was used on the PDFs. No source text was invented.

A guessed HTML path for the 2027 guide (`…/t4127-jan/t4127-jan-payroll-deductions-formulas.html`) returned **404**. The edition page does not link that path. It links `t4127-01-27e.pdf`, which returned **200**. The posts cite the PDF, not the 404.

## basic-personal-amount-canada — PASS

| | |
|---|---|
| Sourced rows | 209, all match |
| Derived rows | 5, all match |
| Example rows | 6, all match |
| Distinct source URLs on sourced rows | 25 |
| Sources listed on the post | 28, each "reviewed December 11, 2026" |
| Dead cited links | none |
| Hero | PASS |
| Checklist | 17 PASS, item 6 N/A, item 14 MANUAL, item 20 N/A. No WARN. No FAIL. |

Hero `public/images/blog/basic-personal-amount-canada.png`: 1024×1024, 167 KB, JPEG data in the `.png` name, IPTC `trainedAlgorithmicMedia` present. A blank notebook, mug and pencil in a Canadian winter kitchen. No text, logos, coins, banknotes, screens, or people.

### Mismatches fixed

1. **Section 118(1.1) had the enhancement backwards.** The statute sets the grind factor to nil when income is at or below the first dollar in paragraph 117(2)(d) (the 29% threshold), so the enhancement is not reduced there. The enhancement is fully ground down when that factor reaches 1 at paragraph 117(2)(e) (the 33% threshold). The draft said the enhancement itself was nil at the lower threshold. The sentence now follows the statute. No dollar on the page changed.

2. **"Income up to $181,440 is still in the 26% band"** could be read as taxing that whole income at 26%. The 2026 rates page taxes only the slice from $117,045.01 to $181,440 at 26%. The sentence now says the 26% band ends at $181,440.

3. **"Between $181,440 and $258,482 the amount shrinks"** includes the exact $181,440 point, where subsection 118(1.1) still leaves the grind factor at nil. Narrowed to above $181,440 and below $258,482. Those two dollars are the indexation chart's 2026 thresholds.

4. **"A person with income below the claim still files"** is stronger than line 30000. Narrowed to "may still file." The same paragraph now ties "cannot by itself produce a refund" to the page's "non-refundable tax credit" wording.

5. **Newfoundland and Labrador was left as an unresolved tie.** The July 1, 2026 T4127 HTML guide says that on April 29, 2026 the province announced an increase from $11,188 to $13,094 effective January 1, 2026, and that $15,000 is a prorated payroll amount for the last six months because a lower amount applied for the first six months. Employers with a pre-July TD1NL do not need a new form to use the prorated amount. The post now says that. It does not average $13,094 and $15,000. The guide URL was added to Sources.

6. **"If enacted as proposed" was attributed to the 2027 edition landing page.** That page does not say it. The 124th-edition PDF does: changes recently announced which, if enacted as proposed, would be effective January 1, 2027. The PDF also says the 2027 Newfoundland and Labrador basic personal amount is $15,000 plus indexation, resulting in $15,495, and that British Columbia paused indexation of brackets and non-refundable credits at 2026 levels for 2027 to 2030, except the renter's tax credit. The 2027 CSV footnote says Saskatchewan's $21,411 basic amount is increased by $500 on top of indexing. Those claims now cite the PDF or the CSV. The PDF was added to Sources.

7. **"The index says the series stops"** is not what the TD1 index says. It simply does not list a Quebec form. The sentence now says that.

Derived rows were recomputed in `recheck.py` (not the drafter's `model.py`): 14% of $14,829 is $2,076.06; 5.05% of $12,989 is $655.9445, which is $655.94 to the cent. Both match.

## quebec-abatement-canada — PASS

| | |
|---|---|
| Sourced rows | 93, all match |
| Derived rows | 16, all match |
| Example rows | 1, all match |
| Distinct source URLs on sourced rows | 12 |
| Sources listed on the post | 14, each "reviewed December 11, 2026" |
| Dead cited links | none |
| Hero | PASS |
| Checklist | 17 PASS, item 6 N/A, item 14 MANUAL, item 20 N/A. No WARN. No FAIL. |

Hero `public/images/blog/quebec-abatement-canada.png`: 1024×1024, 248 KB, same IPTC metadata. A wooden chair and wool blanket on a snowy stone-apartment balcony. No text, signs, logos, coins, banknotes, or people.

### Mismatches fixed

1. **The French 3% was cited to the English consolidation.** The English section 120 page prints 3% and does not say what the French text prints. The French consolidation (`section-120.html` on the French site), current to 2026-11-29, prints « 3 % ». That row now points at the French page, and the French URL is in Sources.

2. **The same "edition page" attribution for "if enacted as proposed."** Re-pointed to the 2027 PDF, which is the document that prints the sentence. The PDF URL is in Sources.

3. **The hook said Quebec residents do not pay the same federal tax.** Narrowed to "can pay less federal tax," because the abatement depends on the tests on line 44000 and on T2203, not on residence alone.

4. **The welcome tax was described as calculated from the price, the deed or the assessment.** None of the fetched pages say that. The sentence now calls it a municipal transfer duty on a property purchase in Quebec and still points at the welcome-tax guide.

The 16.5% on T2203 Part 2 (2025), the 0.165 abatement cells on the July 1, 2026 and 2027 payroll tables, and the 3% in subsection 120(2) were all on the pages read today. They were not averaged. Subsection 120(2) does not use the word Quebec. Subsection 120(1) and the Outside Canada payroll cell are 48%, which is the surtax, not the abatement. Line 44000 still uses December 31, 2025 and prints no percentage. The form page's current PDF set is the 2025 set; previous-year links run through 1987.

Derived illustration, recomputed independently: 14% of $58,523 is $8,193.22; minus the claim-code K1 of $2,303.28 is $5,889.94; 16.5% of that is $971.8401, or $971.84 to the cent; $5,889.94 minus $971.84 is $4,918.10. The $58,523, the 14% rate, the $2,303.28 and the 16.5% are the sourced inputs. The $80,000 / $260,000 incomes on the other post, and the 100% Quebec allocation here, are labelled illustrations.

## Checklist

`npm run content:check -- --date 2026-12-11 --out out --sisters content/sisters.json` after `npm run build:preview`. Sister fetch: `node scripts/content/sisters.mjs` (1,852 URLs). `npm run build` exited 0. Logs: `build-preview.log`, `build.log`, `checklist.log`, `checklist-report.md`, `figures-check.log`, `sisters.log`.

Item 14 is MANUAL because this script does not run Lighthouse. The posts add no scripts. Items 6 and 20 are N/A (not money pages; family `core`). No WARN.

## Not verified, and left as the sources left them

- Lighthouse / Core Web Vitals (checklist item 14).
- Revenu Québec's own rates page. The draft notes said that fetch failed. These posts do not print a Quebec basic personal amount or a Revenu Québec form number. The CRA rates page, read today, still says to refer to Revenu Québec and does not give the provincial brackets.
- The two TCP defaults inside the July payroll guide ($13,094 in one formula block and $15,000 in another) were not rewritten into a second rule. The What's New paragraph is the text the posts now follow.
