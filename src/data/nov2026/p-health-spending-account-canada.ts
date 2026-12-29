import { batchFooter, batchPost } from './types';

const D = '2026-12-29';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on December 29, 2026. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with the government program or insurer, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
Your benefits statement may show a health spending account, a wellness account and an insurance plan, all with separate balances. <span class="highlight">Which account pays a bill can change whether the payment is taxable.</span> This guide explains the CRA rules and how to use these accounts without losing a benefit or double-claiming an expense. Related guides are collected in the <a href="/category/insurance/health-dental/">health and dental insurance hub</a>.
</div>

<p>A health spending account reimburses eligible health expenses up to a limit set by the employer's plan. The Canada Revenue Agency says payments are not a taxable benefit when they are made under a qualifying private health services plan, while an employer directly reimbursing medical expenses outside such a plan generally creates a taxable benefit.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>A qualifying private health services plan must cover only medical and hospital expenses and certain connected expenses.</li>
<li>For a health care spending account, the CRA looks at benefits actually paid, generally requiring at least 90% to be eligible medical expenses.</li>
<li>A wellness allowance and a health spending account can have different tax treatment.</li>
<li>Do not claim an expense for the medical expense tax credit if a tax-free plan reimbursed it.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: A side-by-side explanation of insured plans, self-insured health spending accounts and direct employer reimbursements, showing how the CRA measures each one and how employees should order their claims.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-is-a-health-spending-account-in-canada">What is a health spending account in Canada?</a></li>
<li><a href="#when-is-a-health-spending-account-payment-tax-free">When is a health spending account payment tax-free?</a></li>
<li><a href="#what-makes-a-plan-a-private-health-services-plan">What makes a plan a private health services plan?</a></li>
<li><a href="#how-is-a-health-spending-account-different-from-a-wellness-account">How is a health spending account different from a wellness account?</a></li>
<li><a href="#example-what-changes-when-the-employer-pays-outside-a-plan">Example: what changes when the employer pays outside a plan?</a></li>
<li><a href="#how-does-the-90-test-work-for-a-group-plan">How does the 90% test work for a group plan?</a></li>
<li><a href="#in-what-order-should-you-submit-health-expense-claims">In what order should you submit health expense claims?</a></li>
<li><a href="#can-you-claim-health-spending-account-expenses-on-your-taxes">Can you claim health spending account expenses on your taxes?</a></li>
<li><a href="#what-should-you-do-with-an-unused-health-spending-account-balance">What should you do with an unused health spending account balance?</a></li>
<li><a href="#when-should-a-business-owner-get-professional-advice">When should a business owner get professional advice?</a></li>
</ul>
</nav>

<h2 id="what-is-a-health-spending-account-in-canada">What is a health spending account in Canada?</h2>

<p>A health spending account is an employer's arrangement that reimburses employees for health expenses, up to a ceiling. The Canada Revenue Agency calls these arrangements health care spending accounts, or HCSAs. Employers may also market them using other names, so check the plan documents to see what you actually have.</p>

<p>Unlike a traditional insured plan, a self-insured health care spending account is not backed by a contract of insurance. The <a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/medical-expenses.html">CRA</a> distinguishes insured plans, which are backed by an insurance contract, from self-insured plans, which are not. It says most employers that offer HCSAs do so under one group plan.</p>

<p>The amount available, the claim deadline and the treatment of unused balances depend on the employer's plan. The CRA pages discussed here explain tax treatment; they do not set a standard annual allowance for every employee. For a broader look at public and private health coverage, visit the <a href="/category/insurance/health-dental/">health and dental insurance hub</a>.</p>

<h2 id="when-is-a-health-spending-account-payment-tax-free">When is a health spending account payment tax-free?</h2>

<p>A payment is generally not taxable federally when it is made under a private health services plan, or PHSP. <a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/medical-expenses.html">The CRA</a> says that if an employer pays or reimburses an employee's medical examinations or medical expenses directly, the payment is generally a taxable benefit. Medical expenses paid under the terms of a PHSP are not taxable.</p>

<p><a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/benefits-allowances-chart/premiums-contributions.html">The CRA's premium guidance</a> applies the same distinction to employer contributions: contributions to a qualifying PHSP, such as medical and dental plans, are not a taxable benefit. This article describes federal income tax rules. Quebec has its own provincial tax system, so employees and employers in Quebec should confirm the provincial treatment with Revenu Québec or their payroll department.</p>

<h2 id="what-makes-a-plan-a-private-health-services-plan">What makes a plan a private health services plan?</h2>

<p>A plan qualifies as a PHSP only if it meets conditions set out by the CRA about the expenses it covers and the share related to eligible medical expenses. According to <a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/medical-expenses.html">the CRA</a>, all expenses covered under the plan must be medical and hospital expenses, connected expenses incurred within a reasonable time after a medical expense, or a combination of both.</p>

<p>The second condition is the "all or substantially all" test. <a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/medical-expenses.html">The CRA</a> describes this as generally 90% or more relating to medical expenses eligible for the medical expense tax credit. What the CRA measures depends on the type of plan.</p>

<div class="table-wrapper">
<table>
<caption>How the CRA applies the private health services plan test</caption>
<thead><tr><th>Arrangement</th><th>What the CRA measures</th><th>Federal treatment if the plan qualifies</th></tr></thead>
<tbody>
<tr><td>Insured plan</td><td>Premiums paid in the calendar year</td><td>Employer contributions and benefits are generally not taxable</td></tr>
<tr><td>Self-insured plan</td><td>Benefits paid to all employees in the calendar year</td><td>Benefits are generally not taxable</td></tr>
<tr><td>Self-insured health care spending accounts</td><td>Benefits actually paid; allocations chosen at the start of the year are ignored</td><td>Benefits are generally not taxable</td></tr>
<tr><td>Direct employer reimbursement outside a PHSP</td><td>Not a PHSP</td><td>Generally a taxable benefit, subject to specific exceptions</td></tr>
</tbody>
</table>
</div>

<p>The distinction matters for flexible benefits. An employee might allocate part of a spending account to one category and part to another at enrolment. <a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/medical-expenses.html">The CRA</a> says that, for HCSAs, those initial allocations are not considered when testing the plan. The test uses the benefits paid during the year.</p>

<h2 id="how-is-a-health-spending-account-different-from-a-wellness-account">How is a health spending account different from a wellness account?</h2>

<p>A health spending account that qualifies as a PHSP is limited to medical and hospital expenses and connected costs, while a wellness account may pay for a broader range of personal expenses. The label on a benefits portal does not decide the tax result.</p>

<p>For example, the <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html">CRA's medical expense list</a> identifies dental services as eligible medical expenses. It identifies athletic or fitness club fees and over-the-counter medications as not eligible. An employer could still offer to reimburse a fitness expense through a separate arrangement, but that arrangement should not be assumed to receive the same tax treatment as a PHSP.</p>

<p>Before submitting a claim, ask your benefits administrator:</p>

<ol>
<li>Is this payment coming from a health care spending account or a separate wellness account?</li>
<li>Will the reimbursement appear as taxable income on my T4?</li>
<li>Does the plan require a receipt showing the practitioner or product?</li>
<li>Is there a deadline after the end of the plan year?</li>
</ol>

<h2 id="example-what-changes-when-the-employer-pays-outside-a-plan">Example: what changes when the employer pays outside a plan?</h2>

<p>The same medical bill can produce different taxable income depending on how the employer pays it. The following illustration compares an employer reimbursement outside a PHSP with a reimbursement under a qualifying plan.</p>

<div class="example-box">
<strong>Example: Illustration of two ways to reimburse a medical bill</strong>
<p>This is an example using made-up amounts. Assume an employee pays an eligible dental bill and the employer reimburses the full amount.</p>
<div class="example-calculation"><div class="line"><span>Illustration dental bill</span><span>$800</span></div>
<div class="line"><span>Reimbursement under a qualifying PHSP: federal taxable benefit</span><span>$0</span></div>
<div class="line"><span>Direct reimbursement outside a PHSP: federal taxable benefit</span><span>$800</span></div></div>
<p>The illustration assumes no special CRA exception applies to the direct reimbursement. <a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/medical-expenses.html">The CRA</a> gives the value of a taxable medical benefit as the value received minus any amount the employee reimbursed to the employer. It says such a taxable benefit is reported on the T4 slip.</p>
</div>

<p>A taxable benefit is not the same as a tax bill equal to the full reimbursement. It means the amount is added to income for tax purposes. The actual tax depends on the employee's other income and circumstances.</p>

<h2 id="how-does-the-90-test-work-for-a-group-plan">How does the 90% test work for a group plan?</h2>

<p>The CRA compares the benefits paid for eligible medical expenses with all benefits paid under the self-insured plan during the year. It normally looks across the group plan rather than judging each employee separately.</p>

<div class="example-box">
<strong>Example: Illustration of the health spending account test</strong>
<p>This illustration uses made-up totals for a small employer's single group plan.</p>
<div class="example-calculation"><div class="line"><span>Benefits paid for expenses eligible for the medical expense tax credit</span><span>$18,600</span></div>
<div class="line"><span>Benefits paid for other connected expenses not eligible for the credit</span><span>$1,400</span></div>
<div class="line"><span>Total benefits paid</span><span>$20,000</span></div>
<div class="line"><span>Share eligible for the medical expense tax credit</span><span>93%</span></div></div>
<p>In this illustration, 93% is above the CRA's general 90% threshold, so the illustrated plan would meet that part of the test. The plan would still need to meet the condition that all covered expenses are medical, hospital or connected expenses. A mixed account cannot qualify simply by keeping ineligible general spending below a small percentage if those payments are not medical or connected expenses at all.</p>
</div>

<p><a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/medical-expenses.html">The CRA</a> notes that in rare circumstances each HCSA can be considered a separate insurance plan, based on the law and the facts. Small-business owners setting up a plan should have the plan reviewed rather than relying only on a provider's description.</p>

<h2 id="in-what-order-should-you-submit-health-expense-claims">In what order should you submit health expense claims?</h2>

<p>Check your plan documents for the required order, and usually start by finding out whether another insurance plan pays first. Some employers pair traditional insurance with a health spending account that can reimburse deductibles, co-payments or costs above an insurance maximum.</p>

<p>A practical claiming process is:</p>

<ol>
<li>Keep an itemized receipt for every expense.</li>
<li>Submit the expense to the insurance plan that pays first, if you have one.</li>
<li>Save the insurer's statement showing the amount reimbursed.</li>
<li>Submit the remaining eligible balance to the health spending account if the plan allows it.</li>
<li>Record any amount that remains unreimbursed for possible use on your tax return.</li>
<li>Review your balance before the plan's deadline.</li>
</ol>

<p>If your spouse or partner also has benefits, ask both plans how to coordinate. You and your partner can reduce the household's remaining cost by using available coverage, but the total reimbursement should not exceed the expense.</p>

<div class="table-wrapper">
<table>
<caption>Records to keep for each type of payment</caption>
<thead><tr><th>Payment source</th><th>Record to keep</th><th>Tax note</th></tr></thead>
<tbody>
<tr><td>Provincial public program</td><td>Provider invoice or statement</td><td>Shows the portion paid publicly</td></tr>
<tr><td>Insured private plan</td><td>Explanation of benefits</td><td>Shows insurance reimbursement</td></tr>
<tr><td>Health spending account</td><td>Account statement and receipt</td><td>Shows tax-free reimbursement if under a PHSP</td></tr>
<tr><td>Taxable employer reimbursement</td><td>Receipt and T4</td><td>Check the amount reported as a benefit</td></tr>
<tr><td>Your own unreimbursed payment</td><td>Final receipt and a ledger of all reimbursements</td><td>May be eligible for the medical expense tax credit</td></tr>
</tbody>
</table>
</div>

<h2 id="can-you-claim-health-spending-account-expenses-on-your-taxes">Can you claim health spending account expenses on your taxes?</h2>

<p>You generally cannot claim expenses that a health spending account reimbursed tax-free. <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html">The CRA</a> says you can claim only the part of a medical expense for which you or someone else have not been and will not be reimbursed.</p>

<p>The CRA describes an exception when the reimbursement is included in your income or someone else's income, such as a benefit shown on a T4, and was not deducted elsewhere. <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html">The CRA also lists</a> premiums paid to private health services plans as eligible medical expenses, while health plan premiums paid by an employer and not included in your income are not eligible for you to claim.</p>

<p>Your T4 may optionally show employee-paid PHSP premiums. <a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/benefits-allowances-chart/premiums-contributions.html">The CRA's reporting instructions</a> list code 85 for employee-paid PHSP premiums as optional. If you pay part of your workplace premiums through payroll deductions, check your pay statements and T4 before entering a premium amount on your return. The <a href="/blog/medical-expense-tax-credit-canada/">medical expense tax credit guide</a> explains the rest of the calculation.</p>

<h2 id="what-should-you-do-with-an-unused-health-spending-account-balance">What should you do with an unused health spending account balance?</h2>

<p>Read your plan's rules well before the plan year ends, because carry-forward and claim deadlines are set by the plan. This page cannot give one deadline that applies to every employer.</p>

<p>Make a list of planned health expenses for the rest of the year, such as dental treatment, prescribed eyewear or hearing devices. Check whether each is eligible under your account and whether another plan should pay first. Related guides explain public coverage for <a href="/blog/vision-care-coverage-canada/">vision care</a> and <a href="/blog/hearing-aid-coverage-canada/">hearing aids</a>, which can leave balances that a spending account may cover.</p>

<p>Do not buy something you do not need solely to use a balance. If the expense is useful and already planned, scheduling it before the deadline can help. If you are leaving your job, ask when coverage ends and how long you have to submit expenses incurred before departure. The guide to <a href="/blog/group-life-insurance-vs-personal-canada/">group benefits when you leave your job</a> covers related transition issues.</p>

<h2 id="when-should-a-business-owner-get-professional-advice">When should a business owner get professional advice?</h2>

<p>A business owner should speak with a tax professional or accountant before creating a health spending account, especially if the business has few employees or the owner will also participate. The tax treatment depends on the plan's terms and on how it operates. Ask a potential administrator for the written plan terms, administration fees, eligible expense rules and procedures for claims after employment ends.</p>

<p>Employees who disagree with a denied claim can ask the administrator for the decision in writing and for the plan provision it relied on. If you are self-employed and comparing ways to pay for health care, see <a href="/blog/private-health-dental-insurance-canada/">private health and dental insurance for self-employed Canadians</a>.</p>

<div class="warning-box"><p><strong>Common mistakes:</strong> Watch out for treating a wellness account as though it had the same tax rules as a health spending account, reimbursing employees directly and assuming the payment is tax-free, missing the plan's claim deadline, and claiming both a reimbursement and the medical expense tax credit for the same amount.</p></div>

<h2>Frequently asked questions</h2>

<h3>Is a health spending account taxable in Canada?</h3>

<p>Under federal CRA rules, benefits paid under a qualifying private health services plan are not a taxable benefit to the employee. Quebec residents should also check provincial tax treatment.</p>

<h3>What is the difference between a health spending account and health insurance?</h3>

<p>A self-insured health spending account reimburses expenses up to a set ceiling and is not backed by an insurance contract. An insured health plan is backed by a contract of insurance. Employers may offer both together.</p>

<h3>Can a health spending account pay for a gym membership?</h3>

<p>A private health services plan is limited to medical and hospital expenses and connected expenses. The CRA lists athletic or fitness club fees as not eligible for the medical expense tax credit.</p>

<h3>Can I claim expenses reimbursed by my health spending account on my tax return?</h3>

<p>Generally, no. The CRA allows you to claim only medical expenses that have not been and will not be reimbursed, unless the reimbursement is included in income and the other CRA conditions are met.</p>

<h3>What is the 90% rule for health spending accounts?</h3>

<p>For a self-insured plan, the CRA generally requires all or substantially all of the benefits paid, meaning 90% or more, to be for expenses eligible for the medical expense tax credit.</p>

<h3>Does the CRA set the amount in every employee's health spending account?</h3>

<p>No. The employer establishes the plan's ceiling and terms. The CRA rules determine whether the arrangement qualifies for the tax treatment of a private health services plan.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/medical-expenses.html">CRA: Medical expenses, including payments from a private health services plan (PHSP)</a>, reviewed December 29, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/benefits-allowances-chart/premiums-contributions.html">CRA: Premiums and contributions to insurance plans</a>, reviewed December 29, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html">CRA: Lines 33099 and 33199 – Eligible medical expenses you can claim on your tax return</a>, reviewed December 29, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/private-health-dental-insurance-canada/">Private Health and Dental Insurance for Self-Employed and Early Retirees</a></li>
<li><a href="/blog/medical-expense-tax-credit-canada/">Medical Expense Tax Credit: What Qualifies and How to Maximize It</a></li>
<li><a href="/blog/group-life-insurance-vs-personal-canada/">Group Benefits vs Personal Coverage: What Happens When You Leave Your Job</a></li>
<li><a href="/blog/ambulance-fees-canada/">Ambulance Fees in Canada: What You Pay by Province</a></li>
<li><a href="/blog/physiotherapy-massage-coverage-canada/">Physiotherapy and Massage Coverage in Canada: Who Pays</a></li>
</ul>

<div class="cta-section">
<p><strong>A health spending account works best when you know which costs it should cover.</strong></p>
<p>The Canadian Insurance Guide explains how to compare coverage, decide which gaps to fill and prepare an insurance claim. $29 CAD.</p>
<a href="/ebooks/insurance-guide/" class="cta-button">Get the Canadian Insurance Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const healthSpendingAccountCanadaPost = batchPost({
  date: D,
  category: "Insurance",
  categorySlug: "insurance",
  subcategory: "health-dental",
  slug: "health-spending-account-canada",
  title: "Health Spending Account in Canada: Tax Rules and Claims",
  excerpt: "A health spending account can reimburse medical expenses tax-free when it meets CRA rules for a private health services plan. See how claims and taxes work.",
  content,
});
