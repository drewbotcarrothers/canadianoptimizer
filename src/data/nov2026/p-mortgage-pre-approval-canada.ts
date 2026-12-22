import { batchFooter, batchPost } from './types';

const D = '2026-12-11';
const UPDATED = '2026-12-22';
const HUB = '/category/real-estate/first-time-buyers/';
const PRE = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preapproval-qualify-mortgage.html';
const PREP = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html';
const OSFI = 'https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages';
const PUR = 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/purchase';
const FCACDP = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html';

const disclaimer = `General education, not a mortgage pre-approval, a rate hold or lending advice. What a pre-approval can include, the 60-to-130-day range, the document list, the credit check and the reasons a later application can be refused come from the Financial Consumer Agency of Canada, read December 22, 2026. The minimum qualifying rate for uninsured mortgages, the greater of the contract rate plus 2% or 5.25%, comes from OSFI, whose page was modified January 29, 2026 and was read December 22, 2026. FCAC's preparing-for-a-mortgage page states the same greater-of test for insured and uninsured mortgages at banks, and it states the 39% and 44% ratios as figures your housing costs and total debt load should not exceed. CMHC states 39% and 44% as maximum thresholds for the loans it insures, calculated at that same qualifying rate, and it states a 25-year maximum amortization on Purchase unless a buyer qualifies for 30 years. The 4% rate is the interest rate FCAC assumed in its down-payment cost example, reused here as an illustration contract rate, not an offer available on December 22, 2026. The $144,000 income, the $800 of other monthly debt, the $400 of property tax and the $175 of heat are illustration assumptions, not a household and not a tax bill. The $610,341 mortgage and the two payments are our arithmetic on those inputs, with semi-annual compounding and the principal rounded to the nearest dollar. A lender can use a stricter ratio, a different heating figure and a different amortization. Confirm the commitment.`;

const content = `<div class="container">

    <div class="hook">
        A pre-approved mortgage letter feels like permission to shop. <span class="highlight">It is a rate hold and a ceiling the lender may still withdraw once it sees the house.</span> This page, in our <a href="${HUB}">first-time buyers hub</a>, sets out what the Financial Consumer Agency of Canada says the letter can lock, the documents it takes, and one illustration of the qualifying math behind the number.
    </div>

    <p>To get a pre-approved mortgage in Canada, a lender reviews your finances and may show a maximum loan, an estimated payment, and a rate held for 60 to 130 days. The Financial Consumer Agency of Canada says this does not guarantee approval. The property and down payment still have to pass. Banks also apply the stress test.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${PRE}">Financial Consumer Agency of Canada</a> says a pre-approval may also be called a prequalification or a preauthorization. Lenders do not share one definition.</li>
            <li>The rate hold FCAC prints is 60 to 130 days, depending on the lender. No single national length is published. Ask how long that lender guarantees the rate, whether a lower rate later replaces it, and whether the hold can be extended.</li>
            <li>Banks must qualify you at the higher of 5.25% and the rate you negotiate plus 2%, on insured and uninsured mortgages. OSFI states that same greater-of test for uninsured mortgages at federally regulated lenders.</li>
            <li>CMHC's insured maxima are 39% gross debt service and 44% total debt service, at that qualifying rate. FCAC uses the same two percentages as a "shouldn't be more than" guide and says you may still qualify slightly above them.</li>
            <li>The dollar result below is one labelled illustration. It is not your letter. The cash you must still bring is the <a href="/blog/minimum-down-payment-canada/">minimum down payment</a>.</li>
        </ul>
    </div>

    <div class="checklist">
        <strong>Pre-approved mortgage checklist, verified December 22, 2026</strong>
        <ul>
            <li>Order your Equifax and TransUnion credit reports before the lender pulls them. The FCAC says a lender will look at your credit report.</li>
            <li>Gather identification, proof of employment, and proof you can pay the down payment and closing costs. Self-employed applicants may need CRA notices of assessment for the past 2 years.</li>
            <li>Ask how long the rate is guaranteed. FCAC prints 60 to 130 days, depending on the lender. Get the expiry date in writing.</li>
            <li>Ask whether a lower rate during the hold replaces the held rate, and whether the hold can be extended.</li>
            <li>Budget for the stress test: banks use the higher of 5.25% and the contract rate plus 2%, on insured and uninsured mortgages.</li>
            <li>Keep housing costs near 39% of gross income and total debt near 44%, the guides FCAC prints. CMHC uses those same percentages as maxima on insured loans.</li>
            <li>Treat the letter as a ceiling. FCAC says the approved amount depends on the property value and the down payment.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the letter is</a></li>
            <li><a href="#hold">The rate hold</a></li>
            <li><a href="#documents">The document checklist</a></li>
            <li><a href="#rate">The qualifying rate</a></li>
            <li><a href="#example">One illustration household</a></li>
            <li><a href="#credit">The credit check</a></li>
            <li><a href="#guarantee">Why it is not approval</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a mortgage pre-approval in Canada?</h2>
    <p>It is a process, not a funded loan. The <a href="${PRE}">Financial Consumer Agency of Canada</a> says that while you are shopping, lenders have a process which may let you know the maximum mortgage you could qualify for, estimate your payments, and lock in an interest rate for 60 to 130 days, depending on the lender. During that process the lender looks at your finances to find the maximum it may lend and the interest rate. It asks for personal information and documents, and it likely runs a credit check. FCAC's next sentence is the one people skip: this process does not guarantee your approval for a mortgage.</p>
    <p>The same page says the steps may be divided differently from one lender to the next, and that the process may be called a mortgage prequalification or a mortgage preauthorization. Different lenders have different definitions and criteria for each step they offer. A letter headed "pre-qualified" and a letter headed "pre-approved" are not interchangeable just because a website uses one phrase. Read the letter for three things: the maximum amount, the rate, and the date the rate hold ends. If any of the three is missing, you do not yet have the thing FCAC describes.</p>
    <p>You can get that letter from a lender or from a mortgage broker. Lenders, in FCAC's list, include banks, caisses populaires, credit unions, mortgage companies, insurance companies, trust companies and loan companies. They lend to you directly. A broker does not lend. The broker arranges a lender, is generally paid a commission by that lender rather than a fee by you, and does not see every lender's products. Provinces and territories regulate brokers. FCAC tells you to ask which lenders the broker works with, and to confirm the licence with the provincial or territorial regulator. Switching lenders after you have signed a mortgage contract can mean a prepayment penalty. The pre-approval is the moment to compare, because the penalty has not started. The cost of leaving later is the <a href="/blog/mortgage-prepayment-penalty-ird-canada/">prepayment penalty guide</a>. The contract you will eventually sign is the <a href="/blog/canadian-mortgage-guide/">Canadian mortgage guide</a>.</p>

    <h2 id="hold">How long does a pre-approval hold the rate?</h2>
    <p>For 60 to 130 days, depending on the lender. That range is the only length the <a href="${PRE}">Financial Consumer Agency of Canada</a> prints. It is not a promise that your lender uses any single length inside the range. A lender's own page may print its own hold. This guide does not promote one lender's hold to a national typical. FCAC's question list is the practical version: ask how long they guarantee the preapproved rate, whether you will automatically get the lowest rate if interest rates go down while you are preapproved, and whether the pre-approval can be extended.</p>
    <p>The hold is on a rate, not on a house. FCAC says the preapproval amount is the maximum you may get, and that it does not guarantee you will get a mortgage for that amount. The approved amount will depend on the value of the property and the amount of your down payment. You also need money, beyond the mortgage, for closing costs, moving costs and ongoing maintenance. A hold that expires the week of closing is a new application at whatever rate is then on offer. Ask for the expiry date in writing before you book a moving truck.</p>

    <h2 id="documents">What documents does a lender ask for?</h2>
    <p>FCAC prints a list, and then says the lender may ask for more. Before preapproving you, a lender or broker looks at your assets, your income and your level of debt. You need to provide identification, proof of employment, proof you can pay for the down payment and closing costs, information about other assets such as a car, a cottage or a boat, and information about your debts or financial obligations.</p>

    <div class="table-wrapper">
        <table>
            <caption>Document checklist drawn from the Financial Consumer Agency of Canada's pre-approval page, reviewed December 22, 2026. No dollar amount in this table is a fee or a limit.</caption>
            <thead>
                <tr><th>What FCAC says to provide</th><th>What it is there to show</th></tr>
            </thead>
            <tbody>
                <tr><td>Identification</td><td>Who is applying</td></tr>
                <tr><td>Proof of employment</td><td>Income the ratios will be built on</td></tr>
                <tr><td>A recent pay stub, as FCAC's example of salary or hourly pay</td><td>Current pay rate, position, and how long you have been with the employer</td></tr>
                <tr><td>Notices of assessment from the Canada Revenue Agency for the past 2 years, if you are self-employed</td><td>Income that a pay stub does not show</td></tr>
                <tr><td>Proof you can pay the down payment and the closing costs</td><td>The cash is real and timed for closing</td></tr>
                <tr><td>Recent statements for bank accounts or investments, if the lender asks</td><td>Where the down payment sits</td></tr>
                <tr><td>Other assets, such as a car, a cottage or a boat</td><td>What else you own</td></tr>
                <tr><td>Debts: credit cards, car loans, lines of credit, student loans, child or spousal support, and any other debt</td><td>The payments that sit in the total debt service ratio</td></tr>
            </tbody>
        </table>
    </div>
    <p>The down-payment proof is where a gift, a Home Buyers' Plan withdrawal or an FHSA withdrawal has to be traceable. The tiers and the CMHC premium on the minimum are the <a href="/blog/minimum-down-payment-canada/">minimum down payment page</a>. The gift letter is the <a href="/blog/gifted-down-payment-canada/">gifted down payment guide</a>. The order of the withdrawals is <a href="/blog/fhsa-home-purchase-sequencing-canada/">FHSA sequencing</a> and the <a href="/blog/home-buyers-plan-hbp-guide/">Home Buyers' Plan guide</a>. A statement that arrives after the rate hold expires does not extend the hold.</p>

    <h2 id="rate">What qualifying rate does the pre-approval use?</h2>
    <p>The higher of 5.25% and the contract rate plus 2 percentage points. The <a href="${PREP}">Financial Consumer Agency of Canada</a> says federally regulated entities such as banks require a stress test, and that lenders that are not federally regulated may require one too. You have to show you can afford the payment at a qualifying rate, which is typically higher than the rate in the contract. For banks, FCAC says the test is the higher of 5.25% and the interest rate you negotiate plus 2%, and that this is the case for insured and uninsured mortgages. You will also face the test again if you refinance or take out a home equity line of credit.</p>
    <p><a href="${OSFI}">OSFI's minimum qualifying rate</a> for uninsured mortgages, on a page modified January 29, 2026, is the greater of the mortgage contract rate plus 2% or 5.25%. The 2% is the buffer. The 5.25% is the floor. OSFI reviews both at least annually and expects federally regulated lenders to apply the rate to most newly underwritten uninsured residential mortgages. The page says OSFI does not expect the rate on an uninsured straight switch at renewal, when the borrower moves to another federally regulated lender with no increase in the amortization and no increase in the loan amount. That exemption is a renewal rule. A first pre-approval is not a renewal. Who can skip the rate later is the <a href="/blog/mortgage-stress-test-canada/">stress test page</a>. This page does not restate the exemption list.</p>
    <p>The ratios that turn the qualifying rate into a dollar loan are printed in two places, with different force. The <a href="${PREP}">Financial Consumer Agency of Canada</a> says total monthly housing costs should not be more than 39% of gross household income (the gross debt service ratio) and total debt load should not be more than 44% of gross income (the total debt service ratio). It also says you may still qualify if either ratio is slightly higher, and that going higher raises the risk of taking on more debt than you can afford. Housing costs, in that list, are the mortgage payment, property taxes, heating, and 50% of condo fees if there are any. <a href="${PUR}">CMHC</a> states 39% and 44% as maximum thresholds for the mortgages it insures, calculated at the greater of the contract rate plus 2% or 5.25%. An insured pre-approval is written against CMHC's maxima. An uninsured lender can be tighter. OSFI's qualifying-rate page does not print a gross or total debt-service percentage of its own. The illustration below uses CMHC's 39% and 44% because those are the published ceilings, not because every credit union or bank has adopted them as a promise.</p>

    <h2 id="example">How much mortgage does one illustration household qualify for?</h2>
    <p>About $610,341, on the assumptions in the box, at a qualifying rate of 6% and a 25-year amortization. That figure is our arithmetic. It is not a letter from a lender, and it is not a purchase price. The price still depends on the down payment, which this calculation deliberately leaves out. Turning a loan into a price is the <a href="/blog/how-much-house-can-i-afford-canada/">affordability guide</a>.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration file with $144,000 of gross income, $800 a month of other debt, $400 of property tax and $175 of heat. CMHC's 44% total-debt cap binds before the 39% housing cap and leaves $3,905 a month for principal and interest. At 6%, the qualifying rate on a 4% illustration contract, that payment supports a mortgage of $610,341 over 25 years. The contract payment on that same mortgage, at 4%, is $3,210.52.</p>

    <div class="example-box">
        <strong>Illustration, not a pre-approval: one income, other debt, tax and heat are assumed</strong>
        <p>Gross income is $144,000 a year, which is $12,000 a month. Other debt payments are $800 a month. Property tax is $400 a month. Heat is $175 a month. There are no condo fees. The contract rate is 4%, the rate the <a href="${FCACDP}">Financial Consumer Agency of Canada</a> assumed in its down-payment cost table. It is reused here so the arithmetic has a published starting rate. It is not a rate offered on December 22, 2026. Amortization is 25 years, which is the maximum <a href="${PUR}">CMHC Purchase</a> states on its HTML page unless the buyer qualifies for a 30-year amortization. Payments are monthly. Interest is compounded semi-annually, the Canadian mortgage convention: the monthly rate is 1 plus half the annual rate, raised to the power of one-sixth, minus 1. FCAC's cost table does not state that convention. On the 5% row of that table, this formula matches the printed total when the monthly payment is rounded to the cent. The other two rows differ by a dollar or two, and FCAC does not print the rounding.</p>
        <p>The qualifying rate is the greater of 4% plus 2 percentage points, which is 6%, and the 5.25% floor. The buffer wins. Six percent is the rate in the payment formula. The household would pay 4% if it actually closed at the illustration contract.</p>
        <p>Gross debt service at 39% of $12,000 is $4,680 a month for housing. Total debt service at 44% of $12,000 is $5,280 a month for housing plus other debts. After the $800 of other debt, $4,480 remains for housing. The lower of $4,680 and $4,480 is $4,480, so the total-debt cap binds. Tax and heat take $575 of that ($400 plus $175). The principal-and-interest payment that remains is $3,905 a month.</p>
        <p>A 25-year mortgage at 6%, compounded semi-annually, supports that $3,905 payment at a principal of $610,340.66 before rounding. Rounded to the nearest dollar, the mortgage is $610,341. The qualifying payment on $610,341 rounds to $3,905.00. The payment the household would actually make at the 4% illustration contract rounds to $3,210.52. The gap between those two rounded payments is $694.48 a month. You do not send the lender the qualifying payment. The lender uses it to decide whether the file fits.</p>
    </div>
    <p>Change any assumption and the mortgage moves. A higher contract rate can push the qualifying rate above 6%. A contract below 3.25% would make contract-plus-2 fall under the 5.25% floor <a href="${OSFI}">OSFI</a> prints, and the floor would be the test. This illustration is the case where the buffer binds. More other debt would shrink the $4,480 housing room. A condo would add half the condo fee to housing costs, which the preparing page and CMHC both count. A longer amortization, on a product that allows one, would support a larger principal on the same payment, and it can also change the insurance premium. That premium is not in the $610,341. If the down payment is under 20%, which is the line on the <a href="${FCACDP}">FCAC down-payment page</a>, the premium may be added to the loan, and the ratios are then run on the larger balance. The <a href="/blog/minimum-down-payment-canada/">down payment page</a> has the premium. This one stops at the mortgage the payment can carry.</p>

    <h2 id="credit">Does a pre-approval check your credit?</h2>
    <p>FCAC says the lender likely runs a credit check as part of the pre-approval, and that a potential lender will look at your credit report before approving you for a mortgage. Order your own report first, and correct errors before the lender reads them. If the score is not good, FCAC says the lender may refuse the mortgage or require a co-signer. How to get the report without paying a monitoring product is the <a href="/blog/free-credit-report-canada/">free credit report guide</a>. What the score is measuring is the <a href="/blog/credit-score-canada-guide/">credit score guide</a>.</p>
    <p>No page read for this article prints a number of points that a pre-approval inquiry removes from a score. That figure is not published here, so this page does not estimate one. <a href="${PUR}">CMHC</a> still wants at least one borrower or guarantor to have a credit score of 600 on an insured file, and it may consider another way to establish creditworthiness when a borrower has no credit history. A pre-approval that never asks which bureau was pulled has not finished the step FCAC describes.</p>

    <h2 id="guarantee">Why is a pre-approval not a mortgage approval?</h2>
    <p>Because the property is not in the file yet, and FCAC says the approved amount depends on the property's value and on the down payment. A lender can refuse you for a mortgage even after a pre-approval. Before it approves the loan it verifies that the property meets its standards, and those standards vary by lender. Each lender sets its own guidelines. A poor credit history is one reason FCAC names for a refusal. It says there may be others. If you are refused, ask what other options that lender has.</p>
    <p>The options FCAC lists are a lower mortgage amount, a higher interest rate, a larger down payment, or a co-signer. None of those is a surprise if you treated the first letter as a ceiling rather than a promise. The down payment that satisfies the insurer's minimum can still be smaller than the down payment that makes the ratios work on the house you actually found. Shop under the letter, not at the top of it. FCAC's own advice is to look at a lower price range so you do not stretch the budget to its limit.</p>

    <div class="warning-box">
        <strong>Three questions to ask before you rely on the letter:</strong>
        <p>How long is the rate guaranteed? If rates fall during the hold, do you get the lower rate automatically? Can the hold be extended? Those are FCAC's questions. A letter that cannot answer them is a conversation, not a hold.</p>
    </div>

    <h2 id="faq">Frequently asked questions</h2>

    <h3>How do I get a pre-approved mortgage in Canada?</h3>
    <p>Ask a lender or a mortgage broker. FCAC says the lender looks at your assets, income and debts, asks for documents, and likely runs a credit check. The letter can show a maximum loan and a rate held for 60 to 130 days. It does not guarantee the mortgage.</p>

    <h3>Is a pre-approval the same as a prequalification?</h3>
    <p>Not necessarily. FCAC says the process may be called a mortgage prequalification or a mortgage preauthorization, and that lenders use different definitions for each step. Read the letter for the amount, the rate and the expiry. The heading is not the hold.</p>

    <h3>Does the rate hold last one fixed length?</h3>
    <p>Not as a national rule. FCAC prints a range of 60 to 130 days, depending on the lender. A particular lender may print its own length. Ask that lender. This page does not treat any one lender's hold as the typical Canadian figure.</p>

    <h3>Does the borrower pay the qualifying rate?</h3>
    <p>No. You pay the contract rate. The qualifying rate, the greater of that contract plus 2 percentage points or 5.25%, is the rate in the affordability test. In the illustration, the contract is 4% and the test is 6%. The payment you would make is the 4% payment.</p>

    <h3>Does a pre-approval name a purchase price?</h3>
    <p>It tells you a maximum mortgage the lender may offer, and FCAC says even that amount is not guaranteed. The purchase price is the mortgage plus your down payment, minus any insurance premium rolled into the loan, and it still has to survive an appraisal. The illustration on this page stops at the mortgage. The price tables are the affordability guide.</p>

    <h3>What if the applicant is self-employed?</h3>
    <p>FCAC says proof of employment for a self-employed applicant may include notices of assessment from the Canada Revenue Agency for the past 2 years, rather than a pay stub alone. The same agency's down-payment page says a lender may want a larger down payment if you are self-employed. The pre-approval is where you find out which of those the lender actually wants.</p>

    <h3>Can a buyer get a pre-approval from a broker and a bank at the same time?</h3>
    <p>FCAC says you can go to lenders and to brokers, and that talking to several lenders is how you compare products. Each one may check your credit. The pages read for this article do not print a limit on how many checks you may have. Keep the letters, the expiry dates and the rates side by side, and do not sign a mortgage contract until you have chosen, because breaking it later can cost a penalty.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${PRE}">Financial Consumer Agency of Canada: Getting preapproved for a mortgage</a>, reviewed December 22, 2026</li>
        <li><a href="${PREP}">Financial Consumer Agency of Canada: Preparing to get a mortgage</a>, reviewed December 22, 2026</li>
        <li><a href="${OSFI}">OSFI: Minimum qualifying rate for uninsured mortgages</a>, reviewed December 22, 2026</li>
        <li><a href="${PUR}">CMHC: Mortgage loan insurance, Purchase, including debt-service maxima and amortization</a>, reviewed December 22, 2026</li>
        <li><a href="${FCACDP}">Financial Consumer Agency of Canada: How much you need for a down payment, including the 4% cost example</a>, reviewed December 22, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/minimum-down-payment-canada/">Minimum down payment: the tiers and the premium</a></li>
        <li><a href="/blog/mortgage-stress-test-canada/">The mortgage stress test: the qualifying rate, and who skips it at renewal</a></li>
        <li><a href="/blog/how-much-house-can-i-afford-canada/">How much house you can afford</a></li>
        <li><a href="/blog/canadian-mortgage-guide/">The Canadian mortgage guide</a></li>
        <li><a href="/blog/gifted-down-payment-canada/">Gifted down payments</a></li>
        <li><a href="/blog/free-credit-report-canada/">How to get your free credit report</a></li>
        <li><a href="/blog/credit-score-canada-guide/">How credit scores work in Canada</a></li>
        <li><a href="/blog/first-time-home-buyer-guide-canada/">First-time home buyer guide</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The letter is the lender's ceiling. The accounts that fund the down payment are tax.</strong></p>
        <p>The Canadian Tax Guide covers the First Home Savings Account and the Home Buyers' Plan, which are the cash a pre-approval will ask you to prove.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/mortgage-broker-vs-bank-canada/">Mortgage broker vs bank: who pays, and what to ask</a> &middot; <a href="/blog/mortgage-porting-canada/">Porting a mortgage: keep the rate when you move</a></p>

    ${batchFooter(D, 'Real Estate', disclaimer, UPDATED)}

</div>`;

export const mortgagePreApprovalCanadaPost = batchPost({
  date: D,
  updated: UPDATED,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'first-time-buyers',
  slug: 'mortgage-pre-approval-canada',
  title: 'Get a Pre-Approved Mortgage in Canada: Rate Hold Guide',
  excerpt:
    'How to get a pre-approved mortgage in Canada: rate hold window, documents needed and the stress test, with a checklist checked December 22, 2026.',
  content,
});
