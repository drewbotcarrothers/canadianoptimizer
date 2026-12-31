import { batchFooter, batchPost } from './types';

const D = '2026-12-31';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on December 31, 2026. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with the CRA or the provincial program office, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
New Brunswick bundles three separate provincial child payments directly into the monthly federal Canada Child Benefit deposit: the New Brunswick Child Tax Benefit (NBCTB), the New Brunswick Working Income Supplement (NBWIS), and an annual July School Supplement. This guide breaks down the exact formulas, income cutoffs and payment dates for all three components, and sits inside our <a href="/category/government-benefits/family-child/">family and child benefits hub</a>.
</div>

<p>The New Brunswick Child Tax Benefit (NBCTB) pays a tax-free basic benefit of $20.83 per month ($250 per year) for each child under 18, phasing out above $20,000 in adjusted family net income. Working families with earned income above $3,750 can also receive up to $20.83 per month ($250 per year) per family through the Working Income Supplement, plus a $100 July School Supplement for school-age children.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>Basic NBCTB pays $20.83/month ($250/year) per child under 18, reduced by 2.5% of family net income over $20,000 for 1-child families (ends at $30,000) or 5% over $20,000 for 2+ child families.</li>
<li>The New Brunswick Working Income Supplement (NBWIS) pays up to $20.83/month ($250/year) per family: it phases in at 4% of family earned income above $3,750 (reaching $250 at $10,000 earned income) and phases out at 5% of AFNI between $20,921 and $25,921.</li>
<li>The New Brunswick School Supplement (NBSS) pays $100 once a year in July per eligible child for families with AFNI of $20,000 or less (for July 2026, children born January 1, 2009 to December 31, 2021).</li>
<li>All three components are tax-free, funded by New Brunswick, and delivered automatically by the CRA inside your monthly Canada Child Benefit payment — no separate provincial application is needed.</li>
<li>Low-income New Brunswick households can also receive the separate quarterly New Brunswick Harmonized Sales Tax Credit ($300 adult, $300 spouse, $100 per child under 19) with the federal CGEB.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: Unpacks all three New Brunswick child components side by side — NBCTB ($250/child), NBWIS (4% phase-in from $3,750 to $10,000 earned income, 5% phase-out from $20,921 to $25,921), and the $100 July School Supplement — with exact zero-out thresholds.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-are-the-three-parts-of-the-new-brunswick-child-tax-benefit">What are the three parts of the New Brunswick Child Tax Benefit?</a></li>
<li><a href="#exact-formulas-and-zero-out-income-cutoffs-for-nbctb-and-nbwis">Exact formulas and zero-out income cutoffs for NBCTB and NBWIS</a></li>
<li><a href="#don-t-overlook-the-separate-new-brunswick-harmonized-sales-tax-credit-nbhstc">Don't overlook the separate New Brunswick Harmonized Sales Tax Credit (NBHSTC)</a></li>
<li><a href="#who-qualifies-and-how-to-apply">Who qualifies and how to apply</a></li>
<li><a href="#2027-new-brunswick-child-tax-benefit-payment-dates">2027 New Brunswick Child Tax Benefit payment dates</a></li>
<li><a href="#understanding-earned-income-vs-adjusted-family-net-income-for-nbwis">Understanding earned income vs Adjusted Family Net Income for NBWIS</a></li>
<li><a href="#how-new-brunswick-s-child-benefits-stack-with-federal-ccb-and-nbhstc">How New Brunswick's child benefits stack with federal CCB and NBHSTC</a></li>
<li><a href="#shared-custody-moving-provinces-and-tax-filing-checklist-for-new-brunswick-families">Shared custody, moving provinces, and tax-filing checklist for New Brunswick families</a></li>
</ul>
</nav>

<h2 id="what-are-the-three-parts-of-the-new-brunswick-child-tax-benefit">What are the three parts of the New Brunswick Child Tax Benefit?</h2>

<p>New Brunswick's CRA-administered child benefit package actually combines <strong>three distinct provincial payments</strong> into your single monthly federal Canada Child Benefit (CCB) transfer (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">CRA Province of New Brunswick</a>; <a href="https://www2.gnb.ca/content/gnb/en/departments/finance/taxes/child_tax_benefit.html">Government of New Brunswick Finance — Child Tax Benefit</a>):</p>

<ol>
<li><strong>New Brunswick Child Tax Benefit (NBCTB — basic benefit):</strong> <strong>$20.83 per month</strong> (<strong>$250 per year</strong>) per child under age 18, reduced when adjusted family net income (AFNI) exceeds <strong>$20,000</strong>.</li>
<li><strong>New Brunswick Working Income Supplement (NBWIS):</strong> Up to <strong>$20.83 per month</strong> (<strong>$250 per year</strong>) <strong>per family</strong> (not per child) for families with <strong>earned income</strong> above <strong>$3,750</strong>, reaching the maximum at <strong>$10,000</strong> of earned income and phasing out between <strong>$20,921 and $25,921</strong> AFNI.</li>
<li><strong>New Brunswick School Supplement (NBSS):</strong> A <strong>$100 lump sum</strong> paid once a year in <strong>July</strong> for each qualifying school-age child when prior-year AFNI is <strong>$20,000 or less</strong> (for the July 2026 payment, CRA lists children born between January 1, 2009 and December 31, 2021, based on 2025 AFNI of $20,000 or less) (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">CRA New Brunswick</a>).</li>
</ol>

<p>All three payments are completely <strong>tax-free</strong>, funded by the Province of New Brunswick, and assessed automatically by the CRA when you apply for the federal <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit.html">Canada Child Benefit</a> and file your annual T1 tax return (<a href="https://www2.gnb.ca/content/gnb/en/departments/finance/taxes/child_tax_benefit.html">GNB Child Tax Benefit</a>; <a href="https://www2.gnb.ca/content/gnb/en/services/services_renderer.16176.Children_-_New_Brunswick_Child_Tax_Benefit.html">GNB Service Overview</a>).</p>

<h2 id="exact-formulas-and-zero-out-income-cutoffs-for-nbctb-and-nbwis">Exact formulas and zero-out income cutoffs for NBCTB and NBWIS</h2>

<p>The <a href="https://www2.gnb.ca/content/gnb/en/departments/finance/taxes/child_tax_benefit.html">Government of New Brunswick Finance and Treasury Board page</a> publishes the exact statutory formulas for both the basic NBCTB and the NBWIS:</p>

<ul>
<li><strong>Basic NBCTB formula:</strong></li>
</ul>

<p>- <strong>$250 per year per dependent child under 18</strong>, - <strong>Minus 2.5%</strong> of family net income in excess of <strong>$20,000</strong> for <strong>one-child families</strong>, OR - <strong>Minus 5%</strong> of family net income in excess of <strong>$20,000</strong> for <strong>families with two or more children</strong>.</p>

<ul>
<li><strong>Working Income Supplement (NBWIS) formula:</strong></li>
</ul>

<p>- The lesser of <strong>$250 per year per family</strong> or <strong>4% of family earned income in excess of $3,750</strong> (note: 4% × ($10,000 − $3,750) = 4% × $6,250 = <strong>$250</strong>), - <strong>Minus 5%</strong> of family net income in excess of <strong>$20,921</strong> (reaching $0 at <strong>$25,921</strong>, since $250 ÷ 0.05 = $5,000).</p>

<table>
<caption>New Brunswick Child Tax Benefit &amp; NBWIS maximums and exact zero-out cutoffs (GNB Finance / CRA)</caption>
<thead><tr><th>Component / household size</th><th>Annual maximum</th><th>Monthly equivalent</th><th>Phase-out begins (AFNI)</th><th>Reduction rate</th><th>Reaches $0 (AFNI)</th></tr></thead>
<tbody>
<tr><td>NBCTB — 1 child</td><td>$250.00</td><td>$20.83</td><td>$20,000</td><td>2.5%</td><td>$30,000</td></tr>
<tr><td>NBCTB — 2 children</td><td>$500.00</td><td>$41.67</td><td>$20,000</td><td>5.0%</td><td>$30,000</td></tr>
<tr><td>NBCTB — 3 children</td><td>$750.00</td><td>$62.50</td><td>$20,000</td><td>5.0%</td><td>$35,000</td></tr>
<tr><td>NBCTB — 4 children</td><td>$1,000.00</td><td>$83.33</td><td>$20,000</td><td>5.0%</td><td>$40,000</td></tr>
<tr><td>NBWIS — per family (earned income ≥ $10,000)</td><td>$250.00</td><td>$20.83</td><td>$20,921</td><td>5.0%</td><td>$25,921</td></tr>
<tr><td>NB School Supplement — per eligible child (July)</td><td>$100.00</td><td>Paid in July</td><td>$20,000 cliff</td><td>All or nothing</td><td>Above $20,000</td></tr>
</tbody>
</table>

<p>Notice the interesting math in the table above: a one-child family ($250 ÷ 2.5% = $10,000) and a two-child family ($500 ÷ 5.0% = $10,000) both hit $0 on the basic NBCTB at exactly <strong>$30,000</strong> AFNI, while each additional child beyond the second extends the zero-out point by <strong>$5,000</strong> ($35,000 for 3 children, $40,000 for 4 children).</p>

<div class="example-box">
<strong>Example: Illustration — Working New Brunswick family with two school-age children earning $18,000</strong>
<p>Suppose an illustrative New Brunswick single parent works part-time earning $18,000 in employment income (with 2025 AFNI of $18,000, below $20,000) and has two school-age children born in 2016 and 2018. Using GNB Finance and CRA's official formulas:</p>
<div class="example-calculation"><div class="line"><span>Basic NBCTB (2 children × $250, AFNI ≤ $20,000)</span><span>$500.00/year ($41.67/month)</span></div>
<div class="line"><span>Working Income Supplement (earned income $18,000 ≥ $10,000, AFNI ≤ $20,921)</span><span>$250.00/year ($20.83/month)</span></div>
<div class="line"><span>New Brunswick School Supplement (2 eligible children × $100 in July, AFNI ≤ $20,000)</span><span>$200.00/year</span></div>
<div class="line"><span>Total annual provincial child benefits from New Brunswick</span><span>$950.00/year (tax-free, stacked on top of the federal CCB)</span></div></div>
</div>

<div class="example-box">
<strong>Example: Illustration — Same family earning $23,000 in employment income</strong>
<p>Now suppose that same illustrative two-child family earns $23,000 (AFNI $23,000):</p>
<div class="example-calculation"><div class="line"><span>Basic NBCTB ($500 − 5% × [$23,000 − $20,000] = $500 − $150)</span><span>$350.00/year ($29.17/month)</span></div>
<div class="line"><span>NBWIS ($250 − 5% × [$23,000 − $20,921] = $250 − $103.95)</span><span>$146.05/year ($12.17/month)</span></div>
<div class="line"><span>NB School Supplement (AFNI > $20,000)</span><span>$0.00</span></div>
<div class="line"><span>Combined NBCTB + NBWIS</span><span>$496.05/year ($41.34/month)</span></div></div>
</div>

<h2 id="don-t-overlook-the-separate-new-brunswick-harmonized-sales-tax-credit-nbhstc">Don't overlook the separate New Brunswick Harmonized Sales Tax Credit (NBHSTC)</h2>

<p>In addition to the monthly child benefits above, <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">Canada.ca's New Brunswick programs page</a> notes that low- and modest-income New Brunswick families also automatically qualify for the quarterly <strong>New Brunswick Harmonized Sales Tax Credit (NBHSTC)</strong>, delivered with the federal Canada Groceries and Essentials Benefit (CGEB) on January 5, April 5, July 5, and October 5, 2027 (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">CRA Payment Dates</a>):</p>

<ul>
<li><strong>$300/year</strong> for an individual</li>
<li><strong>$300/year</strong> for a spouse or common-law partner</li>
<li><strong>$100/year</strong> per child under <strong>19 years of age</strong></li>
</ul>

<p>For a low-income New Brunswick couple with two children, that adds another <strong>$800 per year</strong> ($200/quarter) in tax-free provincial support on top of the NBCTB, NBWIS, and federal CCB/CGEB.</p>

<h2 id="who-qualifies-and-how-to-apply">Who qualifies and how to apply</h2>

<p>Eligibility for NBCTB, NBWIS, and NBSS requires (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">CRA New Brunswick</a>; <a href="https://www2.gnb.ca/content/gnb/en/departments/finance/taxes/child_tax_benefit.html">GNB Finance</a>):</p>

<ol>
<li><strong>New Brunswick residency</strong> for income tax purposes.</li>
<li><strong>Qualifying child under 18</strong> in your care (for NBSS, within the eligible school-age birth-year window for that July).</li>
<li><strong>Federal CCB enrolment</strong> and annual T1 tax filing by <strong>both spouses</strong> (if applicable), even with $0 income.</li>
<li><strong>Earned income above $3,750</strong> (employment or self-employment income) specifically to trigger the NBWIS.</li>
</ol>

<p>There is <strong>no separate provincial application</strong>. Applying for the federal CCB and filing your annual T1 return handles everything automatically. For enquiries, the CRA benefits line is <strong>1-800-387-1193</strong> (<a href="https://www2.gnb.ca/content/gnb/en/departments/finance/taxes/child_tax_benefit.html">GNB Finance</a>).</p>

<h2 id="2027-new-brunswick-child-tax-benefit-payment-dates">2027 New Brunswick Child Tax Benefit payment dates</h2>

<p>Combined with the federal CCB, NBCTB and NBWIS are paid monthly on the exact 2027 schedule from <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">Canada.ca</a>: <strong>January 20, February 19, March 19, April 20, May 20, June 18, July 20, August 20, September 20, October 20, November 19, and December 13, 2027</strong>. The annual <strong>$100 NB School Supplement</strong> arrives inside the <strong>July 20</strong> payment.</p>

<div class="warning-box"><p><strong>Common mistakes:</strong> Because the $100 per-child New Brunswick School Supplement has a strict <strong>$20,000 AFNI cliff</strong> (not a gradual phase-out), crossing $20,000 by even $1 eliminates the entire July school supplement for all children in the household. Eligible families near $20,000 should check whether legitimate line 23600 deductions (such as child care expenses) apply before filing.</p></div>

<h2 id="understanding-earned-income-vs-adjusted-family-net-income-for-nbwis">Understanding earned income vs Adjusted Family Net Income for NBWIS</h2>

<p>One nuance that confuses many New Brunswick parents is that the <strong>New Brunswick Working Income Supplement (NBWIS)</strong> uses <strong>two different income numbers</strong> at the exact same time (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">CRA New Brunswick</a>; <a href="https://www2.gnb.ca/content/gnb/en/departments/finance/taxes/child_tax_benefit.html">GNB Finance</a>):</p>

<ol>
<li><strong>Family earned income (for the phase-in):</strong> NBWIS only begins once your family's <strong>earned income</strong> — wages, salaries, tips, and net self-employment income — exceeds <strong>$3,750</strong>. It phases in at <strong>4%</strong> of earned income over $3,750, hitting the full <strong>$250/year</strong> ($20.83/month) maximum once family earned income reaches <strong>$10,000</strong> ($6,250 × 4% = $250). Passive income, Employment Insurance (EI), and social assistance do <strong>not</strong> count as earned income for this phase-in.</li>
<li><strong>Adjusted Family Net Income / AFNI (for the phase-out):</strong> Once your total <strong>AFNI</strong> (line 23600 combined across both spouses, which includes employment income plus EI, pensions, and investment income) exceeds <strong>$20,921</strong>, NBWIS phases out at <strong>5%</strong> of AFNI over $20,921, reaching <strong>$0</strong> at <strong>$25,921</strong> (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">CRA New Brunswick</a>; <a href="https://www2.gnb.ca/content/gnb/en/departments/finance/taxes/child_tax_benefit.html">GNB Finance</a>).</li>
</ol>

<p>That two-income design explains why two New Brunswick families with identical total incomes of <strong>$18,000</strong> receive different monthly cheques: a family whose $18,000 comes from part-time employment receives <strong>both</strong> the basic NBCTB ($250/child) <strong>and</strong> the full <strong>$250/year NBWIS</strong>, whereas a family whose $18,000 comes solely from non-earned income receives the basic NBCTB ($250/child) and <strong>$0</strong> from NBWIS.</p>

<h2 id="how-new-brunswick-s-child-benefits-stack-with-federal-ccb-and-nbhstc">How New Brunswick's child benefits stack with federal CCB and NBHSTC</h2>

<p>Even though New Brunswick's per-child monthly NBCTB ($20.83/month) is smaller than neighbouring <a href="/blog/nova-scotia-child-benefit-guide/">Nova Scotia Child Benefit</a> ($127.08/month) or <a href="/blog/newfoundland-labrador-child-benefit-guide/">Newfoundland and Labrador Child Benefit</a> ($157.33+/month), low-income New Brunswick families receive four distinct tax-free streams from the CRA off the exact same T1 tax return:</p>

<ol>
<li><strong><a href="/blog/canada-child-benefit-optimization-canada/">Federal Canada Child Benefit (CCB)</a>:</strong> Monthly on the 20th (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">CRA Payment Dates</a>).</li>
<li><strong>New Brunswick Child Tax Benefit (NBCTB):</strong> <strong>$20.83/month</strong> ($250/year) per child under 18, combined with CCB (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">CRA New Brunswick</a>).</li>
<li><strong>New Brunswick Working Income Supplement (NBWIS) + July School Supplement (NBSS):</strong> Up to <strong>$20.83/month</strong> ($250/year) per working family plus <strong>$100/child</strong> in July for school-age children when AFNI ≤ $20,000 (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">CRA New Brunswick</a>).</li>
<li><strong>New Brunswick Harmonized Sales Tax Credit (NBHSTC) + Federal CGEB:</strong> Quarterly on January 5, April 5, July 5, and October 5, 2027 — with NBHSTC paying up to <strong>$300</strong> for an individual, <strong>$300</strong> for a spouse/common-law partner, and <strong>$100</strong> per child under 19 (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">CRA New Brunswick</a>; <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">CRA Payment Dates</a>).</li>
</ol>

<h2 id="shared-custody-moving-provinces-and-tax-filing-checklist-for-new-brunswick-families">Shared custody, moving provinces, and tax-filing checklist for New Brunswick families</h2>

<p>Because the CRA administers NBCTB, NBWIS, NBSS, and NBHSTC using your annual T1 return and federal CCB registration (<a href="https://www2.gnb.ca/content/gnb/en/services/services_renderer.16176.Children_-_New_Brunswick_Child_Tax_Benefit.html">GNB Service Overview</a>; <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-much.html">CRA CCB How Much</a>):</p>

<ul>
<li><strong><a href="/blog/ccb-shared-custody-canada/">Shared custody (40%–60% time)</a>:</strong> Each eligible parent receives 50% of the NBCTB entitlement calculated on their own household AFNI.</li>
<li><strong>Keep both spouses' returns filed by April 30:</strong> Even if one parent had $0 income, CRA holds the July 20 recalculation (including the $100 July School Supplement!) until both returns are assessed.</li>
<li><strong>Update marital status and address promptly:</strong> Moving into or out of New Brunswick switches your provincial child benefit automatically at the next eligible month once CRA updates your province of residence.</li>
<li><strong>Check line 23600 deductions if near $20,000:</strong> Remember that the $100 per-child July School Supplement has a hard <strong>$20,000 AFNI cliff</strong> — a legitimate child care expense deduction (Form T778) or RRSP deduction that keeps AFNI at or below $20,000 protects the entire July school lump sum for every eligible school-age child in the household.</li>
</ul>

<h2>Frequently asked questions</h2>

<h3>How much is the New Brunswick Child Tax Benefit per child?</h3>

<p>The basic NBCTB pays <strong>$20.83 per month</strong> (<strong>$250 per year</strong>) per child under age 18 for families with adjusted family net income of $20,000 or less (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">CRA New Brunswick</a>; <a href="https://www2.gnb.ca/content/gnb/en/departments/finance/taxes/child_tax_benefit.html">GNB Finance</a>).</p>

<h3>How does the New Brunswick Working Income Supplement (NBWIS) work?</h3>

<p>NBWIS pays up to <strong>$20.83 per month</strong> (<strong>$250 per year</strong>) per family. It phases in at <strong>4%</strong> of family earned income over <strong>$3,750</strong> (hitting $250 at $10,000 earned income) and phases out at <strong>5%</strong> of AFNI between <strong>$20,921 and $25,921</strong> (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">CRA New Brunswick</a>; <a href="https://www2.gnb.ca/content/gnb/en/departments/finance/taxes/child_tax_benefit.html">GNB Finance</a>).</p>

<h3>When is the New Brunswick School Supplement paid?</h3>

<p>The <strong>$100 per child</strong> New Brunswick School Supplement is paid once a year in <strong>July</strong> (inside the July 20 CCB/NBCTB payment) for qualifying families with prior-year AFNI of <strong>$20,000 or less</strong> (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">CRA New Brunswick</a>).</p>

<h3>Do I need to apply separately for NBCTB or NBWIS?</h3>

<p>No. Applying for the federal Canada Child Benefit and filing your annual T1 income tax return automatically enrols you for NBCTB, NBWIS, and the July School Supplement (<a href="https://www2.gnb.ca/content/gnb/en/departments/finance/taxes/child_tax_benefit.html">GNB Finance</a>).</p>

<h3>Are New Brunswick child benefits taxable?</h3>

<p>No. NBCTB, NBWIS, and the NB School Supplement are all tax-free payments (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">CRA New Brunswick</a>).</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">Canada Revenue Agency — Province of New Brunswick provincial and territorial programs</a>, reviewed December 31, 2026</li>
<li><a href="https://www2.gnb.ca/content/gnb/en/departments/finance/taxes/child_tax_benefit.html">Government of New Brunswick — Child Tax Benefit (Finance and Treasury Board)</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit.html">Canada Revenue Agency — Canada child benefit (CCB)</a>, reviewed December 31, 2026</li>
<li><a href="https://www2.gnb.ca/content/gnb/en/services/services_renderer.16176.Children_-_New_Brunswick_Child_Tax_Benefit.html">Government of New Brunswick — New Brunswick Child Tax Benefit service overview</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">Canada Revenue Agency — Payment dates for CRA-administered benefits and credits</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-much.html">Canada Revenue Agency — Canada child benefit: How much you can get</a>, reviewed December 31, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/canada-child-benefit-optimization-canada/">Canada Child Benefit: The July Reset and Adjusted Family Net Income</a></li>
<li><a href="/blog/nova-scotia-child-benefit-guide/">Nova Scotia Child Benefit: 2026–27 Rates, Income &amp; Payments</a></li>
<li><a href="/blog/newfoundland-labrador-child-benefit-guide/">Newfoundland &amp; Labrador Child Benefit: 2026–27 Rates &amp; ECNS</a></li>
<li><a href="/blog/ontario-child-benefit-guide/">Ontario Child Benefit: 2026–27 Amounts, Threshold &amp; Payments</a></li>
<li><a href="/blog/why-did-my-ccb-change/">Why Did My CCB Change? The July Reset and Other Causes</a></li>
<li><a href="/blog/quebec-family-allowance-guide/">Quebec Family Allowance (Allocation famille): 2026 Amounts</a></li>
</ul>

<div class="cta-section">
<p><strong>Checking New Brunswick and federal family benefits?</strong></p>
<p>The Canadian Government Benefits Guide walks through the Canada Child Benefit, provincial child benefits, income thresholds and stacking strategies across Canada. $29 CAD.</p>
<a href="/ebooks/government-benefits-guide/" class="cta-button">Get the Canadian Government Benefits Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const newBrunswickChildTaxBenefitGuidePost = batchPost({
  date: D,
  category: "Government Benefits",
  categorySlug: "government-benefits",
  subcategory: "family-child",
  slug: "new-brunswick-child-tax-benefit-guide",
  title: "New Brunswick Child Tax Benefit & Working Income Supplement",
  excerpt: "New Brunswick Child Tax Benefit pays $20.83/month ($250/year) per child plus up to $20.83/month ($250/year) Working Income Supplement and $100 July school supplement.",
  content,
});
