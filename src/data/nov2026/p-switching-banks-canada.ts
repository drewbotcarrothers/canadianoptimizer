import { batchFooter, batchPost } from './types';

const D = '2027-01-02';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on January 2, 2027. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with your financial institution or the Financial Consumer Agency of Canada, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
Changing banks can save money or give you better service, but closing the old account too early can interrupt your pay and your bills. Our <a href="/category/budgeting-saving/banking/">banking and accounts hub</a> has more guides on choosing and managing everyday accounts.
</div>

<p>To switch banks in Canada in 2027, open and fund the new account first, redirect your income and automatic payments, and close the old account only after both accounts show that every transfer worked (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/transferring-products-services.html">FCAC</a>). Check for transfer, closing and overlapping monthly fees before deciding whether the move saves money.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>List every automatic deposit and withdrawal, including annual and quarterly ones.</li>
<li>Keep enough money in the old account to cover payments during the transition.</li>
<li>Registered accounts, credit cards, loans and mortgages each have separate processes.</li>
<li>Download statements and get written confirmation before cutting ties with the old bank.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: A transfer inventory showing what to confirm for each type of payment, and a first-year cost comparison that includes overlapping monthly fees and closing costs.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#when-is-switching-banks-worth-it">When is switching banks worth it?</a></li>
<li><a href="#how-much-can-you-save-by-switching-banks">How much can you save by switching banks?</a></li>
<li><a href="#what-should-you-list-before-switching-banks">What should you list before switching banks?</a></li>
<li><a href="#how-do-you-choose-and-open-the-new-bank-account">How do you choose and open the new bank account?</a></li>
<li><a href="#how-do-you-move-your-money-and-direct-deposits">How do you move your money and direct deposits?</a></li>
<li><a href="#how-do-you-transfer-automatic-payments-without-duplicates">How do you transfer automatic payments without duplicates?</a></li>
<li><a href="#do-you-need-to-move-credit-cards-loans-and-investments-too">Do you need to move credit cards, loans and investments too?</a></li>
<li><a href="#how-do-you-close-your-old-bank-account">How do you close your old bank account?</a></li>
</ul>
</nav>

<h2 id="when-is-switching-banks-worth-it">When is switching banks worth it?</h2>

<p>Switching banks is worth it when the savings or service improvements outweigh the one-time costs and the work of moving your payments. <a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/transferring-products-services.html">FCAC</a> lists common reasons: saving on fees or interest, earning more interest, finding better features, dissatisfaction with service, a branch closure or a bank acquisition.</p>

<p>You may not need a different institution. Ask your current bank whether another of its account packages would suit you better, or whether it offers a discount for holding several products (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts/chequing-accounts.html">FCAC</a>). If your branch is closing, check <a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-banking/branch-closure.html">FCAC's guidance on branch closures</a> and ask how the bank will continue to serve you.</p>

<p>If a federally regulated bank increases charges or adds new ones, it must give customers who receive statements written notice at least 30 days before the change (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-banking/accounts-rights-responsibilities.html">FCAC</a>). That notice is a useful moment to compare accounts.</p>

<h2 id="how-much-can-you-save-by-switching-banks">How much can you save by switching banks?</h2>

<p>Your net saving is the ongoing reduction in costs minus the extra costs of making the switch. Include fees during the overlap period, because keeping the old account open for a while is usually safer.</p>

<div class="example-box">
<strong>Example: Illustrated move to a lower-cost account</strong>
<p>Suppose your current account costs $16 a month and the new account costs $4 a month. You keep the old account open for 3 months, and the old bank charges $20 to close it.</p>
<div class="example-calculation"><div class="line"><span>Monthly saving after closing the old account</span><span>$12</span></div>
<div class="line"><span>Full year at the old account only</span><span>$192</span></div>
<div class="line"><span>Old account fees during the overlap</span><span>$48</span></div>
<div class="line"><span>New account fees for the full year</span><span>$48</span></div>
<div class="line"><span>Total first-year cost of switching</span><span>$116</span></div>
<div class="line"><span>First-year saving compared with staying</span><span>$76</span></div></div>
</div>

<p>If you could close the old account immediately, the first-year cost would be $68, consisting of the new account's fees and the closing fee. The overlap therefore costs $48 in this illustration. Paying that can still be reasonable if it prevents a missed rent or insurance payment. Ask whether the old bank will waive fees during the transition, but don't count on a waiver until it's confirmed.</p>

<p>If the new bank offers a promotional payment for opening an account, read the conditions separately. Note any minimum deposit, direct deposit requirement or period you must keep the account open. Calculate the ongoing cost after any promotional fee waiver ends, since that is the cost you'll pay in later years.</p>

<h2 id="what-should-you-list-before-switching-banks">What should you list before switching banks?</h2>

<p>List every product, incoming deposit and automatic withdrawal connected to your current institution. FCAC suggests reviewing online banking, monthly statements, older documents and credit reports from Equifax and TransUnion (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/transferring-products-services.html">FCAC</a>). This can also reveal inactive accounts or services you no longer use.</p>

<p>Review a full year of statements if you can. A review of only the last month may miss quarterly condominium fees, semi-annual property tax payments or an annual insurance premium. Also check which account receives refunds, such as tax refunds or refunds from merchants.</p>

<table>
<caption>Switching inventory and what confirms each change</caption>
<thead><tr><th>Item</th><th>Where to make the change</th><th>What confirms it worked</th></tr></thead>
<tbody>
<tr><td>Employment pay or pension</td><td>Employer's payroll office or pension administrator</td><td>First deposit appears in the new account on the expected date</td></tr>
<tr><td>Government payments</td><td>The government department, or your CRA account for CRA payments</td><td>Payment is deposited to the new account</td></tr>
<tr><td>Pre-authorized debits</td><td>The biller, or the bank if it offers to transfer them</td><td>New account is debited once and old account isn't debited</td></tr>
<tr><td>Automatic bill payments you created</td><td>Online banking at both institutions</td><td>New payment is sent and old recurring payment is cancelled</td></tr>
<tr><td>Outstanding cheques</td><td>Your cheque records and the old bank</td><td>Each cheque clears or is covered by a stop payment</td></tr>
<tr><td>Credit card subscriptions</td><td>Each merchant or service provider</td><td>Merchant charges the intended replacement card</td></tr>
<tr><td>Registered investments</td><td>New and old financial institutions using transfer forms</td><td>Assets appear at the new institution</td></tr>
</tbody>
</table>

<h2 id="how-do-you-choose-and-open-the-new-bank-account">How do you choose and open the new bank account?</h2>

<p>Choose the new account by comparing its total fees, access and deposit protection, then open it while your old account remains active. FCAC recommends considering how you'll use the account, fees, interest and deposit insurance before opening one (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/opening-bank-account.html">FCAC</a>).</p>

<p>Count your typical monthly transactions rather than relying on the advertised monthly fee. A package may include a limited number of transactions, and some accounts waive the monthly fee only if you maintain a minimum balance (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts/chequing-accounts.html">FCAC</a>). Check ATM access if you use cash, and branch access if you prefer in-person service. The guides to <a href="/blog/best-no-fee-chequing-account-canada/">no-fee chequing accounts</a> and <a href="/blog/low-cost-bank-account-canada/">low-cost bank accounts</a> can help with the comparison.</p>

<p>Before you open an account, a federally regulated bank must get your express consent and provide the account agreement. If you open a personal account by phone, you have 14 business days to close it free of charge (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-banking/accounts-rights-responsibilities.html">FCAC</a>). Keep a copy of every agreement.</p>

<p>Find out whether the new institution is federally or provincially regulated. CDIC covers eligible deposits at its member institutions, while provincial deposit insurers cover deposits at many credit unions (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/deposit-insurance.html">FCAC</a>). Don't choose between institutions solely because of a short-term promotion if the everyday account doesn't fit your needs.</p>

<h2 id="how-do-you-move-your-money-and-direct-deposits">How do you move your money and direct deposits?</h2>

<p>Move part of your money to the new account first, leaving enough in the old account for payments that haven't changed yet. FCAC lists wire transfers, Interac e-Transfers, linked accounts, electronic funds transfers and bank drafts as ways financial institutions may help transfer money (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/transferring-products-services.html">FCAC</a>). Ask about fees and limits for each method, especially if you're moving a large balance.</p>

<p>Give your new banking details to your employer and every other payer. Ask payroll which pay cycle will be the first to use them. Until the first deposit arrives in the new account, keep checking the old one.</p>

<p>Depositing a cheque into either account may involve a hold before you can withdraw the funds. See <a href="/blog/cheque-hold-periods-canada/">cheque hold periods in Canada</a> and avoid scheduling essential payments against money that hasn't become available.</p>

<h2 id="how-do-you-transfer-automatic-payments-without-duplicates">How do you transfer automatic payments without duplicates?</h2>

<p>Move each automatic payment individually and record which account it should come from. Ask whether your financial institution can transfer pre-authorized debits for you; if it can't, set them up on the new account and cancel them on the old one (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/transferring-products-services.html">FCAC</a>).</p>

<p>A pre-authorized debit and an automatic bill payment are different. With a pre-authorized debit, the biller takes money from your account. With an automatic payment, your bank sends money according to instructions you set (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/preauthorized-debit.html">FCAC</a>). Creating a new automatic payment at the new bank won't cancel an existing pre-authorized debit at the old bank, so tell the biller in writing. The <a href="/blog/pre-authorized-debits-canada/">pre-authorized debits guide</a> explains cancellation and disputes.</p>

<p>Fund the new account before the first withdrawal there. FCAC also recommends checking statements from both institutions to confirm that the new account works and that you aren't making the same payment twice (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/opening-bank-account.html">FCAC</a>). If you find a duplicate, contact the biller promptly and keep both transaction records.</p>

<h2 id="do-you-need-to-move-credit-cards-loans-and-investments-too">Do you need to move credit cards, loans and investments too?</h2>

<p>No, you can move your everyday chequing account without necessarily moving every other product. Check first whether your accounts are bundled: leaving one product may cause you to lose a discount on another (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts/chequing-accounts.html">FCAC</a>).</p>

<ul>
<li><strong>Credit cards:</strong> Moving requires qualifying for a new card or transferring the balance, which usually involves a transfer fee. Cutting up a card doesn't cancel the account (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/transferring-products-services.html">FCAC</a>). See <a href="/blog/cancelling-credit-card-canada/">cancelling a credit card</a>.</li>
<li><strong>Loans and lines of credit:</strong> Some institutions don't transfer these products. You may need to apply for new credit, and paying off the old loan early may involve fees (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/transferring-products-services.html">FCAC</a>).</li>
<li><strong>Mortgages:</strong> According to FCAC, you can't transfer an existing mortgage to another lender; switching lenders means breaking the current mortgage contract and qualifying with the new lender. Penalties and other costs may apply (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/transferring-products-services.html">FCAC</a>).</li>
<li><strong>Registered accounts:</strong> TFSAs, RRSPs, RRIFs, RDSPs and RESPs require signed transfer forms. The current provider may charge a transfer-out fee, and the new provider may reimburse it under certain conditions (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/transferring-products-services.html">FCAC</a>).</li>
</ul>

<p>Avoid withdrawing money from a registered account just to make a bank change simpler. Use the institution-to-institution transfer process described in <a href="/blog/transfer-tfsa-rrsp-between-brokerages/">transferring a TFSA or RRSP</a>.</p>

<h2 id="how-do-you-close-your-old-bank-account">How do you close your old bank account?</h2>

<p>Contact your old financial institution and ask it to close the account once you're sure all transactions are complete. FCAC notes that you may prefer to keep old accounts open for several months, with enough money to cover payments, and that a closing fee may apply (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/transferring-products-services.html">FCAC</a>). Don't simply withdraw everything and abandon the account: ongoing fees or a later charge could leave a negative balance.</p>

<p>Before requesting closure:</p>

<ol>
<li>Download statements, tax slips and account agreements you'll want for your records.</li>
<li>Confirm that outstanding cheques have cleared, or request stop payments.</li>
<li>Check for pending refunds or deposits that may still be directed to the old account.</li>
<li>Ask how the remaining balance will be returned and whether any interest will be paid at closure.</li>
<li>If the account is a <a href="/blog/joint-bank-accounts-canada/">joint bank account</a>, confirm whether all holders must approve the closure.</li>
</ol>

<p>After closing, you can ask for a list of the accounts closed and products cancelled. FCAC says the credit bureaus usually take 30 to 90 days to update information on a credit report (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/transferring-products-services.html">FCAC</a>). Cancel online banking access only when you no longer have any products with that institution, and cut up old debit cards and cheques (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/opening-bank-account.html">FCAC</a>).</p>

<h2>Frequently asked questions</h2>

<h3>Can you switch banks without closing your old account?</h3>

<p>Yes. You can open a new account and keep the old one, although you may pay fees on both. Check whether keeping an unused account serves a purpose, such as receiving an expected refund.</p>

<h3>How long does it take to switch banks in Canada?</h3>

<p>The time depends on how many payments and products you move and when employers and billers process changes. FCAC advises leaving enough time to transfer money, receive new cards and update payments (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/transferring-products-services.html">FCAC</a>). Plan around your actual payment dates rather than a fixed number of days.</p>

<h3>Will switching banks hurt your credit?</h3>

<p>Changing a chequing account doesn't itself require borrowing. Applying for a new credit card or loan at the new institution is a separate credit application. Missing a payment during the transition can harm your credit, which is why monitoring both accounts matters.</p>

<h3>Can you close a bank account that is overdrawn?</h3>

<p>Ask the bank for the exact amount needed to bring the account to zero, including any fees or interest. FCAC notes that cancelling overdraft protection doesn't cancel what you owe (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/overdraft-protection.html">FCAC</a>). See <a href="/blog/bank-overdraft-canada/">bank overdrafts in Canada</a>.</p>

<h3>What if a payment arrives in the old account after it closes?</h3>

<p>Contact the payer and ask it to resend the payment to your new account, and contact the old bank to find out what happened to the funds. Keep the closure confirmation so you can show when the account ended.</p>

<h3>What if you forgot about an old bank account?</h3>

<p>Contact the institution where you opened it. If it has already been transferred as an unclaimed balance, the <a href="/blog/unclaimed-bank-balances-canada/">unclaimed bank balances guide</a> explains how to search for it.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/transferring-products-services.html">FCAC: Transferring your financial products and services to another financial institution</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts/chequing-accounts.html">FCAC: Chequing accounts</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-banking/branch-closure.html">FCAC: Branch closures: know your rights</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-banking/accounts-rights-responsibilities.html">FCAC: Opening a personal bank account: your rights</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/opening-bank-account.html">FCAC: Opening a bank account</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/deposit-insurance.html">FCAC: Deposit insurance in Canada</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/preauthorized-debit.html">FCAC: Pre-authorized debits (PAD)</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/overdraft-protection.html">FCAC: Getting overdraft protection</a>, reviewed January 2, 2027</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/best-no-fee-chequing-account-canada/">Simplii Financial No Fee Chequing vs CIBC Account Fees</a></li>
<li><a href="/blog/low-cost-bank-account-canada/">Low-Cost and No-Cost Bank Accounts in Canada: Who Qualifies</a></li>
<li><a href="/blog/unclaimed-bank-balances-canada/">Unclaimed Bank Balances in Canada: How to Find and Claim Your Money</a></li>
<li><a href="/blog/prepaid-cards-canada/">Prepaid Cards in Canada: Fees, Expiry Rules and Protections</a></li>
</ul>

<div class="cta-section">
<p><strong>Moving money into long-term savings as well?</strong></p>
<p>The Canadian Investing Guide explains how to start investing in Canada, including TFSAs, RRSPs, ETFs and choosing a brokerage. $29 CAD.</p>
<a href="/ebooks/investing-guide/" class="cta-button">Get The Canadian Investing Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const switchingBanksCanadaPost = batchPost({
  date: D,
  category: "Budgeting & Saving",
  categorySlug: "budgeting-saving",
  subcategory: "banking",
  slug: "switching-banks-canada",
  title: "How to Switch Banks in Canada and Close Your Old Account",
  excerpt: "Open the new account before closing the old one, move direct deposits and automatic payments, and check both accounts as payments come due. Here's a practical switching plan for Canadians.",
  content,
});
