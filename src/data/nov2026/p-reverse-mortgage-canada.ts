import { batchFooter, batchPost } from './types';

const D = '2026-12-05';
const HUB = '/category/retirement/retirement-planning/';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reverse-mortgages.html';
const HELOC = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html';
const ACT = 'https://www.ontario.ca/laws/statute/01m25';
const BC = 'https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program';
const BC_ELIG = 'https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/eligibility';

const disclaimer = `General education, not tax, legal, lending or benefits advice. The reverse-mortgage description, the 55% figure, the age wording, the cost list, the repayment events, the lender names and the OAS and GIS sentence come from the Financial Consumer Agency of Canada reverse-mortgage page, read on December 5, 2026 (the page's own date line is 2025-10-15). The HELOC comparison uses that agency's home-equity line of credit page, read the same day (page date line 2025-10-15), including its illustration of a prime rate of 5.85% plus 1%. Ontario's tax-increase relief is section 319 of the Municipal Act, 2001, consolidation period November 15, 2026 to the e-Laws currency date November 27, 2026, read on December 5, 2026. British Columbia's deferment description is from the province's property tax deferment program page (last updated April 17, 2026) and its eligibility page (last updated March 20, 2026), both read on December 5, 2026. Those two pages do not print the interest-rate percentage, so none is stated. The $100,000 starting balance, the 7% example rate, the once-a-year adding, and the balances of $107,000.00, $114,490.00, $122,504.30, $131,079.60, $140,255.17, $150,073.04, $160,578.15, $171,818.62, $183,845.92 and $196,715.14 are a labelled example, not a lender quote. Confirm the current FCAC page, your municipal by-law, the B.C. pages and the contract before you borrow.`;

const content = `<div class="container">

    <div class="hook">
        A paid-off house does not pay the grocery bill. <span class="highlight">A reverse mortgage turns part of that equity into a loan you do not have to pay monthly</span>, and the interest piles onto the balance until you sell, move out, the last borrower dies, or you default. The decision sits in the <a href="${HUB}">retirement planning hub</a>, next to how much you need and when you draw savings.
    </div>

    <p>A reverse mortgage is a loan for homeowners, usually aged 55 or older, that lets you borrow against home equity without selling, on the <a href="${FCAC}">Financial Consumer Agency of Canada reverse-mortgage page</a>. You may usually borrow up to 55% of the home's current value. Regular payments are not required. The lender adds the interest to the balance, which is repaid when you sell, move out, the last borrower dies, or you default.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${FCAC}">FCAC page</a> says you may usually borrow up to 55% of the home's current value. The cap still depends on age, who else is on title, the home's condition, type and appraised value, and the lender.</li>
            <li>Interest is added to the loan. The page does not print a market rate or a compounding frequency. The worked table further down uses an example rate of 7% added once a year, and it is labelled as an example.</li>
            <li>The same page says you do not pay tax on the money you borrow, and that the money does not affect Old Age Security or the Guaranteed Income Supplement. That sentence is FCAC's. It is not a line copied from a CRA return guide.</li>
            <li>FCAC names two federally regulated providers, HomeEquity Bank and Equitable bank, and also provincially regulated institutions and mortgage brokers. This article does not quote any lender's rate.</li>
            <li>A <a href="${HELOC}">home equity line of credit</a> is a different product: regular payments, and a borrow-up-to of 65% of the home's value on that page. Ontario's <a href="${ACT}">Municipal Act, 2001, section 319</a> lets a municipality defer, cancel or otherwise relieve a tax increase for low-income seniors. It is not cash in hand.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What it is</a></li>
            <li><a href="#how-much">How much</a></li>
            <li><a href="#cost">What it costs</a></li>
            <li><a href="#repay">When you repay</a></li>
            <li><a href="#oas">OAS and GIS</a></li>
            <li><a href="#lenders">Who offers one</a></li>
            <li><a href="#compare">HELOC, selling, tax relief</a></li>
            <li><a href="#example">A labelled balance</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a reverse mortgage in Canada?</h2>
    <p>It is a loan secured by your home that lets you take money out of equity without a sale, on the <a href="${FCAC}">FCAC reverse-mortgage page</a>. The page says financial institutions sometimes call this equity release. You still own the home. You do not have to make regular payments. The interest the lender adds is what makes the debt larger while you stay put. That is the whole product in one paragraph. Everything after it is the limit, the bill, and the day the loan comes due.</p>
    <p>The home used as security must usually be your primary residence. The page says that typically means you live in the home for at least 6 months a year. A cottage you visit in July is not, on those words, the usual property. Ask the lender which homes it will accept. The page also says a reverse mortgage may limit other financing secured by the same house. You may not be able to keep a home equity line of credit at the same time, and you may have to pay off and close a current mortgage or line of credit. The lender may let you use the new loan to do that payoff.</p>
    <p>You may use the money for anything you wish. The page's own list is home repairs or improvements, regular bills, healthcare expenses and repaying debts. It tells you to ask whether the lender adds restrictions or fees. This is not a program with a spending rule written in a statute this article is quoting. The constraint is the contract, plus the default events further down.</p>
    <p>Selling, renting and staying are a different decision, worked as transaction costs in <a href="/blog/housing-decisions-retirement/">housing decisions in retirement</a>. A line of credit you draw and pay monthly is the <a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies guide</a>. Borrowing against the house to buy investments, and whether that interest can be deducted, is the <a href="/blog/smith-maneuver-canada-steps-risks/">Smith Manoeuvre guide</a>. This page is the no-monthly-payment loan FCAC describes.</p>

    <h2 id="how-much">How much of the home can you borrow?</h2>
    <p>You may usually borrow up to 55% of the current value of your home, on the <a href="${FCAC}">FCAC page</a>. That is a ceiling the page states, not a promise that every file is approved at 55%. The maximum depends on your age and the age of other people registered on title, the home's condition, type and appraised value, and the lender. A younger owner in a house that needs a roof can be offered less than an older owner in a house that appraises cleanly. The page does not print a table of percentages by age. If a salesperson quotes a precise age grid, that grid is the lender's, and this article does not have it.</p>
    <p>How the cash arrives changes the cost, even when the approved ceiling is the same. The page describes three shapes. A lump sum for the entire amount means you pay interest on the full amount from the start. If you do not spend it all at once, the page says that may be an expensive way to borrow. A partial lump sum, with the rest available later, may come with a minimum you must take up front. The page says that amount is typically around $25,000. Each later draw may trigger a fee, and the lender may change the interest rate on the entire reverse mortgage, not only on the new draw. Regular payments are the third shape. The page says you typically get $1,000 each month or $3,000 every 3 months, and the lender may still require an initial amount, typically around $20,000. Those "typically" figures are FCAC's, not a survey of posted offers.</p>
    <p>None of those draws is income you report because you received a loan. What that means for tax and for Old Age Security is a later section, and it stays inside the sentence FCAC actually printed.</p>

    <h2 id="cost">What does a reverse mortgage cost?</h2>
    <p>The interest rate is usually higher than the rate on a mortgage or on a home equity line of credit, on the <a href="${FCAC}">FCAC page</a>. The page does not print a percentage you can treat as the going rate. A number in an advertisement is that lender's offer on that day. This article does not repeat one.</p>
    <p>The lender adds your interest costs to the reverse mortgage, so the total you owe increases over time. That is the cost people miss, because there is no monthly bill to remind them. The page does not say whether the adding happens monthly, semi-annually or yearly. A contract that says "compounded monthly" is a different arithmetic from one that adds interest once a year. Read the frequency in the agreement. The labelled example later on this page assumes once a year only so the arithmetic can be checked, and it says so in the table.</p>
    <p>Other costs the page lists, which vary by lender, are home appraisal fees, set-up fees, a prepayment penalty if you pay the loan off before it is due, legal fees and closing costs. The lender may add the fees to the balance, or you may have to pay some of them up front. In some provinces and territories the lender may require independent legal advice. Where that is not required, the page still says you may wish to get it, and it points you to the provincial or territorial consumer affairs office for the local lending rules. This article does not restate those provincial rules, because they are not on the FCAC page.</p>
    <p>If you pay the loan off early you may need to pay a fee. The term for repayment depends on the agreement. Ask what that fee is before you sign, in dollars, not as "standard."</p>

    <h2 id="repay">When does a reverse mortgage have to be repaid?</h2>
    <p>You need to repay the balance when you sell your home, when you move out, when the last borrower dies, or when you default, on the <a href="${FCAC}">FCAC page</a>. You and your estate usually have a limited time to pay. Lenders set their own timing and their own consequences if that time is missed. The page does not print a number of days that applies to every contract. "Not published" is the right description of a universal deadline. Ask the lender for the timing in writing.</p>
    <p>You do not need to make regular payments along the way. The lender usually allows payments up to a maximum amount, and you usually have the option to repay principal and interest in full at any time. An early payoff may still carry a fee, as the cost section says.</p>
    <p>Default is not only a missed bill, because there is no regular bill. The page says you may default by using the money for anything illegal, by being dishonest in the application, by letting the home fall into disrepair that would lower its value, or by not following a condition in the contract. Each lender may add its own criteria. The consequence the page names is serious: it may include foreclosure. A loan that felt like spending money is still a debt with the house behind it.</p>
    <p>The estate point is the one families skip. The page's own list of cons says the estate may need to repay the reverse mortgage and the interest within a set period after death, that settling an estate can take longer than that period, and that there may be less left for children or other beneficiaries. The equity that remains is the sale price minus this growing debt, not the sale price alone. How a house is passed, and what tax and probate do to the rest of the estate, is <a href="/blog/estate-planning-wills-poa/">wills and powers of attorney</a>. This page does not restate probate fees.</p>

    <h2 id="oas">Does the money affect OAS or the GIS?</h2>
    <p>The <a href="${FCAC}">FCAC page</a> says the money does not affect the Old Age Security or Guaranteed Income Supplement benefits you may be getting, and that you do not pay tax on the money you borrow. Both sentences appear twice in spirit: once in the description of the loan, and again in the list of pros. That is the official statement this article will use. It is FCAC's statement. It is not a sentence this article is attributing to a Canada Revenue Agency line guide or to an Employment and Social Development Canada income list, because those pages were not the source of the wording.</p>
    <p>What the sentence does not do is freeze every other benefit test. If you use the borrowed money in a way that creates taxable income later, that later income is a different amount. Interest you earn by parking the lump sum in a savings account is not the loan itself. A withdrawal from an RRSP is not the loan itself. Those amounts can change a benefit that looks at income. The loan proceeds, on FCAC's words, are the part that does not. How OAS recovery and the GIS read the income they do count is <a href="/blog/oas-gis-clawback-canada/">OAS clawback and the GIS</a> and <a href="/blog/oas-gis-income-stacking-canada/">how OAS and GIS stack</a>. This page does not reprint their thresholds.</p>
    <p>FCAC also lists, as a pro, that you still own the home and that you may have options for when and how you receive the money. The cons on the same list are the higher rate, the falling equity as interest accumulates, the estate repayment clock, and a smaller amount left for beneficiaries. Read both columns before you treat the OAS sentence as the whole decision.</p>

    <h2 id="lenders">Which lenders does FCAC name?</h2>
    <p>Many financial institutions offer reverse mortgages in Canada, on the <a href="${FCAC}">FCAC page</a>. The page says you may be able to get one from federally regulated financial institutions, and it names HomeEquity Bank and Equitable bank in that group. It also names provincially regulated financial institutions and mortgage brokers. Those are the names on the page. This article does not add a brand the page does not name, and it does not quote a rate, a fee schedule or an age grid from any lender's own site. A rate on a lender page would be that lender's term on the day it was read, not a market rate, and it is not here.</p>
    <p>The protection you get depends on who regulates the firm. The page says that when you deal with a federally regulated institution, such as a bank, some protections are part of Canada's Financial Consumer Protection Framework, and that you may not have the same protections with a provincially regulated institution. A mortgage broker is a third door. Ask who holds the loan after closing, and which regulator you would complain to. The page points readers to its own explanation of protections for bank customers. This article stops at the names and that distinction.</p>

    <h2 id="compare">How does it compare with a HELOC, selling, or a tax deferral?</h2>
    <p>They solve different problems, and only two of them are loans against the house. The <a href="${FCAC}">FCAC reverse-mortgage page</a> tells you to compare selling and buying a smaller home, renting, moving into assisted living or another type of housing, and getting another loan such as a line of credit, a mortgage or a personal loan. The <a href="${HELOC}">FCAC home equity line of credit page</a> says a HELOC is one of those other products, and that reverse mortgages are different from HELOCs.</p>
    <p>On the HELOC page, you may borrow up to 65% of the value of your home. You pay interest only on the amount you borrow. You repay by regular payments, which may be interest only or part of the principal plus interest. Most HELOCs have a variable rate, typically based on the lender's prime, and the lender may change the rate at any time. The page's own illustration says a rate may be prime plus 1%, and that if prime were 5.85% the HELOC rate would be 6.85%. That illustration is FCAC's arithmetic, not a rate posted by a bank. If you sell, you must pay the HELOC back. If you only pay the interest, you do not pay the loan off. A bank HELOC also requires a stress test: you have to show you can afford payments at a qualifying rate. The page says interest rates on a HELOC are often lower than unsecured loans and credit cards. It also says the reverse-mortgage rate is usually higher than a HELOC rate. Put those two sentences together and the price of "no monthly payment" is a higher rate that is added to the debt.</p>
    <p>Selling is the option that turns equity into cash you own, after the costs of the move. FCAC does not print those costs. The worked version of commissions, land transfer tax and a smaller purchase is <a href="/blog/housing-decisions-retirement/">housing decisions in retirement</a>. Whether a dollar is better used to pay a mortgage down than to invest it is <a href="/blog/mortgage-prepayment-vs-investing-canada/">prepaying a mortgage versus investing</a>. Neither of those pages is a reverse mortgage.</p>
    <p>Ontario's property-tax relief is smaller and more specific than either loan. <a href="${ACT}">Section 319 of the Municipal Act, 2001</a> is headed "Tax deferrals, relief of financial hardship." Subsection 319(1) says that, for the purposes of relieving financial hardship, a municipality other than a lower-tier municipality may pass a by-law providing for deferrals or cancellation of, or other relief in respect of, all or part of a tax increase for 1998 and subsequent years on property in the residential property class, for persons assessed as owners who are, or whose spouses are, low-income seniors as defined in the by-law, or low-income persons with disabilities as defined in the by-law. Subsection 319(2) says such a municipality shall pass a by-law under subsection (1). The statute does not print a provincial income cutoff or a provincial dollar amount of relief. The definition of low income is in the municipal by-law. The relief is aimed at a tax increase, not automatically at the entire tax bill.</p>
    <p>If the by-law defers the increase, subsection 319(9) says interest may be charged on taxes for taxation years before 2001 that are deferred, at a rate not exceeding the market rate the municipality determines, but that no such interest may be charged for the 2001 or subsequent taxation years. Subsection 319(8) says a tax certificate for a property with deferred taxes shall show the deferred taxes and any accrued interest. The part-payment rule in that section says a part payment of deferred taxes and interest is credited to the interest first. An upper-tier by-law also applies to the lower-tier and school portions of the increase, under subsection 319(5). This is a pause or a forgiveness of a tax increase under a local by-law. It does not deposit spending money, and it is not the FCAC reverse mortgage.</p>
    <p>British Columbia's property tax deferment program is a separate loan, on the <a href="${BC}">province's program page</a>, last updated April 17, 2026. When you are approved, that page says the Ministry of Finance pays the current-year property taxes after the tax due date and places a restrictive lien on the property. For property tax deferred for 2025 and previous tax years, it says simple interest is charged. For 2026 and subsequent tax years, it says compound interest is charged, starting on the date the taxes are due or the date you applied, whichever is later. The program page does not print the interest-rate percentage.</p>
    <p>The <a href="${BC_ELIG}">eligibility page</a>, last updated March 20, 2026, says you may defer if you qualify for the regular program or the families-with-children program, and that you must also meet that page's property and equity tests. For the regular program, you must be 55 or older during the current year, a surviving spouse of any age, or a person with disabilities. The same page also requires you to be a Canadian citizen or a permanent resident, a registered owner, and to have lived in B.C. for at least one year before applying. Regular-program equity must be at least 25% of the property's assessed value, which the page explains as all charges on the property plus the taxes you defer totalling no more than 75% of the BC Assessment value in the year you apply. The families-with-children program on that page uses a 15% equity minimum, explained as no more than 85% of assessed value. This article does not state an interest rate, because neither of these two pages prints one.</p>

    <table>
        <caption>Reverse mortgage, HELOC, selling, and Ontario tax-increase relief. Official cells are from the linked page. The last column is section 319, not a city by-law.</caption>
        <thead>
            <tr>
                <th>Question</th>
                <th>Reverse mortgage</th>
                <th>HELOC</th>
                <th>Sell and move</th>
                <th>Ontario tax-increase relief</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>What the page says you can take</td>
                <td>Usually up to 55% of current value, on the <a href="${FCAC}">FCAC reverse-mortgage page</a></td>
                <td>Up to 65% of the home's value, on the <a href="${HELOC}">FCAC HELOC page</a></td>
                <td>Whatever is left after selling costs. FCAC does not print those costs</td>
                <td>All or part of a tax increase, not a cheque, under <a href="${ACT}">section 319</a></td>
            </tr>
            <tr>
                <td>Payments while you stay</td>
                <td>No regular payments are required. Interest is added to the balance</td>
                <td>Regular payments. Interest only, or interest plus principal</td>
                <td>None on the old house, because you sold it</td>
                <td>The deferred increase is not a monthly loan payment. The rest of the bill is still due</td>
            </tr>
            <tr>
                <td>When it ends</td>
                <td>Sale, moving out, death of the last borrower, or default</td>
                <td>You must pay it back if you sell. It also ends when you pay it off</td>
                <td>At the sale</td>
                <td>The by-law sets the relief. The statute does not print one provincial end date</td>
            </tr>
            <tr>
                <td>Rate this article will quote</td>
                <td>Not published as a market rate on the FCAC page</td>
                <td>FCAC's illustration only: prime plus 1%, and 6.85% if prime were 5.85%</td>
                <td>Not a loan</td>
                <td>No interest on deferred taxes for 2001 and later years, under subsection 319(9)</td>
            </tr>
        </tbody>
    </table>

    <h2 id="example">What does a labelled compounding example show?</h2>
    <p class="did-you-know" data-info-gain>Example: $100,000 borrowed, with interest added once a year at an example rate of 7%, is $140,255.17 after five years and $196,715.14 after ten years, using 100000 times 1.07 to the power of the year, rounded to the cent. The FCAC page says the lender adds interest to the balance. It does not print this rate or this frequency.</p>
    <p>The point of the table is the shape of the debt, not a prediction. Each balance is the closed form, 100000 multiplied by 1.07 raised to the year, then rounded to the cent. It is not a chain that rounds every year and then compounds the rounded cent. A contract that compounds monthly, or that charges a rate other than 7%, will not match these cells. Fees added to the balance would make it larger still. No fee is included, because the <a href="${FCAC}">FCAC page</a> does not print a dollar fee that belongs in the example.</p>
    <table>
        <caption>Example balances only. Starting amount $100,000. Example rate 7%, added once a year. Not a lender quote.</caption>
        <thead>
            <tr>
                <th>Year</th>
                <th>Example balance</th>
            </tr>
        </thead>
        <tbody>
            <tr class="example-box"><td>Example year 1</td><td>$107,000.00</td></tr>
            <tr class="example-box"><td>Example year 2</td><td>$114,490.00</td></tr>
            <tr class="example-box"><td>Example year 3</td><td>$122,504.30</td></tr>
            <tr class="example-box"><td>Example year 4</td><td>$131,079.60</td></tr>
            <tr class="example-box"><td>Example year 5</td><td>$140,255.17</td></tr>
            <tr class="example-box"><td>Example year 6</td><td>$150,073.04</td></tr>
            <tr class="example-box"><td>Example year 7</td><td>$160,578.15</td></tr>
            <tr class="example-box"><td>Example year 8</td><td>$171,818.62</td></tr>
            <tr class="example-box"><td>Example year 9</td><td>$183,845.92</td></tr>
            <tr class="example-box"><td>Example year 10</td><td>$196,715.14</td></tr>
        </tbody>
    </table>
    <p>Read the tenth-year cell against the house, not against the starting example amount. If the home's value does not rise as fast as this example balance, the equity left for a sale or an estate is thinner than the day you borrowed. FCAC says that directly: the equity you hold may go down as you accumulate interest. The example is only the arithmetic of one labelled rate. It is not a forecast of your house price.</p>
    <p>A HELOC at the same labelled rate would not grow this way if you paid the interest every month, because the interest would leave your bank account instead of joining the debt. You would feel the rate each year as cash out the door. The reverse mortgage hides that cash cost and presents it later, as a larger payoff. Which one is heavier depends on whether you can make the monthly payment. The <a href="${HELOC}">HELOC page</a> says that if rates rise you may have trouble repaying, especially after large withdrawals. The reverse-mortgage page says you do not have to make regular payments, and the debt grows instead. Those are the two bills. Neither page tells you which to sign.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Do you have to be 55?</h3>
    <p>The <a href="${FCAC}">FCAC page</a> says a reverse mortgage is usually for homeowners aged 55 or older. "Usually" is the word on the page. It is not a statute this article is quoting, and the page does not print an exception list. The people on title matter too: the maximum depends on your age and on the age of the other individuals registered on title.</p>
    <h3>Is 55% guaranteed?</h3>
    <p>No. You may usually borrow up to 55% of current value. Age, the other people on title, the home's condition, type and appraised value, and the lender all change the maximum. The page does not print a schedule that turns those facts into a percentage.</p>
    <h3>Can you keep a HELOC as well?</h3>
    <p>The FCAC page says a reverse mortgage may limit other financing secured by the home, and that you may not be able to take a HELOC or a similar product at the same time. You may also need to pay off and close loans already secured by the home. The lender may let the reverse mortgage do that payoff.</p>
    <h3>Will the CRA tax the amount you borrow?</h3>
    <p>FCAC says you do not pay tax on the money you borrow. This article does not upgrade that sentence into a line number on a tax return. If the borrowed money later earns interest, or if you use it in a way that creates taxable income, that later income is a separate amount.</p>
    <h3>Does Ontario defer the whole property-tax bill?</h3>
    <p>Section 319 is about all or part of a tax increase for low-income seniors and low-income persons with disabilities, as the municipal by-law defines those terms. It is not, on the words of the section, an automatic deferral of every dollar of property tax. The form can be a deferral, a cancellation or other relief. For 2001 and later years, the section says no interest may be charged on the deferred taxes.</p>
    <h3>What if you move into a care home?</h3>
    <p>Moving out is one of the four repayment events on the FCAC page, along with a sale, the death of the last borrower, and default. The page does not print a special rule for a care home. Ask the lender what "move out" means in the contract, including a stay that is meant to be temporary.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC}">Financial Consumer Agency of Canada: Reverse mortgages</a>, reviewed December 5, 2026. Page date line 2025-10-15.</li>
        <li><a href="${HELOC}">Financial Consumer Agency of Canada: Home equity lines of credit</a>, reviewed December 5, 2026. Page date line 2025-10-15.</li>
        <li><a href="${ACT}">Ontario e-Laws: Municipal Act, 2001, section 319, tax deferrals and relief of financial hardship</a>, reviewed December 5, 2026. Consolidation period November 15, 2026 to the e-Laws currency date November 27, 2026. Last amendment cited on the page: 2026, c. 8, Sched. 6.</li>
        <li><a href="${BC}">Government of British Columbia: Property tax deferment program</a>, reviewed December 5, 2026. Page last-updated line April 17, 2026.</li>
        <li><a href="${BC_ELIG}">Government of British Columbia: Property tax deferment program eligibility</a>, reviewed December 5, 2026. Page last-updated line March 20, 2026.</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/housing-decisions-retirement/">Downsize, rent or stay: housing decisions in retirement</a></li>
        <li><a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies and the CRA interest test</a></li>
        <li><a href="/blog/refinance-mortgage-debt-consolidation-canada/">Refinance a mortgage to consolidate debt: the 80% limit</a></li>
        <li><a href="/blog/smith-maneuver-canada-steps-risks/">The Smith Manoeuvre: steps and risks</a></li>
        <li><a href="/blog/mortgage-prepayment-vs-investing-canada/">Paying the mortgage down versus investing</a></li>
        <li><a href="/blog/oas-gis-clawback-canada/">OAS clawback and the GIS</a></li>
        <li><a href="/blog/oas-gis-income-stacking-canada/">How OAS and GIS read household income</a></li>
        <li><a href="/blog/how-much-money-retire-canada/">How much money you need to retire</a></li>
        <li><a href="/blog/estate-planning-wills-poa/">Wills and powers of attorney</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The house is one retirement asset. The income plan is the rest.</strong></p>
        <p>The Canadian Retirement Guide covers housing choices, when to start CPP and OAS, and the order to draw accounts. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">See the Retirement Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/housing-decisions-retirement/">Housing decisions in retirement</a> &middot; <a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies and interest deductibility</a> &middot; <a href="/blog/refinance-mortgage-debt-consolidation-canada/">Refinance a mortgage to consolidate debt: the 80% limit</a> &middot; <a href="/blog/oas-gis-clawback-canada/">OAS clawback and the GIS</a> &middot; <a href="/blog/retirement-withdrawal-strategy/">Which account to draw first in retirement</a> &middot; <a href="/blog/downsizing-home-retirement-canada/">Downsizing instead of borrowing: tax, OAS, and the next home</a></p>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const reverseMortgageCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'retirement-planning',
  slug: 'reverse-mortgage-canada',
  title: 'Reverse Mortgages in Canada: How They Work and What They Cost',
  excerpt:
    'A Canadian reverse mortgage is usually for homeowners aged 55 or older. FCAC says you may borrow up to 55% of the home, with no regular payments required, and the interest is added to the balance.',
  content,
});
