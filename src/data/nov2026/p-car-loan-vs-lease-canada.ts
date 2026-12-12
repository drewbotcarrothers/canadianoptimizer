import { batchFooter, batchPost } from './types';

const D = '2026-12-12';
const HUB = '/category/budgeting-saving/debt-payoff/';
const OPTIONS = 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/financing-options.html';
const RISKS = 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/risks.html';
const PROT = 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/how-are-you-protected.html';
const CRA = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-place-supply.html';
const ON = 'https://www.ontario.ca/page/buying-new-or-used-vehicle-your-rights';
const BC = 'https://www2.gov.bc.ca/assets/gov/taxes/sales-taxes/publications/pst-116-motor-vehicle-dealers-leasing-companies.pdf';
const RQ = 'https://www.revenuquebec.ca/en/businesses/consumption-taxes/gsthst-and-qst/basic-rules-for-applying-the-gsthst-and-qst/tables-of-gst-and-qst-rates/';
const RQLEASE = 'https://www.revenuquebec.ca/en/citizens/consumption-taxes/taxable-zero-rated-or-tax-exempt-goods-and-services/gst-and-qst/transport-and-road-vehicles/road-vehicles-individuals/lease-of-a-road-vehicle/';

const disclaimer = `General education, not a car-buying recommendation and not tax advice. Loan and lease descriptions are from the Financial Consumer Agency of Canada pages linked under Sources, read on December 12, 2026. Sales-tax rules are from the CRA place-of-supply page, Ontario's vehicle-rights page, British Columbia's PST 116 bulletin (revised April 2026) and Revenu Québec's rate table and vehicle-lease page, read the same day. A cents-per-kilometre charge and a money-factor conversion were not printed on those pages. The $30,000 price, the $18,000 residual, the 6% rate, the 48-month term and the average-capital finance line are a labelled illustration, not a dealer quote. The FCAC tables cited in the text are FCAC's own examples. Agree the price before you discuss a payment, and read the disclosure before you sign.`;

const content = `<div class="container">

    <div class="hook">
        A lower monthly payment is not a cheaper car. <span class="highlight">A lease and a loan buy different things, and the tax does not land in the same place.</span> How to put both totals on one page is in our <a href="${HUB}">debt payoff and credit repair hub</a>.
    </div>

    <p>A car loan buys the vehicle. A lease pays for using it, typically for 3 to 5 years, and you do not own it at the end unless you buy it. The Financial Consumer Agency of Canada says lease payments are generally lower than a loan of the same length, and that wear or an early exit can cost extra. Compare tax and any buyout, not the monthly payment alone.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${OPTIONS}">FCAC financing-options page</a> says a lease is like a long-term rental. You may be able to buy the car at the end. You will not own it if you do not.</li>
            <li>The <a href="${RISKS}">FCAC risks page</a> calls a loan of 72 months or more long-term. In its labelled example, a $25,000 car at 5% costs $1,974 of interest over 36 months and $4,681 over 84 months.</li>
            <li>Ontario's vehicle-rights page says a lease statement must show the APR and the total lease cost. A money-factor decimal was not on the FCAC or Ontario pages read for this article. This page does not convert one.</li>
            <li>On a lease longer than 3 months, the <a href="${CRA}">CRA place-of-supply page</a> taxes each lease interval at the rate of the province where the vehicle has to be registered. Ontario's HST rate on that page is 13%.</li>
            <li>The side-by-side totals further down are an illustration with invented inputs. They are not a quote.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#which">Loan or lease</a></li>
            <li><a href="#residual">Residual, APR and the money factor</a></li>
            <li><a href="#total">A total-cost comparison</a></li>
            <li><a href="#tax">Where the sales tax lands</a></li>
            <li><a href="#wear">Kilometres and wear</a></li>
            <li><a href="#sign">What you must be shown before you sign</a></li>
            <li><a href="#choose">Which one fits</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="which">What does a car loan do that a lease does not?</h2>
    <p>It leaves you with the car. The <a href="${OPTIONS}">FCAC</a> says a car loan is a personal loan for a car or other motor vehicle, arranged at a dealership or directly with a bank or other institution. Dealers arrange financing with a manufacturer's finance arm, a bank or credit union, or an independent finance company. A loan or line from your own institution can be priced differently if you already hold accounts there. The page says you may be able to negotiate a better rate in that case. It does not print a rate. This article does not either. A revolving line, which is a different contract, is <a href="/blog/personal-line-of-credit-canada/">how a personal line of credit charges interest</a>.</p>
    <p>A lease, on the same page, is a set of payments for the use of the car. The period is typically 3 to 5 years. Payments usually go to a financial institution. You are not buying the car, and you will not own it when the lease ends, though you may be able to buy it then. Dealerships typically arrange the lease and the contract usually includes conditions. The advantages the FCAC lists are a payment that is generally lower than a loan of the same term, a new car every few years if you qualify, a warranty for major defects on some contracts, and a choice at the end to buy, return, or lease again. The disadvantages are that you may pay more overall than if you had bought, you do not own the car, breaking the lease early may be very costly, and you may pay extra for excessive wear and tear.</p>
    <p>Rent-to-own is a third product on that page. Most of those plans look like a lease: regular payments to the dealer or rental company, then a choice to return the car or buy it. This comparison stops at a loan and a lease. A payment that also has to cover a mortgage and other debts is a budget question, not a residual question. That tradeoff is <a href="/blog/debt-payoff-vs-investing-canada/">debt payoff versus investing</a> only in the sense that a car payment is one of the debts in the race. The car page does not rerun it.</p>

    <h2 id="residual">What do residual value and the lease APR mean?</h2>
    <p>The residual is what the contract says the car is worth, or what you would pay, at the end. The <a href="${ON}">Ontario vehicle-rights page</a> describes a residual obligation lease as one where you may have to pay the lessor at the end, based on the difference between the wholesale value and the resale value, and says the Consumer Protection Act sets rules for the maximum on that kind of lease. A closed-end car lease that simply states a buyout price is not given a dollar formula on that page. The page tells you to find out how much extra you might pay at the end, and to check the terms that govern the return.</p>
    <p>Before you pay anything, an Ontario business offering a lease has to give a written statement. The page says that statement includes the length of the term, the amount, timing and number of payments, a fair description of the goods, the "implicit finance charge" (the cost of borrowing), the total lease cost, and the annual percentage rate. The APR is there so you can compare the lease with a loan. If you do not receive the statement, the page says you do not have to pay the implicit finance charge. That is an Ontario rule on the page read for this article. It is not a national sentence.</p>
    <p>A money factor is a decimal some dealers quote instead of an APR. None of the FCAC car pages, and not the Ontario rights page, printed a conversion from that decimal into an annual rate. The federal vehicle-lease calculator linked from the FCAC options page was unavailable, so this article does not borrow a formula from it. If a worksheet shows a money factor and no APR, ask for the APR in writing. Ontario's comparison tool is the APR on the statement, not a decimal you multiply by a number this page refuses to invent.</p>
    <p>The <a href="${RISKS}">FCAC</a> also wants the residual understood as a cost, because the car loses value. After 1 year, a new car may be worth 25% less than the price you paid. Within the next 4 years it will typically lose 15% to 25% of its value each year. You are in negative equity when the car is worth less than the loan balance. That gap matters if you sell, if the car is a total loss and insurance does not cover the loan, or if you trade a car that is still underwater. A separate labelled example on that page, in the next section, prices the interest when only the term changes. The depreciation section has its own negative-equity illustration, and this page does not repeat those dollars.</p>

    <h2 id="total">How do you compare the real cost of a loan and a lease?</h2>
    <p>Add every dollar that leaves your account, then say whether you own the car at the end. A monthly payment that ignores tax, a buyout, a disposition fee or a kilometre charge is not a total. The <a href="${RISKS}">FCAC</a> makes the term point with a labelled example, not a dealer rate. A $25,000 car at 5% costs $1,974 of interest over 36 months, for a total of $26,974. The same price and rate over 84 months costs $4,681 of interest, for a total of $29,681. The page says the long-term loan costs $2,707 more, and more than twice the interest. It marks the table as an example only. A long-term loan, on that page, is 72 months or more. The advice beside the table is to choose the shortest term you can afford, and to put a down payment down if you can.</p>
    <div class="table-wrapper">
        <table>
            <caption>FCAC's own example of term length, from the car-financing risks page. The page says the example is illustrative.</caption>
            <thead>
                <tr><th>Price</th><th>Rate on the example</th><th>Term</th><th>Interest</th><th>Price plus interest</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>$25,000</td>
                    <td>5%</td>
                    <td>36 months</td>
                    <td>$1,974</td>
                    <td>$26,974</td>
                </tr>
                <tr>
                    <td>$25,000</td>
                    <td>5%</td>
                    <td>84 months</td>
                    <td>$4,681</td>
                    <td>$29,681</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>That table is a loan against a longer loan. It is not a lease. The illustration below is the lease comparison, with inputs chosen for round arithmetic. It uses Ontario's 13% HST, which the CRA page states for a supply made in Ontario, and which the lease rule below applies to each payment when the car must be registered in Ontario. The 13% is the published rate. The price, residual, term and interest rate are not.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration, not a quote. Pre-tax price $30,000, residual $18,000, 48 months, illustration annual rate 6%, Ontario HST 13%. Loan payments total $38,214.72 and you own the car. Lease payments total $20,068.80. Buying the residual as well costs $40,408.80. The lease finance line is an average-capital illustration: half of price plus residual, times 6% divided by 12. It is not a money factor and not the loan's declining balance.</p>
    <div class="example-box">
        <strong>Illustration: loan versus lease on the same $30,000 pre-tax price</strong>
        <p>No down payment, no trade-in, no fees, no kilometre charge. Ontario registration, so each taxable amount in this illustration uses 13% HST. The lease payment's finance piece is ((price + residual) ÷ 2) × (6% ÷ 12), which is $120 a month. Depreciation is ($30,000 − $18,000) ÷ 48, which is $250 a month. Those two lines are the illustration. A dealer worksheet will not match them unless the contract uses the same method.</p>
        <div class="example-calculation">
            <div class="line"><span>Illustration pre-tax price</span><span>$30,000</span></div>
            <div class="line"><span>Illustration residual</span><span>$18,000</span></div>
            <div class="line"><span>Illustration term</span><span>48 months</span></div>
            <div class="line"><span>Illustration annual rate</span><span>6%</span></div>
            <div class="line"><span>HST used in the illustration, Ontario</span><span>13%</span></div>
            <div class="line"><span>Illustration amount financed on the loan ($30,000 × 1.13)</span><span>$33,900</span></div>
            <div class="line"><span>Illustration loan payment, monthly rate 6% ÷ 12, 48 months, rounded to the cent</span><span>$796.14</span></div>
            <div class="line"><span>Illustration loan payments in total (48 × $796.14)</span><span>$38,214.72</span></div>
            <div class="line"><span>Illustration interest ($38,214.72 − $33,900)</span><span>$4,314.72</span></div>
            <div class="line"><span>Illustration lease pre-tax payment ($250 depreciation + $120 finance)</span><span>$370</span></div>
            <div class="line"><span>Illustration lease payment with 13% HST, rounded to the cent</span><span>$418.10</span></div>
            <div class="line"><span>Illustration lease payments if you return the car (48 × $418.10)</span><span>$20,068.80</span></div>
            <div class="line"><span>Illustration buyout with 13% HST ($18,000 × 1.13)</span><span>$20,340</span></div>
            <div class="line total"><span>Illustration lease payments plus buyout, if you want the car</span><span>$40,408.80</span></div>
        </div>
        <p>In this illustration, leasing and then buying costs $2,194.08 more than the loan ($40,408.80 minus $38,214.72). Two things produce that gap, and both are features of the illustration, not a law of leasing. The average-capital finance charge is $120 a month, or $5,760 over 48 months, while the loan's declining balance costs $4,314.72 of interest. HST is also charged on the lease's finance line, and again on the residual when you buy it. Returning the car instead costs $20,068.80 and leaves you with no car. That number is not comparable to $38,214.72, because the loan column includes a vehicle and the return column does not. This page does not invent a resale price to force them onto one line. The FCAC's 25% first-year drop is a reason a guessed resale would be the weakest number in the sheet.</p>
    </div>
    <p>Use the same skeleton with the figures on your disclosure. Replace the illustration price, residual, rate and tax with the price you agreed, the residual on the contract, the APR on the statement, and the tax rate for the province where the car will be registered. If the payment on the contract is lower than this skeleton, the contract is using a different finance method or a different residual. The APR and the total lease cost on an Ontario statement are the numbers that settle it, not the skeleton.</p>

    <h2 id="tax">Where is sales tax charged on a lease, and where is it charged on a purchase?</h2>
    <p>On a lease longer than 3 months, tax follows each payment. The <a href="${CRA}">CRA place-of-supply page</a> says that for a specified motor vehicle, continuous possession for more than 3 months is a separate supply for each lease interval. The place of supply is the province where the vehicle has to be registered for that interval. The page's own example is a two-year lease picked up in Nova Scotia and registered there: HST applies to each lease payment at the Nova Scotia rate. The rates printed at the top of that page are 5% GST in a non-participating province, 13% HST in Ontario, 14% HST in Nova Scotia on or after April 1, 2025, and 15% HST in any other participating province. The page's examples treat New Brunswick, Newfoundland and Labrador and Prince Edward Island as participating provinces, and Alberta, Saskatchewan, Manitoba and Quebec as non-participating. Those examples do not put that label on British Columbia. It does not print a separate percentage beside New Brunswick's name. The 15% bullet is "any other participating province," which is the bucket those examples sit in once Ontario and Nova Scotia are named on their own.</p>
    <p>A purchase is taxed on the sale, not as a string of payments. The same CRA page says the place of supply for a sale of a specified motor vehicle can be the province of registration when its conditions are met, and it points to a further page for the detail. This article uses that only to explain why the illustration put 13% on the Ontario purchase price as well as on each lease payment. It does not restate the sale conditions that live on the linked CRA page.</p>
    <p>Quebec is outside HST. <a href="${RQ}">Revenu Québec's rate table</a> shows GST at 5% from January 1, 2008, and QST at 9.975% from January 1, 2013. The <a href="${RQLEASE}">lease page</a> says both taxes apply to leases of road vehicles, generally calculated on the monthly payments, and also on any amount you pay at the end of the contract, including if you exercise a purchase option. The page's worked example is a dealer lease of a $20,000 vehicle, a $5,000 trade-in credit, an $8,000 residual and 48 months. A footnote on the $15,000 subtotal assumes a 0% interest rate. The page prints a $7,000 cost to lease, a pre-tax monthly payment of $145.83 ($7,000 divided by 48), GST of $7.29 at 5% and QST of $14.55 at 9.975%, for a monthly total of $167.67. Those figures are Revenu Québec's example, not a quote. Do not treat 9.975% as HST. Quebec's taxes are GST plus QST.</p>
    <p>British Columbia's bulletin charges PST on a vehicle lease and says the lease price does not include GST. The 5% rate above is the CRA rate for a non-participating province. The examples that use that label are Alberta, Saskatchewan, Manitoba and Quebec. <a href="${BC}">Bulletin PST 116</a>, revised April 2026, says a lessor charges PST on the lease price, which includes the lease payments, a down payment, trade-in value, disposition fees, finance charges, late charges, early-termination charges and distance-travelled charges. Trade-in credits do not reduce the PST rate or the lease price. The lease price does not include GST. The passenger-vehicle rate, including leased vehicles, depends on tax rate value, generally the fair market value on the first day of the lease.</p>
    <div class="table-wrapper">
        <table>
            <caption>British Columbia PST on passenger vehicles, including leases, from PST 116 Table 1. Zero-emission vehicles use a different table in the same bulletin.</caption>
            <thead>
                <tr><th>Purchase price, or tax rate value on a lease</th><th>Passenger vehicle</th><th>Non-passenger vehicle</th></tr>
            </thead>
            <tbody>
                <tr><td>Less than $55,000</td><td>7%</td><td>7%</td></tr>
                <tr><td>$55,000 to $55,999.99</td><td>8%</td><td>7%</td></tr>
                <tr><td>$56,000 to $56,999.99</td><td>9%</td><td>7%</td></tr>
                <tr><td>$57,000 to $124,999.99</td><td>10%</td><td>7%</td></tr>
                <tr><td>$125,000 to $149,999.99</td><td>15%</td><td>7%</td></tr>
                <tr><td>$150,000 and over</td><td>20%</td><td>7%</td></tr>
            </tbody>
        </table>
    </div>
    <p>Table 2 in the same bulletin is for zero-emission vehicles acquired after February 22, 2022. The 7% band there runs to less than $75,000, not $55,000. The bulletin says those ZEV rates apply to the first lease payment due after February 22, 2022, and that they are in effect until February 22, 2027. It also says that when the 15% or 20% PST rate applies, the PST is included in the amount on which GST is calculated. At the lower PST rates, PST is generally not part of the GST base. A national lease-tax percentage was not on one page, because the province of registration chooses the rate.</p>

    <h2 id="wear">What do mileage limits and wear charges do to the total?</h2>
    <p>They are extra cash on the way out, and no page read for this article printed a national cents-per-kilometre rate. The <a href="${OPTIONS}">FCAC</a> says you may have to pay for excessive wear and tear. It does not print a dollar amount or a kilometre allowance. The <a href="${ON}">Ontario page</a> tells you to ask whether you are responsible for extra charges based on wear and tear, who decides what is reasonable, and how much extra you might pay at the end. Those questions are the disclosure. A guessed charge per kilometre would be a number the pages do not contain.</p>
    <p>British Columbia's bulletin does say what happens to a distance charge once it exists. Distance-travelled charges are part of the lease price, so PST applies to them at the vehicle's rate. A kilometre allowance is not printed in the bulletin. The charge, if the contract creates one, is taxed. It is not created by the bulletin.</p>
    <p>Wear also shows up in the value of a car you own. The FCAC's depreciation ranges are about a car you might sell, not a wear-and-tear invoice. Excess driving and a poor condition lower what a buyer will pay. On a lease, the same facts can be a bill from the lessor instead of a lower sale price. Either way they belong in the total. They do not belong in the monthly payment you were shown on the windshield.</p>

    <h2 id="sign">What has to be on the paper before you sign?</h2>
    <p>A disclosure of the total cost, before the agreement is final. The <a href="${PROT}">FCAC protections page</a> says federal, provincial and territorial consumer laws require a disclosure statement before a loan is finalized. That statement explains the total cost of borrowing. For a lease, the page says provincial and territorial law applies, and that most provinces and territories require a disclosure of the total cost of leasing and your obligations before you agree. Read it, and ask for a copy. The page does not list every province's form. Where this article has not opened that province's statute, it does not describe one.</p>
    <p>Ontario adds a hard edge. The <a href="${ON}">rights page</a> says there is no cooling-off period for motor vehicle contracts. In most cases the contract is binding once you sign. The 90-day cancellation on that page is described for a purchase when required history or features were missing or wrong. This article does not extend that 90-day right to a lease the page did not name. The lease protection it does name is the written statement, and the rule that you need not pay the implicit finance charge if you never received it. Once you have paid off two-thirds or more of the payment obligation on a financed car, the page says nobody can seize or resell the car without an order from the Ontario Superior Court of Justice. That seizure limit is about a financed car. It is not a promise that a lessor cannot take back a car the lessor still owns.</p>
    <p>A leased or financed car is also an insurance conversation. The lender or lessor can require collision and comprehensive even when the province does not. What each province actually mandates is <a href="/blog/car-insurance-by-province-canada/">car insurance by province</a>. This page does not price a policy. A car loan that sits inside a mortgage collateral charge has to be repaid or moved if you refinance the house. That constraint is <a href="/blog/refinance-mortgage-debt-consolidation-canada/">refinancing to consolidate debt</a>.</p>

    <h2 id="choose">When is the loan the better total, and when is the lease?</h2>
    <p>The loan is the better total when you will keep the car and you can stand a shorter term. The FCAC's $25,000 example is the interest gap between 36 months and 84 months: $2,707 more interest on the long loan, at the same 5% illustration rate the page used. You also own an asset at the end, which the lease-return column does not give you. The lease is the better fit when you want a lower payment for the same term, you expect to return the car, and you have priced the wear, the kilometres and the cost of ending early. The FCAC says that payment is generally lower, and that you may still pay more overall than if you had bought.</p>
    <p>The illustration is one pair of inputs, not a ranking. At those inputs, keeping the car is cheaper with the loan by $2,194.08, and returning the car costs $20,068.80 of payments plus whatever you spend to replace the car, which is not estimated here. Change the residual, the APR or the tax rate and the gap moves. A 0% loan, if a contract actually offers one, is a different sheet. No such rate was taken from a dealer for this page.</p>
    <div class="table-wrapper">
        <table>
            <caption>A decision, using only the rules on the pages above. Dollar cells in the last row are the illustration.</caption>
            <thead>
                <tr><th>If this is true</th><th>Look harder at</th><th>What you still have to price</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>You will keep the car well past 4 years</td>
                    <td>The loan, on the shortest term you can pay</td>
                    <td>Interest over the term. FCAC's long loan, 72 months or more, is the expensive shape.</td>
                </tr>
                <tr>
                    <td>You will hand the car back and want a lower payment now</td>
                    <td>The lease</td>
                    <td>Wear, kilometres, early termination, and the fact you own nothing at the end</td>
                </tr>
                <tr>
                    <td>You might buy the car at the end</td>
                    <td>Whichever column includes the buyout</td>
                    <td>In the illustration, lease-then-buy is $40,408.80 and the loan is $38,214.72</td>
                </tr>
                <tr>
                    <td>The payment only works if the term is very long</td>
                    <td>A cheaper car</td>
                    <td>Negative equity. The car can be worth less than the loan while you still owe it.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <div class="warning-box">
        <strong>Watch out:</strong>
        <p>Do not negotiate from the monthly payment. Agree the price, then the term, then the APR, then the residual and the kilometre allowance. A payment can be made smaller by stretching the term, cutting the residual's honesty, or skipping a fee that appears on the disclosure. Ontario's statement is required to show the APR and the total lease cost. If those two lines are missing, the page says the implicit finance charge is not payable. That is a better lever than a money factor nobody has defined on the pages read here.</p>
    </div>
    <ul class="checklist">
        <li>Write down the pre-tax price, the term, the APR, the residual and the kilometre allowance from the disclosure, not from a verbal payment.</li>
        <li>Ask which province the car will be registered in, and which tax applies to each lease payment or to the purchase.</li>
        <li>For a lease in Ontario, keep the written statement. Note the implicit finance charge and the total lease cost.</li>
        <li>Ask who judges wear, and what a kilometre over the allowance costs. If the contract is silent, the cost is not zero. It is unpublished.</li>
        <li>Price the buyout if you might keep the car. Compare that total with the loan's total payments.</li>
        <li>If you will not keep the car, do not compare the lease payment with a loan that leaves you an asset. Those are different endings.</li>
    </ul>
    <p>A car payment you cannot make is a secured debt. A counselling plan usually leaves the car loan out, because the creditor can take the car. That limit is <a href="/blog/debt-management-plan-canada/">how a debt management plan treats a car</a>. Shopping the rate inside a short window, so the inquiries are not treated as a pile of separate applications, is part of <a href="/blog/credit-score-canada-guide/">how credit scores treat a car-loan search</a>. Replacing a high-interest card with a car loan is not what this page is for. That choice is <a href="/blog/balance-transfer-vs-consolidation-loan-canada/">a balance transfer versus a consolidation loan</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>

    <h3>Is it cheaper to lease or finance a car in Canada?</h3>
    <p>It depends whether you keep the car. The FCAC says lease payments are generally lower than loan payments of the same length, and that you may still pay more overall if you lease. In the illustration on this page, returning the car costs $20,068.80 in payments and leaves you without a car. Buying it at the end costs $40,408.80, against $38,214.72 of loan payments that also leave you with the car. Those dollars are illustration inputs, not a quote.</p>

    <h3>What is a residual value on a car lease?</h3>
    <p>It is the end-of-term value the contract uses, and often the price to buy the car then. Ontario describes a residual obligation lease as a possible payment at the end based on wholesale value versus resale value, with a statutory cap on that kind of lease. The buyout on your form is the number to use. This page's $18,000 residual is an illustration so the arithmetic is visible.</p>

    <h3>What is a money factor?</h3>
    <p>A decimal some leases show in place of an annual rate. The FCAC car pages and Ontario's vehicle-rights page did not print a formula that turns that decimal into an APR. Ontario's statement is supposed to show the APR and the implicit finance charge. Ask for those. This page will not multiply a money factor by a number the pages do not contain.</p>

    <h3>Do you pay sales tax on the monthly lease payment?</h3>
    <p>Yes, when the CRA's rule for a specified motor vehicle leased for more than 3 months applies. Each interval is taxed in the province where the car has to be registered. Ontario is 13% HST on the CRA page. Nova Scotia is 14% HST on or after April 1, 2025. A non-participating province is 5% GST on the CRA page. British Columbia's bulletin adds PST on the lease price and keeps GST out of that price. Quebec charges GST and QST on the monthly payments and on an amount paid at the end.</p>

    <h3>What is the charge for going over the kilometre allowance?</h3>
    <p>Not published as a national rate on the pages read for this article. The FCAC says excess wear can cost extra and does not print a price. Ontario tells you to ask who decides and how much. British Columbia taxes a distance-travelled charge if the contract creates one. The allowance and the cents per kilometre are lines on your disclosure.</p>

    <h3>Can you cancel a car lease or a car purchase the next day?</h3>
    <p>Not under a cooling-off period in Ontario. The province's vehicle-rights page says there is no cooling-off period for motor vehicle contracts, and that the contract is usually binding when you sign. A 90-day cancellation on that page is tied to missing or wrong information on a purchase. Read the disclosure before you sign, because the next morning is not a free exit on that page.</p>

    <h3>Does a longer loan always cost more?</h3>
    <p>In the FCAC's example, yes. The same $25,000 at 5% costs $1,974 of interest over 36 months and $4,681 over 84 months, which is $2,707 more. The page treats 72 months or more as long-term. A different rate on the longer term could change a real contract. The example holds the rate at 5% so the term is the only change.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OPTIONS}">Financial Consumer Agency of Canada: Car financing options</a>, reviewed December 12, 2026</li>
        <li><a href="${RISKS}">Financial Consumer Agency of Canada: Financial risks when buying a car</a>, reviewed December 12, 2026</li>
        <li><a href="${PROT}">Financial Consumer Agency of Canada: How you're protected when buying a car</a>, reviewed December 12, 2026</li>
        <li><a href="${CRA}">Canada Revenue Agency: GST/HST place-of-supply rules</a>, reviewed December 12, 2026</li>
        <li><a href="${ON}">Government of Ontario: Buying a new or used vehicle, your rights</a>, reviewed December 12, 2026</li>
        <li><a href="${BC}">British Columbia Ministry of Finance: Bulletin PST 116, Motor Vehicle Dealers and Leasing Companies, revised April 2026</a>, reviewed December 12, 2026</li>
        <li><a href="${RQ}">Revenu Québec: Tables of GST and QST rates</a>, reviewed December 12, 2026</li>
        <li><a href="${RQLEASE}">Revenu Québec: Lease of a road vehicle</a>, reviewed December 12, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/personal-line-of-credit-canada/">Personal line of credit</a> — daily interest on a revolving limit, which is not a car lease.</li>
        <li><a href="/blog/car-insurance-by-province-canada/">Car insurance by province</a> — what the plate requires, separate from what the lender requires.</li>
        <li><a href="/blog/refinance-mortgage-debt-consolidation-canada/">Refinancing to consolidate debt</a> — a car loan tied to a mortgage charge.</li>
        <li><a href="/blog/debt-management-plan-canada/">Debt management plans</a> — why a car loan usually stays outside the plan.</li>
        <li><a href="/blog/credit-score-canada-guide/">Credit scores</a> — shopping a car loan without stacking inquiries.</li>
        <li><a href="/blog/balance-transfer-vs-consolidation-loan-canada/">Balance transfer versus a consolidation loan</a> — repricing card debt, not a vehicle.</li>
        <li><a href="/blog/debt-payoff-vs-investing-canada/">Debt payoff versus investing</a> — where a car payment sits against other interest.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The sales tax on the payment is a cash cost. The return is a different file.</strong></p>
        <p>The 2026 tax guide is the filing companion. It is not a lease worksheet and it will not shop a rate.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const carLoanVsLeaseCanadaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'debt-payoff',
  slug: 'car-loan-vs-lease-canada',
  title: 'Car Loan vs Lease in Canada: How to Compare the Real Cost',
  excerpt:
    'A lease payment is usually lower than a loan of the same length, and you do not own the car. Compare tax, the buyout and wear. FCAC’s $25,000 example shows a longer loan costs more interest.',
  content,
});
