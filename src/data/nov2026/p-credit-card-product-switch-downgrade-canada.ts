import { batchFooter, batchPost } from './types';

const D = '2026-12-26';
const HUB = '/category/credit-cards/card-strategy/';
const SCORE = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/improve-credit-score.html';
const CANCEL = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/cancel-credit-card.html';
const CHOOSE = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/choose-credit-card.html';
const RIGHTS = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html';
const JOINT = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/joint-credit-card.html';

const disclaimer = `General education, not credit or card advice. Credit-history, inquiry, and cancellation rules come from Financial Consumer Agency of Canada pages read December 26, 2026. FCAC does not publish a national product-switch rule for every issuer. Example balances and fees are illustrations. Confirm with the issuer whether a switch is a product change on the same account or a new application, and whether a hard inquiry will be made.`;

const content = `<div class="container">

    <div class="hook">
        Closing a card to escape a fee can shorten the credit history you already paid to build. <span class="highlight">FCAC says keeping accounts open and active may help a credit score, and a new application is a hard inquiry.</span> The rest of the card-system decisions sit in the <a href="${HUB}">card strategy hub</a>.
    </div>

    <p>A product switch or downgrade asks the issuer to change the card on an existing account, often to a lower-fee product. The Financial Consumer Agency of Canada says keeping accounts open helps maintain credit history, and that a credit-card application is a hard inquiry. Whether a switch avoids a new inquiry is an issuer rule. Ask before you apply for a replacement card.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${SCORE}">FCAC</a> says keeping accounts open and active for a long time may help improve a credit score, and closing an older account loses older history and reduces available credit.</li>
            <li>FCAC lists credit-card applications as hard inquiries that appear on the credit report and affect the score.</li>
            <li>FCAC says opening a new card and closing the old one may hurt the score more than opening the new card alone.</li>
            <li><a href="${CANCEL}">FCAC</a> says cutting up a card, letting it expire, or not using it does not cancel the account. Ask for written confirmation of a closure.</li>
            <li>This page does not quote a bank's product-switch policy. Issuers differ. Ask whether the account number, age, and limit stay the same.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FCAC's keep-the-old-account rule set beside the hard-inquiry rule, with a labelled illustration that compares closing a fee card against asking for a same-account downgrade, without inventing an issuer's switch policy.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#switch">What is a product switch?</a></li>
            <li><a href="#history">Why does account age matter?</a></li>
            <li><a href="#inquiry">When does a hard inquiry happen?</a></li>
            <li><a href="#close">What does closing the card do?</a></li>
            <li><a href="#example">A labelled keep-or-close illustration</a></li>
            <li><a href="#steps">How do you ask for a downgrade?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="switch">What is a credit card product switch in Canada?</h2>
    <p>A product switch, sometimes called a product transfer or downgrade, is a request to move an existing account to a different card product. The useful version keeps the account open, so the history and the credit limit can stay. The expensive version is a new application plus a closure of the old card.</p>
    <p>FCAC does not publish a single national rule that every issuer must offer a switch. Some issuers allow a same-account change. Some require a new application. Some refund part of an annual fee. Some do not. Ask the issuer to state which of those applies before you agree.</p>
    <p>Federally regulated issuers must disclose key features in an information box when you apply, and must give at least 30 days' written notice of many agreement changes. Those rights are on FCAC's <a href="${RIGHTS}">credit-card rights page</a>. A switch that changes the interest rate or the fee is a change you should see in writing.</p>

    <h2 id="history">Why does account age matter?</h2>
    <p><a href="${SCORE}">FCAC</a> says credit history includes how long you have had credit accounts and whether you keep them active. Lenders want to see a long and stable credit history. Keeping accounts open and active for a long time may help improve a credit score.</p>
    <p>FCAC's example is a balance-transfer card: opening the new card counts as a new account and may reduce the average age of accounts. Closing the old account may hurt the score even more, because you lose older history and reduce available credit. The same mechanics apply when you close a fee card and apply for a no-fee replacement.</p>
    <p>FCAC also says to consider keeping an account open if it has no annual fee, is easy to manage, and can be used occasionally. A fee card that fails the break-even test is a different case. The fee test is <a href="/blog/credit-card-annual-fee-vs-no-fee-canada/">annual fee versus no fee</a>.</p>

    <h2 id="inquiry">When does a hard inquiry happen?</h2>
    <p>FCAC says hard inquiries appear on the credit report and affect the credit score. Credit-card applications are on FCAC's list of hard inquiries. Soft inquiries, such as requesting your own report, do not affect the score.</p>
    <p>FCAC says too many inquiries close together may make lenders think you are urgently seeking credit. It advises applying only when you need credit and avoiding multiple applications at once. A product switch that the issuer treats as a new application is still an application. Ask whether a hard inquiry will be made.</p>
    <p>FCAC's two-week shopping window is written for car loans and mortgages, not for stacking card applications. Do not treat a card switch as rate shopping. Utilization and application timing are <a href="/blog/credit-card-utilization-applications-credit-score-canada/">credit utilization and applications</a>.</p>

    <h2 id="close">What does closing the card do?</h2>
    <p><a href="${CANCEL}">FCAC</a> says you cancel by contacting the issuer and asking for confirmation in writing. Cutting up the card, letting it expire, or not using it does not cancel the account. Recurring charges can continue. Interest continues on any unpaid balance.</p>
    <p>FCAC says to check the credit report after a cancellation, and that the issuer's update usually takes about 30 days. A closed account can remain on the report. Closing does not erase history immediately, and it can still reduce available credit and average age.</p>
    <p>If the card has a balance, pay it or move it before you close. A balance transfer is a different product, with its own fee. That comparison is <a href="/blog/best-balance-transfer-credit-cards-canada/">balance transfer cards</a>.</p>

    <div class="table-wrapper">
        <table>
            <caption>Keep, switch, or close: FCAC facts that apply, reviewed December 26, 2026</caption>
            <thead>
                <tr><th>Move</th><th>What FCAC says</th><th>What to ask the issuer</th></tr>
            </thead>
            <tbody>
                <tr><td>Keep the fee card</td><td>An open account can help history and utilization</td><td>Does the earn still beat the fee?</td></tr>
                <tr class="highlight-row"><td>Ask for a same-account downgrade</td><td>FCAC does not publish a national switch rule</td><td>Does the account number, age, and limit stay? Is there a hard inquiry?</td></tr>
                <tr><td>Apply for a new card and close the old one</td><td>A new application is a hard inquiry; closing can hurt age and utilization</td><td>What happens to rewards, insurance, and recurring charges?</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table separates official FCAC facts from issuer questions. Do not fill the issuer column with a guess.</p>

    <h2 id="example">What does a labelled keep-or-close illustration show?</h2>
    <p>The illustration uses FCAC's utilization example of a $5,000 limit and $1,000 of use, which is 20%. It is not a score forecast.</p>

    <div class="example-box">
        <strong>Example: illustration of closing a $5,000-limit card</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration limit on the fee card</span><span>$5,000</span></div>
            <div class="line"><span>Illustration balance</span><span>$1,000</span></div>
            <div class="line"><span>Utilization on that card</span><span>20%</span></div>
            <div class="line"><span>Other illustration limit that stays open</span><span>$5,000</span></div>
            <div class="line total"><span>Utilization if the fee card is closed and the $1,000 moves</span><span>40%</span></div>
        </div>
        <p>If the $1,000 balance moves to the remaining $5,000 limit, utilization on that remaining card is 40%. FCAC's tip is to try to use less than 30% of the total limit. Closing the unused limit can push utilization up even if spending does not change. A same-account downgrade that keeps the $5,000 limit avoids that illustration jump.</p>
    </div>

    <h2 id="steps">How do you ask for a downgrade?</h2>
    <p>Ask the issuer for a same-account move to a named lower-fee card, and ask whether a hard inquiry will be made and whether the account number, age, and limit stay the same.</p>
    <ol>
        <li>Write down the annual-fee date, the current fee, and the earn you actually used last year.</li>
        <li>Call or message the issuer and ask for a product switch to a named lower-fee card on the same account.</li>
        <li>Ask whether a hard inquiry will be made, whether the account number stays, and whether the limit stays.</li>
        <li>Ask what happens to unredeemed rewards and to insurance certificates.</li>
        <li>Get the new fee and interest rate in writing.</li>
        <li>If the issuer will not switch, decide whether to keep the card, or to close it after moving recurring charges, using FCAC's cancellation steps.</li>
    </ol>

    <div class="example-box">
        <strong>Example: script for the issuer</strong>
        <p>"Please keep this account open and move it to [lower-fee product]. Will that be treated as a product change on the same account? Will there be a hard inquiry? Will the credit limit and the account opening date stay the same? What happens to the rewards? Please confirm in writing."</p>
    </div>

    <div class="flowchart">
        <div class="flow-node decision">Does the issuer offer a same-account downgrade with no new application?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: compare the new fee with the earn you will actually use, then switch if the fee card no longer pays.</div>
            <div class="flow-node result">No: weigh a new application and a possible closure against keeping the old account. FCAC's history and inquiry rules apply.</div>
        </div>
    </div>
    <p>The flowchart starts with the issuer's answer. A retention offer is a separate conversation, covered in <a href="/blog/credit-card-annual-fee-waiver-and-retention-canada/">annual fee waivers and retention</a>.</p>

    <div class="warning-box">
        <strong>Watch out:</strong> closing the oldest card the week a welcome bonus posts, assuming every bank offers a product switch, and treating a downgrade as a way to collect a second welcome bonus. Bonus rules are issuer rules. This page does not quote them.
    </div>

    <ul class="checklist">
        <li>Price the fee against last year's real earn.</li>
        <li>Ask for a same-account switch before you apply for a replacement.</li>
        <li>Ask whether a hard inquiry will be made.</li>
        <li>Move recurring charges before any closure.</li>
        <li>Get written confirmation of a switch or a closure.</li>
        <li>Check the credit report after about 30 days.</li>
    </ul>

    <h2>When should you wait?</h2>
    <p>Wait if a mortgage application is close and a new card inquiry is not necessary. FCAC says hard inquiries affect the score. A same-account switch, if the issuer offers it, avoids a new application. If the card is your only aged account, FCAC's keep-open guidance is the reason to ask for a downgrade first.</p>

    <h2>Frequently asked questions</h2>
    <h3>Does a product switch hurt my credit score?</h3>
    <p>A same-account switch that is not a new application may avoid a hard inquiry. FCAC says credit-card applications are hard inquiries. Ask the issuer which process it will use.</p>
    <h3>Is it better to downgrade than to close a card?</h3>
    <p>FCAC says keeping accounts open may help credit history and utilization. A downgrade that keeps the account open follows that guidance. Closing can lose older history and reduce available credit.</p>
    <h3>Does cutting up the card cancel it?</h3>
    <p>No. FCAC says cutting up the card, letting it expire, or not using it does not cancel the account. Ask the issuer to cancel and get confirmation in writing.</p>
    <h3>How long does a cancellation take to show on a credit report?</h3>
    <p>FCAC says to give the issuer enough time to report the change, usually about 30 days.</p>
    <h3>Are rewards lost on a downgrade?</h3>
    <p>That is an issuer rule. Ask before you switch. This page does not quote a rewards-forfeiture policy.</p>
    <h3>Can an account with a supplementary cardholder be switched?</h3>
    <p>Ask the issuer. FCAC says the primary cardholder may add and remove additional cardholders. A product change can affect supplementary fees. The liability rules are in the <a href="/blog/authorized-user-supplementary-credit-card-canada/">authorized-user guide</a>.</p>
    <h3>Should an unused no-fee card be closed?</h3>
    <p>FCAC says consider keeping an account open if it has no annual fee, is easy to manage, and can be used occasionally. An unused no-fee card can still help utilization and age.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${SCORE}">Financial Consumer Agency of Canada: improving your credit score, including account age and hard inquiries</a>, reviewed December 26, 2026</li>
        <li><a href="${CANCEL}">Financial Consumer Agency of Canada: cancelling a credit card</a>, reviewed December 26, 2026</li>
        <li><a href="${CHOOSE}">Financial Consumer Agency of Canada: choosing a credit card</a>, reviewed December 26, 2026</li>
        <li><a href="${RIGHTS}">Financial Consumer Agency of Canada: credit card rights and agreement changes</a>, reviewed December 26, 2026</li>
        <li><a href="${JOINT}">Financial Consumer Agency of Canada: joint credit cards and additional cardholders</a>, reviewed December 26, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/authorized-user-supplementary-credit-card-canada/">Authorized-user cards</a></li>
        <li><a href="/blog/two-player-credit-card-strategy-canada/">Two-player card strategy</a></li>
        <li><a href="/blog/credit-card-annual-fee-waiver-and-retention-canada/">Annual fee waivers and retention</a></li>
        <li><a href="/blog/paying-taxes-and-bills-with-credit-card-canada/">Paying taxes and bills with a card</a></li>
        <li><a href="/blog/credit-card-annual-fee-vs-no-fee-canada/">Annual fee versus no fee</a></li>
        <li><a href="/blog/credit-card-welcome-bonus-math-canada/">Welcome bonus math</a></li>
        <li><a href="/blog/credit-score-canada-guide/">How credit scores work</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Ask for the same account before you open a new one.</strong></p>
        <p>The 2026 tax guide is the filing companion for the rest of the household cash. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <h2>More credit card guides</h2>
    <ul data-batch-links="2027-01-01">
        <li><a href="/blog/cancelling-credit-card-canada/">How to Cancel a Credit Card in Canada Without Hurting Your Credit</a></li>
        <li><a href="/blog/credit-card-limit-increase-decrease-canada/">Credit Card Limit Increases and Decreases in Canada: Your Rights</a></li>
        <li><a href="/blog/low-interest-vs-rewards-credit-cards-canada/">Low-Interest vs Rewards Credit Cards in Canada: Which Saves More?</a></li>
    </ul>

    ${batchFooter(D, 'Credit Cards', disclaimer)}

</div>`;

export const creditCardProductSwitchDowngradeCanadaPost = batchPost({
  date: D,
  category: 'Credit Cards',
  categorySlug: 'credit-cards',
  subcategory: 'card-strategy',
  slug: 'credit-card-product-switch-downgrade-canada',
  title: 'Credit Card Product Switch in Canada: Keep History',
  excerpt:
    'A same-account downgrade can keep credit history. FCAC says closing an older card can hurt age and utilization, and a new application is a hard inquiry.',
  content,
});
