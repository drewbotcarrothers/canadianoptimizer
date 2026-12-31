import { batchFooter, batchPost } from './types';

const D = '2026-12-31';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on December 31, 2026. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with the CRA or the provincial program office, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
Newfoundland and Labrador pays the highest monthly per-child provincial benefit in Atlantic Canada — with rates that actually increase for each additional child, plus an extra $150/month Early Childhood Nutrition Supplement for children under age 5. This guide covers the July 2026 to June 2027 tiered rates, the $20,397 to $38,193 income window and the $1 NLCB trigger rule, and sits inside our <a href="/category/government-benefits/family-child/">family and child benefits hub</a>.
</div>

<p>For July 2026 to June 2027, the tax-free Newfoundland and Labrador Child Benefit (NLCB) pays up to $157.33/month for the first child, $166.83/month for the second, $179.16/month for the third, and $192.50/month for each additional child under 18. Full amounts go to families with adjusted family net income under $20,397 (partial up to $38,193), and qualifying families with children under age 5 automatically receive an extra $150/month Early Childhood Nutrition Supplement.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>For July 2026 to June 2027, maximum monthly NLCB rates increase with each child: $157.33 (1st child), $166.83 (2nd), $179.16 (3rd), and $192.50 (4th and each additional child) — up to $8,349.84/year for a four-child family.</li>
<li>Full NLCB goes to families with adjusted family net income (AFNI) under $20,397; partial benefits apply between $20,397 and $38,193, and eligibility ends above $38,193.</li>
<li>Families eligible for at least $1.00 of NLCB who have a child under age 5 automatically receive the Early Childhood Nutrition Supplement (ECNS) of $150/month ($1,800/year) per child under 5, plus a separate provincially administered pre-natal portion.</li>
<li>NLCB and ECNS are tax-free, automatically combined with the federal Canada Child Benefit on the 20th of most months, and cannot be garnished (overpayment recovery is capped at 50% of monthly NLCB).</li>
<li>Eligible low-income NL households can also stack the quarterly Newfoundland and Labrador Income Supplement ($520 single, $589 couple, plus $231 per child under 19) delivered with the federal CGEB.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: Combines CRA's July 2026–June 2027 tiered NLCB rates ($157.33 / $166.83 / $179.16 / $192.50 per month) with the $150/month Early Childhood Nutrition Supplement (triggered by just $1 of NLCB) and NL's $20,397–$38,193 income range.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-is-the-newfoundland-and-labrador-child-benefit-nlcb-and-how-much-does-it-pay-in-2026-27">What is the Newfoundland and Labrador Child Benefit (NLCB) and how much does it pay in 2026–27?</a></li>
<li><a href="#the-150-month-early-childhood-nutrition-supplement-ecns-and-the-1-trigger-rule">The $150/month Early Childhood Nutrition Supplement (ECNS) and the $1 trigger rule</a></li>
<li><a href="#income-thresholds-garnishment-protection-and-overpayment-rules">Income thresholds, garnishment protection, and overpayment rules</a></li>
<li><a href="#stacking-with-the-newfoundland-and-labrador-income-supplement-quarterly">Stacking with the Newfoundland and Labrador Income Supplement (quarterly)</a></li>
<li><a href="#how-to-enrol-and-2027-payment-dates">How to enrol and 2027 payment dates</a></li>
<li><a href="#why-the-38-193-cliff-matters-so-much-for-nl-families-with-toddlers">Why the $38,193 cliff matters so much for NL families with toddlers</a></li>
<li><a href="#comparing-newfoundland-and-labrador-s-child-benefits-with-other-provinces">Comparing Newfoundland and Labrador's child benefits with other provinces</a></li>
<li><a href="#practical-checklist-for-newfoundland-and-labrador-parents">Practical checklist for Newfoundland and Labrador parents</a></li>
<li><a href="#shared-custody-marital-status-changes-and-moving-into-or-out-of-newfoundland-and-labrador">Shared custody, marital status changes, and moving into or out of Newfoundland and Labrador</a></li>
</ul>
</nav>

<h2 id="what-is-the-newfoundland-and-labrador-child-benefit-nlcb-and-how-much-does-it-pay-in-2026-27">What is the Newfoundland and Labrador Child Benefit (NLCB) and how much does it pay in 2026–27?</h2>

<p>The <strong>Newfoundland and Labrador Child Benefit (NLCB)</strong> is an indexed, tax-free monthly provincial payment funded by the Government of Newfoundland and Labrador and delivered by the Canada Revenue Agency (CRA) inside the federal Canada Child Benefit (CCB) payment (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">CRA Province of Newfoundland and Labrador</a>; <a href="https://www.gov.nl.ca/fin/tax-programs-incentives/personal/nlchildbenefit/">NL Department of Finance NLCB</a>).</p>

<p>Unlike provinces that pay a flat per-child amount, Newfoundland and Labrador pays <strong>progressively higher monthly rates for each additional child under age 18</strong>. For the <strong>July 2026 to June 2027</strong> benefit year (based on your 2025 T1 tax return), <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">Canada.ca's Newfoundland and Labrador programs page</a> publishes these exact monthly maximums:</p>

<ul>
<li><strong>1st child:</strong> <strong>$157.33 per month</strong> ($1,887.96 per year)</li>
<li><strong>2nd child:</strong> <strong>$166.83 per month</strong> ($2,001.96 per year)</li>
<li><strong>3rd child:</strong> <strong>$179.16 per month</strong> ($2,149.92 per year)</li>
<li><strong>4th and each additional child:</strong> <strong>$192.50 per month</strong> ($2,310.00 per year)</li>
</ul>

<table>
<caption>Newfoundland and Labrador Child Benefit 2026–27 cumulative maximums by family size (AFNI &lt; $20,397)</caption>
<thead><tr><th>Number of children under 18</th><th>Incremental monthly rate</th><th>Combined monthly NLCB</th><th>Combined annual NLCB</th></tr></thead>
<tbody>
<tr><td>1 child</td><td>$157.33</td><td>$157.33</td><td>$1,887.96</td></tr>
<tr><td>2 children</td><td>+$166.83</td><td>$324.16</td><td>$3,889.92</td></tr>
<tr><td>3 children</td><td>+$179.16</td><td>$503.32</td><td>$6,039.84</td></tr>
<tr><td>4 children</td><td>+$192.50</td><td>$695.82</td><td>$8,349.84</td></tr>
</tbody>
</table>

<h2 id="the-150-month-early-childhood-nutrition-supplement-ecns-and-the-1-trigger-rule">The $150/month Early Childhood Nutrition Supplement (ECNS) and the $1 trigger rule</h2>

<p>On top of the NLCB, Newfoundland and Labrador funds the <strong>Early Childhood Nutrition Supplement (ECNS)</strong> — an extra <strong>$150 per month</strong> (<strong>$1,800 per year</strong>) tax-free for <strong>each child under age 5</strong>, combined automatically into the same monthly CCB + NLCB deposit (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">CRA Newfoundland and Labrador</a>).</p>

<p>Here is the most valuable detail buried in the <a href="https://www.gov.nl.ca/sswb/policymanual/files/NL-Child-Benefit.pdf">Government of Newfoundland and Labrador Income and Employment Support Policy Manual (Chapter 10: NLCB)</a>:</p>

<ul>
<li>Families eligible for <strong>at least $1.00 of NLCB</strong> who have a child under age 5 are <strong>automatically entitled</strong> to the <strong>$150 per month</strong> Early Childhood Nutrition Supplement!</li>
</ul>

<p>Think about what that $1.00 trigger means for families with young children near the upper <strong>$38,193</strong> AFNI cutoff: losing the very last dollar of NLCB doesn't just cost $1/month — it also cuts off the <strong>$150/month ($1,800/year)</strong> ECNS for every child under age 5! Keeping 2025/2026 line 23600 net income below <strong>$38,193</strong> (through RRSP, FHSA, or child care deductions) can preserve $1,800+ per young child in tax-free nutrition support.</p>

<p>In addition, expectant mothers can apply for the <strong>pre-natal portion</strong> of the Prenatal–Early Childhood Nutrition Supplement directly through Newfoundland and Labrador's Department of Children, Seniors and Social Development at <strong>1-800-508-4788</strong> (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">CRA NL</a>; <a href="https://www.gov.nl.ca/fin/tax-programs-incentives/personal/nlchildbenefit/">NL Finance</a>).</p>

<div class="example-box">
<strong>Example: Illustration — Newfoundland and Labrador family with two children (ages 2 and 6) at $19,500 AFNI</strong>
<p>Suppose an illustrative Newfoundland and Labrador family has two children (one aged 2, one aged 6) and a 2025 AFNI of $19,500 (below the $20,397 full-benefit threshold). Using CRA's official July 2026–June 2027 rates:</p>
<div class="example-calculation"><div class="line"><span>NLCB for 1st child</span><span>$157.33/month ($1,887.96/year)</span></div>
<div class="line"><span>NLCB for 2nd child</span><span>$166.83/month ($2,001.96/year)</span></div>
<div class="line"><span>Early Childhood Nutrition Supplement (1 child under age 5)</span><span>$150.00/month ($1,800.00/year)</span></div>
<div class="line"><span>Combined monthly provincial payment (inside CCB deposit)</span><span>$474.16/month ($5,689.92/year tax-free)</span></div></div>
<p>And if that same illustrative couple also qualifies for the quarterly Newfoundland and Labrador Income Supplement ($589 couple + $231 × 2 children = $1,051/year max per <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">CRA NL</a>), their combined provincial tax-free credits reach <strong>$6,740.92/year</strong> before even counting the federal CCB and CGEB!</p>
</div>

<h2 id="income-thresholds-garnishment-protection-and-overpayment-rules">Income thresholds, garnishment protection, and overpayment rules</h2>

<p>According to the <a href="https://www.gov.nl.ca/sswb/policymanual/files/NL-Child-Benefit.pdf">NL Policy Manual</a> and <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">Canada.ca</a>:</p>

<ul>
<li><strong>Full NLCB:</strong> Families with adjusted family net income (line 23600 combined) <strong>below $20,397</strong> receive the full tiered maximum.</li>
<li><strong>Partial NLCB:</strong> Families with AFNI between <strong>$20,397 and $38,193</strong> receive a reduced partial benefit.</li>
<li><strong>Above $38,193:</strong> Families with AFNI greater than <strong>$38,193</strong> are not entitled to the NLCB.</li>
<li><strong>Garnishment protection:</strong> The NLCB <strong>cannot be garnished</strong>, though families may voluntarily apply it to an outstanding CRA debt (<a href="https://www.gov.nl.ca/sswb/policymanual/files/NL-Child-Benefit.pdf">NL Policy Manual</a>).</li>
<li><strong>Overpayment cap:</strong> If an NLCB overpayment occurs, recovery is capped at <strong>50% of the monthly NLCB</strong> (<a href="https://www.gov.nl.ca/sswb/policymanual/files/NL-Child-Benefit.pdf">NL Policy Manual</a>).</li>
</ul>

<h2 id="stacking-with-the-newfoundland-and-labrador-income-supplement-quarterly">Stacking with the Newfoundland and Labrador Income Supplement (quarterly)</h2>

<p>Newfoundland and Labrador also funds a separate quarterly credit administered by the CRA alongside the federal Canada Groceries and Essentials Benefit (CGEB): the <strong>Newfoundland and Labrador Income Supplement</strong> (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">CRA NL</a>). Its maximum annual amounts are:</p>

<ul>
<li><strong>$520/year</strong> for a single individual</li>
<li><strong>$589/year</strong> for a couple (with a spouse or common-law partner)</li>
<li><strong>Plus $231/year</strong> for each child under <strong>19 years of age</strong></li>
</ul>

<p>That quarterly payment arrives on <strong>January 5, April 5, July 5, and October 5, 2027</strong> (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">CRA Payment Dates</a>), completely separate from the monthly NLCB + ECNS + CCB deposit.</p>

<h2 id="how-to-enrol-and-2027-payment-dates">How to enrol and 2027 payment dates</h2>

<p>There is <strong>no separate application</strong> for the NLCB or the post-natal ECNS (<a href="https://www.gov.nl.ca/sswb/policymanual/files/NL-Child-Benefit.pdf">NL Policy Manual</a>). Applying for the federal Canada Child Benefit and filing annual T1 tax returns (by both spouses, if applicable) automatically enrols qualifying Newfoundland and Labrador residents.</p>

<p>Monthly CCB + NLCB + ECNS payments arrive on the exact 2027 CRA schedule (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">CRA Payment Dates</a>): <strong>January 20, February 19, March 19, April 20, May 20, June 18, July 20, August 20, September 20, October 20, November 19, and December 13, 2027</strong>. If a payment is missing, wait <strong>5 working days</strong> before calling the CRA (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">CRA Payment Dates</a>).</p>

<div class="warning-box"><p><strong>Common mistakes:</strong> Notify the CRA immediately if your marital status, custody arrangement, or province of residence changes, and always file both spouses' T1 returns by April 30 — late filing stalls both NLCB and the $150/month Early Childhood Nutrition Supplement at the July 20 reset.</p></div>

<h2 id="why-the-38-193-cliff-matters-so-much-for-nl-families-with-toddlers">Why the $38,193 cliff matters so much for NL families with toddlers</h2>

<p>Look closely at the interaction between the two Newfoundland and Labrador child benefits described in the <a href="https://www.gov.nl.ca/sswb/policymanual/files/NL-Child-Benefit.pdf">NL Income and Employment Support Policy Manual</a> and on <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">Canada.ca</a>:</p>

<ul>
<li><strong>NLCB</strong> pays full tiered rates ($157.33 / $166.83 / $179.16 / $192.50 per month) when adjusted family net income is <strong>below $20,397</strong>, and phases down gradually between <strong>$20,397 and $38,193</strong>.</li>
<li><strong>Early Childhood Nutrition Supplement (ECNS)</strong> pays a flat <strong>$150 per month</strong> (<strong>$1,800 per year</strong>) for <strong>every child under age 5</strong>, automatically triggered as long as the family qualifies for <strong>at least $1.00 of NLCB</strong> (<a href="https://www.gov.nl.ca/sswb/policymanual/files/NL-Child-Benefit.pdf">NL Policy Manual</a>).</li>
</ul>

<p>That means at <strong>$38,190 AFNI</strong>, a Newfoundland and Labrador family with two toddlers (ages 1 and 3) could still receive a tiny partial NLCB payment — <strong>plus $300/month ($3,600/year) in tax-free ECNS</strong> ($150 × 2 children under 5). Crossing <strong>$38,193</strong> by even a small amount reduces NLCB to <strong>$0</strong> and simultaneously drops ECNS from <strong>$3,600/year to $0</strong>!</p>

<p>Because both NLCB and ECNS are assessed on <strong>Adjusted Family Net Income (line 23600 combined)</strong> (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-much.html">CRA CCB How Much</a>), families with young children under age 5 whose combined net income sits anywhere near <strong>$38,000–$42,000</strong> should carefully calculate the impact of <strong>child care expense deductions (Form T778)</strong>, <strong>RRSP contributions</strong>, or <strong>FHSA contributions</strong> before the annual RRSP deadline. Reducing line 23600 below <strong>$38,193</strong> can unlock $1,800 per child under 5 in tax-free provincial nutrition support on top of federal CCB gains and income tax refunds.</p>

<h2 id="comparing-newfoundland-and-labrador-s-child-benefits-with-other-provinces">Comparing Newfoundland and Labrador's child benefits with other provinces</h2>

<p>Newfoundland and Labrador's progressive per-child structure stands out across Canada:</p>

<ul>
<li><strong>1 child under 5 (low income):</strong> NLCB ($1,887.96) + ECNS ($1,800.00) = <strong>$3,687.96/year</strong> in provincial child benefits alone — higher than <a href="/blog/ontario-child-benefit-guide/">Ontario Child Benefit</a> ($1,760/year), <a href="/blog/nova-scotia-child-benefit-guide/">Nova Scotia Child Benefit</a> ($1,524.96/year), and <a href="/blog/new-brunswick-child-tax-benefit-guide/">New Brunswick Child Tax Benefit</a> ($250–$500/year).</li>
<li><strong>Large families (3–4 children):</strong> Because NLCB increases with each additional child ($157.33 → $166.83 → $179.16 → $192.50/month), a four-child low-income family receives <strong>$8,349.84/year</strong> in NLCB before even adding ECNS or the quarterly Newfoundland and Labrador Income Supplement (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">CRA NL</a>).</li>
</ul>

<h2 id="practical-checklist-for-newfoundland-and-labrador-parents">Practical checklist for Newfoundland and Labrador parents</h2>

<ol>
<li><strong>Expecting a baby?</strong> Call Newfoundland and Labrador's Department of Children, Seniors and Social Development at <strong>1-800-508-4788</strong> to apply for the provincially administered <strong>pre-natal portion</strong> of the Prenatal–Early Childhood Nutrition Supplement (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">CRA NL</a>; <a href="https://www.gov.nl.ca/fin/tax-programs-incentives/personal/nlchildbenefit/">NL Finance</a>).</li>
<li><strong>Register your newborn for the CCB immediately at birth</strong> so CRA automatically activates both NLCB and the $150/month post-natal ECNS without a separate application.</li>
<li><strong>File both spouses' T1 returns by April 30 every year</strong>, even with $0 income, so your July 20 annual reset runs without interruption.</li>
<li><strong>Watch the $38,193 AFNI cutoff</strong> if you have children under age 5, and claim all eligible line 23600 deductions (child care expenses, RRSPs, FHSAs).</li>
<li><strong>Check for the quarterly NL Income Supplement</strong> ($520 single / $589 couple + $231 per child under 19) on <strong>January 5, April 5, July 5, and October 5, 2027</strong> alongside your federal CGEB (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">CRA NL</a>; <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">CRA Payment Dates</a>).</li>
</ol>

<h2 id="shared-custody-marital-status-changes-and-moving-into-or-out-of-newfoundland-and-labrador">Shared custody, marital status changes, and moving into or out of Newfoundland and Labrador</h2>

<p>Because the Canada Revenue Agency administers both the Newfoundland and Labrador Child Benefit and the post-natal Early Childhood Nutrition Supplement directly inside the federal Canada Child Benefit system (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">CRA NL</a>; <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-much.html">CRA CCB How Much</a>), life changes follow the exact federal CCB rules:</p>

<ul>
<li><strong>Shared custody (40% to 60% time with each parent):</strong> Each eligible parent receives 50% of the NLCB and ECNS entitlement they would receive if the child lived with them full-time, calculated independently using each parent's own household AFNI.</li>
<li><strong>Separation or divorce:</strong> Once you have lived apart for at least 90 consecutive days due to a relationship breakdown, update your marital status in CRA My Account so your AFNI is recalculated on your single income alone.</li>
<li><strong>Moving provinces:</strong> Moving into or out of Newfoundland and Labrador automatically updates your provincial child benefit once you update your address with the CRA. If you move out of NL, NLCB and ECNS stop and your new province's CRA-administered child benefit (if any) starts automatically.</li>
</ul>

<h2>Frequently asked questions</h2>

<h3>How much is the Newfoundland and Labrador Child Benefit in 2026–27?</h3>

<p>For July 2026 to June 2027, monthly maximums are <strong>$157.33</strong> for the 1st child, <strong>$166.83</strong> for the 2nd child, <strong>$179.16</strong> for the 3rd child, and <strong>$192.50</strong> for each additional child under 18 (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">CRA NL</a>).</p>

<h3>What is the income limit for the Newfoundland and Labrador Child Benefit?</h3>

<p>Families with adjusted family net income below <strong>$20,397</strong> receive the full benefit. Families between <strong>$20,397 and $38,193</strong> receive a partial benefit, and eligibility ends above <strong>$38,193</strong> (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">CRA NL</a>; <a href="https://www.gov.nl.ca/sswb/policymanual/files/NL-Child-Benefit.pdf">NL Policy Manual</a>).</p>

<h3>Who gets the $150/month Early Childhood Nutrition Supplement?</h3>

<p>Any family eligible for at least <strong>$1.00 of NLCB</strong> who has a child under <strong>age 5</strong> automatically receives <strong>$150 per month</strong> per child under 5 inside their monthly CCB/NLCB deposit. Expectant parents can apply separately for the pre-natal portion through the province at 1-800-508-4788 (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">CRA NL</a>; <a href="https://www.gov.nl.ca/sswb/policymanual/files/NL-Child-Benefit.pdf">NL Policy Manual</a>).</p>

<h3>Do I need to apply separately for the NLCB?</h3>

<p>No. Applying for the federal Canada Child Benefit and filing your annual T1 return automatically enrols you (<a href="https://www.gov.nl.ca/sswb/policymanual/files/NL-Child-Benefit.pdf">NL Policy Manual</a>).</p>

<h3>Can the Newfoundland and Labrador Child Benefit be garnished?</h3>

<p>No. According to the <a href="https://www.gov.nl.ca/sswb/policymanual/files/NL-Child-Benefit.pdf">NL Policy Manual</a>, the NLCB cannot be garnished, and in the case of a benefit overpayment, CRA recovery is capped at 50% of the monthly NLCB payment.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">Canada Revenue Agency — Province of Newfoundland and Labrador provincial and territorial programs</a>, reviewed December 31, 2026</li>
<li><a href="https://www.gov.nl.ca/fin/tax-programs-incentives/personal/nlchildbenefit/">Government of Newfoundland and Labrador — Newfoundland and Labrador Child Benefit and PECNS</a>, reviewed December 31, 2026</li>
<li><a href="https://www.gov.nl.ca/sswb/policymanual/files/NL-Child-Benefit.pdf">Government of Newfoundland and Labrador — Income and Employment Support Policy Manual: Newfoundland and Labrador Child Benefit</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">Canada Revenue Agency — Payment dates for CRA-administered benefits and credits</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-much.html">Canada Revenue Agency — Canada child benefit: How much you can get</a>, reviewed December 31, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/canada-child-benefit-optimization-canada/">Canada Child Benefit: The July Reset and Adjusted Family Net Income</a></li>
<li><a href="/blog/nova-scotia-child-benefit-guide/">Nova Scotia Child Benefit: 2026–27 Rates, Income &amp; Payments</a></li>
<li><a href="/blog/new-brunswick-child-tax-benefit-guide/">New Brunswick Child Tax Benefit &amp; Working Income Supplement</a></li>
<li><a href="/blog/ontario-child-benefit-guide/">Ontario Child Benefit: 2026–27 Amounts, Threshold &amp; Payments</a></li>
<li><a href="/blog/quebec-family-allowance-guide/">Quebec Family Allowance (Allocation famille): 2026 Amounts</a></li>
</ul>

<div class="cta-section">
<p><strong>Stacking Newfoundland & Labrador family benefits?</strong></p>
<p>The Canadian Government Benefits Guide walks through the Canada Child Benefit, provincial child benefits, income thresholds and stacking strategies across Canada. $29 CAD.</p>
<a href="/ebooks/government-benefits-guide/" class="cta-button">Get the Canadian Government Benefits Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const newfoundlandLabradorChildBenefitGuidePost = batchPost({
  date: D,
  category: "Government Benefits",
  categorySlug: "government-benefits",
  subcategory: "family-child",
  slug: "newfoundland-labrador-child-benefit-guide",
  title: "Newfoundland & Labrador Child Benefit: 2026–27 Rates & ECNS",
  excerpt: "Newfoundland and Labrador Child Benefit (NLCB) pays $157.33 to $192.50/month per child in 2026–27, plus $150/month Early Childhood Nutrition Supplement under age 5.",
  content,
});
