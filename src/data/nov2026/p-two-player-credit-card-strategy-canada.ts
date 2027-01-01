import { batchFooter, batchPost } from './types';

const D = '2026-12-26';
const HUB = '/category/credit-cards/card-strategy/';
const JOINT = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/joint-credit-card.html';
const RIGHTS = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html';
const SCORE = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/improve-credit-score.html';
const AERO = 'https://www.aircanada.com/ca/en/aco/home/aeroplan/family-sharing.html';
const CHOOSE = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/choose-credit-card.html';
const SCOTIA = 'https://www.scotiabank.com/ca/en/personal/credit-cards/american-express/gold-card.html';

const disclaimer = `General education, not credit, loyalty, or card advice. Liability rules come from FCAC pages read December 26, 2026. Aeroplan Family Sharing rules come from Air Canada's Family Sharing page, read the same day: up to 8 verified members, a 6-month membership wait, a 3-month minimum stay, and a 6-month wait after leaving. Example spend and bonus amounts are illustrations, not a current welcome offer. Confirm issuer referral terms and Aeroplan verification rules before you apply or pool points.`;

const content = `<div class="container">

    <div class="hook">
        Two people can earn two welcome bonuses, and they can also create two sets of liability. <span class="highlight">FCAC says co-borrowers are equally responsible for the balance, while an additional cardholder is not.</span> The rest of the card-system decisions sit in the <a href="${HUB}">card strategy hub</a>.
    </div>

    <p>A two-player strategy is a household running two primary cardholders, not one person adding a supplementary card. FCAC says co-borrowers are equally responsible for the balance, and an additional cardholder is not. Aeroplan Family Sharing lets up to 8 verified family members pool points, with a 6-month membership requirement and a 3-month minimum stay.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${JOINT}">FCAC</a> says the primary cardholder is responsible for the balance, including purchases by an additional cardholder. Co-borrowers are equally responsible.</li>
            <li>Two primary accounts mean two applications, two possible hard inquiries, and two statements that must be paid in full.</li>
            <li><a href="${AERO}">Aeroplan</a> says Family Sharing pools all points from up to 8 verified members, with no partial contribution, and redemptions come out proportionally.</li>
            <li>Aeroplan says a Family Lead must be 18 or older and a verified member for at least 6 months. Members must stay at least 3 months and wait 6 months after leaving before joining another pool.</li>
            <li>This page does not quote a current referral bonus. Referral amounts change. Read the issuer's live terms.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FCAC's co-borrower versus supplementary-card split set beside Aeroplan's published Family Sharing limits, with a labelled household illustration that compares one joint application against two primary accounts.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#what">What is a two-player strategy?</a></li>
            <li><a href="#liability">Joint account or two primary cards?</a></li>
            <li><a href="#referral">How do referral bonuses fit?</a></li>
            <li><a href="#pool">How does Aeroplan Family Sharing work?</a></li>
            <li><a href="#example">A labelled household illustration</a></li>
            <li><a href="#rules">Household rules that keep the strategy solvent</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a two-player credit card strategy?</h2>
    <p>It is a couple or household in which each adult holds cards in their own name, then coordinates spend, bonuses, and redemptions. It is not a licence to apply for every offer in the same week. FCAC says too many hard inquiries close together can hurt a credit score. Each player's applications still count on that player's file.</p>
    <p>The point of two players is two sets of welcome offers, two sets of category caps, and two credit files. The cost is two annual fees, two due dates, and twice the chance that a missed payment lands on a report. Stack templates for households are <a href="/blog/canadian-credit-card-stack-templates/">Canadian credit card stack templates</a>.</p>

    <h2 id="liability">Should a couple use a joint account or two primary cards?</h2>
    <p>Two primary cards keep each person's application and liability separate, except where a supplementary card is added. A joint co-borrower application makes both people equally responsible for the whole balance, according to FCAC. A supplementary card lets the second person spend, while the primary holder remains liable, and FCAC says those purchases will not help the additional cardholder build credit history.</p>
    <p>FCAC's <a href="${RIGHTS}">rights page</a> says joint borrowers at federally regulated institutions must receive copies of the agreement and statements, unless they consent to one person receiving them. Read that before you co-sign.</p>

    <div class="table-wrapper">
        <table>
            <caption>Household card structures, using FCAC liability rules, reviewed December 26, 2026</caption>
            <thead>
                <tr><th>Structure</th><th>Who can spend</th><th>Who owes the issuer</th><th>Credit-file effect</th></tr>
            </thead>
            <tbody>
                <tr><td>Two primary cards</td><td>Each primary holder</td><td>Each primary holder, on their own account</td><td>Each application is a hard inquiry on that file</td></tr>
                <tr><td>Primary plus supplementary</td><td>Both</td><td>Primary holder only, per FCAC</td><td>FCAC says additional-card purchases will not build the additional holder's history</td></tr>
                <tr class="highlight-row"><td>Co-borrower / joint application</td><td>Both</td><td>Both, equally</td><td>Both are on the agreement</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is a liability map. A household that wants two welcome bonuses usually needs two primary applications, not one supplementary card.</p>

    <h2 id="referral">How do referral bonuses fit?</h2>
    <p>A referral bonus is an issuer offer: one cardholder refers another person, and one or both may receive points or cash if the new account is approved and the terms are met. This page does not quote a current referral amount, because those offers change and were not copied from a live issuer page for this article. Read the referral terms on the day you send the link.</p>
    <p>A referral does not change liability. The referred person who is approved as a primary cardholder owes their own balance. The referrer does not become a co-borrower by sending a link. Welcome-bonus math, after the annual fee, is <a href="/blog/credit-card-welcome-bonus-math-canada/">welcome bonus math</a>.</p>
    <p>Do not refer a partner onto a card they cannot pay in full. FCAC's <a href="${CHOOSE}">choosing-a-card page</a> says rewards are worth less if you carry a balance. A bonus financed at purchase interest is not a household gain.</p>

    <h2 id="pool">How does Aeroplan Family Sharing work?</h2>
    <p><a href="${AERO}">Aeroplan's Family Sharing page</a> says up to 8 verified family members can share points while keeping their own accounts. All points, including existing balances, go into the shared balance. Members cannot contribute only a portion. Redemptions come from the shared balance and are deducted proportionally from each member's account.</p>
    <p>To create a pool, Aeroplan says the Family Lead must be a verified member, 18 or older, and a member for at least 6 months. Invitees must also be verified, members for at least 6 months, and not have been in another pool for at least 6 months. A member must stay at least 3 months. Leaving requires a phone call. As of February 2025, Aeroplan says verification is required to create, join, invite, or change permissions.</p>
    <p>Aeroplan says a primary Aeroplan credit cardholder in the pool unlocks 15% savings on eligible Air Canada flight rewards for everyone in the pool, applied to the base fare only, not to taxes and fees. Family Sharing does not change co-branded card benefits or Elite Status. Points still expire under each member's own activity rule; Aeroplan says each member must keep the account active within 36 months.</p>

    <div class="table-wrapper">
        <table>
            <caption>Aeroplan Family Sharing rules published by Air Canada, reviewed December 26, 2026</caption>
            <thead>
                <tr><th>Rule</th><th>Published figure</th></tr>
            </thead>
            <tbody>
                <tr><td>Pool size</td><td>Minimum 2, maximum 8 members</td></tr>
                <tr><td>Family Lead age</td><td>18 or older</td></tr>
                <tr><td>Membership wait</td><td>At least 6 months</td></tr>
                <tr><td>Minimum stay</td><td>3 months</td></tr>
                <tr class="highlight-row"><td>Wait after leaving</td><td>6 months before joining or starting a new pool</td></tr>
                <tr><td>Invitation expiry</td><td>45 days if not accepted</td></tr>
                <tr><td>Cardholder pool benefit</td><td>15% savings on eligible Air Canada flight-reward base fares</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table copies Aeroplan's page. Other loyalty programs have their own pooling rules. Do not assume Scene+, Avion, or Membership Rewards pool the same way. Read that program's terms.</p>

    <h2 id="example">What does a labelled household illustration show?</h2>
    <p>The illustration uses invented spend and a labelled bonus. It is not a current offer.</p>

    <div class="example-box">
        <strong>Example: illustration of two primary cards versus one primary plus a supplementary card</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration welcome bonus, each primary card</span><span>$400</span></div>
            <div class="line"><span>Illustration annual fee, each primary card</span><span>$120</span></div>
            <div class="line"><span>Two primary cards: bonuses minus fees</span><span>$560</span></div>
            <div class="line"><span>One primary plus a $29 supplementary card</span><span>$400 − $120 − $29 = $251</span></div>
            <div class="line total"><span>Illustration gap</span><span>$309</span></div>
        </div>
        <p>The $400 bonus and $120 fee are illustrations, not a live offer. The $29 supplementary fee is Scotiabank's published Gold American Express supplementary fee, used only as a labelled fee example. Two primary cards can earn two bonuses. They also create two hard inquiries and two balances. If either statement is not paid in full, interest erases the illustration gap.</p>
    </div>

    <h2 id="rules">Which household rules keep the strategy solvent?</h2>
    <p>The strategy stays solvent only if both statements are paid in full, applications are sequenced, and each account's owner and fee date are written down.</p>
    <ul class="checklist">
        <li>Each player pays their own statement in full, or the household pays both in full from one cash plan.</li>
        <li>One minimum-spend window at a time, unless both players can meet both spends from ordinary bills.</li>
        <li>No new applications in the months before a joint mortgage, unless the broker has said the inquiries are acceptable.</li>
        <li>Write down whose name is on each account. A supplementary card does not make the second person the owner.</li>
        <li>Pool Aeroplan points only after both people meet the verification and 6-month rules.</li>
        <li>Redeem only if the points value beats the cash alternative. Valuation is <a href="/blog/credit-card-points-valuations-aeroplan-avion-amex-canada/">points valuations</a>.</li>
    </ul>

    <div class="flowchart">
        <div class="flow-node decision">Does each adult want their own credit file and their own welcome bonus?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: two primary applications, sequenced, each paid in full.</div>
            <div class="flow-node result">No: a supplementary card can share spend, with liability remaining on the primary holder.</div>
        </div>
    </div>
    <p>The flowchart is a liability choice. It is not a ranking of cards.</p>

    <div class="example-box">
        <strong>Example: script for the household conversation</strong>
        <p>"Whose name is on this account? Who is liable if a payment is missed? Are we pooling Aeroplan points, and have we both been verified members for 6 months? What is the annual fee on each card after any waiver?"</p>
    </div>

    <div class="warning-box">
        <strong>Watch out:</strong> co-signing because it feels simpler, adding a partner as a supplementary card and expecting their score to match yours, and pooling Aeroplan points before the 6-month membership rule is met. Family Sharing also means a redeeming member can spend points the other person earned.
    </div>

    <h2>How should a household sequence two players without stacking inquiries?</h2>
    <p>Pick one player and one card. Meet that minimum spend from ordinary bills. Pay the statement in full. Then decide whether the second player should apply. FCAC says too many inquiries close together may make lenders think the applicant is urgently seeking credit. Two applications in one week are two hard inquiries, one on each file if each person applies, or two on one file if one person applies twice.</p>
    <p>Keep a one-page register: card name, whose file it sits on, annual fee, fee date, minimum-spend deadline, and whether a supplementary card was added. The register is what stops a household from paying two fees for one job. Stack templates are a starting map. The register is the operating record.</p>
    <p>Aeroplan Family Sharing should wait until both people meet the published rules. Aeroplan says members must be verified, must have been members for at least 6 months, and must not have been in another pool for at least 6 months. Pooling early is not possible if those conditions are unmet. Pooling also means a member with redemption rights can spend points the other person earned. Agree on who may redeem before the pool is created.</p>
    <p>If one player has a thin file, a supplementary card will not, according to FCAC, build that player's history from the extra-card purchases. The thin-file player may need a card in their own name, which can be a no-fee or secured product. That is a credit-building decision, not a bonus decision. Do not use a premium two-player plan to solve a thin file.</p>
    <p>Separation is the hard case. A co-borrower remains equally liable after a relationship ends, unless the issuer releases them. A supplementary card can be removed by the primary holder. Write the structure down while the household is intact, so a later change is a known process rather than a surprise balance.</p>

    <h2>When should a couple get advice?</h2>
    <p>Talk to the mortgage broker before a burst of applications. Talk to a credit counsellor if either file already carries revolving debt. A two-player strategy assumes both statements can be paid in full. If they cannot, the strategy is a debt plan, not a rewards plan.</p>

    <h2>Frequently asked questions</h2>
    <h3>Are both spouses liable on a supplementary card?</h3>
    <p>FCAC says the primary cardholder is responsible for the balance, including purchases by an additional cardholder. The additional cardholder is not responsible for paying the balance.</p>
    <h3>Are co-borrowers equally liable?</h3>
    <p>Yes. FCAC says co-borrowers have access to the account and are equally responsible for the balance.</p>
    <h3>How many people can join Aeroplan Family Sharing?</h3>
    <p>Aeroplan says a pool needs at least 2 members and can have at most 8. All points are shared. Partial contributions are not allowed.</p>
    <h3>How long must someone be an Aeroplan member before Family Sharing?</h3>
    <p>Aeroplan says members must have been members for at least 6 months, be verified, and not have been in another pool for at least 6 months.</p>
    <h3>Does Family Sharing change credit card benefits?</h3>
    <p>Aeroplan says joining a pool does not change co-branded card benefits or Elite Status. A primary Aeroplan cardholder in the pool can unlock 15% savings on eligible Air Canada flight-reward base fares.</p>
    <h3>Should a couple apply for cards in the same week?</h3>
    <p>FCAC says too many inquiries close together may hurt a score. Sequence applications unless there is a specific reason not to. Each player's file is separate.</p>
    <h3>Can a referral bonus replace a welcome bonus?</h3>
    <p>They are different offers. Read both sets of terms. This page does not quote a current referral amount.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${JOINT}">Financial Consumer Agency of Canada: joint credit cards and liability</a>, reviewed December 26, 2026</li>
        <li><a href="${RIGHTS}">Financial Consumer Agency of Canada: joint-borrower information rights</a>, reviewed December 26, 2026</li>
        <li><a href="${SCORE}">Financial Consumer Agency of Canada: credit inquiries and scores</a>, reviewed December 26, 2026</li>
        <li><a href="${AERO}">Air Canada Aeroplan: Family Sharing rules</a>, reviewed December 26, 2026</li>
        <li><a href="${CHOOSE}">Financial Consumer Agency of Canada: choosing a credit card and rewards versus interest</a>, reviewed December 26, 2026</li>
        <li><a href="${SCOTIA}">Scotiabank: Gold American Express supplementary-card fee</a>, reviewed December 26, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/authorized-user-supplementary-credit-card-canada/">Authorized-user cards</a></li>
        <li><a href="/blog/credit-card-product-switch-downgrade-canada/">Product switch and downgrade</a></li>
        <li><a href="/blog/credit-card-annual-fee-waiver-and-retention-canada/">Annual fee waivers and retention</a></li>
        <li><a href="/blog/paying-taxes-and-bills-with-credit-card-canada/">Paying taxes and bills with a card</a></li>
        <li><a href="/blog/aeroplan-points-guide-canada/">Aeroplan points guide</a></li>
        <li><a href="/blog/canadian-credit-card-stack-templates/">Card stack templates</a></li>
        <li><a href="/blog/card-churning-minimum-spend/">Minimum spend</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Two players can earn two bonuses. They can also miss two payments.</strong></p>
        <p>The 2026 tax guide is the filing companion. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <h2>More credit card guides</h2>
    <ul data-batch-links="2027-01-01">
        <li><a href="/blog/co-signing-guaranteeing-credit-canada/">Co-Signing or Guaranteeing Credit in Canada: Risks and Rights</a></li>
        <li><a href="/blog/buy-now-pay-later-canada/">Buy Now, Pay Later in Canada: Costs, Rules and Credit Risks</a></li>
    </ul>

    ${batchFooter(D, 'Credit Cards', disclaimer)}

</div>`;

export const twoPlayerCreditCardStrategyCanadaPost = batchPost({
  date: D,
  category: 'Credit Cards',
  categorySlug: 'credit-cards',
  subcategory: 'card-strategy',
  slug: 'two-player-credit-card-strategy-canada',
  title: 'Two-Player Credit Card Strategy for Canadian Couples',
  excerpt:
    'Two primary cards keep liability separate. FCAC says co-borrowers share the balance. Aeroplan Family Sharing pools up to 8 verified members after 6 months.',
  content,
});
