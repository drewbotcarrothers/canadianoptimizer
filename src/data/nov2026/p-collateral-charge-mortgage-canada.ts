import { batchFooter, batchPost } from './types';

const D = '2026-12-25';
const HUB = '/category/real-estate/mortgages-renewal/';
const CHOOSE = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html';
const RENEW = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/renew-mortgage.html';
const SECURITY = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/rights-mortgage-security.html';
const BREAK = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html';

const disclaimer = `General education, not a mortgage offer, a discharge quote, or legal advice. Standard-charge and collateral-charge descriptions come from Financial Consumer Agency of Canada pages read December 25, 2026. FCAC does not print a national discharge fee, so this page does not invent one. Confirm the registration with the lender, lawyer, or notary, and confirm every other loan secured by the charge, before you switch or discharge.`;

const content = `<div class="container">

    <div class="hook">
        The rate can look portable and the registration can still trap the loan. <span class="highlight">A collateral charge can secure more than the mortgage, and switching lenders may mean paying off every loan that charge secures.</span> Mortgage decisions sit in the <a href="${HUB}">mortgages and renewal hub</a>.
    </div>

    <p>A collateral charge mortgage in Canada can secure the mortgage and other loans with the same lender, and the lender may register the charge for more than the mortgage amount. A standard charge secures only the mortgage, for the mortgage amount. The Financial Consumer Agency of Canada says a collateral charge can make switching lenders more expensive, because the charge may have to be removed and a new one registered.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${CHOOSE}">FCAC</a> says a standard charge only secures the mortgage and is registered for the amount of the mortgage.</li>
            <li>A collateral charge may secure several loans, including a mortgage and a line of credit, and may be registered for more than the mortgage amount.</li>
            <li><a href="${RENEW}">FCAC's renewal page</a> says that if you switch lenders with a collateral charge, you may have to pay fees to remove the old charge and register a new one.</li>
            <li>To remove the charge, you must repay in full, or transfer to the new lender, all loan agreements the collateral charge secures, including a car loan or a line of credit.</li>
            <li>Ask the lender, lawyer, or notary which charge you have. FCAC says to allow a few months before renewal.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FCAC's standard-charge and collateral-charge definitions set beside the renewal rule that every loan under the charge must be repaid or moved, with a labelled switch checklist that uses no invented discharge fee.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#what">What is a collateral charge?</a></li>
            <li><a href="#standard">How is a standard charge different?</a></li>
            <li><a href="#switch">What happens if you switch lenders?</a></li>
            <li><a href="#borrow">What does borrowing more look like?</a></li>
            <li><a href="#find">How do you find out which charge you have?</a></li>
            <li><a href="#example">A labelled switch illustration</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a collateral charge mortgage?</h2>
    <p>A mortgage is a loan secured by property. The lender registers a charge on the property. <a href="${CHOOSE}">FCAC</a> says the type of charge determines which loans the lender allows you to secure against the property. With a collateral charge, you may secure multiple loans with the lender, including a mortgage and a line of credit.</p>
    <p>FCAC says the lender may register a charge higher than the amount of the mortgage. That higher registration is what can allow additional borrowing later without discharging the mortgage and registering a new one. You pay interest only on the money you actually borrow.</p>
    <p>The convenience is real, and so is the exit cost. A charge that can hold a mortgage, a line of credit, and possibly other loans is not a charge another lender can simply take over. The new lender usually wants its own security. That is why the registration type belongs in the shopping conversation, not only the rate.</p>
    <p>In Quebec the registered security is called a hypothec. FCAC's mortgage-security page uses that word. The practical question is the same: what debts does the registered security cover, and what does it cost to remove it?</p>

    <h2 id="standard">How is a standard charge different?</h2>
    <p>A standard charge only secures the mortgage. It does not secure other loans you may have with the lender, such as a line of credit. FCAC says the lender registers the charge for the amount of the mortgage.</p>
    <p>That narrower security is often easier to assign or replace when you switch lenders, because the charge is tied to the mortgage amount rather than to a bundle of loans. FCAC does not say a standard charge is free to move. Discharge, registration, transfer, and assignment fees can still apply. The difference is what the charge covers.</p>

    <div class="table-wrapper">
        <table>
            <caption>Standard charge and collateral charge, as FCAC describes them, reviewed December 25, 2026</caption>
            <thead>
                <tr><th>Question</th><th>Standard charge</th><th>Collateral charge</th></tr>
            </thead>
            <tbody>
                <tr><td>What does it secure?</td><td>Only the mortgage</td><td>The mortgage and possibly other loans with the same lender</td></tr>
                <tr><td>Registered amount</td><td>The amount of the mortgage</td><td>May be higher than the mortgage amount</td></tr>
                <tr><td>Borrowing more later</td><td>Often needs a new registration</td><td>May be possible without discharging and re-registering</td></tr>
                <tr class="highlight-row"><td>Switching lenders</td><td>Still confirm fees</td><td>May require removing the charge, registering a new one, and dealing with every secured loan</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is FCAC's distinction. It is not a ranking. A collateral charge can be the right product if you want later borrowing with the same lender and you do not expect to switch. It is a poor surprise if you discover it only when a renewal offer from another lender arrives.</p>

    <h2 id="switch">What happens if you switch lenders with a collateral charge?</h2>
    <p><a href="${RENEW}">FCAC</a> says that if the mortgage is registered with a collateral charge and you want to switch lenders, you may have to pay fees. Those fees cover removal of the charge from the existing mortgage and registration of the new one.</p>
    <p>You must also meet criteria to remove the charge. You must repay in full, or transfer to the new lender, all loan agreements secured by the collateral charge. FCAC names car loans and lines of credit as examples. A mortgage switch that ignores the line of credit is not a complete switch.</p>
    <p>Other switching costs can sit beside the registration cost. FCAC's renewal page lists setup fees with the new lender, which may include discharge, registration, transfer, or assignment fees from the current lender, an appraisal fee if needed, and other administration fees. Ask whether the new lender will pay some or all of those costs.</p>
    <p>If you switch before the term ends, a prepayment penalty can apply on a closed mortgage. That penalty is separate from the collateral-charge discharge. The <a href="/blog/open-vs-closed-mortgage-canada/">open versus closed guide</a> covers the penalty side. This page covers the registration side. A switch can involve both.</p>
    <p><a href="${BREAK}">FCAC's break-mortgage page</a> also lists a mortgage discharge fee among the costs to check before breaking a contract. Ask for that fee in dollars. This page does not print a typical fee, because FCAC does not publish one national amount.</p>

    <div class="diagram">
        <div class="diagram-step">Find out whether the charge is standard or collateral</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step light">List every loan the charge secures</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step">Price discharge, registration, and any penalty</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step light">Compare that total with the rate saving from the new lender</div>
    </div>
    <p>The diagram is the order of work. A lower rate that does not cover the exit cost is not a saving.</p>

    <h2 id="borrow">Does a collateral charge make later borrowing easier?</h2>
    <p>FCAC says a collateral charge can let you borrow additional funds on top of the original mortgage in the future, and that you avoid paying fees to discharge the mortgage and register a new one. You pay interest only on the money you borrow.</p>
    <p>That is the product's advantage. It is also how a mortgage and a home equity line of credit can sit under one registration. A readvanceable plan is a related product, covered in the HELOC hub. This page stays with the registration type. If the line of credit is secured by the same collateral charge, paying off the mortgage does not by itself clear the charge while the line remains.</p>
    <p>Banks that are members of the Canadian Bankers Association have committed to explain mortgage security. <a href="${SECURITY}">FCAC</a> says those banks provide general information on transferring or assigning the security, borrowing more funds, and discharging the security, and specific information about the security used for your mortgage before or when you enter the agreement. Ask for that specific information in writing.</p>

    <h2 id="find">How do you find out which charge you have?</h2>
    <p>FCAC says to ask the lender, lawyer, or notary whether the mortgage has a standard charge or a collateral charge. Allow a few months before the renewal date so you can consider options based on how the mortgage is registered. If you are also deciding whether the loan itself is open or closed, that prepayment rule is the <a href="/blog/open-vs-closed-mortgage-canada/">open versus closed guide</a>. A later rate reset with the same lender is the <a href="/blog/mortgage-blend-and-extend-canada/">blend-and-extend guide</a>. A buyer taking over the loan is the <a href="/blog/assumable-mortgage-canada/">assumable mortgage guide</a>.</p>
    <p>The renewal statement from a federally regulated lender must arrive at least 21 days before the end of the term. That statement is late for a collateral-charge review if you only start then. FCAC's "few months" advice is the earlier clock. Use the 21-day statement to check the offered rate, and use the earlier months to check the registration.</p>
    <p>The commitment, the mortgage agreement, and the land-title or registry record are the documents. A verbal "it's a standard mortgage" is not the registration. Ask for the registered amount as well as the loan amount. If the registered amount is higher than the mortgage, ask what else the charge secures.</p>

    <h2 id="example">What does a labelled collateral-charge switch look like?</h2>
    <p>The illustration uses invented household facts and no invented fee. FCAC does not publish a national discharge cost, so the fee lines stay blank until the lender or lawyer fills them.</p>

    <div class="example-box">
        <strong>Example: a renewal switch with a line of credit under the same charge</strong>
        <div class="example-calculation">
            <div class="line"><span>Mortgage balance, illustration</span><span>$400,000</span></div>
            <div class="line"><span>Line of credit balance, illustration</span><span>$15,000</span></div>
            <div class="line"><span>Discharge and registration fees</span><span>Ask for the dollar amount</span></div>
            <div class="line total"><span>Loans that must be repaid or moved</span><span>Both, if both are secured</span></div>
        </div>
        <p>Illustration, not a quote. The $400,000 and $15,000 are teaching balances. FCAC says every loan agreement secured by the collateral charge must be repaid or transferred. A new lender that will take the mortgage but not the line of credit leaves the line to be paid off before the charge can be removed.</p>
    </div>

    <div class="example-box">
        <strong>Script: questions before you accept a collateral charge</strong>
        <p>"Will this mortgage be registered as a standard charge or a collateral charge? For what amount will the charge be registered? Which other loans can this charge secure? If I switch lenders at renewal, what must I repay or transfer, and what discharge and registration fees apply? Please give me the bank's mortgage-security disclosure in writing."</p>
    </div>

    <div class="step-section">
        <div class="step">
            <div class="step-number">1</div>
            <div class="step-title">Ask for the charge type in writing</div>
            <p>Lender, lawyer, or notary. Do this when you first sign, and again a few months before renewal.</p>
        </div>
        <div class="step">
            <div class="step-number">2</div>
            <div class="step-title">List every secured loan</div>
            <p>Mortgage, line of credit, and any other agreement the charge covers.</p>
        </div>
        <div class="step">
            <div class="step-number">3</div>
            <div class="step-title">Price the exit</div>
            <p>Discharge, registration, appraisal, administration, and any prepayment penalty if you leave mid-term.</p>
        </div>
        <div class="step">
            <div class="step-number">4</div>
            <div class="step-title">Compare the net saving</div>
            <p>A lower rate has to beat the full exit cost over the months you will actually hold the new term.</p>
        </div>
    </div>

    <ul class="checklist">
        <li>Get the charge type and the registered amount in writing.</li>
        <li>List every loan the charge secures.</li>
        <li>Ask what happens to the line of credit if you switch the mortgage.</li>
        <li>Ask for discharge and registration fees in dollars.</li>
        <li>Start the registration check a few months before renewal, not on the 21-day statement date.</li>
        <li>If you are mid-term, add the prepayment penalty to the switching cost.</li>
        <li>Ask the new lender whether it will pay any of the switching costs.</li>
    </ul>

    <div class="warning-box">
        <strong>Watch out:</strong> Paying off the mortgage does not automatically release a collateral charge if another loan is still secured by it. And a renewal offer from a new lender is not complete until the old charge can actually be removed.
    </div>

    <div class="tip-box">
        <strong>Pro tip:</strong> If you want a line of credit and you also expect to shop lenders at every renewal, ask whether a standard-charge mortgage plus a separately registered line is available, and what each registration costs. The cheaper setup depends on those fees, which this page does not invent.
    </div>

    <h2>Do the rules differ by province?</h2>
    <p>Registration is provincial. Ontario, British Columbia, Alberta, and the other common-law provinces register a charge or mortgage on title. Quebec registers a hypothec, and a notary handles the act. FCAC's national pages describe the consumer distinction. They do not print each province's discharge fee. Ask the lawyer or notary in the province where the property sits.</p>
    <p>Credit unions are often provincially regulated. The CBA mortgage-security commitment described by FCAC applies to member banks. A credit union may use a different security document. Ask the same questions anyway: what is registered, for how much, and what must be cleared to leave.</p>

    <h2>When should you get professional help?</h2>
    <p>A lawyer or notary can read the registration and quote the discharge. A mortgage broker can compare a collateral-charge offer with a standard-charge offer. This page does not choose between them for your file. If a line of credit, a car loan, and a mortgage share one charge, get the list of secured agreements before you sign a switch.</p>

    <h2>Frequently asked questions</h2>
    <h3>Is a collateral charge the same as a home equity line of credit?</h3>
    <p>No. A collateral charge is a way of registering security. A home equity line of credit is a revolving loan. A line of credit may be secured by a collateral charge, but the charge can also secure other loans. Ask what the charge actually covers.</p>
    <h3>Can I switch lenders if I have a collateral charge?</h3>
    <p>Yes, but FCAC says you may have to pay fees to remove the charge and register a new one, and you must repay or transfer every loan agreement the charge secures. Price that before you treat a lower rate as a saving.</p>
    <h3>Does a standard charge mean switching is free?</h3>
    <p>No. FCAC lists discharge, registration, transfer, assignment, appraisal, and administration fees among the costs of changing lenders. A standard charge is narrower security. It is not a promise of a free switch.</p>
    <h3>Why would a lender register more than the mortgage amount?</h3>
    <p>FCAC says a higher registration can allow additional borrowing later without discharging the mortgage and registering a new charge. The higher registered amount is not the amount you currently owe.</p>
    <h3>When should I check the charge type before renewal?</h3>
    <p>FCAC says to allow a few months before the renewal date. The renewal statement itself must arrive at least 21 days before the term ends if the lender is federally regulated. Use the earlier window for the registration check.</p>
    <h3>Who can tell me which charge I have?</h3>
    <p>FCAC says to ask the lender, lawyer, or notary. Ask for the registered amount and the list of secured loans, not only the word "mortgage."</p>
    <h3>Does paying off the mortgage release the collateral charge?</h3>
    <p>Not if other loan agreements are still secured by that charge. FCAC says all secured loan agreements must be repaid or transferred before the charge can be removed for a switch.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CHOOSE}">Financial Consumer Agency of Canada: choosing a mortgage, including standard and collateral charges</a>, reviewed December 25, 2026</li>
        <li><a href="${RENEW}">Financial Consumer Agency of Canada: renewing a mortgage, including switching with a collateral charge</a>, reviewed December 25, 2026</li>
        <li><a href="${SECURITY}">Financial Consumer Agency of Canada: mortgage security rights</a>, reviewed December 25, 2026</li>
        <li><a href="${BREAK}">Financial Consumer Agency of Canada: breaking a mortgage contract, including discharge fees</a>, reviewed December 25, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/open-vs-closed-mortgage-canada/">Open versus closed mortgages</a></li>
        <li><a href="/blog/variable-rate-mortgage-trigger-rate-canada/">Variable-rate trigger rates</a></li>
        <li><a href="/blog/mortgage-blend-and-extend-canada/">Blend-and-extend mortgages</a></li>
        <li><a href="/blog/assumable-mortgage-canada/">Assumable mortgages</a></li>
        <li><a href="/blog/mortgage-renewal-strategy-canada/">Mortgage renewal and switching</a></li>
        <li><a href="/blog/mortgage-discharge-when-selling-home-canada/">Mortgage discharge when selling</a></li>
        <li><a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies and tracing</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The registration decides how hard the loan is to move. The tax rules decide whether any of the interest is deductible.</strong></p>
        <p>Interest on the home you live in is not deductible. The Canadian Tax Guide is the filing companion. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const collateralChargeMortgageCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'mortgages-renewal',
  slug: 'collateral-charge-mortgage-canada',
  title: 'Collateral Charge Mortgage in Canada: Switching Costs',
  excerpt:
    'A collateral charge can secure a mortgage plus other loans. Switching lenders can mean clearing every secured loan and paying to replace the charge.',
  content,
});
