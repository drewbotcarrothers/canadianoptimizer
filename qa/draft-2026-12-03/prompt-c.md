You are a DRAFTER for the Canadian Optimizer (canadianoptimizer.com) daily new-post batch dated **2026-12-03** (today, Thursday December 3, 2026, America/Toronto). A separate, fresh agent will source-check your work afterwards, so be honest and precise: every number you write will be re-opened against its source.

REPO / BRANCHES
- Start from branch `batch-2026-12-03` (already contains the empty part files and the posts.ts wiring; the combined `batch-2026-12-03.ts` already spreads all five parts, do not edit it). Create and push a NEW branch `draft-2026-12-03-c`. Commit often (at least after each post). Do NOT push to batch-2026-12-03 or main, do NOT open a PR, do NOT merge anything.
- Register your posts ONLY in `src/data/nov2026/batch-2026-12-03-c.ts` (export `batch20261203CPosts`). Do not edit `batch-2026-12-03.ts`, `src/lib/site.ts` (the orchestrator bumps BLOG_HERO_VERSION) or other parts' files.
- Do not commit `out/` or `.next/`.

READ FIRST (in the repo): `CONTENT-QA.md` (procedure + the 20-item checklist), `BLOG-POST-GUIDE.md`, `BLOG-IMAGE-GUIDE.md`, `EBOOKS.md`, `src/data/offers.ts`, `src/data/taxonomy.ts`. Model your files closely on the best recent government/tax posts, which already passed the full checklist and a fresh source check:
- `src/data/nov2026/p-canada-workers-benefit-guide.ts`, `p-why-did-my-ccb-change.ts`, `p-change-tax-return-refile-t1-adj.ts`, `p-cra-my-account-guide.ts` (and their `content/briefs/*.json` and `content/figures/*.json`), the 2026-11-30 batch (`src/data/nov2026/batch-2026-11-30-*.ts`, e.g. `p-cra-notice-of-objection.ts`, `p-maternity-parental-benefits-standard-vs-extended.ts`, which passed a fresh source check), plus `src/data/nov2026/batch-2026-11-26.ts`, the 2026-12-02 batch (`src/data/nov2026/batch-2026-12-02-*.ts`, e.g. `p-child-disability-benefit-canada.ts`, `p-ontario-trillium-benefit-guide.ts`, `p-cpp-pension-sharing-spouses-canada.ts`) and `src/data/nov2026/types.ts` (`batchPost`, `batchFooter`).
- Use `const D = '2026-12-03';` so the post `date` and `updated` are 2026-12-03 (today; the site's scheduled-post support publishes it on the first deploy on/after that date).

EVERY POST MUST
1. Be long, detailed and genuinely useful (aim ~2,200–3,000 words before Sources; above the family minimum in `scripts/content/checklist.mjs` FAMILY_MIN_WORDS), no padding, Canadian English (en-CA: -our, -re, cheque, etc.), plain direct prose.
2. Answer first: a 35–75 word direct-answer paragraph right after the hook; every question H2 and FAQ answer opens with the answer.
3. Carry a visible information-gain element (`<p class="did-you-know" data-info-gain>` or callout with `data-info-gain`, ≥40 chars) matching the brief's `infoGain` (our own worked Canadian example/table/calculation from official figures; never invented experience).
4. Use ONLY figures you have personally read TODAY on official/primary sources (canada.ca / CRA / ESDC / Service Canada, Justice Laws, Finance Canada, provincial government pages, the CRA's own forms/guides PDFs). Never invent or estimate a rate, limit, amount or date; if the publisher hasn't printed it, write "not published". Every sourced number sits in a sentence that links the source, and the Sources list repeats each source with "reviewed December 3, 2026". Examples (illustration households, amounts) must be clearly labelled as examples on the page and in the disclaimer. Save the text of each page you used under `qa/figs/2026-12-03/draft-c/pages/` (`<name>.txt` + `<name>.url` with URL, HTTP status, fetch time). canada.ca can return an empty body to curl: use Playwright/headless Chrome or another normal fetch; never fabricate page text.
5. No invented quotes, tests, experience, statistics or "reviewed by" claims; no first-person experience claims. Byline "Andrew" only (the batchPost helper handles it; never a surname, designation or employer).
6. Link the subcategory hub (`/category/<cat>/<sub>/`) in the first 150 words; link 4–9 relevant LIVE posts on the site (check slugs exist in `src/data/posts.ts` and aren't future-dated); no broken internal links. Then add a `<p><strong>Related:</strong> ...</p>` line linking your post into at least 3 (ideally 4–5) relevant live sibling posts (same pattern as the 2026-11-29 batch: insert just before the post's `<div class="article-footer">`), so the post has ≥3 inbound links.
7. Update `src/data/taxonomy.ts` HUB_CONTENT for your hub(s): add your slug(s) to `startHere` and, where useful, one decision question.
8. End with the matching ebook CTA for a LIVE book (as in the model posts; e.g. `/ebooks/tax-guide/`, `/ebooks/government-benefits-guide/`, `/ebooks/retirement-guide/` — confirm the slug in `src/data/ebooks.ts`/EBOOKS.md and §8.2 mapping; use the same CTA markup and price text the model posts use).
9. No affiliate offers / `data-offer` markers (none of these topics has an approved offer in `src/data/offers.ts`).
10. Not-advice disclaimer; tax pages name the tax year and link the CRA. Natural title ≤75 chars matching the target query, slug lowercase without a year (use the slug given below unless it fails item 9).
11. Clone rule: a different answer/dataset from the existing live posts in the same hub (read them first) and very low text overlap (the checklist's 5-gram overlap must be well under 30%; aim < 5%). Don't copy sister-site text.

PER POST FILES
- `content/briefs/<slug>.json` (copy `content/briefs/_template.json`; family, category, subcategory, targetQuery, secondaryQueries, infoGain, money:false, offers:[], ebook, publishDate "2026-12-03"; leave agentChecks for the checker, or record your own with by:"drafter c" — the checker re-records them).
- `src/data/nov2026/p-<slug>.ts` and register it in your part's batch file.
- Figures: `npm run content:figures -- extract <slug>`, then classify EVERY row in `content/figures/<slug>.json` as sourced (sourceUrl that itself states that value for that same entity/meaning, sourceName, asOf "2026-12-03"), derived (derivedFrom row ids or formula in verify.note) or example. Do NOT stamp `verify` as match yourself: the fresh checker does that. Write your own arithmetic model for derived numbers in `qa/figs/2026-12-03/draft-c/model.py`.
- Hero image `public/images/blog/<slug>.png`: if you have an image-generation tool, generate one per post following BLOG-IMAGE-GUIDE.md §5 prompt formula (realistic documentary photo, literal subject, Canadian setting, bright natural light, NO text/lettering/logos/screens with text/documents with text, NO banknotes, no coins unless clearly Canadian, no real people; vary composition from neighbours). Save the raw under `qa/draft-2026-12-03/heroes/raw/<slug>.png`, then make the final: 1024×1024, JPEG-compressed data saved under the .png name, < 380 KB, with IPTC DigitalSourceType trainedAlgorithmicMedia XMP inserted after the JFIF APP0 (Python/PIL, see the snippet below). Look at every image yourself at full size and redo any with text, fake lettering, warped hands/faces, or a weak topic link. Give real alt text naming the topic. If you have NO image tool, say so in your final message and leave the hero out (the orchestrator will add it).
  ```python
  import io; from PIL import Image
  XMP=b'<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/" Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"/></rdf:RDF></x:xmpmeta>'
  im=Image.open(raw).convert('RGB').resize((1024,1024),Image.LANCZOS)
  for q in (85,82,78,74,70):
      bio=io.BytesIO(); im.save(bio,'JPEG',quality=q,optimize=True); b=bio.getvalue()
      if len(b)<380000: break
  l=int.from_bytes(b[4:6],'big'); pos=4+l; seg=b'http://ns.adobe.com/xap/1.0/\x00'+XMP
  b=b[:pos]+b'\xff\xe1'+(len(seg)+2).to_bytes(2,'big')+seg+b[pos:]; open(out,'wb').write(b)
  ```

BEFORE YOU FINISH
- `npm ci` if needed, `npm run build:preview`, `node scripts/content/sisters.mjs` (if network allows), `npm run content:check -- --date 2026-12-03 --out out --sisters content/sisters.json --report qa/figs/2026-12-03/draft-c/checklist-report.md`. Everything except item 3 (figures not yet verified by the checker), item 14 (Lighthouse MANUAL) and N/A items must PASS; fix any FAIL. Then `npm run build` must pass. Save logs in `qa/figs/2026-12-03/draft-c/`.
- Write `qa/figs/2026-12-03/draft-c/NOTES.md`: per post: slug, title, family, subcategory, word count, sources list, figures counts (sourced/derived/example), anything you were unsure of, and hero description.
- If a topic turns out to be unverifiable or a near-duplicate of a live post, drop it rather than ship something weak, and say why.
- Please finish within about 1 hour 15 minutes. Final message: per-post summary (slug, title, words, sources, figure counts, hero yes/no) and anything open.


EXTRA RULES FOR THIS BATCH
- Inventory check: the live site has ~325 posts (live list: https://canadianoptimizer.com/sitemap.xml; repo `src/data/posts.ts`). Before drafting, read every live post in your hub(s) that touches your topic and make your post the deep single-topic page they can link to, with a different answer/dataset. Add a link from the most relevant of them to your post (the Related line).
- Overlap with Andrew's sister sites (Canadian Credit Card Finder, Saving Optimizer, etc.) on TOPIC is fine; only copied or near-copied TEXT matters (checklist item 15 similarity).
- Tax/benefit-year clarity: name the year or benefit period for every amount (2025 tax year vs 2026 amounts; July 2026–June 2027 benefit year). If the publisher has already published 2026/2027 indexed amounts, give them with the year named; never guess.
- Use the slugs given under YOUR POSTS below; if a slug collides with a live slug, stop and pick a close variant and say so.
- The Dec 2 batch (`src/data/nov2026/p-child-disability-benefit-canada.ts`, `p-cpp-pension-sharing-spouses-canada.ts`) passed a fresh source check; use it as a model too.

YOUR POSTS
Ebook: government-benefits-guide for the Employment Insurance and Seniors posts (confirm in EBOOKS.md; for the Retirement hub co-link use retirement-guide only if the model posts do).
Hub(s): Government Benefits › Employment Insurance (`/category/government-benefits/employment-insurance/`, subcategory `employment-insurance`) and Government Benefits › Seniors, CPP & OAS (`/category/government-benefits/seniors-cpp-oas/`, subcategory `seniors-cpp-oas`)
1. `ei-premiums-maximum-insurable-earnings-canada` — "EI Premiums: 2027 Rate, Maximum Insurable Earnings and What You Pay" (family core; target query "ei premiums 2027"). The EI premium rate, the maximum insurable earnings and the maximum employee premium for 2026 and, ONLY if CRA/Canada.ca has already published them, 2027 (with the year named; if 2027 is not yet published, say 'not published' and do not estimate), employer 1.4x multiple, Quebec's reduced rate, self-employed opt-in. Info gain: a labelled table of annual premium at example incomes up to the maximum, computed from the published rate. Hub EI. Link employment-insurance-benefits-canada, canada-tax-money-changes, contribution-limits, ei-self-employed-canada.
2. `cpp-contributions-employees-self-employed-canada` — "CPP Contributions: Rates, YMPE and What You Pay as an Employee or Self-Employed" (family core; target query "cpp contributions 2026 2027"). CPP base and CPP2 contribution rates, YMPE and YAMPE, basic exemption, maximum contributions for 2026 and (only if published) 2027, self-employed pay both halves, and the deduction for the enhanced portion. Info gain: a labelled table of annual CPP and CPP2 contributions at example incomes, computed from the published rates and ceilings. Hub Seniors, CPP & OAS. Link cpp-when-to-take-canada, how-much-cpp-will-i-get, self-employed-tax-guide, canada-tax-money-changes.

Note on same-day sibling slugs in this batch (other drafters write them in parallel on separate branches): they are NOT live and not in your branch, so do NOT link to them from your post (the orchestrator adds cross-links after merge). Only link slugs that exist in your branch.
If a figure the brief mentions cannot be verified today on an official page, remove it, say 'not published' or drop the post and report why; never estimate.
