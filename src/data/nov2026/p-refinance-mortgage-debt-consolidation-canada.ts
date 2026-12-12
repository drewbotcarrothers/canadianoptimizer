import { batchFooter, batchPost } from './types';

const D = '2026-12-05';
const HUB = '/category/real-estate/mortgages-renewal/';
const BANK = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-418.html';
const B20 = 'https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/residential-mortgage-underwriting-practices-procedures-guideline-2017';
const CLP = 'https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/clarification-treatment-innovative-real-estate-secured-lending-products-under-guideline-b-20';
const MQR = 'https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages';
const REFI = 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/refinance';
const PEN = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html';
const PREP = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html';
const BREAK = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html';
const DIS = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/mortgage-discharge.html';
const RENEW = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/renew-mortgage.html';
const HELOC = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html';
const DEBT = 'https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-consolidation.html';
const RIGHTS = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/rights-prepayments.html';
const ACT10 = 'https://laws-lois.justice.gc.ca/eng/acts/I-15/section-10.html';
const PUR = 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/purchase';

const disclaimer = `General education, not mortgage, tax or debt advice, and not a refinance quote. The 80% limit is Bank Act subsection 418(1), current to November 12, 2026 on the Justice Laws page. The qualifying rate, the 65% HELOC expectation and the straight-switch exception come from OSFI. CMHC's refinance rules come from CMHC's refinance page. The penalty example, the fee types, the discharge ranges and the stress-test wording come from the Financial Consumer Agency of Canada. All of those pages were read on December 5, 2026. The $640,000 home, the $400,000 mortgage, the $30,000 of other debt, the 5% and 18% rates, the $5,000 three-month figure, the $2,000 of other costs and the $7,000 total are an illustration. They are not a lender's penalty, not a posted rate and not your payment. The real prepayment charge is usually the higher of three months' interest and an interest-rate differential, so an illustration that uses only three months' interest is too low whenever the differential is larger. Confirm the commitment, the penalty calculator on your lender's site, and a mortgage professional before you break a term.`;

const content = `<div class="container">

    <div class="hook">
        Credit-card balances feel expensive next to a mortgage, so rolling them into the house looks like an easy win. <span class="highlight">A bank cannot refinance that house above 80% of its value unless a Bank Act exception applies, including insurance of the slice above 80%, and breaking a closed term usually costs a penalty.</span> This page, in our <a href="${HUB}">mortgages and renewal hub</a>, is the cap, the penalty and the break-even.
    </div>

    <p>Bank Act subsection 418(1) stops a bank from refinancing a residential mortgage above 80% of the property's value unless an exception applies, including insurance of the excess. CMHC's published refinance product funds a secondary suite and does not permit equity take-out. If you break a closed term to consolidate other debt, the Financial Consumer Agency of Canada says the prepayment charge is usually the higher of three months' interest and an interest-rate differential.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The uninsured cap is 80% of value at the time of the loan, and it includes a refinance. Insurance of the amount above 80% is the exception the Bank Act names.</li>
            <li>CMHC Refinance is for building a self-contained secondary suite. Additional financing has to be for that project. Equity take-out is not permitted. The premium schedule on that page stops at 90% loan-to-value.</li>
            <li>On a closed term, the penalty is usually the higher of three months' interest and the interest-rate differential. FCAC's own example, on a $200,000 balance at 6% with 36 months left, is a $3,000 three-month charge and a $12,000 differential, so the penalty is $12,000.</li>
            <li>Where a discharge fee is not regulated, FCAC says it typically runs from no charge up to $400. Professional fees for the discharge are typically $400 to $2,500. Those are ranges, not your quote.</li>
            <li>Refinancing and a new HELOC are stress-tested. A straight switch that does not increase the loan or the amortization is the case OSFI does not expect to retest. Adding the other debts increases the loan.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#cap">The 80% cap</a></li>
            <li><a href="#insured">Insured refinances</a></li>
            <li><a href="#penalty">The penalty</a></li>
            <li><a href="#costs">Legal, appraisal and discharge costs</a></li>
            <li><a href="#compare">HELOC, refinance or a loan</a></li>
            <li><a href="#stress">The stress test</a></li>
            <li><a href="#breakeven">The break-even</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="cap">What is the 80% limit when you refinance to consolidate debt?</h2>
    <p>It is a legal cap on the bank, not a guideline you can shop around. <a href="${BANK}">Subsection 418(1) of the Bank Act</a> says a bank shall not make a loan in Canada on the security of residential property for the purpose of purchasing, renovating or improving that property, or refinance such a loan, if the loan plus any mortgage with an equal or prior claim would exceed 80% of the value of the property at the time of the loan. The Act on the Justice Laws site was current to November 12, 2026.</p>
    <p>The exceptions in subsection 418(2) are specific. The cap does not apply to a loan made or guaranteed under the National Housing Act or another Act of Parliament that sets a different limit, or where repayment of the amount above the cap is guaranteed or insured by a government agency or a private insurer approved by the Superintendent. A mortgage the bank takes back on a property it is selling, including after it realizes on security, is also outside the subsection. Consolidating credit cards is not, by itself, one of those exceptions. If the new loan, together with any equal or prior mortgage, would sit above 80% of value, the bank needs an insurance or guarantee exception that actually covers that loan.</p>
    <p><a href="${B20}">OSFI Guideline B-20</a> says the same thing in the regulator's words. By law, residential mortgages underwritten to purchase, renovate or improve a property must be insured if the loan-to-value is greater than 80%. Conventional loans, at or below 80%, do not require mortgage insurance by law. The loan-to-value is recalculated on any refinancing. B-20 also tells the lender to document the purpose, and it names debt consolidation as one type of refinancing, alongside a change to the loan, access to home equity, and a renovation. OSFI's <a href="${CLP}">2022 advisory on combined loan plans</a> states the legal maximum loan-to-value for an uninsured mortgage as 80%, and says a combined plan's overall limit cannot exceed that.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration break-even. A $400,000 mortgage at an illustration rate of 5%, plus $2,000 of illustration costs, is $7,000 of cash to break the term and fold in $30,000 of other debt carried at an illustration 18%. The interest gap on that $30,000 is $325 a month, so 21 months of the gap covers $6,825 and the rest falls in the next month. Swap in the penalty your lender actually quotes.</p>

    <h2 id="insured">Can you use mortgage insurance to refinance above 80%?</h2>
    <p>Only inside a product an insurer actually offers. <a href="${REFI}">CMHC Refinance</a>, on the page reviewed December 5, 2026, is for homeowners who refinance to create a self-contained secondary suite. Financing must be used to facilitate construction and completion of that project. The page says equity take-out is not permitted, and that all improvement costs are expected to relate directly to the suite. The suite cannot be a short-term rental, which the page defines as any rental of less than 90 consecutive days. Insured financing is supposed to be approved before construction starts, or at least at an early stage. Borrowers must already own the home, and the borrower or a close relative must live in it.</p>
    <p>The premium schedule on that page runs from 0.60% at a loan-to-value up to and including 65%, through 3.10% in the 85.01% to 90% band. There is no row above 90%. The premium charged is the lesser of the premium on the total loan and the premium on the increase to the loan, and it may be added to the insured loan. An amortization beyond 25 years adds a 0.20% surcharge. None of that schedule is a licence to roll credit-card balances into an insured mortgage. Paying off other debt is equity leaving the house. The product says that is not permitted.</p>
    <p>This page does not describe a Sagen or Canada Guaranty refinance product. Their public home pages, opened the same day, did not print a refinance loan-to-value rule or a debt-consolidation rule. If a private insurer publishes a different refinance, the Bank Act exception still requires that the insurer be one the Superintendent has approved and that the insurance actually covers the amount above 80%. A slogan on a homepage is not that approval.</p>

    <h2 id="penalty">What penalty do you pay if you refinance before the term ends?</h2>
    <p>On a closed mortgage, usually the higher of three months' interest and an interest-rate differential. The <a href="${PEN}">FCAC prepayment-penalty page</a> says the charge applies if you pay more than the privilege allows, break the contract, transfer to another lender before the end of the term, or pay the mortgage off early, including when you sell. An open mortgage can be prepaid without that penalty. The same page says the differential is usually the one the lender uses when your rate is higher than the current rate and you signed less than five years ago. Federally regulated lenders have to put a penalty calculator on their website. The method, including the way a discount off the posted rate widens the gap, is the <a href="/blog/mortgage-prepayment-penalty-ird-canada/">IRD penalty guide</a>. This page does not rebuild that formula.</p>
    <p>FCAC's own example is the scale. A balance of $200,000 at 6%, with 36 months left, against a posted rate of 4% for a similar term, produces about $3,000 of three months' interest and an interest-rate differential of $12,000. The penalty in the example is $12,000, the higher of the two, and FCAC says you may also pay an administration fee. Those inputs are FCAC's illustration of the rule. They are not a rate on offer and they are not the penalty on a consolidation.</p>
    <p>Two exits sit beside a full break. <a href="${BREAK}">FCAC's page on breaking the contract</a> says a lender may let you blend and extend before maturity. You do not pay a prepayment penalty on that option, though you may pay administrative fees, and the lender blends the old rate with the new term's rate. The lender has to tell you how the new rate is calculated. Waiting until the term ends is the other exit. At the end of the term, the renewing page says you pay the balance in full or you renew. The prepayment penalty is for paying the mortgage off before the end of the term, which is why the <a href="/blog/mortgage-renewal-strategy-canada/">renewal guide</a> tells you to shop then. A term longer than five years has a further limit in <a href="${ACT10}">section 10 of the Interest Act</a>: after those five years, a person who pays the principal and interest owing, plus three months' further interest, is not chargeable for further interest. The section does not apply to a mortgage given by a corporation, or to a prescribed mortgage given by a prescribed entity. Read it against the mortgage before you treat a long term as a full lock.</p>
    <p>The <a href="${RIGHTS}">code-of-conduct page</a> on prepayment rights lists refinancing the mortgage as one of the actions that can trigger a prepayment charge, along with transferring to another lender and prepaying more than the agreement allows. Banks that follow the code provide a calculator, a phone number, and a written statement of the charge if you confirm you are prepaying. Ask for that statement before you sign a new loan that depends on breaking the old one. The breaking-the-contract page says you may also have to repay cash back you received when the mortgage was set up. FCAC describes cash back there as an optional feature, a percentage of the mortgage paid to you in cash, and says breaking the contract can mean paying it back.</p>

    <h2 id="costs">What do appraisal, legal and discharge costs actually run?</h2>
    <p>FCAC names the categories and prints ranges only for the discharge. <a href="${BREAK}">Breaking the contract</a> tells you to ask about the prepayment penalty, administration fees, appraisal fees, reinvestment fees, and a discharge fee to remove the current charge and register a new one. It does not print a national dollar figure for the appraisal or the legal work. <a href="${RENEW}">Renewing or switching</a> lists setup fees that may include discharge, registration, transfer or assignment fees, an appraisal if one is needed, and other administration fees, and says to ask whether the new lender will pay some of them. A collateral charge can mean extra fees to remove the old charge and register the new one, and every loan under that charge, including a line of credit or a car loan, has to be repaid or moved.</p>
    <p>The <a href="${DIS}">discharge page</a> is the one with numbers. Where provincial or territorial law does not cap the lender's discharge fee, FCAC says the lender's own fee typically ranges from no charge up to $400, and that a federally regulated lender must disclose the fee in the contract. Some provinces and territories do regulate a maximum. This page does not copy one province's cap into another. Professional fees for a lawyer, a notary or a commissioner of oaths are typically $400 to $2,500. A penalty for paying the mortgage off before the end of the term is separate from those fees. In Quebec the professional is often a notary. The dollar you will pay is the quote, not the top of FCAC's typical range.</p>

    <h2 id="compare">How does a refinance compare with a HELOC or a consolidation loan?</h2>
    <p>They put the same debts into different contracts. <a href="${DEBT}">FCAC's debt-consolidation page</a> says consolidation means one payment instead of many, and that moving high-interest debt to a lower-interest product may save money, or may cost more if the new term is longer. It lists a personal loan, a loan designed for consolidation, and a home-equity loan, which it describes as borrowing against the equity in the home to pay the other debt. A line of credit is the other product on that page: interest only on what you draw, a minimum payment that often covers interest and not principal, and a rate that is normally variable. A balance-transfer card is a third path, with a promotional rate FCAC says usually lasts 6 to 18 months. The card arithmetic is <a href="/blog/balance-transfer-vs-consolidation-loan-canada/">balance transfer versus a consolidation loan</a>. This page does not rerun it.</p>

    <div class="table-wrapper">
        <table>
            <caption>Three ways to roll other debt into a cheaper payment, from pages reviewed December 5, 2026. Dollar fees that are not in this table are not a national price.</caption>
            <thead>
                <tr><th>Path</th><th>Published limit</th><th>What it costs to get out</th><th>What you give up</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Refinance the mortgage and add the other debts</td><td>80% of value unless the excess is insured. CMHC's insured refinance does not allow equity take-out.</td><td>Usually the higher of three months' interest and the interest-rate differential, plus discharge and legal costs if you break a closed term</td><td>The old rate and the old term. The other debt is now secured by the house.</td></tr>
                <tr><td>HELOC, alone or beside the mortgage</td><td>FCAC: up to 65% of value. Minimum equity of more than 35% for a standalone line, or 20% when the line is combined with a mortgage. OSFI: the non-amortizing piece at or below 65%, and the whole uninsured plan at or below 80%.</td><td>FCAC says you may pay a standalone line off at any time without a prepayment penalty. Cancelling it can still mean legal, administration and discharge fees.</td><td>A variable rate the lender can change, and a minimum that may not repay principal. The room stays available, which is how the balance returns.</td></tr>
                <tr><td>Personal or consolidation loan</td><td>Not a loan-to-value rule on the FCAC page. Approval is the lender's.</td><td>Whatever the loan contract says. FCAC does not print one national penalty.</td><td>A rate that is often higher than a mortgage rate. An unsecured loan does not put the house on the line. A home-equity loan does.</td></tr>
            </tbody>
        </table>
    </div>
    <p>The <a href="${HELOC}">FCAC HELOC page</a> is the source of the 65% borrowing limit and the equity minimums. Its fee list matches the refinance list in kind and not in dollars: appraisal, legal fees to register the home, a title search, administration, and possibly a monthly fee, plus cancellation and discharge fees if you close the line. OSFI's 65% figure is the non-amortizing component. Credit above that, up to the 80% uninsured cap, is supposed to amortize and, on a combined plan, not readvance. The tracing rules for when HELOC interest is deductible are <a href="/blog/heloc-strategies-cra-clean-canada/">the HELOC guide</a>. Interest on money used to pay off personal credit cards is generally not deductible. Consolidating consumer debt does not turn the mortgage into an investment loan.</p>

    <h2 id="stress">Do you have to pass the stress test to refinance?</h2>
    <p>Yes, when the loan is a new origination. <a href="${PREP}">FCAC's page on preparing for a mortgage</a> says banks must use the higher of 5.25% and the rate you negotiate plus 2%, for insured and uninsured mortgages, and that you need to pass that test if you already have a mortgage and you refinance or you take out a home equity line of credit. <a href="${MQR}">OSFI's minimum qualifying rate</a> for uninsured mortgages, last modified January 29, 2026, is the greater of the contract rate plus 2% or 5.25%. The floor is 5.25% and the buffer is 2%. OSFI reviews both at least annually.</p>
    <p>The exception is a straight switch, not a consolidation. OSFI does not expect lenders to apply that qualifying rate when an uninsured mortgage moves from one federally regulated lender to another with no increase in the amortization and no increase in the loan amount. Adding credit-card balances increases the loan amount. The exception does not cover that file. A plain renewal with the same lender, with no new money, is a different conversation, and it is the renewal guide. The full qualifying-rate arithmetic is the <a href="/blog/mortgage-stress-test-canada/">stress test guide</a>.</p>

    <h2 id="breakeven">When does the penalty pay for itself?</h2>
    <p>When the interest you stop paying on the expensive debt, after the interest the same dollars will cost inside the mortgage, covers the penalty and the other cash costs before you would have cleared the debt anyway. FCAC's instruction on breaking a contract is the same test in the regulator's words: make sure the benefits save you money once every fee is included. The illustration below uses three months' interest only, so it is the optimistic case. If the interest-rate differential is larger, which is what happened in FCAC's $12,000 example, the break-even moves out.</p>

    <div class="example-box">
        <strong>Illustration: break-even on folding other debt into the mortgage</strong>
        <p>Every dollar and every rate in this box is an illustration. The home is worth $640,000. The mortgage balance is $400,000 at 5%. The other debt is $30,000 at 18%. None of those figures is a posted rate, a listing or a lender's penalty quote. The 18% is not a legal maximum and not a card you can apply for from this page.</p>
        <p>The new loan in the illustration is $430,000. Divided by the $640,000 value, that is 67.1875% loan-to-value, under the 80% cap. Eighty percent of $640,000 is $512,000, so the illustration has $112,000 of room under the cap before the other debt is added, and the $30,000 fits inside it. A file that needed more than that room would be asking the bank to go through the insurance exception, which the CMHC refinance page does not offer for equity take-out.</p>
        <div class="example-calculation">
            <div class="line"><span>Three months' interest on $400,000 at 5%</span><span>$5,000</span></div>
            <div class="line"><span>Illustration for legal, appraisal and discharge costs</span><span>$2,000</span></div>
            <div class="line"><span>Cash cost if the differential is not higher</span><span>$7,000</span></div>
            <div class="line"><span>One year of interest on $30,000 at 18%, balance unchanged</span><span>$5,400</span></div>
            <div class="line"><span>One year of interest on the same $30,000 at 5%</span><span>$1,500</span></div>
            <div class="line total"><span>Interest gap in the illustration</span><span>$3,900 a year, or $325 a month</span></div>
        </div>
        <p>The $2,000 is not FCAC's fee. It is a stand-in inside the kinds of cost FCAC names, and it sits inside the $400 to $2,500 range FCAC gives for professional discharge fees. Replace it with the quote. The interest figures hold the $30,000 flat for the year, which overstates the saving if you are paying the balance down. At $325 a month, 21 months of the gap is $6,825. That covers all but $175 of the $7,000, so the illustration earns the cost back during the 22nd month, and only if the penalty really is three months' interest. An interest-rate differential of the size in FCAC's $12,000 example would wipe out more than three years of this gap.</p>
    </div>

    <div class="flowchart">
        <div class="flow-node decision">Is the new loan, plus any equal or prior mortgage, over 80% of value?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Over 80%: the Bank Act blocks the bank unless an approved insurer covers the excess. CMHC's refinance page does not cover equity take-out.</div>
            <div class="flow-node result">At or under 80%: ask for the penalty statement. Compare it with the interest gap on the debt you would actually pay off. A blend-and-extend may avoid the penalty.</div>
        </div>
    </div>
    <p>The same decision in one line: if the combined loan would exceed 80% of value, this is not a consolidation the Bank Act lets a bank do without insurance, and the CMHC product reviewed for this page will not insure it. If it would not, the question is whether the penalty and the fees are smaller than the interest you stop paying.</p>

    <h2 id="faq">Frequently asked questions</h2>

    <h3>Can a refinance go to 95% of the home's value the way a purchase can be insured?</h3>
    <p>Not on the refinance page reviewed for this guide. The Bank Act cap is 80% unless the excess is insured. CMHC's refinance schedule stops at 90% loan-to-value, and the product does not permit equity take-out. <a href="${PUR}">CMHC's purchase page</a> insures a purchase up to 95% loan-to-value. That is a different product, for buying a home.</p>

    <h3>Does a HELOC avoid the 80% cap?</h3>
    <p>No. FCAC caps what you may borrow on the line at 65% of value. OSFI expects the non-amortizing component to stay at or below 65%, and a combined uninsured plan to stay at or below 80%. A line beside a mortgage still counts toward the mortgage claim the Bank Act adds up.</p>

    <h3>Is a refinance stress-tested when you stay with the same lender and add the debts?</h3>
    <p>Expect a new test. FCAC says a refinance is one of the reasons an existing mortgage borrower has to qualify at the higher rate. OSFI's exemption is a straight switch that does not increase the loan amount or the amortization. Adding balances increases the loan.</p>

    <h3>Is the penalty always three months' interest?</h3>
    <p>No. FCAC says it is usually the higher of three months' interest and the interest-rate differential. In FCAC's example the differential is $12,000 and three months' interest is about $3,000, so the penalty is $12,000. FCAC also says the way the charge is calculated varies by lender. The commitment is the authority, and the lender's calculator is the dollar.</p>

    <h3>Can a blend-and-extend avoid the penalty?</h3>
    <p>FCAC says a lender may let you extend the term early, blend the old rate with the new one, and skip the prepayment penalty. You may still pay administrative fees. The lender has to explain the blended rate. That option keeps you with the current lender. It is not a promise that the blended rate beats a competitor's rate after a penalty.</p>

    <h3>Is the interest deductible after the debts are consolidated?</h3>
    <p>Not because the rate is lower. Interest deductibility follows the use of the borrowed money. Paying off personal credit cards, a car, or a vacation is a personal use. The HELOC guide is the tracing test. A tax professional is the person who applies it to the year you refinance.</p>

    <h3>What changes if you wait until renewal?</h3>
    <p>Then you are not breaking a closed term to add the debt. OSFI's straight-switch exemption is about moving the existing loan without increasing it. The other debt keeps its own rate until you deal with it. Run the interest gap for the months left in the term before you pay a penalty to start the gap sooner. The renewal guide is the shopping list for that date.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${BANK}">Justice Laws: Bank Act, section 418</a>, reviewed December 5, 2026</li>
        <li><a href="${B20}">OSFI: Guideline B-20, Residential Mortgage Underwriting Practices and Procedures</a>, reviewed December 5, 2026</li>
        <li><a href="${CLP}">OSFI: Clarification on combined loan plans under Guideline B-20</a>, reviewed December 5, 2026</li>
        <li><a href="${MQR}">OSFI: Minimum qualifying rate for uninsured mortgages</a>, reviewed December 5, 2026</li>
        <li><a href="${REFI}">CMHC: Refinance, secondary suites</a>, reviewed December 5, 2026</li>
        <li><a href="${PEN}">Financial Consumer Agency of Canada: Mortgage prepayment penalties</a>, reviewed December 5, 2026</li>
        <li><a href="${PREP}">Financial Consumer Agency of Canada: Preparing to get a mortgage</a>, reviewed December 5, 2026</li>
        <li><a href="${BREAK}">Financial Consumer Agency of Canada: Breaking your mortgage contract</a>, reviewed December 5, 2026</li>
        <li><a href="${DIS}">Financial Consumer Agency of Canada: Discharging a mortgage</a>, reviewed December 5, 2026</li>
        <li><a href="${RENEW}">Financial Consumer Agency of Canada: Renewing your mortgage</a>, reviewed December 5, 2026</li>
        <li><a href="${HELOC}">Financial Consumer Agency of Canada: Home equity lines of credit</a>, reviewed December 5, 2026</li>
        <li><a href="${DEBT}">Financial Consumer Agency of Canada: Debt consolidation</a>, reviewed December 5, 2026</li>
        <li><a href="${RIGHTS}">Financial Consumer Agency of Canada: Mortgage prepayment rights</a>, reviewed December 5, 2026</li>
        <li><a href="${ACT10}">Justice Laws: Interest Act, section 10</a>, reviewed December 5, 2026</li>
        <li><a href="${PUR}">CMHC: Mortgage loan insurance for purchase</a>, reviewed December 5, 2026. Cited for the 95% purchase loan-to-value band only.</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/mortgage-prepayment-penalty-ird-canada/">Prepayment penalties: when the interest-rate differential beats three months' interest</a></li>
        <li><a href="/blog/mortgage-renewal-strategy-canada/">Mortgage renewal: when a straight switch skips the qualifying rate</a></li>
        <li><a href="/blog/mortgage-stress-test-canada/">Mortgage stress test: the qualifying rate on a new loan</a></li>
        <li><a href="/blog/heloc-strategies-cra-clean-canada/">HELOC interest and the CRA's use test</a></li>
        <li><a href="/blog/balance-transfer-vs-consolidation-loan-canada/">Balance transfer versus a consolidation loan</a></li>
        <li><a href="/blog/readvanceable-mortgage-canada/">Readvanceable mortgages and the 65% line</a></li>
        <li><a href="/blog/fixed-vs-variable-mortgage-canada/">Fixed versus variable: the rate you give up if you break the term</a></li>
        <li><a href="/blog/reverse-mortgage-canada/">Reverse mortgages: no monthly payment, interest added to the balance</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A lower rate does not make the interest deductible.</strong></p>
        <p>The Canadian Tax Guide is the filing side of a refinance: which interest is personal, and which interest still has to be traced to an income-earning use.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/personal-line-of-credit-canada/">Personal line of credit: interest, minimums and prime</a> &middot; <a href="/blog/car-loan-vs-lease-canada/">Car loan versus lease: the total, not the payment</a> &middot; <a href="/blog/balance-transfer-vs-consolidation-loan-canada/">Balance transfer versus a consolidation loan</a></p>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const refinanceMortgageDebtConsolidationCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'mortgages-renewal',
  slug: 'refinance-mortgage-debt-consolidation-canada',
  title: 'Refinance a Mortgage to Consolidate Debt: The 80% Limit',
  excerpt:
    'A bank cannot refinance above 80% of value unless the excess is insured, and CMHC bars equity take-out. The penalty and a labelled break-even.',
  content,
});
