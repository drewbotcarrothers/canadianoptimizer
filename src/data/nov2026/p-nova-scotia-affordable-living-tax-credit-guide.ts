import { batchFooter, batchPost } from './types';

const D = '2026-12-31';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on December 31, 2026. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with the CRA or the provincial program office, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
Low- and modest-income Nova Scotia residents receive an automatic quarterly tax-free payment from the CRA called the Nova Scotia Affordable Living Tax Credit (NSALTC), designed to help offset the provincial portion of the HST. This guide explains the July 2026 to June 2027 amounts, exact 5% phase-out cutoffs by family size and 2027 payment dates, and sits inside our <a href="/category/government-benefits/provincial-programs/">provincial and territorial benefits hub</a>.
</div>

<p>For July 2026 to June 2027, the Nova Scotia Affordable Living Tax Credit (NSALTC) pays a maximum annual tax-free credit of $255.00 for an individual or a couple, plus $60.00 for each child. The credit is reduced by 5% of adjusted family net income over $30,000, phasing out completely at $35,100 for a single adult or couple without children. Payments are issued quarterly with the federal CGEB.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>For July 2026 to June 2027, the NSALTC base amount is $255.00 per year for an individual OR a couple (not doubled for couples), plus $60.00 per year for each eligible child.</li>
<li>The credit is reduced by 5% of 2025 adjusted family net income (AFNI) over $30,000 — meaning a household with no children reaches $0 at $35,100 AFNI, while a family with two children reaches $0 at $37,500.</li>
<li>NSALTC is tax-free, fully funded by Nova Scotia, and administered automatically by the CRA with no separate application required beyond filing your annual T1 return.</li>
<li>Payments are combined with the federal Canada Groceries and Essentials Benefit (formerly GST/HST credit) and issued quarterly on January 5, April 5, July 5 and October 5, 2027.</li>
<li>Eligible Nova Scotia families with children under 18 can stack NSALTC alongside the separate Nova Scotia Child Benefit ($127.08/month per child for 2026–27).</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: Breaks down CRA's 2026–27 NSALTC rules ($255 base + $60/child, 5% reduction above $30,000 AFNI) alongside exact zero-out cutoffs by family size ($35,100 single/couple to $38,700 for three children) and 2027 quarterly dates.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-is-the-nova-scotia-affordable-living-tax-credit-nsaltc">What is the Nova Scotia Affordable Living Tax Credit (NSALTC)?</a></li>
<li><a href="#crucial-quirk-why-couples-receive-the-same-255-base-as-single-adults">Crucial quirk: why couples receive the same $255 base as single adults</a></li>
<li><a href="#exact-2026-27-maximums-and-zero-out-cutoffs-by-family-size">Exact 2026–27 maximums and zero-out cutoffs by family size</a></li>
<li><a href="#who-qualifies-for-the-nova-scotia-affordable-living-tax-credit">Who qualifies for the Nova Scotia Affordable Living Tax Credit?</a></li>
<li><a href="#2027-quarterly-payment-dates-and-how-nsaltc-is-delivered">2027 quarterly payment dates and how NSALTC is delivered</a></li>
<li><a href="#stacking-nsaltc-with-the-nova-scotia-child-benefit-and-federal-credits">Stacking NSALTC with the Nova Scotia Child Benefit and federal credits</a></li>
<li><a href="#how-adjusted-family-net-income-afni-is-calculated-for-nsaltc">How Adjusted Family Net Income (AFNI) is calculated for NSALTC</a></li>
<li><a href="#what-happens-when-your-household-changes-mid-year">What happens when your household changes mid-year?</a></li>
<li><a href="#how-nsaltc-compares-with-neighbouring-atlantic-provincial-sales-tax-credits">How NSALTC compares with neighbouring Atlantic provincial sales-tax credits</a></li>
</ul>
</nav>

<h2 id="what-is-the-nova-scotia-affordable-living-tax-credit-nsaltc">What is the Nova Scotia Affordable Living Tax Credit (NSALTC)?</h2>

<p>The Nova Scotia Affordable Living Tax Credit (NSALTC) is a tax-free quarterly payment funded by the Province of Nova Scotia and administered by the Canada Revenue Agency (CRA). Originally introduced under the <a href="https://novascotia.ca/JUST/Regulations/regs/incaffordable.htm">Nova Scotia Affordable Living Tax Credit Regulations</a> to help offset the provincial HST rate and make everyday essentials more affordable for low- and modest-income households, the credit is paid automatically alongside the federal <strong>Canada Groceries and Essentials Benefit (CGEB)</strong> (formerly known as the GST/HST credit) (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">CRA Province of Nova Scotia</a>).</p>

<p>For the <strong>July 2026 to June 2027</strong> benefit year (calculated from your 2025 T1 income tax return), <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">Canada.ca's Nova Scotia provincial programs page</a> publishes the exact credit amounts and reduction formula:</p>

<ul>
<li><strong>Base amount:</strong> <strong>$255.00 per year</strong> for an <strong>individual or a couple</strong></li>
<li><strong>Child amount:</strong> <strong>$60.00 per year</strong> for <strong>each eligible child</strong></li>
<li><strong>Phase-out threshold:</strong> <strong>$30,000</strong> in adjusted family net income (AFNI)</li>
<li><strong>Phase-out rate:</strong> Reduced by <strong>5%</strong> of AFNI over <strong>$30,000</strong></li>
</ul>

<h2 id="crucial-quirk-why-couples-receive-the-same-255-base-as-single-adults">Crucial quirk: why couples receive the same $255 base as single adults</h2>

<p>One detail in the <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">CRA Nova Scotia rules</a> surprises many married and common-law couples: unlike the federal CGEB or the <a href="/blog/saskatchewan-low-income-tax-credit-guide/">Saskatchewan Low-Income Tax Credit</a> (which pays $460 for the individual plus another $460 for a spouse), Nova Scotia's base amount is <strong>$255.00 for an individual OR a couple</strong>. Having a spouse or common-law partner does <strong>not</strong> double the $255 base, and the <strong>$30,000</strong> phase-out threshold applies to your <strong>combined</strong> adjusted family net income.</p>

<p>That creates a steep marriage/cohabitation effect when two low-income individuals move in together or marry in Nova Scotia: two single adults each earning $25,000 separately would collect $255 each ($510 combined), whereas as a common-law or married couple with $50,000 combined AFNI they exceed the $35,100 couple cutoff and receive <strong>$0</strong> from NSALTC.</p>

<h2 id="exact-2026-27-maximums-and-zero-out-cutoffs-by-family-size">Exact 2026–27 maximums and zero-out cutoffs by family size</h2>

<p>Because the reduction formula is an exact <strong>5% of AFNI over $30,000</strong> (every $1,000 of income above $30,000 cuts the annual credit by $50, and each $60 child add-on extends the cutoff by $60 ÷ 0.05 = <strong>$1,200</strong>), you can calculate the exact maximum and zero-out cutoff for any household size directly from <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">Canada.ca's formula</a>.</p>

<table>
<caption>Nova Scotia Affordable Living Tax Credit maximums and exact phase-out cutoffs (July 2026 – June 2027)</caption>
<thead><tr><th>Household configuration</th><th>Annual maximum</th><th>Quarterly maximum (÷ 4)</th><th>Phase-out begins (AFNI)</th><th>Credit reaches $0 (AFNI)</th></tr></thead>
<tbody>
<tr><td>Single adult, no children</td><td>$255.00</td><td>$63.75</td><td>$30,000</td><td>$35,100</td></tr>
<tr><td>Couple, no children</td><td>$255.00</td><td>$63.75</td><td>$30,000</td><td>$35,100</td></tr>
<tr><td>Individual or couple, 1 child</td><td>$315.00</td><td>$78.75</td><td>$30,000</td><td>$36,300</td></tr>
<tr><td>Individual or couple, 2 children</td><td>$375.00</td><td>$93.75</td><td>$30,000</td><td>$37,500</td></tr>
<tr><td>Individual or couple, 3 children</td><td>$435.00</td><td>$108.75</td><td>$30,000</td><td>$38,700</td></tr>
<tr><td>Individual or couple, 4 children</td><td>$495.00</td><td>$123.75</td><td>$30,000</td><td>$39,900</td></tr>
</tbody>
</table>

<div class="example-box">
<strong>Example: Illustration — Calculating 2026–27 NSALTC for a Nova Scotia family with two children</strong>
<p>Suppose an illustrative Nova Scotia household with two children under 19 reports a 2025 adjusted family net income of $34,000. Using CRA's official 2026–27 formula ($255 base + $60 per child, reduced by 5% of AFNI over $30,000):</p>
<div class="example-calculation"><div class="line"><span>Base amount + 2 children ($255 + $60 + $60)</span><span>$375.00/year</span></div>
<div class="line"><span>AFNI above $30,000 ($34,000 − $30,000)</span><span>$4,000.00</span></div>
<div class="line"><span>Phase-out reduction ($4,000 × 5%)</span><span>−$200.00/year</span></div>
<div class="line"><span>Net annual NSALTC ($375 − $200)</span><span>$175.00/year</span></div>
<div class="line"><span>Quarterly NSALTC payment ($175 ÷ 4)</span><span>$43.75 per quarter</span></div></div>
<p>If that same illustrative household had an AFNI of $38,000 instead, the 5% reduction ($400) would exceed their $375 maximum, leaving $0 in NSALTC for the 2026–27 benefit year.</p>
</div>

<h2 id="who-qualifies-for-the-nova-scotia-affordable-living-tax-credit">Who qualifies for the Nova Scotia Affordable Living Tax Credit?</h2>

<p>Under <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">Canada.ca</a> and the <a href="https://novascotia.ca/JUST/Regulations/regs/incaffordable.htm">Nova Scotia Affordable Living Tax Credit Regulations</a>, you qualify if you meet these conditions:</p>

<ul>
<li><strong>Nova Scotia residency:</strong> You are a resident of Nova Scotia for tax purposes.</li>
<li><strong>Federal CGEB eligibility:</strong> You meet the CRA eligibility criteria for the Canada Groceries and Essentials Benefit (generally age 19 or older, or under 19 with a spouse/common-law partner or a child living with you).</li>
<li><strong>Annual tax filing:</strong> You (and your spouse or common-law partner, if you have one) file an annual T1 income tax and benefit return with the CRA, even if your income is $0.</li>
<li><strong>Income below the cutoff:</strong> Your prior-year adjusted family net income is below the zero-out threshold for your family size ($35,100 with no children, plus $1,200 per child).</li>
</ul>

<h2 id="2027-quarterly-payment-dates-and-how-nsaltc-is-delivered">2027 quarterly payment dates and how NSALTC is delivered</h2>

<p>You do <strong>not</strong> apply separately for the Nova Scotia Affordable Living Tax Credit. Once you file your annual T1 tax return, the CRA automatically calculates your entitlement and combines your NSALTC with your quarterly federal <strong>Canada Groceries and Essentials Benefit (CGEB)</strong> deposit or cheque (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">CRA Nova Scotia</a>).</p>

<p>According to <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">Canada.ca's CRA benefit payment dates page</a>, the four 2027 payment dates for the CGEB and related provincial credits (including NSALTC) are:</p>

<ul>
<li><strong>January 5, 2027</strong> (third quarter of July 2026 – June 2027)</li>
<li><strong>April 5, 2027</strong> (fourth quarter of July 2026 – June 2027)</li>
<li><strong>July 5, 2027</strong> (first quarter of July 2027 – June 2028, recalculated from your 2026 tax return)</li>
<li><strong>October 5, 2027</strong> (second quarter of July 2027 – June 2028)</li>
</ul>

<p>If a scheduled payment does not appear, CRA advises waiting <strong>10 working days</strong> from the payment date before calling the CRA (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">CRA Payment Dates</a>). Direct deposit through CRA My Account is the fastest way to receive every quarterly payment without postal delays.</p>

<h2 id="stacking-nsaltc-with-the-nova-scotia-child-benefit-and-federal-credits">Stacking NSALTC with the Nova Scotia Child Benefit and federal credits</h2>

<p>Low-income Nova Scotia families should never look at NSALTC in isolation, because it stacks automatically on top of several larger federal and provincial benefits assessed from the exact same T1 tax return:</p>

<ol>
<li><strong><a href="/blog/gst-hst-credit-groceries-essentials-benefit/">Federal Canada Groceries and Essentials Benefit (CGEB)</a>:</strong> Paid in the exact same January 5 / April 5 / July 5 / October 5 quarterly transfer as NSALTC (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">CRA Payment Dates</a>).</li>
<li><strong><a href="/blog/nova-scotia-child-benefit-guide/">Nova Scotia Child Benefit (NSCB)</a>:</strong> For July 2026 to June 2027, Nova Scotia pays <strong>$127.08 per month</strong> ($1,524.96/year) per child under 18 for families with AFNI up to $26,000, phasing out between $26,000 and $34,000 (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">CRA Nova Scotia</a>).</li>
<li><strong>Federal Canada Child Benefit (CCB):</strong> Paid monthly on the 20th alongside the NSCB (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">CRA Payment Dates</a>).</li>
</ol>

<p>Because NSALTC phases out at <strong>5%</strong> between $30,000 and $35,100–$39,900 — right on top of the federal CGEB phase-out and, for families with children, the tail end of the Nova Scotia Child Benefit phase-out ($26,000–$34,000) — every dollar of <strong>RRSP contribution</strong>, <strong>FHSA deduction</strong>, or <strong>child care expense deduction</strong> that lowers line 23600 inside the $30,000–$35,000 window recovers multiple cents of provincial and federal benefits at once.</p>

<div class="warning-box"><p><strong>Common mistakes:</strong> Because NSALTC is not indexed to inflation in the way Saskatchewan's SLITC is, modest nominal wage increases can quietly push a household above $30,000 and shrink or eliminate the credit from one July reset to the next. Always check your July CRA benefit notice carefully.</p></div>

<h2 id="how-adjusted-family-net-income-afni-is-calculated-for-nsaltc">How Adjusted Family Net Income (AFNI) is calculated for NSALTC</h2>

<p>Because the Nova Scotia Affordable Living Tax Credit uses the exact same <strong>Adjusted Family Net Income (AFNI)</strong> definition that the CRA uses for the federal Canada Groceries and Essentials Benefit (CGEB) and the Canada Child Benefit, knowing which lines on your T1 return actually feed the $30,000 threshold helps you forecast your next July 5 payment accurately (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-much.html">CRA CCB How Much</a>; <a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">CRA Nova Scotia</a>).</p>

<p>Your AFNI starts with <strong>line 23600 (Net Income)</strong> from your T1 return — plus <strong>line 23600</strong> from your spouse's or common-law partner's T1 return if you were married or living common-law on December 31 of the tax year. From that combined net income, the CRA subtracts any Universal Child Care Benefit (UCCB) and Registered Disability Savings Plan (RDSP) income reported on lines 11700 and 12500, and adds back any UCCB or RDSP repayments deducted on lines 21300 and 23200.</p>

<p>That distinction matters for tax planning in Nova Scotia:</p>

<ul>
<li><strong>Deductions that reduce line 23600</strong> — such as RRSP contributions, FHSA contributions, child care expenses (Form T778), union or professional dues, and moving expenses — directly lower your AFNI and preserve <strong>5 cents of NSALTC per dollar</strong> inside the $30,000 to $35,100+ phase-out band.</li>
<li><strong>Non-refundable tax credits</strong> — such as the Nova Scotia basic personal amount, tuition credits, charitable donation credits, or the medical expense tax credit — reduce tax payable *after* line 23600 and have <strong>zero effect</strong> on your NSALTC amount.</li>
<li><strong>Tax-free income</strong> — including TFSA withdrawals, federal CCB payments, Nova Scotia Child Benefit payments, and GIS — is excluded from line 23600 entirely and never reduces NSALTC.</li>
</ul>

<h2 id="what-happens-when-your-household-changes-mid-year">What happens when your household changes mid-year?</h2>

<p>Life events such as marriage, separation, the birth of a child, or moving into or out of Nova Scotia can change your NSALTC entitlement before the next July 5 annual reset (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">CRA Nova Scotia</a>; <a href="https://novascotia.ca/JUST/Regulations/regs/incaffordable.htm">NS Regulations</a>):</p>

<ul>
<li><strong>Separation or divorce:</strong> Once you have lived apart for at least 90 consecutive days due to a breakdown of your relationship, update your marital status in CRA My Account (or using Form RC65). Because NSALTC tests *combined* family income against a single <strong>$30,000</strong> threshold, splitting into two single-income households often restores the full <strong>$255</strong> base credit (plus <strong>$60</strong> per child with the primary caregiver) for the lower-income ex-spouse.</li>
<li><strong>New baby or new dependant:</strong> Registering a newborn for the Canada Child Benefit automatically adds the <strong>$60/year</strong> ($15/quarter) NSALTC child amount starting the next eligible quarter.</li>
<li><strong>Moving to or from Nova Scotia:</strong> Because NSALTC is funded by Nova Scotia, moving permanently to New Brunswick, Ontario, or Saskatchewan ends NSALTC and switches you to your new province's CRA-administered credit (such as the <a href="/blog/new-brunswick-child-tax-benefit-guide/">New Brunswick Child Tax Benefit and NBHSTC</a> or the <a href="/blog/saskatchewan-low-income-tax-credit-guide/">Saskatchewan Low-Income Tax Credit</a>).</li>
</ul>

<h2 id="how-nsaltc-compares-with-neighbouring-atlantic-provincial-sales-tax-credits">How NSALTC compares with neighbouring Atlantic provincial sales-tax credits</h2>

<p>Nova Scotia's NSALTC is one of three CRA-administered quarterly sales-tax credits in Atlantic Canada, and comparing them side by side highlights how differently each province structures low-income relief:</p>

<ul>
<li><strong>Nova Scotia (NSALTC, 2026–27):</strong> <strong>$255</strong> for an individual or couple + <strong>$60</strong> per child; 5% phase-out above <strong>$30,000</strong> AFNI (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">CRA Nova Scotia</a>).</li>
<li><strong>New Brunswick (NBHSTC):</strong> <strong>$300</strong> for an individual + <strong>$300</strong> for a spouse/common-law partner + <strong>$100</strong> per child under 19 (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">CRA New Brunswick</a>).</li>
<li><strong>Newfoundland and Labrador (Income Supplement):</strong> <strong>$520</strong> single, <strong>$589</strong> couple, plus <strong>$231</strong> per child under 19 (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">CRA NL</a>).</li>
</ul>

<p>For Nova Scotia residents, the takeaway is simple: even though NSALTC is modest on its own ($255 to $435/year for most qualifying households), it arrives automatically every January 5, April 5, July 5, and October 5 alongside the federal CGEB as long as you keep your T1 tax returns filed on time every April 30.</p>

<h2>Frequently asked questions</h2>

<h3>Do I need to apply separately for the Nova Scotia Affordable Living Tax Credit?</h3>

<p>No. Filing your annual T1 income tax and benefit return as a Nova Scotia resident automatically triggers CRA assessment for NSALTC alongside the federal Canada Groceries and Essentials Benefit (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">CRA Nova Scotia</a>).</p>

<h3>How much is the Nova Scotia Affordable Living Tax Credit in 2026–27?</h3>

<p>For July 2026 to June 2027, the maximum annual credit is <strong>$255.00</strong> for an individual or a couple, plus <strong>$60.00</strong> for each child (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">CRA Nova Scotia</a>).</p>

<h3>At what income does the Nova Scotia Affordable Living Tax Credit end?</h3>

<p>The credit begins phasing out at <strong>5%</strong> of adjusted family net income above <strong>$30,000</strong>. It reaches <strong>$0</strong> at <strong>$35,100</strong> for a single person or couple with no children, <strong>$36,300</strong> with one child, <strong>$37,500</strong> with two children, and <strong>$38,700</strong> with three children (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">CRA Nova Scotia</a>).</p>

<h3>When is the Nova Scotia Affordable Living Tax Credit paid in 2027?</h3>

<p>NSALTC is paid quarterly with the federal Canada Groceries and Essentials Benefit on <strong>January 5, April 5, July 5, and October 5, 2027</strong> (<a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">CRA Payment Dates</a>).</p>

<h3>Is the Nova Scotia Affordable Living Tax Credit taxable?</h3>

<p>No. NSALTC is a tax-free provincial credit and does not need to be reported as income on your T1 return.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://novascotia.ca/JUST/Regulations/regs/incaffordable.htm">Province of Nova Scotia — Affordable Living Tax Credit Regulations</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-nova-scotia.html">Canada Revenue Agency — Province of Nova Scotia provincial and territorial programs</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html">Canada Revenue Agency — Payment dates for CRA-administered benefits and credits</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-much.html">Canada Revenue Agency — Canada child benefit: How much you can get</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-new-brunswick.html">Canada Revenue Agency — Province of New Brunswick provincial and territorial programs</a>, reviewed December 31, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-newfoundland-labrador.html">Canada Revenue Agency — Province of Newfoundland and Labrador provincial and territorial programs</a>, reviewed December 31, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/provincial-benefits-programs-canada/">Provincial Benefits: A Map of Tests, Not a Directory</a></li>
<li><a href="/blog/nova-scotia-child-benefit-guide/">Nova Scotia Child Benefit: 2026–27 Rates, Income &amp; Payments</a></li>
<li><a href="/blog/saskatchewan-low-income-tax-credit-guide/">Saskatchewan Low-Income Tax Credit: 2026–27 Amounts &amp; Dates</a></li>
<li><a href="/blog/gst-hst-credit-groceries-essentials-benefit/">Canada Groceries and Essentials Benefit (Formerly the GST/HST Credit): Amounts and Eligibility</a></li>
<li><a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit: OEPTC, NOEC and Sales Tax Credit Explained</a></li>
<li><a href="/blog/ontario-guaranteed-annual-income-system-gains/">Ontario GAINS: 2026–27 Rates, Income Limits and GIS Clawback</a></li>
<li><a href="/blog/bc-senior-supplement-guide/">BC Senior's Supplement: 2026 Rates, Eligibility and Payments</a></li>
<li><a href="/blog/alberta-seniors-benefit-guide/">Alberta Seniors Benefit: 2026–27 Thresholds, Rates and Formula</a></li>
</ul>

<div class="cta-section">
<p><strong>Checking Nova Scotia tax credits and family benefits?</strong></p>
<p>The Canadian Government Benefits Guide walks through federal and provincial credits, senior supplements, clawbacks and filing rules across Canada. $29 CAD.</p>
<a href="/ebooks/government-benefits-guide/" class="cta-button">Get the Canadian Government Benefits Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const novaScotiaAffordableLivingTaxCreditGuidePost = batchPost({
  date: D,
  category: "Government Benefits",
  categorySlug: "government-benefits",
  subcategory: "provincial-programs",
  slug: "nova-scotia-affordable-living-tax-credit-guide",
  title: "Nova Scotia Affordable Living Tax Credit: 2026–27 Amounts",
  excerpt: "Nova Scotia Affordable Living Tax Credit (NSALTC) pays up to $255/year plus $60 per child for 2026–27, phasing out at 5% above $30,000 AFNI. Full rules and dates.",
  content,
});
