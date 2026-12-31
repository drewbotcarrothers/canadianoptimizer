import { batchFooter, batchPost } from './types';

const D = '2026-12-31';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on December 31, 2026. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with the CRA or the provincial program office, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
The Alberta Seniors Benefit (ASB) is the most generous provincial senior income supplement in Canada, reaching far higher income levels than Ontario GAINS or the BC Senior's Supplement — but it requires a separate application and has a strict OAS deferral trap. This guide breaks down Alberta's July 1, 2026 thresholds, rates and exact calculation formula, and sits inside our <a href="/category/government-benefits/provincial-programs/">provincial and territorial benefits hub</a>.
</div>

<p>Effective July 1, 2026, the Alberta Seniors Benefit pays up to $3,946 per year ($328.83/month) for a single senior and $5,918 per year ($493.17/month) for a senior couple living as homeowners, renters, lodge residents or continuing-care residents. Eligibility applies to single seniors with annual income up to $32,690 and couples up to $53,800, provided they live in Alberta for at least 3 months and receive federal OAS.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>For July 1 to December 31, 2026, Alberta Seniors Benefit total income guideline thresholds are $32,690 for a single senior and $53,800 for a senior couple.</li>
<li>Maximum annual benefits for homeowners, renters, lodge residents and continuing care residents are $3,946/year (single) and $5,918/year (couple); for 'Other' residence types (e.g., living with family), maximums are $2,749/year (single) and $5,496/year (couple).</li>
<li>Alberta calculates monthly ASB as: [Maximum Benefit − (Income used to calculate benefits × applicable percentage)] ÷ 12, with a $10/month minimum payment.</li>
<li>If you or your spouse choose to defer Old Age Security (OAS) past age 65, you are disqualified from the Alberta Seniors Benefit.</li>
<li>Seniors in continuing care homes (entered after October 1, 2007) can also qualify for the Supplementary Accommodation Benefit of up to $9,000/year ($750/month), based on the July 1, 2026 private room rate of $2,526/month and $373/month disposable income allowance.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: Walks through Alberta's official July 1, 2026 thresholds, non-deductible income amounts ($23,020 single / $34,460 couple), exact benefit percentages (17.14% / 17.17%) and the OAS deferral disqualification trap.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-is-the-alberta-seniors-benefit-and-how-much-does-it-pay-in-2026">What is the Alberta Seniors Benefit and how much does it pay in 2026?</a></li>
<li><a href="#who-qualifies-for-the-alberta-seniors-benefit">Who qualifies for the Alberta Seniors Benefit?</a></li>
<li><a href="#the-oas-deferral-trap-why-delaying-oas-disqualifies-you">The OAS deferral trap: why delaying OAS disqualifies you</a></li>
<li><a href="#how-the-alberta-seniors-benefit-formula-works">How the Alberta Seniors Benefit formula works</a></li>
<li><a href="#the-supplementary-accommodation-benefit-for-continuing-care-homes">The Supplementary Accommodation Benefit for continuing care homes</a></li>
<li><a href="#how-to-apply-and-keep-your-alberta-seniors-benefit-active">How to apply and keep your Alberta Seniors Benefit active</a></li>
<li><a href="#annual-calendar-and-income-estimate-adjustments-for-new-retirees">Annual calendar and income-estimate adjustments for new retirees</a></li>
<li><a href="#practical-checklist-for-alberta-seniors-applying-at-age-65">Practical checklist for Alberta seniors applying at age 65</a></li>
</ul>
</nav>

<h2 id="what-is-the-alberta-seniors-benefit-and-how-much-does-it-pay-in-2026">What is the Alberta Seniors Benefit and how much does it pay in 2026?</h2>

<p>The Alberta Seniors Benefit (ASB) is a monthly, non-taxable provincial payment that helps low-income Alberta seniors aged 65 and older cover everyday living expenses. Unlike <a href="/blog/ontario-guaranteed-annual-income-system-gains/">Ontario GAINS</a> or the <a href="/blog/bc-senior-supplement-guide/">BC Senior's Supplement</a>, which cap out around $1,100–$1,200 per year for a single senior and disappear quickly above $4,416 in private income, Alberta's program pays up to <strong>$3,946 per year</strong> for a single senior and <strong>$5,918 per year</strong> for a couple, with income guideline thresholds extending to <strong>$32,690</strong> (single) and <strong>$53,800</strong> (couple) effective July 1, 2026 (<a href="https://www.alberta.ca/alberta-seniors-benefit">Government of Alberta Seniors Benefit</a>; <a href="https://open.alberta.ca/dataset/924570cc-2c05-4bd0-b65d-35cca1578eaf/resource/b207fbfd-83e5-4223-94b7-d3a72fcef04a/download/alss-seniors-benefit-thresholds-rates-percentages-2026-07.pdf">Alberta Thresholds, Rates and Percentages, July 1, 2026</a>).</p>

<p>Alberta publishes its exact benefit thresholds, maximums, and reduction percentages twice a year (January 1 and July 1) in the official <a href="https://open.alberta.ca/dataset/924570cc-2c05-4bd0-b65d-35cca1578eaf/resource/b207fbfd-83e5-4223-94b7-d3a72fcef04a/download/alss-seniors-benefit-thresholds-rates-percentages-2026-07.pdf">Alberta Seniors Benefit Thresholds, Rates and Percentages schedule</a>. Notice that Alberta's rates depend on both your <strong>marital status</strong> and your <strong>residence type</strong>: homeowners, renters, lodge residents, and continuing-care home residents receive higher maximums than seniors in the "Other" residence category (such as living rent-free with adult children).</p>

<table>
<caption>Alberta Seniors Benefit thresholds, maximums and percentages — July 1 to December 31, 2026 (Government of Alberta)</caption>
<thead><tr><th>Program parameter</th><th>Single senior (July–Dec 2026)</th><th>Senior couple (July–Dec 2026)</th></tr></thead>
<tbody>
<tr><td>Total income threshold (guideline)</td><td>$32,690</td><td>$53,800</td></tr>
<tr><td>Non-deductible income amount</td><td>$23,020</td><td>$34,460</td></tr>
<tr><td>Max annual benefit — Homeowner, Renter, Lodge, Continuing care</td><td>$3,946 ($328.83/month)</td><td>$5,918 ($493.17/month)</td></tr>
<tr><td>Reduction percentage — Homeowner, Renter, Lodge, Continuing care</td><td>17.14%</td><td>17.17%</td></tr>
<tr><td>Max annual benefit — Residence Type: Other</td><td>$2,749 ($229.08/month)</td><td>$5,496 ($458.00/month)</td></tr>
<tr><td>Reduction percentage — Residence Type: Other</td><td>11.94%</td><td>15.94%</td></tr>
<tr><td>Minimum monthly payment</td><td>$10.00/month</td><td>$10.00/month</td></tr>
</tbody>
</table>

<p>For comparison, during the first half of 2026 (January 1 to June 30, 2026), the total income thresholds were $34,770 (single) and $56,820 (couple), with non-deductible income amounts of $25,295 (single) and $37,865 (couple), while the annual maximums ($3,946 / $5,918 and $2,749 / $5,496) stayed unchanged (<a href="https://open.alberta.ca/dataset/924570cc-2c05-4bd0-b65d-35cca1578eaf/resource/b207fbfd-83e5-4223-94b7-d3a72fcef04a/download/alss-seniors-benefit-thresholds-rates-percentages-2026-07.pdf">Alberta Thresholds PDF</a>).</p>

<h2 id="who-qualifies-for-the-alberta-seniors-benefit">Who qualifies for the Alberta Seniors Benefit?</h2>

<p>Under the <a href="https://www.alberta.ca/alberta-seniors-benefit">Government of Alberta eligibility criteria</a>, you must meet all five conditions to qualify for the Alberta Seniors Benefit:</p>

<ol>
<li><strong>Age:</strong> You are <strong>65 years of age or older</strong> (benefits may begin in the month of your 65th birthday).</li>
<li><strong>Alberta residency:</strong> You have lived in Alberta for at least <strong>3 consecutive months</strong> immediately before applying.</li>
<li><strong>Status in Canada:</strong> You are a <strong>Canadian citizen or permanent resident</strong>.</li>
<li><strong>Federal OAS receipt:</strong> You receive the <strong>Old Age Security (OAS) pension</strong> from the Government of Canada.</li>
<li><strong>Financial eligibility:</strong> Your income meets Alberta's financial eligibility criteria based on your prior-year tax return.</li>
</ol>

<p>For <strong>new Alberta residents</strong> moving from another province, Alberta states that benefits start on the <strong>later</strong> of the month of your 65th birthday or the month following 3 months of permanent residency in Alberta. For example, Alberta's official page notes that someone who moves to Alberta on July 15 becomes eligible on October 1 of the same year (<a href="https://www.alberta.ca/alberta-seniors-benefit">Alberta Seniors Benefit</a>).</p>

<h2 id="the-oas-deferral-trap-why-delaying-oas-disqualifies-you">The OAS deferral trap: why delaying OAS disqualifies you</h2>

<p>One of the most important warnings on the <a href="https://www.alberta.ca/alberta-seniors-benefit">Government of Alberta Seniors Benefit page</a> is easy to overlook if you only read national retirement-planning advice:</p>

<p>Alberta's official rule is explicit: if you <strong>or your spouse or partner</strong> have chosen to defer or delay receipt of Old Age Security (OAS), you are <strong>not eligible</strong> for Alberta's seniors financial assistance programs.</p>

<p>That rule applies to <strong>either spouse</strong> in a couple. If one partner takes OAS at 65 while the other defers OAS to 70 to earn the 36% federal deferral bonus, the couple is disqualified from the Alberta Seniors Benefit during the deferral period. Low- and modest-income Alberta couples who would otherwise qualify for several thousand dollars a year in tax-free ASB payments should run the exact numbers before deferring OAS — see our <a href="/blog/oas-gis-clawback-canada/">OAS clawback and GIS guide</a> and our <a href="/blog/provincial-benefits-programs-canada/">provincial benefits overview</a> for how federal and provincial senior income tests interact.</p>

<h2 id="how-the-alberta-seniors-benefit-formula-works">How the Alberta Seniors Benefit formula works</h2>

<p>Alberta's <a href="https://open.alberta.ca/dataset/924570cc-2c05-4bd0-b65d-35cca1578eaf/resource/b207fbfd-83e5-4223-94b7-d3a72fcef04a/download/alss-seniors-benefit-thresholds-rates-percentages-2026-07.pdf">Thresholds, Rates and Percentages schedule (July 1, 2026)</a> prints the exact mathematical formula used to calculate your monthly cheque:</p>

<p><strong>Monthly ASB = [Applicable Maximum Benefit − (Income used to calculate benefits × Applicable Percentage)] ÷ 12</strong></p>

<p>If the formula produces a negative result, you are not eligible. If it produces a positive result below <strong>$10 per month</strong>, no benefit is paid because the minimum benefit is <strong>$10 per month</strong> (<a href="https://open.alberta.ca/dataset/924570cc-2c05-4bd0-b65d-35cca1578eaf/resource/b207fbfd-83e5-4223-94b7-d3a72fcef04a/download/alss-seniors-benefit-thresholds-rates-percentages-2026-07.pdf">Alberta Thresholds PDF</a>).</p>

<p>Notice how the "income used to calculate benefits" interacts with the <strong>Non-Deductible Income Amounts</strong> ($23,020 for a single senior, $34,460 for a couple in July–December 2026). Check the arithmetic:</p>

<ul>
<li>For a single homeowner/renter: <strong>$3,946 ÷ 0.1714 = $23,022</strong> (matching the <strong>$23,020</strong> non-deductible income threshold, which is total income minus OAS and allowable deductions).</li>
<li>For a senior couple (homeowner/renter): <strong>$5,918 ÷ 0.1717 = $34,467</strong> (matching the <strong>$34,460</strong> non-deductible income threshold).</li>
</ul>

<p>In practical terms, Alberta subtracts your federal OAS pension (and certain allowable deductions detailed in the <a href="https://open.alberta.ca/dataset/8df5377c-5db8-415c-b282-cf5623a8a9b7/resource/c52d8720-962c-4b94-80c5-38001179fbe8/download/alss-seniors-financial-assistance-information-booklet-2026-07.pdf">Seniors Financial Assistance Information Booklet</a>) from your total income to arrive at the non-OAS income used in the formula, then multiplies that income by the applicable percentage (17.14% for a single homeowner/renter, 17.17% for a couple).</p>

<div class="example-box">
<strong>Example: Illustration — Calculating monthly Alberta Seniors Benefit for a single renter</strong>
<p>Suppose an illustrative single Alberta senior aged 68 rents an apartment and has $12,000 in non-OAS "income used to calculate benefits" (for example, $12,000/year in CPP and a small workplace pension), putting them well below Alberta's $23,020 non-deductible income cap. Using Alberta's official July 1, 2026 homeowner/renter formula ($3,946 max, 17.14% reduction):</p>
<div class="example-calculation"><div class="line"><span>Maximum annual benefit</span><span>$3,946.00</span></div>
<div class="line"><span>Income reduction ($12,000 × 17.14%)</span><span>−$2,056.80</span></div>
<div class="line"><span>Annual Alberta Seniors Benefit</span><span>$1,889.20</span></div>
<div class="line"><span>Monthly Alberta Seniors Benefit ($1,889.20 ÷ 12)</span><span>$157.43/month</span></div></div>
<p>For comparison, a single senior with $12,000/year in CPP would receive $0 from Ontario GAINS (ceiling $4,416) — showing why Alberta's higher threshold and gentler 17.14% phase-out matter so much for modest-income seniors.</p>
</div>

<div class="example-box">
<strong>Example: Illustration — Senior couple renting in Alberta with $20,000 non-OAS income</strong>
<p>Suppose an illustrative Alberta senior couple both receive OAS, rent their home, and have $20,000 in combined non-OAS income used to calculate benefits (well below the $34,460 non-deductible income threshold). Using Alberta's official July 1, 2026 couple formula ($5,918 max, 17.17% reduction):</p>
<div class="example-calculation"><div class="line"><span>Maximum annual benefit</span><span>$5,918.00</span></div>
<div class="line"><span>Income reduction ($20,000 × 17.17%)</span><span>−$3,434.00</span></div>
<div class="line"><span>Annual Alberta Seniors Benefit</span><span>$2,484.00</span></div>
<div class="line"><span>Monthly Alberta Seniors Benefit ($2,484.00 ÷ 12)</span><span>$207.00/month</span></div></div>
</div>

<h2 id="the-supplementary-accommodation-benefit-for-continuing-care-homes">The Supplementary Accommodation Benefit for continuing care homes</h2>

<p>Alberta also operates a dedicated add-on inside the Seniors Benefit schedule called the <strong>Supplementary Accommodation Benefit (SAB)</strong> for low-income seniors living in designated continuing care homes. Under the <a href="https://open.alberta.ca/dataset/924570cc-2c05-4bd0-b65d-35cca1578eaf/resource/b207fbfd-83e5-4223-94b7-d3a72fcef04a/download/alss-seniors-benefit-thresholds-rates-percentages-2026-07.pdf">July 1, 2026 Alberta Thresholds schedule</a>, there are two separate rules depending on when the senior entered continuing care:</p>

<ul>
<li><strong>Entered continuing care after October 1, 2007 (effective July 1, 2026):</strong></li>
</ul>

<p>- Maximum benefit: <strong>$9,000 per year</strong> (<strong>$750 per month</strong>), minimum <strong>$10 per month</strong>. - Private room rate benchmark: <strong>$2,526 per month</strong> (up from $2,482 effective March 1, 2026). - Monthly disposable income allowance: <strong>$373 per month</strong>. - Formula: <strong>Monthly SAB = ($2,526 private room charge + $373 disposable income) − Senior's previous year's monthly total income</strong> (excluding any prior-year SAB), capped at <strong>$750/month</strong> (<a href="https://open.alberta.ca/dataset/924570cc-2c05-4bd0-b65d-35cca1578eaf/resource/b207fbfd-83e5-4223-94b7-d3a72fcef04a/download/alss-seniors-benefit-thresholds-rates-percentages-2026-07.pdf">Alberta Thresholds PDF</a>).</p>

<ul>
<li><strong>Resided in continuing care before October 1, 2007 (effective July 1, 2026):</strong></li>
</ul>

<p>- Maximum annual benefit: <strong>$22,259 per year</strong> (up from $21,729 effective March 1, 2026), with a <strong>96.69%</strong> reduction percentage (<a href="https://open.alberta.ca/dataset/924570cc-2c05-4bd0-b65d-35cca1578eaf/resource/b207fbfd-83e5-4223-94b7-d3a72fcef04a/download/alss-seniors-benefit-thresholds-rates-percentages-2026-07.pdf">Alberta Thresholds PDF</a>).</p>

<p>This continuing-care supplement ensures that low-income Alberta seniors in long-term care retain at least $373 per month in disposable personal income after paying the standard private-room accommodation charge.</p>

<h2 id="how-to-apply-and-keep-your-alberta-seniors-benefit-active">How to apply and keep your Alberta Seniors Benefit active</h2>

<p>Unlike Ontario GAINS and the BC Senior's Supplement, you <strong>must apply</strong> for the Alberta Seniors Benefit (<a href="https://www.alberta.ca/alberta-seniors-benefit">Alberta Seniors Benefit</a>). You only need to apply once through the <strong>Seniors Financial Assistance</strong> application (available online at alberta.ca or by paper booklet, per the <a href="https://open.alberta.ca/dataset/8df5377c-5db8-415c-b282-cf5623a8a9b7/resource/c52d8720-962c-4b94-80c5-38001179fbe8/download/alss-seniors-financial-assistance-information-booklet-2026-07.pdf">Information Booklet</a>).</p>

<p>Once you are registered:</p>

<ol>
<li><strong>File your T1 income tax return every year by April 30</strong> so Alberta can automatically reassess your eligibility for the new July 1 benefit year using CRA income data.</li>
<li><strong>Submit supporting documents online</strong> through Alberta's Seniors Financial Assistance portal if your income drops sharply (for instance, after retiring from work or losing a spouse) so you can request an income estimate review rather than waiting a full year.</li>
<li><strong>Update your residence type promptly</strong> if you move from living with family ("Other") into a rental apartment, seniors' lodge, or continuing care home, because your maximum annual benefit jumps from $2,749 to $3,946 for a single senior.</li>
</ol>

<div class="warning-box"><p><strong>Common mistakes:</strong> Do not wait until after your 65th birthday to look at the application, and never defer OAS without checking the Alberta Seniors Benefit impact first — deferring OAS by either spouse disqualifies the household from ASB.</p></div>

<h2 id="annual-calendar-and-income-estimate-adjustments-for-new-retirees">Annual calendar and income-estimate adjustments for new retirees</h2>

<p>The Alberta Seniors Benefit runs on a <strong>July 1 to June 30 benefit year</strong>, reassessed each July using your prior-year T1 income tax return filed with the CRA (<a href="https://www.alberta.ca/alberta-seniors-benefit">Alberta Seniors Benefit</a>; <a href="https://open.alberta.ca/dataset/8df5377c-5db8-415c-b282-cf5623a8a9b7/resource/c52d8720-962c-4b94-80c5-38001179fbe8/download/alss-seniors-financial-assistance-information-booklet-2026-07.pdf">Information Booklet</a>). Because Alberta also updates its thresholds, non-deductible income amounts, and reduction percentages on January 1 and July 1 (<a href="https://open.alberta.ca/dataset/924570cc-2c05-4bd0-b65d-35cca1578eaf/resource/b207fbfd-83e5-4223-94b7-d3a72fcef04a/download/alss-seniors-benefit-thresholds-rates-percentages-2026-07.pdf">Alberta Thresholds PDF</a>), your monthly cheque can change at both dates even if your personal income stayed flat.</p>

<p>For newly retired Albertans whose prior-year T1 return still includes full-time wages from before retirement, waiting until the next July cycle could mean losing a full year of monthly ASB payments. Alberta's Seniors Financial Assistance program allows you to submit an <strong>income estimate</strong> with supporting documentation online through alberta.ca when your current-year income has dropped significantly due to retirement, loss of employment, or the death of a spouse (<a href="https://www.alberta.ca/alberta-seniors-benefit">Alberta Seniors Benefit</a>).</p>

<h2 id="practical-checklist-for-alberta-seniors-applying-at-age-65">Practical checklist for Alberta seniors applying at age 65</h2>

<p>Because Alberta requires an active application — unlike Ontario GAINS or the BC Senior's Supplement — following the right sequence avoids missed months:</p>

<ol>
<li><strong>Confirm OAS start timing first:</strong> Never elect to defer OAS past age 65 (for yourself or your spouse) without comparing the federal deferral bonus against lost Alberta Seniors Benefit payments. Deferring OAS disqualifies the household from ASB (<a href="https://www.alberta.ca/alberta-seniors-benefit">Alberta Seniors Benefit</a>).</li>
<li><strong>Submit your Seniors Financial Assistance application</strong> up to six months before turning 65 (or after completing 3 consecutive months of permanent residency if you recently moved to Alberta).</li>
<li><strong>Verify your residence type:</strong> Make sure Alberta has your exact living arrangement on file (Homeowner, Renter, Lodge Resident, Continuing Care Home, or Other), because the single-senior annual maximum is <strong>$3,946</strong> for homeowners/renters/lodge/continuing care versus <strong>$2,749</strong> for "Other" (<a href="https://open.alberta.ca/dataset/924570cc-2c05-4bd0-b65d-35cca1578eaf/resource/b207fbfd-83e5-4223-94b7-d3a72fcef04a/download/alss-seniors-benefit-thresholds-rates-percentages-2026-07.pdf">Alberta Thresholds PDF</a>).</li>
<li><strong>Keep TFSAs separate from RRIFs:</strong> TFSA withdrawals do not enter your line 15000 total income and therefore do not reduce your Alberta Seniors Benefit, whereas RRSP/RRIF withdrawals increase your income used to calculate benefits and trigger the 17.14% (single) or 17.17% (couple) reduction.</li>
<li><strong>File both spouses' T1 returns by April 30 every year</strong> so Alberta's automatic July 1 renewal runs smoothly without interruption.</li>
</ol>

<h2>Frequently asked questions</h2>

<h3>Do I have to apply for the Alberta Seniors Benefit, or is it automatic?</h3>

<p>You must submit a one-time <strong>Seniors Financial Assistance</strong> application to the Government of Alberta (<a href="https://www.alberta.ca/alberta-seniors-benefit">Alberta Seniors Benefit</a>). After initial approval, your benefit is automatically recalculated each July based on your annual income tax return.</p>

<h3>What is the income cutoff for the Alberta Seniors Benefit in late 2026?</h3>

<p>Effective July 1, 2026, the total income guideline thresholds are <strong>$32,690</strong> for a single senior and <strong>$53,800</strong> for a senior couple (including full OAS), with non-deductible income thresholds of <strong>$23,020</strong> (single) and <strong>$34,460</strong> (couple) (<a href="https://open.alberta.ca/dataset/924570cc-2c05-4bd0-b65d-35cca1578eaf/resource/b207fbfd-83e5-4223-94b7-d3a72fcef04a/download/alss-seniors-benefit-thresholds-rates-percentages-2026-07.pdf">Alberta Thresholds PDF</a>).</p>

<h3>Is the Alberta Seniors Benefit taxable?</h3>

<p>No. The Alberta Seniors Benefit is a non-taxable provincial payment and does not reduce your federal OAS or GIS.</p>

<h3>Can I get the Alberta Seniors Benefit if my spouse defers OAS?</h3>

<p>No. Alberta's official eligibility rules state that if either you or your spouse/partner has chosen to defer Old Age Security (OAS), you are not eligible for Alberta's seniors financial assistance programs (<a href="https://www.alberta.ca/alberta-seniors-benefit">Alberta Seniors Benefit</a>).</p>

<h3>How soon after moving to Alberta can a senior qualify?</h3>

<p>You must live in Alberta permanently for at least <strong>3 consecutive months</strong> immediately before applying. Eligibility begins on the later of the month you turn 65 or the month following 3 months of permanent Alberta residency (<a href="https://www.alberta.ca/alberta-seniors-benefit">Alberta Seniors Benefit</a>).</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.alberta.ca/alberta-seniors-benefit">Government of Alberta — Alberta Seniors Benefit</a>, reviewed December 31, 2026</li>
<li><a href="https://open.alberta.ca/dataset/924570cc-2c05-4bd0-b65d-35cca1578eaf/resource/b207fbfd-83e5-4223-94b7-d3a72fcef04a/download/alss-seniors-benefit-thresholds-rates-percentages-2026-07.pdf">Government of Alberta — Alberta Seniors Benefit: Thresholds, rates and percentages (July 1, 2026)</a>, reviewed December 31, 2026</li>
<li><a href="https://open.alberta.ca/dataset/8df5377c-5db8-415c-b282-cf5623a8a9b7/resource/c52d8720-962c-4b94-80c5-38001179fbe8/download/alss-seniors-financial-assistance-information-booklet-2026-07.pdf">Government of Alberta — Seniors Financial Assistance Information Booklet (July 2026)</a>, reviewed December 31, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/provincial-benefits-programs-canada/">Provincial Benefits: A Map of Tests, Not a Directory</a></li>
<li><a href="/blog/ontario-guaranteed-annual-income-system-gains/">Ontario GAINS: 2026–27 Rates, Income Limits and GIS Clawback</a></li>
<li><a href="/blog/bc-senior-supplement-guide/">BC Senior's Supplement: 2026 Rates, Eligibility and Payments</a></li>
<li><a href="/blog/oas-gis-clawback-canada/">OAS Clawback and GIS in Canada</a></li>
<li><a href="/blog/alberta-child-and-family-benefit-guide/">Alberta Child and Family Benefit: 2026–27 Amounts and How It's Paid</a></li>
<li><a href="/blog/saskatchewan-low-income-tax-credit-guide/">Saskatchewan Low-Income Tax Credit: 2026–27 Amounts &amp; Dates</a></li>
<li><a href="/blog/nova-scotia-affordable-living-tax-credit-guide/">Nova Scotia Affordable Living Tax Credit: 2026–27 Amounts</a></li>
</ul>

<div class="cta-section">
<p><strong>Planning retirement benefits in Alberta?</strong></p>
<p>The Canadian Government Benefits Guide walks through federal and provincial credits, senior supplements, clawbacks and filing rules across Canada. $29 CAD.</p>
<a href="/ebooks/government-benefits-guide/" class="cta-button">Get the Canadian Government Benefits Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const albertaSeniorsBenefitGuidePost = batchPost({
  date: D,
  category: "Government Benefits",
  categorySlug: "government-benefits",
  subcategory: "provincial-programs",
  slug: "alberta-seniors-benefit-guide",
  title: "Alberta Seniors Benefit: 2026–27 Thresholds, Rates and Formula",
  excerpt: "Alberta Seniors Benefit pays up to $3,946/year (single) or $5,918/year (couple) for July–Dec 2026, with $32,690/$53,800 income thresholds. Exact formula and rules.",
  content,
});
