import { batchFooter, batchPost } from './types';

const D = '2026-12-14';
const HUB = '/category/real-estate/mortgages-renewal/';
const CHOOSE = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html';
const BREAK = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html';
const CIBC = 'https://www.cibc.com/en/personal-banking/mortgages/resource-centre/port-replace-mortgage.html';
const RBC = 'https://www.rbcroyalbank.com/mortgages/product-advice/porting-a-mortgage.html';
const TD = 'https://www.td.com/ca/en/personal-banking/products/mortgages/what-happens-break-mortgage-penalty';
const CMHC = 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/portability';
const PENALTY = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html';

const disclaimer = `General education, not a mortgage offer, a portability approval, or legal, tax, or lending advice. What porting means in general, and the usual penalty comparison of three months' interest or the interest rate differential, come from the Financial Consumer Agency of Canada, read December 14, 2026. The day windows, the blend descriptions, and the gaps where a window is not published come from CIBC, Royal Bank of Canada, and TD pages read the same day. Nothing here is a national typical window. CMHC's transfer rules, including the two timing lines that this page does not merge, come from CMHC's portability page, read December 14, 2026. The 2.99 percent figure is CIBC's own illustration of a straight port, not a rate offered on December 14, 2026. Confirm the commitment, the penalty calculator, and the insurance request with the lender and, if the loan is insured, with CMHC.`;

const content = `<div class="container">

    <div class="hook">
        Selling the house does not automatically cancel the rate. <span class="highlight">Porting is how some lenders let the old rate move with you, and each lender prints its own conditions.</span> This page, in the <a href="${HUB}">mortgages and renewal hub</a>, lines up what CIBC, RBC, and TD actually publish, then keeps CMHC's insurance transfer as a separate set of rules.
    </div>

    <p>Porting keeps the existing rate and the remaining term on the balance you move, if that lender allows it. CIBC prints a 120-day window for a delayed port of a fixed closed mortgage. RBC requires the purchase and the sale at the same time and does not print a day count. TD describes a port on its break-mortgage page and does not print a day count for that port.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${CHOOSE}">Financial Consumer Agency of Canada</a> says a portable mortgage transfers the balance, the interest rate, and the terms when you sell to buy another home. If the new home costs less than the mortgage, you may still pay a prepayment penalty. Ask before you borrow more.</li>
            <li><a href="${CIBC}">CIBC</a> describes four fixed-rate ports, including a blend when you increase, and a delayed port advanced up to 120 days before the old mortgage is paid off. Its variable product is a replacement, not that port, and the sale and purchase have to fall within 120 days.</li>
            <li><a href="${RBC}">RBC</a> says you can port if you are buying and selling at the same time, and that extra funds can be a blend of the old rate and the current rate. The page says additional terms apply and does not print a number of days.</li>
            <li><a href="${TD}">TD</a> says porting moves the principal, the rate, the remaining term, and the amortization, and that you will not pay a prepayment charge. The porting paragraph does not print a day count, a blend formula, or a buy-before-you-sell rule.</li>
            <li>CMHC insurance is a different transfer. The portability page prints a request clock of 6 months and, separately, a premium credit that runs to 24 months and a line that insurance is portable beyond 2 years with no credit. This article does not collapse those lines.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#means">What porting means</a></li>
            <li><a href="#lenders">What each lender prints</a></li>
            <li><a href="#before">Buying before you sell</a></li>
            <li><a href="#blend">Blends and top-ups</a></li>
            <li><a href="#cmhc">CMHC insurance</a></li>
            <li><a href="#penalty">If you do not port</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="means">What does porting a mortgage mean in Canada?</h2>
    <p>It means the existing mortgage moves to the next house, including the balance, the interest rate, and the terms, if the lender agrees. That is the <a href="${CHOOSE}">Financial Consumer Agency of Canada</a> description of a portable mortgage, on the page about choosing a mortgage. FCAC says you look at porting when the current features are favourable, or when you want to avoid the penalty for breaking the contract early. Check with the lender that the mortgage is eligible, and ask what restrictions apply. Two restrictions are named on that page. If the new home costs less than the amount of the mortgage, you may pay a prepayment penalty. If you need to borrow more for the new home, ask the lender for the details. FCAC does not print a number of days, a blend formula, or a promise that every closed mortgage is portable.</p>
    <p>Porting is not assumption. An assumable mortgage lets a buyer take over your loan and your property, on the original terms, if the lender approves the buyer. FCAC says that option is typically available on most fixed-rate mortgages and is not available on variable-rate mortgages or home equity lines of credit. In some provinces the seller can stay liable if the buyer later misses payments. Porting is you, moving your own loan to a house you are buying. The person across the table does not become the borrower.</p>
    <p>Breaking the contract is the other path, and FCAC lists "you want to buy a new home and are planning on moving" as one reason people break. On a closed mortgage you normally pay a prepayment penalty. An open mortgage can be broken without that penalty. Before you break, FCAC says to find out the penalty, administration fees, appraisal fees, reinvestment fees, and a discharge fee, and whether any cash back has to be repaid. The dollar mechanics of the penalty are the <a href="/blog/mortgage-prepayment-penalty-ird-canada/">interest-rate differential guide</a>. This page does not recompute that example. It asks whether a port avoids the charge, on the lender's own wording.</p>

    <h2 id="lenders">What does each lender's own page say about porting?</h2>
    <p>Three pages, three descriptions. None of them is a rule for the other two, and none of them is a rule for a credit union or a monoline that was not opened. Scotiabank's Advice+ URL for porting a mortgage returned "Sorry! No article was found" on December 14, 2026, so Scotiabank is not in the table. BMO is not in the table. No BMO porting page was used as a source. The cells below are only what CIBC, RBC, and TD printed.</p>

    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a dated table of what CIBC, RBC and TD each print about porting: the day window if they print one, who can use it, and what happens to the rate when the new loan is larger, with CMHC's separate insurance-transfer clocks kept apart from the lender rules.</p>

    <div class="table-wrapper">
        <table>
            <caption>Lender porting terms as each institution's own page states them. Read December 14, 2026. A blank is "not published" on that page, not a guess that the feature is unavailable.</caption>
            <thead>
                <tr><th>What the page states</th><th>CIBC</th><th>RBC</th><th>TD</th></tr>
            </thead>
            <tbody>
                <tr><td>What moves</td><td>On a straight port of a fixed closed mortgage, the rate and the remaining term move with a principal equal to the old balance.</td><td>The existing mortgage, with its current rate and terms, moves to the new home.</td><td>Principal, interest rate, remaining term, and amortization move from the current house to the new one.</td></tr>
                <tr><td>Day window</td><td>On <a href="${CIBC}">CIBC's page</a>, a delayed or reverse port can be advanced up to 120 days before the original mortgage is paid off. <a href="${CIBC}">CIBC</a> gives a variable replacement 120 days for the sale and the purchase. <a href="${CIBC}">CIBC</a> says construction draws must start within 90 days of the sale, and the new home must be finished within one year.</td><td>Not published as a number of days. The page requires the purchase and the sale at the same time, and says additional terms apply.</td><td>Not published for a port. <a href="${TD}">The same page</a> prints 120 days for an early renewal before maturity, which is not a port window.</td></tr>
                <tr><td>Who it applies to</td><td>All CIBC mortgages can be ported if you meet the requirements, except the variable product, which is described as a replacement rather than a port. You can port to a home you are buying or to a property you already own that has no mortgage or line of credit.</td><td>A borrower who is purchasing a new property at the same time as selling the existing one. An RBC Homeline Plan can open additional segments for extra funds.</td><td>Someone selling the current home and moving to a new one. The page says you may want to port. It does not list excluded products.</td></tr>
                <tr><td>Larger new loan</td><td>A port and increase blends the old rate on the remaining balance with CIBC's current rate, for a similar term, on the additional funds.</td><td>Extra funds can blend the existing rate with the current rate. The page does not print the weights.</td><td>Not published. The page does not describe a blend or a top-up.</td></tr>
                <tr><td>Smaller new loan</td><td>A port and decrease keeps the old rate and the remaining term. Part of the prepayment charge is waived or reimbursed based on the new balance.</td><td>Not published as its own case. FCAC, not RBC, says a cheaper house may still mean a penalty.</td><td>Not published.</td></tr>
                <tr><td>Prepayment charge</td><td>CIBC may waive or reimburse all or part of the charge because you are not refinancing or renewing before the term ends. On a decrease, the waiver is partial.</td><td>On the ported amount, you avoid the prepayment charges that apply when you break early.</td><td>You will not have to pay a prepayment charge.</td></tr>
            </tbody>
        </table>
    </div>

    <p><a href="${CIBC}">CIBC's page</a> defines porting as funding a new mortgage on a different property using the remaining term and rate of the existing mortgage. Approval is still required. The straight-port illustration on that page is CIBC's, not a rate on offer: two years left on a five-year term at 2.99 percent becomes a two-year mortgage at 2.99 percent on the new property. This article does not treat 2.99 percent as a rate you can get.</p>

    <div class="example-box">
        <strong>CIBC's own illustration, not a rate and not your mortgage</strong>
        <p>CIBC's page says that on a straight port, if you have 2 years remaining out of a 5-year term at a fixed rate of 2.99 percent, the new mortgage would be a 2-year mortgage at 2.99 percent. The 2.99 percent figure is the number CIBC printed in that example. It is not a contract rate published as available on December 14, 2026, and it is not a payment.</p>
    </div>

    <p><a href="${RBC}">RBC's page</a> says porting is a particularly good idea if your existing rate is lower than current rates, or if breaking the mortgage would mean prepayment charges. The savings it names are the rate you keep, a blend if you need a larger amount, and avoiding prepayment charges on the ported amount. The footnote says additional terms and conditions apply and tells you to speak to a mortgage specialist or the branch. Where the page is silent, the answer is not published. It is not "the same as CIBC."</p>
    <p><a href="${TD}">TD's page</a> puts porting under alternatives to breaking the mortgage. The sentence is that if you are selling and moving, you may want to port, the principal, rate, remaining term, and amortization move, and you will not pay a prepayment charge. TD's page on the penalty itself, the same URL, still describes three months' interest or an interest-rate differential for a closed fixed mortgage that you pay out. Porting is offered there as a way not to pay that charge. It is not a description of how a top-up is priced.</p>

    <h2 id="before">What if you buy the next house before you sell?</h2>
    <p>Only CIBC, of the three pages, describes that timing. A delayed or reverse port means the mortgage on the new property is advanced up to 120 days before the original mortgage is paid off. CIBC says bridge financing may be required, for example for the down payment or the closing costs on the purchase. The page does not print a bridge rate or a bridge fee. Those amounts are not published here.</p>
    <p>RBC's condition is simultaneous: you can port if you are purchasing a new property at the same time as you are selling the existing one. The page does not say what happens if the purchase closes first, and it does not mention bridge financing. TD's page does not discuss buying before selling at all. A reader who needs that gap covered has to ask the lender. This article will not fill TD's or RBC's silence with CIBC's 120 days.</p>
    <p>CIBC also describes a build. You may be able to get construction financing that advances in stages. To qualify, you need to begin withdrawing funds within 90 days of the sale of the existing property, and the new home must be completed within one year. That is a third clock, separate from the 120-day delayed port and from the 120-day variable replacement. RBC and TD do not print a construction rule on the pages read here.</p>

    <h2 id="blend">How do lenders describe a blend or a top-up?</h2>
    <p>They describe it in words, not in a shared formula. CIBC's port and increase is a new principal larger than the remaining principal. The rate on the new mortgage is a blend of the rate on the remaining balance and CIBC's current rate for a product with a similar term, applied to the additional funds. CIBC does not print the weights, so this page does not invent a weighted average and call it CIBC's. RBC says that even if you need a larger amount, you can blend the existing rate with the current rate for the extra funds, and that a Homeline Plan can open additional segments for those funds. RBC does not print the weights either. TD's porting paragraph does not mention a blend.</p>
    <p>A blend-and-extend at renewal time is a different product from a port blend. The <a href="${BREAK}">Financial Consumer Agency of Canada</a> says some lenders let you extend the term before it ends, without a prepayment penalty, though administrative fees may apply. They blend the old rate and the new term's rate, and they must tell you how the new rate is calculated. FCAC calls that a blend-and-extend or a blended mortgage. It is an early renewal with the same lender, not a move to a new house. The page includes a worked illustration of that calculation. This article does not copy the illustration, because it is not a port. If a lender offers both, ask which one you are being quoted. The <a href="/blog/fixed-vs-variable-mortgage-canada/">fixed versus variable page</a> is about which contract you want. The <a href="/blog/mortgage-renewal-strategy-canada/">renewal guide</a> is about the end of the term, when the penalty is usually not the issue.</p>
    <p>A smaller loan is not a blend on CIBC's page. A port and decrease keeps the old rate and the remaining term, and a partial prepayment charge is waived or reimbursed based on the new balance. That matches the risk FCAC names: a cheaper house can still produce a penalty on the amount you do not move. How large the partial charge is, CIBC does not print as a percent. Ask for the number on your balance.</p>

    <h2 id="cmhc">What does CMHC say about transferring the insurance?</h2>
    <p>Insurance portability is not the lender's rate port. <a href="${CMHC}">CMHC's portability page</a> is about moving existing mortgage-loan insurance to a new property so the borrower does not start a brand-new insurance file from zero. The feature is a one-to-one transfer from an existing CMHC-insured loan to a new insured loan. If not all of the original borrowers will be on the new loan, CMHC says it will consider the request on a first-come basis. The feature is not available where an insured mortgage was assumed. The original property must be sold, and the new loan should finance the purchase. The loan on the original property must be in good standing, not in arrears. The new property must have the same intended use, homeowner-occupied or rental.</p>
    <p>Straight portability, on the <a href="${CMHC}">CMHC portability page</a>, needs three things. The new amortization cannot exceed the remaining amortization from the original loan, up to a maximum of 25 years, or a 30-year amortization through CMHC Home Start. The new loan-to-value must be equal to or less than the current loan-to-value of the existing property. The new loan amount must be equal to or less than the current outstanding balance. CMHC's worked examples on the page use dollar purchases. This article does not copy those dollars. If any of the three tests fails, you are not in the straight-port case CMHC describes.</p>
    <p>A larger loan, or a higher loan-to-value, is a different case, and <a href="${CMHC}">CMHC</a> prints criteria for each. Where the amortization is a blend of the remaining term and a longer new term, that page says a blended amortization is subject to a 0.60 percent surcharge applied to the increase in the loan amount, not described there as a surcharge on the whole loan. The page also prints premium schedules, with one column on the total loan and another on the increase. Those bands are the subject of the <a href="/blog/cmhc-mortgage-insurance-canada/">CMHC insurance guide</a>. This page does not restate the grid.</p>
    <p>Two timing lines sit on the same CMHC page. Under the heading for request timing, CMHC says the insurance request must be received within 6 months of the original property's closing date. Further down, a premium credit is available if the insured loan is ported within 2 years of the original closing date, and the credit table runs past 6 months. The page also says mortgage loan insurance is portable beyond 2 years, and that a premium credit will not apply then. This article does not decide which sentence governs a file that is past 6 months and inside 24 months. Ask CMHC, through the lender, which clock applies. Do not let one line erase the other.</p>

    <div class="table-wrapper">
        <table>
            <caption>CMHC premium credit on a port, as the portability page prints it. The credit is a share of the premium already paid on the existing CMHC-insured loan. It is not a lender rate and not a prepayment penalty.</caption>
            <thead>
                <tr><th>Time from the original closing to the new insurance request</th><th>Credit, as a share of the premium previously paid</th></tr>
            </thead>
            <tbody>
                <tr><td>Within 6 months (<a href="${CMHC}">CMHC portability</a>)</td><td>100 percent of the premium already paid</td></tr>
                <tr><td>Within 12 months (<a href="${CMHC}">CMHC portability</a>)</td><td>50 percent of the premium already paid</td></tr>
                <tr><td>Within 24 months (<a href="${CMHC}">CMHC portability</a>)</td><td>25 percent of the premium already paid</td></tr>
            </tbody>
        </table>
    </div>

    <p>Past 2 years, CMHC says the insurance can still be portable and the credit does not apply. A full new amortization of 25 years, or 30 years through Home Start, is what the credit section says is available when the port is inside 2 years. That sentence is about the insurance file. It does not override a lender's remaining-term rule on the rate. You can keep a rate for the months left on the term and still be rewriting the insurance amortization, or the reverse. Read both commitments.</p>

    <h2 id="penalty">What is the penalty if you do not port?</h2>
    <p>On a closed mortgage, you normally pay a prepayment penalty. That is FCAC's line on breaking the contract, and moving is one of the reasons FCAC lists for breaking. On the prepayment-penalty page, <a href="${PENALTY}">FCAC</a> says the penalty will usually be the higher of three months' interest and the interest rate differential, and that the differential calculation can depend on the posted rate and on a discount in the contract. The worked example is the <a href="/blog/mortgage-prepayment-penalty-ird-canada/">penalty guide</a>. TD's own break-mortgage page, the same page that offers porting as the alternative, says a closed variable is typically three months' interest and a closed fixed is the greater of three months' interest and the differential. CIBC says it may waive or reimburse the charge, and on a decrease the waiver is partial. RBC says you avoid the charge on the ported amount.</p>
    <p>Do not sign a sale on the assumption that the port will be approved. CIBC says you have to meet the requirements and be approved. RBC says additional terms apply. TD says you may want to port, which is not an approval. A refused port is a break, and the penalty is then the one in the commitment. Get the penalty quote and the port terms in writing before you waive conditions. Creditor insurance can end if the credit product changes. CIBC says to speak to an advisor about that coverage before you assume it follows the loan. The <a href="/blog/mortgage-pre-approval-canada/">pre-approval guide</a> is the document list for a new application. A port is still an application.</p>

    <div class="warning-box">
        <strong>The mistake is one national window:</strong>
        <p>CIBC prints 120 days and 90 days for specific products. RBC prints "at the same time" and no day count. TD prints no porting day count. The 120 days on that page are for an early renewal. CMHC prints a 6-month insurance-request line and a credit table out to 24 months. Using any one of those numbers as the rule for a different lender, or as the rule for the insurance, is how a closing date gets missed.</p>
    </div>

    <h2 id="faq">Frequently asked questions</h2>

    <h3>Is every Canadian mortgage portable?</h3>
    <p>No. FCAC tells you to check with the lender. CIBC says its mortgages can be ported if you qualify, except the variable product, which it describes as a replacement. RBC limits the description to buying and selling at the same time. TD says you may want to port when you sell and move. A credit union or another bank was not opened for this page. Read that contract.</p>

    <h3>How many days do you have to port?</h3>
    <p>There is no single number. CIBC prints 120 days for a delayed port of a fixed closed mortgage and for a variable replacement, and 90 days to start construction draws after the sale. RBC does not print a porting day count. TD does not either. The 120 days on TD's page are for renewing early, not for a port. CMHC's insurance request line is 6 months from the original property's closing date, which is not a lender's rate window.</p>

    <h3>Can you port and borrow more?</h3>
    <p>CIBC and RBC both describe a blend of the old rate and the current rate on the extra funds. Neither prints the arithmetic. TD's porting paragraph does not describe a top-up. CMHC treats new money, and a higher loan-to-value, as cases that can draw a premium, including a 0.60 percent surcharge on the increase when the amortization is blended. Ask for the blended rate and the insurance premium as two numbers.</p>

    <h3>Does porting avoid the interest-rate differential?</h3>
    <p>On the amount that actually ports, CIBC, RBC, and TD each say the prepayment charge is waived, avoided, or not payable, in the words of their own pages. CIBC's decrease is only a partial waiver. A port that is refused is a break, and the differential can apply. The penalty guide is the calculation. This page is the alternative.</p>

    <h3>Does the CMHC premium credit last two years?</h3>
    <p>The credit table does: 100 percent of the premium already paid within 6 months, 50 percent within 12 months, and 25 percent within 24 months. CMHC also says the insurance is portable beyond 2 years with no credit, and, in a different section, that the request must arrive within 6 months of the original property's closing date. Both lines are on the page. Confirm which one the new application is being underwritten against.</p>

    <h3>Can the buyer just assume the mortgage instead?</h3>
    <p>That is a different feature. FCAC says an assumable mortgage lets someone else take over the loan and the property on the same terms, usually on a fixed-rate mortgage, and not on a variable mortgage or a home equity line of credit. CMHC says its portability feature is not available where an insured mortgage was assumed. Assumption is not a way around that sentence.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CHOOSE}">Financial Consumer Agency of Canada: portable and assumable mortgages</a>, reviewed December 14, 2026</li>
        <li><a href="${BREAK}">Financial Consumer Agency of Canada: breaking a mortgage contract, including blend-and-extend</a>, reviewed December 14, 2026</li>
        <li><a href="${PENALTY}">Financial Consumer Agency of Canada: prepayment penalties, including three months' interest and the interest rate differential</a>, reviewed December 14, 2026</li>
        <li><a href="${CIBC}">CIBC: how to port or replace your mortgage</a>, reviewed December 14, 2026</li>
        <li><a href="${RBC}">RBC Royal Bank: porting a mortgage</a>, reviewed December 14, 2026</li>
        <li><a href="${TD}">TD: what happens if you break your mortgage, including porting</a>, reviewed December 14, 2026</li>
        <li><a href="${CMHC}">CMHC: portability of mortgage loan insurance</a>, reviewed December 14, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/mortgage-prepayment-penalty-ird-canada/">The penalty if you break instead of porting</a></li>
        <li><a href="/blog/mortgage-broker-vs-bank-canada/">Mortgage broker versus the bank</a></li>
        <li><a href="/blog/fixed-vs-variable-mortgage-canada/">Fixed versus variable</a></li>
        <li><a href="/blog/mortgage-renewal-strategy-canada/">Renewing at the end of the term</a></li>
        <li><a href="/blog/cmhc-mortgage-insurance-canada/">CMHC insurance premiums</a></li>
        <li><a href="/blog/mortgage-pre-approval-canada/">What a pre-approval locks</a></li>
        <li><a href="/blog/canadian-mortgage-guide/">The Canadian mortgage guide</a></li>
        <li><a href="/blog/bridge-financing-canada/">Bridge financing in Canada</a></li>
        <li><a href="/blog/mortgage-discharge-when-selling-home-canada/">Mortgage discharge when selling a home</a></li>
        <li><a href="/blog/competing-offers-home-sellers-ontario/">Competing offers for home sellers in Ontario</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The rate can move with the house. The tax character of the interest does not.</strong></p>
        <p>Interest on the home you live in is not deductible. A penalty on that same loan is a personal cost unless the borrowed money is tracing to an investment. The Canadian Tax Guide is the filing side.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const mortgagePortingCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'mortgages-renewal',
  slug: 'mortgage-porting-canada',
  title: 'Porting a Mortgage in Canada: Keep Your Rate When You Move',
  excerpt:
    'Porting can keep your rate when you move, but CIBC, RBC and TD do not print the same window. CMHC insurance transfer runs on a separate clock.',
  content,
});
