import { batchFooter, batchPost } from './types';

const D = '2026-12-26';
const HUB = '/category/credit-cards/card-strategy/';
const JOINT = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/joint-credit-card.html';
const CHOOSE = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/choose-credit-card.html';
const SCORE = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/improve-credit-score.html';
const RIGHTS = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html';
const SCOTIA = 'https://www.scotiabank.com/ca/en/personal/credit-cards/american-express/gold-card.html';
const CANCEL = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/cancel-credit-card.html';

const disclaimer = `General education, not credit, legal, or card advice. Liability rules for primary cardholders, additional cardholders, co-borrowers, and guarantors come from the Financial Consumer Agency of Canada pages read December 26, 2026. Scotiabank's Gold American Express page, read the same day, lists a $120 annual fee and a $29 supplementary-card fee. Example fees and spend amounts are illustrations. Confirm the issuer's current supplementary fee, reporting practice, and insurance certificate before you add a cardholder.`;

const content = `<div class="container">

    <div class="hook">
        An extra card on someone else's account is not a second credit file with the same rights. <span class="highlight">FCAC says an additional cardholder is not responsible for the balance, and purchases on that card will not help build credit history.</span> The rest of the card-system decisions sit in the <a href="${HUB}">card strategy hub</a>.
    </div>

    <p>An authorized user, also called an additional or supplementary cardholder, can spend on the primary cardholder's account. The Financial Consumer Agency of Canada says the primary cardholder is responsible for those purchases, the additional cardholder is not responsible for the balance, and purchases on the additional card will not help build the additional cardholder's credit history.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${JOINT}">FCAC</a> says the primary cardholder may add and remove additional cardholders at any time and is responsible for paying the balance.</li>
            <li>An additional cardholder is not responsible for paying back money owing on the account. Co-borrowers are equally responsible for the balance.</li>
            <li>FCAC says purchases by an additional cardholder will not help that person build credit history. Do not add a card to "build a score" on that sentence alone.</li>
            <li>FCAC says the fee for a second card is typically lower than the fee for the first card. Scotiabank's Gold American Express page lists $29 a year for supplementary cards.</li>
            <li>This page does not say that every issuer reports authorized-user accounts the same way. Ask the issuer what it reports to Equifax and TransUnion.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FCAC's four-way liability split — primary, additional, co-borrower, guarantor — set beside a labelled fee illustration using Scotiabank's published $29 supplementary fee, and a break-even against lounge or insurance use that the certificate actually covers.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#roles">Who is liable on a supplementary card?</a></li>
            <li><a href="#score">Does an authorized-user card build credit?</a></li>
            <li><a href="#perks">Do lounge and insurance perks extend?</a></li>
            <li><a href="#fee">When does the supplementary fee pay for itself?</a></li>
            <li><a href="#example">A labelled fee illustration</a></li>
            <li><a href="#steps">How do you add or remove a cardholder?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="roles">Who is liable on a supplementary card?</h2>
    <p>The primary cardholder is liable. <a href="${JOINT}">FCAC's joint credit card page</a> says the primary cardholder is the person who applied and whose name is on the agreement. That person may add and remove additional cardholders and authorized users at any time, and is responsible for paying the balance. Purchases by an additional cardholder appear on the monthly statement, and the primary cardholder must pay them.</p>
    <p>An additional cardholder gets a card linked to the primary account and can make purchases. FCAC says the account belongs to the primary cardholder and the additional cardholder is not responsible for paying back money owing. Some issuers allow an authorized user under the age of majority. Ask the issuer.</p>
    <p>Co-borrowers are different. FCAC says co-applicants are co-borrowers, have access to the account, and are equally responsible for the balance. A guarantor does not have access to the account but is responsible for the balance. Adding a spouse as a supplementary cardholder is not the same contract as applying together as co-borrowers.</p>

    <div class="table-wrapper">
        <table>
            <caption>Credit-card roles as FCAC describes them, reviewed December 26, 2026</caption>
            <thead>
                <tr><th>Role</th><th>Can spend?</th><th>Liable for the balance?</th><th>Builds own credit history from those purchases?</th></tr>
            </thead>
            <tbody>
                <tr><td>Primary cardholder</td><td>Yes</td><td>Yes</td><td>The account is the primary holder's</td></tr>
                <tr class="highlight-row"><td>Additional cardholder or authorized user</td><td>Yes</td><td>No, according to FCAC</td><td>FCAC says those purchases will not help build credit history</td></tr>
                <tr><td>Co-borrower</td><td>Yes</td><td>Equally responsible</td><td>The joint account is theirs as well</td></tr>
                <tr><td>Guarantor</td><td>No</td><td>Yes</td><td>No access to the account</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table restates FCAC. An issuer's contract can add reporting details. Read the agreement. Federally regulated issuers must give joint borrowers disclosure, as FCAC's <a href="${RIGHTS}">rights page</a> describes.</p>

    <h2 id="score">Does an authorized-user card build credit?</h2>
    <p>FCAC says no for the purchases themselves: any purchases an additional cardholder makes will not help that person build credit history. That is the official sentence to start from. Some issuers may still report the account on an additional cardholder's file. Practices differ. Ask the issuer, in writing, whether the account is reported to Equifax Canada and TransUnion Canada, and in whose name.</p>
    <p>FCAC's <a href="${SCORE}">credit-score page</a> says payment history is the most important part of a credit score, and that a utilization rate under 30% is a useful target. If an issuer does report a supplementary account, a late payment or a high balance on the primary account can show up for the additional cardholder. Adding someone to "help their score" can also share a missed payment.</p>
    <p>A person who needs their own history usually needs their own account, which may be a secured card or a student card. Those products are a different hub. Utilization and applications are <a href="/blog/credit-card-utilization-applications-credit-score-canada/">credit utilization and applications</a>.</p>

    <h2 id="perks">Do lounge and insurance perks extend to a supplementary card?</h2>
    <p>Only if the certificate or the issuer page says so. Do not assume a supplementary card copies every primary benefit. Scotiabank's <a href="${SCOTIA}">Gold American Express page</a>, read December 26, 2026, lists travel emergency medical coverage for the cardholder, spouse, and eligible dependent children, subject to the certificate. That family wording is not the same as "every supplementary cardholder gets every perk."</p>
    <p>The same Scotiabank page says supplementary cardholders on the Scotiabank American Express Platinum card get a Priority Pass membership and 4 free visits a year, while the primary cardholder gets 10. That is one product's published split. Another card can give the supplementary holder nothing. Read the certificate before you count a lounge visit as a reason to pay the supplementary fee.</p>
    <p>Card insurance that requires the trip to be charged to "your card" may or may not treat a supplementary card as the insured person's card. The certificate decides. The insurance overview is <a href="/blog/credit-card-travel-insurance-canada/">credit card travel insurance</a>.</p>

    <h2 id="fee">When does the supplementary fee pay for itself?</h2>
    <p>FCAC says you may have to pay an additional annual fee for an additional cardholder, and that the fee for the second card is typically lower than the fee for the first card. The break-even is the extra rewards, insurance, or lounge value the household actually uses, minus the supplementary fee, and only if the statement is paid in full.</p>
    <p>A supplementary card can help a household meet a minimum spend on one account. That is useful only if both people follow the pay-in-full rule. The primary holder owns the debt. Minimum-spend mechanics are <a href="/blog/card-churning-minimum-spend/">card churning and minimum spend</a>.</p>

    <h2 id="example">What does a labelled fee illustration look like?</h2>
    <p>The illustration uses Scotiabank's published $29 supplementary fee on the Gold American Express card. It is not a ranking of that card.</p>

    <div class="example-box">
        <strong>Example: illustration of a $29 supplementary fee against household spend</strong>
        <div class="example-calculation">
            <div class="line"><span>Published supplementary fee</span><span>$29 a year</span></div>
            <div class="line"><span>Illustration extra spend on the supplementary card</span><span>$2,900</span></div>
            <div class="line"><span>Illustration 1% cash-back equivalent</span><span>$29</span></div>
            <div class="line total"><span>Fee covered by that illustration earn rate</span><span>Yes, before interest</span></div>
        </div>
        <p>$2,900 × 1% = $29, which equals the published supplementary fee. The 1% rate is an illustration, not Scotiabank's earn table. If the household carries a balance, interest at the card's purchase rate, listed as 21.99% on that Scotiabank page, overwhelms a $29 fee. Pay in full or the break-even is meaningless.</p>
    </div>

    <h2 id="steps">How do you add or remove a cardholder?</h2>
    <p>Add or remove the cardholder through the issuer, after reading the supplementary fee and asking what the issuer reports to the credit bureaus. The primary holder remains liable for the balance.</p>
    <ol>
        <li>Read the information box for the supplementary fee and any income or age rule.</li>
        <li>Ask the issuer whether the account is reported on the additional cardholder's credit file.</li>
        <li>Write down who pays the statement. The primary holder is liable either way.</li>
        <li>Add the cardholder through the issuer's process. Scotiabank's page describes Accounts, Additional Services, Add Supplementary Cards.</li>
        <li>Set a spending rule the household will actually follow.</li>
        <li>Remove the cardholder through the issuer when the arrangement ends. Cutting up the plastic does not close the primary account. FCAC's <a href="${CANCEL}">cancellation page</a> says cutting up a card does not cancel the account.</li>
    </ol>

    <div class="flowchart">
        <div class="flow-node decision">Does the other person need their own credit history, or only a way to spend on this account?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Own history: look at a card in that person's own name. FCAC says additional-card purchases will not build history.</div>
            <div class="flow-node result">Shared spend: a supplementary card can fit if the primary holder accepts liability and the fee is earned back.</div>
        </div>
    </div>
    <p>The flowchart follows FCAC's sentences. It is not a product recommendation.</p>

    <div class="warning-box">
        <strong>Watch out:</strong> treating a supplementary card as a joint account, assuming every issuer reports authorized users the same way, and adding a cardholder who will not pay the household back. The primary holder still owes the issuer.
    </div>

    <ul class="checklist">
        <li>Confirm the role: additional cardholder, co-borrower, or guarantor.</li>
        <li>Read the supplementary fee on the information box.</li>
        <li>Ask what the issuer reports to the credit bureaus.</li>
        <li>Read the insurance certificate for who is covered.</li>
        <li>Pay the statement in full.</li>
        <li>Remove the cardholder when the household arrangement ends.</li>
    </ul>

    <div class="example-box">
        <strong>Example: script for the issuer</strong>
        <p>"Please add an additional cardholder. What is the annual fee? Is the account reported on that person's Equifax or TransUnion file? Which insurance and lounge benefits apply to the additional card? Please point to the certificate."</p>
    </div>

    <h2>What should a household write down before the extra card is issued?</h2>
    <p>Write four lines: whose name is on the agreement, who pays the statement, what the supplementary fee is, and whether the issuer will report the account on the additional cardholder's file. If those four lines are blank, the extra card is a spending tool with an unclear credit-file effect. FCAC's liability sentence is the default until the issuer says otherwise in writing.</p>
    <p>Set a spending cap the household can see. The additional card can spend up to the account limit unless the issuer offers a separate limit. A primary holder who discovers the spend on the statement is still liable. Alerts help. FCAC's rights page says a bank must send an electronic alert when available credit falls below $100 or an amount the customer sets. Turn that alert on for the shared account.</p>
    <p>Insurance is a certificate question, not a marketing question. Travel medical, trip cancellation, and rental-car coverage often depend on who charged the trip and who is an insured person. A supplementary cardholder who is not a spouse or dependent child may be outside a family definition even if the plastic works at the till. Read the certificate before a trip is charged to the extra card.</p>
    <p>Ending the arrangement is a primary-holder action. FCAC says the primary cardholder may remove additional cardholders at any time. Ask the issuer to confirm the removal, destroy the extra card, and check whether recurring charges were moved. A forgotten streaming charge on a removed card can still post to the primary statement.</p>
    <p>A couple that wants both people to build history usually needs two primary accounts, not one supplementary card. That structure has its own inquiry and liability costs. The household version is <a href="/blog/two-player-credit-card-strategy-canada/">two-player card strategy</a>.</p>

    <h2>When should you get advice?</h2>
    <p>Ask the issuer, and a credit counsellor if debt is already a problem, before adding a cardholder to an account that carries a balance. A supplementary card does not reduce the interest rate. FCAC's choosing-a-card page says rewards are worth less if you carry a balance.</p>

    <h2>Frequently asked questions</h2>
    <h3>Is an authorized user liable for the credit card balance in Canada?</h3>
    <p>FCAC says an additional cardholder is not responsible for paying back money owing. The primary cardholder is responsible for purchases made by the additional cardholder.</p>
    <h3>Do supplementary-card purchases build credit history?</h3>
    <p>FCAC says any purchases an additional cardholder makes will not help that person build credit history. Ask the issuer whether the account is reported on the additional cardholder's file.</p>
    <h3>What is the difference between a co-borrower and an authorized user?</h3>
    <p>FCAC says co-borrowers are equally responsible for the balance. An authorized user can spend and, according to FCAC, is not responsible for the balance.</p>
    <h3>Is a supplementary card free?</h3>
    <p>Not always. FCAC says the fee for a second card is typically lower than the first-card fee. Scotiabank's Gold American Express page lists $29 a year for supplementary cards.</p>
    <h3>Can a minor be an authorized user?</h3>
    <p>FCAC says some issuers allow an authorized user under the age of majority. Contact the issuer. The primary cardholder must be the age of majority.</p>
    <h3>Does a supplementary card include lounge access?</h3>
    <p>Only if the issuer says so. Scotiabank's Gold page describes different lounge visits for primary and supplementary holders on a different Scotiabank product. Read the certificate for the card you hold.</p>
    <h3>Can the primary cardholder remove an authorized user?</h3>
    <p>FCAC says the primary cardholder may add and remove additional cardholders and authorized users at any time.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${JOINT}">Financial Consumer Agency of Canada: joint credit cards, additional cardholders, co-borrowers, and guarantors</a>, reviewed December 26, 2026</li>
        <li><a href="${CHOOSE}">Financial Consumer Agency of Canada: choosing a credit card, including additional-card fees</a>, reviewed December 26, 2026</li>
        <li><a href="${SCORE}">Financial Consumer Agency of Canada: improving your credit score</a>, reviewed December 26, 2026</li>
        <li><a href="${RIGHTS}">Financial Consumer Agency of Canada: getting a credit card, know your rights</a>, reviewed December 26, 2026</li>
        <li><a href="${SCOTIA}">Scotiabank: Gold American Express card fees, rates, and selected benefits</a>, reviewed December 26, 2026</li>
        <li><a href="${CANCEL}">Financial Consumer Agency of Canada: cancelling a credit card</a>, reviewed December 26, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/credit-card-product-switch-downgrade-canada/">Product switch and downgrade</a></li>
        <li><a href="/blog/two-player-credit-card-strategy-canada/">Two-player card strategy for couples</a></li>
        <li><a href="/blog/credit-card-annual-fee-waiver-and-retention-canada/">Annual fee waivers and retention</a></li>
        <li><a href="/blog/paying-taxes-and-bills-with-credit-card-canada/">Paying taxes and bills with a credit card</a></li>
        <li><a href="/blog/credit-card-utilization-applications-credit-score-canada/">Utilization and applications</a></li>
        <li><a href="/blog/canadian-credit-card-stack-templates/">Card stack templates</a></li>
        <li><a href="/blog/credit-score-canada-guide/">How credit scores work in Canada</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The extra card spends. The primary holder owes the balance.</strong></p>
        <p>Interest and fees are after-tax costs. The 2026 tax guide is the filing companion. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <h2>More credit card guides</h2>
    <ul data-batch-links="2027-01-01">
        <li><a href="/blog/co-signing-guaranteeing-credit-canada/">Co-Signing or Guaranteeing Credit in Canada: Risks and Rights</a></li>
        <li><a href="/blog/cancelling-credit-card-canada/">How to Cancel a Credit Card in Canada Without Hurting Your Credit</a></li>
    </ul>

    ${batchFooter(D, 'Credit Cards', disclaimer)}

</div>`;

export const authorizedUserSupplementaryCreditCardCanadaPost = batchPost({
  date: D,
  category: 'Credit Cards',
  categorySlug: 'credit-cards',
  subcategory: 'card-strategy',
  slug: 'authorized-user-supplementary-credit-card-canada',
  title: 'Authorized User Credit Cards in Canada: Liability and Score',
  excerpt:
    'FCAC says an additional cardholder can spend but is not liable for the balance, and those purchases will not build credit history. The primary holder pays.',
  content,
});
