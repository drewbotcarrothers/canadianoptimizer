import { batchFooter, batchPost } from './types';

const D = '2027-01-02';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on January 2, 2027. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with your financial institution or the Financial Consumer Agency of Canada, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
A prepaid card can help you set a firm spending limit because the money has to be loaded before you spend it. This guide in our <a href="/category/budgeting-saving/banking/">banking and accounts hub</a> explains the costs and protections that come with that convenience.
</div>

<p>Prepaid cards in Canada let you make purchases using money loaded onto the card in advance, and fees for activation, reloading or maintenance can reduce the usable balance (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC</a>). In 2027, funds on non-promotional prepaid cards issued by federally regulated institutions can't expire, although the card itself can (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-prepaid-products.html">FCAC</a>).</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>Identify the issuer, because federal prepaid card rules don't cover every card sold by retailers.</li>
<li>Register the card promptly to protect yourself if it's lost or stolen.</li>
<li>Hotels, gas stations and restaurants may place temporary holds on prepaid funds.</li>
<li>A prepaid card generally can't be cancelled for a full cash refund.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: A fee breakdown comparing two illustrated ways to use a reloadable prepaid card over six months, including loading frequency and small-balance leftover costs.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#what-is-a-prepaid-card">What is a prepaid card?</a></li>
<li><a href="#how-do-prepaid-cards-differ-from-gift-cards-debit-cards-and-credit-cards">How do prepaid cards differ from gift cards, debit cards and credit cards?</a></li>
<li><a href="#what-fees-do-prepaid-cards-charge">What fees do prepaid cards charge?</a></li>
<li><a href="#where-can-you-use-a-prepaid-card">Where can you use a prepaid card?</a></li>
<li><a href="#do-prepaid-cards-expire-in-canada">Do prepaid cards expire in Canada?</a></li>
<li><a href="#are-prepaid-card-balances-insured">Are prepaid card balances insured?</a></li>
<li><a href="#what-should-you-do-if-a-prepaid-card-is-lost-or-stolen">What should you do if a prepaid card is lost or stolen?</a></li>
<li><a href="#when-does-a-prepaid-card-make-sense">When does a prepaid card make sense?</a></li>
<li><a href="#how-do-you-use-a-prepaid-card-for-a-monthly-spending-budget">How do you use a prepaid card for a monthly spending budget?</a></li>
</ul>
</nav>

<h2 id="what-is-a-prepaid-card">What is a prepaid card?</h2>

<p>A prepaid card is a physical or electronic payment card that deducts purchases from a balance placed on it beforehand. Unlike a credit card, it generally doesn't lend you money. Depending on the card, you may be able to use it in stores, online, outside Canada or to withdraw cash (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC</a>).</p>

<p>The rules depend partly on who issued the card. Federally regulated financial institutions must provide specific disclosures and follow limits on certain charges. Those federal requirements don't apply in the same way to prepaid cards issued by provincially regulated institutions or retailers (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-prepaid-products.html">FCAC</a>). Find the issuer's name on the card or packaging before buying.</p>

<h2 id="how-do-prepaid-cards-differ-from-gift-cards-debit-cards-and-credit-cards">How do prepaid cards differ from gift cards, debit cards and credit cards?</h2>

<p>Prepaid cards use preloaded funds, debit cards draw directly from a bank account, and credit cards let you borrow. FCAC distinguishes gift cards as retailer or group-of-retailers cards that don't carry a payment card network logo; cards carrying such a logo are prepaid cards (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/gift-cards.html">FCAC</a>).</p>

<table>
<caption>Comparing prepaid cards with other payment methods</caption>
<thead><tr><th>Payment method</th><th>Where the money comes from</th><th>Main limitation</th><th>Loss protection</th></tr></thead>
<tbody>
<tr><td>Reloadable prepaid card</td><td>Funds loaded by the user</td><td>Merchant acceptance, loading limits and fees</td><td>Depends on registration and the issuer's terms</td></tr>
<tr><td>Promotional prepaid card</td><td>Award, loyalty or promotional program</td><td>Usually can't be reloaded; funds may expire</td><td>Depends on the issuer</td></tr>
<tr><td>Retailer gift card</td><td>Funds purchased or received for a retailer</td><td>Usable only at that retailer or group</td><td>Keep the receipt as proof of purchase</td></tr>
<tr><td>Debit card</td><td>Your bank account</td><td>Requires a bank account</td><td>Payment network commitments if you took reasonable care</td></tr>
<tr><td>Credit card</td><td>Credit provided by the lender</td><td>Must repay; interest applies to unpaid balances</td><td>Liability limits for unauthorized use</td></tr>
<tr><td>Secured credit card</td><td>Credit backed by a security deposit</td><td>Requires an application and deposit</td><td>Credit card protections apply</td></tr>
</tbody>
</table>

<p>Sources: <a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC prepaid cards</a>, <a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/gift-cards.html">FCAC gift cards</a> and <a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/protection-unauthorized-transactions.html">FCAC unauthorized transactions</a>.</p>

<p>If your goal is to establish a credit history, check whether the prepaid product reports anything to credit bureaus; don't assume that spending your own preloaded money builds credit. A <a href="/blog/best-secured-credit-cards-canada/">secured credit card</a> is designed as a credit product and is the more direct option to investigate for that purpose.</p>

<h2 id="what-fees-do-prepaid-cards-charge">What fees do prepaid cards charge?</h2>

<p>Prepaid cards may charge fees to activate, purchase, check the balance, withdraw cash, reload, replace or maintain the card. Not every card charges every fee, and the agreement should list those that apply (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC</a>).</p>

<p>An activation fee may be taken directly from the money on the card and isn't refundable. FCAC gives the example of a $50 card with a $4.95 activation fee, leaving $45.05 to spend (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC</a>). Check whether the price you pay at the cash register includes the activation fee or whether the fee will be deducted from the card.</p>

<div class="example-box">
<strong>Example: Illustrated cost of using a reloadable prepaid card</strong>
<p>Suppose you load $400 a month for 6 months, for a total of $2,400. The illustrated card charges $5 each time you reload, $3 a month to maintain the card and $2 for each ATM withdrawal.</p>
<div class="example-calculation"><div class="line"><span>Load once a month: six reloads</span><span>$30</span></div>
<div class="line"><span>Load four times a month: twenty-four reloads</span><span>$120</span></div>
<div class="line"><span>Monthly maintenance for six months</span><span>$18</span></div>
<div class="line"><span>Two ATM withdrawals a month</span><span>$24</span></div>
<div class="line"><span>Total fees with monthly loading and no ATM use</span><span>$48</span></div>
<div class="line"><span>Total fees with frequent loading and ATM use</span><span>$162</span></div></div>
</div>

<p>In the higher-cost pattern, fees equal 6.75% of the money loaded. With monthly loading and no cash withdrawals, they equal 2%. The difference comes entirely from how the card is used. If you need cash regularly, compare the card with a <a href="/blog/low-cost-bank-account-canada/">low-cost bank account</a>, and read about the separate charges that ATM operators may impose (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/atm-fees.html">FCAC</a>).</p>

<h3>What limits apply to prepaid card fees?</h3>

<p>Federally regulated issuers can impose maintenance charges only after one year from activation, unless the card is promotional or is reloadable and you expressly consented to earlier charges (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-prepaid-products.html">FCAC</a>). They can charge overdraft fees on a prepaid card only with your express consent; simply using the card doesn't count as consent.</p>

<p>If a federally regulated issuer increases or adds charges, it must send notice at least 30 days before the change and display a notice on its website for at least 60 days before the change (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-prepaid-products.html">FCAC</a>). Before issuing a card, it must also disclose the fees in an information box on the exterior packaging, if there is packaging.</p>

<h2 id="where-can-you-use-a-prepaid-card">Where can you use a prepaid card?</h2>

<p>You can use a prepaid card at merchants that accept that card, provided the available balance covers the purchase and any hold. A network-linked prepaid card issued by a financial institution can generally be used at most merchants accepting that network's credit cards, but some merchants don't accept prepaid cards (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC</a>).</p>

<p>Hotels, car rental agencies, restaurants and pay-at-the-pump gas stations may place temporary holds. A hold doesn't necessarily mean the money has been spent, but you can't use the held amount until it's released (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC</a>).</p>

<p>For example, suppose a card has $250 and a hotel places an illustrated hold of $100. Only $150 is available for other purchases while the hold remains. If you also need to pay for fuel and meals before the hotel releases the hold, keep a separate payment method available. Ask the hotel or rental company before booking whether it accepts prepaid cards for deposits.</p>

<p>Some reloadable prepaid cards can pay bills, but both the card and the biller must support that use (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC</a>). If you attach the card to a recurring subscription, find out what happens when the balance is too low or the card expires.</p>

<h2 id="do-prepaid-cards-expire-in-canada">Do prepaid cards expire in Canada?</h2>

<p>A prepaid card itself can expire, but federally regulated issuers can't set an expiry date on funds loaded onto their non-promotional prepaid cards. Promotional cards are different: their funds may expire, and the issuer must disclose this (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-prepaid-products.html">FCAC</a>).</p>

<p>If a card expires with money left on it, contact the issuer. It may send a new card or a cheque for the remaining balance, and it may charge a fee (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC</a>). Use promotional cards first if you have several, and put any expiry date in your calendar as soon as you receive one.</p>

<h2 id="are-prepaid-card-balances-insured">Are prepaid card balances insured?</h2>

<p>Prepaid card balances are not always covered by deposit insurance. Federally regulated issuers must tell you when CDIC doesn't insure the funds on the card (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-prepaid-products.html">FCAC</a>). Look for that statement before loading a large amount.</p>

<p>CDIC covers eligible deposits at member institutions, but it doesn't cover losses due to fraud or theft (<a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/deposit-insurance.html">FCAC</a>). For longer-term savings, a savings account with deposit insurance is generally a more suitable place to keep money. See <a href="/blog/cdic-coverage-explained-canada/">CDIC coverage in Canada</a>.</p>

<h2 id="what-should-you-do-if-a-prepaid-card-is-lost-or-stolen">What should you do if a prepaid card is lost or stolen?</h2>

<p>Report a lost or stolen prepaid card to the issuer immediately. FCAC says you must register your prepaid card to be protected from unauthorized transactions if it's lost or stolen, and in some cases losing an unregistered card is the same as losing cash (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC</a>).</p>

<p>You may not get back money spent before you reported the loss. The issuer may transfer remaining funds to a new card and charge a replacement fee. Sharing your PIN can also affect protection (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC</a>).</p>

<p>To make registration and recovery easier:</p>

<ol>
<li>Register the card when you receive it, using the issuer's official website or phone number.</li>
<li>Keep the receipt and a record of the card details somewhere separate from the card.</li>
<li>Save the issuer's toll-free number.</li>
<li>Check the balance regularly using a method that doesn't charge a fee, if one is available.</li>
<li>Load only what you expect to spend in the near future.</li>
</ol>

<p>For comparison, unauthorized transactions on bank debit and credit cards are covered by payment network commitments if the customer took reasonable care (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/protection-unauthorized-transactions.html">FCAC</a>). Don't assume the same terms apply to every prepaid card.</p>

<h2 id="when-does-a-prepaid-card-make-sense">When does a prepaid card make sense?</h2>

<p>A prepaid card can make sense when you want a defined budget for a particular type of spending, need to shop online without using your main bank card, or don't have access to other payment cards. It is less attractive as a permanent replacement for a bank account if repeated loading and withdrawal fees consume much of the balance.</p>

<p>Before buying, ask yourself where you'll use it, how often you'll reload it, whether you'll need cash and how long the money will stay on the card. If you receive a loan on a prepaid card, check for extra activation and usage costs; FCAC notes that some payday lenders provide funds this way (<a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC</a>).</p>

<h3>What happens to a small remaining balance?</h3>

<p>A small remaining balance can be spent by asking whether a merchant can split a purchase between two payment methods. Federally regulated issuers must disclose how you can use prepaid funds for partial payment (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-prepaid-products.html">FCAC</a>). Check the balance before going to the store so you know how much to put on the card.</p>

<p>Generally, you can't cancel a prepaid card and recover the money; some issuers allow cancellation and deduct a fee from the remaining balance (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC</a>).</p>

<h2 id="how-do-you-use-a-prepaid-card-for-a-monthly-spending-budget">How do you use a prepaid card for a monthly spending budget?</h2>

<p>Use a prepaid card for budgeting by choosing one category of spending, loading only that category's amount and reviewing the remaining balance during the month. For example, you might use a separate card for restaurant meals or online shopping while keeping rent and utilities on your bank account.</p>

<p>Suppose an illustrated household sets aside $120 a month for entertainment. If it loads the full amount at the beginning of the month, the card balance shows how much remains without requiring a separate spreadsheet. If the card charges a fee for each reload, loading once is cheaper than loading smaller amounts every week. At the end of the month, decide whether to carry any unused balance forward or reduce the next reload.</p>

<p>Keep a simple record of the initial load, each additional load, fees and purchases. If a merchant refunds a purchase, ask where the refund will be sent, especially if the original card has expired or been replaced. Don't discard the card details until you've resolved any outstanding refund.</p>

<p>If you plan to use the card while travelling, check whether it works outside Canada and read the agreement for restrictions and fees (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-prepaid-products.html">FCAC</a>). Carry another payment method in case a merchant declines prepaid cards or places a hold larger than expected.</p>

<h2>Frequently asked questions</h2>

<h3>Do you need a bank account to buy a prepaid card?</h3>

<p>Not necessarily. Prepaid cards can be bought online, by telephone or at retail businesses, and some are sold through retailers (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-prepaid-products.html">FCAC</a>). Whether a particular card can be reloaded from a bank account depends on its terms.</p>

<h3>Can a prepaid card go into overdraft?</h3>

<p>Some prepaid cards may allow overdrafts. A federally regulated issuer can charge overdraft fees only if you gave express consent (<a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-prepaid-products.html">FCAC</a>). Read more about <a href="/blog/bank-overdraft-canada/">bank overdrafts</a>.</p>

<h3>Does sales tax apply when buying a gift card?</h3>

<p>FCAC says you don't pay tax when buying a gift card; the retailer charges tax when you use it to buy a taxable item (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/gift-cards.html">FCAC</a>).</p>

<h3>Can you withdraw cash from a prepaid card?</h3>

<p>Some prepaid cards issued by financial institutions allow cash withdrawals, possibly for a fee. Promotional prepaid cards generally don't allow cash withdrawals (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC</a>).</p>

<h3>How do you check a prepaid card balance?</h3>

<p>You may be able to check online, on a mobile device, in store or by phone. Federally regulated issuers must provide a toll-free number for balance checks, although a fee may apply to some methods (<a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC</a>).</p>

<h3>Is a prepaid card a good choice for a teenager?</h3>

<p>It can limit spending to the amount loaded, which may help with budgeting. Check the issuer's age requirements, registration process and fees, and load small amounts so a lost card doesn't put a large balance at risk.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/prepaid-cards.html">FCAC: Prepaid cards</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-prepaid-products.html">FCAC: Prepaid cards: know your rights</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/payment/gift-cards.html">FCAC: Gift cards</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/protection-unauthorized-transactions.html">FCAC: Unauthorized credit and debit transactions: know your rights and responsibilities</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/atm-fees.html">FCAC: Automated teller machine (ATM) fees</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/banking/deposit-insurance.html">FCAC: Deposit insurance in Canada</a>, reviewed January 2, 2027</li>
<li><a href="https://www.canada.ca/en/financial-consumer-agency/services/loans/payday-loans.html">FCAC: Payday loans</a>, reviewed January 2, 2027</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/best-secured-credit-cards-canada/">Best Secured Credit Cards in Canada, Including Business</a></li>
<li><a href="/blog/low-cost-bank-account-canada/">Low-Cost and No-Cost Bank Accounts in Canada: Who Qualifies</a></li>
<li><a href="/blog/koho-review/">KOHO Review: Free Core Plan Pays 2% Interest</a></li>
<li><a href="/blog/joint-bank-accounts-canada/">Joint Bank Accounts in Canada: Rules, Risks and Shared Costs</a></li>
<li><a href="/blog/switching-banks-canada/">How to Switch Banks in Canada and Close Your Old Account</a></li>
<li><a href="/blog/pre-authorized-debits-canada/">Pre-Authorized Debits in Canada: How to Set Up and Cancel Them</a></li>
</ul>

<div class="cta-section">
<p><strong>Looking for a place to put money you don't need to spend?</strong></p>
<p>The Canadian Investing Guide explains how to start investing in Canada, including TFSAs, RRSPs, ETFs and choosing a brokerage. $29 CAD.</p>
<a href="/ebooks/investing-guide/" class="cta-button">Get The Canadian Investing Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const prepaidCardsCanadaPost = batchPost({
  date: D,
  category: "Budgeting & Saving",
  categorySlug: "budgeting-saving",
  subcategory: "banking",
  slug: "prepaid-cards-canada",
  title: "Prepaid Cards in Canada: Fees, Expiry Rules and Protections",
  excerpt: "Prepaid cards let you spend money loaded in advance, but activation, reloading and maintenance fees can reduce what's available. See how Canadian rules on fees, expiry and lost cards work.",
  content,
});
