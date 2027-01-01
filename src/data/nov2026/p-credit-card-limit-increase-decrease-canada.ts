import { batchFooter, batchPost } from './types';

const D = '2027-01-01';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on January 1, 2027. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with your financial institution, credit bureau or the Financial Consumer Agency of Canada, and consult a qualified professional, such as an accredited credit counsellor or a licensed insolvency trustee, about your own situation.";

const content = `<div class="container">

<div class="hook">
Your credit limit can change without you starting the conversation, and the rules are different depending on whether the limit goes up or down. Knowing those rules helps you decide whether to accept an offer and what to do if your available credit suddenly shrinks. This guide is part of our <a href="/category/credit-cards/balance-transfer-low-interest/">balance transfer and low-interest cards hub</a> and reflects information read on January 1, 2027.
</div>

<p>In Canada, a credit card issuer must get your permission before increasing your credit limit, and it must confirm the increase in writing by your next statement. A federally regulated issuer can decrease your limit without advance notice and disclose it on your next statement. A higher limit lowers utilization only if your spending stays the same.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>You can ask your issuer to increase or decrease your credit limit.</li>
<li>A limit decrease doesn't increase what you owe, but it reduces available credit and can raise utilization.</li>
<li>Federally regulated institutions can't charge over-limit fees in certain situations, such as some temporary merchant holds.</li>
<li>Before accepting an increase, ask whether the request involves a hard credit inquiry.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: A calculated table showing how the same balance produces different utilization after an increase, a decrease or a partial repayment, with a decision guide for accepting or declining an offered increase.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-is-a-credit-card-limit">What is a credit card limit?</a></li>
<li><a href="#what-are-the-rules-for-increasing-a-credit-card-limit">What are the rules for increasing a credit card limit?</a></li>
<li><a href="#can-a-bank-lower-your-credit-limit-without-notice">Can a bank lower your credit limit without notice?</a></li>
<li><a href="#how-does-changing-a-limit-affect-your-credit-utilization">How does changing a limit affect your credit utilization?</a></li>
<li><a href="#should-you-accept-or-request-a-credit-limit-increase">Should you accept or request a credit limit increase?</a></li>
<li><a href="#how-do-you-request-a-credit-limit-increase">How do you request a credit limit increase?</a></li>
<li><a href="#when-does-it-make-sense-to-lower-your-credit-limit">When does it make sense to lower your credit limit?</a></li>
<li><a href="#what-happens-if-you-go-over-your-credit-limit">What happens if you go over your credit limit?</a></li>
<li><a href="#when-should-you-get-professional-help">When should you get professional help?</a></li>
<li><a href="#what-should-you-do-with-supplementary-cards-when-a-limit-changes">What should you do with supplementary cards when a limit changes?</a></li>
</ul>
</nav>

<h2 id="what-is-a-credit-card-limit">What is a credit card limit?</h2>

<p>A credit card limit is the maximum amount you may spend on your credit card. The <a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">Financial Consumer Agency of Canada (FCAC)</a> says issuers set the limit when you first get the card, and you may ask them to reduce or increase it.</p>

<p>Your available credit is generally your limit minus your balance, including transactions and holds that haven't fully settled. Interest charges and fees also use part of your limit when they're added to the balance. Your statement from a federally regulated issuer includes the credit limit and the amount of credit available at the end of the period (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html">FCAC</a>).</p>

<h2 id="what-are-the-rules-for-increasing-a-credit-card-limit">What are the rules for increasing a credit card limit?</h2>

<p>The issuer must get your permission, in writing or verbally, before increasing your credit limit. Once you give that express consent, the issuer must confirm the change in writing no later than your next credit card statement (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>, <a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html">FCAC credit card rights</a>).</p>

<p>FCAC explains that express consent must be clear, and that just using a product doesn't count as consent (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-negative-option-billing.html">FCAC express consent</a>). If your limit increased and you don't recall agreeing, contact the issuer, ask when consent was recorded and request that the limit be restored if you don't want the higher amount. You can file a complaint with the institution if it provided a product or service without consent (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-negative-option-billing.html">FCAC</a>).</p>

<p>An offer of a higher limit may come with an offer of optional insurance. FCAC notes that balance insurance may be offered during changes such as a credit limit increase (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/balance-insurance.html">FCAC</a>). Agreeing to one doesn't mean agreeing to the other; each optional product requires its own consent (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-negative-option-billing.html">FCAC</a>). See <a href="/blog/credit-card-balance-insurance-canada/">credit card balance insurance</a>.</p>

<h2 id="can-a-bank-lower-your-credit-limit-without-notice">Can a bank lower your credit limit without notice?</h2>

<p>A federally regulated bank can lower your credit limit without advance notice. FCAC lists a decrease in the credit limit among the changes that don't require advance notice; the institution must disclose those changes in the next statement (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html">FCAC</a>). Most other changes to credit card terms require written details at least 30 days before they take effect (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html">FCAC</a>).</p>

<p>If your issuer reduces your limit, you still owe the existing balance. If the new limit is lower than your balance, contact the issuer and ask how it will treat the account while you pay the balance down, including whether any over-limit fee will apply.</p>

<p>Ask the issuer why the limit changed. Possible reasons are specific to the lender, so don't assume. If the issuer points to information in your credit report, get your own reports and check them for errors. Lenders may use credit reports when deciding whether to increase a credit limit (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/credit-report-score-basics.html">FCAC</a>).</p>

<h2 id="how-does-changing-a-limit-affect-your-credit-utilization">How does changing a limit affect your credit utilization?</h2>

<p>Changing a limit affects utilization because utilization is your balance divided by your available credit. A higher limit reduces the percentage if the balance stays the same; a lower limit increases it. FCAC suggests trying to use less than 30% of your total credit limit (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/improve-credit-score.html">FCAC</a>).</p>

<div class="example-box">
<strong>Example: The same illustrated balance under different limits</strong>
<p>This illustration assumes one card with a $1,200 balance. The starting limit is $4,000.</p>
</div>

<table>
<thead><tr><th>Illustrated change</th><th>Credit limit</th><th>Balance</th><th>Utilization</th><th>Available credit</th></tr></thead>
<tbody>
<tr><td>Starting point</td><td>$4,000</td><td>$1,200</td><td>30%</td><td>$2,800</td></tr>
<tr><td>Limit increased</td><td>$6,000</td><td>$1,200</td><td>20%</td><td>$4,800</td></tr>
<tr><td>Limit increased and spending grows</td><td>$6,000</td><td>$2,400</td><td>40%</td><td>$3,600</td></tr>
<tr><td>Limit decreased</td><td>$2,000</td><td>$1,200</td><td>60%</td><td>$800</td></tr>
<tr><td>Limit unchanged, balance paid down</td><td>$4,000</td><td>$600</td><td>15%</td><td>$3,400</td></tr>
</tbody>
</table>

<p>The third row shows the main risk of accepting an increase: if spending grows with the limit, utilization and debt can both end up higher. Paying down the balance improves utilization without adding borrowing capacity. More detail is in <a href="/blog/credit-card-utilization-applications-credit-score-canada/">credit utilization and applications</a>.</p>

<h2 id="should-you-accept-or-request-a-credit-limit-increase">Should you accept or request a credit limit increase?</h2>

<p>Accept or request an increase if you consistently pay on time, won't treat the extra room as spending money and have a practical reason for it. Decline it if you're carrying debt, trying to control spending or unsure about the effect of a credit check.</p>

<table>
<thead><tr><th>Your situation</th><th>Reasonable choice</th></tr></thead>
<tbody>
<tr><td>You pay in full monthly and occasionally approach the limit because of travel or a large planned purchase</td><td>Consider requesting an increase, or ask about a temporary option</td></tr>
<tr><td>You carry a balance and are paying it down</td><td>Usually decline; focus on reducing the balance</td></tr>
<tr><td>You're about to apply for a mortgage</td><td>Ask whether the request requires a hard inquiry before proceeding</td></tr>
<tr><td>The card tempts you to overspend</td><td>Decline, or request a decrease</td></tr>
<tr><td>You rarely use the card</td><td>Leave the limit as is, or consider whether you need the card</td></tr>
</tbody>
</table>

<p>A larger available limit can also affect how much other lenders are willing to lend, because some lenders consider your total available credit when assessing an application. If you're planning a major loan, ask your mortgage lender or broker before increasing several card limits.</p>

<h2 id="how-do-you-request-a-credit-limit-increase">How do you request a credit limit increase?</h2>

<p>Request an increase through your issuer's app, website or customer service line, after checking your credit report and preparing updated income information. Use this sequence:</p>

<ol>
<li>Review your recent statements to confirm you're paying on time.</li>
<li>Check your free credit reports for errors. Checking your own report doesn't affect your score (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/order-credit-report.html">FCAC</a>).</li>
<li>Decide on a specific amount based on your normal spending and any upcoming planned expense.</li>
<li>Ask the issuer whether the request will result in a hard or soft inquiry, and whether you can withdraw before that check happens.</li>
<li>Provide accurate income and employment information if asked.</li>
<li>Decline optional add-ons you don't want.</li>
<li>Confirm the new limit on your next statement.</li>
</ol>

<p>FCAC describes hard inquiries as credit checks that affect your score, such as applications for credit cards or loans (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/improve-credit-score.html">FCAC</a>). Whether a limit increase request creates one depends on the issuer, which is why it's worth asking first.</p>

<p>If the request is declined, ask why. The issuer may tell you which factors were involved. Avoid sending repeated requests in a short period; instead, pay down balances, correct any errors and try again later.</p>

<h2 id="when-does-it-make-sense-to-lower-your-credit-limit">When does it make sense to lower your credit limit?</h2>

<p>Lowering your credit limit makes sense when you want to restrict spending, reduce exposure on a card you rarely use or limit the amount available to supplementary cardholders. You can ask the issuer to reduce the limit (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>).</p>

<p>Before lowering a limit, calculate what your utilization would become. If you want to keep the account open for its history, reducing the limit can be an alternative to closing it. FCAC suggests that to maintain or improve your credit score, you might keep one account open with a low credit limit, and only keep what you need and can manage (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>).</p>

<p>If the concern is fraud rather than spending, alerts and card controls may address it without reducing the limit. If you no longer need the card at all, read <a href="/blog/cancelling-credit-card-canada/">how to cancel a credit card</a>.</p>

<h2 id="what-happens-if-you-go-over-your-credit-limit">What happens if you go over your credit limit?</h2>

<p>If you go over your credit limit, you may have to pay an over-the-limit fee, and going over the limit may appear on your credit report. FCAC says it's your responsibility to monitor your balance and stay within your limit (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>), and credit reports may include whether you go over your limit (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/credit-report-score-basics.html">FCAC</a>).</p>

<p>Federally regulated institutions can't charge over-the-limit fees in certain situations. FCAC gives the example of a merchant placing a temporary hold that takes the account over the limit: a customer has $90 of available credit, a gas station places a $100 temporary hold, and the final purchase is $20. In that case, the institution can't charge an over-the-limit fee (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>).</p>

<p>You can ask your institution to stop transactions that would go over the limit. FCAC notes that some low-value transactions may still go through and that not all institutions offer this service (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>). Going over your limit may also end an introductory interest rate (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/choose-credit-card.html">FCAC</a>).</p>

<p>Banks must send an electronic alert when the available credit on your credit card falls below $100 or an amount you've set. The alert is automatic, and you can change the threshold (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html">FCAC</a>). Setting a higher threshold gives you earlier warning.</p>

<div class="warning-box"><p><strong>Common mistakes:</strong> Don't accept a limit increase solely to avoid an over-limit fee on a balance you can't repay. If you're regularly at or near your limit, review your budget and repayment plan instead.</p></div>

<h2 id="when-should-you-get-professional-help">When should you get professional help?</h2>

<p>Get professional help if your limit was reduced while you were carrying a large balance and you can't manage the payments, or if you depend on limit increases to cover everyday expenses. An accredited credit counsellor can help you build a repayment plan. If the issuer increased your limit without consent and won't correct it, use its complaint process; see <a href="/blog/bank-complaint-process-canada/">bank complaint process in Canada</a>.</p>

<h2 id="what-should-you-do-with-supplementary-cards-when-a-limit-changes">What should you do with supplementary cards when a limit changes?</h2>

<p>Tell supplementary cardholders when the limit changes, because they share the same account limit. If the limit decreases, a supplementary user could push the account over it without realizing anything changed. If the limit increases, agree on a household spending budget that stays the same as before. The primary cardholder is responsible for purchases made by additional cardholders (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/joint-credit-card.html">FCAC</a>). See <a href="/blog/authorized-user-supplementary-credit-card-canada/">supplementary credit cards</a> for more on shared cards.</p>

<h2>Frequently asked questions</h2>

<h3>Does requesting a credit limit increase hurt your credit score?</h3>

<p>Requesting a credit limit increase may hurt your credit score if the issuer makes a hard inquiry. Ask the issuer what type of check it performs before submitting the request.</p>

<h3>Can you refuse a credit card limit increase?</h3>

<p>You can refuse a credit card limit increase. The issuer needs your express consent before raising the limit (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">FCAC</a>).</p>

<h3>Do you have to repay your balance immediately if your limit is reduced?</h3>

<p>A reduced limit doesn't by itself change the debt you owe, but you should check the issuer's notice and contact the issuer if your balance now exceeds the new limit. Ask about payment requirements and any fees.</p>

<h3>How often can you ask for a credit limit increase?</h3>

<p>Each issuer sets its own rules for how often you can request an increase. Ask your issuer, and avoid repeated applications close together.</p>

<h3>Is a credit limit increase better than opening a new card?</h3>

<p>A credit limit increase adds available credit to an existing account, while a new card adds a new account and usually involves a credit application. FCAC notes that a new account may reduce the average age of your accounts (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/improve-credit-score.html">FCAC</a>).</p>

<h3>Does a higher credit limit mean you have more money?</h3>

<p>A higher credit limit doesn't mean you have more money. FCAC reminds consumers that using a credit card is borrowing money that has to be repaid (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/use-credit-responsibly.html">FCAC</a>).</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html">Financial Consumer Agency of Canada: How credit cards work</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html">Financial Consumer Agency of Canada: Getting a credit card: know your rights</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-negative-option-billing.html">Financial Consumer Agency of Canada: Express consent for financial products and services: your rights</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/balance-insurance.html">Financial Consumer Agency of Canada: Credit card balance insurance</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/credit-report-score-basics.html">Financial Consumer Agency of Canada: Credit report and score basics</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/improve-credit-score.html">Financial Consumer Agency of Canada: Improving your credit score</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/order-credit-report.html">Financial Consumer Agency of Canada: Getting your credit report and credit score</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/choose-credit-card.html">Financial Consumer Agency of Canada: Choosing a credit card</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/joint-credit-card.html">Financial Consumer Agency of Canada: Joint credit cards</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/use-credit-responsibly.html">Financial Consumer Agency of Canada: Using your credit card responsibly</a>, reviewed January 1, 2027</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/credit-card-utilization-applications-credit-score-canada/">Credit Utilization and Applications: Protecting Your Score in Canada</a></li>
<li><a href="/blog/credit-score-canada-guide/">How Credit Scores Work in Canada: Equifax vs TransUnion</a></li>
<li><a href="/blog/best-no-annual-fee-credit-cards-canada/">Best No-Annual-Fee Credit Cards in Canada for 2026</a></li>
<li><a href="/blog/credit-card-cash-advances-canada/">Credit Card Cash Advances in Canada: Fees, Interest and Alternatives</a></li>
<li><a href="/blog/missed-credit-card-payment-canada/">Missed Credit Card Payment in Canada: What Happens and What to Do</a></li>
<li><a href="/blog/low-interest-vs-rewards-credit-cards-canada/">Low-Interest vs Rewards Credit Cards in Canada: Which Saves More?</a></li>
</ul>

<div class="cta-section">
<p><strong>Keeping spending limits that support your savings goals?</strong></p>
<p>The Canadian Investing Guide explains how to start investing in Canada, including TFSAs, RRSPs, ETFs and choosing a brokerage. $29 CAD.</p>
<a href="/ebooks/investing-guide/" class="cta-button">Get The Canadian Investing Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Credit Cards', disclaimer)}

</div>`;

export const creditCardLimitIncreaseDecreaseCanadaPost = batchPost({
  date: D,
  category: "Credit Cards",
  categorySlug: "credit-cards",
  subcategory: "balance-transfer-low-interest",
  slug: "credit-card-limit-increase-decrease-canada",
  title: "Credit Card Limit Increases and Decreases in Canada: Your Rights",
  excerpt: "Canadian credit card issuers need your consent to raise your limit, but they can lower it. Learn when to request an increase, how to reduce a limit and what happens if you go over.",
  content,
});
