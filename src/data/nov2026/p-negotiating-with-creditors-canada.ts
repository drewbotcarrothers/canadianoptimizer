import { batchFooter, batchPost } from './types';

const D = '2027-01-02';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on January 2, 2027. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with your financial institution or the Financial Consumer Agency of Canada, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
Losing work hours, facing a medical expense or seeing several bills rise at once can make regular debt payments unaffordable. A clear proposal gives the creditor something specific to respond to. This guide is part of our <a href="/category/budgeting-saving/debt-payoff/">debt payoff and credit repair hub</a>.
</div>

<p>In Canada in 2027, you can contact creditors directly to ask for a lower interest rate, a longer repayment period, a temporary payment arrangement or consolidation (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/paying-debt.html">FCAC</a>). FCAC advises contacting your financial institution as soon as possible, because earlier contact may leave more options available (<a href="https://www.canada.ca/en/financial-consumer-agency/services/covid-19-managing-financial-health.html">FCAC</a>). Creditors don't have to accept every request.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>Work out an affordable monthly amount before calling.</li>
<li>Compare offers by total cost as well as by the monthly payment.</li>
<li>Ask how the arrangement will be reported to credit bureaus.</li>
<li>Get the agreed terms in writing and keep following them.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: A household cash-flow worksheet that turns a monthly shortfall into a specific payment proposal, followed by a comparison of three illustrated creditor offers.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-can-you-ask-a-creditor-for">What can you ask a creditor for?</a></li>
<li><a href="#how-do-you-prepare-for-a-negotiation-with-creditors">How do you prepare for a negotiation with creditors?</a></li>
<li><a href="#which-creditor-should-you-contact-first">Which creditor should you contact first?</a></li>
<li><a href="#what-should-you-say-when-you-call-a-creditor">What should you say when you call a creditor?</a></li>
<li><a href="#how-do-you-compare-different-offers-from-a-creditor">How do you compare different offers from a creditor?</a></li>
<li><a href="#what-should-you-do-after-reaching-an-agreement">What should you do after reaching an agreement?</a></li>
<li><a href="#what-can-you-do-if-a-creditor-refuses">What can you do if a creditor refuses?</a></li>
<li><a href="#what-should-a-written-payment-proposal-include">What should a written payment proposal include?</a></li>
</ul>
</nav>

<h2 id="what-can-you-ask-a-creditor-for">What can you ask a creditor for?</h2>

<p>You can ask a creditor to reduce interest, extend the repayment period, change a payment date or temporarily reduce payments. <a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/paying-debt.html">FCAC</a> lists three common responses from financial institutions and other companies: a lower interest rate, an extended payment period that reduces the minimum payment, or consolidation into one loan.</p>

<p>A credit card issuer may offer a payment holiday, but interest continues to accumulate during that holiday. It may also temporarily reduce your credit card interest rate, subject to its terms (<a href="https://www.canada.ca/en/financial-consumer-agency/services/covid-19-managing-financial-health.html">FCAC</a>). If mortgage payments are the problem, the lender may have separate relief options, and changing the mortgage contract may involve fees.</p>

<p>In some cases, you may propose settling a debt for less than the full balance. Creditors aren't required to agree to a reduced settlement (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-settlement-company.html">FCAC</a>). A request to make payments manageable while repaying the full amount is a different proposal, so be clear about which one you're making.</p>

<table>
<caption>Common requests and the questions each one raises</caption>
<thead><tr><th>Request</th><th>When it may help</th><th>Question to ask before accepting</th></tr></thead>
<tbody>
<tr><td>Lower interest rate</td><td>You can pay regularly but balances fall slowly</td><td>How long will the reduced rate last, and what rate applies afterward?</td></tr>
<tr><td>Extended repayment period</td><td>Monthly payment is too high</td><td>How much total interest will the longer term add?</td></tr>
<tr><td>Changed due date</td><td>Payment arrives before payday</td><td>Will the change affect interest or the timing of the first payment?</td></tr>
<tr><td>Payment holiday or deferral</td><td>Income loss is temporary</td><td>Does interest continue, and how are missed amounts repaid?</td></tr>
<tr><td>Partial payment plan for arrears</td><td>You're already behind</td><td>When must the overdue amount be fully caught up?</td></tr>
<tr><td>Consolidation</td><td>Several high-interest debts could be combined</td><td>What fees apply, and is the new loan secured?</td></tr>
<tr><td>Lump-sum settlement</td><td>You have funds available and can't repay in full</td><td>Will the creditor confirm in writing that the debt is fully satisfied?</td></tr>
</tbody>
</table>

<h2 id="how-do-you-prepare-for-a-negotiation-with-creditors">How do you prepare for a negotiation with creditors?</h2>

<p>Prepare by listing your debts and building a budget that shows how much you can realistically pay. FCAC recommends recording each debt's balance, minimum payment and interest rate, then comparing monthly income with expenses (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/paying-debt.html">FCAC</a>).</p>

<p>Gather recent statements, the original agreements if you have them, and any notices about missed payments. Check your credit report for debts or amounts you don't recognize (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/check-errors.html">FCAC</a>). If you dispute an amount, separate that dispute from your request for payment relief.</p>

<div class="example-box">
<strong>Example: Illustrated household budget after reduced work hours</strong>
<p>Suppose a household's monthly take-home income falls from $4,200 to $3,300. Essential living expenses are $2,850, and minimum debt payments total $650.</p>
<div class="example-calculation"><div class="line"><span>Income before the reduction, less essential expenses</span><span>$1,350</span></div>
<div class="line"><span>Income after the reduction, less essential expenses</span><span>$450</span></div>
<div class="line"><span>Minimum debt payments</span><span>$650</span></div>
<div class="line"><span>Monthly shortfall after the reduction</span><span>$200</span></div></div>
</div>

<p>The household needs either more income, lower essential expenses or a reduction of at least $200 in monthly debt payments. Suppose it cuts $50 from a flexible expense, leaving a $150 gap. If it reserves another $25 for unexpected costs, it would ask creditors to reduce combined payments by $175, to $475. This gives each call a specific target.</p>

<p>Decide which expenses must come first. Housing, utilities, food and transportation needed for work usually deserve immediate attention. If a debt is secured by your home or car, ask what happens to that asset if payments are missed. FCAC notes that a lender can seize a vehicle after missed title loan payments, for example (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/title-loans.html">FCAC</a>).</p>

<h2 id="which-creditor-should-you-contact-first">Which creditor should you contact first?</h2>

<p>Contact the creditors whose payments are due soonest or whose debts have the most serious consequences first. If you've received a notice that a creditor will send your debt to a collection agency, FCAC advises contacting that creditor immediately, because you may still be able to arrange another payment plan (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/collection-agency.html">FCAC</a>).</p>

<p>If you owe money to the same bank where you keep your chequing account, mention that account during the conversation. A financial institution may use its right of offset to take money from your account to recover an unpaid debt, sometimes without advance notice (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/right-of-offset.html">FCAC</a>). FCAC recommends contacting the institution quickly if you're short on funds, since it may arrange a payment plan.</p>

<p>Different debts have different processes:</p>

<ul>
<li><strong>Tax debt:</strong> The Canada Revenue Agency has its own payment arrangements; see <a href="/blog/cra-payment-arrangement-tax-debt-canada/">CRA payment arrangements</a>.</li>
<li><strong>Student loans:</strong> Government student loans have repayment assistance programs; see <a href="/blog/canada-student-loan-repayment/">Canada student loan repayment</a>.</li>
<li><strong>Family and friends:</strong> Agree on a written schedule and stick to it (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/paying-debt.html">FCAC</a>).</li>
<li><strong>Collection agencies:</strong> Verify the debt and the collector before discussing payment (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/collection-agency.html">FCAC</a>).</li>
</ul>

<h2 id="what-should-you-say-when-you-call-a-creditor">What should you say when you call a creditor?</h2>

<p>Explain briefly what changed, state what you can pay and ask what options are available. You don't need to share more personal detail than necessary to explain the situation. Use the phone number on your statement or the institution's official website.</p>

<p>A sample opening could be: "My work hours were reduced last month, and my income is now lower. I want to keep paying this account, but I can afford a payment of the amount I'm proposing for the next three months. What hardship options or interest reductions are available?"</p>

<p>Then ask follow-up questions:</p>

<ol>
<li>Will interest continue to accrue during the arrangement, and at what rate?</li>
<li>Are there any fees to set up or end the arrangement?</li>
<li>Will the account be frozen or closed, and will automatic payments change?</li>
<li>How will the arrangement appear on my credit report?</li>
<li>What happens if I miss a payment under the new arrangement?</li>
<li>What happens when the temporary period ends?</li>
<li>Can you send the terms in writing before the arrangement starts?</li>
</ol>

<p>Write down the date, the representative's name or identification number, and any reference number. If the first representative can't help, ask whether there's a hardship or financial assistance department.</p>

<h2 id="how-do-you-compare-different-offers-from-a-creditor">How do you compare different offers from a creditor?</h2>

<p>Compare offers by adding up all payments and fees over the expected repayment period, while checking that each monthly payment fits your budget. FCAC warns that extending payments reduces the minimum payment but increases the total interest paid (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/paying-debt.html">FCAC</a>).</p>

<div class="example-box">
<strong>Example: Illustrated offers on a $3,000 balance</strong>
<p>Suppose a creditor offers three simplified arrangements. To keep the comparison easy to follow, assume simple interest on the full initial balance for the stated period and no new charges. Actual lenders usually calculate interest on declining balances.</p>
<div class="example-calculation"><div class="line"><span>Offer A: twelve months at 24%, simple interest</span><span>$720</span></div>
<div class="line"><span>Offer A total</span><span>$3,720</span></div>
<div class="line"><span>Offer B: twelve months at a reduced 12%, simple interest</span><span>$360</span></div>
<div class="line"><span>Offer B total</span><span>$3,360</span></div>
<div class="line"><span>Offer C: thirty-six months at 12%, simple interest</span><span>$1,080</span></div>
<div class="line"><span>Offer C total</span><span>$4,320 including an illustrated $240 fee</span></div></div>
</div>

<table>
<caption>Illustrated monthly cost of the three offers</caption>
<thead><tr><th>Offer</th><th>Term</th><th>Total cost</th><th>Average monthly payment</th></tr></thead>
<tbody>
<tr><td>A: current rate</td><td>12 months</td><td>$3,720</td><td>$310</td></tr>
<tr><td>B: reduced rate</td><td>12 months</td><td>$3,360</td><td>$280</td></tr>
<tr><td>C: reduced rate, extended term</td><td>36 months</td><td>$4,320</td><td>$120</td></tr>
</tbody>
</table>

<p>Offer C is the easiest to fit into a tight monthly budget, but it costs $960 more than Offer B in this illustration. If your budget only allows $120, Offer C may still be preferable to missing payments. Ask whether you can pay extra later without penalty; some lenders allow early repayment and others charge a fee (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/personal-loans.html">FCAC</a>).</p>

<h2 id="what-should-you-do-after-reaching-an-agreement">What should you do after reaching an agreement?</h2>

<p>After reaching an agreement, get written confirmation, update your payment schedule and save proof of every payment. Check that the written terms match what you discussed, including the start date, end date, interest rate and fees.</p>

<p>If the creditor will collect payments by pre-authorized debit, confirm the amount and date before cancelling an old payment arrangement. A duplicate or a gap can occur when payment instructions change. See <a href="/blog/pre-authorized-debits-canada/">pre-authorized debits in Canada</a>.</p>

<p>Set a reminder before a temporary arrangement ends. If your income still hasn't recovered, contact the creditor again before the regular payment resumes. Review your credit reports afterward, and dispute any information that is inaccurate (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/check-errors.html">FCAC</a>). FCAC says information about late or unpaid credit cards and loans can remain on a credit report for up to 6 years (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/information-credit-report.html">FCAC</a>).</p>

<h2 id="what-can-you-do-if-a-creditor-refuses">What can you do if a creditor refuses?</h2>

<p>If a creditor refuses, ask whether another option exists, make a smaller counterproposal if possible and continue paying what you can while seeking further help. Don't stop communicating because the first request was declined.</p>

<p>A credit counselling agency can review your budget and may set up a debt management plan. FCAC says talking to a credit counsellor doesn't affect your credit score, and no reputable agency charges for the first meeting (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-help.html">FCAC</a>). See <a href="/blog/debt-management-plan-canada/">debt management plans in Canada</a>.</p>

<p>If your debts can't be repaid even with concessions, a licensed insolvency trustee can explain consumer proposals and bankruptcy (<a href="https://www.canada.ca/en/financial-consumer-agency/services/covid-19-managing-financial-health.html">FCAC</a>). Be cautious about companies that promise guaranteed reductions; <a href="/blog/debt-settlement-companies-canada/">debt settlement companies</a> explains the risks. If you receive court documents, get legal advice promptly rather than assuming an ongoing negotiation pauses the case.</p>

<p>Once your payments are manageable again, use the <a href="/blog/debt-snowball-vs-avalanche-canada/">snowball or avalanche method</a> to decide where extra payments should go.</p>

<h2 id="what-should-a-written-payment-proposal-include">What should a written payment proposal include?</h2>

<p>A written payment proposal should identify the account, explain the temporary or ongoing change in your finances, state the amount and frequency you can pay, and say when payments would start. Send it through the creditor's secure messaging system or another method that gives you a record.</p>

<p>For example, a proposal could read: "Due to a reduction in work hours beginning this month, the household can pay this account an amount of $150 on the fifteenth of each month for three months, starting next month. Please confirm whether this arrangement is acceptable, whether interest and fees will continue, and how the account will be reported. After three months, the household will review its income and contact you before the arrangement ends." Replace the illustrated amount and timing with your own figures.</p>

<p>If you're proposing a lump-sum settlement, state where the payment will come from only as far as needed, and don't send the money until the creditor accepts in writing. Keep enough money for essential expenses rather than offering your entire bank balance. If the creditor counteroffers, update your budget before accepting and save both versions of the proposal.</p>

<h2>Frequently asked questions</h2>

<h3>Can creditors refuse to negotiate?</h3>

<p>Yes. Creditors may offer arrangements, but they aren't obliged to accept your proposal. Ask about other available options and consider contacting a credit counsellor.</p>

<h3>Should you negotiate before or after missing a payment?</h3>

<p>Before, if possible. FCAC says a financial institution may have more options if it understands your situation earlier (<a href="https://www.canada.ca/en/financial-consumer-agency/services/covid-19-managing-financial-health.html">FCAC</a>). If you've already missed a payment, read <a href="/blog/missed-credit-card-payment-canada/">what to do after a missed credit card payment</a> and contact the creditor promptly.</p>

<h3>Does asking for a lower interest rate hurt your credit?</h3>

<p>Asking itself is not a missed payment. The effect depends on the arrangement and how the creditor reports it, so ask about credit reporting before agreeing.</p>

<h3>Can you negotiate with a collection agency?</h3>

<p>Yes, you can explain your situation and offer another repayment method, such as monthly payments. FCAC advises following up in writing, avoiding cash payments and getting receipts (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/collection-agency.html">FCAC</a>).</p>

<h3>Is a payment holiday a good idea?</h3>

<p>A payment holiday can help during a short-term problem, but interest on a credit card continues during the holiday (<a href="https://www.canada.ca/en/financial-consumer-agency/services/covid-19-managing-financial-health.html">FCAC</a>). Ask for the total cost and confirm when payments restart.</p>

<h3>Should you pay someone to negotiate for you?</h3>

<p>You can start by negotiating yourself at no charge or speaking with a credit counsellor. If you consider a paid service, compare its fees and risks, and don't sign under pressure.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/paying-debt.html">FCAC: Paying back your debt</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/covid-19-managing-financial-health.html">FCAC: Managing your money in challenging times</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-settlement-company.html">FCAC: Using a debt settlement company</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/check-errors.html">FCAC: Checking your credit report for errors and fraud</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/title-loans.html">FCAC: Title loans</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/collection-agency.html">FCAC: Dealing with a debt collector</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/right-of-offset.html">FCAC: When a financial institution can withdraw money from your account (Right of offset)</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/personal-loans.html">FCAC: Personal loans</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/information-credit-report.html">FCAC: How long information stays on your credit report</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-help.html">FCAC: Getting help from a credit counsellor</a>, reviewed January 2, 2027</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/missed-credit-card-payment-canada/">Missed Credit Card Payment in Canada: What Happens and What to Do</a></li>
<li><a href="/blog/debt-management-plan-canada/">Debt Management Plans in Canada: How Credit Counselling Works</a></li>
<li><a href="/blog/cra-payment-arrangement-tax-debt-canada/">Can't Pay Your Tax Bill? CRA Payment Arrangements Explained</a></li>
<li><a href="/blog/payday-loans-canada/">Payday Loans in Canada: Maximum Fees, Risks and Alternatives</a></li>
<li><a href="/blog/rent-to-own-canada/">Rent-to-Own in Canada: Total Costs, Returns and Alternatives</a></li>
</ul>

<div class="cta-section">
<p><strong>Getting ready to rebuild your savings?</strong></p>
<p>The Canadian Investing Guide explains how to start investing in Canada, including TFSAs, RRSPs, ETFs and choosing a brokerage. $29 CAD.</p>
<a href="/ebooks/investing-guide/" class="cta-button">Get The Canadian Investing Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const negotiatingWithCreditorsCanadaPost = batchPost({
  date: D,
  category: "Budgeting & Saving",
  categorySlug: "budgeting-saving",
  subcategory: "debt-payoff",
  slug: "negotiating-with-creditors-canada",
  title: "How to Negotiate with Creditors in Canada if You Can't Pay",
  excerpt: "If you can't keep up with debt payments, contact creditors before payments are missed. Learn what to request, how to prepare a realistic offer and how to compare the arrangements they propose.",
  content,
});
