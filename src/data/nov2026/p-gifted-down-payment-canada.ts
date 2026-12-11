import { batchFooter, batchPost } from './types';

const D = '2026-12-05';
const HUB = '/category/real-estate/first-time-buyers/';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html';
const FIN = 'https://www.canada.ca/en/department-finance/news/2024/09/delivering-the-boldest-mortgage-reforms-in-decades.html';
const FS = 'https://assets.cmhc-schl.gc.ca/sf/project/cmhc/pdfs/factsheets/new/cmhc-purchase-fact-sheet.pdf?rev=c7bf0dc5-a6e0-4a07-b094-bfbef6d1ee11';
const PUR = 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/purchase';
const B20 = 'https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/residential-mortgage-underwriting-practices-procedures-guideline-2017';
const NOTAX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/amounts-that-taxed.html';
const ITA741 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.1.html';
const ITA742 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.2.html';
const FHSA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/contributing-your-fhsa.html';
const HBP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html';
const SAGEN = 'https://www.sagen.ca/';
const CG = 'https://www.canadaguaranty.ca/';

const disclaimer = `General education, not mortgage, tax or legal advice, and not a gift letter your lender has approved. The down-payment tiers, the $400,000 and $600,000 examples, and the $1.5 million row come from the Financial Consumer Agency of Canada. The insured price caps, the traditional and non-traditional source wording, the credit-score minimum and the debt-service ratios come from CMHC's purchase fact sheet marked ©2025. The 4.00% and 4.50% premium rates come from CMHC's purchase page. The gift-letter expectation, the down-payment file and the anti-money-laundering paragraph come from OSFI Guideline B-20. The tax treatment of gifts comes from the Canada Revenue Agency, and the spouse and minor attribution rules come from the Income Tax Act. All of those pages were read on December 5, 2026. The $850,000 price, the $60,000 minimum and the $790,000 loan are our arithmetic on the published tiers for an illustration price, not a listing and not your approval. Sagen's and Canada Guaranty's public home pages did not print a gift-letter rule. Confirm the current pages, and talk to your lender and a tax professional about your own file.`;

const content = `<div class="container">

    <div class="hook">
        A parent offers the down payment, and the file stalls when the lender asks where the money came from. <span class="highlight">A gift can be a traditional down payment when it does not have to be repaid and the letter says so.</span> This page, in our <a href="${HUB}">first-time buyers hub</a>, sets out the minimum, the letter, the tax, and the accounts a parent cannot fund directly.
    </div>

    <p>OSFI expects federally regulated lenders to hold a gift letter confirming no recourse. CMHC's purchase fact sheet lists a non-repayable gift from a relative as a traditional down payment. On the Financial Consumer Agency of Canada's page, the minimum is 5% at a price of $500,000 or less, and 5% of the first $500,000 plus 10% of the rest up to $1.5 million. The CRA says most gifts are not income.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The published minimum is a tier, not a flat 5%. At $500,000 or less it is 5%. Between $500,000 and $1.5 million it is 5% of the first $500,000 plus 10% of the rest. At $1.5 million or more the FCAC table says 20%.</li>
            <li>CMHC's fact sheet treats savings, a property sale, and a non-repayable financial gift from a relative as traditional sources. A borrowed down payment is a different row, and only in a narrow band.</li>
            <li>OSFI's expectation is a letter from the people giving the money, confirming no recourse. Cash back from the lender is not part of the down payment, with a narrow exception for a government affordable-housing program.</li>
            <li>Most gifts are not reported as income. Income the gift later earns is taxable. A gift to a spouse can attribute income and capital gains back to the giver. A gift to an adult child is not that rule.</li>
            <li>A parent cannot participate directly in a child's FHSA. The Home Buyers' Plan withdraws from your own RRSP for a home for yourself or for a specified disabled person. It is not a parent's withdrawal for a child's purchase.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#minimum">The minimum down payment</a></li>
            <li><a href="#cmhc">What CMHC accepts</a></li>
            <li><a href="#letter">The gift letter</a></li>
            <li><a href="#documents">Proof of funds</a></li>
            <li><a href="#tax">Tax on the gift</a></li>
            <li><a href="#accounts">FHSA and the Home Buyers' Plan</a></li>
            <li><a href="#before">Before the money moves</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="minimum">What is the minimum down payment on a home in Canada?</h2>
    <p>It depends on the price. The <a href="${FCAC}">Financial Consumer Agency of Canada</a> prints three rows. At $500,000 or less, the minimum is 5% of the purchase price. From $500,000 to $1.5 million, it is 5% of the first $500,000 plus 10% of the portion above $500,000. At $1.5 million or more, it is 20% of the purchase price. A down payment under 20% typically means mortgage loan insurance. The same page says the minimum normally has to come from your own funds, and that a lender may ask for more if you are self-employed or your credit history is poor.</p>
    <p>Finance Canada's <a href="${FIN}">September 24, 2024 backgrounder</a> set the insured parameters for applications lenders submit to an insurer on or after December 15, 2024. For a high-ratio loan, meaning a loan-to-value above 80%, the property value must be less than $1.5 million, with 5% on the portion of the price up to $500,000 and 10% on the portion between $500,000 and $1.5 million. Those measures apply to a property the borrower or a close relative occupies.</p>
    <p>CMHC's purchase fact sheet, marked ©2025, states the equity rule for a 1- or 2-unit owner-occupied loan as 5% of the first $500,000 of lending value and 10% of the remainder. It also splits the price cap by loan-to-value. The purchase price or lending value must be less than $1,500,000 if the loan-to-value is above 80%, and less than $1,000,000 if the loan-to-value is 80% or below. That second cap is a limit on CMHC insurance for a low-ratio loan. It is not a rule that an uninsured mortgage cannot exist above $1,000,000. The <a href="${FCAC}">FCAC page</a> still contains a sentence that mortgage loan insurance is not available if the purchase price is $1 million or more. That sentence does not match the fact sheet's $1,500,000 line for loans above 80% loan-to-value, or Finance Canada's parameters. The insurer's current sheet is what an application is written against. Read it again before you waive a condition.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> on an illustration price of $850,000, the published tiers are 5% of the first $500,000 ($25,000) plus 10% of the remaining $350,000 ($35,000), so the minimum down payment is $60,000 and the loan before any insurance premium is $790,000. The documents table under the gift letter is the file OSFI says a lender should be able to rebuild.</p>

    <div class="table-wrapper">
        <table>
            <caption>Minimum down payment from the FCAC tiers, reviewed December 5, 2026. The $400,000 and $600,000 rows are FCAC's own examples. The $850,000 row is our arithmetic on those tiers for an illustration price.</caption>
            <thead>
                <tr><th>Purchase price</th><th>How the minimum is built</th><th>Minimum down payment</th><th>Whose figure</th></tr>
            </thead>
            <tbody>
                <tr><td>$400,000</td><td>5% of the price</td><td>$20,000</td><td>FCAC's example</td></tr>
                <tr><td>$600,000</td><td>5% of $500,000, plus 10% of $100,000</td><td>$35,000</td><td>FCAC's example</td></tr>
                <tr class="highlight-row"><td>$850,000</td><td>5% of $500,000, plus 10% of $350,000</td><td>$60,000</td><td>Our calculation on an illustration price</td></tr>
                <tr><td>$1.5 million</td><td>FCAC's row for $1.5 million or more is 20%</td><td>$300,000</td><td>Our arithmetic on FCAC's 20% row</td></tr>
            </tbody>
        </table>
    </div>
    <p>On the illustration, $850,000 minus $60,000 leaves a loan of $790,000 before any insurance premium. That is about 92.94% of the price, which sits in the band above 90% and at or below 95%. A traditional gift stays on the standard premium for that band. A borrowed down payment can land on the higher non-traditional rate, which the next section covers. The <a href="/blog/how-much-house-can-i-afford-canada/">how much house you can afford</a> page is the income test on top of this cash test. Closing costs, including land transfer tax, are cash on top of the down payment. They are the <a href="/blog/land-transfer-tax-closing-costs-canada/">closing costs guide</a>, and this page does not quote a provincial tax.</p>

    <h2 id="cmhc">Does CMHC accept a gifted down payment?</h2>
    <p>Yes, when it is a non-repayable financial gift from a relative. CMHC's purchase fact sheet lists traditional sources as savings, the sale of a property, or that gift. The purchase page describes the product as a minimum down payment of 5% from flexible sources. The fact sheet is the page that names the gift.</p>
    <p>A down payment that has to be paid back is not that sentence. The fact sheet's non-traditional row says the money must be at arm's length and not tied to the purchase and sale, directly or indirectly, and it gives unsecured personal loans and unsecured lines of credit as the examples. That row is available for 1- or 2-unit homes, only from 90.01% to 95% loan-to-value, and only for borrowers with a strong history of managing credit. Non-permanent residents are not eligible for it. Calling a loan from a parent a gift, when the parent expects the money back, does not move the file onto the traditional list.</p>
    <p>The <a href="${PUR}">CMHC purchase page</a> prints the premium difference in the top band. From 90.01% to 95% loan-to-value the premium on the total loan is 4.00%. The same band with a non-traditional down payment is 4.50%. The fact sheet also says at least one borrower or guarantor needs a credit score of 600, with room for an alternative history, and that gross debt service is capped at 39% and total debt service at 44%, both at the greater of the contract rate plus 2% or 5.25%. Those ratios are the <a href="/blog/mortgage-stress-test-canada/">stress test</a>. The premium schedule itself is the <a href="/blog/cmhc-mortgage-insurance-canada/">CMHC insurance guide</a>. This page does not rebuild either table.</p>
    <p>Sagen's public home page, reviewed December 5, 2026, describes a Homebuyer 95 program that can work with a down payment as little as 5%, and it points lenders to an underwriting manual. That page does not print a gift-letter rule. Canada Guaranty's home page does not print one either. This guide does not describe a gift rule for either private insurer.</p>

    <h2 id="letter">What does the gift letter have to say?</h2>
    <p>OSFI's published expectation is narrow, and it is the one a federally regulated lender is measured against. <a href="${B20}">Guideline B-20</a>, the residential mortgage underwriting guideline dated October 31, 2017 and last modified March 30, 2023, says the lender should make rigorous efforts to determine whether the down payment comes from the borrower's own resources or savings. Where part or all of it is gifted, it should be accompanied by a letter from those providing the gift confirming no recourse. Non-traditional sources, and B-20's example is borrowed funds, call for greater risk mitigation. Incentive and rebate payments, which B-20 calls cash back, should not be considered part of the down payment. A footnote allows cash back to count when it is tied to an affordable-housing program funded by a municipal, territorial, provincial or the federal government, with extra oversight.</p>
    <p>B-20 does not publish a statutory form, a required relationship beyond the letter itself, or a number of days the money must sit in the account. CMHC's fact sheet adds the relative and the non-repayable test for the traditional row. A lender's own checklist can ask for names, the amount, the account the funds left, and a bank statement. Those extra lines are the lender's file. They are not a sentence this page can pretend OSFI printed.</p>

    <div class="example-box">
        <strong>Illustration: a gift letter that covers the sentence OSFI asks for</strong>
        <p>This is a script, not a form and not a letter any lender has approved. Fill the blanks with the real names and the real amount. The sentence that matters is the one that says the money does not have to be repaid.</p>
        <p>We, [names of the people giving the money], are giving [name of the borrower] the sum of [amount] as a gift towards the purchase of [property address]. The money is a gift. We confirm that we have no recourse to it. We do not expect repayment, and the money is not a loan. The funds are coming from [the account they actually leave, in plain words]. Signed and dated by each person giving the money.</p>
    </div>

    <h2 id="documents">What documents prove where the down payment came from?</h2>
    <p>B-20 says the lender should keep enough of the file that an independent reviewer could rebuild the decision. For a purchase, and again on a later refinance, that file generally includes the purpose of the loan, employment status and income verification, the debt-service calculation, the loan-to-value and the appraisal, credit-bureau reports, documentation verifying the source of the down payment, the purchase and sale agreement, property insurance, a stated reason for any exception, and the insurer's commitment when the loan is insured. The gift letter is the document that verifies a gifted source.</p>

    <div class="table-wrapper">
        <table>
            <caption>Documents for a gifted down payment, drawn from OSFI Guideline B-20 and CMHC's purchase fact sheet, reviewed December 5, 2026. No dollar amount in this table is a fee.</caption>
            <thead>
                <tr><th>Document</th><th>What it is there to show</th><th>Where the expectation is printed</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Gift letter confirming no recourse</td><td>The money is a gift, not a loan the giver can call</td><td>OSFI B-20, down-payment paragraph</td></tr>
                <tr><td>Proof the gift matches a traditional source</td><td>A non-repayable financial gift from a relative, or savings, or a property sale</td><td>CMHC purchase fact sheet</td></tr>
                <tr><td>Source-of-down-payment records</td><td>The deposit can be traced to the gift, not to an undisclosed loan</td><td>OSFI B-20, loan-documentation list</td></tr>
                <tr><td>Purchase and sale agreement</td><td>The price the tiers are applied to</td><td>OSFI B-20, loan-documentation list</td></tr>
                <tr><td>Income, credit and appraisal</td><td>The borrower can carry the loan, and the value supports the loan-to-value</td><td>OSFI B-20, loan-documentation list</td></tr>
                <tr><td>Insurer's commitment, if the down payment is under 20%</td><td>The high-ratio loan is actually insured</td><td>OSFI B-20, loan-documentation list</td></tr>
            </tbody>
        </table>
    </div>
    <p>The same guideline tells federally regulated lenders to apply the Proceeds of Crime (Money Laundering) and Terrorist Financing Act and its regulations to a residential mortgage. That includes customer identification and record keeping, and enough information to decide whether the customer is higher risk. If the lender knows, or has reasonable grounds to suspect, that the transaction is being used for illicit purposes, B-20 says the lender should decline the loan and consider a suspicious transaction report to the Financial Transactions and Reports Analysis Centre of Canada (FINTRAC). A separate FINTRAC page that prints a mortgage source-of-funds checklist was not available for this guide, so this page does not add fields FINTRAC has not printed here. The practical effect of the rule OSFI did print is simple: the lender has to be able to say where the down payment came from.</p>

    <h2 id="tax">Is a gifted down payment taxable in Canada?</h2>
    <p>The gift itself usually is not. The <a href="${NOTAX}">Canada Revenue Agency's list of amounts that are not reported or taxed</a> includes most gifts and inheritances. You do not have to report most gifts as income. The same page says income earned on those amounts is taxable. Interest the money earns after it is invested has to be reported. A down payment that sits in a chequing account until closing usually earns little or nothing. The tax question is what happens if the gift is invested, or if it is given to a spouse rather than to an adult child.</p>
    <p>A cash gift to an adult child is not the spouse rule and it is not the minor rule. <a href="${ITA741}">Subsection 74.1(2)</a> attributes income from property transferred to a person who was under 18, and who does not deal at arm's length with the giver or who is the giver's niece or nephew, back to the giver until the year that person turns 18. Once the child has turned 18 before the end of the year, that attribution stops. The wider map of gifts to children, including a gift of shares, is <a href="/blog/gifting-money-to-children-canada/">gifting money to children</a>. This page does not rebuild it.</p>
    <p>A gift to a spouse or common-law partner is different. <a href="${ITA741}">Subsection 74.1(1)</a> says that if you transfer or lend property to a spouse or common-law partner, or to someone who later becomes your spouse or common-law partner, income or loss from that property, or from property substituted for it, is your income for the period you are resident in Canada and you are spouses. <a href="${ITA742}">Subsection 74.2(1)</a> does the same for taxable capital gains and allowable capital losses on that property, other than the listed-personal-property math in the section. Subsection 74.1(3) goes one step further for a down payment. If the transferred property is used to repay borrowed money that bought other property, or to reduce an amount payable for other property, a proportion of the income from that other property is included in the income from the gift. A down payment reduces the amount payable for the home. If that home later produces income, the statute is the reason the giver can still be the person who reports a share of it.</p>
    <p>A home you live in and do not rent often produces no income for that subsection to catch. A later sale can still be a capital gain that subsection 74.2(1) attributes to the spouse who gave the money. Whether the principal residence exemption shelters that gain is a separate rule, and this page does not apply the exemption to a gifted down payment. The exemption's own tests are the <a href="/blog/principal-residence-exemption-canada/">principal residence exemption guide</a>. If the "gift" is actually a loan, or one spouse sells the other a share of the home at fair market value, the attribution exceptions are a different section of the Act. Do not assume a gift letter for the lender is also the tax answer. A tax professional is the person who reads the transfer against the statute for your file.</p>

    <div class="warning-box">
        <strong>The mix-up that creates a loan, a tax problem, or both:</strong>
        <p>A side promise to pay the parents back makes the money a loan. CMHC's traditional row requires a gift that is not repayable, and OSFI's letter has to confirm no recourse. The same promise can also be the fact that keeps attribution rules, or a real debt, in play. Write the letter to match the money. Do not write "gift" on a transfer both sides still treat as a loan.</p>
    </div>

    <h2 id="accounts">Can a parent contribute to a child's FHSA or use the Home Buyers' Plan for them?</h2>
    <p>No to a direct FHSA contribution. The CRA's page on <a href="${FHSA}">contributing to an FHSA</a> says only the holder can participate directly in their own FHSAs, and only the holder can claim the contributions as a deduction. A parent who wants to help can give cash to the adult child. The child, as the holder, is the person who contributes and the person who claims the deduction. The parent does not become the holder by funding the gift. The dollar limits and the qualifying withdrawal are the <a href="/blog/fhsa-guide/">FHSA guide</a>. The order of moving that cash into the trust account is <a href="/blog/fhsa-home-purchase-sequencing-canada/">FHSA purchase sequencing</a>.</p>
    <p>The Home Buyers' Plan is also the buyer's own plan. The CRA says it lets you withdraw from your RRSPs to buy or build a qualifying home for yourself or for a specified disabled person, and that the withdrawal limit is currently $60,000. You can also make a qualifying FHSA withdrawal for the same home if each withdrawal meets its own conditions. A parent does not withdraw from the parent's RRSP under a child's plan. The parent would have to be the person buying a qualifying home for themselves, or for a specified disabled person, and the withdrawal would come from that parent's own RRSP. Repayment, the grace period and the form are the <a href="/blog/home-buyers-plan-hbp-guide/">Home Buyers' Plan guide</a>. The wider first-purchase order, which this page does not repeat, is the <a href="/blog/first-time-home-buyer-guide-canada/">first-time home buyer guide</a>.</p>

    <h2 id="before">What should happen before the gift is deposited?</h2>
    <p>Match the paper to the transfer, then let the lender see the path. The steps below are the order that keeps the traditional-source wording, the OSFI letter and the tax characterization on the same story.</p>
    <ol>
        <li>Confirm the price is in a tier you can actually fund. Use the FCAC rows, not a flat 5%, and keep closing costs out of the down-payment figure.</li>
        <li>Decide whether the money is a gift or a loan. If anyone expects repayment, do not call it a gift in the letter.</li>
        <li>If it is a gift from a relative and it will not be repaid, write the letter with the no-recourse sentence before the transfer, and name the amount.</li>
        <li>Transfer the funds in a way that shows on a statement: from the giver's account to the borrower's account. Keep both statements.</li>
        <li>If the buyer will also use an FHSA or a Home Buyers' Plan withdrawal, those are the buyer's own accounts. Do not deposit the parent's gift into the parent's FHSA and call it the child's contribution.</li>
        <li>Give the lender the letter and the statements with the rest of the down-payment file. Ask which extra pages that lender wants. OSFI did not publish a day-count for how long the deposit must sit.</li>
    </ol>

    <h2 id="faq">Frequently asked questions</h2>

    <h3>Can a friend, rather than a relative, gift the down payment?</h3>
    <p>CMHC's fact sheet puts a non-repayable financial gift from a relative on the traditional list. It does not put a gift from a friend on that list. OSFI asks for a no-recourse letter from whoever provides a gift, and it does not, in that sentence, limit the giver to family. A lender can still refuse a source CMHC will not treat as traditional. Ask the lender before the friend sends the money.</p>

    <h3>How long does a gifted down payment have to sit in the account?</h3>
    <p>Not published. OSFI, CMHC's purchase fact sheet and the FCAC down-payment page do not print a number of days. A lender may still ask for statements that show the deposit. That request is the lender's file, not a figure those pages set.</p>

    <h3>What if my parents lend the down payment and we call it a gift?</h3>
    <p>Then the letter would be wrong. CMHC's traditional wording is a gift that does not have to be repaid. OSFI's letter has to confirm no recourse. A loan is the fact pattern the non-traditional row describes, and that row is limited to arm's-length unsecured borrowing in the 90.01% to 95% band, for 1- or 2-unit homes, with a strong credit history. A family loan may fail the arm's-length test on that row. Do not assume it qualifies.</p>

    <h3>If my spouse gives me the down payment, who pays the tax?</h3>
    <p>The gift itself is generally not income, because the CRA lists most gifts as amounts that are not reported. Income from the property, or from property substituted for it, can be deemed the giver's income under subsection 74.1(1) while you are spouses and the giver is resident in Canada. A taxable capital gain on a later sale can be deemed the giver's under subsection 74.2(1). A home that produces no income gives those subsections nothing to attach to until there is income or a gain.</p>

    <h3>What down payment is required at $1.5 million?</h3>
    <p>The FCAC table says 20% when the price is $1.5 million or more. On a price of exactly $1.5 million, 20% is $300,000. CMHC's fact sheet requires the price to be less than $1,500,000 before a loan above 80% loan-to-value can use that insurance. At the $1.5 million line you are outside that high-ratio cap.</p>

    <h3>Is the gift letter a CRA form?</h3>
    <p>No. OSFI describes a letter from the people giving the money, confirming no recourse. The CRA's rule is about whether the gift is income and whether attribution applies. The lender's letter does not get filed as a tax form. Keep a copy with the transfer records in case either one asks later.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC}">Financial Consumer Agency of Canada: How much you need for a down payment</a>, reviewed December 5, 2026</li>
        <li><a href="${FIN}">Department of Finance Canada: Delivering the boldest mortgage reforms in decades</a>, reviewed December 5, 2026</li>
        <li><a href="${FS}">CMHC: Purchase fact sheet (PDF)</a>, reviewed December 5, 2026</li>
        <li><a href="${PUR}">CMHC: Mortgage loan insurance for purchase, including the premium schedule</a>, reviewed December 5, 2026</li>
        <li><a href="${B20}">OSFI: Guideline B-20, Residential Mortgage Underwriting Practices and Procedures</a>, reviewed December 5, 2026</li>
        <li><a href="${NOTAX}">Canada Revenue Agency: Amounts that are not reported or taxed</a>, reviewed December 5, 2026</li>
        <li><a href="${ITA741}">Justice Laws: Income Tax Act, section 74.1</a>, reviewed December 5, 2026</li>
        <li><a href="${ITA742}">Justice Laws: Income Tax Act, section 74.2</a>, reviewed December 5, 2026</li>
        <li><a href="${FHSA}">Canada Revenue Agency: Contributing to your FHSA</a>, reviewed December 5, 2026</li>
        <li><a href="${HBP}">Canada Revenue Agency: The Home Buyers' Plan</a>, reviewed December 5, 2026</li>
        <li><a href="${SAGEN}">Sagen: public home page</a>, reviewed December 5, 2026</li>
        <li><a href="${CG}">Canada Guaranty: public home page</a>, reviewed December 5, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/first-time-home-buyer-guide-canada/">First-time home buyer guide: the order of FHSA, HBP and insurance</a></li>
        <li><a href="/blog/cmhc-mortgage-insurance-canada/">CMHC mortgage insurance: premiums and the non-traditional band</a></li>
        <li><a href="/blog/home-buyers-plan-hbp-guide/">Home Buyers' Plan: the withdrawal comes from your own RRSP</a></li>
        <li><a href="/blog/fhsa-guide/">FHSA guide: only the holder contributes and claims the deduction</a></li>
        <li><a href="/blog/gifting-money-to-children-canada/">Gifting money to children: attribution after the gift</a></li>
        <li><a href="/blog/how-much-house-can-i-afford-canada/">How much house you can afford once the down payment is set</a></li>
        <li><a href="/blog/principal-residence-exemption-canada/">Principal residence exemption: a separate rule from the gift</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The letter gets the mortgage. The tax is a different file.</strong></p>
        <p>The Canadian Tax Guide covers the FHSA, the Home Buyers' Plan and how a gift shows up, or does not show up, on a return.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/minimum-down-payment-canada/">Minimum down payment in Canada: the 5/10/20 rule</a> &middot; <a href="/blog/mortgage-pre-approval-canada/">Mortgage pre-approval: what it locks, and what it does not</a></p>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const giftedDownPaymentCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'first-time-buyers',
  slug: 'gifted-down-payment-canada',
  title: 'Gifted Down Payments in Canada: Gift Letters, Lender Rules and Tax',
  excerpt:
    'A relative\'s non-repayable gift can be a traditional down payment if the letter confirms no recourse. Tiers, tax, and accounts a parent cannot fund.',
  content,
});
