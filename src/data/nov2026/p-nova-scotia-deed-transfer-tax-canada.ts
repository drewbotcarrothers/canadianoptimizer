import { batchFooter, batchPost } from './types';

const D = '2026-12-30';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on December 30, 2026. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with the government program or land titles office, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
In Nova Scotia, Deed Transfer Tax depends on two questions: which municipality you are buying in, and whether you live in the province. This guide covers both the municipal rates and the 10% provincial non-resident tax (including the August 2026 rule updates) inside our <a href="/category/real-estate/closing-costs-transfer-tax/">closing costs and land transfer tax hub</a>.
</div>

<p>Most Nova Scotia municipalities — including Halifax Regional Municipality and Cape Breton Regional Municipality — charge a 1.5% Municipal Deed Transfer Tax (others charge 1.0% or 1.25%). On top of that, buyers who do not live in Nova Scotia and purchase residential property with three units or less pay a 10% Provincial Non-Resident Deed Transfer Tax, unless they become Nova Scotia residents within six months (with proof-of-residency timelines extended to one year in August 2026).</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>Municipal Deed Transfer Tax is set by each municipality: 1.5% in Halifax, Cape Breton, Truro, Amherst and Kings County; 1.25% in St. Mary's; and 1.0% in Antigonish County, Clare, Digby, Guysborough and Stewiacke.</li>
<li>Non-residents of Nova Scotia buying residential property with 3 units or less pay an additional 10% Provincial Non-Resident Deed Transfer Tax (PDTT).</li>
<li>Buyers moving to Nova Scotia permanently who become residents within 6 months are exempt from the 10% non-resident tax.</li>
<li>On August 7, 2026, Nova Scotia extended the deadline to submit proof of residency from 6 months to 1 year, extended the refund application window from 1 year to 2 years, and exempted willed property.</li>
<li>Nova Scotia does not offer a general provincial first-time home buyer Deed Transfer Tax rebate.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: Combines Service Nova Scotia's July 2026 municipal rate table with the August 7, 2026 provincial non-resident tax rule updates (10% rate, 1-year proof-of-residency window, 2-year refund window and willed-property exemption) plus resident vs non-resident worked examples.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#how-nova-scotia-municipal-deed-transfer-tax-works">How Nova Scotia Municipal Deed Transfer Tax works</a></li>
<li><a href="#the-10-provincial-non-resident-deed-transfer-tax-pdtt">The 10% Provincial Non-Resident Deed Transfer Tax (PDTT)</a></li>
<li><a href="#august-7-2026-changes-for-people-moving-to-nova-scotia">August 7, 2026 changes for people moving to Nova Scotia</a></li>
<li><a href="#what-properties-are-exempt-from-the-10-non-resident-deed-transfer-tax">What properties are exempt from the 10% Non-Resident Deed Transfer Tax?</a></li>
<li><a href="#how-to-verify-your-municipality-s-exact-deed-transfer-tax-rate">How to verify your municipality's exact Deed Transfer Tax rate</a></li>
<li><a href="#nova-scotia-closing-day-cash-checklist-for-buyers">Nova Scotia closing-day cash checklist for buyers</a></li>
<li><a href="#does-nova-scotia-have-a-first-time-home-buyer-deed-transfer-tax-rebate">Does Nova Scotia have a first-time home buyer Deed Transfer Tax rebate?</a></li>
<li><a href="#how-the-nova-scotia-non-resident-deed-transfer-tax-refund-works-if-you-move-later">How the Nova Scotia Non-Resident Deed Transfer Tax refund works if you move later</a></li>
<li><a href="#refinancing-spousal-transfers-and-title-changes-in-nova-scotia">Refinancing, spousal transfers and title changes in Nova Scotia</a></li>
</ul>
</nav>

<h2 id="how-nova-scotia-municipal-deed-transfer-tax-works">How Nova Scotia Municipal Deed Transfer Tax works</h2>

<p>Unlike <a href="/blog/land-transfer-tax-ontario/">Ontario</a> or <a href="/blog/manitoba-land-transfer-tax-canada/">Manitoba</a>, Nova Scotia's base transfer tax for residents is set at the <strong>municipal</strong> level (see our <a href="/blog/land-transfer-tax-closing-costs-canada/">national land transfer tax and closing costs guide</a> for a province-by-province comparison, or compare neighbouring <a href="/blog/new-brunswick-real-property-transfer-tax-canada/">New Brunswick's 1% Real Property Transfer Tax</a>) rather than a single provincial bracket table. Under <a href="https://www.novascotia.ca/programs-and-services/deed-transfer-tax">Nova Scotia's Deed Transfer Tax program</a> and <a href="https://www.novascotia.ca/municipal-deed-transfer-and-property-tax">Municipal Deed Transfer and Property Tax rules</a>, your lawyer collects the municipal Deed Transfer Tax when registering the deed at the Land Registration Office.</p>

<p>According to <a href="https://novascotia.ca/sns/pdf/ans-property-dtt-rates.pdf">Service Nova Scotia's July 2026 Municipal Deed Transfer Tax Rates schedule</a>, almost all major urban and suburban municipalities charge <strong>1.5%</strong>, while several rural municipalities charge <strong>1.0%</strong> or <strong>1.25%</strong>:</p>

<table>
<caption>Selected Nova Scotia Municipal Deed Transfer Tax rates (Service Nova Scotia, July 2026)</caption>
<thead><tr><th>Municipality</th><th>Municipal DTT rate</th><th>Tax on an illustrative $450,000 home</th></tr></thead>
<tbody>
<tr><td>Halifax Regional Municipality</td><td>1.5%</td><td>$6,750</td></tr>
<tr><td>Cape Breton Regional Municipality</td><td>1.5%</td><td>$6,750</td></tr>
<tr><td>Town of Truro / Municipality of Colchester</td><td>1.5%</td><td>$6,750</td></tr>
<tr><td>Town of Amherst / County of Cumberland</td><td>1.5%</td><td>$6,750</td></tr>
<tr><td>Municipality of the County of Kings</td><td>1.5%</td><td>$6,750</td></tr>
<tr><td>Municipality of the County of Annapolis / Middleton / Annapolis Royal</td><td>1.5%</td><td>$6,750</td></tr>
<tr><td>Town of Antigonish</td><td>1.5%</td><td>$6,750</td></tr>
<tr><td>West Hants / Hants East / Inverness / Port Hawkesbury</td><td>1.5%</td><td>$6,750</td></tr>
<tr><td>Municipality of the District of St. Mary's</td><td>1.25%</td><td>$5,625</td></tr>
<tr><td>Municipality of the County of Antigonish</td><td>1.0%</td><td>$4,500</td></tr>
<tr><td>Town of Stewiacke / Clare / Digby District / Guysborough</td><td>1.0%</td><td>$4,500</td></tr>
</tbody>
</table>

<p>Notice the town-versus-county split: buying inside the <strong>Town of Antigonish</strong> triggers <strong>1.5%</strong>, while buying just outside town limits in the <strong>Municipality of the County of Antigonish</strong> triggers <strong>1.0%</strong> — a $2,250 difference on an illustrative $450,000 purchase. Service Nova Scotia notes that municipalities set their own rates, so always confirm the exact current rate with your lawyer before closing.</p>

<h2 id="the-10-provincial-non-resident-deed-transfer-tax-pdtt">The 10% Provincial Non-Resident Deed Transfer Tax (PDTT)</h2>

<p>In addition to municipal Deed Transfer Tax, Nova Scotia levies a <strong>10% Provincial Non-Resident Deed Transfer Tax (PDTT)</strong> on buyers who do not live in Nova Scotia and purchase <strong>residential property with three units or less</strong> (<a href="https://www.novascotia.ca/non-resident-provincial-deed-transfer-tax">Government of Nova Scotia PDTT page</a>; <a href="https://news.novascotia.ca/en/2026/08/07/changes-non-resident-deed-transfer-tax">August 7, 2026 News Release</a>).</p>

<p>Created in 2022 and currently set at <strong>10%</strong>, the PDTT applies to out-of-province Canadian buyers (such as someone living in Ontario or Alberta buying a Nova Scotia vacation cottage or rental house) just as much as international buyers. If multiple buyers purchase together and some are Nova Scotia residents while others are non-residents, the 10% tax applies to the non-resident ownership share under <a href="https://novascotia.ca/finance/en/home/taxation/tax101/docs/Nova-Scotia-Provincial-Non-resident-Deed-Transfer-Tax-Guidelines.pdf">Nova Scotia Department of Finance Guidelines</a>.</p>

<div class="example-box">
<strong>Example: Illustration — resident vs non-resident buying a $450,000 home in Halifax</strong>
<p>Suppose two illustrative buyers each purchase a $450,000 single-family home in Halifax Regional Municipality (1.5% municipal DTT). Buyer A is a Nova Scotia resident; Buyer B lives in another province and is buying the house as a vacation property without moving to Nova Scotia.</p>
<div class="example-calculation"><div class="line"><span>Buyer A (Nova Scotia resident): Municipal DTT (1.5% x $450,000)</span><span>$6,750</span></div>
<div class="line"><span>Buyer A: Provincial Non-Resident DTT</span><span>$0</span></div>
<div class="line"><span>Buyer A total Deed Transfer Tax</span><span>$6,750</span></div>
<div class="line"><span>Buyer B (Non-resident keeping out-of-province residence): Municipal DTT (1.5%)</span><span>$6,750</span></div>
<div class="line"><span>Buyer B: Provincial Non-Resident DTT (10% x $450,000)</span><span>$45,000</span></div>
<div class="line"><span>Buyer B total Deed Transfer Tax</span><span>$51,750 ($45,000 more at closing)</span></div></div>
</div>

<h2 id="august-7-2026-changes-for-people-moving-to-nova-scotia">August 7, 2026 changes for people moving to Nova Scotia</h2>

<p>Buyers who live outside Nova Scotia at closing but are <strong>moving to Nova Scotia permanently</strong> and become residents within <strong>six months</strong> are exempt from the 10% non-resident tax. On <strong>August 7, 2026</strong>, the <a href="https://news.novascotia.ca/en/2026/08/07/changes-non-resident-deed-transfer-tax">Government of Nova Scotia</a> announced five administrative improvements to make the exemption and refund process more practical:</p>

<ol>
<li><strong>Proof-of-residency deadline doubled:</strong> The timeline to provide proof of Nova Scotia residency was extended from <strong>6 months to 1 year</strong>.</li>
<li><strong>Clearer extension rules:</strong> Guidelines now clarify the circumstances for extensions to the proof-of-residency timeline when a move takes longer than planned.</li>
<li><strong>Willed property exempt:</strong> Residential property willed to a non-resident after a death is now <strong>exempt</strong> from the 10% non-resident tax.</li>
<li><strong>Refund window doubled:</strong> The time frame to apply for a refund of the non-resident tax was extended from <strong>1 year to 2 years</strong>.</li>
<li><strong>Legal representative refunds:</strong> Refunds can now be paid directly to legal representatives.</li>
</ol>

<p>If you are relocating from another province, keep clear proof of moving — such as a Nova Scotia driver's licence, MSI health card registration, and Nova Scotia tax residency records — so you can file proof within the 1-year window without risking a 10% reassessment.</p>

<h2 id="what-properties-are-exempt-from-the-10-non-resident-deed-transfer-tax">What properties are exempt from the 10% Non-Resident Deed Transfer Tax?</h2>

<p>Under <a href="https://www.novascotia.ca/non-resident-provincial-deed-transfer-tax">Nova Scotia's Non-Resident PDTT page</a> and <a href="https://novascotia.ca/finance/en/home/taxation/tax101/docs/Nova-Scotia-Provincial-Non-resident-Deed-Transfer-Tax-Guidelines.pdf">Department of Finance Guidelines</a>, the 10% provincial tax is targeted specifically at <strong>residential properties with three units or less</strong> (detached houses, semi-detached homes, townhouses, condos, duplexes, triplexes and residential vacant land intended for residential use). Several important categories are <strong>not</strong> subject to the 10% PDTT:</p>

<ul>
<li><strong>Multi-unit residential buildings with 4 or more units:</strong> Apartment buildings and fourplexes (or larger) fall outside the "three units or less" residential threshold.</li>
<li><strong>Non-residential commercial, industrial and resource properties:</strong> Pure commercial properties and qualifying non-residential land are outside the residential PDTT scope.</li>
<li><strong>Buyers relocating to Nova Scotia within 6 months:</strong> Non-residents who move to Nova Scotia and establish residency within 6 months of the closing date are exempt (and under the <a href="https://news.novascotia.ca/en/2026/08/07/changes-non-resident-deed-transfer-tax">August 7, 2026 changes</a>, have up to <strong>1 year</strong> to submit proof of residency).</li>
<li><strong>Willed property after a death:</strong> Added on <a href="https://news.novascotia.ca/en/2026/08/07/changes-non-resident-deed-transfer-tax">August 7, 2026</a> — residential property left to a non-resident beneficiary in a will is now exempt from the 10% PDTT.</li>
<li><strong>Co-buying with a Nova Scotia resident:</strong> If a Nova Scotia resident and a non-resident purchase a home together, the 10% PDTT applies only to the <strong>non-resident's percentage ownership share</strong> (for example, 50% of the purchase price in an equal 50/50 co-ownership), not the resident co-buyer's share.</li>
</ul>

<h2 id="how-to-verify-your-municipality-s-exact-deed-transfer-tax-rate">How to verify your municipality's exact Deed Transfer Tax rate</h2>

<p>Because Nova Scotia has dozens of regional municipalities, counties and incorporated towns — each with independent authority to set its own municipal Deed Transfer Tax rate — neighbouring streets on opposite sides of a town boundary can carry different rates. <a href="https://novascotia.ca/sns/pdf/ans-property-dtt-rates.pdf">Service Nova Scotia's July 2026 rate schedule</a> explicitly advises buyers to confirm the current rate directly with the municipality or their real estate lawyer prior to closing.</p>

<p>For example, buying inside the <strong>Town of Antigonish</strong> carries a <strong>1.5%</strong> municipal rate, whereas crossing into the <strong>Municipality of the County of Antigonish</strong> drops the rate to <strong>1.0%</strong>. Similarly, the <strong>Town of Stewiacke</strong> charges <strong>1.0%</strong>, while the surrounding <strong>Municipality of Colchester</strong> charges <strong>1.5%</strong>.</p>

<h2 id="nova-scotia-closing-day-cash-checklist-for-buyers">Nova Scotia closing-day cash checklist for buyers</h2>

<p>On top of your down payment, budget cash for:</p>

<ol>
<li><strong>Municipal Deed Transfer Tax</strong> (1.0%, 1.25% or 1.5% depending on municipality, paid at deed registration).</li>
<li><strong>Provincial Non-Resident Deed Transfer Tax</strong> (10% if applicable — or ensure your lawyer files the moving-to-Nova-Scotia exemption declaration at closing).</li>
<li><strong>Land Registration Office filing fees</strong> for registering the deed and mortgage.</li>
<li><strong>Real estate lawyer fees, title search / migration check</strong> (important if an older rural property has not yet been migrated into Nova Scotia's Land Registration System) and title insurance.</li>
<li><strong>Property tax, oil/propane tank and water/sewer adjustments</strong> between buyer and seller.</li>
</ol>

<h2 id="does-nova-scotia-have-a-first-time-home-buyer-deed-transfer-tax-rebate">Does Nova Scotia have a first-time home buyer Deed Transfer Tax rebate?</h2>

<p>No. Nova Scotia does not offer a provincial first-time home buyer rebate on Municipal Deed Transfer Tax. First-time buyers in Halifax or elsewhere in the province must budget the full municipal rate (typically 1.5%) in cash on closing day, though they can still use federal accounts like the FHSA and RRSP Home Buyers' Plan.</p>

<div class="warning-box"><p><strong>Common mistakes:</strong> Do not confuse "Canadian citizen" with "Nova Scotia resident" for the 10% PDTT. A Canadian citizen living in Toronto or Calgary who buys a Nova Scotia cottage or investment property without moving to Nova Scotia must pay the full 10% Provincial Non-Resident Deed Transfer Tax on top of the municipal rate.</p></div>

<h2 id="how-the-nova-scotia-non-resident-deed-transfer-tax-refund-works-if-you-move-later">How the Nova Scotia Non-Resident Deed Transfer Tax refund works if you move later</h2>

<p>Sometimes a buyer relocating to Nova Scotia closes on a property before they are ready to sign the moving-within-six-months exemption affidavit, or faces an unexpected moving delay and pays the 10% Provincial Non-Resident Deed Transfer Tax at closing. Under the <a href="https://news.novascotia.ca/en/2026/08/07/changes-non-resident-deed-transfer-tax">August 7, 2026 Government of Nova Scotia changes</a>:</p>

<ul>
<li>You have up to <strong>two years</strong> (extended from one year) to apply for a refund once you establish Nova Scotia residency.</li>
<li>You have up to <strong>one year</strong> (extended from six months) to provide proof of residency to the Department of Finance.</li>
<li>Refunds can now be paid directly to your <strong>legal representative</strong> (such as your Nova Scotia real estate lawyer's trust account) if requested.</li>
</ul>

<p>Keep copies of your closing Statement of Adjustments, deed registration receipt, moving receipts, Nova Scotia driver's licence, MSI health card enrolment and utility bills in a dedicated folder so your refund application goes through cleanly on the first review.</p>

<h2 id="refinancing-spousal-transfers-and-title-changes-in-nova-scotia">Refinancing, spousal transfers and title changes in Nova Scotia</h2>

<p>Like other provinces, Nova Scotia's Municipal Deed Transfer Tax and the 10% Provincial Non-Resident Deed Transfer Tax apply to <strong>transfers of ownership</strong>, not routine mortgage financing:</p>

<ul>
<li><strong>Refinancing or switching lenders with the same owners on title:</strong> $0 Deed Transfer Tax (only standard mortgage registration and legal fees apply).</li>
<li><strong>Transfers between spouses or qualifying family transfers:</strong> Check specific municipal bylaws and <a href="https://www.novascotia.ca/programs-and-services/deed-transfer-tax">Nova Scotia's Deed Transfer Tax rules</a> with your lawyer, as certain nominal-consideration family or matrimonial transfers qualify for statutory exemptions when properly documented on the Affidavit of Value.</li>
</ul>

<h2>Frequently asked questions</h2>

<h3>What is the Deed Transfer Tax rate in Halifax in 2026?</h3>

<p>Halifax Regional Municipality charges a <strong>1.5%</strong> Municipal Deed Transfer Tax (<a href="https://novascotia.ca/sns/pdf/ans-property-dtt-rates.pdf">Service Nova Scotia, July 2026</a>). On an illustrative $500,000 home, that equals <strong>$7,500</strong> for a Nova Scotia resident.</p>

<h3>What is Nova Scotia's Non-Resident Deed Transfer Tax rate in 2026?</h3>

<p>The Provincial Non-Resident Deed Transfer Tax is <strong>10%</strong> on residential properties with three units or less purchased by buyers who do not live in Nova Scotia (<a href="https://news.novascotia.ca/en/2026/08/07/changes-non-resident-deed-transfer-tax">Government of Nova Scotia, August 7, 2026</a>).</p>

<h3>If I move to Nova Scotia from another province, do I pay the 10% non-resident tax?</h3>

<p>No, provided you become a resident of Nova Scotia within <strong>six months</strong> of closing. Under the <a href="https://news.novascotia.ca/en/2026/08/07/changes-non-resident-deed-transfer-tax">August 7, 2026 changes</a>, you now have up to <strong>one year</strong> to submit proof of residency, and up to <strong>two years</strong> to apply for a refund if you paid the tax at closing.</p>

<h3>Does the 10% non-resident tax apply to inherited property in Nova Scotia?</h3>

<p>No. Under the <a href="https://news.novascotia.ca/en/2026/08/07/changes-non-resident-deed-transfer-tax">August 7, 2026 rule updates</a>, Nova Scotia exempted property that has been willed to a non-resident after a death.</p>

<h3>Are all Nova Scotia municipalities at 1.5%?</h3>

<p>No. While most major municipalities (including Halifax, Cape Breton, Truro and Kings County) charge 1.5%, <a href="https://novascotia.ca/sns/pdf/ans-property-dtt-rates.pdf">Service Nova Scotia's July 2026 table</a> lists several municipalities at <strong>1.0%</strong> (such as Antigonish County, Clare, Digby District, Guysborough and Stewiacke) and <strong>1.25%</strong> (St. Mary's).</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.novascotia.ca/programs-and-services/deed-transfer-tax">Government of Nova Scotia: Deed Transfer Tax</a>, reviewed December 30, 2026</li>
<li><a href="https://www.novascotia.ca/municipal-deed-transfer-and-property-tax">Government of Nova Scotia: Municipal deed transfer and property tax</a>, reviewed December 30, 2026</li>
<li><a href="https://novascotia.ca/sns/pdf/ans-property-dtt-rates.pdf">Service Nova Scotia: Municipal Deed Transfer Tax Rates (July 2026)</a>, reviewed December 30, 2026</li>
<li><a href="https://www.novascotia.ca/non-resident-provincial-deed-transfer-tax">Government of Nova Scotia: Non-resident Provincial Deed Transfer Tax</a>, reviewed December 30, 2026</li>
<li><a href="https://news.novascotia.ca/en/2026/08/07/changes-non-resident-deed-transfer-tax">Government of Nova Scotia News Release: Changes to Non-Resident Deed Transfer Tax (August 7, 2026)</a>, reviewed December 30, 2026</li>
<li><a href="https://novascotia.ca/finance/en/home/taxation/tax101/docs/Nova-Scotia-Provincial-Non-resident-Deed-Transfer-Tax-Guidelines.pdf">Nova Scotia Department of Finance: Provincial Non-resident Deed Transfer Tax Guidelines</a>, reviewed December 30, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/land-transfer-tax-closing-costs-canada/">Land Transfer Tax and Closing Costs Across Canada</a></li>
<li><a href="/blog/new-brunswick-real-property-transfer-tax-canada/">New Brunswick Real Property Transfer Tax: 1% Rate &amp; Rules</a></li>
<li><a href="/blog/land-transfer-tax-ontario/">Ontario Land Transfer Tax: Rates, Toronto Tax and Refunds</a></li>
<li><a href="/blog/property-transfer-tax-bc/">BC Property Transfer Tax: Rates, Exemptions and Price Cliffs</a></li>
<li><a href="/blog/alberta-land-title-registration-fees-canada/">Alberta Land Title &amp; Mortgage Registration Fees (2026–2027)</a></li>
<li><a href="/blog/saskatchewan-land-titles-transfer-fees-canada/">Saskatchewan Land Titles Transfer &amp; Mortgage Fees (2026)</a></li>
</ul>

<div class="cta-section">
<p><strong>Want clarity on Canadian property taxes and home-buying rules?</strong></p>
<p>The Canadian Tax Guide covers property taxes, principal residence rules, credits and home-buying tax breaks across Canada. $49 CAD.</p>
<a href="/ebooks/tax-guide/" class="cta-button">Get the Canadian Tax Guide — $49 CAD</a>
</div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const novaScotiaDeedTransferTaxCanadaPost = batchPost({
  date: D,
  category: "Real Estate",
  categorySlug: "real-estate",
  subcategory: "closing-costs-transfer-tax",
  slug: "nova-scotia-deed-transfer-tax-canada",
  title: "Nova Scotia Deed Transfer Tax: Municipal & 10% Non-Resident",
  excerpt: "Nova Scotia Deed Transfer Tax guide: 2026 municipal rates (Halifax 1.5%), the 10% Provincial Non-Resident Deed Transfer Tax and August 2026 rule changes.",
  content,
});
