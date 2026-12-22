import { batchFooter, batchPost } from './types';

const D = '2026-12-10';
const HUB = '/category/real-estate/selling-downsizing/';
const RECO_CONTRACT = 'https://www.reco.on.ca/consumers/things-you-need-to-know/signing-a-contract-with-a-real-estate-brokerage/';
const RECO_ASK = 'https://www.reco.on.ca/consumers/information-for-sellers/how-do-i-choose-a-real-estate-agent-as-a-seller/';
const RECO_62 = 'https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-6-2-remuneration-clause-in-an-agreement-of-purchase-and-sale/';
const TRESA = 'https://www.ontario.ca/laws/statute/02r30';
const GST = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate.html';
const SUPPLY = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-type-supply.html';
const PLACE = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-place-supply.html';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html';
const PRE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/principal-residence-other-real-estate.html';
const DEFS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/definitions-capital-gains.html';
const FLIP = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/federal-government-budgets/residential-property-flipping-rule.html';
const MOVE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21900-moving-expenses.html';
const T2091 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2091ind.html';
const ONT = 'https://www.ontario.ca/document/land-transfer-tax/calculating-land-transfer-tax';
const BCFSA = 'https://www.bcfsa.ca/public-resources/real-estate';
const OACIQ = 'https://www.oaciq.com/en/';

const disclaimer = `General education, not tax, legal, or lending advice. Commission rules are from section 36 of Ontario's Trust in Real Estate Services Act, 2002, and from Real Estate Council of Ontario pages on representation agreements, choosing an agent, and remuneration clauses, read on December 10, 2026. British Columbia's regulator hub and Quebec's regulator home page were read on December 10, 2026, and neither printed a commission amount or formula. A consumers path on Alberta's regulator site returned a page-not-found title the same day. This article does not state commission rules for those provinces. GST/HST rates, the exempt status of a sale of housing last used as a residence, and the place-of-supply rule for a service in relation to real property are from Canada Revenue Agency pages read on December 10, 2026. The prepayment charge, including when you sell, is from the Financial Consumer Agency of Canada, read the same day. The principal residence reporting rule for a 2025 sale, the denial of a loss on a home, and the definition of outlays and expenses are from CRA pages read the same day. The 365-day flipped-property rule is from the CRA flipping-rule page, read the same day. Moving-expense tests are from the CRA line 21900 page, read the same day. The $800,000 sale price, the 5 percent commission, the legal bill, the prepayment charge, the administration fee, and the mortgage balance in the table are a labelled illustration, not a listing, a quote, or a national average. Ontario land transfer tax bands are cited only to say the tax is on the purchase. Confirm the agreement, the invoice, and the lender's penalty with the brokerage, the lawyer, and the lender.`;

const content = `<div class="container">

    <div class="hook">
        The cheque on closing day is the sale price minus a stack of charges that are easy to mix up. <span class="highlight">Some are a price you agree, some are tax on that price, and some are a penalty in the mortgage contract.</span> This page, in the <a href="${HUB}">selling, moving, and downsizing</a> hub, is the seller's side of that stack, line by line.
    </div>

    <p>There is no national fee schedule for selling a house in Canada. In Ontario the brokerage is paid an agreed amount, a percentage, or both, and that price is written into the representation agreement. GST/HST is not charged on a sale of housing last used as a residence. A taxable service for a property in Ontario is charged at 13 percent HST. Paying off a closed mortgage because you sold can add a prepayment penalty.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>No page read for this article prints an average Canadian commission. Ontario's statute requires an agreed amount, a percentage, or both, and it forbids a fee based on the gap between the list price and the sale price.</li>
            <li>A sale of housing that was last used by an individual as a residence is a GST/HST-exempt supply. A service in relation to real property is taxed where the property sits. Ontario's HST rate is 13 percent.</li>
            <li>The Financial Consumer Agency of Canada says a prepayment penalty can apply when you pay the mortgage off because you sold, usually the higher of three months' interest and an interest rate differential. An open mortgage does not carry that penalty. A lender may also charge an administration fee. No national dollar amount for that fee is printed on the page.</li>
            <li>Legal bills, discharge paperwork, and property-tax adjustments are real closing lines. A national tariff for them is not published on the regulator and CRA pages read today, so the illustration below labels those dollars as assumptions.</li>
            <li>Outlays such as commission and legal fees reduce the capital gain. They do not reduce your other income. A loss on a personal-use home is not allowed. If the gain is already fully exempt, those costs do not create a refund unless a separate rule, such as an eligible work move, applies.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#agree">The agreed commission</a></li>
            <li><a href="#gst">GST/HST on the sale and the service</a></li>
            <li><a href="#penalty">The mortgage penalty</a></li>
            <li><a href="#other">Lines with no national tariff</a></li>
            <li><a href="#tax">Tax on the gain</a></li>
            <li><a href="#move">When costs are moving expenses</a></li>
            <li><a href="#worked">A worked net figure</a></li>
            <li><a href="#list">A seller checklist</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="agree">What do you actually agree to pay the brokerage?</h2>
    <p>Whatever the written agreement says: a fixed dollar amount, a percentage of the sale price, or both. Section 36 of Ontario's <a href="${TRESA}">Trust in Real Estate Services Act, 2002</a> says all remuneration payable to a brokerage for a trade in real estate shall be an agreed amount or a percentage of the sale price or rental price, or a combination of both. If it is a percentage, it does not have to be a single fixed percentage. It may be a series of percentages that decrease at specified amounts as the price increases. The same section says a registrant must not request or keep remuneration based on the difference between the list price and the actual sale price.</p>
    <p>The Real Estate Council of Ontario's page on <a href="${RECO_CONTRACT}">signing a contract with a brokerage</a> says the same thing in the agreement the seller signs. You can agree to pay a fixed dollar amount, a percentage of the sale price, or a combination. The representation agreement cannot specify an amount based on the difference between the listing price and what the property sells for. For a seller, the agreement needs to show the amount you agree to pay your own brokerage, or how that amount is calculated, and the amount, if any, you agree to pay to compensate the buyer for the buyer's brokerage fees. It also has to show how those amounts change if you consent to multiple representation. RECO's page on <a href="${RECO_ASK}">choosing an agent as a seller</a> says commissions and fees vary between brokerages and may depend on the services you want, and it tells you to understand what will be provided and what it will cost, and to review the contract before you sign. None of those pages prints a typical percentage. This article does not invent one.</p>
    <p>Section 33 of the same Act says that, unless the seller agrees in writing, a brokerage cannot claim remuneration from the seller while another brokerage's listing agreement is still unexpired and the brokerage knows it. Section 31(2) says a broker or salesperson shall not accept remuneration for trading from anyone except the employing brokerage, unless the regulations provide otherwise. RECO's <a href="${RECO_62}">bulletin on a remuneration clause</a> covers the other document: a clause in the purchase agreement in which the seller compensates the buyer for some or all of the buyer's brokerage fees. The buyer remains responsible under the buyer agreement. The clause has to name the amount, whether tax is included, when it is due, who pays, and who receives the money. The bulletin says this is not a cash-back clause, and that a brokerage must not sign with a self-represented seller merely to charge for assistance.</p>
    <p>A holdover clause can keep a fee alive after the agreement expires. RECO's contract page says there is no set length for a holdover. Its own illustration is a 30-day holdover: if you sell during that period, in the circumstances the clause describes, you might still owe the brokerage commission. Read the number of days on your form. Thirty days is RECO's illustration of the idea, not a cap.</p>
    <p>The <a href="${BCFSA}">British Columbia Financial Services Authority real estate hub</a>, opened for this article, is a directory of buying and selling guides. It does not print a commission rule. A consumers path on Alberta's real-estate regulator site returned a page-not-found title, so no Alberta commission rule was read from it. <a href="${OACIQ}">Quebec's regulator home page</a> loaded. It describes the OACIQ's role under the Real Estate Brokerage Act and does not print a commission amount or formula. This page therefore does not describe commission disclosure in those provinces. A seller there should read that province's statute and regulator before treating Ontario's section 36 as local law. The point that does travel, because no primary page read today prints it, is that there is no national average commission to drop into a budget. The <a href="/blog/housing-decisions-retirement/">retirement housing decision guide</a> is about whether to move. This page is the seller's bill.</p>

    <h2 id="gst">Is GST or HST charged on the house, or on the commission?</h2>
    <p>On a taxable service, at the rate for the place of supply. Not on the sale price of a home that was last used as someone's residence. The CRA's <a href="${SUPPLY}">type-of-supply page</a> says most property and services supplied in Canada are taxable, and its examples list "a sale of housing that was last used by an individual as a place of residence" as exempt. The same examples list accounting services as taxable. The rows that loaded do not name a real estate commission as its own line. The page says a supply may be taxable, zero-rated, or exempt, and that most property and services are taxable. A listing and selling service is not the exempt house sale. It is a service.</p>
    <p>The rate follows the property when the service relates to real property. The CRA's <a href="${PLACE}">place-of-supply page</a> says the ordinary service rules do not apply to a service in relation to real property. If the real property in Canada is entirely in one province, that province is the place of supply. The page's own example is a Quebec company painting a warehouse in Ontario: the place of supply is Ontario, and the Ontario HST rate applies. This article treats a commission for a house that sits entirely in Ontario the same way, and the illustration applies Ontario's rate to that commission. A legal bill for the closing is a different engagement. The same place-of-supply page uses a different rule for a lawyer's work on a lawsuit, so this illustration does not split a legal bill into a fee plus a tax rate. The legal line below is one assumed all-in number.</p>
    <p>The rates themselves are on the CRA's <a href="${GST}">charge-and-collect page</a>, in the GST/HST and PST table. Ontario's GST/HST column is 13 percent and its PST column is marked not applicable. Nova Scotia is 14 percent HST. The page says that on April 1, 2025 Nova Scotia decreased the provincial portion of the HST to 9 percent, which produced that 14 percent HST. New Brunswick, Newfoundland and Labrador, and Prince Edward Island are 15 percent HST. Alberta, British Columbia, Manitoba, the Northwest Territories, Nunavut, Quebec, Saskatchewan, and Yukon are 5 percent GST. On that same table, Quebec's PST column is 9.975 percent, British Columbia's and Manitoba's are 7 percent, Saskatchewan's is 6 percent, and Alberta, the three territories, and Yukon show 0 percent. The page tells you to go to the province for PST. It does not say that a real estate commission bears each of those PST rates. The illustration is an Ontario house, so it uses 13 percent and does not add a separate provincial sales tax.</p>
    <div class="table-wrapper">
        <table>
            <caption>GST/HST column on the CRA charge-and-collect table. PST is a separate column on that page.</caption>
            <thead><tr><th>Place</th><th>GST/HST column</th></tr></thead>
            <tbody>
                <tr><td>Ontario</td><td>13 percent</td></tr>
                <tr><td>Nova Scotia, on or after April 1, 2025</td><td>14 percent</td></tr>
                <tr><td>New Brunswick, Newfoundland and Labrador, Prince Edward Island</td><td>15 percent</td></tr>
                <tr><td>Alberta, British Columbia, Manitoba, Northwest Territories, Nunavut, Quebec, Saskatchewan, Yukon</td><td>5 percent GST</td></tr>
            </tbody>
        </table>
    </div>
    <p>The invoice has to show the rate. The charge-and-collect page says a supplier must let the customer know whether GST/HST is being applied and whether it is included in the price or added on top, and it must show the rate and the tax either as a separate line or with a clear statement that the total includes the tax. If HST applies, the invoice shows the total HST rate, not a federal part and a provincial part. When you are adding the commission to a proceeds estimate, read whether the percentage in the listing agreement is before tax. Five percent plus 13 percent tax on that five percent is not the same cash as five percent tax-included.</p>

    <h2 id="penalty">What mortgage charge appears because you sold?</h2>
    <p>Often a prepayment penalty, if a closed mortgage is paid off before the term ends. The Financial Consumer Agency of Canada's <a href="${FCAC}">prepayment-penalties page</a> says a lender may charge that fee if you pay more than the privilege allows, break the contract, transfer the mortgage, or pay the entire mortgage back before the end of the term, including when you sell your home. The lender may call it a prepayment charge or a breakage cost. If the mortgage is open, the same page says you can prepay or pay it off without that penalty.</p>
    <p>On a closed term the charge is usually the higher of an amount equal to three months' interest on what you still owe and an interest rate differential. The page says the lender will usually use the differential when your contract rate is higher than the current rate and you signed less than five years ago. How the differential is built depends on the contract: posted rates, a discounted rate, and the months left in the term all show up in the description. Federally regulated institutions such as banks have a penalty calculator on their own sites. FCAC also says you may have to pay an administration fee. It does not print a national dollar amount for that fee. The method, and why a discount off a posted rate can dominate the charge, is the <a href="/blog/mortgage-prepayment-penalty-ird-canada/">IRD penalty guide</a>. This page does not recompute a lender's formula. The dollar in the illustration is an assumption you replace with the lender's figure.</p>
    <p>Three ways the page offers to make the charge smaller are relevant on a sale. Use any prepayment privilege before the payout, because a later penalty is calculated on a lower balance, although some lenders restrict a prepayment close to the day you break the contract. Ask whether the mortgage can be ported to the next house, which means taking the existing rate and terms with you instead of breaking the contract. If the term is about to end, a payout at maturity is the case the page describes as a lump-sum payment without that penalty. None of those is automatic on a sale. The statement of mortgage has to say which one the lender will actually do.</p>

    <h2 id="other">Which closing lines have no published national amount?</h2>
    <p>The lawyer's or notary's bill, the lender's discharge or administration fee, and the property-tax adjustment. No CRA, FCAC, or Ontario regulator page read for this article prints a standard legal fee for a house sale, and FCAC does not print a standard administration fee. Those amounts are whatever the invoice and the mortgage contract say. In the illustration they are labelled assumptions so the arithmetic can be checked. They are not a quote.</p>
    <p>Property tax is usually a proration, not a new tax created by the sale. The lawyer's statement of adjustments gives the buyer credit or gives you credit for the part of the year's tax that belongs to the other side of the closing date. The dollar moves with the tax bill and the day you close. It is not published as a flat seller fee, so it is left out of the illustration rather than replaced with a guess. Land transfer tax, or a province's property transfer tax, is a tax on the purchase. Ontario's <a href="${ONT}">calculating page</a> sets the bands for an agreement of purchase and sale entered into after November 14, 2016, with registration on or after January 1, 2017. That tax is the buyer's line. It is not subtracted again on the seller's statement except as an adjustment the contract specifically creates. The provincial comparison, including cities that add a municipal tax, is the <a href="/blog/land-transfer-tax-closing-costs-canada/">closing-cost and land transfer tax guide</a>, and the Ontario bands in more detail are the <a href="/blog/land-transfer-tax-ontario/">Ontario land transfer tax guide</a>.</p>
    <p>A condominium status certificate, an estoppel, or a similar form has a fee set by the province or the corporation. This article does not quote one, because the fee schedule was not the page opened today. Ask the corporation for the current form fee and put that invoice on the checklist as its own line.</p>

    <h2 id="tax">Do you pay income tax on the gain?</h2>
    <p>Not on the gain if the property was solely your principal residence for every year you owned it. You still report the sale. The CRA's <a href="${PRE}">principal residence page</a> says that when you sell your home, or are considered to have sold it, you may realize a capital gain, and that you do not have to pay tax on the gain if the property was solely your principal residence for every year you owned it. If it was not your principal residence for some of those years, the exemption may cover only part of the gain. The same page says that if you sold, or were considered to have sold, property in 2025 that was at any time your principal residence, you report the sale on Schedule 3 and on <a href="${T2091}">Form T2091(IND)</a>. The designation formula, the one-home-per-family rule, and a partial rental use are the <a href="/blog/principal-residence-exemption-canada/">principal residence exemption guide</a>. This page does not redo that formula.</p>
    <p>Selling costs change the gain, and then they stop. The CRA's <a href="${DEFS}">capital-gains definitions</a> say outlays and expenses are amounts you incurred to sell a capital property. You deduct them from proceeds when you calculate the gain or loss. You cannot reduce your other income by claiming those outlays. The list includes fixing-up expenses, finders' fees, commissions, brokers' fees, surveyors' fees, legal fees, transfer taxes, and advertising. The principal residence page says a home is personal-use property, so a loss on the sale is not allowed. Put those two sentences together and the practical result is blunt. Commission and the lawyer's bill shrink the gain. If the exemption already brings the taxable gain to zero, shrinking it further does not produce a capital loss you can use against salary or investment income.</p>
    <p>A short ownership is a different tax. The CRA's <a href="${FLIP}">residential property flipping rule</a> says that for 2023 and later years, profit on flipped property is fully taxable as business income. It does not qualify for the 50 percent capital-gains inclusion or the principal residence exemption. Flipped property is a housing unit in Canada that you owned for less than 365 consecutive days before the disposition, unless the sale is because of a listed life event. If the deeming rule does not apply, it is still a question of fact whether the profit is business income or a capital gain. The life events and the reporting lines are the <a href="/blog/property-flipping-rule-canada/">flipping-rule guide</a>. A sale of a rental, with recapture and a possible terminal loss, is the <a href="/blog/selling-rental-property-tax-canada/">rental-sale guide</a>, not this one.</p>

    <h2 id="move">When can those same costs be claimed as moving expenses?</h2>
    <p>Only when the move is an eligible relocation for work, a business, or full-time post-secondary study. For a work move, the deduction is taken against income from that new work or business, not against investment income. The CRA's <a href="${MOVE}">line 21900 page</a> says you can deduct eligible moving expenses if you moved to a new home to work, to run a business, or to study full-time at a post-secondary school. The new home must be at least 40 kilometres closer, by the shortest public route, to the new work or school. The page's list of the cost of selling the old home includes advertising, notary or legal fees, real estate commission, and a mortgage penalty paid because the mortgage is paid off before maturity. If you or your spouse sold the old home because of the move, the cost of buying the new home can include legal or notary fees and taxes, other than GST/HST, for the transfer or registration of title.</p>
    <p>The same page says you cannot deduct moving expenses from other kinds of income, such as investment income or Employment Insurance, even if you received that income at the new location. It also says the expenses are not allowable when the new home is not at least 40 kilometres closer to the new work. A retirement downsize with no new job and no new school fails that test on the page as it is written. The dollars then stay on the capital-gain calculation above, or they are simply a cost of the move with no deduction. The distance test and the form are the <a href="/blog/moving-expenses-deduction-canada/">moving-expenses guide</a>.</p>

    <h2 id="worked">What cash is left in a labelled Ontario sale?</h2>
    <p>In the illustration below, $502,650 after the mortgage is paid out. That figure is arithmetic on stated assumptions. It is not a market result, and the 5 percent commission is not a published average.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an Ontario illustration sale at $800,000, with a stated 5 percent commission assumption rather than a published average, Ontario HST of 13 percent on that commission ($5,200), and labelled assumptions for the legal bill ($2,200), the prepayment charge ($9,600), the administration fee ($350), and a $240,000 mortgage, leaves $502,650 after the mortgage is paid out.</p>
    <div class="example-calculation">
        <p>Illustration assumptions, so the subtraction can be checked. The house is in Ontario and not in a city that adds its own purchase tax to the seller's side. It was the seller's principal residence for every year of ownership, and it was owned for much longer than 365 consecutive days, so the flipping rule is not applied and the income-tax line on the gain is treated as zero. The commission is assumed at 5 percent of $800,000, which is $40,000, before HST. HST is 13 percent of that $40,000, which is $5,200, using the Ontario rate on the CRA table. The legal bill is assumed at $2,200 all-in, with no separate tax split. The prepayment charge is assumed at $9,600, which is not a lender's calculation and is not the example on the FCAC page. The administration fee is assumed at $350, because FCAC says a fee of that kind may be charged and does not print the amount. The mortgage balance assumed to be paid out is $240,000. Property-tax proration is left at zero in the table. No land transfer tax is charged to this seller.</p>
        <div class="table-wrapper">
            <table>
                <caption>Illustration only. An Ontario resale with assumed charges, not a quote.</caption>
                <thead><tr><th>Line</th><th>Amount</th><th>Where the number comes from</th></tr></thead>
                <tbody>
                    <tr><td>Sale price</td><td>$800,000</td><td>Assumption</td></tr>
                    <tr><td>Commission at 5 percent</td><td>$40,000</td><td>Assumption, not an average</td></tr>
                    <tr><td>HST at 13 percent on the commission</td><td>$5,200</td><td>Ontario rate from the CRA table, applied to the assumed commission</td></tr>
                    <tr><td>Legal bill, all-in</td><td>$2,200</td><td>Assumption</td></tr>
                    <tr><td>Prepayment charge</td><td>$9,600</td><td>Assumption. Replace it with the lender's figure</td></tr>
                    <tr><td>Administration fee</td><td>$350</td><td>Assumption</td></tr>
                    <tr><td>Charges before the mortgage payout</td><td>$57,350</td><td>$40,000 plus $5,200 plus $2,200 plus $9,600 plus $350</td></tr>
                    <tr><td>Price minus those charges</td><td>$742,650</td><td>$800,000 minus $57,350</td></tr>
                    <tr><td>Mortgage balance paid out</td><td>$240,000</td><td>Assumption</td></tr>
                    <tr><td>Cash after the mortgage</td><td>$502,650</td><td>$742,650 minus $240,000</td></tr>
                    <tr><td>Income tax on the gain in this illustration</td><td>$0</td><td>Fully exempt principal residence, as labelled. Not a calculation of a partial exemption</td></tr>
                </tbody>
            </table>
        </div>
    </div>
    <p>Change any assumption and the cash changes by the same dollar. A commission of a different percentage, a penalty the lender actually quotes, or a mortgage balance that is not $240,000, belongs in your column, not in this one. If part of the gain is taxable, the tax is computed on the gain after outlays, using the inclusion rules in the principal residence guide, and the zero in the last row no longer holds. Cash in the lawyer's trust account is also not the same thing as money you can spend if a holdover, a repair holdback, or a tax proration is still open.</p>

    <h2 id="list">What should a seller put on the checklist before signing?</h2>
    <p>The lines below, with a blank where the amount is a contract term rather than a published rate. Fill the blanks from the agreement, the invoice, and the lender. Do not fill them from a national average this article did not find.</p>
    <div class="table-wrapper">
        <table>
            <caption>Seller cost checklist. Official rules in the middle column. Dollars only where a page printed them or the illustration assumed them.</caption>
            <thead><tr><th>Line</th><th>What sets it</th><th>Published amount</th></tr></thead>
            <tbody>
                <tr><td>Your brokerage's remuneration</td><td>Written agreement: fixed amount, percentage, or both. Ontario statute, section 36.</td><td>Not a statutory rate. Not published as an average on the pages read today.</td></tr>
                <tr><td>Amount you agree to pay toward the buyer's brokerage</td><td>Seller representation agreement, and any remuneration clause in the purchase agreement. RECO.</td><td>Not published as a standard.</td></tr>
                <tr><td>GST/HST on a taxable service</td><td>CRA rate for the place of supply. Ontario HST is 13 percent.</td><td>13 percent in Ontario. The house sale itself is exempt if it was last used as a residence.</td></tr>
                <tr><td>Prepayment penalty</td><td>Closed mortgage paid off early, including on a sale. FCAC: usually the higher of three months' interest and the differential.</td><td>Not a national dollar. Use the lender's calculator.</td></tr>
                <tr><td>Administration or discharge fee</td><td>FCAC says an administration fee may be charged.</td><td>Not published as a national amount.</td></tr>
                <tr><td>Legal or notary bill</td><td>The engagement letter.</td><td>Not published as a national amount.</td></tr>
                <tr><td>Property-tax adjustment</td><td>Proration to the closing date.</td><td>Not a flat fee.</td></tr>
                <tr><td>Land transfer tax</td><td>Buyer's tax on the purchase, under provincial rules.</td><td>Not a seller fee unless the contract says otherwise.</td></tr>
                <tr><td>Income tax on the gain</td><td>Principal residence designation, or business income if the flipping rule applies.</td><td>No tax on a gain that is fully exempt. The sale is still reported. Profit on flipped property is business income.</td></tr>
                <tr><td>Moving-expense deduction</td><td>Eligible work or school move, new home at least 40 kilometres closer.</td><td>Not available against investment income. A retirement move with no new work fails the test as the CRA page writes it.</td></tr>
            </tbody>
        </table>
    </div>
    <p>The downsizing arithmetic, once this cash exists and a smaller home is bought, is the <a href="/blog/downsizing-home-retirement-canada/">downsizing guide</a>. That page starts from the proceeds and follows land transfer tax on the next purchase, a TFSA, and the Old Age Security recovery tax. It does not repeat this checklist.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is there a standard commission in Canada?</h3>
    <p>Not on the official pages read for this article. Ontario requires an agreed amount, a percentage of the price, or both, and RECO says fees vary by brokerage and by the services in the contract. No average percentage is printed on those pages, so none is stated here.</p>
    <h3>Does the seller pay HST on the sale price of a used home?</h3>
    <p>Not when the CRA's exempt category applies. A sale of housing last used by an individual as a residence is listed as an exempt supply. HST can still apply to the commission and to other taxable services. In Ontario that rate is 13 percent.</p>
    <h3>Can you avoid the mortgage penalty by selling?</h3>
    <p>A sale is one of the events FCAC lists as paying the mortgage off before the term ends. An open mortgage does not carry the penalty. A portable mortgage, a privilege used before payout, or waiting until the term ends are the routes the same page describes. The contract decides which of them you have.</p>
    <h3>If the gain is tax-free, do the commission and legal fees not matter?</h3>
    <p>They still leave your bank account. They reduce the capital gain, and a loss on a personal-use home is not deductible against other income. They matter as cash. They do not, by themselves, produce a tax refund when the exemption has already removed the gain.</p>
    <h3>Should a retiree claim the sale costs as moving expenses?</h3>
    <p>Only if the move meets the CRA's test: a new home at least 40 kilometres closer to new work or to full-time post-secondary study. A work move is deducted from that new employment or business income, not from investment income. A downsize with no new work or school does not meet the test as the page describes it.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${TRESA}">Ontario: Trust in Real Estate Services Act, 2002, S.O. 2002, c. 30, Sched. C, sections 31, 33, and 36</a>, reviewed December 10, 2026</li>
        <li><a href="${RECO_CONTRACT}">Real Estate Council of Ontario: Signing a contract with a real estate brokerage</a>, reviewed December 10, 2026</li>
        <li><a href="${RECO_ASK}">Real Estate Council of Ontario: How do I choose a real estate agent as a seller?</a>, reviewed December 10, 2026</li>
        <li><a href="${RECO_62}">Real Estate Council of Ontario: Bulletin 6.2, remuneration clause in an agreement of purchase and sale</a>, reviewed December 10, 2026</li>
        <li><a href="${GST}">Canada Revenue Agency: Charge and collect the GST/HST, including the rate table</a>, reviewed December 10, 2026</li>
        <li><a href="${SUPPLY}">Canada Revenue Agency: Type of supply, including an exempt sale of housing last used as a residence</a>, reviewed December 10, 2026</li>
        <li><a href="${PLACE}">Canada Revenue Agency: GST/HST and place-of-supply rules, services in relation to real property</a>, reviewed December 10, 2026</li>
        <li><a href="${FCAC}">Financial Consumer Agency of Canada: Mortgage prepayment penalties</a>, reviewed December 10, 2026</li>
        <li><a href="${PRE}">Canada Revenue Agency: Principal residence and other real estate</a>, reviewed December 10, 2026</li>
        <li><a href="${T2091}">Canada Revenue Agency: Form T2091(IND)</a>, reviewed December 10, 2026</li>
        <li><a href="${DEFS}">Canada Revenue Agency: Definitions for capital gains, outlays and expenses</a>, reviewed December 10, 2026</li>
        <li><a href="${FLIP}">Canada Revenue Agency: Residential property flipping rule</a>, reviewed December 10, 2026</li>
        <li><a href="${MOVE}">Canada Revenue Agency: Line 21900, moving expenses</a>, reviewed December 10, 2026</li>
        <li><a href="${ONT}">Ontario: Calculating land transfer tax</a>, reviewed December 10, 2026</li>
        <li><a href="${BCFSA}">BC Financial Services Authority: Real estate public resources</a>, reviewed December 10, 2026</li>
        <li><a href="${OACIQ}">Organisme d'autoréglementation du courtage immobilier du Québec: home page</a>, reviewed December 10, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/principal-residence-exemption-canada/">Principal residence exemption</a></li>
        <li><a href="/blog/property-flipping-rule-canada/">Residential property flipping rule</a></li>
        <li><a href="/blog/mortgage-prepayment-penalty-ird-canada/">Mortgage prepayment penalty and the IRD</a></li>
        <li><a href="/blog/downsizing-home-retirement-canada/">Downsizing a home in retirement</a></li>
        <li><a href="/blog/land-transfer-tax-closing-costs-canada/">Land transfer tax and buyer closing costs</a></li>
        <li><a href="/blog/mortgage-discharge-when-selling-home-canada/">Mortgage discharge when selling a home</a></li>
        <li><a href="/blog/selling-your-home-yourself-canada/">Selling your home yourself in Canada</a></li>
        <li><a href="/blog/competing-offers-home-sellers-ontario/">Competing offers for home sellers in Ontario</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The sale still lands on a return.</strong></p>
        <p>The designation, the outlays, and the rest of that year's income are the filing problem. The 2026 tax guide is that companion, $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/principal-residence-exemption-canada/">Principal residence exemption: how the designation works</a> &middot; <a href="/blog/selling-rental-property-tax-canada/">Selling a rental: gain, recapture, and terminal loss</a> &middot; <a href="/blog/moving-expenses-deduction-canada/">Moving expenses: the 40 kilometre test</a> &middot; <a href="/blog/land-transfer-tax-ontario/">Ontario land transfer tax on the purchase</a></p>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const pCostOfSellingAHouseCanada = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'selling-downsizing',
  slug: 'cost-of-selling-a-house-canada',
  title: 'The Real Cost of Selling a House in Canada: Seller Fees Line by Line',
  excerpt:
    'What a Canadian home seller actually pays: the agreed commission, GST/HST on the service, a mortgage penalty, and the lines with no national fee.',
  content,
});
