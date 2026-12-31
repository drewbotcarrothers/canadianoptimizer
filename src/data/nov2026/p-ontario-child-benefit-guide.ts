import { batchFooter, batchPost } from './types';

const D = '2026-12-31';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on December 31, 2026. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with the CRA or the provincial program office, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
Low- to moderate-income Ontario families raising children under 18 receive a tax-free monthly provincial top-up called the Ontario Child Benefit (OCB), delivered automatically inside their monthly Canada Child Benefit payment. This guide covers the July 2026 to June 2027 maximum amounts, the $26,865 adjusted family net income threshold and the 2027 payment schedule, and sits inside our <a href="/category/government-benefits/family-child/">family and child benefits hub</a>.
</div>

<p>For the July 2026 to June 2027 benefit year, the Ontario Child Benefit (OCB) pays up to $146.66 per month — $1,760 per year — tax-free for each child under age 18. Full payments go to Ontario families with 2025 adjusted family net income up to $26,865, with partial payments above that threshold. There is no separate application: applying for the federal CCB and filing taxes annually enrols you automatically.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>For July 2026 to June 2027, the maximum Ontario Child Benefit is $146.66 per month ($1,760 per year) for each child under 18 years of age.</li>
<li>Families with 2025 adjusted family net income (AFNI) of $26,865 or less receive the maximum per-child benefit; families above $26,865 may receive a partial benefit.</li>
<li>OCB is completely tax-free, funded by the Province of Ontario, and combined with the federal Canada Child Benefit (CCB) into a single monthly CRA deposit.</li>
<li>No separate provincial application is required: applying for the federal CCB and filing annual T1 tax returns (for both spouses, if applicable) triggers automatic OCB assessment.</li>
<li>2027 combined CCB + OCB payments arrive on the 20th of most months (including January 20, February 19, March 19, April 20, May 20, June 18, July 20, August 20, September 20, October 20, November 19 and December 13, 2027).</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: Pairs CRA's July 2026–June 2027 OCB monthly rate ($146.66/child) and $26,865 AFNI threshold with Ontario's $1,760/year figure, 2027 CCB/OCB payment calendar, and AFNI-reduction strategies for Ontario families.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-is-the-ontario-child-benefit-ocb-and-how-much-does-it-pay-in-2026-27">What is the Ontario Child Benefit (OCB) and how much does it pay in 2026–27?</a></li>
<li><a href="#who-qualifies-for-the-ontario-child-benefit">Who qualifies for the Ontario Child Benefit?</a></li>
<li><a href="#how-adjusted-family-net-income-afni-and-the-26-865-threshold-work">How Adjusted Family Net Income (AFNI) and the $26,865 threshold work</a></li>
<li><a href="#shared-custody-marital-status-changes-and-moving-provinces">Shared custody, marital status changes, and moving provinces</a></li>
<li><a href="#2027-ontario-child-benefit-payment-dates">2027 Ontario Child Benefit payment dates</a></li>
<li><a href="#practical-ways-to-protect-your-ocb-through-line-23600-deductions">Practical ways to protect your OCB through line 23600 deductions</a></li>
<li><a href="#how-ontario-child-benefit-compares-with-neighbouring-provinces">How Ontario Child Benefit compares with neighbouring provinces</a></li>
<li><a href="#what-to-do-if-your-ontario-child-benefit-suddenly-drops-or-stops">What to do if your Ontario Child Benefit suddenly drops or stops</a></li>
</ul>
</nav>

<h2 id="what-is-the-ontario-child-benefit-ocb-and-how-much-does-it-pay-in-2026-27">What is the Ontario Child Benefit (OCB) and how much does it pay in 2026–27?</h2>

<p>The Ontario Child Benefit (OCB) is a tax-free monthly payment funded entirely by the Province of Ontario and administered by the Canada Revenue Agency (CRA) to help low- and moderate-income Ontario families with the cost of raising children under age 18. According to the <a href="https://www.ontario.ca/page/ontario-child-benefit">Government of Ontario Child Benefit page</a>, the OCB supports roughly <strong>1 million children in over 500,000 Ontario families</strong>.</p>

<p>For the <strong>July 2026 to June 2027</strong> benefit year (calculated from your 2025 T1 income tax return), <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">Canada.ca's Province of Ontario programs page</a> and <a href="https://www.ontario.ca/page/ontario-child-benefit">ontario.ca</a> publish the following maximum amounts:</p>

<ul>
<li><strong>Monthly maximum per child under 18:</strong> <strong>$146.66 per month</strong> (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">CRA Ontario</a>)</li>
<li><strong>Annual maximum per child under 18:</strong> <strong>up to $1,760 per year</strong> (<a href="https://www.ontario.ca/page/ontario-child-benefit">Ontario Child Benefit</a>)</li>
<li><strong>Full-benefit income threshold:</strong> <strong>Adjusted family net income (AFNI) of $26,865 or less</strong> (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">CRA Ontario</a>)</li>
</ul>

<p>Unlike the federal <a href="/blog/canada-child-benefit-optimization-canada/">Canada Child Benefit</a>, which pays a higher amount for children under age 6 than for children aged 6 to 17, the Ontario Child Benefit pays the <strong>same maximum per child</strong> regardless of whether the child is an infant or a 17-year-old.</p>

<table>
<caption>Ontario Child Benefit 2026–27 maximum payments by number of children (AFNI ≤ $26,865)</caption>
<thead><tr><th>Number of children under 18</th><th>Maximum monthly OCB</th><th>Maximum annual OCB</th></tr></thead>
<tbody>
<tr><td>1 child</td><td>$146.66</td><td>$1,760.00</td></tr>
<tr><td>2 children</td><td>$293.33</td><td>$3,520.00</td></tr>
<tr><td>3 children</td><td>$440.00</td><td>$5,280.00</td></tr>
<tr><td>4 children</td><td>$586.66</td><td>$7,040.00</td></tr>
</tbody>
</table>

<p>(Note: $1,760 ÷ 12 = $146.666..., which the CRA displays as $146.66/month per child on <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">Canada.ca</a>.)</p>

<h2 id="who-qualifies-for-the-ontario-child-benefit">Who qualifies for the Ontario Child Benefit?</h2>

<p>Because the CRA administers OCB directly inside the federal Canada Child Benefit system, eligibility follows the federal CCB criteria plus Ontario residency (<a href="https://www.ontario.ca/page/ontario-child-benefit">Ontario Child Benefit</a>; <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/who-apply.html">CRA CCB Who Can Apply</a>):</p>

<ol>
<li><strong>Ontario residency:</strong> You live in Ontario.</li>
<li><strong>Qualifying child:</strong> You live with a child under <strong>18 years of age</strong> and are primarily responsible for the care and upbringing of that child.</li>
<li><strong>CCB enrolment:</strong> You have applied for and qualify for the federal <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit.html">Canada Child Benefit</a>.</li>
<li><strong>Annual tax filing:</strong> You (and your spouse or common-law partner, if you have one) file a T1 income tax and benefit return every year, even if you have no income to report.</li>
<li><strong>Income eligibility:</strong> Your adjusted family net income is at or below the OCB phase-out ceiling for your family size.</li>
</ol>

<p>There is <strong>no separate application</strong> for the Ontario Child Benefit. When you register a newborn (via Ontario's Automated Benefits Application at birth registration) or apply for the federal CCB through CRA My Account, the CRA automatically assesses your eligibility for OCB (<a href="https://www.ontario.ca/page/ontario-child-benefit">Ontario Child Benefit</a>).</p>

<h2 id="how-adjusted-family-net-income-afni-and-the-26-865-threshold-work">How Adjusted Family Net Income (AFNI) and the $26,865 threshold work</h2>

<p>Every July, the CRA recalculates your OCB alongside your federal CCB using your prior-year <strong>Adjusted Family Net Income (AFNI)</strong>. According to <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-much.html">Canada.ca's CCB calculation guide</a>, AFNI is defined as:</p>

<ul>
<li>Your <strong>family net income</strong> (line <strong>23600</strong> of your T1 return, plus line <strong>23600</strong> of your spouse's or common-law partner's T1 return, if applicable),</li>
<li><strong>Minus</strong> any Universal Child Care Benefit (UCCB) and Registered Disability Savings Plan (RDSP) income reported on lines 11700 and 12500,</li>
<li><strong>Plus</strong> any UCCB and RDSP repayments deducted on lines 21300 and 23200.</li>
</ul>

<p>For the July 2026 to June 2027 benefit year, Ontario families with 2025 AFNI of <strong>$26,865 or less</strong> receive the full <strong>$1,760 per child</strong> ($146.66/month). Families whose AFNI exceeds <strong>$26,865</strong> receive a <strong>partial benefit</strong> reduced gradually as income rises (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">CRA Ontario</a>). Because the partial benefit scales with the number of children in your care, a three-child household remains eligible for a partial OCB at a significantly higher income than a one-child household. You can check your exact personalized dollar amount using the official CRA Child and Family Benefits Calculator linked from <a href="https://www.ontario.ca/page/ontario-child-benefit">ontario.ca</a> and <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">Canada.ca</a>.</p>

<div class="example-box">
<strong>Example: Illustration — Stacking OCB and the July reset for an Ontario family with two children</strong>
<p>Suppose an illustrative single parent in Ontario has two children under 18 and a 2025 AFNI of $25,000 (below the $26,865 full-benefit threshold).</p>
<div class="example-calculation"><div class="line"><span>Monthly Ontario Child Benefit ($146.66 × 2)</span><span>$293.33/month</span></div>
<div class="line"><span>Annual Ontario Child Benefit ($1,760 × 2)</span><span>$3,520.00/year</span></div>
<div class="line"><span>Delivery method</span><span>Combined automatically with the monthly federal Canada Child Benefit into one tax-free CRA deposit</span></div></div>
<p>If that illustrative parent later takes a higher-paying job in 2026 that raises 2026 AFNI above $26,865, their OCB does not drop mid-year — it stays at the 2026–27 level through June 2027 and recalculates on <strong>July 20, 2027</strong> based on the 2026 tax return.</p>
</div>

<h2 id="shared-custody-marital-status-changes-and-moving-provinces">Shared custody, marital status changes, and moving provinces</h2>

<p>Life changes affect your Ontario Child Benefit on the exact same rules as the federal CCB (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-much.html">CRA CCB How Much</a>):</p>

<ul>
<li><strong>Shared custody (40% to 60% time with each parent):</strong> Each eligible parent receives <strong>50%</strong> of the OCB amount they would have received if the child lived with them full-time, calculated separately using each parent's own household AFNI. See our detailed guide on <a href="/blog/ccb-shared-custody-canada/">CCB and shared custody in Canada</a>.</li>
<li><strong>Change in marital status:</strong> If you separate for at least 90 consecutive days, marry, or begin a common-law relationship (after 12 months of living together, or immediately if you share a child), notify the CRA promptly. Recomputing AFNI on one income instead of two after a separation often restores full OCB eligibility.</li>
<li><strong>Moving into or out of Ontario:</strong> Because OCB is funded by Ontario, moving to Quebec, Alberta, or BC switches your provincial child benefit to that province's program (for example, the <a href="/blog/quebec-family-allowance-guide/">Quebec Family Allowance</a> or <a href="/blog/alberta-child-and-family-benefit-guide/">Alberta Child and Family Benefit</a>).</li>
</ul>

<h2 id="2027-ontario-child-benefit-payment-dates">2027 Ontario Child Benefit payment dates</h2>

<p>The CRA delivers your Ontario Child Benefit in the <strong>exact same monthly payment</strong> as the federal Canada Child Benefit (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">CRA Ontario</a>). According to <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">Canada.ca's CRA benefit payment dates schedule</a>, all 12 monthly CCB + OCB payment dates in <strong>2027</strong> are:</p>

<table>
<caption>2027 CRA payment dates for combined CCB and Ontario Child Benefit</caption>
<thead><tr><th>Month (2027)</th><th>Payment date</th><th>Benefit year</th></tr></thead>
<tbody>
<tr><td>January</td><td>January 20, 2027</td><td>July 2026 – June 2027</td></tr>
<tr><td>February</td><td>February 19, 2027</td><td>July 2026 – June 2027</td></tr>
<tr><td>March</td><td>March 19, 2027</td><td>July 2026 – June 2027</td></tr>
<tr><td>April</td><td>April 20, 2027</td><td>July 2026 – June 2027</td></tr>
<tr><td>May</td><td>May 20, 2027</td><td>July 2026 – June 2027</td></tr>
<tr><td>June</td><td>June 18, 2027</td><td>July 2026 – June 2027</td></tr>
<tr><td>July (annual reset)</td><td>July 20, 2027</td><td>July 2027 – June 2028</td></tr>
<tr><td>August</td><td>August 20, 2027</td><td>July 2027 – June 2028</td></tr>
<tr><td>September</td><td>September 20, 2027</td><td>July 2027 – June 2028</td></tr>
<tr><td>October</td><td>October 20, 2027</td><td>July 2027 – June 2028</td></tr>
<tr><td>November</td><td>November 19, 2027</td><td>July 2027 – June 2028</td></tr>
<tr><td>December</td><td>December 13, 2027</td><td>July 2027 – June 2028</td></tr>
</tbody>
</table>

<p>If your payment does not arrive on the scheduled date, the CRA asks families to wait <strong>5 working days</strong> before calling CRA benefits enquiries at <strong>1-800-387-1193</strong> (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">CRA Payment Dates</a>; <a href="https://www.ontario.ca/page/ontario-child-benefit">Ontario Child Benefit</a>).</p>

<h2 id="practical-ways-to-protect-your-ocb-through-line-23600-deductions">Practical ways to protect your OCB through line 23600 deductions</h2>

<p>Because the OCB uses <strong>adjusted family net income</strong> (line 23600), households whose income sits in the OCB phase-out range above <strong>$26,865</strong> get an outsized return on any legitimate deduction that reduces line 23600:</p>

<ul>
<li><strong>Child care expense deductions (Form T778):</strong> Lowering net income for daycare, after-school care, or summer camps reduces AFNI directly.</li>
<li><strong>RRSP and FHSA contributions:</strong> Every dollar deducted reduces AFNI for the following July–June benefit year, increasing both your federal CCB and your provincial OCB simultaneously.</li>
<li><strong>Filing both spouses' returns on time:</strong> Even if one parent had $0 income while caring for young children, both spouses must file by April 30 so the July 20 recalculation runs without interruption.</li>
</ul>

<div class="warning-box"><p><strong>Common mistakes:</strong> The number-one cause of a sudden July OCB drop or pause is a late tax return by either spouse. File both returns by April 30 every year, even with zero income, and verify your updated notice in CRA My Account every June.</p></div>

<h2 id="how-ontario-child-benefit-compares-with-neighbouring-provinces">How Ontario Child Benefit compares with neighbouring provinces</h2>

<p>Parents comparing the cost of raising children across Canada often look only at the federal Canada Child Benefit, overlooking how sharply provincial child benefits vary by province:</p>

<ul>
<li><strong>Ontario Child Benefit (2026–27):</strong> Up to <strong>$146.66/month</strong> (<strong>$1,760/year</strong>) per child under 18; full benefit up to <strong>$26,865</strong> AFNI, with partial benefits above that threshold (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">CRA Ontario</a>; <a href="https://www.ontario.ca/page/ontario-child-benefit">Ontario Child Benefit</a>).</li>
<li><strong><a href="/blog/quebec-family-allowance-guide/">Quebec Family Allowance</a> (2026):</strong> Up to <strong>$3,006/year</strong> per child for two-parent families ($4,061 for one child, single parent) and a universal guaranteed floor ($1,196 two-parent / $1,617 single-parent) that never phases out to $0.</li>
<li><strong><a href="/blog/nova-scotia-child-benefit-guide/">Nova Scotia Child Benefit</a> (2026–27):</strong> Up to <strong>$127.08/month</strong> (<strong>$1,524.96/year</strong>) per child under 18, phasing out between $26,000 and $34,000 AFNI.</li>
<li><strong><a href="/blog/newfoundland-labrador-child-benefit-guide/">Newfoundland and Labrador Child Benefit</a> (2026–27):</strong> <strong>$157.33/month</strong> for the first child up to <strong>$192.50/month</strong> for the fourth+ child, plus <strong>$150/month</strong> per child under age 5.</li>
</ul>

<h2 id="what-to-do-if-your-ontario-child-benefit-suddenly-drops-or-stops">What to do if your Ontario Child Benefit suddenly drops or stops</h2>

<p>Because OCB is combined with the federal CCB into a single monthly deposit, a sudden drop in your July 20 payment usually traces back to one of five fixable causes:</p>

<ol>
<li><strong>Late or missing T1 tax return by either spouse:</strong> The CRA cannot calculate AFNI until both spouses' 2025/2026 returns are assessed. Filing the missing return restores payments retroactively.</li>
<li><strong>A child turning 18:</strong> OCB ends the month after a child's 18th birthday, just like the federal CCB.</li>
<li><strong>Prior-year income rose above $26,865:</strong> One-time taxable events — such as an RRSP withdrawal, taxable capital gain, or lump-sum retroactive pay — push line 23600 higher and reduce OCB for the entire following July–June cycle.</li>
<li><strong>Unreported separation or shared-custody update:</strong> Failing to update marital status after 90 days of separation keeps both ex-spouses' incomes combined on your benefit notice.</li>
<li><strong>CRA review letter unanswered:</strong> If the CRA sends a request to confirm residency or primary caregiver status in CRA My Account, respond promptly with supporting documents (school records, lease, or childcare receipts) so payments do not pause.</li>
</ol>

<h2>Frequently asked questions</h2>

<h3>How much is the Ontario Child Benefit per child in 2026–27?</h3>

<p>For July 2026 to June 2027, the maximum Ontario Child Benefit is <strong>$146.66 per month</strong> (<strong>up to $1,760 per year</strong>) for each child under 18 (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">CRA Ontario</a>; <a href="https://www.ontario.ca/page/ontario-child-benefit">Ontario Child Benefit</a>).</p>

<h3>What is the income limit for the full Ontario Child Benefit in 2026–27?</h3>

<p>Families with 2025 adjusted family net income of <strong>$26,865 or less</strong> qualify for the full per-child amount. Families with adjusted family net income above $26,865 may still receive a partial benefit depending on income and family size (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">CRA Ontario</a>).</p>

<h3>Do I have to apply separately for the Ontario Child Benefit?</h3>

<p>No. When you apply for the federal Canada Child Benefit and file your annual income tax return, the CRA automatically assesses your eligibility for the Ontario Child Benefit (<a href="https://www.ontario.ca/page/ontario-child-benefit">Ontario Child Benefit</a>).</p>

<h3>Is the Ontario Child Benefit taxable?</h3>

<p>No. The Ontario Child Benefit is completely tax-free and does not need to be reported as income on your tax return (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">CRA Ontario</a>).</p>

<h3>What phone number do I call with questions about my OCB payment?</h3>

<p>For payment or calculation questions, call the Canada Revenue Agency at <strong>1-800-387-1193</strong> (TTY <strong>1-800-665-0354</strong>). For Ontario provincial policy questions, Ontario's Ministry of Children, Community and Social Services can be reached at <strong>1-888-789-4199</strong> (<a href="https://www.ontario.ca/page/ontario-child-benefit">Ontario Child Benefit</a>; <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">CRA Ontario</a>).</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.ontario.ca/page/ontario-child-benefit">Government of Ontario — Ontario Child Benefit</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html">Canada Revenue Agency — Province of Ontario provincial and territorial programs</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/who-apply.html">Canada Revenue Agency — Canada child benefit: Who can apply</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit.html">Canada Revenue Agency — Canada child benefit (CCB)</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-much.html">Canada Revenue Agency — Canada child benefit: How much you can get</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">Canada Revenue Agency — Payment dates for CRA-administered benefits and credits</a>, reviewed December 31, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/canada-child-benefit-optimization-canada/">Canada Child Benefit: The July Reset and Adjusted Family Net Income</a></li>
<li><a href="/blog/why-did-my-ccb-change/">Why Did My CCB Change? The July Reset and Other Causes</a></li>
<li><a href="/blog/ccb-shared-custody-canada/">Canada Child Benefit and Shared Custody: How the CRA Splits It</a></li>
<li><a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit: OEPTC, NOEC and Sales Tax Credit Explained</a></li>
<li><a href="/blog/quebec-family-allowance-guide/">Quebec Family Allowance (Allocation famille): 2026 Amounts</a></li>
<li><a href="/blog/new-brunswick-child-tax-benefit-guide/">New Brunswick Child Tax Benefit &amp; Working Income Supplement</a></li>
</ul>

<div class="cta-section">
<p><strong>Maximizing Ontario and federal family benefits?</strong></p>
<p>The Canadian Government Benefits Guide walks through the Canada Child Benefit, provincial child benefits, income thresholds and stacking strategies across Canada. $29 CAD.</p>
<a href="/ebooks/government-benefits-guide/" class="cta-button">Get the Canadian Government Benefits Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const ontarioChildBenefitGuidePost = batchPost({
  date: D,
  category: "Government Benefits",
  categorySlug: "government-benefits",
  subcategory: "family-child",
  slug: "ontario-child-benefit-guide",
  title: "Ontario Child Benefit: 2026–27 Amounts, Threshold & Payments",
  excerpt: "Ontario Child Benefit (OCB) pays up to $1,760/year ($146.66/month) per child under 18 for July 2026–June 2027, phasing out above $26,865 AFNI. Full rules and dates.",
  content,
});
