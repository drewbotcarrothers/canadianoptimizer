import { batchFooter, batchPost } from './types';

const D = '2026-12-26';
const HUB = '/category/credit-cards/card-strategy/';
const CRA_PAY = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/pay-credit-card.html';
const CRA_THIRD = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/third-party-service-providers-cra.html';
const CRA_MAKE = 'https://www.canada.ca/en/revenue-agency/services/payments/payments-cra/individual-payments/make-payment.html';
const PAYSIMPLY = 'https://help.paymentsource.net/paysimply/en/articles/21-what-are-the-fees-for-paying-my-taxes-or-bills-wit';
const PLASTIQ = 'https://plastiq.com/cra/';
const PLASTIQ_PRICE = 'https://plastiq.com/pricing/';
const CHOOSE = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/choose-credit-card.html';
const FCAC_CARDS = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards.html';

const disclaimer = `General education, not tax, payment, or card advice. CRA payment-method rules come from Canada.ca pages read December 26, 2026. PaySimply's help centre, updated December 14, 2026, lists a 2.49% credit-card fee for CRA payments and 2.5% for other billers. Plastiq's CRA page lists 2.49%. Plastiq's pricing page lists a 2.99% card fee. Example payment amounts and reward rates are illustrations. Confirm the live fee, whether the charge earns rewards, and the CRA due date before you pay.`;

const content = `<div class="container">

    <div class="hook">
        The CRA does not take a credit card directly. A third-party fee can cost more than the rewards the payment earns. <span class="highlight">PaySimply lists a 2.49% credit-card fee on CRA payments.</span> The rest of the card-system decisions sit in the <a href="${HUB}">card strategy hub</a>.
    </div>

    <p>You can pay some CRA amounts by credit card only through a listed third-party provider. The CRA says it does not accept credit cards directly, and that credit-card payments can currently be made through PaySimply or Plastiq. PaySimply's help centre lists a 2.49% fee on CRA credit-card payments. The fee has to be smaller than the rewards, and the statement still has to be paid in full.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${CRA_PAY}">CRA</a> says it does not accept payments directly by credit card or Interac e-Transfer. Credit-card payments currently go through PaySimply or Plastiq.</li>
            <li><a href="${PAYSIMPLY}">PaySimply</a> lists a 2.49% credit-card fee for CRA payments, 2.5% for other billers, 1.5% for debit, and 1.0% for Interac e-Transfer. The help page was updated December 14, 2026.</li>
            <li><a href="${PLASTIQ}">Plastiq's CRA page</a> says the credit-card fee is 2.49%.</li>
            <li>CRA My Payment accepts debit, not credit cards. Online banking from a Canadian account is a no-card-fee route on CRA's payment page.</li>
            <li>This page does not recommend paying tax by card. If the statement is not paid in full, interest usually exceeds any reward.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: CRA's third-party card-payment rule set beside PaySimply's and Plastiq's published 2.49% CRA fees, with a labelled $5,000 illustration that compares the fee with a 1% and a 2% reward rate.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#cra">Can you pay the CRA with a credit card?</a></li>
            <li><a href="#fees">What do the listed providers charge?</a></li>
            <li><a href="#example">A labelled $5,000 illustration</a></li>
            <li><a href="#bonus">When does a card payment help a minimum spend?</a></li>
            <li><a href="#bills">What about rent and other bills?</a></li>
            <li><a href="#steps">How do you decide?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="cra">Can you pay the CRA with a credit card?</h2>
    <p>Not directly. <a href="${CRA_MAKE}">CRA's make-a-payment page</a> says My Payment accepts debit, including some mobile wallets, and that you cannot use credit cards with My Payment. The same page lists credit card as a method that some third-party providers accept, and says those providers charge service fees.</p>
    <p><a href="${CRA_THIRD}">CRA's third-party provider page</a> says credit card payments can currently only be made through PaySimply or Plastiq, and that Interac e-Transfer payments can only be made through PaySimply. CRA says it does not endorse those companies. You remain responsible for the payment reaching CRA by the due date. CRA says processing times vary by provider, and the account is usually updated within 2 to 3 business days after the payment is received.</p>
    <p>CRA's third-party payment page lists PaySimply for individual T1 amounts owing and instalments, among other payments. Plastiq's list on that page includes individual T1 amounts owing and instalments. Confirm that your specific payment type is on the provider's list before you start.</p>

    <h2 id="fees">What do the listed providers charge?</h2>
    <p>PaySimply's help centre, updated December 14, 2026, lists a 2.49% credit-card fee for CRA payments, 2.5% for all other billers, 1.5% for debit, and 1.0% for Interac e-Transfer. In-person Canada Post cash or debit fees on that page are $3.95 from $1.00 to $1,000.00, $5.95 from $1,000.01 to $2,000.00, and $7.95 from $2,000.01 to $3,000.00.</p>
    <p><a href="${PLASTIQ}">Plastiq's CRA page</a> says "Pay just 2.49%." <a href="${PLASTIQ_PRICE}">Plastiq's pricing page</a>, read December 26, 2026, lists a 2.99% card-payment fee. Use the CRA page for a CRA payment, and confirm the fee on the checkout screen before you pay.</p>

    <div class="table-wrapper">
        <table>
            <caption>Published fees for paying the CRA, reviewed December 26, 2026</caption>
            <thead>
                <tr><th>Route</th><th>Published fee</th><th>Source</th></tr>
            </thead>
            <tbody>
                <tr><td>Online banking or CRA My Payment debit</td><td>No credit-card fee on CRA's pages</td><td>CRA make-a-payment page</td></tr>
                <tr class="highlight-row"><td>PaySimply credit card, CRA</td><td>2.49%</td><td>PaySimply help centre, updated December 14, 2026</td></tr>
                <tr><td>Plastiq credit card, CRA</td><td>2.49%</td><td>Plastiq CRA page</td></tr>
                <tr><td>PaySimply Interac e-Transfer</td><td>1.0%</td><td>PaySimply help centre</td></tr>
                <tr><td>PaySimply debit card</td><td>1.5%</td><td>PaySimply help centre</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table copies published fees. A card issuer may also treat a tax payment as a cash-like transaction that earns no rewards or accrues cash-advance interest. Read the card agreement. FCAC's <a href="${CHOOSE}">choosing-a-card page</a> notes that cash advances and cash-like transactions sit outside the usual purchase treatment.</p>

    <h2 id="example">What does a labelled $5,000 illustration show?</h2>
    <p>The illustration uses the published 2.49% CRA card fee. Reward rates are labelled illustrations, not a card's published earn table.</p>

    <div class="example-box">
        <strong>Example: illustration of a $5,000 CRA payment at a 2.49% fee</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration CRA amount</span><span>$5,000</span></div>
            <div class="line"><span>Fee at 2.49%</span><span>$124.50</span></div>
            <div class="line"><span>Illustration 1% reward on $5,000</span><span>$50.00</span></div>
            <div class="line"><span>Illustration 2% reward on $5,000</span><span>$100.00</span></div>
            <div class="line total"><span>Net cost at 1% / at 2%</span><span>$74.50 / $24.50</span></div>
        </div>
        <p>$5,000 × 2.49% = $124.50. A 1% reward leaves a $74.50 net cost. A 2% reward leaves a $24.50 net cost. Neither illustration includes a reward on the fee itself. If the issuer pays no rewards on tax payments, the net cost is the full $124.50, plus interest if the statement is not paid in full.</p>
    </div>

    <div class="chart-container">
        <h3>Illustration net cost of a $5,000 CRA card payment at 2.49%</h3>
        <div class="bar-chart">
            <div class="bar-item">
                <div class="bar-label">0%</div>
                <div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>$124.50</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">1%</div>
                <div class="bar-wrapper"><div class="bar" style="width: 60%;"><span>$74.50</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">2%</div>
                <div class="bar-wrapper"><div class="bar" style="width: 20%;"><span>$24.50</span></div></div>
            </div>
        </div>
        <p>Even a 2% illustration reward does not cover a 2.49% fee on this $5,000 payment. The bars are the illustration net costs, not a recommendation to pay by card.</p>
    </div>

    <h2 id="bonus">When does a card payment help a minimum spend?</h2>
    <p>A tax payment can help meet a welcome-bonus minimum spend if the issuer counts the charge as eligible spend and the fee is smaller than the bonus value you will actually redeem. That is a first-year case, not an ongoing reason to pay every bill by card. Welcome-bonus math is <a href="/blog/credit-card-welcome-bonus-math-canada/">welcome bonus math</a>. Minimum-spend rules are <a href="/blog/card-churning-minimum-spend/">card churning and minimum spend</a>.</p>
    <p>If the bonus requires $5,000 of spend and ordinary household spend will not reach it, a tax payment is one way to close the gap. Price the fee first. If the bonus is worth less than the fee, pay CRA by online banking.</p>

    <div class="example-box">
        <strong>Example: illustration of a minimum-spend gap</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration minimum spend</span><span>$5,000</span></div>
            <div class="line"><span>Illustration ordinary spend already planned</span><span>$3,200</span></div>
            <div class="line"><span>Gap</span><span>$1,800</span></div>
            <div class="line"><span>Fee on $1,800 at 2.49%</span><span>$44.82</span></div>
            <div class="line total"><span>Illustration bonus value needed to beat the fee</span><span>More than $44.82</span></div>
        </div>
        <p>$1,800 × 2.49% = $44.82. The bonus has to be worth more than that fee, after any annual fee, and the statement has to be paid in full. The $5,000 and $3,200 figures are illustrations, not a current card offer.</p>
    </div>

    <h2 id="bills">What about rent and other bills?</h2>
    <p>PaySimply lists a 2.5% credit-card fee for billers other than the CRA. A landlord or municipality may or may not accept cards directly. If a third party is required, the same fee-versus-reward test applies. <a href="${CHOOSE}">FCAC's choosing-a-card page</a> notes that a merchant may add a surcharge, except in Quebec, and that the surcharge may be up to 2.4%. A surcharge and a third-party fee are different charges. Read the checkout screen.</p>
    <p>Do not pay a bill by card to delay a cash shortfall unless the interest has been priced. A purchase rate near 20% is more expensive than most card rewards. FCAC says to pay the balance in full if interest is to be avoided. The rewards calculator can test a stack after the fee is known: <a href="/blog/credit-card-rewards-calculator/">credit card rewards calculator</a>.</p>

    <h2 id="steps">How do you decide?</h2>
    <p>Use a card only when the reward or bonus is worth more than the published fee and the statement will be paid in full. Otherwise use a no-card-fee CRA method such as online banking.</p>
    <ol>
        <li>Check whether CRA or the biller accepts a no-fee method you can use, such as online banking.</li>
        <li>If a card is the only way to meet a minimum spend, read the provider's live fee.</li>
        <li>Ask the issuer whether the charge earns rewards or is treated as cash-like.</li>
        <li>Subtract the fee from the reward or bonus value.</li>
        <li>Pay early enough for the provider's processing time. CRA says you are responsible for the due date.</li>
        <li>Pay the card statement in full.</li>
    </ol>

    <div class="flowchart">
        <div class="flow-node decision">Is the reward or bonus worth more than the published fee, and will the statement be paid in full?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: a card payment can be priced. Confirm the fee on the checkout screen.</div>
            <div class="flow-node result">No: use online banking, debit through My Payment, or another no-card-fee CRA method.</div>
        </div>
    </div>
    <p>The flowchart is a fee test. It is not a reason to carry a tax balance on a credit card.</p>

    <div class="warning-box">
        <strong>Watch out:</strong> assuming CRA accepts cards directly, using a 2.99% general Plastiq fee when the CRA page says 2.49%, and treating a tax payment as free spend when the issuer codes it as a cash advance.
    </div>

    <ul class="checklist">
        <li>Confirm the payment type is accepted by PaySimply or Plastiq.</li>
        <li>Read the live fee, including any fee on the fee.</li>
        <li>Confirm rewards eligibility with the issuer.</li>
        <li>Leave processing time before the CRA due date.</li>
        <li>Keep the provider receipt and check CRA My Account.</li>
        <li>Pay the card in full.</li>
    </ul>

    <div class="example-box">
        <strong>Example: script for the card issuer</strong>
        <p>"If the CRA is paid through PaySimply or Plastiq, does the charge earn rewards, or is it treated as a cash-like transaction? Does it count toward a minimum-spend bonus? What interest rate applies if the statement is not paid in full?"</p>
    </div>

    <h2>When should you get advice?</h2>
    <p>Talk to CRA or a tax professional if you cannot pay by the due date. A card payment does not erase a late-filing or arrears problem. CRA's payment hub describes payment arrangements. Interest on unpaid tax is a separate cost from the card fee.</p>

    <h2>Frequently asked questions</h2>
    <h3>Does the CRA accept credit cards directly?</h3>
    <p>No. CRA says it does not accept payments directly by credit card or Interac e-Transfer. Credit-card payments currently go through PaySimply or Plastiq.</p>
    <h3>What fee does PaySimply charge to pay the CRA by credit card?</h3>
    <p>PaySimply's help centre, updated December 14, 2026, lists a 2.49% credit-card fee for CRA payments.</p>
    <h3>What fee does Plastiq charge for CRA payments?</h3>
    <p>Plastiq's CRA page says 2.49%. Confirm the fee on the payment screen.</p>
    <h3>Can a credit card be used with CRA My Payment?</h3>
    <p>No. CRA says My Payment accepts debit and that you cannot use credit cards with My Payment.</p>
    <h3>Is a 2% reward enough to cover a 2.49% fee?</h3>
    <p>No. On the $5,000 illustration, a 2% reward is $100 and the 2.49% fee is $124.50. The reward would need to exceed the fee, and the statement would still need to be paid in full.</p>
    <h3>How long does a third-party CRA payment take to show?</h3>
    <p>CRA says the account is usually updated within 2 to 3 business days after the payment is received, and that you should set the payment up well before the due date.</p>
    <h3>Can rent be paid with a credit card?</h3>
    <p>Only if the landlord or a third-party service accepts cards. PaySimply lists a 2.5% credit-card fee for billers other than the CRA. Price the fee against the reward.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CRA_PAY}">Canada Revenue Agency: pay through a third-party payment service provider</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_THIRD}">Canada Revenue Agency: third-party payment service providers</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_MAKE}">Canada Revenue Agency: make a payment, including My Payment debit rules</a>, reviewed December 26, 2026</li>
        <li><a href="${PAYSIMPLY}">PaySimply Help Centre: fees for taxes and bills, updated December 14, 2026</a>, reviewed December 26, 2026</li>
        <li><a href="${PLASTIQ}">Plastiq: pay CRA taxes by credit card</a>, reviewed December 26, 2026</li>
        <li><a href="${PLASTIQ_PRICE}">Plastiq: pricing, including the 2.99% card-payment fee</a>, reviewed December 26, 2026</li>
        <li><a href="${CHOOSE}">Financial Consumer Agency of Canada: choosing a credit card</a>, reviewed December 26, 2026</li>
        <li><a href="${FCAC_CARDS}">Financial Consumer Agency of Canada: credit cards hub</a>, reviewed December 26, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/authorized-user-supplementary-credit-card-canada/">Authorized-user cards</a></li>
        <li><a href="/blog/credit-card-product-switch-downgrade-canada/">Product switch and downgrade</a></li>
        <li><a href="/blog/two-player-credit-card-strategy-canada/">Two-player card strategy</a></li>
        <li><a href="/blog/credit-card-annual-fee-waiver-and-retention-canada/">Annual fee waivers and retention</a></li>
        <li><a href="/blog/credit-card-welcome-bonus-math-canada/">Welcome bonus math</a></li>
        <li><a href="/blog/card-churning-minimum-spend/">Minimum spend</a></li>
        <li><a href="/blog/credit-card-rewards-calculator/">Rewards calculator</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A card fee is a tax-payment cost. Online banking usually is not.</strong></p>
        <p>The 2026 tax guide is the filing companion. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Credit Cards', disclaimer)}

</div>`;

export const payingTaxesAndBillsWithCreditCardCanadaPost = batchPost({
  date: D,
  category: 'Credit Cards',
  categorySlug: 'credit-cards',
  subcategory: 'card-strategy',
  slug: 'paying-taxes-and-bills-with-credit-card-canada',
  title: 'Paying CRA Taxes and Bills with a Credit Card in Canada',
  excerpt:
    'CRA does not take credit cards directly. PaySimply and Plastiq list a 2.49% CRA card fee. The fee must beat the reward, and the card must be paid in full.',
  content,
});
