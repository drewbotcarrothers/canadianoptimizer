import { batchFooter, batchPost } from './types';

const D = '2026-12-03';
const HUB = '/category/government-benefits/seniors-cpp-oas/';
const PAY = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html';
const AMT = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/benefit-amount.html';
const WHEN = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/when-start.html';
const ELIG = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html';
const QUAL = 'https://www.canada.ca/en/services/benefits/publicpensions/international/qualify.html';
const AGR = 'https://www.canada.ca/en/services/benefits/publicpensions/international/agreements.html';
const TAX = 'https://www.canada.ca/en/services/benefits/publicpensions/international/taxes.html';
const MGT = 'https://www.canada.ca/en/services/benefits/publicpensions/international/after-apply.html';
const APPLY = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/apply.html';
const RECV = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/while-receiving.html';
const GISW = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/while-receiving.html';
const RECOV = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/recovery-tax.html';
const NR = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/non-residents-canada.html';

const disclaimer = `General education, not tax or benefits advice. Residence tests, the 1/40 fraction, the agreement example, the non-resident tax rows and the six-month supplement rule come from Service Canada and Canada Revenue Agency pages read on December 3, 2026. The dollar column in the residence table is our multiplication of the October to December 2026 full maximum by those fractions. Where a product does not land on a cent, it is left unrounded, because those pages do not state a rounding rule for this illustration. Thomas is the agreements page's own example, not a client. The other year-counts are labelled illustrations. They are not a quote of a payment. A country that is not in the short tax table below is not omitted because the rate is unknown: the international taxes page prints a longer table, and its last row is every country that table does not name.`;

const content = `<div class="container">

    <div class="hook">
        Old Age Security does not travel on the same terms as the Canada Pension Plan. <span class="highlight">Abroad, OAS needs 20 years in Canada after 18, and 20 years is half a pension, not a full one.</span> The residence test, the fraction, and the tax taken off the payment are in our <a href="${HUB}">CPP, OAS and GIS hub</a>.
    </div>

    <p>Old Age Security is paid outside Canada with at least 20 years in Canada after age 18, or an agreement that fills that test. Years divided by 40 still set the amount, so 20 years is half a full pension. CPP retirement can be paid abroad after one valid contribution. Non-resident tax is usually 25% unless the <a href="${TAX}">international taxes page</a> shows a lower treaty rate.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Living in Canada, the floor is 10 years after age 18. Living outside Canada, the floor to receive any OAS is 20 years after age 18, on the <a href="${QUAL}">international qualify page</a> and the <a href="${AMT}">amount page</a>.</li>
            <li>A full pension is 40 years after age 18. Fewer years pay years divided by 40. The <a href="${WHEN}">when-to-start page</a> works the example: 20 years is 50%.</li>
            <li>An agreement can help you meet the 20-year test. It does not raise the fraction. The <a href="${AGR}">agreements page</a> says the payment is still based on residence in Canada.</li>
            <li>CPP retirement can be paid outside Canada. The qualify page's minimum is one valid contribution, and you must be at least 60.</li>
            <li>Non-resident tax on OAS and CPP is 25% unless the country table sets another rate. GIS stops after more than 6 months outside Canada, even when OAS continues.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who can be paid abroad</a></li>
            <li><a href="#fraction">The 1/40 fraction</a></li>
            <li><a href="#agreement">Social security agreements</a></li>
            <li><a href="#cpp">CPP outside Canada</a></li>
            <li><a href="#tax">The 25% non-resident tax</a></li>
            <li><a href="#paid">How the payment arrives</a></li>
            <li><a href="#gis">GIS after six months</a></li>
            <li><a href="#freeze">Starting, then leaving</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who can receive OAS while living outside Canada?</h2>
    <p>Someone with 20 years in Canada after age 18, who was a citizen or a legal resident the day before leaving. The <a href="${QUAL}">international qualify page</a> puts OAS in a table whose "can be paid outside Canada" cell reads "Yes with 20+ years of residence in Canada." The minimum-requirement cell on that same row is 10 years after age 18. Those are two different tests. Ten years is the floor while you live in Canada. Twenty years is the floor while you live outside Canada. The <a href="${ELIG}">eligibility page</a> states the outside-Canada test in full: you must have been a Canadian citizen or a legal resident of Canada on the day before you left, and you must have resided in Canada for at least 20 years since age 18.</p>
    <p>The <a href="${AMT}">amount page</a> says the same split a second way. If you currently live outside Canada, you must have lived in Canada for at least 20 years after turning 18 to get any OAS, and you may count time lived and worked in a country that has a social security agreement toward that 20. If you have lived in Canada for less than 40 years after age 18, you may get a partial pension of years lived in Canada divided by 40. The partial pension itself requires at least 10 years if you currently live in Canada, and at least 20 years if you currently live outside Canada.</p>
    <p>Twenty years does not preserve a full pension. It preserves a payment. The full pension is the 40-year record. A person who leaves with 20 years keeps half, which is the when-to-start page's own arithmetic, not a special export rate. A person who leaves with 40 years keeps the full pension. An illustration: a person who leaves with 12 years, and no agreement, does not keep a partial pension abroad. That 12-year record can still support a partial pension while the person lives in Canada, because 12 is more than 10 and less than 40. The export test and the fraction are not the same number.</p>
    <p>One residence rule is easy to mix up with the absence rule below. The <a href="${ELIG}">eligibility page</a> says time working outside Canada for a Canadian employer may count as residence in Canada if you return to Canada within 6 months after the job ends, or if you turn 65 while still working abroad and you are maintaining your residence in Canada. The application then needs proof of employment and proof of physically returning, unless you turned 65 while still employed outside Canada. That 6-month return is about whether the foreign posting counts as Canadian residence. It is not the rule that stops the Guaranteed Income Supplement.</p>

    <h2 id="fraction">How much of a full OAS pension do those years buy?</h2>
    <p>Years after age 18, divided by 40, times the full pension. The <a href="${WHEN}">when-to-start page</a> states it and then does the one case it prints: 20 years after age 18 is 20 divided by 40, or 50% of the full pension. Once you start, additional time in Canada does not increase the amount. Leaving later does not, on that sentence, reduce a fraction that has already been set, and staying later does not raise it. The <a href="${PAY}">payment page</a> says not to use the maximum tables if the record is at least 10 years and under 40. The table below uses the October to December 2026 full maximum only as the base those fractions multiply. It is not a Service Canada award at those year-counts.</p>
    <div class="example-box">
        <div class="example-title">Illustration: residence histories and the 1/40 fraction</div>
        <p>Each row is an illustration except the 20-year row, which is the when-to-start page's own example of one-half. The dollar column is that fraction times $762.50, the October to December 2026 full maximum at ages 65 to 74. Products that do not land on a cent are left exact. The 75-and-over maximum on the same page is $838.75. The same fractions would apply to it. Those products are not printed here.</p>
        <div class="table-wrapper">
            <table>
                <caption>Labelled residence histories. The fraction and the dollar are our arithmetic, except 20 divided by 40 equals one-half, which the when-to-start page states.</caption>
                <thead>
                    <tr><th>History, labelled</th><th>Years in Canada after 18</th><th>Fraction of a full pension</th><th>Times $762.50</th><th>Paid while living outside Canada?</th></tr>
                </thead>
                <tbody>
                    <tr><td>Lives in Canada. No agreement assumed.</td><td>10</td><td>10/40, which is 0.25</td><td>$190.625</td><td>No. The outside test is 20 years.</td></tr>
                    <tr><td>Lives in Canada. No agreement assumed.</td><td>12</td><td>12/40, which is 0.30</td><td>$228.75</td><td>No. Twelve years clears the in-Canada floor only.</td></tr>
                    <tr><td>The agreements page's Thomas, living in Austria.</td><td>16</td><td>16/40, which is 0.40</td><td>$305.00</td><td>Yes, because the agreement fills the 20-year test. The amount still uses 16 Canadian years.</td></tr>
                    <tr><td>Lives outside Canada. The page's own example.</td><td>20</td><td>20/40, which is 0.50</td><td>$381.25</td><td>Yes. This is half, not a full pension.</td></tr>
                    <tr><td>Lives outside Canada.</td><td>28</td><td>28/40, which is 0.70</td><td>$533.75</td><td>Yes. Still a partial pension.</td></tr>
                    <tr><td>Lives outside Canada.</td><td>40</td><td>40/40, which is 1</td><td>$762.50</td><td>Yes. This is the full pension.</td></tr>
                </tbody>
            </table>
        </div>
    </div>
    <p class="did-you-know" data-info-gain>On the 1/40 rule, 10 years is 0.25 of a full pension and 0.25 times the October to December 2026 maximum of $762.50 is $190.625, payable in Canada and not, on these pages, payable abroad. Twelve years is 0.30, or $228.75. The agreements page's 16-year example is 0.40, or $305.00, and the agreement qualifies the pension without changing that fraction. Twenty years is the published one-half, $381.25. Twenty-eight years is 0.70, or $533.75. Forty years is the full $762.50. The products are ours. The year-counts other than 20, and other than the page's 16, were chosen for the arithmetic.</p>
    <p>Read the 10-year row against the rumour that 10 years buys a pension you can take abroad, and that 20 years protects a full pension after you leave. The qualify page's own columns contradict both. Ten years is the in-Canada minimum. The abroad cell requires 20 or more. Twenty years is the when-to-start page's 50%, which is $381.25 of a $762.50 full maximum in this quarter, our multiplication. Forty years is the row that pays $762.50. A partial pension can also be reduced for income. The payment page says the maximums are not the amount at every income, and it tells a partial-pension recipient not to use the tables. The estimator is the payment. This table is the fraction.</p>

    <h2 id="agreement">What does a social security agreement actually add?</h2>
    <p>It can fill a gap in the 20-year test or in a contribution test. It does not increase the Canadian payment. The <a href="${AGR}">agreements page</a> says an agreement coordinates similar pension programs so that residence and contributions split across countries can be combined to meet a minimum. It then says an agreement does not increase your payment amount. Payments are based on contributions or residence in each country. For a Canadian pension, foreign residence or foreign contributions may help you qualify, and they will not increase the payment.</p>
    <p>The page's OAS example is Thomas, age 65, who lived in Canada for 16 years after turning 18 and then moved back to Austria. Normally, 20 years in Canada are required to receive OAS while living outside Canada. Because Canada has a social security agreement with Austria, his adult years in Austria can count toward the 20-year rule, so he qualifies even with 16 years in Canada. The page says the payment amount is still based only on those 16 years in Canada. It does not print 16 divided by 40. That step, 0.40 and $305.00, is the illustration above, using the 1/40 rule and this quarter's full maximum.</p>
    <p>The same page says you should apply even when there is no agreement. A missing agreement does not block an application. You may still qualify from Canadian residence or Canadian contributions alone, and the other country decides its own pension under its own rules. The page lists agreement countries alphabetically, from Albania through Uruguay, including the United States, the United Kingdom, France, China, India and many others. This article does not turn that list into a count. If the country is not on the list, the page's instruction is still to apply for the Canadian pension and to apply to the other country as well.</p>
    <p>Deferral is not a substitute for the 20-year test. The <a href="${WHEN}">when-to-start page</a> says that if you live outside Canada with fewer than 20 years of residence, in a country with no social security agreement, delaying the pension will not result in higher payments. Waiting does not manufacture the missing residence years. Where an agreement or a longer Canadian record does let you defer, the deferral math is a different article, <a href="/blog/oas-eligibility-deferral-canada/">OAS eligibility and deferral</a>.</p>

    <h2 id="cpp">Can CPP be paid outside Canada?</h2>
    <p>Yes. The <a href="${QUAL}">qualify page</a> answers "can be paid outside Canada" with Yes for the CPP retirement pension, and the minimum it prints is at least one valid contribution. The retirement section adds that you must be at least 60, and that a valid contribution can be from work in Canada or from credits received from a spouse or common-law partner after a divorce or separation. CPP is not a 10-year or 20-year residence pension. A short Canadian work history can still produce a CPP payment abroad. The size of that payment is the contribution record, which is <a href="/blog/how-much-cpp-will-i-get/">how much CPP you will get</a>, not a fraction of years in the country.</p>
    <p>The same table answers Yes for the CPP disability benefit, the survivor's pension, the death benefit and the children's benefit, each with its own contribution test. Those tests are not the OAS residence test, and this page does not restate the year-counts. Who receives a survivor's pension is <a href="/blog/cpp-survivor-benefit-canada/">the CPP survivor benefit</a>. OAS and CPP can be paid to the same person abroad on different rules: one valid contribution for CPP, and the 20-year or agreement test for OAS.</p>
    <p>An agreement can also fill a CPP contribution gap, and again it does not raise the benefit above the Canadian contributions. The <a href="${AGR}">agreements page</a> uses Liam, who worked 5 years in Canada after 15 years in Ireland and died at 41. His survivors needed 8 years of contributions. Irish contributions could be counted to meet that requirement. The page says the payment is still based only on the contributions actually made to the CPP. Those figures are the page's example, not a normal retirement case.</p>

    <h2 id="tax">How much non-resident tax is withheld from OAS and CPP?</h2>
    <p>The usual rate is 25%, and a treaty rate replaces it when the country table says so. The <a href="${NR}">CRA non-residents page</a> lists old age security pension, and Canada Pension Plan and Quebec Pension Plan benefits, among the income subject to Part XIII tax. It says the usual Part XIII rate is 25% unless a tax treaty between Canada and your home country reduces that rate, and that the Part XIII tax deducted is your final tax obligation on that income if the correct amount is deducted. The same page says not to file a Canadian return to report that Part XIII income unless you elect to file, including the section 217 election for certain pension income. It also says that if you receive an old age security pension during the tax year, you may have to file the Old Age Security Return of Income. What leaving does to a TFSA or an RRSP, which is a different withholding, is <a href="/blog/investing-when-leaving-canada-tfsa-rrsp/">leaving Canada with a TFSA and an RRSP</a>.</p>
    <p>The <a href="${TAX}">international taxes page</a> is the rate table. It says the non-resident tax on monthly OAS and CPP is 25% unless a treaty reduces or exempts it, and that the tax is deducted from the benefit. The table's last row, "All other countries," is 25% on OAS, 25% on CPP or QPP pensions, and 25% on CPP or QPP death benefits. A country the table does not name is in that row. The rows below are a selection read on that page, not the whole table. Use the page for a country that is not here.</p>
    <div class="table-wrapper">
        <table>
            <caption>A selection of non-resident tax rows from the international taxes page, not the full country list.</caption>
            <thead>
                <tr><th>Country of residence, as the table names it</th><th>OAS</th><th>CPP or QPP pension</th><th>CPP or QPP death benefit</th></tr>
            </thead>
            <tbody>
                <tr><td>United States</td><td>0%</td><td>0%</td><td>0%</td></tr>
                <tr><td>United Kingdom of Great Britain and Northern Ireland</td><td>0%</td><td>0%</td><td>25%</td></tr>
                <tr><td>Australia</td><td>15%</td><td>15%</td><td>15%</td></tr>
                <tr><td>Italy</td><td>25%</td><td>15%</td><td>25%</td></tr>
                <tr><td>All other countries</td><td>25%</td><td>25%</td><td>25%</td></tr>
            </tbody>
        </table>
    </div>
    <p>Two further sentences on the <a href="${TAX}">international taxes page</a> do not collapse into one rule. It says that if you live in a country with a tax treaty, you do not need to ask for the tax on your payment to be reduced or exempted, because it is applied automatically when you file your income tax. It also says that if you live in a country without a treaty and you want less withheld, you submit Form NR5 by October 31, the approval applies from January of the following year, and the NR5 is valid for 5 years unless your income changes. You must still file an income tax return each year. Some named rows, Italy among them, still say you must file NR5 to get an exemption on the first part of pension income. Italy's row exempts the first CAN $12,000 of pensions from Canada, excluding OAS, and only if you file NR5. A 0% cell, such as the United States row or the United Kingdom's OAS cell, is not the same thing as that $12,000 exemption. Read the row, not a summary, before assuming nothing will be withheld or that a form is unnecessary.</p>
    <p>The recovery tax is a second charge, and only on OAS. The <a href="${RECOV}">recovery tax page</a> says you pay it if net world income is over the year's threshold and you live in a country where the non-resident tax on Canadian pensions is 25% or more. For 2025 that threshold on the page is $93,454. If the non-resident tax is lower than 25%, the same page says you do not file an Old Age Security Return of Income. The international taxes page instead says you may not need that return if you live in a country with a tax treaty, and that the return is due before April 30 when you do file it. Italy's OAS cell is 25% and Italy is a treaty country. This article does not decide which of those two sentences governs that case. The non-resident tax and the recovery tax together cannot exceed the OAS you receive. That cap is on the recovery tax page.</p>

    <h2 id="paid">How do you receive OAS or CPP outside Canada?</h2>
    <p>By direct deposit or by cheque, if you qualify to be paid abroad. The <a href="${MGT}">managing-pensions page</a> says direct deposit can go to a Canadian bank account or to a local account outside Canada in select countries, and that you can sign up at any time. If direct deposit is not available or not chosen, a cheque goes to the address on file, and not every country accepts cheques. Where local currency is offered, the Canadian-dollar entitlement stays the same and the local amount can change monthly because exchange rates change. If local currency is not supported, the cheque is in Canadian dollars. Posted cheques may take longer. The page says to wait 5 to 10 business days before contacting the program.</p>
    <p>Applying from outside Canada is a paper application. The <a href="${APPLY}">apply page</a> says to send it to the Service Canada office in your last province or territory of residence. The steps for someone who was signed up automatically while still in Canada, and the letter around a 64th birthday, are <a href="/blog/how-to-apply-for-oas/">how to apply for OAS</a>. The <a href="${RECV}">while-receiving page</a> says a person outside Canada can view information in My Service Canada Account but must contact Service Canada to update an address or banking details. It also says non-resident tax may be deducted, and that the rate depends on the country. That rate is the table above, not a figure this paragraph repeats.</p>
    <p>Tell Service Canada before a long absence. The while-receiving page says OAS and GIS may stop if you are outside Canada for more than 6 months and you do not qualify to be paid abroad. Contact them before you leave, and again when you return after more than 6 months, or an unreported absence can become an overpayment. The page says information is compared with the Canada Border Service Agency, which is the name printed there.</p>

    <h2 id="gis">Does GIS continue after you leave Canada?</h2>
    <p>Not past six months. The <a href="${QUAL}">qualify page</a> groups the Guaranteed Income Supplement, the Allowance and the Allowance for the Survivor as benefits you must live in Canada to receive, and the "paid outside Canada" cell says they are payable abroad for 6 months. The <a href="${GISW}">GIS receiving page</a> is sharper: you cannot collect the Guaranteed Income Supplement if you are outside Canada for more than 6 months. Contact Service Canada before that absence and when you return, so the restart is on the file and an overpayment is not left to be collected later. The same comparison with the Canada Border Service Agency is printed on that page.</p>
    <p>A 20-year OAS record does not carry GIS with it. OAS can continue for someone who meets the export test. GIS cannot, once the absence is longer than 6 months. The Allowance, which is the payment at 60 to 64, is in the same qualify-page group as GIS. How that benefit works inside Canada is <a href="/blog/oas-allowance-60-64-canada/">the Allowance and the Allowance for the Survivor</a>. How to get on GIS while you still live in Canada is <a href="/blog/how-to-apply-for-gis/">how to apply for the GIS</a>.</p>

    <h2 id="freeze">If you start OAS in Canada and then leave, what freezes?</h2>
    <p>The fraction freezes when payments start, and the right to be paid abroad depends on the years you already have. The <a href="${WHEN}">when-to-start page</a> says that once OAS has started, further years in Canada do not increase a partial pension. Starting at 65 with 22 years locks in 22/40. Returning later, or remaining in Canada after the start, does not reopen that fraction. The export test is separate: with 22 years you already clear 20, so the partial pension can be paid outside Canada. With 14 years you can be paid while you live in Canada, and you cannot be paid abroad unless an agreement fills the gap to 20. This paragraph does not turn 22 or 14 into a dollar. Both are inside the same 1/40 rule as the table, and both are illustrations of the freeze, not a second worked grid.</p>
    <p>Income can still change the deposit after you leave. OAS is taxable. The <a href="${PAY}">payment page</a> says it is subject to recovery tax when individual net annual income is higher than the threshold, and it prints $93,454 for 2025. High world income can claw the pension back whether you live in Canada or, where the recovery page's 25% country test is met, outside it. The mechanics of that 15% are <a href="/blog/oas-gis-clawback-canada/">the OAS clawback</a>. They are not a residence rule.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Do 10 years of residence keep OAS after leaving Canada?</h3>
    <p>No. Ten years after age 18 is the floor while you live in Canada. The <a href="${QUAL}">qualify page</a> pays OAS outside Canada with 20 or more years in Canada, unless a social security agreement fills that test. The amount at 10 years is still only 10/40 of a full pension.</p>
    <h3>Does 20 years abroad preserve a full OAS pension?</h3>
    <p>No. Twenty years meets the test to be paid outside Canada. The <a href="${WHEN}">when-to-start page</a> says 20 years after age 18 is 20 divided by 40, or 50% of the full pension. A full pension is 40 years. One-half of $762.50, this quarter's full maximum at 65 to 74 on the <a href="${PAY}">payment page</a>, is $381.25. That product is ours.</p>
    <h3>Does CPP stop after a move out of Canada?</h3>
    <p>Not for lack of residence. The <a href="${QUAL}">qualify page</a> says the CPP retirement pension can be paid outside Canada, with at least one valid contribution, and you must be at least 60. The amount follows the contribution record. Non-resident tax can still be withheld.</p>
    <h3>Is the non-resident tax always 25%?</h3>
    <p>25% is the usual rate, and it is the rate for every country the <a href="${TAX}">international taxes page</a> does not name. The United States row on that page is 0% for OAS and for CPP. The United Kingdom row is 0% for OAS and for a CPP pension, and 25% for a CPP or QPP death benefit. Other named countries are on the page. This article does not copy them all.</p>
    <h3>Does the Guaranteed Income Supplement continue overseas?</h3>
    <p>Only for a short absence. The <a href="${GISW}">GIS receiving page</a> says you cannot collect it if you are outside Canada for more than 6 months. A 20-year OAS record does not extend GIS. Call before the absence and again when you return.</p>
    <h3>Can OAS be applied for online from another country?</h3>
    <p>No. The <a href="${APPLY}">apply page</a> says an application from outside Canada must be on paper, sent to the Service Canada office in your last province or territory of residence. Someone already signed up before leaving updates an address or bank details by contacting Service Canada, not only inside the online account.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${QUAL}">Service Canada: pensions and benefits outside Canada, do you qualify</a>, reviewed December 3, 2026</li>
        <li><a href="${AGR}">Service Canada: social security agreements</a>, reviewed December 3, 2026</li>
        <li><a href="${TAX}">Service Canada: taxes on foreign and Canadian pensions outside Canada</a>, reviewed December 3, 2026</li>
        <li><a href="${MGT}">Service Canada: managing Canadian pensions outside Canada</a>, reviewed December 3, 2026</li>
        <li><a href="${ELIG}">Service Canada: Old Age Security, do you qualify</a>, reviewed December 3, 2026</li>
        <li><a href="${AMT}">Service Canada: Old Age Security, how much you could receive</a>, reviewed December 3, 2026</li>
        <li><a href="${WHEN}">Service Canada: Old Age Security, when to start</a>, reviewed December 3, 2026</li>
        <li><a href="${PAY}">Service Canada: Old Age Security payment amounts</a>, reviewed December 3, 2026</li>
        <li><a href="${APPLY}">Service Canada: Old Age Security, apply</a>, reviewed December 3, 2026</li>
        <li><a href="${RECV}">Service Canada: Old Age Security, while receiving</a>, reviewed December 3, 2026</li>
        <li><a href="${GISW}">Service Canada: Guaranteed Income Supplement, receiving your benefit</a>, reviewed December 3, 2026</li>
        <li><a href="${RECOV}">Service Canada: Old Age Security pension recovery tax</a>, reviewed December 3, 2026</li>
        <li><a href="${NR}">Canada Revenue Agency: non-residents of Canada</a>, reviewed December 3, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/oas-eligibility-deferral-canada/">OAS eligibility and deferral</a></li>
        <li><a href="/blog/oas-increase-age-75-canada/">OAS increase at 75</a></li>
        <li><a href="/blog/oas-gis-clawback-canada/">OAS clawback and GIS</a></li>
        <li><a href="/blog/how-to-apply-for-oas/">How to apply for OAS</a></li>
        <li><a href="/blog/how-to-apply-for-gis/">How to apply for the GIS</a></li>
        <li><a href="/blog/investing-when-leaving-canada-tfsa-rrsp/">Leaving Canada: TFSA, RRSP and investments</a></li>
        <li><a href="/blog/how-much-cpp-will-i-get/">How much CPP you will get</a></li>
        <li><a href="/blog/cpp-survivor-benefit-canada/">CPP survivor's pension</a></li>
        <li><a href="/blog/oas-allowance-60-64-canada/">The Allowance at 60 to 64</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The years in Canada decide the fraction. The country decides the withholding.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much, how to apply and what happens next for each major federal benefit, including Old Age Security, CPP and the Guaranteed Income Supplement. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/retiring-abroad-canadian/">Retiring abroad: residency, tax, OAS, CPP and the health card</a> &middot; <a href="/blog/cpp-death-benefit-canada/">CPP death benefit: who gets it and how to apply</a> &middot; <a href="/blog/cpp-childrens-benefit-canada/">CPP children's benefit: amounts, age limits and student rules</a> &middot; <a href="/blog/cpp-survivor-benefit-canada/">CPP survivor's pension and death benefit: who gets what</a></p>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const oasLivingOutsideCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'seniors-cpp-oas',
  slug: 'oas-living-outside-canada',
  title: 'OAS and CPP if You Live Outside Canada: Residency Rules and Payments Abroad',
  excerpt:
    'Abroad, OAS needs 20 years in Canada after 18, which is half a pension. CPP can be paid after one contribution. Non-resident tax is usually 25%.',
  content,
});
