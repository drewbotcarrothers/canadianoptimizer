import { batchFooter, batchPost } from './types';

const D = '2026-12-31';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on December 31, 2026. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with the CRA or the provincial program office, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
Low-income Ontario seniors who receive federal Old Age Security (OAS) and the Guaranteed Income Supplement (GIS) can qualify automatically for an extra tax-free provincial top-up through the Ontario Guaranteed Annual Income System (GAINS). This guide breaks down the 2026–27 monthly rates, private income ceilings and payment schedule, and sits inside our <a href="/category/government-benefits/provincial-programs/">provincial and territorial benefits hub</a>.
</div>

<p>For the July 1, 2026 to June 30, 2027 benefit year, Ontario GAINS pays up to $92 per month ($1,104 per year) to eligible low-income Ontario seniors aged 65 or older who receive federal OAS and GIS. Single seniors qualify with annual private income up to $4,416, and senior couples qualify with combined private income up to $8,832. Payments are tax-free and issued automatically on or about the 25th of each month.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>Maximum Ontario GAINS for the 2026–27 benefit year (July 1, 2026 to June 30, 2027) is $92 per month ($1,104 per year) for an eligible senior with no private income in 2025.</li>
<li>Annual private income limits are $4,416 for a single senior and $8,832 for a senior couple where both spouses receive OAS and GIS.</li>
<li>Under Ontario's official October–December 2026 single-pensioner rate table, every $24 step of annual private income ($2/month) reduces GAINS by $0.50/month while federal GIS drops by $1.00/month — a 75% combined clawback.</li>
<li>There is no separate GAINS application: filing your personal income tax return by April 30 each year (or submitting a GIS application to Service Canada) triggers automatic assessment.</li>
<li>GAINS payments are non-taxable and are deposited or mailed on or about the 25th day of each month.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: Combines Ontario's 2026–27 GAINS maximum ($92/month) and private income caps ($4,416 single, $8,832 couple) with Ontario's official October–December 2026 rate-table CSV to show why every $24 of annual private income cuts GAINS by $0.50/month and GIS by $1.00/month — a 75% combined reduction.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-is-ontario-gains-and-how-much-does-it-pay-in-2026-27">What is Ontario GAINS and how much does it pay in 2026–27?</a></li>
<li><a href="#who-qualifies-for-ontario-gains">Who qualifies for Ontario GAINS?</a></li>
<li><a href="#what-counts-as-private-income-for-gains">What counts as "private income" for GAINS?</a></li>
<li><a href="#how-the-gains-rate-table-and-75-combined-gis-gains-clawback-work">How the GAINS rate table and 75% combined GIS + GAINS clawback work</a></li>
<li><a href="#couples-age-65-74-vs-75-and-special-household-tables">Couples, age 65–74 vs 75+, and special household tables</a></li>
<li><a href="#how-to-receive-gains-payment-dates-and-direct-deposit">How to receive GAINS, payment dates, and direct deposit</a></li>
<li><a href="#how-ontario-gains-compares-to-bc-and-alberta-senior-supplements">How Ontario GAINS compares to BC and Alberta senior supplements</a></li>
</ul>
</nav>

<h2 id="what-is-ontario-gains-and-how-much-does-it-pay-in-2026-27">What is Ontario GAINS and how much does it pay in 2026–27?</h2>

<p>The Ontario Guaranteed Annual Income System (GAINS) is a monthly, non-taxable provincial payment that tops up the income of Ontario's lowest-income seniors. According to the <a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">Government of Ontario GAINS page</a>, eligible seniors can receive up to <strong>$92 per month</strong> — or <strong>$1,104 per year</strong> — for the <strong>2026 benefit year</strong>, which runs from <strong>July 1, 2026 to June 30, 2027</strong>. Seniors who had no private income in the 2025 tax year receive the full $92 monthly maximum.</p>

<p>GAINS is paid on top of the federal Old Age Security (OAS) pension and the Guaranteed Income Supplement (GIS) administered by Employment and Social Development Canada (<a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">Ontario GAINS</a>). Because GAINS is non-taxable, it does not add to your taxable income on your T1 return, does not reduce your federal GIS entitlement, and does not affect your eligibility for the <a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit</a> or the federal Canada Groceries and Essentials Benefit.</p>

<p>Unlike many provincial credits that pay a single flat amount to everyone below a threshold, GAINS is a strict income-tested top-up. Ontario publishes eight separate rate tables on the <a href="https://www.ontario.ca/data/guaranteed-annual-income-system-benefit-rates">Ontario Data Catalogue GAINS dataset</a> — four household categories for seniors aged 65 to 74, and four matching categories for seniors aged 75 and older (reflecting the permanent 10% federal OAS increase at age 75 described on <a href="https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html">Canada.ca OAS payment amounts</a>).</p>

<table>
<caption>Ontario GAINS 2026–27 key parameters (Government of Ontario)</caption>
<thead><tr><th>Program parameter</th><th>2026–27 rule or figure</th></tr></thead>
<tbody>
<tr><td>Benefit year</td><td>July 1, 2026 to June 30, 2027</td></tr>
<tr><td>Maximum monthly GAINS payment</td><td>$92.00 per month ($1,104.00 per year)</td></tr>
<tr><td>Single senior annual private income ceiling</td><td>Up to $4,416 (based on 2025 private income)</td></tr>
<tr><td>Senior couple annual private income ceiling (both OAS/GIS)</td><td>Up to $8,832 combined (based on 2025 private income)</td></tr>
<tr><td>Tax treatment</td><td>Non-taxable</td></tr>
<tr><td>Payment date</td><td>On or about the 25th day of each month</td></tr>
<tr><td>Application required</td><td>None (automatic via annual tax return and GIS status)</td></tr>
</tbody>
</table>

<h2 id="who-qualifies-for-ontario-gains">Who qualifies for Ontario GAINS?</h2>

<p>Eligibility for Ontario GAINS combines age, federal pension status, residency, and private income rules. Under the <a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">Government of Ontario GAINS eligibility criteria</a>, you qualify if you meet every one of the following conditions:</p>

<ul>
<li><strong>Age:</strong> You are <strong>65 years or older</strong>.</li>
<li><strong>Canadian residency:</strong> You have been a Canadian resident for <strong>10 years or more</strong>.</li>
<li><strong>Ontario residency:</strong> You have lived in Ontario for the <strong>past 12 months</strong>, or for a <strong>total of 20 years</strong> since turning age 18.</li>
<li><strong>Federal benefits:</strong> You currently receive both the federal <strong>OAS pension</strong> and <strong>GIS payments</strong>.</li>
<li><strong>Private income ceiling:</strong> Your annual private income is up to <strong>$4,416</strong> if you are a single senior, or up to <strong>$8,832</strong> if you are a senior couple where both spouses receive OAS and GIS. Different private income limits apply when a senior's spouse is under age 65 or is not eligible to receive OAS (<a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">Ontario GAINS</a>).</li>
</ul>

<p>Notice two eligibility traps that catch new retirees off guard. First, you must actually be receiving both OAS and GIS. If you chose to defer your OAS past age 65 to collect the 0.6% monthly deferral enhancement, you cannot receive GIS or GAINS during the deferral years. Second, the Ontario residency rule requires either 12 consecutive months in Ontario immediately before payment or 20 cumulative years in Ontario after age 18 — so a senior who recently moved to Ontario from another province after spending their working life outside Ontario must wait 12 months before GAINS begins.</p>

<h2 id="what-counts-as-private-income-for-gains">What counts as "private income" for GAINS?</h2>

<p>Understanding the definition of private income is the single most important step in estimating your GAINS cheque. As the <a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">Government of Ontario GAINS guide</a> explains, private income includes money from a <strong>workplace pension</strong>, the <strong>Canada Pension Plan (CPP)</strong>, <strong>bank interest</strong>, and other taxable personal income reported on your tax return — essentially your income other than OAS, GIS, and GAINS itself.</p>

<p>Because CPP counts as private income for both GIS and GAINS, even a modest CPP retirement pension eliminates GAINS for a single senior. A single senior receiving $400 per month from CPP ($4,800 per year) is already above the <strong>$4,416</strong> annual private income ceiling, which brings their GAINS payment to $0 even though they still qualify for a partial federal GIS payment.</p>

<p>On the other hand, withdrawals from a <strong>Tax-Free Savings Account (TFSA)</strong> are not taxable income and do not appear on your T1 return, so TFSA withdrawals do not count as private income for either GIS or GAINS. For seniors who expect to qualify for GIS and GAINS in retirement, holding emergency cash and personal savings in a TFSA rather than an RRSP, RRIF, or taxable savings account prevents interest and withdrawals from eroding both federal and provincial monthly supplements.</p>

<h2 id="how-the-gains-rate-table-and-75-combined-gis-gains-clawback-work">How the GAINS rate table and 75% combined GIS + GAINS clawback work</h2>

<p>Most guides stop at the $92 headline maximum and the $4,416 ceiling, without showing how fast the benefit actually drops as private income rises. Inspecting the official <a href="https://data.ontario.ca/dataset/9ae4eb3f-8b65-47f5-98be-57f536db9ac7/resource/da73823d-57c1-4596-bba0-c2666bf0ce74/download/gains_rate_tables_75_oct_1_to_dec_31_2026-single-en.csv">Ontario Data Catalogue GAINS rate table CSV for single pensioners aged 75+ (October 1 to December 31, 2026)</a> reveals the exact step-down mechanics.</p>

<p>In that official table for October–December 2026, a single Ontario senior aged 75 or older with <strong>$0 to $23.99</strong> in annual private income receives <strong>$838.75/month</strong> in OAS, <strong>$1,138.90/month</strong> in GIS, and <strong>$92.00/month</strong> in GAINS, for a guaranteed monthly total of <strong>$2,069.65</strong> (before counting the up to $1.99/month of private income in that first bracket).</p>

<p>Every time annual private income crosses another <strong>$24.00</strong> threshold ($2.00 per month), two reductions happen at the exact same time:</p>

<ol>
<li><strong>Ontario GAINS drops by $0.50 per month</strong> ($6.00 per year), which is a <strong>25% clawback</strong> on each $24 annual step.</li>
<li><strong>Federal GIS drops by $1.00 per month</strong> ($12.00 per year), which is a <strong>50% clawback</strong> on each $24 annual step.</li>
</ol>

<p>Together, each <strong>$24.00</strong> of additional annual private income ($2.00/month) reduces combined monthly benefits by <strong>$1.50/month</strong> ($18.00/year). That leaves the senior with only <strong>$0.50 per month</strong> ($6.00/year) in net additional spending power — an effective <strong>75% combined benefit clawback rate</strong> on the first $4,416 of private income!</p>

<table>
<caption>Official Ontario GAINS step-down for a single senior aged 75+ (Oct–Dec 2026 CSV)</caption>
<thead><tr><th>Annual private income range</th><th>Monthly private income</th><th>Monthly OAS</th><th>Monthly GIS</th><th>Monthly GAINS</th><th>Combined monthly floor (OAS + GIS + GAINS)</th></tr></thead>
<tbody>
<tr><td>$0.00 – $23.99</td><td>$0.00 – $1.99</td><td>$838.75</td><td>$1,138.90</td><td>$92.00</td><td>$2,069.65</td></tr>
<tr><td>$24.00 – $47.99</td><td>$2.00 – $3.99</td><td>$838.75</td><td>$1,137.90</td><td>$91.50</td><td>$2,068.15</td></tr>
<tr><td>$48.00 – $71.99</td><td>$4.00 – $5.99</td><td>$838.75</td><td>$1,136.90</td><td>$91.00</td><td>$2,066.65</td></tr>
<tr><td>$96.00 – $119.99</td><td>$8.00 – $9.99</td><td>$838.75</td><td>$1,134.90</td><td>$90.00</td><td>$2,063.65</td></tr>
<tr><td>$144.00 – $167.99</td><td>$12.00 – $13.99</td><td>$838.75</td><td>$1,132.90</td><td>$89.00</td><td>$2,060.65</td></tr>
<tr><td>$192.00 – $215.99</td><td>$16.00 – $17.99</td><td>$838.75</td><td>$1,130.90</td><td>$88.00</td><td>$2,057.65</td></tr>
</tbody>
</table>

<p>You can also verify the $4,416 ceiling directly from the math: $92.00 divided by $0.50 per step equals <strong>184 steps</strong>, and 184 steps multiplied by $24.00 per step equals <strong>$4,416.00</strong>. Once annual private income reaches $4,416, all $92.00 of monthly GAINS has been clawed back to $0.</p>

<div class="example-box">
<strong>Example: Illustration — How $2,400 of RRIF income affects a single Ontario senior aged 75+</strong>
<p>Suppose an illustrative single Ontario senior aged 75+ receives full OAS ($838.75/month) and full GIS ($1,138.90/month) and withdraws $2,400 per year ($200/month) from a small RRIF, with no other private income. This is an illustration built from Ontario's official October–December 2026 rate-table step formula ($0.50 GAINS and $1.00 GIS reduction per $24 of annual private income):</p>
<div class="example-calculation"><div class="line"><span>Annual private income steps ($2,400 ÷ $24)</span><span>100 steps</span></div>
<div class="line"><span>Monthly GAINS reduction (100 × $0.50)</span><span>−$50.00/month (GAINS drops from $92.00 to $42.00)</span></div>
<div class="line"><span>Monthly GIS reduction (100 × $1.00)</span><span>−$100.00/month (GIS drops from $1,138.90 to $1,038.90)</span></div>
<div class="line"><span>Gross monthly RRIF withdrawal</span><span>+$200.00/month</span></div>
<div class="line"><span>Net monthly cash gain after GIS + GAINS clawback</span><span>+$50.00/month ($600/year kept out of $2,400)</span></div></div>
<p>By contrast, if that same illustrative senior held the savings inside a TFSA instead of a RRIF and withdrew $200/month tax-free, private income would stay at $0, preserving the full $92.00/month GAINS and full $1,138.90/month GIS — a net difference of $150/month ($1,800/year).</p>
</div>

<h2 id="couples-age-65-74-vs-75-and-special-household-tables">Couples, age 65–74 vs 75+, and special household tables</h2>

<p>Ontario publishes separate GAINS rate tables for eight household configurations on <a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">ontario.ca</a>:</p>

<ul>
<li><strong>Single pensioner</strong> (ages 65–74, and ages 75+)</li>
<li><strong>Married, both pensioners</strong> (ages 65–74, and ages 75+)</li>
<li><strong>Married, one pensioner</strong> (where the spouse is not eligible for OAS or Allowance)</li>
<li><strong>Married pensioner, spouse aged 60–64</strong> (where the younger spouse may qualify for the federal Allowance under <a href="https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html">Canada.ca OAS benefits</a>)</li>
</ul>

<p>For a senior couple where both partners are 65 or older and both receive OAS and GIS, the combined annual private income limit doubles to <strong>$8,832</strong> (<a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">Ontario GAINS</a>), and each eligible spouse can receive up to <strong>$92 per month</strong> ($184 per month combined, or <strong>$2,208 per year</strong> for the couple). Because Ontario's tables are indexed to inflation each July, the maximum monthly payment and income thresholds are recalculated for every July 1 to June 30 benefit year.</p>

<p>Note that the permanent <strong>10% OAS increase at age 75</strong> (introduced in July 2022, per <a href="https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html">Canada.ca OAS payments</a>) raises the senior's OAS line item and total guaranteed monthly floor, but it does <strong>not</strong> reduce the $92 GAINS maximum. In other words, turning 75 increases a low-income Ontario senior's total monthly income without triggering a provincial clawback.</p>

<h2 id="how-to-receive-gains-payment-dates-and-direct-deposit">How to receive GAINS, payment dates, and direct deposit</h2>

<p>You do <strong>not</strong> submit a separate application to the Province of Ontario for GAINS. According to <a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">Ontario GAINS</a>, if you currently receive OAS and GIS, your GAINS entitlement is calculated automatically using information shared by Employment and Social Development Canada (Service Canada) and your annual personal income tax and benefit return filed with the Canada Revenue Agency (CRA).</p>

<p>To keep your payments running without interruption:</p>

<ol>
<li><strong>File your T1 income tax return every year by April 30</strong>, even if you have zero income to report. Late filing delays the July 1 benefit-year renewal for both GIS and GAINS.</li>
<li><strong>Apply for GIS with Service Canada</strong> if you are not yet registered, because GAINS cannot start until GIS is active (<a href="https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/benefit-amount.html">Canada.ca GIS</a>).</li>
<li><strong>Report marital status or residency changes promptly.</strong> Your GAINS payment can change mid-year if your private income, marital status, or province of residence changes (<a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">Ontario GAINS</a>).</li>
</ol>

<p>Monthly GAINS payments are issued on or about the <strong>25th day of each month</strong>, running from July through June of the following year. Seniors can set up direct deposit with the Ontario Ministry of Finance so monthly payments arrive straight in their bank account rather than by mailed cheque.</p>

<div class="warning-box"><p><strong>Common mistakes:</strong> Filing your tax return late — or drawing even a few thousand dollars from an RRSP/RRIF without checking the GIS and GAINS clawback — can cut or pause your monthly top-up. Always file by April 30 even with $0 income, and compare RRIF vs TFSA withdrawals before taking lump sums.</p></div>

<h2 id="how-ontario-gains-compares-to-bc-and-alberta-senior-supplements">How Ontario GAINS compares to BC and Alberta senior supplements</h2>

<p>Ontario is not the only province that tops up federal OAS and GIS, but the design differs sharply across Canada. As detailed in our guides to the <a href="/blog/bc-senior-supplement-guide/">BC Senior's Supplement</a> and the <a href="/blog/alberta-seniors-benefit-guide/">Alberta Seniors Benefit</a>:</p>

<ul>
<li><strong>Ontario GAINS</strong> pays up to <strong>$92/month</strong> ($1,104/year) for a single senior, with a strict <strong>$4,416</strong> private income cutoff and automatic enrolment through GIS.</li>
<li><strong>BC Senior's Supplement</strong> pays up to <strong>$99.30/month</strong> for a single senior (or $110.25/month each for a couple both on OAS/GIS) automatically through GIS.</li>
<li><strong>Alberta Seniors Benefit</strong> pays much higher maximums (up to $3,946/year single or $5,918/year couple for homeowners/renters) and reaches much higher income thresholds ($32,690 single, $53,800 couple), but requires a separate provincial application.</li>
</ul>

<p>Because every province uses its own residency rule, moving across provincial borders in retirement changes which supplement you receive and when it starts. Ontario seniors who also own their home or pay rent should check the <a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit</a> and the Ontario Senior Homeowners' Property Tax Grant (up to $500/year, administered by the CRA per <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">Canada.ca Ontario programs</a>) alongside GAINS.</p>

<h2>Frequently asked questions</h2>

<h3>Do I have to apply separately for Ontario GAINS?</h3>

<p>No. According to the <a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">Government of Ontario</a>, if you receive federal OAS and GIS, you are automatically assessed for GAINS using Service Canada data and your annual income tax return. You simply need to file your tax return every year by April 30, even if you have no income to report.</p>

<h3>Is Ontario GAINS taxable income?</h3>

<p>No. GAINS payments are non-taxable and do not need to be reported as taxable income on your T1 return. They do not reduce your federal GIS or affect your eligibility for the Canada Groceries and Essentials Benefit or Ontario Trillium Benefit.</p>

<h3>Does CPP count against my Ontario GAINS payment?</h3>

<p>Yes. Ontario counts the Canada Pension Plan (CPP), workplace pensions, bank interest, and RRSP/RRIF withdrawals as private income (<a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">Ontario GAINS</a>). For a single senior, once total annual private income reaches $4,416, the GAINS payment drops to $0.</p>

<h3>When are Ontario GAINS payments issued each month?</h3>

<p>GAINS payments are issued on or about the 25th day of each month during the July 1 to June 30 benefit year (<a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">Ontario GAINS</a>).</p>

<h3>Can I get Ontario GAINS if I defer my OAS past age 65?</h3>

<p>No. Receiving both the federal OAS pension and GIS is a mandatory condition for GAINS (<a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">Ontario GAINS</a>). If you delay starting OAS past 65, you cannot collect GIS or GAINS until your OAS and GIS payments begin.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors">Government of Ontario — Guaranteed Annual Income System (GAINS) payments for seniors</a>, reviewed December 31, 2026</li>
<li><a href="https://www.ontario.ca/data/guaranteed-annual-income-system-benefit-rates">Ontario Data Catalogue — Guaranteed Annual Income System (GAINS) benefit rates</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html">Government of Canada — Old Age Security payment amounts</a>, reviewed December 31, 2026</li>
<li><a href="https://data.ontario.ca/dataset/9ae4eb3f-8b65-47f5-98be-57f536db9ac7/resource/da73823d-57c1-4596-bba0-c2666bf0ce74/download/gains_rate_tables_75_oct_1_to_dec_31_2026-single-en.csv">Ontario Data Catalogue — GAINS rate table for single pensioners 75+ (October–December 2026)</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/benefit-amount.html">Government of Canada — Guaranteed Income Supplement: How much you could receive</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">Canada Revenue Agency — Province of Ontario provincial and territorial programs</a>, reviewed December 31, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit: OEPTC, NOEC and Sales Tax Credit Explained</a></li>
<li><a href="/blog/provincial-benefits-programs-canada/">Provincial Benefits: A Map of Tests, Not a Directory</a></li>
<li><a href="/blog/oas-gis-clawback-canada/">OAS Clawback and GIS in Canada</a></li>
<li><a href="/blog/bc-senior-supplement-guide/">BC Senior's Supplement: 2026 Rates, Eligibility and Payments</a></li>
<li><a href="/blog/alberta-seniors-benefit-guide/">Alberta Seniors Benefit: 2026–27 Thresholds, Rates and Formula</a></li>
<li><a href="/blog/saskatchewan-low-income-tax-credit-guide/">Saskatchewan Low-Income Tax Credit: 2026–27 Amounts &amp; Dates</a></li>
<li><a href="/blog/nova-scotia-affordable-living-tax-credit-guide/">Nova Scotia Affordable Living Tax Credit: 2026–27 Amounts</a></li>
</ul>

<div class="cta-section">
<p><strong>Mapping federal and provincial senior benefits in Ontario?</strong></p>
<p>The Canadian Government Benefits Guide walks through federal and provincial credits, senior supplements, clawbacks and filing rules across Canada. $29 CAD.</p>
<a href="/ebooks/government-benefits-guide/" class="cta-button">Get the Canadian Government Benefits Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const ontarioGuaranteedAnnualIncomeSystemGainsPost = batchPost({
  date: D,
  category: "Government Benefits",
  categorySlug: "government-benefits",
  subcategory: "provincial-programs",
  slug: "ontario-guaranteed-annual-income-system-gains",
  title: "Ontario GAINS: 2026–27 Rates, Income Limits and GIS Clawback",
  excerpt: "Ontario GAINS pays up to $92/month ($1,104/year) for 2026–27 to low-income Ontario seniors on OAS and GIS. Full rates, $4,416/$8,832 income limits and clawback math.",
  content,
});
