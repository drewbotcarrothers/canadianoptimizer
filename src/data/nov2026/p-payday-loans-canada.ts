import { batchFooter, batchPost } from './types';

const D = '2027-01-02';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on January 2, 2027. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with your financial institution or the Financial Consumer Agency of Canada, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
An urgent car repair or a bill due before payday can make a quick loan seem like the only option. Before signing, calculate what will remain from your next paycheque. This guide is part of our <a href="/category/budgeting-saving/debt-payoff/">debt payoff and credit repair hub</a>.
</div>

<p>In Canadian provinces that regulate payday loans, the maximum cost of borrowing in 2027 is $14 for each $100 borrowed, and payday loans may be up to $1,500 with up to 62 days to repay (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). The loan is normally repaid from your next paycheque, which can leave too little for other expenses.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>Check that the lender is licensed with your province or territory.</li>
<li>The provinces regulate payday lending separately; the territories don't have specific payday loan rules.</li>
<li>Ask billers for more time or compare lower-cost credit before taking a payday loan.</li>
<li>If you can't repay, contact the lender early and seek help from a credit counsellor.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: A two-paycheque cash flow illustration showing how repaying a payday loan can create a second shortfall, alongside a cost table for several loan amounts.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-is-a-payday-loan">What is a payday loan?</a></li>
<li><a href="#how-much-does-a-payday-loan-cost-in-canada">How much does a payday loan cost in Canada?</a></li>
<li><a href="#how-can-a-payday-loan-affect-the-following-month">How can a payday loan affect the following month?</a></li>
<li><a href="#what-happens-when-you-apply-for-a-payday-loan">What happens when you apply for a payday loan?</a></li>
<li><a href="#what-are-cheaper-alternatives-to-a-payday-loan">What are cheaper alternatives to a payday loan?</a></li>
<li><a href="#what-happens-if-you-can-t-repay-a-payday-loan">What happens if you can't repay a payday loan?</a></li>
<li><a href="#how-do-you-get-out-of-a-payday-loan-cycle">How do you get out of a payday loan cycle?</a></li>
<li><a href="#how-can-you-reduce-the-amount-you-need-to-borrow">How can you reduce the amount you need to borrow?</a></li>
</ul>
</nav>

<h2 id="what-is-a-payday-loan">What is a payday loan?</h2>

<p>A payday loan is a short-term, high-cost loan that you repay when you receive your next paycheque. <a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a> says you may borrow up to $1,500 and have up to 62 days to repay. Some lenders don't check your credit, and if you pay on time the cost is usually a flat fee rather than interest.</p>

<p>Payday loans are offered in stores and online by private companies. Each province sets its own rules, and FCAC notes that the territories don't have specific rules for payday loans (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). Lenders must be licensed to issue these loans, so check with your provincial or territorial consumer affairs office before dealing with one. Be especially careful with online lenders outside Canada, where resolving a problem may be difficult.</p>

<h2 id="how-much-does-a-payday-loan-cost-in-canada">How much does a payday loan cost in Canada?</h2>

<p>In Alberta, British Columbia, Manitoba, New Brunswick, Newfoundland and Labrador, Nova Scotia, Ontario, Prince Edward Island and Saskatchewan, the maximum cost is $14 per $100 borrowed (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). In those regulated provinces, a lender may also charge a one-time $20 fee for a dishonoured cheque (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>).</p>

<p>Elsewhere, FCAC says the maximum cost of borrowing equals the criminal interest rate of 35%, which works out to approximately $1.35 per $100 for a two-week loan (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). Provincial rules can be more detailed than this summary, so confirm the rules where you live through your consumer affairs office.</p>

<table>
<caption>Illustrated payday loan costs at $14 per $100</caption>
<thead><tr><th>Amount borrowed</th><th>Fee</th><th>Total repayment on time</th><th>Fee as a share of an illustrated $1,800 paycheque</th></tr></thead>
<tbody>
<tr><td>$100</td><td>$14</td><td>$114</td><td>0.78%</td></tr>
<tr><td>$300</td><td>$42</td><td>$342</td><td>2.33%</td></tr>
<tr><td>$500</td><td>$70</td><td>$570</td><td>3.89%</td></tr>
<tr><td>$1,000</td><td>$140</td><td>$1,140</td><td>7.78%</td></tr>
<tr><td>$1,500</td><td>$210</td><td>$1,710</td><td>11.67%</td></tr>
</tbody>
</table>

<p>The fee is only part of the burden on payday. Repayment includes the entire amount borrowed, so the $500 loan removes $570 from the next paycheque. FCAC's own illustration says a $300 payday loan for 14 days costing $42 is approximately equivalent to an annual interest rate of 365% (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>).</p>

<h2 id="how-can-a-payday-loan-affect-the-following-month">How can a payday loan affect the following month?</h2>

<p>A payday loan moves money forward from your next paycheque, so unless your spending falls or your income rises, the next pay period starts with less money. That can create another shortfall.</p>

<div class="example-box">
<strong>Example: Illustrated two-paycheque budget</strong>
<p>Suppose you need $500 for an urgent repair and take a payday loan costing $70. Your next paycheque is $1,800, and your regular expenses until the following paycheque are $1,650.</p>
<div class="example-calculation"><div class="line"><span>Paycheque after repaying the loan</span><span>$1,230</span></div>
<div class="line"><span>Shortfall before the following paycheque</span><span>$420</span></div>
<div class="line"><span>Another illustrated payday loan to cover that shortfall, rounded up</span><span>$420</span></div>
<div class="line"><span>Fee on the second loan</span><span>$58.80</span></div>
<div class="line"><span>Combined fees on both loans</span><span>$128.80</span></div></div>
</div>

<p>The original repair was a one-time expense, but paying for it this way creates a gap in the next budget period. If you can spread the repair cost over several paycheques, delay another expense or get a cheaper form of credit, the second shortfall may be avoided. In most provinces, payday lenders can't extend or roll over a payday loan by pushing back the due date and charging a new fee (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). Taking a separate new loan can still leave you paying repeated fees.</p>

<h2 id="what-happens-when-you-apply-for-a-payday-loan">What happens when you apply for a payday loan?</h2>

<p>The lender generally asks for proof of regular income, a bank account and a permanent address. It may also require a pre-authorized debit form or a post-dated cheque for the full repayment (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>).</p>

<p>The lender usually deposits the money or gives you cash. Some issue a prepaid card, which may have activation and usage fees (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>); see <a href="/blog/prepaid-cards-canada/">prepaid cards in Canada</a>. Provincial laws prevent payday lenders from asking you to sign a form transferring your wages directly to them.</p>

<p>Before signing, read the agreement and confirm:</p>

<ul>
<li>the amount you will actually receive;</li>
<li>every fee, including any fee for receiving the money in a particular way;</li>
<li>the payment schedule and due date;</li>
<li>what happens if a payment fails;</li>
<li>any cancellation rights that apply in your province.</li>
</ul>

<p>Provincial rules determine what the agreement must contain. The agreement typically lists the amount borrowed, fees, payment schedule and due date (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). Keep a copy and ask about anything unclear before accepting the funds.</p>

<h2 id="what-are-cheaper-alternatives-to-a-payday-loan">What are cheaper alternatives to a payday loan?</h2>

<p>Cheaper alternatives include asking for more time to pay the bill, requesting a pay advance, borrowing from family or using existing credit from a financial institution. FCAC also mentions cashing in vacation days as a possible way to handle a financial emergency (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>).</p>

<p>FCAC compares a $300 loan over 14 days under specific illustrative assumptions (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). Its figures are $5.92 for a line of credit, $7.42 for overdraft protection, $7.65 for a credit card cash advance and $42.00 for a payday loan (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). Your actual costs depend on your agreements, and some of these options require that you already have the credit available.</p>

<table>
<caption>Questions to ask about each alternative</caption>
<thead><tr><th>Alternative</th><th>What to ask or check</th></tr></thead>
<tbody>
<tr><td>Delay or split the bill</td><td>Will the company waive late fees, and can the payment be divided into instalments?</td></tr>
<tr><td>Employer pay advance</td><td>Is an advance available, and how will it be deducted from future pay?</td></tr>
<tr><td>Family or friend</td><td>Can both sides agree in writing on the amount and repayment date?</td></tr>
<tr><td>Overdraft protection</td><td>What fee and interest apply, and will the next deposit clear the balance?</td></tr>
<tr><td>Line of credit</td><td>Is there room within the limit, and what is the current rate?</td></tr>
<tr><td>Credit card cash advance</td><td>What cash advance fee applies, knowing interest starts immediately?</td></tr>
<tr><td>Sell or repair differently</td><td>Can the expense be reduced, or can an unused item be sold quickly?</td></tr>
</tbody>
</table>

<p>If you borrow from someone you know, FCAC suggests a written agreement setting out the amount and payment schedule (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/paying-debt.html">FCAC</a>). For bank options, compare <a href="/blog/bank-overdraft-canada/">overdraft protection</a>, <a href="/blog/personal-line-of-credit-canada/">personal lines of credit</a> and <a href="/blog/credit-card-cash-advances-canada/">credit card cash advances</a>.</p>

<p>Some alternatives carry their own serious risks. A title loan uses your vehicle as security, and the lender may seize the vehicle if you don't repay (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/title-loans.html">FCAC</a>). Replacing one high-cost loan with another doesn't necessarily improve your situation.</p>

<h2 id="what-happens-if-you-can-t-repay-a-payday-loan">What happens if you can't repay a payday loan?</h2>

<p>If you can't repay on time, the lender may charge additional interest or fees, your bank may charge a non-sufficient funds fee, and the debt may be sent to collections. A lender or collector may also sue to recover the debt (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>).</p>

<p>For personal deposit accounts at federally regulated banks and credit unions, NSF fees are limited to $10, and other restrictions apply (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts/chequing-accounts.html">FCAC</a>). The lender's own charges are separate.</p>

<p>Contact the lender before the due date and explain what you can pay. Ask for any revised arrangement in writing, and check how it changes the pre-authorized debit. If several withdrawals are scheduled, list them by date so you know which bills are at risk.</p>

<p>You can cancel a pre-authorized debit by notifying the biller in writing, but doing so doesn't cancel the debt (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/preauthorized-debit.html">FCAC</a>). If you stop the debit, arrange another way to pay. See <a href="/blog/pre-authorized-debits-canada/">pre-authorized debits</a> for the cancellation process.</p>

<p>If a collector contacts you, provincial laws govern collection practices. Read <a href="/blog/debt-collection-rules-canada/">debt collection rules in Canada</a>, and don't ignore court documents.</p>

<h2 id="how-do-you-get-out-of-a-payday-loan-cycle">How do you get out of a payday loan cycle?</h2>

<p>Start by making a complete list of loans and other debts, then work out a budget that shows whether your income covers essential expenses. FCAC recommends contacting creditors, who may offer lower rates, extended payments or consolidation (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/paying-debt.html">FCAC</a>).</p>

<p>If the payday loan is one of several debts, include its due date in your repayment plan. The <a href="/blog/debt-snowball-vs-avalanche-canada/">debt snowball and avalanche guide</a> explains how to choose an order for extra payments. A payday loan due within days may need immediate attention even if another debt has a larger balance.</p>

<p>Qualified help is available from accredited credit counsellors, licensed insolvency trustees and insolvency lawyers. FCAC says this help is confidential and often free (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). Speaking with a credit counsellor doesn't itself affect your credit score (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-help.html">FCAC</a>). Be wary of anyone who guarantees to eliminate your debt quickly.</p>

<h3>How can you prepare for the next unexpected expense?</h3>

<p>Set up a small recurring transfer to a separate savings account after each paycheque. Even a modest reserve can cover part of an expense and reduce how much you need to borrow. FCAC recommends building an emergency fund when possible to reduce reliance on new debt (<a href="https://www.canada.ca/en/financial-consumer-agency/services/covid-19-managing-financial-health.html">FCAC</a>). The <a href="/blog/emergency-fund-calculator-canada/">emergency fund calculator guide</a> can help you set a target.</p>

<h2 id="how-can-you-reduce-the-amount-you-need-to-borrow">How can you reduce the amount you need to borrow?</h2>

<p>Reduce the amount you need to borrow by separating the urgent part of an expense from the parts that can wait. FCAC advises considering all options before borrowing and borrowing only the amount you need (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/limiting-debt.html">FCAC</a>). Ask a repair shop, utility or other provider for an itemized bill and whether a deposit would secure the essential service while you pay the rest later.</p>

<p>Suppose an illustrated bill is $650, and the provider agrees to accept $250 now and the remaining $400 over the next two months without a late fee. If you have $100 available, you would need to borrow only $150 for the first payment. At $14 per $100, the illustrated payday fee on $150 would be $21, compared with $91 if you borrowed the entire bill (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). Get the provider's agreement to waive late fees in writing.</p>

<p>You can also review the next few days of spending for purchases that can be postponed. FCAC suggests reviewing phone, internet and streaming services and cancelling services you don't use as a way to reduce expenses (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/limiting-debt.html">FCAC</a>). Those changes may not produce enough cash immediately, but they can free money in the next budget period and help prevent another loan.</p>

<h2>Frequently asked questions</h2>

<h3>Are payday loans legal in Canada?</h3>

<p>Yes, payday lending is permitted under provincial rules, and lenders must be licensed. Check the lender's licence with your provincial or territorial consumer affairs office (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>).</p>

<h3>What is the maximum payday loan in Canada?</h3>

<p>FCAC describes payday loans as borrowing of up to $1,500, with up to 62 days to pay back (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). The amount a particular lender offers may be lower.</p>

<h3>Do payday loans require a credit check?</h3>

<p>Some payday lenders may approve a loan without a credit check (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). Failing to repay can still lead to collection activity that appears on your credit report.</p>

<h3>Can a payday lender take money directly from your wages?</h3>

<p>Provincial laws prevent payday lenders from requiring you to sign a form that transfers your wages directly to them (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). They may, however, collect repayment through a pre-authorized debit you agreed to.</p>

<h3>Can you repay a payday loan early?</h3>

<p>Check your agreement and provincial rules to see how early repayment works and whether it reduces the fee. Ask the lender for a written payout amount before sending the money.</p>

<h3>Where can you complain about a payday lender?</h3>

<p>Contact your provincial or territorial consumer affairs office, which handles payday lending rules and licensing (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>). Keep the loan agreement, receipts and records of communications.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC: Payday loans</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/paying-debt.html">FCAC: Paying back your debt</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/title-loans.html">FCAC: Title loans</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts/chequing-accounts.html">FCAC: Chequing accounts</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/preauthorized-debit.html">FCAC: Pre-authorized debits (PAD)</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-help.html">FCAC: Getting help from a credit counsellor</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/covid-19-managing-financial-health.html">FCAC: Managing your money in challenging times</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/limiting-debt.html">FCAC: Limiting future debt</a>, reviewed January 2, 2027</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/credit-card-cash-advances-canada/">Credit Card Cash Advances in Canada: Fees, Interest and Alternatives</a></li>
<li><a href="/blog/emergency-fund-calculator-canada/">Emergency Fund Calculator for Canadians, With EI Built In</a></li>
<li><a href="/blog/debt-collection-rules-canada/">Debt Collection Rules in Canada: What Collectors Can and Can't Do</a></li>
<li><a href="/blog/debt-settlement-companies-canada/">Debt Settlement Companies in Canada: Fees, Risks and Alternatives</a></li>
<li><a href="/blog/rent-to-own-canada/">Rent-to-Own in Canada: Total Costs, Returns and Alternatives</a></li>
<li><a href="/blog/negotiating-with-creditors-canada/">How to Negotiate with Creditors in Canada if You Can't Pay</a></li>
</ul>

<div class="cta-section">
<p><strong>Want to start building savings for unexpected expenses?</strong></p>
<p>The Canadian Investing Guide explains how to start investing in Canada, including TFSAs, RRSPs, ETFs and choosing a brokerage. $29 CAD.</p>
<a href="/ebooks/investing-guide/" class="cta-button">Get The Canadian Investing Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const paydayLoansCanadaPost = batchPost({
  date: D,
  category: "Budgeting & Saving",
  categorySlug: "budgeting-saving",
  subcategory: "debt-payoff",
  slug: "payday-loans-canada",
  title: "Payday Loans in Canada: Maximum Fees, Risks and Alternatives",
  excerpt: "Canadian payday loans can cost up to $14 per $100 borrowed in provinces that regulate them. See how fees affect your next paycheque and which alternatives to try first.",
  content,
});
