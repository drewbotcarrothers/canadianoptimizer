import { batchFooter, batchPost } from './types';

const D = '2026-12-26';
const HUB = '/category/credit-cards/card-strategy/';
const CHOOSE = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/choose-credit-card.html';
const RIGHTS = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html';
const CANCEL = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/cancel-credit-card.html';
const SCORE = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/improve-credit-score.html';
const SCOTIA = 'https://www.scotiabank.com/ca/en/personal/credit-cards/american-express/gold-card.html';
const ULT = 'https://www.scotiabank.com/ca/en/personal/bank-accounts/chequing-accounts/ultimate-package.html';

const disclaimer = `General education, not card or banking advice. FCAC fee and cancellation rules come from pages read December 26, 2026. Scotiabank's Gold American Express page lists a $120 annual fee, waived with an eligible bank account, and a $29 supplementary fee. Scotiabank's Ultimate Package page lists a $30.95 monthly account fee, waived at a $6,000 daily balance or a $100,000 Total Relationship Balance, and an annual fee rebate of up to $150 on one eligible card. Example spend amounts are illustrations. Confirm the live fee, waiver, and rebate before you keep or close a card.`;

const content = `<div class="container">

    <div class="hook">
        An annual fee is a bill, and a waiver is a condition, not a personality trait of the card. <span class="highlight">Scotiabank lists a $120 Gold American Express fee, waived with an eligible bank account.</span> The rest of the card-system decisions sit in the <a href="${HUB}">card strategy hub</a>.
    </div>

    <p>A Canadian card annual fee is worth paying only when rewards and benefits you will actually use exceed the fee after any waiver. The Financial Consumer Agency of Canada says to subtract the annual fee from the estimated reward value. Scotiabank's Ultimate Package can rebate up to $150 of one eligible card's annual fee, and the package itself has a $30.95 monthly fee unless waived.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${CHOOSE}">FCAC</a> says to estimate a year's rewards and subtract the annual fee. If the result is negative, the card is not worth the fee on that math.</li>
            <li><a href="${SCOTIA}">Scotiabank</a> lists the Gold American Express annual fee as $120, waived with an eligible bank account, and supplementary cards at $29 a year.</li>
            <li><a href="${ULT}">Scotiabank's Ultimate Package</a> lists a $30.95 monthly fee, waived with $6,000 in the account or a $100,000 Total Relationship Balance every day of the month, and an annual fee rebate of up to $150 on one eligible card.</li>
            <li>A retention offer is an issuer conversation. This page does not quote a standard retention bonus, because FCAC and the issuers do not publish one national figure.</li>
            <li>Closing a card to avoid a fee can affect credit history. FCAC says keeping accounts open may help a score.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FCAC's fee-minus-rewards test set beside Scotiabank's published $120 card fee, $30.95 package fee, and up-to-$150 rebate, with a labelled illustration that prices the package fee against the card-fee rebate.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#test">How do you test an annual fee?</a></li>
            <li><a href="#waiver">How do bank-account waivers work?</a></li>
            <li><a href="#package">What does the package fee cost?</a></li>
            <li><a href="#retention">What is a retention offer?</a></li>
            <li><a href="#example">A labelled break-even illustration</a></li>
            <li><a href="#decide">Keep, switch, or cancel?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="test">How do you test whether an annual fee is worth paying?</h2>
    <p>FCAC says to estimate the rewards you may earn in a year and subtract the annual fee. Its cash-back example uses an $85 fee and 1% on $4,800 of spend, which is $48 of rewards and a $37 loss after the fee. The same page says cards with an annual fee usually offer extra rewards or a lower interest rate, and that some no-fee cards offer similar rewards.</p>
    <p>Use last year's actual earn, not the marketing rate on spend you will not make. Subtract the fee you will actually pay after any waiver. Ignore a welcome bonus in the ongoing test. The bonus is a first-year item. Ongoing math is <a href="/blog/credit-card-annual-fee-vs-no-fee-canada/">annual fee versus no fee</a>.</p>
    <p>FCAC also says interest on a carried balance can wipe out rewards. The test assumes the statement is paid in full. If it is not, the purchase rate is the first number to read. Scotiabank's Gold page lists 21.99% on purchases.</p>

    <h2 id="waiver">How do bank-account fee waivers work?</h2>
    <p>Some issuers waive or rebate a card fee if you hold an eligible chequing package. Scotiabank's Gold American Express page says the $120 annual fee is waived with an eligible bank account. The Ultimate Package page says that if you open that account, you receive an annual fee rebate of up to $150 on one eligible card, each year, while both the card and the package stay open and in good standing.</p>
    <p>The Ultimate Package page lists eligible cards that include the Scotiabank Gold American Express, Passport Visa Infinite +, Passport Visa Infinite Privilege, Scotia Momentum Visa Infinite +, and Value Visa. Each package receives only one rebate, even if more than one eligible card is held. The rebate cannot be combined with another annual-fee rebate or waiver. If the card fee is above $150, you pay the difference.</p>
    <p>A waiver tied to a package is not free if the package fee is not waived. Price both fees together.</p>

    <h2 id="package">What does the package fee cost if it is not waived?</h2>
    <p>Scotiabank's Ultimate Package page lists a monthly account fee of $30.95, or $0 if you hold $6,000 or more in the account every day of the month, or a Total Relationship Balance of $100,000 across eligible accounts every day of the month. Seniors aged 60 and up receive a monthly discount of up to $7. The page lists the senior monthly fee as $23.95.</p>
    <p>$30.95 × 12 = $371.40 a year if the package fee is never waived. That is more than a $120 card fee. A waiver that requires a package you would not otherwise hold can cost more than it saves, unless the $6,000 or $100,000 waiver conditions are met every day of the month.</p>

    <div class="table-wrapper">
        <table>
            <caption>Scotiabank Gold American Express and Ultimate Package figures, reviewed December 26, 2026</caption>
            <thead>
                <tr><th>Item</th><th>Published figure</th><th>Waiver or condition</th></tr>
            </thead>
            <tbody>
                <tr><td>Gold Amex annual fee</td><td>$120</td><td>Waived with an eligible bank account</td></tr>
                <tr><td>Supplementary card</td><td>$29 a year</td><td>Listed separately from the primary fee</td></tr>
                <tr><td>Ultimate Package monthly fee</td><td>$30.95</td><td>$0 with $6,000 daily balance or $100,000 relationship balance</td></tr>
                <tr class="highlight-row"><td>Card-fee rebate on Ultimate Package</td><td>Up to $150</td><td>One eligible card; cannot combine with another rebate</td></tr>
                <tr><td>Purchase interest, Gold Amex</td><td>21.99%</td><td>Applies if the balance is not paid in full</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table copies Scotiabank's pages. Other banks publish their own packages. Do not apply these figures to a different issuer.</p>

    <h2 id="retention">What is a retention offer?</h2>
    <p>A retention offer is a concession an issuer may make when you say you are considering closing or downgrading a card. It can be a fee rebate, bonus points, or a product switch. There is no FCAC rule that requires an issuer to make a retention offer, and this page does not quote a typical amount. Ask, write down the offer, and compare it with the fee test.</p>
    <p>Federally regulated issuers must disclose annual fees in the information box. If the agreement changes, FCAC says many changes require at least 30 days' written notice. A retention promise made by phone should be confirmed on the next statement.</p>
    <p>If the issuer will not waive the fee and the earn does not cover it, a same-account downgrade can keep the history. That process is <a href="/blog/credit-card-product-switch-downgrade-canada/">product switch and downgrade</a>.</p>

    <h2 id="example">What does a labelled break-even illustration show?</h2>
    <p>The illustration uses Scotiabank's published fees. The spend and earn rate are labelled illustrations.</p>

    <div class="example-box">
        <strong>Example: illustration of a $120 fee against a package that is not waived</strong>
        <div class="example-calculation">
            <div class="line"><span>Card fee without waiver</span><span>$120</span></div>
            <div class="line"><span>Ultimate Package fee if never waived: $30.95 × 12</span><span>$371.40</span></div>
            <div class="line"><span>Card-fee rebate, up to</span><span>$150</span></div>
            <div class="line total"><span>Net package cost after a $120 rebate</span><span>$251.40</span></div>
        </div>
        <p>$371.40 − $120 = $251.40 if the package fee is paid all year and the rebate covers a $120 card fee. The rebate can be up to $150, so a $120 fee can be fully rebated, but the package fee remains unless the balance conditions are met. If the $6,000 daily-balance waiver applies, the package fee is $0 and the card rebate is the useful piece.</p>
    </div>

    <div class="example-box">
        <strong>Example: FCAC-style rewards test on illustration spend</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration annual spend</span><span>$12,000</span></div>
            <div class="line"><span>Illustration 1.5% cash back</span><span>$180</span></div>
            <div class="line"><span>Card fee</span><span>$120</span></div>
            <div class="line total"><span>Net after fee</span><span>$60</span></div>
        </div>
        <p>$12,000 × 1.5% = $180, minus $120 = $60. The 1.5% rate is an illustration, not a Scotiabank earn rate. If the fee is waived, the illustration net is $180. If the household carries a balance, stop the test and price the interest.</p>
    </div>

    <h2 id="decide">Should you keep, switch, or cancel?</h2>
    <p>Keep the card if last year's earn and used benefits beat the fee after any real waiver. If they do not, ask for a retention offer or a same-account downgrade before closing.</p>
    <div class="flowchart">
        <div class="flow-node decision">After any real waiver, does last year's earn plus benefits you used beat the fee?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: keep the card and put the next fee date on a calendar.</div>
            <div class="flow-node result">No: ask for a retention offer or a same-account downgrade. Close only after moving recurring charges, using FCAC's cancellation steps.</div>
        </div>
    </div>
    <p>The flowchart uses last year's facts. A welcome bonus that will not repeat is not part of the keep test.</p>

    <ul class="checklist">
        <li>Write the fee date 30 days ahead.</li>
        <li>Add last year's rewards in dollars you actually redeemed.</li>
        <li>Subtract the fee you will pay after any waiver.</li>
        <li>Price the bank-package fee if the waiver depends on it.</li>
        <li>Ask for a retention offer and get it in writing.</li>
        <li>If you close, follow FCAC: call, get written confirmation, move recurring charges, check the report in about 30 days.</li>
    </ul>

    <div class="example-box">
        <strong>Example: script for a retention call</strong>
        <p>"The annual fee posts on [date]. Last year the redeemed rewards were [amount] and the benefit used was [benefit]. The decision is whether to keep the card. Is a fee waiver, rebate, or same-account downgrade available? Please confirm any offer in writing."</p>
    </div>

    <div class="warning-box">
        <strong>Watch out:</strong> opening a $30.95 package only to waive a $120 card fee, counting a welcome bonus as ongoing earn, and closing the oldest card without asking for a downgrade. FCAC says closing an older account can hurt history and utilization.
    </div>

    <h2>How do you calendar the fee so the decision is not made on the statement?</h2>
    <p>Put the fee date on a calendar 30 days ahead. In that window, add last year's redeemed rewards, list benefits actually used, and check whether a bank-account waiver still applies. A waiver that depended on a package you closed in June will not be there in December. Scotiabank's Ultimate Package rebate requires both the card and the package to be open and in good standing.</p>
    <p>If the package fee is not waived, include it. A $30.95 monthly fee is $371.40 a year. Waiving a $120 card fee by opening that package is a loss unless the package fee is itself waived by the $6,000 daily balance or the $100,000 relationship balance, or unless you wanted the package for other reasons. Price the bundle, not the card fee alone.</p>
    <p>A first-year fee rebate is not a waiver of year two. FCAC's rewards test is an annual test. Run it again before the second fee posts. A card that won on a welcome bonus can lose on ordinary earn. Welcome-bonus math is a separate page. This page is the ongoing fee.</p>
    <p>If you decide to cancel, FCAC's steps are: contact the issuer, get written confirmation, destroy the card, move recurring payments, and check the credit report after about 30 days. Redeem or transfer rewards first if the issuer's rules say a closure forfeits them. Ask that question on the retention call, before you cancel.</p>
    <p>A downgrade can be the middle path. If the issuer will move the account to a no-fee or lower-fee product, the history can stay. If the issuer will only close and reopen, FCAC's inquiry and account-age rules apply. Ask which process you are being offered.</p>

    <h2>When should you keep a fee card even if the earn is close?</h2>
    <p>Keep it if a benefit you would otherwise buy, such as insurance you actually need, covers the gap, and only after you read the certificate. Do not count a lounge visit you will not take. Lounge rules are <a href="/blog/credit-card-airport-lounge-travel-portal-canada/">airport lounges and travel portals</a>.</p>

    <h2>Frequently asked questions</h2>
    <h3>How can a cardholder tell if an annual fee is worth it?</h3>
    <p>FCAC says estimate the rewards for a year and subtract the annual fee. Use benefits you will actually use. If you carry a balance, interest usually dominates the fee.</p>
    <h3>Is the Scotiabank Gold American Express fee waived?</h3>
    <p>Scotiabank's card page says the $120 annual fee is waived with an eligible bank account. Confirm that your account is on the eligible list.</p>
    <h3>What does Scotiabank's Ultimate Package cost?</h3>
    <p>The package page lists $30.95 a month, or $0 if you hold $6,000 in the account or a $100,000 Total Relationship Balance every day of the month.</p>
    <h3>How much is the Ultimate Package card-fee rebate?</h3>
    <p>Scotiabank says up to $150 on one eligible card, each year, while the package and the card stay open and in good standing. It cannot be combined with another rebate.</p>
    <h3>Are issuers required to make a retention offer?</h3>
    <p>No national FCAC rule requires a retention offer. You can ask. Get any offer in writing.</p>
    <h3>Should a card be closed when the fee posts?</h3>
    <p>Not automatically. Ask for a downgrade first. FCAC says keeping accounts open may help a credit score. If you close, get written confirmation.</p>
    <h3>Does a supplementary card have its own fee?</h3>
    <p>Often yes. Scotiabank's Gold page lists $29 a year for supplementary cards. FCAC says the second-card fee is typically lower than the first-card fee.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CHOOSE}">Financial Consumer Agency of Canada: choosing a credit card, annual fees, and rewards math</a>, reviewed December 26, 2026</li>
        <li><a href="${RIGHTS}">Financial Consumer Agency of Canada: credit card information-box and change-notice rights</a>, reviewed December 26, 2026</li>
        <li><a href="${CANCEL}">Financial Consumer Agency of Canada: cancelling a credit card</a>, reviewed December 26, 2026</li>
        <li><a href="${SCORE}">Financial Consumer Agency of Canada: keeping accounts open and credit scores</a>, reviewed December 26, 2026</li>
        <li><a href="${SCOTIA}">Scotiabank: Gold American Express annual fee, waiver, and supplementary fee</a>, reviewed December 26, 2026</li>
        <li><a href="${ULT}">Scotiabank: Ultimate Package monthly fee, waiver conditions, and card-fee rebate</a>, reviewed December 26, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/authorized-user-supplementary-credit-card-canada/">Authorized-user cards</a></li>
        <li><a href="/blog/credit-card-product-switch-downgrade-canada/">Product switch and downgrade</a></li>
        <li><a href="/blog/two-player-credit-card-strategy-canada/">Two-player card strategy</a></li>
        <li><a href="/blog/paying-taxes-and-bills-with-credit-card-canada/">Paying taxes and bills with a card</a></li>
        <li><a href="/blog/credit-card-annual-fee-vs-no-fee-canada/">Annual fee versus no fee</a></li>
        <li><a href="/blog/credit-card-rewards-calculator/">Rewards calculator</a></li>
        <li><a href="/blog/best-credit-cards-canada/">Best credit cards in Canada</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A waiver is useful only after the package fee is priced.</strong></p>
        <p>The 2026 tax guide is the filing companion. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Credit Cards', disclaimer)}

</div>`;

export const creditCardAnnualFeeWaiverAndRetentionCanadaPost = batchPost({
  date: D,
  category: 'Credit Cards',
  categorySlug: 'credit-cards',
  subcategory: 'card-strategy',
  slug: 'credit-card-annual-fee-waiver-and-retention-canada',
  title: 'Credit Card Annual Fee Waivers and Retention in Canada',
  excerpt:
    'FCAC says subtract the annual fee from rewards you will earn. Scotiabank lists a $120 fee, waived with an eligible account, and a package fee of $30.95.',
  content,
});
