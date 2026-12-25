import { batchFooter, batchPost } from './types';

const D = '2026-12-25';
const HUB = '/category/real-estate/mortgages-renewal/';
const CHOOSE = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html';
const BREAK = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html';
const PENALTY = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html';

const disclaimer = `General education, not a mortgage approval, a legal opinion, or a promise that a buyer can take over a loan. Assumable-mortgage rules on this page come from the Financial Consumer Agency of Canada's choosing-a-mortgage page, read December 25, 2026. FCAC does not print a national assumption fee, so this page does not invent one. Confirm assumability, buyer approval, fees, and whether the seller stays liable with the lender and a lawyer or notary.`;

const content = `<div class="container">

    <div class="hook">
        A buyer may want the rate you already have. <span class="highlight">An assumable mortgage lets someone else take over the loan and the property, if the lender approves the buyer and the original terms stay the same.</span> The rest of the mortgage map is the <a href="${HUB}">mortgages and renewal hub</a>.
    </div>

    <p>An assumable mortgage in Canada lets a buyer take over the seller's mortgage and the property, on the original terms, if the lender approves the buyer. The Financial Consumer Agency of Canada says the option is typically available on most fixed-rate mortgages and is not available on variable-rate mortgages or home equity lines of credit. In some provinces, the seller may remain personally liable after the sale.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${CHOOSE}">FCAC</a> says an assumable mortgage allows someone else to take over the mortgage and the property, and the terms of the original mortgage must stay the same.</li>
            <li>The lender must approve the buyer. Approval is not automatic.</li>
            <li>FCAC says the option is typically available on most fixed-rate mortgages, and not on variable-rate mortgages or home equity lines of credit.</li>
            <li>In some provinces, the seller may remain liable if the buyer later misses payments. Some lenders may release the seller if they approve the buyer.</li>
            <li>Lenders may charge a fee to assume a mortgage. The contract indicates whether a fee applies. FCAC does not print a national fee.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FCAC's assumption rules set beside porting and breaking, with a labelled seller checklist on lender approval, unchanged terms, and the provincial risk that the seller stays liable after the buyer takes over.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#what">What is an assumable mortgage?</a></li>
            <li><a href="#who">Who might consider assumption?</a></li>
            <li><a href="#approval">What does lender approval involve?</a></li>
            <li><a href="#liable">Can the seller stay liable?</a></li>
            <li><a href="#compare">How is assumption different from porting or breaking?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is an assumable mortgage in Canada?</h2>
    <p>FCAC says an assumable mortgage allows you to take over someone else's mortgage and property, and allows someone else to take over your mortgage and property. The terms of the original mortgage must stay the same. Assumption is a transfer of the existing contract, not a new mortgage at today's rate.</p>
    <p>That unchanged-terms rule is the point. If rates have risen since the seller signed, the buyer may prefer the old rate. If rates have fallen, the buyer may prefer a new mortgage. Assumption is useful only when the existing terms are worth keeping.</p>
    <p>The buyer takes over the remaining payments and the terms and conditions in the contract, if the lender approves. The buyer does not get to rewrite the rate, the remaining term, or the prepayment rules as part of the assumption. A later change would be a new negotiation with the lender.</p>
    <p>Assumption is also not the same as buying the house with a new mortgage from a new lender. In an ordinary purchase, the seller's mortgage is usually paid out and discharged. Assumption leaves the seller's mortgage in place and changes who owes it, if the lender agrees.</p>

    <h2 id="who">Who might consider an assumable mortgage?</h2>
    <p>FCAC says a buyer may consider assumption if interest rates have gone up since the mortgage was obtained. The buyer is looking at the seller's existing rate, not at a new approval for a new rate. The buyer still has to be approved.</p>
    <p>FCAC says a seller may consider assumption when moving to a less expensive home and wanting to avoid prepayment fees because several years remain on the existing term. If the mortgage is closed, breaking it to sell can trigger a penalty. Assumption, if the lender and the buyer agree, can be a way to avoid that break. It is not available on every contract.</p>
    <p>The penalty a seller might otherwise pay is covered in the <a href="/blog/mortgage-prepayment-penalty-ird-canada/">prepayment penalty guide</a>. FCAC says a closed-mortgage penalty is usually the higher of three months' interest and an interest rate differential. Assumption is one possible alternative to that charge, not a guarantee that the charge disappears. Ask the lender whether an approved assumption avoids the penalty on that contract.</p>

    <div class="table-wrapper">
        <table>
            <caption>When FCAC says assumption may be considered, reviewed December 25, 2026</caption>
            <thead>
                <tr><th>Person</th><th>FCAC's reason</th><th>What still has to be true</th></tr>
            </thead>
            <tbody>
                <tr><td>Buyer</td><td>Interest rates have gone up since the mortgage was obtained</td><td>The lender approves the buyer, and the original terms stay the same</td></tr>
                <tr class="highlight-row"><td>Seller</td><td>Moving to a less expensive home and wanting to avoid prepayment fees with several years left</td><td>The contract is assumable, the buyer is approved, and liability after the sale is clear</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is FCAC's two cases. It is not a statement that assumption saves money in every sale. If the buyer's down payment and the remaining balance do not line up, the deal may still need new financing for the gap.</p>

    <h2 id="approval">What does the lender have to approve?</h2>
    <p>FCAC says the lender must approve the buyer who wants to assume the mortgage. The lender is taking on a new borrower for an existing loan. Credit, income, and the lender's current policies can all matter. A buyer who cannot qualify does not get the old rate by asking for it.</p>
    <p>FCAC says to check with the lender whether the mortgage is assumable. Not every fixed-rate mortgage is assumable, even though FCAC says the option is typically available on most fixed-rate mortgages. "Typically" and "most" are not "always." The contract controls.</p>
    <p>FCAC says lenders may charge a fee to assume a mortgage, and that the contract indicates if a fee is required to complete the transfer. Ask for the fee in dollars. This page does not print a typical fee, because FCAC does not publish one.</p>
    <p>Default insurance, if the original mortgage was insured, is a separate question from assumption. Ask the lender whether the insurer must approve the new borrower. Do not assume the insurance automatically follows the buyer. The premium schedule for a new insured mortgage is a different topic, covered in the <a href="/blog/cmhc-mortgage-insurance-canada/">CMHC insurance guide</a>.</p>

    <h2 id="liable">Can the seller remain liable after the sale?</h2>
    <p>Yes, in some provinces. FCAC says that in some provinces the seller may remain personally liable for the assumable mortgage after the sale. If the buyer does not make the payments, the lender may ask the seller to make them.</p>
    <p>FCAC also says some lenders may release the seller from that responsibility if they approve the buyer. A release is not automatic. Ask for the release in writing before closing. A verbal assurance is not a release.</p>
    <p>This page does not list which provinces keep the seller liable. FCAC says "some provinces" and does not name them on the page reviewed December 25, 2026. Ask the lawyer or notary in the province where the property sits. Do not copy another province's rule into the gap.</p>
    <p>For the seller, remaining liability is a reason to care who the buyer is, even after the keys change hands. For the buyer, the lender's approval is the gate. Both sides need the lender's written decision.</p>

    <div class="warning-box">
        <strong>Watch out:</strong> An approved assumption that does not release the seller can leave the seller responsible for a mortgage on a home the seller no longer owns. Get the release, or a written statement that no release is available, before you treat the sale as finished.
    </div>

    <h2 id="compare">How is assumption different from porting or breaking?</h2>
    <p>Porting is the seller moving their own mortgage to a new home. FCAC says a portable mortgage transfers the balance, the interest rate, and the terms when you sell to buy another home. Assumption is a different person taking over the mortgage and the property. The <a href="/blog/mortgage-porting-canada/">porting guide</a> covers the seller's move. This page covers the buyer taking over.</p>
    <p>Breaking is ending the contract. <a href="${BREAK}">FCAC</a> says selling and moving is one reason people break a mortgage. On a closed mortgage, breaking normally means a prepayment penalty. Assumption, if allowed, is an alternative to that break. If assumption fails, the seller may still face the penalty or a discharge.</p>
    <p>An open mortgage can be broken without a prepayment penalty, which can make assumption less important for the seller. The <a href="/blog/open-vs-closed-mortgage-canada/">open versus closed guide</a> covers that flexibility. A variable-rate mortgage, FCAC says, is not assumable. A fixed-payment variable mortgage has its own trigger-rate rules, covered in the <a href="/blog/variable-rate-mortgage-trigger-rate-canada/">trigger-rate guide</a>.</p>
    <p>A home equity line of credit is also not assumable, on FCAC's page. If the mortgage and a line of credit share a <a href="/blog/collateral-charge-mortgage-canada/">collateral charge</a>, ask what happens to the line if the mortgage is assumed. The charge may secure more than the mortgage.</p>

    <div class="flowchart">
        <div class="flow-node decision">Is the mortgage fixed-rate, and does the lender say it is assumable?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">No: price a new mortgage for the buyer, and price the seller's penalty or discharge.</div>
            <div class="flow-node result">Yes: the lender must approve the buyer, the terms stay the same, and the seller asks for a written release.</div>
        </div>
    </div>
    <p>The flowchart is the gate. A buyer who likes the old rate still has to pass the lender's approval.</p>

    <div class="example-box">
        <strong>Example: a seller with years left on a closed fixed term</strong>
        <p>Illustration, not a quote. Suppose a seller has a closed fixed-rate mortgage and several years left, and wants to buy a less expensive home. FCAC says that seller may consider assumption to avoid prepayment fees. The buyer wants the existing rate because rates have risen. The lender must still approve the buyer. If the lender approves the buyer but will not release the seller, the seller may remain liable in some provinces. The illustration does not assign a penalty dollar, because the penalty depends on the lender's calculator.</p>
    </div>

    <div class="example-box">
        <strong>Script: questions for the lender</strong>
        <p>"Is this mortgage assumable? Is it fixed or variable? Will you approve this buyer, and what documents do you need? What assumption fee applies? If you approve the buyer, will you release the seller from personal liability? Does any default insurance need a separate approval? What happens to a line of credit secured on the same property?"</p>
    </div>

    <div class="step-section">
        <div class="step"><div class="step-number">1</div><div class="step-title">Confirm the contract is assumable</div><p>Ask the lender. FCAC says variable-rate mortgages and home equity lines of credit are not assumable.</p></div>
        <div class="step"><div class="step-number">2</div><div class="step-title">Submit the buyer for approval</div><p>The lender must approve the buyer. The original terms stay the same.</p></div>
        <div class="step"><div class="step-number">3</div><div class="step-title">Price the fee and the alternative</div><p>Compare the assumption fee with the seller's penalty if the mortgage is broken instead.</p></div>
        <div class="step"><div class="step-number">4</div><div class="step-title">Settle liability in writing</div><p>Ask whether the seller is released. In some provinces the seller may otherwise remain liable.</p></div>
    </div>

    <ul class="checklist">
        <li>Ask the lender whether the mortgage is assumable.</li>
        <li>Confirm the rate type. Variable-rate mortgages are not assumable, on FCAC's page.</li>
        <li>Have the buyer apply for lender approval.</li>
        <li>Ask for the assumption fee in dollars.</li>
        <li>Ask whether an approved assumption avoids the prepayment penalty.</li>
        <li>Ask for a written release of the seller, or a written statement that no release is offered.</li>
        <li>Have a lawyer or notary confirm the provincial liability rule.</li>
        <li>Ask what happens to any line of credit on the same property.</li>
    </ul>

    <div class="tip-box">
        <strong>Pro tip:</strong> Put the assumption request in the offer conditions. A buyer who discovers after waiving conditions that the lender will not approve the assumption may have to qualify for a new mortgage at a different rate.
    </div>

    <h2>When should you get professional help?</h2>
    <p>The lender decides whether the mortgage is assumable and whether the buyer is approved. A lawyer or notary handles the transfer of title and can explain whether the seller remains liable in that province. A mortgage broker can compare assumption with a new mortgage. This page is not a recommendation to assume or to refuse an assumption.</p>

    <h2>Frequently asked questions</h2>
    <h3>Can any buyer take over a mortgage?</h3>
    <p>No. FCAC says the lender must approve the buyer. If the lender approves, the buyer takes over the remaining payments and the contract terms.</p>
    <h3>Are variable-rate mortgages assumable?</h3>
    <p>FCAC says the assumable option is not available with variable-rate mortgages and home equity lines of credit. It is typically available on most fixed-rate mortgages. Confirm the contract.</p>
    <h3>Do the mortgage terms change when a buyer assumes the loan?</h3>
    <p>FCAC says the terms of the original mortgage must stay the same. Assumption is not a chance to renegotiate the rate as part of the transfer.</p>
    <h3>Does the seller stay responsible after an assumption?</h3>
    <p>In some provinces, yes. FCAC says the seller may remain personally liable, and the lender may ask the seller to pay if the buyer does not. Some lenders may release the seller if they approve the buyer. Get the answer in writing.</p>
    <h3>Is there a fee to assume a mortgage?</h3>
    <p>FCAC says lenders may charge a fee, and the contract indicates whether a fee is required. Ask for the amount. This page does not print a national fee.</p>
    <h3>Is assumption the same as porting?</h3>
    <p>No. Porting moves the seller's mortgage to the seller's next home. Assumption lets someone else take over the mortgage and the property.</p>
    <h3>Can assumption avoid a prepayment penalty?</h3>
    <p>FCAC lists avoiding prepayment fees as a reason a seller may consider assumption. Whether a particular lender waives the penalty on an approved assumption is a contract question. Ask before you rely on it.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CHOOSE}">Financial Consumer Agency of Canada: choosing a mortgage, including assumable mortgages</a>, reviewed December 25, 2026</li>
        <li><a href="${BREAK}">Financial Consumer Agency of Canada: breaking a mortgage contract</a>, reviewed December 25, 2026</li>
        <li><a href="${PENALTY}">Financial Consumer Agency of Canada: prepayment penalties</a>, reviewed December 25, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/open-vs-closed-mortgage-canada/">Open versus closed mortgages</a></li>
        <li><a href="/blog/collateral-charge-mortgage-canada/">Collateral charge mortgages</a></li>
        <li><a href="/blog/variable-rate-mortgage-trigger-rate-canada/">Variable-rate trigger rates</a></li>
        <li><a href="/blog/mortgage-blend-and-extend-canada/">Blend-and-extend mortgages</a></li>
        <li><a href="/blog/mortgage-porting-canada/">Porting a mortgage</a></li>
        <li><a href="/blog/mortgage-discharge-when-selling-home-canada/">Discharge when selling a home</a></li>
        <li><a href="/blog/cmhc-mortgage-insurance-canada/">CMHC mortgage insurance</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Assumption can move a rate with the house. It does not make the interest deductible.</strong></p>
        <p>Interest on a home the owner lives in is not deductible. The Canadian Tax Guide is the filing companion. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const assumableMortgageCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'mortgages-renewal',
  slug: 'assumable-mortgage-canada',
  title: 'Assumable Mortgage in Canada: Who Can Take Over the Loan',
  excerpt:
    'An assumable mortgage lets a buyer take over the loan if the lender approves. FCAC says the option is typical on fixed-rate mortgages, not on variable loans.',
  content,
});
