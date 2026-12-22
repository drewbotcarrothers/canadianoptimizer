import { batchFooter, batchPost } from './types';

const D = '2026-12-10';
const HUB = '/category/real-estate/selling-downsizing/';
const PRE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/principal-residence-other-real-estate.html';
const OAS = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/recovery-tax.html';
const LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-23500-social-benefits-repayment.html';
const TFSA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/impact-on-your-government-benefits-credits.html';
const LIMITS = 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html';
const RRIF = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/t4rsp-t4rif-information-returns/payments/minimum-amount-a-rrif.html';
const RRIF2 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-retirement-income-fund-rrif/receiving-income-a-rrif.html';
const ONT = 'https://www.ontario.ca/document/land-transfer-tax/calculating-land-transfer-tax';
const HATC = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html';
const MOVE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21900-moving-expenses.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const SUPPLY = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-type-supply.html';
const FLIP = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/federal-government-budgets/residential-property-flipping-rule.html';

const disclaimer = `General education, not tax, legal, or financial advice. The principal residence rule and the exempt status of a sale of housing last used as a residence are from Canada Revenue Agency pages read on December 10, 2026. Old Age Security recovery thresholds, the 15 percent rate, the periods, and Service Canada's reference calculation are from the Service Canada recovery-tax page, page details dated September 29, 2026, read on December 10, 2026. The line 23500 calculation and the $93,454 figure on that page are from the CRA, read the same day. TFSA dollar limits for 2026 and 2027, and the statement that TFSA income and withdrawals do not affect OAS or the Guaranteed Income Supplement, are from CRA pages read the same day. The RRIF minimum, as fair market value at the start of the year times a prescribed factor, is from CRA pages read the same day. Ontario land transfer tax bands are from Ontario's calculating page, read the same day. The home accessibility expense cap and the age-65 qualifying test are from the CRA line 31285 page, read the same day. The 2026 federal rate of 14 percent on taxable income up to $58,523 is from the CRA's 2026 rates page, read the same day. Moving-expense tests are from the CRA line 21900 page, read the same day. The couple, the sale price, the cost bundle, the mortgage balance, the $410,000 purchase, the legal assumption, the $93,000 of income, and the $4,000 of interest are a labelled illustration, not a sale and not a forecast of investment returns. The recovery-tax dollar in the illustration is arithmetic on those assumptions and on the official threshold and rate. It is not a Notice of Assessment.`;

const content = `<div class="container">

    <div class="hook">
        Downsizing feels like a cheque. <span class="highlight">The tax question is whether that cheque, and the income it later earns, show up on the return that sets your Old Age Security.</span> This page, in the <a href="${HUB}">selling, moving, and downsizing</a> hub, is that sequence: sell, buy smaller, and see what the leftover cash does to a benefit year.
    </div>

    <p>A gain on a home that was your principal residence for every year you owned it is not taxed, and the proceeds are not themselves Old Age Security income. Income the cash later earns can be. For July 2026 to June 2027, the minimum threshold on 2025 net world income is $93,454, repaid at 15 percent of the excess. TFSA earnings do not affect OAS. A RRIF minimum uses the plan's value, not the house.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The CRA says you do not pay tax on the gain if the property was solely your principal residence for every year you owned it. A 2025 sale is still reported. A sale of housing last used as a residence is also a GST/HST-exempt supply. The commission and the other seller lines are a separate bill, covered in the seller-cost guide.</li>
            <li>Exempt proceeds are not themselves the income Service Canada tests. For July 2026 to June 2027 the test uses 2025 net world income above $93,454, at 15 percent. The CRA's line 23500 page builds that test from specific lines, not from a bank balance.</li>
            <li>The 2026 TFSA dollar limit is $7,000. The 2027 limit is $7,500. Income inside a TFSA, and withdrawals, do not affect OAS or the Guaranteed Income Supplement.</li>
            <li>A RRIF minimum is the plan's fair market value at the start of the year, times a prescribed factor tied to age. Cash from a house that stays outside the RRIF is not part of that value.</li>
            <li>The next home can attract land transfer tax even when the sale of the old one was tax-free. Ontario's bands, for an agreement after November 14, 2016, are the ones used in the illustration. The home accessibility expense cap is $20,000 a year for a qualifying renovation.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#sale">The sale and OAS</a></li>
            <li><a href="#later">Income the cash earns later</a></li>
            <li><a href="#tfsa">TFSA room for the proceeds</a></li>
            <li><a href="#rrif">The RRIF minimum</a></li>
            <li><a href="#ltt">Tax on the smaller home</a></li>
            <li><a href="#reno">The move and a renovation credit</a></li>
            <li><a href="#couple">One couple's illustration</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="sale">Does a tax-free sale count as income for the OAS recovery tax?</h2>
    <p>The exempt gain does not, by itself, become the income the recovery tax measures. The CRA's <a href="${PRE}">principal residence page</a> says you do not have to pay tax on the gain if the property was solely your principal residence for every year you owned it. If it was not your principal residence the whole time, only part of the gain may be exempt. A 2025 sale of a property that was at any time your principal residence is reported on Schedule 3 and Form T2091(IND) even when the taxable gain is zero. How the designation is counted, including a second property, is the <a href="/blog/principal-residence-exemption-canada/">principal residence exemption guide</a>. This page uses the result of that guide. It does not rebuild the formula.</p>
    <p>Service Canada's <a href="${OAS}">Old Age Security pension recovery tax page</a> says you repay part or all of the pension when net world income exceeds the threshold. The page's table, with details dated September 29, 2026, pairs each recovery period with an income year:</p>
    <div class="table-wrapper">
        <table>
            <caption>Minimum income recovery thresholds on the Service Canada recovery-tax page.</caption>
            <thead><tr><th>Recovery period</th><th>Income year</th><th>Minimum threshold</th></tr></thead>
            <tbody>
                <tr><td>July 2025 to June 2026</td><td>2024</td><td>$90,997</td></tr>
                <tr><td>July 2026 to June 2027</td><td>2025</td><td>$93,454</td></tr>
                <tr><td>July 2027 to June 2028</td><td>2026</td><td>$95,323</td></tr>
            </tbody>
        </table>
    </div>
    <p>You repay 15 percent of the difference between income and the threshold for that year. The same page prints maximum thresholds, where the pension is fully recovered. For July 2026 to June 2027 those maximums are $152,062 from age 65 to 74 and $157,923 at 75 and over. For July 2027 to June 2028 the page prints $155,320 and $161,320, each marked with a note that from January to September of the current tax year the amounts in the table are estimates based on maximum OAS pensions, and from October to December they are final. The page details date on the copy read today is September 29, 2026. The minimum of $95,323 for the 2026 income year is printed without that marker. This article uses the July 2026 to June 2027 period, and the $93,454 threshold on 2025 income, for the illustration, because that is the recovery year a 2025 return feeds.</p>
    <p>The CRA's <a href="${LINE}">line 23500 page</a> is the resident's version of the same test for the return it describes. You may have to repay OAS if a specific result is more than $93,454: line 23400, minus line 11700 and line 12500, plus line 21300 or a repayment of RDSP income included on line 23200, or both. That is not "whatever landed in the bank." A fully exempt principal-residence gain that never enters those lines does not move the result. A taxable capital gain, a flipped-property profit, interest, or a RRIF withdrawal can. The CRA's <a href="${SUPPLY}">type-of-supply page</a> also lists a sale of housing last used by an individual as a residence as exempt from GST/HST, so the sale price is not a GST/HST invoice either. Seller commissions and mortgage penalties are the <a href="/blog/cost-of-selling-a-house-canada/">seller cost guide</a>.</p>
    <p>Ownership shorter than 365 consecutive days can take the file out of this picture. The CRA's <a href="${FLIP}">flipping-rule page</a> taxes that profit as business income, unless a listed life event applies, and it denies the principal residence exemption. Business income is income. It can raise the recovery-tax result. The life events are on that CRA page.</p>

    <h2 id="later">What changes once the leftover cash starts earning?</h2>
    <p>The earnings are income, and the recovery tax reads income. Service Canada's calculation is the gap between income and the threshold, times 15 percent. The page's own reference example, which it labels as reference only and points non-residents to the T4155 chart for an official non-resident figure, uses a 2025 income of $100,000. The threshold is $93,454. The difference is $6,546. Fifteen percent of that difference is $981.90, repaid over the July 2026 to June 2027 period. That example is theirs. The couple later on this page uses different income so the steps can be checked on a downsizing file, not copied from that box.</p>
    <p>Where the cash sits decides whether the earnings exist for this test. Interest in a non-registered account is income in the year it is earned. A capital gain on a non-registered investment is income to the extent it is taxable. A withdrawal from a TFSA is not income, and neither is the growth inside it, which is the next section. A RRIF or RRSP withdrawal is income in full. Splitting which spouse reports the taxable slice matters because the recovery tax is calculated on each person's income, not on a household total. The wider recovery-tax map, including dividends and the gross-up, is the <a href="/blog/oas-gis-clawback-canada/">OAS and GIS clawback guide</a>. This page only needs the threshold, the 15 percent rate, and a downsizing couple who were already close to the line before the house was sold.</p>
    <p>The CRA's <a href="${RATES}">2026 rates page</a> taxes the portion of taxable income from $0 to $58,523 at 14 percent, and the next portion, up to $117,045, at 20.5 percent. This article does not compute income tax or provincial tax on later interest. The only benefit figure it computes is the recovery tax.</p>
    <p>Two cautions keep that benefit figure from pretending to be a return. First, the CRA's line 23500 calculation subtracts and adds specific lines before it compares the result with $93,454. The couple below is drawn as if the stated incomes were already that result. Second, the recovery tax is not the income tax on the interest. Someone whose other income is already past the first federal bracket pays income tax at a higher rate as well.</p>

    <h2 id="tfsa">How much of the proceeds can go into a TFSA?</h2>
    <p>Only unused room, and the new year's dollar limit is not the same thing as lifetime room. The CRA's <a href="${LIMITS}">limits table</a> sets the TFSA dollar limit at $7,000 for 2026 and $7,500 for 2027. Two people who each have room of at least that 2026 limit of $7,000 can contribute $14,000 between them in 2026 from that year's new room alone. Room carried forward from earlier years, and room restored by a withdrawal, can be larger. This page does not guess a cumulative total. The contribution record is in the CRA account, and the account rules are the <a href="/blog/tfsa-retirement-strategy/">TFSA retirement strategy</a>.</p>
    <p>The reason the TFSA shows up in a downsizing plan is the benefit test, not the sale. The CRA's page on the <a href="${TFSA}">TFSA's effect on benefits and credits</a> says income earned in a TFSA does not affect federal income-tested benefits and credits, and that you can withdraw for any reason without affecting eligibility for those benefits. It names Old Age Security and the Guaranteed Income Supplement. A dollar of house proceeds contributed to a TFSA is not a deduction, and it is not income. Growth after that, and a later withdrawal, stay off the recovery-tax income. The same dollar left in a non-registered account can earn interest that does the opposite. Filling the TFSA is a placement decision about the leftover cash. It does not shelter the sale itself, because an exempt principal-residence gain was not taxable in the first place.</p>

    <h2 id="rrif">Does selling the house change the RRIF minimum?</h2>
    <p>Not unless the RRIF's own value changes. The CRA's page on the <a href="${RRIF}">minimum amount from a RRIF</a> says the carrier calculates the yearly minimum by multiplying the fair market value of the property held in the RRIF at the start of the year by a prescribed factor. The factor depends on age, or on a spouse's or common-law partner's age if that election was made when the RRIF was set up. The page on <a href="${RRIF2}">receiving income from a RRIF</a> says the yearly minimum starts in the year after the RRIF is opened, that you can withdraw more but not less, and that the carrier uses your age at the beginning of each year unless the spouse election applies. A house is not property held in the RRIF. Sale proceeds that stay in a bank account, a TFSA, or a non-registered account are outside that January value. They do not rewrite the factor.</p>
    <p>The minimum can still collide with the recovery tax for a different reason. It is income, and a large RRIF can produce a minimum that sits near or over $93,454 before any house is sold. That collision is the <a href="/blog/rrif-minimum-only-mistake/">RRIF minimum guide</a>. Downsizing does not switch it off, and it does not create a new minimum. If someone were to move the sale proceeds into a registered plan, that would be a contribution question for an RRSP, not a change to the RRIF factor, and this page does not describe an RRSP contribution of house proceeds. The paid-off house also does not replace a withdrawal you are already required to take.</p>

    <h2 id="ltt">What tax applies to the smaller home you buy?</h2>
    <p>The purchase tax of the province where the new home is, which is a different statute from the income tax on the old home. In Ontario, the <a href="${ONT}">land transfer tax calculating page</a> says that if the agreement of purchase and sale was entered into after November 14, 2016, and registration or the disposition is on or after January 1, 2017, the rates on the value of the consideration are 0.5 percent up to and including $55,000, 1 percent on the amount above $55,000 up to and including $250,000, 1.5 percent above $250,000 up to and including $400,000, 2 percent above $400,000, and 2.5 percent above $2,000,000 where the land contains one or two single-family residences. The page also says that when HST applies to a purchase, the HST itself is not part of the value of the consideration.</p>
    <p>The couple below buys under $2,000,000, one residence, outside Toronto, so the 2.5 percent band and any municipal tax are not in the arithmetic. A resale that was last used as a residence is the exempt supply described above, so HST is not added to that purchase price before the land transfer tax.</p>
    <p>Toronto's municipal tax is a separate charge. The illustration is described as Ontario outside Toronto so that municipal tax is not invented on top. The city rates and the first-time refunds are the <a href="/blog/land-transfer-tax-ontario/">Ontario land transfer tax guide</a>. British Columbia and Quebec charge their own transfer taxes. This article does not restate those rates. A buyer who is not a first-time buyer should not assume a refund. Ontario's calculating page, the one read for the bands, does not set out a first-time refund or an ownership test. The illustration claims no refund.</p>

    <h2 id="reno">Can you deduct the move, or claim a credit for renovating the new place?</h2>
    <p>The moving-expense deduction is for work or school, not for retirement as such. The CRA's <a href="${MOVE}">line 21900 page</a> allows the deduction when you move to a new home to work, to run a business, or to study full-time, and the new home is at least 40 kilometres closer to that work or school. Commission, legal fees on the sale, and a mortgage penalty can be part of the cost of selling the old home when that test is met, and they are deducted from the new employment or business income, not from investment income. A couple who leave a house because it is too large, with no new job and no new campus, do not meet the test as that page writes it. The details are the <a href="/blog/moving-expenses-deduction-canada/">moving-expenses guide</a>.</p>
    <p>A renovation that makes the next home safer can be a different claim. The CRA's <a href="${HATC}">line 31285 page</a> lets a qualifying individual, or an eligible individual claiming for them, claim home accessibility expenses. A qualifying individual is someone eligible for the disability tax credit at any time in the year, or someone who is 65 or older at the end of the year. The renovation has to be of an enduring nature and integral to an eligible dwelling in Canada, and it has to let the person gain access to the dwelling, be mobile or functional within it, or reduce the risk of harm. The expenses are for work performed and goods acquired in the tax year. The page says the total eligible expenses for the dwelling cannot be more than $20,000 in the year. It excludes routine maintenance, appliances, electronics, housekeeping, financing costs, and work done mainly to increase or maintain the home's value. Doing the work yourself does not make the value of your own labour, or your tools, an expense. The claim is computed on the federal worksheet and entered on line 31285. This page does not turn $20,000 into a dollar of tax saved, because the worksheet's multiplication is not printed as a finished credit on that page. The 2026 first-bracket rate of 14 percent, on taxable income up to $58,523, is the rate page cited above. How the age amount and this credit sit with other seniors' claims is the <a href="/blog/seniors-tax-credits-canada/">seniors' tax credits guide</a>.</p>
    <p>Staying and borrowing against the house, instead of selling, is a different product with its own cost. That comparison is the <a href="/blog/reverse-mortgage-canada/">reverse mortgage guide</a>. It is not a substitute for the recovery-tax arithmetic below.</p>

    <h2 id="couple">What does one illustration couple keep, and what does OAS do?</h2>
    <p>They keep $255,525 of cash after buying the smaller home, before any TFSA contribution, on the assumptions below. If $4,000 of later interest is taxed in the higher-income spouse's hands, the recovery tax on that file is $531.90 for July 2026 to June 2027. The same $4,000 earned inside a TFSA does not enter the income the recovery tax uses.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration couple outside Toronto sells and buys a $410,000 home. Ontario land transfer tax on that price, using the bands for an agreement after November 14, 2016, is $4,675. Four thousand dollars of later interest, added to a spouse's labelled 2025 income of $93,000, is $531.90 of OAS recovery tax at the $93,454 threshold and the 15 percent rate for July 2026 to June 2027. The same $4,000 inside a TFSA is not income for that test.</p>
    <div class="example-calculation">
        <p>Illustration assumptions, stated so each step can be checked. The couple sell a principal residence in Ontario for $920,000. Selling costs are entered as one assumed bundle of $68,000, covering commission, tax on the commission, legal work, a prepayment charge, and an administration fee. That bundle is not a quote. The line-by-line version of those charges is the seller-cost guide, and this couple's $68,000 is not that guide's table. The mortgage paid out is $180,000. Cash after the sale is $920,000 minus $68,000 minus $180,000, which is $672,000. They buy a single-family home outside Toronto for $410,000. The agreement is after November 14, 2016, so the current Ontario bands apply. They are not first-time buyers, and no refund is claimed. The purchase legal bill is assumed at $1,800 all-in. Each spouse is assumed to have at least $7,000 of TFSA room for 2026, and each contributes that year's dollar limit, $14,000 together. No investment return is forecast on the whole leftover balance. Separately, the illustration assumes $4,000 of interest in the 2025 income year, all reported by spouse A, whose other 2025 net world income, already in the shape of the line 23500 result, is $93,000. Spouse B's income is not given a number because it is not needed for spouse A's recovery tax. No provincial tax and no federal income tax on the interest are calculated. The home was owned long enough that the flipping rule is not applied. The gain on the old home is treated as fully exempt, so the sale proceeds are not added to the $93,000.</p>
        <div class="table-wrapper">
            <table>
                <caption>Illustration couple. Example prices and an example interest amount. Official Ontario bands and the official recovery-tax rate.</caption>
                <thead><tr><th>Step</th><th>Amount</th></tr></thead>
                <tbody>
                    <tr><td>Sale price, assumed</td><td>$920,000</td></tr>
                    <tr><td>Selling-cost bundle, assumed</td><td>$68,000</td></tr>
                    <tr><td>Mortgage paid out, assumed</td><td>$180,000</td></tr>
                    <tr><td>Cash after the sale</td><td>$672,000</td></tr>
                    <tr><td>Purchase price, assumed, outside Toronto</td><td>$410,000</td></tr>
                    <tr><td>Ontario land transfer tax</td><td>$4,675</td></tr>
                    <tr><td>Purchase legal bill, assumed</td><td>$1,800</td></tr>
                    <tr><td>Cash left before TFSA contributions</td><td>$255,525</td></tr>
                    <tr><td>TFSA contributions at the 2026 limit, two people</td><td>$14,000</td></tr>
                    <tr><td>Cash still outside the TFSA</td><td>$241,525</td></tr>
                </tbody>
            </table>
        </div>
        <p>Land transfer tax on $410,000. The first $55,000 at 0.5 percent is $275. The next $195,000 at 1 percent is $1,950. The next $150,000 at 1.5 percent is $2,250. The last $10,000 at 2 percent is $200. The sum is $275 plus $1,950 plus $2,250 plus $200, which is $4,675.</p>
        <p>Recovery tax if the $4,000 of interest is spouse A's income. Income becomes $93,000 plus $4,000, which is $97,000. The 2025 threshold is $93,454. The excess is $97,000 minus $93,454, which is $3,546. Fifteen percent of $3,546 is $531.90. That is the repayment for the July 2026 to June 2027 period on these assumptions. Before the interest, $93,000 was $454 under the threshold, so the first $454 of the $4,000 does not create a repayment and the rest does.</p>
        <p>Recovery tax if that same $4,000 is earned inside a TFSA. The CRA page says TFSA earnings do not affect OAS. Spouse A's tested income stays $93,000, which is under $93,454, and the recovery tax caused by this $4,000 is zero. The $531.90 is the difference between placing that return in a taxable account in the higher-income spouse's name and placing it where the CRA says it does not touch the benefit. It is not a prediction that a TFSA will earn $4,000, and it is not the income tax on $4,000.</p>
    </div>
    <p>The $241,525 left outside the two TFSAs is not assumed to earn the $4,000. The $4,000 is its own labelled interest amount so the recovery tax can be shown without inventing a yield on the whole pile. A larger taxable return, or a return split equally, would produce a different repayment. If spouse A's income without the interest were already over $93,454, every dollar of the taxable interest would be in the 15 percent band until the pension was fully recovered at the maximum threshold for that person's age. The illustration stops at $531.90 because that is the file written down here.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the money from selling my house income for OAS?</h3>
    <p>Not the exempt gain itself. If the home was your principal residence for every year you owned it, the CRA says you do not pay tax on the gain. Service Canada's recovery tax uses net world income above a threshold. What the proceeds earn afterward can be income. A TFSA does not add that earnings amount to the test.</p>
    <h3>Which threshold applies to a sale in 2026?</h3>
    <p>The recovery period depends on the income year, not on the month you sold. A 2025 income figure, including income earned in 2025 on money you invested that year, is tested against $93,454 for repayments from July 2026 to June 2027. Income in 2026 is tested against the $95,323 minimum the Service Canada page prints, for repayments from July 2027 to June 2028. The month of the sale does not pick the threshold. The year the income is reported does.</p>
    <h3>Does paying off the house lower my RRIF withdrawal?</h3>
    <p>No. The minimum is the RRIF's fair market value at the start of the year, times an age factor. You can take more than the minimum and you cannot take less. Cash from the house changes that value only if it is inside the RRIF, which sale proceeds sitting in a bank account are not.</p>
    <h3>Does a downsizing purchase pay land transfer tax?</h3>
    <p>You pay it on the home you buy, if that province charges it, not as a second tax on a fully exempt sale. In Ontario the bands depend on the price and on whether the agreement was after November 14, 2016. The illustration's $410,000 purchase is $4,675 of provincial tax, with no Toronto tax and no first-time refund.</p>
    <h3>Can a person who is 65 or older claim the home accessibility credit on the new house?</h3>
    <p>Age 65 or older at the end of the year is one of the two ways to be a qualifying individual. The other is being eligible for the disability tax credit. The expenses still have to be an eligible renovation of an eligible dwelling, and the cap is $20,000 of expenses for the year. A renovation done mainly to raise the home's value does not qualify.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${PRE}">Canada Revenue Agency: Principal residence and other real estate</a>, reviewed December 10, 2026</li>
        <li><a href="${OAS}">Service Canada: Old Age Security pension recovery tax</a>, page details September 29, 2026, reviewed December 10, 2026</li>
        <li><a href="${LINE}">Canada Revenue Agency: Line 23500, social benefits repayment</a>, reviewed December 10, 2026</li>
        <li><a href="${TFSA}">Canada Revenue Agency: TFSA impact on government benefits and credits</a>, reviewed December 10, 2026</li>
        <li><a href="${LIMITS}">Canada Revenue Agency: TFSA dollar limits, including 2026 and 2027</a>, reviewed December 10, 2026</li>
        <li><a href="${RRIF}">Canada Revenue Agency: Minimum amount from a RRIF</a>, reviewed December 10, 2026</li>
        <li><a href="${RRIF2}">Canada Revenue Agency: Receiving income from a RRIF</a>, reviewed December 10, 2026</li>
        <li><a href="${ONT}">Ontario: Calculating land transfer tax</a>, reviewed December 10, 2026</li>
        <li><a href="${HATC}">Canada Revenue Agency: Line 31285, home accessibility expenses</a>, reviewed December 10, 2026</li>
        <li><a href="${MOVE}">Canada Revenue Agency: Line 21900, moving expenses</a>, reviewed December 10, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: 2026 federal income tax rates and brackets</a>, reviewed December 10, 2026</li>
        <li><a href="${SUPPLY}">Canada Revenue Agency: Type of supply</a>, reviewed December 10, 2026</li>
        <li><a href="${FLIP}">Canada Revenue Agency: Residential property flipping rule</a>, reviewed December 10, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/cost-of-selling-a-house-canada/">The cost of selling a house</a></li>
        <li><a href="/blog/oas-gis-clawback-canada/">OAS recovery tax and the GIS</a></li>
        <li><a href="/blog/tfsa-retirement-strategy/">TFSA strategy in retirement</a></li>
        <li><a href="/blog/land-transfer-tax-ontario/">Ontario land transfer tax</a></li>
        <li><a href="/blog/bridge-financing-canada/">Bridge financing in Canada</a></li>
        <li><a href="/blog/mortgage-discharge-when-selling-home-canada/">Mortgage discharge when selling a home</a></li>
        <li><a href="/blog/selling-your-home-yourself-canada/">Selling your home yourself in Canada</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The move is one year inside a retirement income plan.</strong></p>
        <p>When to start public pensions, what a RRIF forces you to take, and which account to draw are the rest of that plan. The Canadian Retirement Guide is the 2026 edition, $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">Get the Retirement Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/home-accessibility-tax-credit-canada/">Home accessibility tax credit: what qualifies and what the cap is worth</a> &middot; <a href="/blog/principal-residence-exemption-canada/">Principal residence exemption: the designation and the formula</a> &middot; <a href="/blog/rrif-minimum-only-mistake/">The RRIF minimum and the OAS math</a> &middot; <a href="/blog/seniors-tax-credits-canada/">Tax credits for seniors</a> &middot; <a href="/blog/reverse-mortgage-canada/">Reverse mortgages, if selling is not the plan</a></p>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const pDownsizingHomeRetirementCanada = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'selling-downsizing',
  slug: 'downsizing-home-retirement-canada',
  title: 'Downsizing Your Home in Retirement: Tax, OAS and Cash-Flow Math',
  excerpt:
    'A tax-free principal-residence sale is not OAS income. The interest it later earns can be. Here is the 2026–27 threshold, TFSA room, and Ontario land transfer tax on the next home.',
  content,
});
