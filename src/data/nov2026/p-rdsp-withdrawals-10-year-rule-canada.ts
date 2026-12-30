import { batchFooter, batchPost } from './types';

const D = '2026-12-30';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on December 30, 2026. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with the government program or land titles office, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
Taking money out of a Registered Disability Savings Plan too early can trigger a $3-for-$1 repayment of federal grants and bonds. This guide breaks down how RDSP withdrawals, lifetime payments and the 10-year assistance holdback rule work, and sits alongside our other federal and provincial guides in the <a href="/category/government-benefits/disability/">disability benefits hub</a>.
</div>

<p>Under Employment and Social Development Canada and Canada Revenue Agency rules, regular RDSP withdrawals (Lifetime Disability Assistance Payments, or LDAPs) must start by December 31 of the year the beneficiary turns 60. Any withdrawal made while grants or bonds paid in the previous 10 years remain in the plan triggers a proportional repayment of $3 of government money for every $1 withdrawn, up to the full assistance holdback amount.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>Regular Lifetime Disability Assistance Payments (LDAPs) must begin by December 31 of the year the beneficiary turns 60.</li>
<li>Withdrawing within 10 years of receiving a Canada Disability Savings Grant or Bond triggers the proportional repayment rule: $3 repaid for every $1 withdrawn, capped at the assistance holdback amount.</li>
<li>Not every financial institution offers one-time lump-sum Disability Assistance Payments (DAPs), and a DAP cannot leave the plan's fair market value below the assistance holdback amount.</li>
<li>Original private contributions come out tax-free; grants, bonds, rollovers and investment growth are taxable to the beneficiary in the year withdrawn.</li>
<li>Beneficiaries with a medically attested life expectancy of 5 years or less can convert the RDSP into a Specified Disability Savings Plan (SDSP) to withdraw up to $10,000 a year without triggering grant or bond repayment.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: Side-by-side worked repayment illustrations showing how the $3-for-$1 proportional repayment rule treats a $2,000 early withdrawal versus waiting past the 10-year assistance holdback window, plus the exact age-50+ lookback shrinkage rules after losing DTC approval.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#how-rdsp-withdrawals-work-dap-vs-ldap">How RDSP withdrawals work: DAP vs LDAP</a></li>
<li><a href="#what-is-the-10-year-rule-and-the-assistance-holdback-amount">What is the 10-year rule and the assistance holdback amount?</a></li>
<li><a href="#when-do-you-not-have-to-repay-grants-and-bonds">When do you NOT have to repay grants and bonds?</a></li>
<li><a href="#what-happens-to-the-10-year-rule-if-you-lose-dtc-approval">What happens to the 10-year rule if you lose DTC approval?</a></li>
<li><a href="#how-rdsp-withdrawals-are-taxed">How RDSP withdrawals are taxed</a></li>
<li><a href="#do-rdsp-withdrawals-affect-provincial-disability-benefits-or-federal-benefits">Do RDSP withdrawals affect provincial disability benefits or federal benefits?</a></li>
<li><a href="#step-by-step-checklist-before-requesting-an-rdsp-withdrawal">Step-by-step checklist before requesting an RDSP withdrawal</a></li>
</ul>
</nav>

<h2 id="how-rdsp-withdrawals-work-dap-vs-ldap">How RDSP withdrawals work: DAP vs LDAP</h2>

<p>Every payment out of a Registered Disability Savings Plan to the beneficiary (or to the beneficiary's estate after death) is legally a Disability Assistance Payment (DAP), according to the <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/payments-rules/what-types-payments-made-rdsp.html">Canada Revenue Agency</a>. In practice, as <a href="https://www.canada.ca/en/employment-social-development/programs/disability/savings/issuers/infocapsules/withdrawals.html">ESDC InfoCapsule 12 on RDSP withdrawals</a> explains, financial institutions split beneficiary withdrawals into two distinct payment types: single lump-sum DAPs and ongoing Lifetime Disability Assistance Payments (LDAPs).</p>

<p>Understanding which type your financial institution permits matters before you ever need cash. As the <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/payments-rules/what-types-payments-made-rdsp.html">CRA notes</a>, not all RDSP issuers allow one-time lump-sum DAPs, and a DAP is never permitted if making the payment would leave the fair market value of the RDSP below the plan's assistance holdback amount.</p>

<table>
<caption>Comparing RDSP withdrawal types under CRA and ESDC rules</caption>
<thead><tr><th>Feature</th><th>Single lump-sum DAP</th><th>Lifetime Disability Assistance Payment (LDAP)</th><th>Specified Disability Savings Plan (SDSP)</th></tr></thead>
<tbody>
<tr><td>Payment frequency</td><td>One-time withdrawal on request (if issuer allows)</td><td>Paid at least once every calendar year once started</td><td>Annual withdrawals once certified</td></tr>
<tr><td>Mandatory start date</td><td>Optional</td><td>By December 31 of the year the beneficiary turns 60</td><td>Before the end of the calendar year after SDSP certification</td></tr>
<tr><td>Trigger for 10-year repayment</td><td>Yes, $3 repaid per $1 withdrawn up to the AHA</td><td>Yes, if grants or bonds were paid in the prior 10 years</td><td>Exempt from AHA repayment while designated an SDSP</td></tr>
<tr><td>Annual withdrawal cap</td><td>Subject to plan rules and AHA minimum balance</td><td>Formula-based annual limit unless in a specified year</td><td>Up to $10,000 per year (subject to SDSP conditions)</td></tr>
<tr><td>Who can receive it</td><td>Beneficiary (or estate after death)</td><td>Beneficiary only</td><td>Beneficiary only</td></tr>
</tbody>
</table>

<p>Once LDAPs begin, <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/payments-rules/what-types-payments-made-rdsp.html">CRA rules</a> require that payments continue at least annually until either the plan is terminated or the beneficiary dies. Most holders wait until at least 10 full calendar years after the last <a href="/blog/rdsp-grants-bonds-canada/">Canada Disability Savings Grant (CDSG) or Bond (CDSB)</a> deposit before starting withdrawals, so that zero government money is clawed back.</p>

<h2 id="what-is-the-10-year-rule-and-the-assistance-holdback-amount">What is the 10-year rule and the assistance holdback amount?</h2>

<p>The assistance holdback amount (AHA) is the total of all Canada Disability Savings Grants and Canada Disability Savings Bonds paid into an RDSP during the 10-year period immediately before a withdrawal, plan closure or death, minus any grants or bonds from that same 10-year window that were already repaid to the federal government. <a href="https://www.canada.ca/en/employment-social-development/programs/disability/savings/issuers/infocapsules/holdback-amount.html">Employment and Social Development Canada</a> explains that the 10-year AHA window rolls forward with the plan every calendar year.</p>

<p>When a beneficiary makes a withdrawal while the AHA is greater than zero, the federal proportional repayment rule applies. Under <a href="https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html">ESDC withdrawal rules</a>, the financial institution must repay $3 of grant and/or bond money to the Government of Canada for every $1 withdrawn, up to the full assistance holdback amount.</p>

<p>That 3-to-1 ratio makes small early withdrawals surprisingly expensive. Even if you only need a modest sum for an unexpected repair or medical expense, the repayment comes out of the oldest grants and bonds inside the 10-year window first, permanently shrinking the compounding base of the RDSP.</p>

<div class="example-box">
<strong>Example: Illustration — withdrawing $2,000 inside the 10-year window vs waiting</strong>
<p>Suppose an illustrative RDSP holds $42,000 in total market value. Over the past 10 years, the plan received $15,000 in federal grants and bonds, so its assistance holdback amount is $15,000. The beneficiary requests a $2,000 lump-sum DAP.</p>
<div class="example-calculation"><div class="line"><span>Requested withdrawal to beneficiary</span><span>$2,000</span></div>
<div class="line"><span>Proportional repayment ($3 x $2,000)</span><span>$6,000 returned to the Government of Canada</span></div>
<div class="line"><span>Total reduction in RDSP value</span><span>$8,000</span></div>
<div class="line"><span>Remaining RDSP balance</span><span>$34,000 (above the remaining $9,000 AHA)</span></div>
<div class="line"><span>Cost of waiting until 10 years after the last grant/bond deposit</span><span>$0 repaid; full $2,000 comes out with $0 clawback</span></div></div>
</div>

<p>Notice how the $2,000 cash withdrawal in that illustration actually removes $8,000 from the account because $6,000 of federal grants and bonds go back to Ottawa. If the same beneficiary had asked for $6,000 instead, the 3-to-1 formula would calculate $18,000, which caps at the full $15,000 AHA — wiping out all 10 years of government deposits in a single withdrawal.</p>

<h2 id="when-do-you-not-have-to-repay-grants-and-bonds">When do you NOT have to repay grants and bonds?</h2>

<p>According to <a href="https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html">ESDC</a>, you do not have to repay any grants or bonds when making a withdrawal in two main situations:</p>

<ol>
<li><strong>No grants or bonds were deposited in the last 10 years.</strong> Because the AHA only tracks grants and bonds paid into the plan during the 10 years prior to the withdrawal event, any grant or bond that has sat in the RDSP for more than 10 years is completely yours to withdraw with zero repayment. Since grants and bonds stop at the end of the calendar year the beneficiary turns 49, a beneficiary whose final government deposit arrived in the year they turned 49 will have a $0 AHA starting in the calendar year they turn 60 — aligning cleanly with the mandatory age-60 LDAP start date.</li>
<li><strong>Shortened life expectancy (5 years or less).</strong> If a licensed medical doctor or nurse practitioner certifies in writing that the beneficiary has a life expectancy of 5 years or less, the holder can ask the financial institution to designate the plan as a Specified Disability Savings Plan (SDSP). Under <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/payments-rules/what-types-payments-made-rdsp.html">CRA</a> and <a href="https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html">ESDC</a> rules, an SDSP allows withdrawals of up to $10,000 per year (subject to plan conditions) without triggering repayment of the assistance holdback amount.</li>
</ol>

<p>There is one important trade-off with converting to an SDSP: once the designation is active, no further contributions, grants or bonds can be paid into the plan, and payments must start before the end of the calendar year following certification. If the beneficiary's health later improves, the holder can ask the issuer to remove the SDSP election.</p>

<h2 id="what-happens-to-the-10-year-rule-if-you-lose-dtc-approval">What happens to the 10-year rule if you lose DTC approval?</h2>

<p>Losing <a href="/blog/disability-tax-credit-canada-guide/">Disability Tax Credit (DTC)</a> approval no longer forces an RDSP to close, but it changes how the 10-year AHA lookback period is measured if you later withdraw money. <a href="https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html">ESDC</a> sets out four distinct lookback rules depending on the beneficiary's age and how long they have been without DTC approval:</p>

<table>
<caption>How the 10-year repayment lookback works when DTC approval is lost (ESDC rules)</caption>
<thead><tr><th>Beneficiary's DTC situation</th><th>Which grants and bonds are subject to the $3-for-$1 repayment</th></tr></thead>
<tbody>
<tr><td>Not DTC-approved for a single year</td><td>Grants and bonds paid in the 10 years before January 1 of the year of the withdrawal</td></tr>
<tr><td>Not DTC-approved for consecutive years (under age 50)</td><td>Grants and bonds paid in the 10 years before January 1 of the first year DTC approval was lost</td></tr>
<tr><td>Not DTC-approved since before turning 50, now over age 50</td><td>Lookback shrinks by 1 year for each year over age 50 (for example, at age 51, only the 9 years before losing DTC approval are subject to repayment)</td></tr>
<tr><td>Lost DTC approval in or after the year turning 50</td><td>Grants and bonds paid in the 10 years before January 1 of the year of the withdrawal</td></tr>
</tbody>
</table>

<p>That age-50+ shrinkage rule is easy to overlook. For someone who lost DTC approval at age 47 and never regained it, by age 55 the repayment lookback has shrunk by 5 years, and by age 60 it reaches zero. Always ask your RDSP issuer for the exact current assistance holdback amount in writing before submitting a withdrawal request.</p>

<h2 id="how-rdsp-withdrawals-are-taxed">How RDSP withdrawals are taxed</h2>

<p>Every RDSP withdrawal is split proportionally between non-taxable and taxable components based on the composition of the plan at the time of payment. Under <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/payments-rules/what-types-payments-made-rdsp.html">CRA payment rules</a>, the original private contributions made to the RDSP are returned <strong>tax-free</strong>, because no tax deduction was claimed when those contributions were put in.</p>

<p>The remaining portions — Canada Disability Savings Grants, Canada Disability Savings Bonds, tax-deferred rollovers (such as a deceased parent's RRSP/RRIF rollover) and all investment income earned inside the plan — are <strong>taxable income to the beneficiary</strong> in the year they are withdrawn. Your financial institution reports the taxable portion on a T4A slip.</p>

<div class="example-box">
<strong>Example: Illustration — tax split on an illustrative $10,000 LDAP withdrawal</strong>
<p>Suppose an illustrative RDSP is worth $100,000 when the beneficiary turns 60. Of that $100,000, $20,000 came from private after-tax contributions (20% of the plan) and $80,000 came from grants, bonds and investment growth (80% of the plan).</p>
<div class="example-calculation"><div class="line"><span>Total annual LDAP withdrawal</span><span>$10,000</span></div>
<div class="line"><span>Non-taxable return of private contributions (20%)</span><span>$2,000</span></div>
<div class="line"><span>Taxable portion reported on T4A slip (80%)</span><span>$8,000</span></div></div>
</div>

<p>Because the beneficiary's own basic personal amount and federal/provincial disability tax credit reduce income tax owing, many RDSP beneficiaries pay little or no income tax on moderate annual LDAP withdrawals — especially if they have limited other taxable income.</p>

<h2 id="do-rdsp-withdrawals-affect-provincial-disability-benefits-or-federal-benefits">Do RDSP withdrawals affect provincial disability benefits or federal benefits?</h2>

<p>Federal income-tested benefits such as Old Age Security (OAS), the Guaranteed Income Supplement (GIS), the Canada Child Benefit (CCB) and the GST/HST credit are not reduced by RDSP withdrawals. Most provinces and territories also exempt RDSP assets and withdrawals from provincial disability assistance calculations, though <a href="https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html">ESDC</a> advises checking your specific province's rules before taking a lump sum, especially if you receive Ontario's <a href="/blog/odsp-ontario-disability-support-program-canada/">ODSP</a> or <a href="/blog/bc-disability-assistance-pwd-guide/">BC Disability Assistance (PWD)</a>.</p>

<div class="warning-box"><p><strong>Common mistakes:</strong> Never assume your bank automatically checks whether a withdrawal will trigger a $3-for-$1 clawback. Financial institutions process valid withdrawal requests even when the assistance holdback amount is large. Always confirm your exact AHA and the date of your last grant or bond deposit before signing a withdrawal form.</p></div>

<h2 id="step-by-step-checklist-before-requesting-an-rdsp-withdrawal">Step-by-step checklist before requesting an RDSP withdrawal</h2>

<ol>
<li><strong>Request your exact AHA in writing</strong> from your RDSP issuer, along with the calendar year of the last CDSG or CDSB deposit.</li>
<li><strong>Confirm whether your issuer allows lump-sum DAPs</strong> or only ongoing LDAPs, and check whether your plan is primarily government-assisted (which caps annual withdrawals using the statutory LDAP formula).</li>
<li><strong>Check whether waiting a few months crosses a 10-year mark.</strong> Waiting until January 1 of the 11th calendar year after your last grant or bond deposit can save thousands in proportional repayments.</li>
<li><strong>Ask about SDSP eligibility</strong> if a doctor or nurse practitioner can attest to a life expectancy of 5 years or less.</li>
<li><strong>Estimate the taxable T4A portion</strong> so you know how the withdrawal interacts with your personal tax return and provincial supports.</li>
</ol>

<h2>Frequently asked questions</h2>

<h3>What happens to an RDSP when the beneficiary dies?</h3>

<p>Under <a href="https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html">ESDC rules</a>, when a beneficiary dies, any Canada Disability Savings Grants and Bonds deposited into the plan within the 10 years before their death must be repaid to the Government of Canada. Any remaining funds in the RDSP — including private contributions, investment earnings and grants or bonds older than 10 years — are paid to the beneficiary's estate, with the non-contribution portion taxed on the beneficiary's final return.</p>

<h3>Can I withdraw only my own contributions from an RDSP to avoid the 10-year rule?</h3>

<p>No. You cannot cherry-pick private contributions when making an RDSP withdrawal. Every DAP or LDAP is drawn proportionally from contributions, grants, bonds and investment growth, and any withdrawal taken while an assistance holdback amount exists triggers the $3-for-$1 proportional repayment rule.</p>

<h3>When must RDSP withdrawals start?</h3>

<p>Under <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/payments-rules/what-types-payments-made-rdsp.html">CRA</a> and <a href="https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html">ESDC</a> rules, Lifetime Disability Assistance Payments (LDAPs) must begin no later than December 31 of the calendar year in which the beneficiary turns 60.</p>

<h3>Can I take a lump-sum DAP and still avoid the 10-year repayment?</h3>

<p>Yes, as long as no grants or bonds were paid into the RDSP during the 10-year period before the withdrawal (meaning your assistance holdback amount is $0), and your financial institution's RDSP contract permits single lump-sum DAPs.</p>

<h3>Does an RDSP withdrawal reduce OAS or GIS?</h3>

<p>No. Although the grant, bond and growth portion of an RDSP withdrawal appears on a T4A slip for income tax purposes, RDSP income is excluded from the income test for federal benefits including OAS, GIS, the GST/HST credit and the Canada Child Benefit.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/payments-rules/what-types-payments-made-rdsp.html">Canada Revenue Agency: What types of payments are made from an RDSP</a>, reviewed December 30, 2026</li>
<li><a href="https://www.canada.ca/en/employment-social-development/programs/disability/savings/issuers/infocapsules/withdrawals.html">Employment and Social Development Canada: RDSP InfoCapsule 12 — Withdrawals (DAP and LDAP)</a>, reviewed December 30, 2026</li>
<li><a href="https://www.canada.ca/en/employment-social-development/programs/disability/savings/issuers/infocapsules/holdback-amount.html">Employment and Social Development Canada: RDSP InfoCapsule 17 — Assistance holdback amount</a>, reviewed December 30, 2026</li>
<li><a href="https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html">Employment and Social Development Canada: Withdraw money from your RDSP</a>, reviewed December 30, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/rdsp-grants-bonds-canada/">RDSP Grants and Bonds: How to Get the Most Government Money</a></li>
<li><a href="/blog/disability-tax-credit-canada-guide/">Disability Tax Credit: T2201, Transfers, and the RDSP Gate</a></li>
<li><a href="/blog/canada-disability-benefit-guide/">Canada Disability Benefit: Who Qualifies and How It Interacts With the DTC</a></li>
<li><a href="/blog/cpp-disability-vs-dtc-vs-ltd/">CPP Disability vs Disability Tax Credit vs Long-Term Disability</a></li>
<li><a href="/blog/dtc-retroactive-adjustment-canada/">Claiming the Disability Tax Credit Retroactively (10 Years)</a></li>
<li><a href="/blog/cpp-post-retirement-disability-benefit-canada/">CPP Post-Retirement Disability Benefit: Rules &amp; 2027 Rate</a></li>
</ul>

<div class="cta-section">
<p><strong>Need the full picture on federal disability savings and benefits?</strong></p>
<p>The Canadian Government Benefits Guide walks through federal and provincial disability benefits, credits and application steps. $29 CAD.</p>
<a href="/ebooks/government-benefits-guide/" class="cta-button">Get the Canadian Government Benefits Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const rdspWithdrawals10YearRuleCanadaPost = batchPost({
  date: D,
  category: "Government Benefits",
  categorySlug: "government-benefits",
  subcategory: "disability",
  slug: "rdsp-withdrawals-10-year-rule-canada",
  title: "RDSP Withdrawals, LDAP, DAP and the 10-Year Rule",
  excerpt: "How RDSP withdrawals work in Canada: DAP vs LDAP, the age-60 deadline, the $3-for-$1 10-year repayment rule and shortened life expectancy.",
  content,
});
