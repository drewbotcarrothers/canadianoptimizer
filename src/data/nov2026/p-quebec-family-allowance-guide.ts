import { batchFooter, batchPost } from './types';

const D = '2026-12-31';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on December 31, 2026. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with the CRA or the provincial program office, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
Unlike every other province in Canada, Quebec pays a universal Family Allowance (Allocation famille) through Retraite Québec that never drops to zero — even high-income Quebec families still receive a guaranteed annual minimum per child. This guide breaks down Retraite Québec's 2026 payment tables, the $127 school-supplies supplement and the $241/month Supplement for Handicapped Children, and sits inside our <a href="/category/government-benefits/family-child/">family and child benefits hub</a>.
</div>

<p>In 2026, Quebec's tax-free Family Allowance (Allocation famille) administered by Retraite Québec pays up to $3,006 per child for two-parent families (family income $59,000 or less) and up to $4,061 for a single-parent family with one child (income $43,000 or less). Even high-income families keep a guaranteed minimum ($1,196 for one child in a two-parent home, $1,617 for a single parent), plus $127 per child aged 4–16 for school supplies.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>For two-parent families in 2026, Quebec Family Allowance pays a maximum of $3,006 per child (income $59,000 or less) — scaling linearly to $6,012 for 2 children and $9,018 for 3 children — and never drops below the universal floor ($1,196 for 1 child).</li>
<li>For single-parent families in 2026, the maximum is $4,061 for 1 child ($7,067 for 2 children, $10,073 for 3 children) at family income $43,000 or less, with a universal floor of $1,617 for 1 child ($2,813 for 2 children, $4,009 for 3 children).</li>
<li>The Supplement for the Purchase of School Supplies pays $127 per child for the 2026–2027 school year for every Family Allowance child aged 4 to 16 on September 30, regardless of family income.</li>
<li>The Supplement for Handicapped Children pays $241 per month ($2,892/year) in 2026 for each eligible child, regardless of family income or condition, with an additional tier for children requiring exceptional care.</li>
<li>Quebec Family Allowance is administered separately by Retraite Québec (not the CRA) and stacks 100% on top of the federal Canada Child Benefit.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: Combines Retraite Québec's 2026 single-parent ($4,061 max / $1,617 min for 1 child) and two-parent ($3,006 max / $1,196 min for 1 child) Family Allowance tables with the $127 school-supplies supplement and $241/month Supplement for Handicapped Children.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-is-the-quebec-family-allowance-allocation-famille-and-how-much-does-it-pay-in-2026">What is the Quebec Family Allowance (Allocation famille) and how much does it pay in 2026?</a></li>
<li><a href="#2026-quebec-family-allowance-tables-two-parent-vs-single-parent-families">2026 Quebec Family Allowance tables: two-parent vs single-parent families</a></li>
<li><a href="#the-127-supplement-for-the-purchase-of-school-supplies-2026-2027">The $127 Supplement for the Purchase of School Supplies (2026–2027)</a></li>
<li><a href="#the-241-month-supplement-for-handicapped-children-and-exceptional-care-tier">The $241/month Supplement for Handicapped Children and Exceptional Care tier</a></li>
<li><a href="#how-to-enrol-payment-frequency-and-reporting-changes">How to enrol, payment frequency, and reporting changes</a></li>
<li><a href="#how-quebec-s-4-reduction-rate-interacts-with-rrsps-and-childcare-deductions">How Quebec's 4% reduction rate interacts with RRSPs and childcare deductions</a></li>
<li><a href="#shared-custody-marital-status-changes-and-moving-to-or-from-quebec">Shared custody, marital status changes, and moving to or from Quebec</a></li>
<li><a href="#stacking-quebec-family-allowance-with-federal-and-quebec-credits">Stacking Quebec Family Allowance with federal and Quebec credits</a></li>
</ul>
</nav>

<h2 id="what-is-the-quebec-family-allowance-allocation-famille-and-how-much-does-it-pay-in-2026">What is the Quebec Family Allowance (Allocation famille) and how much does it pay in 2026?</h2>

<p>The <strong>Family Allowance</strong> (*Allocation famille*) is Quebec's provincial child benefit, administered directly by <strong>Retraite Québec</strong> rather than the Canada Revenue Agency (<a href="https://www.retraitequebec.gouv.qc.ca/en/programs/family-allowance-measure">Retraite Québec Family Allowance</a>). It pays tax-free financial assistance to every eligible Quebec family raising a dependent child under <strong>age 18</strong> who lives with them, stacking completely on top of the federal <a href="/blog/canada-child-benefit-optimization-canada/">Canada Child Benefit (CCB)</a>.</p>

<p>What sets Quebec apart from Ontario, BC, Alberta, and the Atlantic provinces is its <strong>universal guaranteed minimum</strong>. In provinces like Ontario or Nova Scotia, provincial child benefits phase out completely to $0 once family income crosses roughly $34,000–$50,000. In Quebec, the Family Allowance reduces gradually at <strong>4% of family income</strong> above the threshold, but stops reducing once it hits a generous universal floor — meaning even a two-parent Quebec household earning $250,000 still receives <strong>$1,196 per child</strong> every year (<a href="https://www.retraitequebec.gouv.qc.ca/en/citizens/children/amounts-family-allowance-payments-based-family-income">Retraite Québec Payment Amounts</a>).</p>

<h2 id="2026-quebec-family-allowance-tables-two-parent-vs-single-parent-families">2026 Quebec Family Allowance tables: two-parent vs single-parent families</h2>

<p>Using the official <a href="https://www.retraitequebec.gouv.qc.ca/en/citizens/children/amounts-family-allowance-payments-based-family-income">Retraite Québec Amounts of Family Allowance Payments table</a>, here is how annual 2026 payments scale across family income and household size for both <strong>two-parent</strong> and <strong>single-parent</strong> families.</p>

<table>
<caption>Quebec Family Allowance — Two-parent family annual amounts (Retraite Québec)</caption>
<thead><tr><th>Family income</th><th>1 child</th><th>2 children</th><th>3 children</th><th>4 children</th></tr></thead>
<tbody>
<tr><td>$59,000 or less (maximum)</td><td>$3,006</td><td>$6,012</td><td>$9,018</td><td>$12,024</td></tr>
<tr><td>$60,000</td><td>$2,981</td><td>$5,987</td><td>$8,993</td><td>$11,999</td></tr>
<tr><td>$70,000</td><td>$2,581</td><td>$5,587</td><td>$8,593</td><td>$11,599</td></tr>
<tr><td>$80,000</td><td>$2,181</td><td>$5,187</td><td>$8,193</td><td>$11,199</td></tr>
<tr><td>$90,000</td><td>$1,781</td><td>$4,787</td><td>$7,793</td><td>$10,799</td></tr>
<tr><td>$100,000</td><td>$1,381</td><td>$4,387</td><td>$7,393</td><td>$10,399</td></tr>
<tr><td>$105,000</td><td>$1,196 (floor)</td><td>$4,187</td><td>$7,193</td><td>$10,199</td></tr>
<tr><td>$120,000</td><td>$1,196</td><td>$3,587</td><td>$6,593</td><td>$9,599</td></tr>
</tbody>
</table>

<table>
<caption>Quebec Family Allowance — Single-parent family annual amounts (Retraite Québec)</caption>
<thead><tr><th>Family income</th><th>1 child</th><th>2 children</th><th>3 children</th><th>4 children</th></tr></thead>
<tbody>
<tr><td>$43,000 or less (maximum)</td><td>$4,061</td><td>$7,067</td><td>$10,073</td><td>$13,079</td></tr>
<tr><td>$50,000</td><td>$3,792</td><td>$6,798</td><td>$9,804</td><td>$12,810</td></tr>
<tr><td>$60,000</td><td>$3,392</td><td>$6,398</td><td>$9,404</td><td>$12,410</td></tr>
<tr><td>$80,000</td><td>$2,592</td><td>$5,598</td><td>$8,604</td><td>$11,610</td></tr>
<tr><td>$100,000</td><td>$1,792</td><td>$4,798</td><td>$7,804</td><td>$10,810</td></tr>
<tr><td>$105,000</td><td>$1,617 (floor)</td><td>$4,598</td><td>$7,604</td><td>$10,610</td></tr>
<tr><td>$150,000</td><td>$1,617</td><td>$2,813 (floor)</td><td>$5,804</td><td>$8,810</td></tr>
<tr><td>$200,000</td><td>$1,617</td><td>$2,813</td><td>$4,009 (floor)</td><td>$6,810</td></tr>
<tr><td>$250,000</td><td>$1,617</td><td>$2,813</td><td>$4,009</td><td>$5,205 (floor)</td></tr>
</tbody>
</table>

<p>Notice the remarkably clean arithmetic in Retraite Québec's tables (<a href="https://www.retraitequebec.gouv.qc.ca/en/citizens/children/amounts-family-allowance-payments-based-family-income">Retraite Québec Amounts</a>):</p>

<ul>
<li>Every additional child adds <strong>$3,006/year</strong> to the maximum benefit ($3,006 → $6,012 → $9,018 → $12,024 for two-parent families; $4,061 → $7,067 → $10,073 → $13,079 for single-parent families).</li>
<li>Single-parent households receive a <strong>$1,055/year</strong> single-parent supplement on top of the per-child base ($4,061 − $3,006 = $1,055) at the maximum, and <strong>$421/year</strong> at the universal floor ($1,617 − $1,196 = $421).</li>
<li>Between the maximum and the floor, every <strong>$10,000</strong> increase in family income reduces the annual Family Allowance by <strong>$400</strong> (<strong>4%</strong> reduction rate) — regardless of how many children you have!</li>
</ul>

<div class="example-box">
<strong>Example: Illustration — Two-parent Quebec family with two children earning $80,000</strong>
<p>Suppose an illustrative two-parent Quebec family has two children aged 6 and 9 and a combined family income of $80,000. Using Retraite Québec's official 2026 payment table and school-supplies supplement:</p>
<div class="example-calculation"><div class="line"><span>Annual Quebec Family Allowance (2 children at $80,000 income)</span><span>$5,187.00/year ($432.25/month equivalent)</span></div>
<div class="line"><span>Supplement for the Purchase of School Supplies (2 children aged 4–16 × $127)</span><span>$254.00/year</span></div>
<div class="line"><span>Total provincial tax-free family support from Retraite Québec</span><span>$5,441.00/year</span></div></div>
<p>Notice that this $5,441 arrives completely on top of the federal Canada Child Benefit, which is paid separately by the CRA.</p>
</div>

<h2 id="the-127-supplement-for-the-purchase-of-school-supplies-2026-2027">The $127 Supplement for the Purchase of School Supplies (2026–2027)</h2>

<p>Every summer, Retraite Québec automatically pays an extra tax-free lump sum called the <strong>Supplement for the Purchase of School Supplies</strong> to Family Allowance beneficiaries whose children are aged <strong>4 to 16 on September 30</strong> (<a href="https://www.retraitequebec.gouv.qc.ca/en/programs/family-allowance-measure">Retraite Québec Family Allowance</a>).</p>

<p>For the <strong>2026–2027 school year</strong>, the official amount is <strong>$127 per eligible child</strong> (<a href="https://www.retraitequebec.gouv.qc.ca/en/programs/family-allowance-measure">Retraite Québec</a>). Crucially, this supplement is <strong>not income-tested</strong>: every Family Allowance recipient with an eligible child aged 4 to 16 receives the full $127 per child regardless of family income, with no separate application required.</p>

<h2 id="the-241-month-supplement-for-handicapped-children-and-exceptional-care-tier">The $241/month Supplement for Handicapped Children and Exceptional Care tier</h2>

<p>Retraite Québec also administers two tax-free disability supplements on top of the regular Family Allowance (<a href="https://www.retraitequebec.gouv.qc.ca/en/programs/family-allowance-measure">Retraite Québec Family Allowance</a>):</p>

<ol>
<li><strong>Supplement for Handicapped Children:</strong> Paid to families who have custody of, care for, and educate a child with a physical impairment or mental function disability that significantly limits life habits compared to peers of the same age, with an expected duration of at least <strong>one year</strong>. In <strong>2026</strong>, the rate is <strong>$241 per month</strong> (<strong>$2,892 per year</strong>) for each eligible child — the exact same amount regardless of the child's specific condition or the family's income (<a href="https://www.retraitequebec.gouv.qc.ca/en/programs/family-allowance-measure">Retraite Québec</a>).</li>
<li><strong>Supplement for Handicapped Children Requiring Exceptional Care:</strong> An additional tier for families assuming extraordinary care and safety responsibilities for a child with multiple serious disabilities or a health condition requiring complex medical care (<a href="https://www.retraitequebec.gouv.qc.ca/en/programs/family-allowance-measure">Retraite Québec</a>).</li>
</ol>

<p>Both supplements require a dedicated medical application to Retraite Québec, and both stack on top of the federal <a href="/blog/child-disability-benefit-canada/">Child Disability Benefit</a> if the child also qualifies for the federal Disability Tax Credit.</p>

<h2 id="how-to-enrol-payment-frequency-and-reporting-changes">How to enrol, payment frequency, and reporting changes</h2>

<p>Because Quebec administers its own provincial income tax return through Revenu Québec, Family Allowance is <strong>not</strong> combined with your federal CRA Canada Child Benefit deposit:</p>

<ul>
<li><strong>Newborns born in Quebec:</strong> Registering your child's birth with the Directeur de l'état civil automatically enrols you for the Family Allowance.</li>
<li><strong>Families moving to Quebec or adopting:</strong> You apply directly online through Retraite Québec's My Account portal.</li>
<li><strong>Annual renewal:</strong> Both spouses must file their <strong>Quebec provincial income tax return</strong> with Revenu Québec every year so Retraite Québec can recalculate your payment based on prior-year family income.</li>
<li><strong>Quarterly vs monthly option:</strong> Retraite Québec pays the Family Allowance quarterly by default, but parents can switch online to <strong>monthly payments</strong> at any time through Retraite Québec's online services (<a href="https://www.retraitequebec.gouv.qc.ca/en/programs/family-allowance-measure">Retraite Québec</a>).</li>
</ul>

<div class="warning-box"><p><strong>Common mistakes:</strong> Filing only your federal CRA tax return is not enough to keep your Quebec Family Allowance running. Both spouses must file their Revenu Québec provincial return every year and promptly notify Retraite Québec of any change in conjugal status, shared custody time, or province of residence.</p></div>

<h2 id="how-quebec-s-4-reduction-rate-interacts-with-rrsps-and-childcare-deductions">How Quebec's 4% reduction rate interacts with RRSPs and childcare deductions</h2>

<p>Understanding Retraite Québec's exact phase-out curve helps Quebec parents optimize both their federal and provincial tax returns at the same time. Look closely at the official <a href="https://www.retraitequebec.gouv.qc.ca/en/citizens/children/amounts-family-allowance-payments-based-family-income">Retraite Québec 2026 payment tables</a>:</p>

<ul>
<li>For a <strong>two-parent family</strong>, the maximum benefit ($3,006 per child) holds up to <strong>$59,000</strong> of combined family income. Above that level, the annual payment drops by <strong>$400 per $10,000</strong> of additional income (<strong>4%</strong>) until it hits the universal guaranteed floor (<strong>$1,196</strong> for 1 child at $105,000, <strong>$2,392</strong> for 2 children, and so on).</li>
<li>For a <strong>single-parent family</strong>, the maximum benefit ($4,061 for 1 child, $7,067 for 2 children) holds up to <strong>$43,000</strong> of family income, then drops by <strong>$400 per $10,000</strong> (<strong>4%</strong>) until it hits the single-parent floor (<strong>$1,617</strong> for 1 child at $105,000, <strong>$2,813</strong> for 2 children at $150,000, <strong>$4,009</strong> for 3 children at $195,000, <strong>$5,205</strong> for 4 children at $241,000).</li>
</ul>

<p>Notice how wide that 4% phase-out range is for multi-child Quebec families! A single parent with three children remains inside the 4% phase-out zone all the way from <strong>$43,000 to $195,000</strong>, and a single parent with four children remains inside it up to <strong>$241,000</strong> (<a href="https://www.retraitequebec.gouv.qc.ca/en/citizens/children/amounts-family-allowance-payments-based-family-income">Retraite Québec Amounts</a>). Inside that zone, every <strong>$1,000</strong> deducted on your Quebec return via an <strong>RRSP</strong> or <strong>FHSA</strong> contribution adds <strong>$40/year</strong> in tax-free Quebec Family Allowance — completely on top of federal and Quebec income tax savings and any increase in the federal Canada Child Benefit!</p>

<h2 id="shared-custody-marital-status-changes-and-moving-to-or-from-quebec">Shared custody, marital status changes, and moving to or from Quebec</h2>

<p>Retraite Québec applies clear administrative rules when family circumstances change (<a href="https://www.retraitequebec.gouv.qc.ca/en/programs/family-allowance-measure">Retraite Québec Family Allowance</a>):</p>

<ul>
<li><strong>Shared custody:</strong> When separated parents share physical custody of a child (between 40% and 60% of the time each month), Retraite Québec splits the Family Allowance and pays each parent based on their own household income and marital status. Both parents must report the custody arrangement to Retraite Québec separately from their CRA federal CCB notice.</li>
<li><strong>Change in conjugal status:</strong> Marrying, entering a de facto (common-law) union, or separating changes both your applicable table (two-parent vs single-parent) and the combined family income used to calculate payments. Remember that single-parent families receive <strong>$1,055/year more</strong> at the maximum ($4,061 vs $3,006 for 1 child) and <strong>$421/year more</strong> at the floor ($1,617 vs $1,196).</li>
<li><strong>Moving between Quebec and another province:</strong> Because Retraite Québec is completely separate from the CRA, families moving out of Quebec must notify Retraite Québec immediately to avoid overpayments, while families moving into Quebec must apply directly to Retraite Québec rather than assuming their CRA CCB transfer will enrol them automatically.</li>
</ul>

<h2 id="stacking-quebec-family-allowance-with-federal-and-quebec-credits">Stacking Quebec Family Allowance with federal and Quebec credits</h2>

<p>Quebec families raising children can stack multiple tax-free and refundable benefits simultaneously:</p>

<ol>
<li><strong>Federal Canada Child Benefit (CCB):</strong> Paid monthly by the CRA on the 20th of most months, unaffected by Quebec Family Allowance.</li>
<li><strong>Quebec Family Allowance (Allocation famille):</strong> Paid quarterly (or monthly by election) by Retraite Québec — up to <strong>$3,006/child</strong> (two-parent) or <strong>$4,061</strong> for 1 child (single-parent), never below the guaranteed floor (<a href="https://www.retraitequebec.gouv.qc.ca/en/citizens/children/amounts-family-allowance-payments-based-family-income">Retraite Québec Amounts</a>).</li>
<li><strong>Supplement for the Purchase of School Supplies:</strong> <strong>$127/child</strong> aged 4–16 for the 2026–2027 school year, automatic and non-income-tested (<a href="https://www.retraitequebec.gouv.qc.ca/en/programs/family-allowance-measure">Retraite Québec</a>).</li>
<li><strong>Supplement for Handicapped Children:</strong> <strong>$241/month</strong> ($2,892/year) in 2026 for eligible children, stacking on top of the federal <a href="/blog/child-disability-benefit-canada/">Child Disability Benefit</a>.</li>
<li><strong><a href="/blog/quebec-solidarity-tax-credit/">Quebec Solidarity Tax Credit</a>:</strong> Separate refundable provincial credit administered by Revenu Québec covering QST, housing, and northern village components.</li>
</ol>

<h2>Frequently asked questions</h2>

<h3>How much is the Quebec Family Allowance per child in 2026?</h3>

<p>For a two-parent family with family income of $59,000 or less, the 2026 maximum is <strong>$3,006 per child</strong> ($6,012 for 2 children, $9,018 for 3 children). For a single-parent family with family income of $43,000 or less, the maximum is <strong>$4,061</strong> for 1 child ($7,067 for 2 children) (<a href="https://www.retraitequebec.gouv.qc.ca/en/citizens/children/amounts-family-allowance-payments-based-family-income">Retraite Québec Amounts</a>).</p>

<h3>Do high-income Quebec families still receive the Family Allowance?</h3>

<p>Yes. Unlike other provinces where provincial child benefits phase out to $0, Quebec's Family Allowance has a universal guaranteed floor: at least <strong>$1,196</strong> for one child in a two-parent family and <strong>$1,617</strong> for one child in a single-parent family, regardless of how high family income is (<a href="https://www.retraitequebec.gouv.qc.ca/en/citizens/children/amounts-family-allowance-payments-based-family-income">Retraite Québec Amounts</a>).</p>

<h3>How much is the Quebec school supplies supplement for 2026–2027?</h3>

<p>For the 2026–2027 school year, the Supplement for the Purchase of School Supplies is <strong>$127 per child</strong> aged 4 to 16 on September 30, paid automatically regardless of family income (<a href="https://www.retraitequebec.gouv.qc.ca/en/programs/family-allowance-measure">Retraite Québec</a>).</p>

<h3>How much is Quebec's Supplement for Handicapped Children in 2026?</h3>

<p>In 2026, the Supplement for Handicapped Children pays <strong>$241 per month</strong> ($2,892 per year) for each eligible child, regardless of family income (<a href="https://www.retraitequebec.gouv.qc.ca/en/programs/family-allowance-measure">Retraite Québec</a>).</p>

<h3>Is Quebec Family Allowance included in my federal Canada Child Benefit payment?</h3>

<p>No. The federal CCB is paid by the CRA, while the Quebec Family Allowance is paid separately by <strong>Retraite Québec</strong>. Qualifying Quebec families receive both benefits tax-free.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.retraitequebec.gouv.qc.ca/en/programs/family-allowance-measure">Retraite Québec — Family Allowance measure</a>, reviewed December 31, 2026</li>
<li><a href="https://www.retraitequebec.gouv.qc.ca/en/citizens/children/amounts-family-allowance-payments-based-family-income">Retraite Québec — Amounts of Family Allowance payments based on family income</a>, reviewed December 31, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/canada-child-benefit-optimization-canada/">Canada Child Benefit: The July Reset and Adjusted Family Net Income</a></li>
<li><a href="/blog/quebec-solidarity-tax-credit/">Quebec Solidarity Tax Credit: Who Qualifies and How Much You Get</a></li>
<li><a href="/blog/ontario-child-benefit-guide/">Ontario Child Benefit: 2026–27 Amounts, Threshold &amp; Payments</a></li>
<li><a href="/blog/child-disability-benefit-canada/">Child Disability Benefit: Who Gets It and How Much It Pays</a></li>
<li><a href="/blog/ccb-shared-custody-canada/">Canada Child Benefit and Shared Custody: How the CRA Splits It</a></li>
<li><a href="/blog/nova-scotia-child-benefit-guide/">Nova Scotia Child Benefit: 2026–27 Rates, Income &amp; Payments</a></li>
<li><a href="/blog/new-brunswick-child-tax-benefit-guide/">New Brunswick Child Tax Benefit &amp; Working Income Supplement</a></li>
<li><a href="/blog/newfoundland-labrador-child-benefit-guide/">Newfoundland &amp; Labrador Child Benefit: 2026–27 Rates &amp; ECNS</a></li>
</ul>

<div class="cta-section">
<p><strong>Stacking Quebec and federal family benefits?</strong></p>
<p>The Canadian Government Benefits Guide walks through the Canada Child Benefit, provincial child benefits, income thresholds and stacking strategies across Canada. $29 CAD.</p>
<a href="/ebooks/government-benefits-guide/" class="cta-button">Get the Canadian Government Benefits Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const quebecFamilyAllowanceGuidePost = batchPost({
  date: D,
  category: "Government Benefits",
  categorySlug: "government-benefits",
  subcategory: "family-child",
  slug: "quebec-family-allowance-guide",
  title: "Quebec Family Allowance (Allocation famille): 2026 Amounts",
  excerpt: "Quebec Family Allowance pays up to $3,006/year per child ($4,061 for 1 child, single parent) in 2026, plus $127 school supplies and $241/month disability supplements.",
  content,
});
