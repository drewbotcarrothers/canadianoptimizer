import { batchFooter, batchPost } from './types';

const D = '2027-01-01';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on January 1, 2027. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with your financial institution, credit bureau or the Financial Consumer Agency of Canada, and consult a qualified professional, such as an accredited credit counsellor or a licensed insolvency trustee, about your own situation.";

const content = `<div class="container">

<div class="hook">
Most people know that taking cash from an ATM with a credit card is expensive. Fewer realize that sending a wire transfer, buying a money order or using a cheque mailed by the card issuer may be treated the same way. This guide in our <a href="/category/credit-cards/balance-transfer-low-interest/">balance transfer and low-interest cards hub</a> explains the costs that apply to Canadian credit cards in 2027.
</div>

<p>A credit card cash advance in Canada has no interest-free grace period: interest starts on the day you receive the money, usually at a higher rate than purchases. The issuer may also charge a transaction fee. Repay an advance as soon as possible, or use a cheaper form of borrowing if one is available.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>Cash advances and cash-like transactions start accumulating interest immediately.</li>
<li>Some transfers, money orders, travellers' cheques and gaming transactions may be treated like cash advances.</li>
<li>Federally regulated issuers need your express consent before providing credit card cheques.</li>
<li>Paying only the minimum may leave the expensive cash advance balance outstanding longer.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: A side-by-side cost calculation for an illustrated $500 need across a cash advance, a line of credit and waiting for payday, showing how fees dominate the cost of short borrowing.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-is-a-credit-card-cash-advance">What is a credit card cash advance?</a></li>
<li><a href="#which-transactions-are-treated-like-cash-advances">Which transactions are treated like cash advances?</a></li>
<li><a href="#how-much-does-a-cash-advance-fee-cost">How much does a cash advance fee cost?</a></li>
<li><a href="#how-much-does-a-cash-advance-cost-compared-with-other-options">How much does a cash advance cost compared with other options?</a></li>
<li><a href="#how-do-credit-card-cheques-work">How do credit card cheques work?</a></li>
<li><a href="#how-are-payments-applied-when-you-have-a-cash-advance">How are payments applied when you have a cash advance?</a></li>
<li><a href="#what-should-you-do-if-you-ve-already-taken-a-cash-advance">What should you do if you've already taken a cash advance?</a></li>
<li><a href="#what-are-cheaper-alternatives-to-a-cash-advance">What are cheaper alternatives to a cash advance?</a></li>
<li><a href="#when-should-you-get-professional-help">When should you get professional help?</a></li>
</ul>
</nav>

<h2 id="what-is-a-credit-card-cash-advance">What is a credit card cash advance?</h2>

<p>A credit card cash advance is money you borrow by taking cash against your credit card, either at an ATM or from a financial institution. The <a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">Financial Consumer Agency of Canada (FCAC)</a> says there is no interest-free grace period for cash advances: you pay interest from the date you get the advance until you repay it in full.</p>

<p>The cash advance rate is usually higher than the rate for regular purchases. FCAC gives an illustration in which regular purchases may be charged 19% while cash advances may be charged 22% (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>). Those figures are examples, not a universal rate; your own agreement and statement must show the rates that apply to your card.</p>

<h2 id="which-transactions-are-treated-like-cash-advances">Which transactions are treated like cash advances?</h2>

<p>Financial institutions often treat wire transfers, money orders, travellers' cheques and gaming transactions like cash advances. FCAC lists electronic wire transfers between financial institutions, money orders, travellers' cheques, and gaming transactions such as placing bets, buying casino chips and buying lottery tickets (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>).</p>

<p>A cash-like transaction also accrues interest from the day it's made, usually at a higher rate than purchases, and may carry a fee (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>). This is the category most likely to surprise someone who pays their card in full every month. A person can pay the statement balance on time and still owe interest on a cash-like transaction.</p>

<p>Before using a credit card to move money or pay someone directly, check your credit agreement or ask the issuer. Useful questions include:</p>

<ul>
<li>Will this transaction be coded as a purchase, a cash advance or a cash-like transaction?</li>
<li>What fee applies, and is there a minimum or maximum fee?</li>
<li>Is there a separate cash advance limit within my overall credit limit?</li>
<li>Will this transaction affect the grace period on my other purchases?</li>
</ul>

<p>Some third-party services let you pay taxes or bills by credit card. Those services have their own fees, and the way the transaction is coded can matter. See <a href="/blog/paying-taxes-and-bills-with-credit-card-canada/">paying CRA taxes and bills with a credit card</a>.</p>

<h2 id="how-much-does-a-cash-advance-fee-cost">How much does a cash advance fee cost?</h2>

<p>A cash advance fee depends on your card agreement. FCAC says the fee may be a fixed amount, a percentage of the advance, or a fixed amount plus a percentage, and some institutions set minimum and maximum fees (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>).</p>

<p>Outside Canada, the fee is typically higher, and a foreign currency conversion charge may also apply. Interest still runs from the day you take out the money until repayment (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>). If you're travelling, compare the cost with using a debit card or another payment method, and check <a href="/blog/best-no-foreign-transaction-fee-credit-cards-canada/">no foreign transaction fee credit cards</a> if most of your spending abroad is on purchases.</p>

<h2 id="how-much-does-a-cash-advance-cost-compared-with-other-options">How much does a cash advance cost compared with other options?</h2>

<p>A cash advance usually costs more than borrowing through a line of credit because it combines an upfront fee with a higher interest rate. For a short period, the fee can be larger than the interest itself.</p>

<div class="example-box">
<strong>Example: An illustrated need for $500 for 14 or 90 days</strong>
<p>This illustration assumes a cash advance fee of $5 plus 5% of the amount, cash advance interest of 22% (the <a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a> example rate), and a line of credit at an illustrated 10%. Interest is simple interest using the number of days in a non-leap year, 365. Actual fees and rates depend on your agreements.</p>
</div>

<table>
<thead><tr><th>Illustrated option</th><th>Upfront fee</th><th>Interest for 14 days</th><th>Total cost for 14 days</th><th>Total cost for 90 days</th></tr></thead>
<tbody>
<tr><td>Cash advance at 22%</td><td>$30</td><td>$4.22</td><td>$34.22</td><td>$57.12</td></tr>
<tr><td>Line of credit at 10%</td><td>$0</td><td>$1.92</td><td>$1.92</td><td>$12.33</td></tr>
<tr><td>Waiting for payday</td><td>$0</td><td>$0</td><td>$0</td><td>Not applicable</td></tr>
</tbody>
</table>

<p>For the 14-day cash advance, $30 of the $34.22 cost is the fee. Repaying quickly limits interest, but it doesn't recover a fee that has already been charged. A smaller advance can look cheaper, yet a fixed minimum fee makes small advances especially costly relative to the amount borrowed.</p>

<p>If the same $30 fee applied to an illustrated $100 advance, the fee alone would be 30% of the amount borrowed. Check whether your issuer's fee is proportional before deciding how much to withdraw.</p>

<h2 id="how-do-credit-card-cheques-work">How do credit card cheques work?</h2>

<p>Credit card cheques, also called convenience cheques or promotional cheques, let you write a cheque against your credit card account. FCAC says you can use them to make purchases, pay bills or pay other debts, and interest starts from the date you use the cheque (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>).</p>

<p>Federally regulated financial institutions must get your express consent before providing credit card cheques. If you consent verbally, they must send written confirmation no later than the first statement after you consented. Simply using your credit card doesn't count as consent to receive unsolicited cheques (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/using-your-credit-card.html">FCAC credit card rights</a>).</p>

<p>If you don't want these cheques, FCAC recommends cutting them up before throwing them away and asking the issuer to stop sending them (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>). Shredding matters because a stolen cheque could be used to draw on your account.</p>

<p>A promotional cheque may advertise a lower rate for a limited time. Read when the promotional period ends, what rate applies afterward, whether a fee is charged and what happens if you miss a payment. Compare it with a formal <a href="/blog/best-balance-transfer-credit-cards-canada/">balance transfer</a> before using it to move debt.</p>

<h2 id="how-are-payments-applied-when-you-have-a-cash-advance">How are payments applied when you have a cash advance?</h2>

<p>Payments may not go first to your cash advance. FCAC says the minimum payment typically applies to the portion of the balance with the lowest interest rate. Any amount above the minimum typically goes either to the highest-rate portion or proportionally across the entire balance (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/pay-off-credit-card.html">FCAC paying off your credit card</a>).</p>

<p>That means a person who carries both purchases and a cash advance, and pays only the minimum, may continue paying the higher cash advance rate for longer. Paying substantially more than the minimum reduces the expensive portion sooner, depending on the issuer's method.</p>

<div class="example-box">
<strong>Example: An illustrated mixed balance</strong>
<p>Suppose a card has $1,500 in purchases at 19% and a $500 cash advance at 22%. The illustrated minimum payment is $60, and the cardholder pays $260 in total.</p>
</div>

<table>
<thead><tr><th>Illustrated allocation</th><th>Minimum payment</th><th>Extra payment</th><th>Applied to cash advance</th></tr></thead>
<tbody>
<tr><td>Extra amount goes to highest rate</td><td>$60 to purchases</td><td>$200 to cash advance</td><td>$200</td></tr>
<tr><td>Extra amount split proportionally</td><td>$60 to purchases</td><td>$150 to purchases; $50 to cash advance</td><td>$50</td></tr>
</tbody>
</table>

<p>This illustration ignores new interest and uses the opening balances to split the payment. Ask your issuer which method it uses, or look in the credit agreement. Our guide to <a href="/blog/credit-card-minimum-payment-canada/">credit card minimum payments</a> explains more about partial payments.</p>

<h2 id="what-should-you-do-if-you-ve-already-taken-a-cash-advance">What should you do if you've already taken a cash advance?</h2>

<p>Repay as much as possible as early as possible, and stop adding new cash advances. FCAC advises paying off as much of the balance as early as possible when you use cash advances (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>).</p>

<ol>
<li>Check your online account to see the advance, the fee and the applicable rate.</li>
<li>Make a payment now rather than waiting for the statement due date.</li>
<li>If you can, pay the entire card balance, including interest that has accrued since the statement.</li>
<li>Review the next statement to confirm that the advance and interest are cleared.</li>
<li>Consider asking your issuer whether it can reduce or remove your cash advance access if you're trying to avoid repeats.</li>
</ol>

<p>If you pay what appears to be the full statement balance, a small amount of additional cash advance interest may still appear on the following statement because interest continues daily. Ask the issuer for the current payoff amount.</p>

<h2 id="what-are-cheaper-alternatives-to-a-cash-advance">What are cheaper alternatives to a cash advance?</h2>

<p>Cheaper alternatives include emergency savings, a personal line of credit, a personal loan, or arranging more time with the person or company you owe. FCAC specifically suggests considering a personal loan or line of credit before taking a cash advance (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>).</p>

<table>
<thead><tr><th>Situation</th><th>Alternative to consider</th><th>Point to check</th></tr></thead>
<tbody>
<tr><td>Bill due before payday</td><td>Ask the biller for a later date or payment plan</td><td>Whether late fees apply</td></tr>
<tr><td>Planned purchase</td><td>Use the card as a purchase or use debit</td><td>Whether you can repay the purchase in full</td></tr>
<tr><td>Existing approved credit</td><td>Personal line of credit</td><td>Interest rate, fees and repayment terms</td></tr>
<tr><td>Larger, longer-term need</td><td>Personal loan</td><td>Total cost over the full term</td></tr>
<tr><td>Unexpected expense</td><td>Emergency savings</td><td>Replenish savings afterward</td></tr>
<tr><td>Need cash while travelling</td><td>Debit card withdrawal from your bank's partner ATM</td><td>ATM and foreign exchange fees</td></tr>
</tbody>
</table>

<p>A <a href="/blog/personal-line-of-credit-canada/">personal line of credit</a> generally needs to be arranged before the emergency, because approval can take time. If you're regularly short of cash, FCAC lists taking cash advances as a warning sign of overspending (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/use-credit-responsibly.html">FCAC</a>). Building even a small reserve through an <a href="/blog/emergency-fund-calculator-canada/">emergency fund</a> can reduce the need to borrow.</p>

<div class="warning-box"><p><strong>Common mistakes:</strong> Don't use a cash advance from one card to make the minimum payment on another without a plan to repay both. The fees and immediate interest add to the total debt, and the underlying shortfall remains.</p></div>

<h2 id="when-should-you-get-professional-help">When should you get professional help?</h2>

<p>Get professional help if you rely on cash advances for regular expenses such as rent, food or other debt payments. FCAC says speaking with a credit counsellor won't affect your credit score (<a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-help.html">FCAC</a>). A licensed insolvency trustee can advise if your debts can't be repaid.</p>

<h2>Frequently asked questions</h2>

<h3>Do credit card cash advances have a grace period in Canada?</h3>

<p>Credit card cash advances have no grace period in Canada. Interest starts on the date of the advance and continues until it's repaid in full (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>).</p>

<h3>Is sending money with a credit card a cash advance?</h3>

<p>Sending money with a credit card may be treated as a cash-like transaction. FCAC lists wire transfers among transactions that financial institutions often treat like cash advances (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>). Check with your issuer before sending.</p>

<h3>Does a cash advance affect your credit score?</h3>

<p>A cash advance can affect your credit score indirectly by increasing your balance and your credit utilization. Missed payments on the resulting balance can also hurt your score.</p>

<h3>Can you avoid cash advance fees?</h3>

<p>You can avoid cash advance fees by not taking cash advances or making cash-like transactions. Some issuers may agree to waive a fee as a one-time courtesy, but there's no guarantee, so ask and keep a record.</p>

<h3>Are cash advances abroad more expensive?</h3>

<p>Cash advances abroad are typically more expensive. FCAC says foreign cash advance fees are typically higher, and foreign currency conversion charges may also apply (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>).</p>

<h3>Can your bank send convenience cheques without permission?</h3>

<p>A federally regulated financial institution must get your express consent before providing credit card cheques (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/using-your-credit-card.html">FCAC</a>). If you receive cheques you didn't request, contact the issuer and destroy the cheques.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">Financial Consumer Agency of Canada: How credit cards work</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/using-your-credit-card.html">Financial Consumer Agency of Canada: Using your credit card: know your rights and responsibilities</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/pay-off-credit-card.html">Financial Consumer Agency of Canada: Paying off your credit card</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/use-credit-responsibly.html">Financial Consumer Agency of Canada: Using your credit card responsibly</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-help.html">Financial Consumer Agency of Canada: Getting help from a credit counsellor</a>, reviewed January 1, 2027</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/credit-card-grace-period-canada/">Credit Card Grace Period in Canada: How the 21-Day Rule Works</a></li>
<li><a href="/blog/personal-line-of-credit-canada/">Personal Line of Credit in Canada: How It Works and What It Costs</a></li>
<li><a href="/blog/credit-card-minimum-payment-canada/">Credit Card Minimum Payments in Canada: Rules and Real Payoff Time</a></li>
<li><a href="/blog/missed-credit-card-payment-canada/">Missed Credit Card Payment in Canada: What Happens and What to Do</a></li>
<li><a href="/blog/credit-card-balance-insurance-canada/">Credit Card Balance Insurance in Canada: Is It Worth It?</a></li>
<li><a href="/blog/credit-card-limit-increase-decrease-canada/">Credit Card Limit Increases and Decreases in Canada: Your Rights</a></li>
<li><a href="/blog/low-interest-vs-rewards-credit-cards-canada/">Low-Interest vs Rewards Credit Cards in Canada: Which Saves More?</a></li>
</ul>

<div class="cta-section">
<p><strong>Building a cash cushion so you don't need advances?</strong></p>
<p>The Canadian Investing Guide explains how to start investing in Canada, including TFSAs, RRSPs, ETFs and choosing a brokerage. $29 CAD.</p>
<a href="/ebooks/investing-guide/" class="cta-button">Get The Canadian Investing Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Credit Cards', disclaimer)}

</div>`;

export const creditCardCashAdvancesCanadaPost = batchPost({
  date: D,
  category: "Credit Cards",
  categorySlug: "credit-cards",
  subcategory: "balance-transfer-low-interest",
  slug: "credit-card-cash-advances-canada",
  title: "Credit Card Cash Advances in Canada: Fees, Interest and Alternatives",
  excerpt: "Credit card cash advances in Canada charge interest from the day you take the money, usually at a higher rate, plus fees. See which transactions count and what cheaper options exist.",
  content,
});
