import { batchFooter, batchPost } from './types';

const D = '2026-12-30';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on December 30, 2026. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with the government program or land titles office, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
The Ontario Disability Support Program combines monthly basic needs and shelter payments with drug and dental coverage, but its asset caps and working deductions trip up many applicants. This guide lays out Ontario's current ODSP directives and connects to our other federal and provincial disability guides in the <a href="/category/government-benefits/disability/">disability benefits hub</a>.
</div>

<p>Under Government of Ontario ODSP Policy Directives 6.1 and 6.2, a single ODSP recipient can receive up to $1,436 per month ($825 for basic needs plus up to $611 for shelter). Asset limits are $40,000 for a single recipient and $50,000 for a couple (with an RDSP, principal residence and one vehicle exempt), and disabled recipients keep the first $1,000 of net monthly employment earnings with no reduction to income support.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>A single ODSP recipient's maximum combined monthly payment is $1,436 ($825 basic needs + $611 maximum shelter), with annual inflation adjustments paid at the end of July.</li>
<li>Couples where both partners have a disability have combined basic needs ($1,644) and shelter ($959) capped at $2,416 per month before dependant allowances.</li>
<li>Allowable non-exempt assets are $40,000 for a single person, $50,000 for a couple, and $500 for each additional dependant — while a principal residence, one vehicle and RDSP funds are exempt.</li>
<li>Disabled recipients keep the first $1,000 per month of net employment income untouched, plus 25% of net earnings above $1,000 (meaning 75% above $1,000 is deducted).</li>
<li>Non-disabled spouses and adult dependants not in school full-time have a separate $200/month flat exemption plus a 50% partial exemption above $200.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: A complete household-by-household table combining ODSP Policy Directives 6.1 and 6.2 (including the $2,416 double-disabled couple cap) plus a worked $1,800/month part-time paycheque illustration showing how the $1,000 flat exemption and 25% partial exemption leave you ahead.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#how-much-does-odsp-pay-per-month">How much does ODSP pay per month?</a></li>
<li><a href="#who-qualifies-for-odsp">Who qualifies for ODSP?</a></li>
<li><a href="#odsp-asset-limits-and-exempt-assets">ODSP asset limits and exempt assets</a></li>
<li><a href="#working-while-on-odsp-the-1-000-earnings-exemption">Working while on ODSP: the $1,000 earnings exemption</a></li>
<li><a href="#what-else-odsp-covers-beyond-monthly-cash-payments">What else ODSP covers beyond monthly cash payments</a></li>
<li><a href="#step-by-step-how-to-apply-for-odsp">Step-by-step: how to apply for ODSP</a></li>
<li><a href="#shelter-costs-what-counts-and-what-does-not">Shelter costs: what counts and what does not</a></li>
<li><a href="#how-odsp-interacts-with-federal-disability-benefits">How ODSP interacts with federal disability benefits</a></li>
</ul>
</nav>

<h2 id="how-much-does-odsp-pay-per-month">How much does ODSP pay per month?</h2>

<p>ODSP income support is built from two core pieces: a <strong>basic needs</strong> allowance (<a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/61-basic-needs">ODSP Policy Directive 6.1</a>) and a <strong>shelter allowance</strong> based on your actual verified housing costs up to a household maximum (<a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/62-shelter-calculation">ODSP Policy Directive 6.2</a>). Ontario ties ODSP rates to inflation, and <a href="https://www.ontario.ca/page/working-and-earning-ontario-disability-support-program">Ontario's ODSP working page</a> notes that annual inflation increases take effect at the end of July each year.</p>

<table>
<caption>ODSP monthly Basic Needs and Maximum Shelter Allowances (Directives 6.1 and 6.2)</caption>
<thead><tr><th>Benefit unit</th><th>Monthly Basic Needs</th><th>Maximum Monthly Shelter</th><th>Maximum Combined Total</th></tr></thead>
<tbody>
<tr><td>Single recipient (0 dependants)</td><td>$825</td><td>$611</td><td>$1,436</td></tr>
<tr><td>Single recipient + 1 dependant (0–17)</td><td>$825</td><td>$959</td><td>$1,784</td></tr>
<tr><td>Single recipient + 1 dependant (18+)</td><td>$1,280</td><td>$959</td><td>$2,239</td></tr>
<tr><td>Couple, one disabled (0 dependants)</td><td>$1,189</td><td>$959</td><td>$2,148</td></tr>
<tr><td>Couple, both disabled (0 dependants)</td><td>$1,644</td><td>$959</td><td>$2,416 (statutory couple cap)</td></tr>
<tr><td>Couple, one disabled + 1 dependant (0–17)</td><td>$1,189</td><td>$1,038</td><td>$2,227</td></tr>
</tbody>
</table>

<p>Notice two details that regularly catch families off guard in <a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/61-basic-needs">Directive 6.1</a>:</p>

<ul>
<li><strong>The double-disabled couple cap:</strong> When both spouses are persons with disabilities under the ODSP Act, the raw sum of $1,644 basic needs + $959 shelter ($2,603) is capped at <strong>$2,416 per month</strong> before adding any dependant allowances.</li>
<li><strong>Dependants 0 to 17 vs 18+:</strong> Adding a child under 18 increases the <strong>shelter</strong> maximum (from $611 to $959 for a 2-person unit, $1,038 for 3, $1,126 for 4, $1,215 for 5, and $1,259 for 6 or more under <a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/62-shelter-calculation">Directive 6.2</a>), while basic needs for children under 18 are paid through the Ontario Child Benefit and federal Canada Child Benefit rather than the ODSP basic needs table. Each additional dependant age 18 or older adds <strong>$260</strong> to basic needs.</li>
</ul>

<p>Shelter allowance only pays up to your <strong>verified actual shelter costs</strong> (rent, mortgage principal and interest, property taxes, utilities, home insurance, and mandatory building-security cable or garbage/laundry services). <a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/62-shelter-calculation">Directive 6.2</a> specifically notes that <strong>parking costs cannot be included</strong> in the shelter calculation, even if parking is mandatory under a lease.</p>

<h2 id="who-qualifies-for-odsp">Who qualifies for ODSP?</h2>

<p>Under <a href="https://www.ontario.ca/page/ontario-disability-support-program-eligibility-income-support">Ontario's ODSP eligibility rules</a>, you must meet both a <strong>financial test</strong> (income and assets below program limits) and a <strong>disability test</strong> (unless you belong to a prescribed class, such as already receiving CPP Disability):</p>

<ul>
<li><strong>Impairment duration:</strong> You must have a substantial mental or physical impairment that is continuous or recurrent and expected to last <strong>one year or more</strong>.</li>
<li><strong>Functional impact:</strong> The direct and cumulative effect of the impairment must result in a substantial restriction in your ability to work, care for yourself, or take part in community life.</li>
<li><strong>Age:</strong> You must be 18 or older and live in Ontario — though <a href="https://www.ontario.ca/page/ontario-disability-support-program-eligibility-income-support">Ontario</a> lets youth under 18 start the application process up to <strong>6 months before their 18th birthday</strong>.</li>
</ul>

<p>If you are already approved for the federal <a href="/blog/cpp-disability-benefit-canada/">CPP Disability Benefit</a>, Ontario treats you as a prescribed class for the medical portion, so you do not have to repeat the disability adjudication — though your CPP-D payment is counted as income when calculating your monthly ODSP top-up.</p>

<h2 id="odsp-asset-limits-and-exempt-assets">ODSP asset limits and exempt assets</h2>

<p>Ontario's asset rules under <a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/41-definition-and">ODSP Policy Directive 4.1</a> are far more generous than Ontario Works, allowing recipients to keep meaningful savings without losing coverage.</p>

<table>
<caption>ODSP asset limits and key exemptions (Directive 4.1)</caption>
<thead><tr><th>Household / asset category</th><th>ODSP rule</th></tr></thead>
<tbody>
<tr><td>Single recipient asset limit</td><td>$40,000</td></tr>
<tr><td>Couple asset limit</td><td>$50,000</td></tr>
<tr><td>Each additional dependant (other than spouse)</td><td>+$500</td></tr>
<tr><td>Principal residence</td><td>Exempt</td></tr>
<tr><td>Motor vehicle</td><td>One motor vehicle exempt</td></tr>
<tr><td>Registered Disability Savings Plan (RDSP)</td><td>All funds held in an RDSP are exempt</td></tr>
<tr><td>Life insurance & prepaid funeral</td><td>Cash surrender value of life insurance policies and prepaid funerals are exempt</td></tr>
<tr><td>Tools of the trade & student loans</td><td>Exempt</td></tr>
</tbody>
</table>

<p>That RDSP exemption is one of the strongest planning tools available to Ontario recipients: if you qualify for the <a href="/blog/disability-tax-credit-canada-guide/">Disability Tax Credit</a>, money inside an RDSP — including <a href="/blog/rdsp-grants-bonds-canada/">federal grants and bonds</a> — does not count toward your $40,000 or $50,000 ODSP asset ceiling.</p>

<h2 id="working-while-on-odsp-the-1-000-earnings-exemption">Working while on ODSP: the $1,000 earnings exemption</h2>

<p>Working part-time or full-time while on ODSP leaves you with more total monthly cash than relying on income support alone. Under <a href="https://www.ontario.ca/page/working-and-earning-ontario-disability-support-program">Ontario's working rules</a> and <a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/53-deductions">ODSP Policy Directive 5.3</a>:</p>

<ul>
<li><strong>Disabled recipient:</strong> The first <strong>$1,000 per month</strong> of net employment earnings is completely exempt. Above $1,000, a <strong>25% partial exemption</strong> applies — meaning <strong>75% of net earnings above $1,000</strong> is counted as chargeable earnings and deducted from your monthly ODSP cheque.</li>
<li><strong>Non-disabled spouse or adult child (18+ not in full-time school):</strong> The first <strong>$200 per month</strong> of net earnings is exempt, plus a <strong>50% partial exemption</strong> on net earnings above $200 (meaning 50% above $200 is deducted).</li>
<li><strong>Further deductions:</strong> <a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/53-deductions">Directive 5.3</a> allows chargeable earnings to be reduced further by verified child care costs and disability-related employment expenses necessary to keep working.</li>
</ul>

<div class="example-box">
<strong>Example: Illustration — a single ODSP recipient earning $1,800/month net</strong>
<p>Suppose an illustrative single ODSP recipient receives the maximum $1,436/month ($825 basic needs + $611 shelter) and takes a part-time job paying $1,800/month in net employment earnings.</p>
<div class="example-calculation"><div class="line"><span>Maximum monthly ODSP before earnings</span><span>$1,436</span></div>
<div class="line"><span>Net monthly employment earnings</span><span>$1,800</span></div>
<div class="line"><span>Flat monthly exemption</span><span>$1,000 (0% deducted)</span></div>
<div class="line"><span>Earnings above $1,000</span><span>$800</span></div>
<div class="line"><span>25% partial exemption kept on excess</span><span>$200</span></div>
<div class="line"><span>75% chargeable earnings deducted from ODSP</span><span>$600</span></div>
<div class="line"><span>Adjusted monthly ODSP payment ($1,436 - $600)</span><span>$836</span></div>
<div class="line"><span>Total monthly cash ($1,800 wages + $836 ODSP)</span><span>$2,636 ($1,200/month more than ODSP alone)</span></div></div>
</div>

<p>Notice that even at $1,800/month in net wages, this illustrative recipient still receives $836/month in ODSP income support — keeping extended health benefits active — and ends up $1,200/month ahead of not working.</p>

<h2 id="what-else-odsp-covers-beyond-monthly-cash-payments">What else ODSP covers beyond monthly cash payments</h2>

<p>Monthly basic needs and shelter cheques are only part of the program. Approved ODSP benefit units also receive health and employment supports that can be worth hundreds of dollars a month for people managing chronic conditions:</p>

<ul>
<li><strong>Prescription drug coverage</strong> through the Ontario Drug Benefit (ODB) program, covering listed medications for the recipient and eligible family members in the benefit unit.</li>
<li><strong>Dental and vision care</strong> for eligible members, plus mandatory special necessities such as diabetic supplies and surgical supplies when verified.</li>
<li><strong>Employment Ontario and training pathways:</strong> As <a href="https://www.ontario.ca/page/working-and-earning-ontario-disability-support-program">Ontario's working on ODSP page</a> highlights, recipients looking to return to part-time or full-time work can access Employment Ontario job coaching, rapid training opportunities and short postsecondary <strong>micro-credentials</strong> (which can be completed in as little as <strong>12 weeks</strong> in fields such as healthcare, information technology, legal and language training).</li>
<li><strong>Extended Health Benefits:</strong> Even if rising employment earnings eventually reduce your monthly ODSP cash cheque to $0, recipients with high prescription or medical costs may still qualify for Extended Health Benefits so they do not lose drug coverage the moment they earn a higher paycheque.</li>
</ul>

<h2 id="step-by-step-how-to-apply-for-odsp">Step-by-step: how to apply for ODSP</h2>

<p>Applying for ODSP involves two distinct stages under <a href="https://www.ontario.ca/page/ontario-disability-support-program-eligibility-income-support">Ontario's eligibility process</a>:</p>

<ol>
<li><strong>Financial eligibility review:</strong> Apply online, by phone or through your local ODSP office (or transfer from Ontario Works if you already receive OW). You will provide bank statements, lease or mortgage documents, utility bills, tax notices and pay stubs so caseworkers can verify your household income, shelter costs and non-exempt assets against the $40,000 / $50,000 limits.</li>
<li><strong>Disability Determination Package (DDP):</strong> Once financial eligibility is confirmed — and unless you belong to a prescribed class such as CPP Disability — ODSP mails a Disability Determination Package. Your doctor, nurse practitioner or approved health professional completes the Health Status Report and Activities of Daily Living Index, and you can include a Self Report describing how your condition affects daily life.</li>
<li><strong>Internal review and Social Benefits Tribunal:</strong> If your medical eligibility is denied, you have the right to request an internal review and, if still denied, appeal to Ontario's Social Benefits Tribunal. Many applicants who are initially declined succeed on appeal once detailed functional evidence is provided.</li>
</ol>

<h2 id="shelter-costs-what-counts-and-what-does-not">Shelter costs: what counts and what does not</h2>

<p>Under <a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/62-shelter-calculation">ODSP Policy Directive 6.2</a>, recipients only receive the maximum shelter allowance ($611 single, $959 for 2 persons, $1,038 for 3, $1,126 for 4, $1,215 for 5, $1,259 for 6 or more) if their <strong>actual verified shelter costs</strong> reach or exceed that ceiling. Allowable costs include rent, mortgage principal and interest, property taxes, utilities (heat, hydro, water), tenant or home insurance, and mandatory building-security cable or normal laundry/garbage charges. Parking fees are explicitly excluded even if mandatory under a lease. If your rent increases mid-year and you were previously below the maximum, submit your updated lease or rent-increase notice immediately so your shelter allowance can be reassessed upward.</p>

<h2 id="how-odsp-interacts-with-federal-disability-benefits">How ODSP interacts with federal disability benefits</h2>

<ul>
<li><strong>CPP Disability (CPP-D):</strong> Treated as non-exempt unearned income and deducted dollar-for-dollar from ODSP. However, if your CPP-D is lower than your ODSP entitlement, ODSP pays the difference and keeps your Ontario drug and dental coverage active.</li>
<li><strong>Canada Disability Benefit (CDB):</strong> Check Ontario's current provincial exemption treatment alongside our <a href="/blog/canada-disability-benefit-guide/">Canada Disability Benefit guide</a>.</li>
<li><strong>RDSP:</strong> Exempt as an asset under <a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/41-definition-and">Directive 4.1</a>.</li>
</ul>

<div class="warning-box"><p><strong>Common mistakes:</strong> Report your monthly employment earnings on time every month and keep receipts for any disability-related work expenses or child care costs. Under <a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/62-shelter-calculation">Directive 6.2</a>, if verified shelter costs turn out to be lower than what ODSP paid, an overpayment is established and recovered from future cheques.</p></div>

<h2>Frequently asked questions</h2>

<h3>What is the maximum ODSP payment for a single person in Ontario?</h3>

<p>Under <a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/61-basic-needs">ODSP Policy Directives 6.1 and 6.2</a>, the maximum combined monthly payment for a single recipient with no dependants is <strong>$1,436</strong> ($825 basic needs plus up to $611 shelter allowance), provided your verified shelter costs are at least $611 per month.</p>

<h3>How much can I earn on ODSP without losing any money?</h3>

<p>A disabled ODSP recipient can earn up to <strong>$1,000 per month</strong> in net employment income with <strong>$0</strong> deducted from ODSP income support (<a href="https://www.ontario.ca/page/working-and-earning-ontario-disability-support-program">Ontario working on ODSP</a>). Above $1,000, you keep 25 cents of every additional net dollar earned (75% is deducted from ODSP).</p>

<h3>Does an RDSP count toward the $40,000 ODSP asset limit?</h3>

<p>No. Under <a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/41-definition-and">ODSP Policy Directive 4.1</a>, all funds held in a Registered Disability Savings Plan (RDSP) are completely exempt from ODSP's $40,000 single / $50,000 couple asset limits.</p>

<h3>Can I own a home or a car and still qualify for ODSP?</h3>

<p>Yes. <a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/41-definition-and">Directive 4.1</a> exempts your interest in a principal residence and one motor vehicle from the ODSP asset limit.</p>

<h3>When do ODSP rates increase for inflation?</h3>

<p>According to the <a href="https://www.ontario.ca/page/working-and-earning-ontario-disability-support-program">Government of Ontario</a>, ODSP rates are tied to inflation, and in any year payments increase, recipients receive the higher rate at the end of July.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/61-basic-needs">Government of Ontario: ODSP Policy Directive 6.1 — Basic Needs Calculation</a>, reviewed December 30, 2026</li>
<li><a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/62-shelter-calculation">Government of Ontario: ODSP Policy Directive 6.2 — Shelter Calculation</a>, reviewed December 30, 2026</li>
<li><a href="https://www.ontario.ca/page/working-and-earning-ontario-disability-support-program">Government of Ontario: Working and earning on the Ontario Disability Support Program</a>, reviewed December 30, 2026</li>
<li><a href="https://www.ontario.ca/page/ontario-disability-support-program-eligibility-income-support">Government of Ontario: Ontario Disability Support Program eligibility for income support</a>, reviewed December 30, 2026</li>
<li><a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/41-definition-and">Government of Ontario: ODSP Policy Directive 4.1 — Definition and Treatment of Assets</a>, reviewed December 30, 2026</li>
<li><a href="https://www.ontario.ca/document/ontario-disability-support-program-policy-directives-income-support/53-deductions">Government of Ontario: ODSP Policy Directive 5.3 — Deductions from Employment and Training Income</a>, reviewed December 30, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/disability-tax-credit-canada-guide/">Disability Tax Credit: T2201, Transfers, and the RDSP Gate</a></li>
<li><a href="/blog/canada-disability-benefit-guide/">Canada Disability Benefit: Who Qualifies and How It Interacts With the DTC</a></li>
<li><a href="/blog/cpp-disability-benefit-canada/">CPP Disability Benefit: Who Qualifies, How Much and How to Apply</a></li>
<li><a href="/blog/bc-disability-assistance-pwd-guide/">BC Disability Assistance (PWD): 2026 Rates, Assets &amp; Work</a></li>
<li><a href="/blog/rdsp-withdrawals-10-year-rule-canada/">RDSP Withdrawals, LDAP, DAP and the 10-Year Rule</a></li>
<li><a href="/blog/dtc-retroactive-adjustment-canada/">Claiming the Disability Tax Credit Retroactively (10 Years)</a></li>
<li><a href="/blog/cpp-post-retirement-disability-benefit-canada/">CPP Post-Retirement Disability Benefit: Rules &amp; 2027 Rate</a></li>
</ul>

<div class="cta-section">
<p><strong>Comparing provincial and federal disability supports in Canada?</strong></p>
<p>The Canadian Government Benefits Guide walks through federal and provincial disability benefits, credits and application steps. $29 CAD.</p>
<a href="/ebooks/government-benefits-guide/" class="cta-button">Get the Canadian Government Benefits Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const odspOntarioDisabilitySupportProgramCanadaPost = batchPost({
  date: D,
  category: "Government Benefits",
  categorySlug: "government-benefits",
  subcategory: "disability",
  slug: "odsp-ontario-disability-support-program-canada",
  title: "ODSP in Ontario: Monthly Rates, Asset Limits & Work Rules",
  excerpt: "Ontario Disability Support Program (ODSP) rules: 2026 basic needs and shelter rates, $40,000/$50,000 asset limits, and the $1,000 monthly earnings exemption.",
  content,
});
