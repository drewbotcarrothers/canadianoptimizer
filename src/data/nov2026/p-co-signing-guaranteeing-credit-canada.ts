import { batchFooter, batchPost } from './types';

const D = '2027-01-01';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on January 1, 2027. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with your financial institution, credit bureau or the Financial Consumer Agency of Canada, and consult a qualified professional, such as an accredited credit counsellor or a licensed insolvency trustee, about your own situation.";

const content = `<div class="container">

<div class="hook">
Helping a child, partner or friend qualify for credit often starts with a request to add your signature. That signature can make the entire debt yours. This guide in our <a href="/category/credit-cards/credit-score-building/">credit scores and rebuilding hub</a> explains the legal and credit consequences under rules that apply in 2027, and the safeguards to put in place before agreeing.
</div>

<p>If you co-sign credit in Canada, you are a joint borrower and equally responsible for the unpaid balance. A guarantor is also responsible for the debt, even without access to the account. Sign only if you could repay the full amount yourself, and keep your right to receive statements.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>A co-signer and a guarantor both carry repayment responsibility; an authorized user does not.</li>
<li>Every joint borrower with a federally regulated lender has the right to receive cost disclosures and the same statements as other borrowers.</li>
<li>If the other borrower goes bankrupt, a co-signer can still be pursued for the debt.</li>
<li>A smaller gift or a secured card for the other person may help without putting your credit at risk.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: A role-by-role comparison of co-borrowers, guarantors and authorized users, with an illustrated budget test showing how much of your own cash flow a co-signed loan could consume if the main borrower stopped paying.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-is-the-difference-between-a-co-signer-a-guarantor-and-an-authorized-user">What is the difference between a co-signer, a guarantor and an authorized user?</a></li>
<li><a href="#what-are-you-responsible-for-if-you-co-sign">What are you responsible for if you co-sign?</a></li>
<li><a href="#what-information-must-a-lender-give-a-co-signer">What information must a lender give a co-signer?</a></li>
<li><a href="#how-can-you-test-whether-you-can-afford-to-co-sign">How can you test whether you can afford to co-sign?</a></li>
<li><a href="#what-happens-if-the-main-borrower-misses-payments-or-goes-bankrupt">What happens if the main borrower misses payments or goes bankrupt?</a></li>
<li><a href="#how-should-you-prepare-before-signing">How should you prepare before signing?</a></li>
<li><a href="#what-are-the-alternatives-to-co-signing">What are the alternatives to co-signing?</a></li>
<li><a href="#how-do-you-monitor-a-co-signed-account-after-signing">How do you monitor a co-signed account after signing?</a></li>
<li><a href="#when-should-you-get-professional-help">When should you get professional help?</a></li>
</ul>
</nav>

<h2 id="what-is-the-difference-between-a-co-signer-a-guarantor-and-an-authorized-user">What is the difference between a co-signer, a guarantor and an authorized user?</h2>

<p>A co-signer shares the debt as a joint borrower, a guarantor backs the debt without necessarily using the credit, and an authorized user can spend on a card but isn't responsible to the issuer for repayment. The label in the agreement matters more than what family members call the arrangement.</p>

<p>The <a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/rights-joint-borrower-disclosure.html">Financial Consumer Agency of Canada (FCAC)</a> defines a joint borrower as someone who signs a mortgage, loan, credit card or line of credit agreement with one or more other people, and calls this co-signing. For credit cards, FCAC describes a guarantor as someone who doesn't have access to the account but is responsible for the balance, often a parent or guardian of a minor (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/joint-credit-card.html">FCAC joint credit cards</a>).</p>

<table>
<caption>Roles on Canadian credit, as described by FCAC, read January 1, 2027</caption>
<thead><tr><th>Role</th><th>Can use the credit?</th><th>Responsible for repayment?</th><th>Typical use</th></tr></thead>
<tbody>
<tr><td>Primary cardholder</td><td>Yes</td><td>Yes</td><td>The person who opens the account</td></tr>
<tr><td>Co-signer, co-borrower or co-applicant</td><td>Generally yes</td><td>Yes, equally responsible</td><td>Two people applying together</td></tr>
<tr><td>Guarantor</td><td>No, for a credit card</td><td>Yes</td><td>Helping someone who wouldn't qualify alone</td></tr>
<tr><td>Additional cardholder or authorized user</td><td>Yes</td><td>No</td><td>Letting another person make purchases on your account</td></tr>
</tbody>
</table>

<p>Source for the table: <a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/joint-credit-card.html">FCAC joint credit cards</a> and <a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/rights-joint-borrower-disclosure.html">FCAC joint borrower disclosure</a>.</p>

<p>An authorized user arrangement doesn't build the user's own credit history either: FCAC says purchases by an additional cardholder won't help that person build credit history (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/joint-credit-card.html">FCAC</a>). If the goal is to help someone establish credit, a <a href="/blog/best-secured-credit-cards-canada/">secured credit card</a> in their own name may serve that goal better.</p>

<h2 id="what-are-you-responsible-for-if-you-co-sign">What are you responsible for if you co-sign?</h2>

<p>You are responsible for the unpaid balance, not just half of it. FCAC says a joint borrower becomes equally responsible for repaying the unpaid balance on the borrowed amount (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/rights-joint-borrower-disclosure.html">FCAC</a>). A private agreement that each person will pay half binds the two of you to each other as a matter between you, but it doesn't change what the lender can require under the credit agreement.</p>

<p>This is especially important with revolving credit. A closed-end loan has a fixed amount at the start. A co-signed credit card or line of credit can be used, repaid and used again, up to its limit. If the issuer raises the limit later, the potential debt grows too.</p>

<p>Missed payments also affect the record associated with the account. Credit reports include how much is owed and whether payments are made on time or missed (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/credit-report-score-basics.html">FCAC credit report basics</a>), and payment history is the most important part of a credit score (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/improve-credit-score.html">FCAC</a>). Lenders may also consider your debts when deciding future applications, so a co-signed obligation can reduce how much you can borrow for your own home or car.</p>

<h2 id="what-information-must-a-lender-give-a-co-signer">What information must a lender give a co-signer?</h2>

<p>A federally regulated lender must give every joint borrower information about interest and other costs, and the same ongoing statements that the other borrowers receive (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/rights-joint-borrower-disclosure.html">FCAC</a>). Federally regulated institutions include banks and federal credit unions.</p>

<p>You can give up that right in two ways described by FCAC:</p>

<ul>
<li>all joint borrowers consent, verbally or in writing, to allow only one borrower to receive the disclosure documents; or</li>
<li>two or more joint borrowers consent to allow another borrower to receive the documents instead, while anyone who didn't consent continues to receive them.</li>
</ul>

<p>If consent is verbal, the institution must confirm it in writing (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/rights-joint-borrower-disclosure.html">FCAC</a>). The same protection applies to joint credit cards (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html">FCAC credit card rights</a>).</p>

<p>Keeping your statements is one of the simplest protections available. Without them, you may not learn about a missed payment, a new spending pattern or a change in terms until the account is seriously overdue or a collector contacts you. If the other borrower asks you to waive statements for convenience, consider declining.</p>

<h2 id="how-can-you-test-whether-you-can-afford-to-co-sign">How can you test whether you can afford to co-sign?</h2>

<p>Test affordability by adding the full payment to your own budget and seeing whether you could still cover essentials and savings. Don't base the decision on the share you expect to pay, because the lender can look to you for the whole debt.</p>

<div class="example-box">
<strong>Example: A parent co-signing an adult child's loan</strong>
<p>This illustration assumes a parent has $4,200 in monthly take-home pay and $3,700 in monthly expenses, leaving $500. The child wants a car loan with $18,000 borrowed and monthly payments of $420.</p>
</div>

<table>
<thead><tr><th>Illustrated item</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Parent's monthly surplus before co-signing</td><td>$500</td></tr>
<tr><td>Full monthly loan payment</td><td>$420</td></tr>
<tr><td>Surplus if the parent makes the full payment</td><td>$80</td></tr>
<tr><td>Share of the parent's surplus absorbed by the loan</td><td>84%</td></tr>
<tr><td>Cost to the parent over six missed months</td><td>$2,520</td></tr>
</tbody>
</table>

<p>In this illustration, the parent could technically make the payment, but only $80 would remain each month before any late fees. A smaller loan, a larger down payment from the child or a delay while the child saves would make the arrangement safer.</p>

<p>Run the same test against changes you can foresee: retirement, a parental leave, a mortgage renewal or supporting another family member. If the loan term extends beyond a point where your income will change, use the lower expected income.</p>

<h2 id="what-happens-if-the-main-borrower-misses-payments-or-goes-bankrupt">What happens if the main borrower misses payments or goes bankrupt?</h2>

<p>If the main borrower misses payments, the lender can require the co-signer or guarantor to pay. If the main borrower becomes bankrupt, the co-signer's obligation remains.</p>

<p>The Office of the Superintendent of Bankruptcy (OSB) states that anyone who co-signed a loan for a bankrupt person is still responsible for making the loan payments after the bankruptcy. It also says that if spouses have a joint, co-signed debt, a creditor can pursue the spouse who isn't bankrupt (<a href="https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/you-owe-money/you-owe-money-considering-bankruptcy">OSB considering bankruptcy</a>). A discharge releases the bankrupt person from many of their own debts, but it doesn't release the other person who signed.</p>

<p>If the account goes to collections, you may hear from a collector yourself. FCAC explains that consumers have rights in dealing with debt collectors acting for federally regulated institutions (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/using-your-credit-card.html">FCAC</a>). Read <a href="/blog/debt-collection-rules-canada/">debt collection rules in Canada</a> if that happens.</p>

<p>Separation creates another common problem. Former partners may agree between themselves who will pay a joint card, yet the lender isn't automatically bound by that private arrangement. If you separate, contact each lender to ask whether the account can be closed to new borrowing, refinanced into one name or otherwise changed. Get any release in writing.</p>

<h2 id="how-should-you-prepare-before-signing">How should you prepare before signing?</h2>

<p>Prepare by reading the full agreement, discussing the worst case with the borrower and writing down what each person will do. Use this checklist:</p>

<ol>
<li>Ask for the exact amount, interest rate, fees, payment schedule and total cost of borrowing.</li>
<li>Confirm your role in the document: joint borrower, co-signer, guarantor or another role.</li>
<li>Ask whether you are liable for future advances and limit increases, or only the original amount.</li>
<li>Check whether the debt is secured by property, and whether any of your own property secures it.</li>
<li>Ask the lender what would be required to remove you later, such as refinancing or a new credit assessment.</li>
<li>Decline any request to waive your disclosure rights, or make sure another reliable way to monitor the account exists.</li>
<li>Write a private agreement covering who pays, when payments are made, what happens if a payment will be late and how disagreements will be handled.</li>
<li>Check your own credit reports before signing so you have a baseline.</li>
</ol>

<p>Suggested wording for the conversation with the borrower: "I'm willing to consider this, but the lender can ask me to repay everything. I'll keep receiving the statements, and I need you to tell me before a payment is late. If the loan isn't affordable on your own in the next year, we'll look at a smaller amount."</p>

<p>Suggested wording for the lender: "Please confirm in writing whether I'm a joint borrower or a guarantor, the maximum I'm responsible for, and the conditions under which I can be released."</p>

<h2 id="what-are-the-alternatives-to-co-signing">What are the alternatives to co-signing?</h2>

<p>Alternatives include helping the person borrow less, giving or lending a limited amount directly, or helping them build their own credit. The right choice depends on why the person can't qualify.</p>

<table>
<thead><tr><th>Reason the person can't qualify</th><th>Alternative</th><th>Trade-off</th></tr></thead>
<tbody>
<tr><td>No credit history</td><td>Secured card in their own name</td><td>Requires a deposit and time</td></tr>
<tr><td>Not enough down payment</td><td>A fixed gift toward the purchase</td><td>You lose that money, but the loss is capped</td></tr>
<tr><td>Temporary shortage of cash</td><td>A written personal loan from you</td><td>Still a personal risk, limited to the amount lent</td></tr>
<tr><td>Purchase is too expensive</td><td>Cheaper item or delayed purchase</td><td>The person waits longer</td></tr>
<tr><td>Past credit errors</td><td>Dispute the errors and reapply</td><td>Takes time to correct</td></tr>
</tbody>
</table>

<p>A gift puts a clear ceiling on your exposure. In the illustration above, giving $3,000 toward the car would cap the parent's loss at $3,000, whereas co-signing could expose the parent to the loan's full $18,000 plus interest and fees. Our guide to <a href="/blog/gifting-money-to-children-canada/">gifting money to children</a> covers the tax side of gifts.</p>

<p>If the other person has had recent missed payments, co-signing doesn't fix the underlying cash-flow problem. It can be better to help them make a budget first. See <a href="/blog/rebuilding-credit-after-bankruptcy-canada/">rebuilding credit after bankruptcy or a consumer proposal</a> and <a href="/blog/credit-repair-companies-canada/">credit repair companies</a>.</p>

<h2 id="how-do-you-monitor-a-co-signed-account-after-signing">How do you monitor a co-signed account after signing?</h2>

<p>Monitor a co-signed account by reading every statement and checking your own credit reports regularly. FCAC says credit bureaus update reports at least once per month (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/credit-report-score-basics.html">FCAC</a>), and you can get free reports from Equifax and TransUnion (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/order-credit-report.html">FCAC</a>).</p>

<ul>
<li>Turn on payment reminders or electronic alerts if the lender offers them to you.</li>
<li>Compare each statement with what the borrower told you about their spending.</li>
<li>If a payment is late, contact the borrower and the lender promptly rather than waiting for the next cycle.</li>
<li>When the debt is fully repaid, ask for confirmation that the account is closed or that you have been released.</li>
<li>Check both credit reports afterward to confirm the account status.</li>
</ul>

<p>For couples managing shared borrowing, <a href="/blog/two-player-credit-card-strategy-canada/">two-player credit card strategy</a> explains other ways to divide responsibilities.</p>

<div class="warning-box"><p><strong>Common mistakes:</strong> Never sign a blank or incomplete agreement, and don't co-sign for someone who pressures you to decide immediately. If you don't understand a clause, ask the lender to explain it before signing; once the agreement is signed, leaving it usually requires the lender's consent.</p></div>

<h2 id="when-should-you-get-professional-help">When should you get professional help?</h2>

<p>Get professional help before co-signing a large debt such as a mortgage, a loan secured by your home or a business obligation. A lawyer or, in Quebec, a lawyer or notary can explain the agreement and your provincial rights. If the main borrower has already defaulted and you can't cover the payments, speak with an accredited credit counsellor or a licensed insolvency trustee.</p>

<h2>Frequently asked questions</h2>

<h3>Does co-signing affect your credit score in Canada?</h3>

<p>Co-signing can affect your credit score because the shared account and its payment history may appear on your credit report. On-time payments can support a positive history, while late payments can damage it. Applying for the credit may also create a credit inquiry.</p>

<h3>Can a lender collect the full debt from a co-signer?</h3>

<p>A lender can hold a co-signer responsible for the unpaid balance. FCAC describes joint borrowers as equally responsible for repaying that balance (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/rights-joint-borrower-disclosure.html">FCAC</a>).</p>

<h3>Can you remove yourself as a co-signer?</h3>

<p>Removing yourself as a co-signer generally requires the lender's agreement. Ask the lender whether the other borrower can refinance the debt alone or whether another release option exists, and keep written proof of any release.</p>

<h3>Does co-signing help the other person build credit?</h3>

<p>Co-signing gives the other person access to an account whose payments can be reported by the lender. Whether that helps depends on the lender reporting the account and on payments being made on time.</p>

<h3>Is a guarantor the same as an authorized user?</h3>

<p>A guarantor is not the same as an authorized user. A credit card guarantor doesn't have access to the account but is responsible for the balance, while an authorized user can make purchases and isn't responsible to the issuer for repayment (<a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/joint-credit-card.html">FCAC</a>).</p>

<h3>What if the person you co-signed for dies?</h3>

<p>If the main borrower dies, contact the lender and ask how the remaining balance will be handled. Your own obligation under the agreement may continue, so review the contract and get legal advice if the amount is significant.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/rights-joint-borrower-disclosure.html">Financial Consumer Agency of Canada: Disclosure of information to joint borrowers: know your rights</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/joint-credit-card.html">Financial Consumer Agency of Canada: Joint credit cards</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/credit-report-score-basics.html">Financial Consumer Agency of Canada: Credit report and score basics</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/improve-credit-score.html">Financial Consumer Agency of Canada: Improving your credit score</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html">Financial Consumer Agency of Canada: Getting a credit card: know your rights</a>, reviewed January 1, 2027</li>
<li><a href="https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/you-owe-money/you-owe-money-considering-bankruptcy">Office of the Superintendent of Bankruptcy: Considering bankruptcy</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/using-your-credit-card.html">Financial Consumer Agency of Canada: Using your credit card: know your rights and responsibilities</a>, reviewed January 1, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/order-credit-report.html">Financial Consumer Agency of Canada: Getting your credit report and credit score</a>, reviewed January 1, 2027</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/authorized-user-supplementary-credit-card-canada/">Authorized User Credit Cards in Canada: Liability and Score</a></li>
<li><a href="/blog/two-player-credit-card-strategy-canada/">Two-Player Credit Card Strategy for Canadian Couples</a></li>
<li><a href="/blog/consumer-proposal-vs-bankruptcy-canada/">Consumer Proposal vs Bankruptcy in Canada</a></li>
<li><a href="/blog/cancelling-credit-card-canada/">How to Cancel a Credit Card in Canada Without Hurting Your Credit</a></li>
<li><a href="/blog/buy-now-pay-later-canada/">Buy Now, Pay Later in Canada: Costs, Rules and Credit Risks</a></li>
</ul>

<div class="cta-section">
<p><strong>Building savings before taking on someone else's debt?</strong></p>
<p>The Canadian Investing Guide explains how to start investing in Canada, including TFSAs, RRSPs, ETFs and choosing a brokerage. $29 CAD.</p>
<a href="/ebooks/investing-guide/" class="cta-button">Get The Canadian Investing Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Credit Cards', disclaimer)}

</div>`;

export const coSigningGuaranteeingCreditCanadaPost = batchPost({
  date: D,
  category: "Credit Cards",
  categorySlug: "credit-cards",
  subcategory: "credit-score-building",
  slug: "co-signing-guaranteeing-credit-canada",
  title: "Co-Signing or Guaranteeing Credit in Canada: Risks and Rights",
  excerpt: "Co-signers and guarantors are responsible for repaying someone else's debt if payments stop. Compare the roles, costs and safeguards before signing in Canada.",
  content,
});
