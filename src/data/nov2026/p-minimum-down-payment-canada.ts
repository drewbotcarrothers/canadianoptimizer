import { batchFooter, batchPost } from './types';

const D = '2026-12-11';
const HUB = '/category/real-estate/first-time-buyers/';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html';
const FIN = 'https://www.canada.ca/en/department-finance/news/2024/09/delivering-the-boldest-mortgage-reforms-in-decades.html';
const PUR = 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/purchase';
const FS = 'https://assets.cmhc-schl.gc.ca/sf/project/cmhc/pdfs/factsheets/new/cmhc-purchase-fact-sheet.pdf?rev=c7bf0dc5-a6e0-4a07-b094-bfbef6d1ee11';
const PREM = 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/premium-information-for-homeowner-and-small-rental-loans';
const HS = 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/home-start';
const RENT = 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/rental-income';
const HBP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html';
const FHSA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html';

const disclaimer = `General education, not mortgage, tax or legal advice, and not a lender's approval. The 5%, 10% and 20% tiers, the $400,000 and $600,000 worked examples, the premium range of 0.6% to 4.5%, and the named provinces that charge sales tax on the premium come from the Financial Consumer Agency of Canada, read December 11, 2026. The high-ratio parameters in force for insurer applications on or after December 15, 2024 come from the Department of Finance Canada, read the same day. Loan-to-value caps, equity rules, occupancy, the credit-score minimum, traditional and non-traditional sources, and the Purchase premium schedule come from CMHC's Purchase page and its ©2025 purchase fact sheet. Home Start's 30-year product and its 4.20% and 4.70% top-band rates come from CMHC's Home Start page. The small-rental schedule, the 0.20% longer-amortization surcharge and CMHC's sales-tax sentence come from CMHC's premium page. The one-unit rental eligibility line comes from CMHC's rental-income page. The Home Buyers' Plan limit and the FHSA's first-year room come from the Canada Revenue Agency. The eight prices, the down payments, the loan-to-value percentages and the premium dollars are our arithmetic on those published tiers and rates for illustration prices, not listings and not quotes. A lender can ask for more cash than the minimum. Confirm the current pages before you waive a condition.`;

const content = `<div class="container">

    <div class="hook">
        Five percent is only the first slice of the price. <span class="highlight">Past $500,000 the minimum down payment steps up, and at $1.5 million it becomes 20%.</span> This page, in our <a href="${HUB}">first-time buyers hub</a>, turns that rule into cash at eight illustration prices and attaches the CMHC premium that sits on each minimum.
    </div>

    <p>The minimum down payment in Canada is 5% of the price at $500,000 or less, then 5% of the first $500,000 plus 10% of the amount above $500,000, and 20% once the price is $1.5 million or more. The Financial Consumer Agency of Canada prints those three rows. A down payment under 20% usually means mortgage loan insurance.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${FCAC}">FCAC</a> prints 5% up to $500,000, 5% of the first $500,000 plus 10% of the rest up to $1.5 million, and 20% from $1.5 million.</li>
            <li>At the minimum, every illustration price below $1.5 million stays above 90% loan-to-value. <a href="${PUR}">CMHC Purchase</a> prices that band at 4.00% of the base loan, or 4.50% if the down payment is non-traditional.</li>
            <li>Finance Canada's high-ratio cap, for applications on or after December 15, 2024, is a property value under $1.5 million. FCAC's page still names $1 million. The pages disagree.</li>
            <li>A 1-unit rental that you will not occupy is not eligible for this insurance. Closing costs sit on top of the minimum. The income test is a different page.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#tiers">The three tiers</a></li>
            <li><a href="#table">Eight prices and the premium</a></li>
            <li><a href="#cap">The insured price cap</a></li>
            <li><a href="#twenty">The 20% line</a></li>
            <li><a href="#sources-of-cash">Gifts, the FHSA and the HBP</a></li>
            <li><a href="#rental">Rentals and second homes</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="tiers">What is the minimum down payment in Canada?</h2>
    <p>It is a tiered percentage of the purchase price, not a flat 5%. The <a href="${FCAC}">Financial Consumer Agency of Canada</a> defines a down payment as the money you put toward the purchase. The lender deducts it from the price, and the mortgage covers the rest. Its table, reviewed December 11, 2026, has three rows.</p>
    <p>At a purchase price of $500,000 or less, the minimum is 5% of the purchase price. FCAC's own example is a $400,000 home, where 5% is $20,000. From $500,000 to $1.5 million, the minimum is 5% of the first $500,000 plus 10% of the portion above $500,000. FCAC's own example is a $600,000 home: 5% of $500,000 is $25,000, 10% of the remaining $100,000 is $10,000, and the total is $35,000. At $1.5 million or more, the minimum is 20% of the purchase price. The same page says a lender may require a larger down payment if you are self-employed or your credit history is poor, and that the minimum normally has to come from your own funds.</p>
    <p>Those consumer rows line up with the parameters the <a href="${FIN}">Department of Finance Canada</a> published on September 24, 2024 for high-ratio insurance. High-ratio means a loan-to-value above 80%. For mortgage insurance applications that lenders submit to an insurer on or after December 15, 2024, the down payment is 5% on the portion of the price up to $500,000 and 10% on the portion between $500,000 and $1.5 million, and the property value must be less than $1.5 million. The measures apply to a property the borrower or a close relative occupies. At a price of exactly $500,000 the two formulas agree: 5% is $25,000, and 5% of $500,000 plus 10% of zero is also $25,000.</p>
    <p><a href="${PUR}">CMHC Purchase</a> states the equity rule for a homeowner loan on a 1- or 2-unit property as 5% of the first $500,000 of lending value and 10% of the remainder, with a maximum loan-to-value of 95%. A 3- or 4-unit homeowner loan is a different rule: minimum equity of 10%, and a maximum loan-to-value of 90%. The ©2025 <a href="${FS}">purchase fact sheet</a> prints the same split. The tiered schedule is the 1- or 2-unit schedule. A triplex or fourplex that you will live in does not use it.</p>

    <h2 id="table">How much cash, and what premium, does the minimum require?</h2>
    <p>The cash is the tiered minimum in the table, and the premium on that minimum is 4.00% of the base loan when the down payment is traditional, or 4.50% when it is non-traditional. Build the down payment from the tiers, subtract it from the price, and divide the base loan by the price. That ratio is the loan-to-value before any insurance premium. On <a href="${PUR}">CMHC's Purchase premium schedule</a>, a loan-to-value from 90.01% to 95% costs 4.00% of the total loan amount when the down payment is traditional, and 4.50% of the total loan amount when the down payment is non-traditional. The premium is a one-time charge that may be added to the insured loan.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> at all eight illustration prices below, the minimum for a 1- or 2-unit home leaves the loan above 90% of the price, so the Purchase premium stays in the top band. The dollar premiums are 4.00% and 4.50% of each base loan. CMHC's own $760,000 example is $51,000 down, and the same arithmetic produces that figure.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration prices only. Down payments, base loans and loan-to-value figures are our arithmetic on the <a href="${FCAC}">FCAC</a> tiers, reviewed December 11, 2026. Loan-to-value is the base loan divided by the price, rounded to four decimal places. Premium dollars are that base loan times the <a href="${PUR}">CMHC Purchase</a> rate for a loan-to-value from 90.01% to 95%: 4.00% if the down payment is traditional, 4.50% if it is non-traditional. The $760,000 down payment matches the example CMHC prints on the Purchase page.</caption>
            <thead>
                <tr><th>Purchase price</th><th>Minimum down payment</th><th>Base loan</th><th>Loan-to-value</th><th>Premium at 4.00%</th><th>Premium at 4.50%</th></tr>
            </thead>
            <tbody>
                <tr><td>$350,000</td><td>$17,500</td><td>$332,500</td><td>95.0000%</td><td>$13,300</td><td>$14,962.50</td></tr>
                <tr><td>$500,000</td><td>$25,000</td><td>$475,000</td><td>95.0000%</td><td>$19,000</td><td>$21,375</td></tr>
                <tr><td>$650,000</td><td>$40,000</td><td>$610,000</td><td>93.8462%</td><td>$24,400</td><td>$27,450</td></tr>
                <tr class="highlight-row"><td>$760,000</td><td>$51,000</td><td>$709,000</td><td>93.2895%</td><td>$28,360</td><td>$31,905</td></tr>
                <tr><td>$875,000</td><td>$62,500</td><td>$812,500</td><td>92.8571%</td><td>$32,500</td><td>$36,562.50</td></tr>
                <tr><td>$1,000,000</td><td>$75,000</td><td>$925,000</td><td>92.5000%</td><td>$37,000</td><td>$41,625</td></tr>
                <tr><td>$1,250,000</td><td>$100,000</td><td>$1,150,000</td><td>92.0000%</td><td>$46,000</td><td>$51,750</td></tr>
                <tr><td>$1,400,000</td><td>$115,000</td><td>$1,285,000</td><td>91.7857%</td><td>$51,400</td><td>$57,825</td></tr>
            </tbody>
        </table>
    </div>
    <p>The pattern is the useful part. Loan-to-value at the minimum is 95% at $500,000 and still 91.7857% at $1,400,000. It does not fall through 90% anywhere in this range, so a buyer who puts down only the minimum is in the most expensive Purchase band at every one of these prices. A larger down payment is what moves the file into a cheaper band. Those lower bands are on the <a href="${PREM}">premium page</a> and in the <a href="/blog/cmhc-mortgage-insurance-canada/">CMHC insurance guide</a>. This table does not reprint them, and it does not reprint the portability column. A port is a different transaction.</p>
    <p>On the $350,000 illustration, adding the traditional premium to the mortgage turns a $332,500 base loan into $345,800. <a href="${FCAC}">FCAC</a> says you then pay interest on the premium at the same rate as the mortgage. The provincial sales tax on the premium cannot be added to the mortgage. FCAC names Ontario, Manitoba and Quebec as the provinces that apply that tax. CMHC's premium page names Ontario, Quebec and Saskatchewan, and it does not name Manitoba. Neither page prints the provincial percentage. Budget the tax in cash, and read the page for the province where you are closing. The premium schedule itself, including bands this table does not need, is the <a href="/blog/cmhc-mortgage-insurance-canada/">CMHC insurance guide</a>.</p>
    <p>Two other printed rates sit on top of the same band, and they are not extra rows in the table. <a href="${HS}">CMHC Home Start</a>, the 30-year product for a first-time buyer or a buyer of a newly built home, prices 90.01% to 95% at 4.20% of the total loan, and at 4.70% in that band when the down payment is non-traditional. Home Start is only for loans above 80% loan-to-value, which the minimum is, and the price must be below $1,500,000. The Purchase page says the maximum amortization is 25 years, and that a buyer may qualify for 30 years through Home Start. The ©2025 fact sheet says the maximum is 25 years, or 30 years on Purchase itself when loan-to-value is above 80% and the borrower is a first-time buyer or is buying a newly built home. Those two CMHC texts do not agree. The <a href="${PREM}">premium page</a> also says an amortization period beyond 25 years is subject to a 0.20% surcharge. That sentence is 0.20 percentage points, the same gap as 4.20% minus 4.00%. CMHC does not, on these pages, say the Home Start rate is the Purchase rate plus that surcharge. Use the rate on the product named in the commitment. The payment difference between 25 and 30 years is the <a href="/blog/30-year-amortization-canada/">amortization guide</a>.</p>
    <h2 id="cap">What insured price cap applies today?</h2>
    <p>The pages do not all say the same thing, and this guide will not pretend they do. Read on December 11, 2026, four official texts are in circulation.</p>
    <p>The <a href="${FIN}">Department of Finance</a> backgrounder of September 24, 2024 says the insured price cap rises from $1 million to $1.5 million for high loan-to-value mortgages, effective for insurance applications lenders submit on or after December 15, 2024. The property value must be less than $1.5 million, and the loan-to-value must be greater than 80%. The same backgrounder limits those measures to a property occupied by the borrower or a close relative.</p>
    <p>The <a href="${FS}">CMHC purchase fact sheet</a>, marked ©2025, splits the cap by loan-to-value. The purchase price, lending value or as-improved value must be less than $1,000,000 when loan-to-value is 80% or lower, and less than $1,500,000 when loan-to-value is above 80%. A minimum-down-payment file is the second bullet, because the loan is above 80% of the price. A price of $1,000,000 at the minimum is a 92.5000% loan, which is above 80% and below the $1,500,000 line, so the fact sheet's high-ratio cap still covers it. A price of exactly $1,500,000 is not less than $1,500,000, so it is outside that bullet.</p>
    <p>The <a href="${PUR}">CMHC Purchase HTML page</a>, the same day, says the maximum purchase price or lending value must be below $1,500,000 for homeowner loans. It does not repeat the fact sheet's $1,000,000 line for loans at 80% loan-to-value or below. <a href="${HS}">Home Start</a> also says the maximum is below $1,500,000.</p>
    <p>The <a href="${FCAC}">FCAC down-payment page</a>, whose details line shows a modification in 2025, still says mortgage loan insurance is not available if the purchase price is $1 million or more, or if the loan does not meet the insurer's standards. That $1 million sentence does not match Finance Canada's December 15, 2024 parameters or CMHC's $1,500,000 line for loans above 80% loan-to-value. An application is written against the insurer and the Finance parameters. The FCAC sentence is still on the public page. If a lender quotes the older cap, ask which document it is using. This page does not resolve the conflict by picking a favourite.</p>
    <p>At a price of $1.5 million or more, FCAC's third row is 20%. On a price of exactly $1.5 million, 20% is $300,000 and the loan is 80% of the price. That file is outside the high-ratio parameters, and the fact sheet's low-ratio cap is a price less than $1,000,000. There is no 4.00% premium to compute, because the top band is for loans above 90% loan-to-value and this loan is not in it. Whether a lender will insure an 80% loan at $1.5 million is not published as a yes on the fact sheet.</p>

    <h2 id="twenty">When does the down payment have to be 20%?</h2>
    <p>When the price is $1.5 million or more, FCAC's table says the minimum is 20%. Below that price, 20% is not the legal minimum. It is the line at which you typically stop having to buy mortgage loan insurance. <a href="${FCAC}">FCAC</a> says a down payment under 20% of the price typically means you need that insurance, and that the insurance protects the lender if you cannot pay. It does not protect you. The lender arranges it. FCAC also says a lender may still require the insurance even with 20% down, usually if you are self-employed or your credit history is poor. A 20% down payment is the usual way off the high-ratio schedule. It is not a promise that the file is uninsured.</p>
    <p><a href="${PUR}">CMHC Purchase</a> caps a 1- or 2-unit homeowner loan at 95% loan-to-value, which is the 5% down payment at $500,000 or less. You cannot insure a loan above that on this product. Between $500,000 and the $1.5 million line, the 10% slice on the upper portion pulls the loan-to-value down from 95%, but, as the table shows, not down to 90%. A 3- or 4-unit homeowner loan stops at 90% loan-to-value with 10% equity. Exactly 90% sits in the 85.01% to 90% band, which is 3.10% on that schedule, not the 4.00% band that starts at 90.01%. The shorthand hides that building-type split.</p>
    <p>The qualifying rate is a separate test from this cash test. <a href="${PUR}">CMHC</a> caps gross debt service at 39% and total debt service at 44%, both calculated at the greater of the contract rate plus 2% or 5.25%, and it wants a credit score of at least 600 for one borrower or guarantor. Meeting the minimum down payment does not meet those ratios. The rate rule is the <a href="/blog/mortgage-stress-test-canada/">stress test</a>. A letter that estimates the loan before you have a property is the <a href="/blog/mortgage-pre-approval-canada/">pre-approval guide</a>. The contract around the loan is the <a href="/blog/canadian-mortgage-guide/">Canadian mortgage guide</a>.</p>

    <h2 id="sources-of-cash">Which sources can fund the minimum?</h2>
    <p>FCAC says the minimum normally has to come from your own funds. <a href="${PUR}">CMHC</a> then sorts those funds into traditional and non-traditional. Traditional sources include savings, the sale of a property, or a non-repayable financial gift from a relative. The gift letter, the tax, and what a parent cannot put directly into a child's account are the <a href="/blog/gifted-down-payment-canada/">gifted down payment guide</a>. This page does not rebuild that letter.</p>
    <p>A non-traditional down payment has to be at arm's length and not tied to the purchase and sale, directly or indirectly. CMHC's examples are an unsecured personal loan and an unsecured line of credit. That row is only for 1- or 2-unit properties, only from 90.01% to 95% loan-to-value, and only for borrowers with a strong history of managing credit. Non-permanent residents are not eligible for it. Every minimum in the table above is inside that loan-to-value band, which is why the 4.50% column exists. Borrowing the down payment does not move you out of the band. It moves you to the higher rate inside the band, and only if the rest of the row fits. A loan from a relative can fail the arm's-length test. Do not assume it qualifies.</p>
    <p>Registered savings can be the buyer's own funds. The <a href="${HBP}">Home Buyers' Plan</a> lets you withdraw from your own RRSPs to buy or build a qualifying home for yourself or for a specified disabled person. The withdrawal limit is currently $60,000, and the same page allows a qualifying FHSA withdrawal for that home if each withdrawal meets its own test. Repayment is the <a href="/blog/home-buyers-plan-hbp-guide/">Home Buyers' Plan guide</a>. The <a href="${FHSA}">FHSA overview</a> says participation room in the first year you open the account is $8,000. The lifetime ceiling and the order of the withdrawals are the <a href="/blog/fhsa-guide/">FHSA guide</a> and the <a href="/blog/fhsa-home-purchase-sequencing-canada/">purchase sequencing guide</a>.</p>
    <p>Closing costs are a second pile of cash. Land transfer tax, legal fees and the provincial sales tax on the premium are not inside the table. If the FHSA and the Home Buyers' Plan equal only the minimum, you are still short that bill. The wider order is the <a href="/blog/first-time-home-buyer-guide-canada/">first-time home buyer guide</a>.</p>

    <h2 id="rental">What is different for a rental or a second home?</h2>
    <p>The tiered schedule is a homeowner rule. <a href="${PUR}">CMHC Purchase</a> says the home must be intended for homeowner occupancy: occupied by the borrower, or by a person related to the borrower by marriage, common-law partnership, or any legal parent-child relationship, on a rent-free basis. The property must be in Canada, suitable and available for full-time, year-round occupancy, and reachable year-round, including by a vehicular bridge or ferry if it is on an island. The fact sheet adds that CMHC-insured financing is available for two properties per borrower or co-borrower at a time, and that both must be intended for that same homeowner occupancy. A second home can sit inside those sentences. A seasonal place that is not available year-round cannot. No page read for this guide prints a separate cottage percentage.</p>
    <p>A one-unit property that is not owner-occupied, and that is the subject of the insurance application, is a hard stop. <a href="${RENT}">CMHC's rental-income page</a> says that case cannot proceed and is not eligible for mortgage loan insurance. The page does not print a down-payment percentage for that file. It does allow rental-income methods for a 2- to 4-unit property, whether the owner lives there or not. Which share of the rent can be counted is that page. This one does not recalculate a debt ratio from a rent roll. The suite rules are the <a href="/blog/secondary-suite-house-hacking-canada/">secondary suite guide</a>.</p>
    <p>A non-owner-occupied property with 2 to 4 units has its own premium schedule on the <a href="${PREM}">CMHC premium page</a>. The bands stop at 80% loan-to-value: 1.45% up to and including 65%, 2.00% from 65.01% to 75%, and 2.90% from 75.01% to 80%. There is no 90% band and no 95% band on that table. The minimums in the illustration table are a homeowner calculation. It is not a premium CMHC prints for a small rental above 80% loan-to-value. FCAC's "under 20%, you typically need mortgage loan insurance" sentence, paired with a schedule that does not price a loan above 80% for that rental, is why a pure rental is usually a 20% conversation. The pages do not print the words "rentals require 20% down" as a single rule. They print the eligibility line and the schedule. The tax file on a rental is separate again: <a href="/blog/primary-residence-vs-rental-property-canada/">principal residence versus a rental</a>.</p>

    <div class="warning-box">
        <strong>The minimum is not the cheque that closes:</strong>
        <p>The table is the down payment and the premium on the base loan. It excludes land transfer tax, legal fees, adjustments, and the provincial sales tax on the premium, which cannot be rolled into the mortgage. A file that funds only the minimum can still fail at the lawyer.</p>
    </div>

    <h2 id="faq">Frequently asked questions</h2>

    <h3>Is the minimum down payment 5%?</h3>
    <p>Only when the price is $500,000 or less. Above that, FCAC adds 10% of the portion over $500,000, until the price reaches $1.5 million, where the row becomes 20%. CMHC's $760,000 example is $51,000 down, which is more than 5% of $760,000.</p>

    <h3>Does 20% down remove the need for default insurance?</h3>
    <p>It usually means you are not in the high-ratio bands that require it. FCAC says a lender may still require mortgage loan insurance with 20% down if you are self-employed or your credit history is poor. CMHC still publishes premiums at 80% loan-to-value and below, because some lower-ratio loans are insured. Ask whether the commitment is insured.</p>

    <h3>Can the premium be added to the mortgage?</h3>
    <p>Yes. CMHC says the application premium is a one-time charge which may be added to the insured loan, and FCAC says you then pay interest on it at the mortgage rate. The provincial sales tax on the premium cannot be added. On the $350,000 illustration, a traditional premium of $13,300 added to the $332,500 base loan produces a balance of $345,800 before that tax.</p>

    <h3>What down payment does a one-unit rental need?</h3>
    <p>CMHC's rental-income page says a 1-unit property that is not owner-occupied, and that is the subject of the application, cannot proceed and is not eligible for mortgage loan insurance. The homeowner tiers do not apply to that file. The pages read for this guide do not print a replacement percentage. The small-rental schedule that does exist is for 2 to 4 units and stops at 80% loan-to-value.</p>

    <h3>Does a gift from a parent count?</h3>
    <p>CMHC lists a non-repayable financial gift from a relative as a traditional source, which keeps the file on the 4.00% rate in the top band rather than the 4.50% non-traditional rate. The letter and the tax are the gifted down payment guide. A gift that has to be repaid is not that row.</p>

    <h3>What is the minimum at exactly $1.5 million?</h3>
    <p>FCAC's row for $1.5 million or more is 20%, which is $300,000 on a price of $1.5 million. Finance Canada's high-ratio parameters require a property value less than $1.5 million. The fact sheet's high-ratio cap is also a price less than $1,500,000. At that exact price you are on the 20% row, outside the top premium band.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC}">Financial Consumer Agency of Canada: How much you need for a down payment</a>, reviewed December 11, 2026</li>
        <li><a href="${FIN}">Department of Finance Canada: Delivering the boldest mortgage reforms in decades</a>, reviewed December 11, 2026</li>
        <li><a href="${PUR}">CMHC: Mortgage loan insurance, Purchase, including the premium schedule</a>, reviewed December 11, 2026</li>
        <li><a href="${FS}">CMHC: Purchase fact sheet (PDF)</a>, reviewed December 11, 2026</li>
        <li><a href="${PREM}">CMHC: Premium information for homeowner and small rental loans</a>, reviewed December 11, 2026</li>
        <li><a href="${HS}">CMHC: Home Start</a>, reviewed December 11, 2026</li>
        <li><a href="${RENT}">CMHC: Rental income and mortgage loan insurance eligibility</a>, reviewed December 11, 2026</li>
        <li><a href="${HBP}">Canada Revenue Agency: The Home Buyers' Plan</a>, reviewed December 11, 2026</li>
        <li><a href="${FHSA}">Canada Revenue Agency: First Home Savings Account</a>, reviewed December 11, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/gifted-down-payment-canada/">Gifted down payments: the letter, the tax, and traditional sources</a></li>
        <li><a href="/blog/cmhc-mortgage-insurance-canada/">CMHC mortgage insurance: the full premium schedule</a></li>
        <li><a href="/blog/mortgage-pre-approval-canada/">Mortgage pre-approval: what the letter locks, and what it does not</a></li>
        <li><a href="/blog/how-much-house-can-i-afford-canada/">How much house you can afford once the down payment is set</a></li>
        <li><a href="/blog/first-time-home-buyer-guide-canada/">First-time home buyer guide</a></li>
        <li><a href="/blog/home-buyers-plan-hbp-guide/">Home Buyers' Plan</a></li>
        <li><a href="/blog/fhsa-home-purchase-sequencing-canada/">FHSA purchase sequencing</a></li>
        <li><a href="/blog/land-transfer-tax-closing-costs-canada/">Closing costs and land transfer tax</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The down payment is cash. The FHSA and the Home Buyers' Plan are tax.</strong></p>
        <p>The Canadian Tax Guide covers the First Home Savings Account, the Home Buyers' Plan, and how a gift shows up, or does not show up, on a return.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const minimumDownPaymentCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'first-time-buyers',
  slug: 'minimum-down-payment-canada',
  title: 'Minimum Down Payment in Canada: The 5/10/20 Rule Explained',
  excerpt:
    'The minimum down payment in Canada is 5% up to $500,000, then 10% of the rest, and 20% from $1.5 million. Eight prices, with the CMHC premium on each minimum.',
  content,
});
