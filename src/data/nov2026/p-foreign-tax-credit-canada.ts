import { batchFooter, batchPost } from './types';

const D = '2026-12-06';
const HUB = '/category/taxes/investment-tax/';
const L40500 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40500-federal-foreign-tax-credit.html';
const T2209 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2209.html';
const T2036 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2036.html';
const FOLIO = 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-5-international-residency/folio-2-foreign-tax-credits-deductions/income-tax-folio-s5-f2-c1-foreign-tax-credit.html';
const S20 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-20.html';
const L25600 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25600-additional-deductions.html';
const L11500 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11500-other-pensions-superannuation.html';
const L23200 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-23200-other-deductions.html';
const RRSP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/registered-retirement-savings-plan-rrsp.html';
const TFSA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/what.html';
const BOC = 'https://www.bankofcanada.ca/rates/exchange/';
const TREATY = 'https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html';

const disclaimer = `General education, not tax advice. The 2025 lines, Form T2209, Form T2036, the Bank of Canada conversion instructions, and the US Social Security deductions are from Canada Revenue Agency pages read on December 6, 2026. The 15% property-income rule is stated twice on purpose: subsection 20(11) of the Income Tax Act, consolidation current to November 12, 2026, and Income Tax Folio S5-F2-C1, which describes the limit as 15% of the income. The illustration incomes of $10,000, $2,500, $100,000, $8,000, and $1,400 are not a real return and not a filled-in Form T2209. Quebec's foreign tax credit is not Form T2036. Confirm the form for the year you are filing.`;

const content = `<div class="container">

    <div class="hook">
        Foreign tax already taken off a dividend or a pension is not a Canadian write-off just because it happened. <span class="highlight">The federal credit is the lesser of the foreign tax and the Canadian tax on that income, country by country.</span> This page, in the <a href="${HUB}">investment and capital gains tax</a> hub, is Form T2209 for the 2025 tax year, the 15% property limit, and where the tax goes by account.
    </div>

    <p>On the 2025 return the federal foreign tax credit is line 40500, from Form T2209. For each country it is the lesser of the foreign income or profits tax paid and the Canadian tax otherwise payable on the net income from that country, with non-business tax and business tax worked separately. Outside Quebec, the provincial non-business credit is Form T2036. Income and tax are reported in Canadian dollars.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The CRA's line 40500 page for the 2025 tax year says you enter the amount from line 12 of Form T2209 on line 40500. The form page offers a 2025 fillable PDF.</li>
            <li>Income Tax Folio S5-F2-C1 computes the non-business credit as the lesser of the foreign non-business tax and a fraction of Canadian tax otherwise payable. Unused non-business tax is not carried to another year. Unused business-income tax can be.</li>
            <li>Subsection 20(11) lets an individual deduct foreign tax on income from property other than real or immovable property to the extent the Act's formula allows. The folio describes that extent as tax above 15% of the gross income. The Act's cross-reference is quoted below, because it does not use the word income in paragraph (b).</li>
            <li>Subsection 20(12) is a deduction in computing income for non-business-income tax you claim. Tax you deduct there is left out of the credit. The 2025 line 23200 page does not name either subsection.</li>
            <li>A TFSA and an RRSP usually keep the investment income off the return. Line 40500 requires the income to have been included. The account choice that avoids the withholding is a different article.</li>
            <li>US Social Security is reported in full on line 11500. The 2025 line 25600 page allows a deduction of 15% of the benefits, or 50% if the pre-1996 residency test on that page is met. Treaty-exempt income deducted on line 25600 is left out of Form T2209.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the credit is</a></li>
            <li><a href="#two">Non-business and business</a></li>
            <li><a href="#fifteen">The 15% limit</a></li>
            <li><a href="#example">A worked limit</a></li>
            <li><a href="#province">The provincial credit</a></li>
            <li><a href="#dollars">Canadian dollars</a></li>
            <li><a href="#accounts">Which account</a></li>
            <li><a href="#pensions">Pensions and Social Security</a></li>
            <li><a href="#lines">Lines on the 2025 return</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is the federal foreign tax credit on a 2025 return?</h2>
    <p>A reduction of Canadian tax for foreign income or profits tax you paid on income you included on your Canadian return. The CRA's <a href="${L40500}">line 40500 page</a> is marked for the 2025 tax year. It says you can generally claim the credit if you were a resident of Canada at any time in the year and you included foreign-source income on which you paid non-business or business tax to a foreign country. A tax treaty may affect whether you are eligible. The amount depends on the type and source of the income and on the eligible foreign tax paid.</p>
    <p>You calculate the federal amount on <a href="${T2209}">Form T2209, Federal Foreign Tax Credits</a>. The form page, read the same day, offers the 2025 fillable PDF and lists earlier years underneath it. The line 40500 page says that, in most cases, for each foreign country, you claim whichever is less: the foreign income tax you actually paid, or the tax otherwise payable in Canada on your net income from that country. Enter the amount from line 12 of Form T2209 on line 40500.</p>
    <p>That one-sentence "whichever is less" is the filing instruction. <a href="${FOLIO}">Income Tax Folio S5-F2-C1</a> is the technical chapter behind it. The folio says section 126 makes the credit available to a person who is resident in Canada at any time in the year, and in limited cases to a former resident. The credit is a deduction from Canadian tax otherwise payable, not a deduction in computing income. It is relief from paying full tax to both countries on the same income. The folio says it does not replace the Act, and that the reader should apply it in light of the law in force for the year.</p>
    <p>Which account should hold a US stock is <a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account</a>. Listing the property because its cost is over the T1135 threshold is <a href="/blog/foreign-property-t1135-canada/">Form T1135</a>. This page starts after the income is already on the return.</p>

    <h2 id="two">How do non-business tax and business tax differ?</h2>
    <p>They are two credits, and each country is its own calculation. The folio says you make separate calculations for foreign non-business-income tax and foreign business-income tax, and, within each, generally one calculation per foreign country. The maximum for either is essentially the lesser of the foreign income or profits tax paid for the year and the Canadian tax otherwise payable that pertains to that foreign income. A further limit applies only to the business-income credit: non-business credits for the year are taken first. The folio explains that ordering as a way to preserve the business-income tax that can be carried to other years.</p>
    <p>For a full-year resident, the folio writes the non-business limit as foreign non-business income divided by worldwide income, times Canadian tax otherwise payable. In the folio's symbols, that is foreign non-business income divided by WI(1), times CTOP(a). The credit is the lesser of that product and the foreign non-business tax. Foreign non-business income is a net amount under the Act, not the gross amount on a foreign slip, and not the amount computed under the foreign country's rules. Capital gains are non-business income for this purpose. The folio says a capital gain or loss from a deemed disposition is allocated to Canada, not to the foreign country, unless a treaty rule the folio discusses moves the source.</p>
    <p>The business-income credit is the least of three amounts: the foreign business-income tax, a Canadian-tax fraction on the foreign business income, and a remainder that forces the non-business credits to be deducted first. The folio says the portion of business-income tax that does not become a credit for the year can be an unused foreign tax credit and applied to other years. The portion of non-business tax that does not fit cannot be carried to another year. The folio does not, in the paragraphs that state that contrast, print the number of years in the carry. This page does not invent one. Corporations use a T2 schedule the folio names. Trusts use Form T3FFT. Other taxpayers use Form T2209.</p>
    <p>Tax has to be income or profits tax, and it has to be paid by you. The folio says an amount withheld by the payer is considered paid by the recipient when it is withheld, and a later refund is not tax paid. Your share of tax paid by a partnership is generally your share of the partnership's income. A tax that is really someone else's liability is not your credit. Keep the evidence. The line 40500 page says electronic filers keep the documents in case the CRA asks, and paper filers attach Form T2209, official receipts, and a note that shows the calculations. If you paid tax to the United States, that page also asks for a W-2, Form 1040, a US tax account transcript, and any other supporting document that applies. Documents in another language need an English or French translation that meets the conditions on that page.</p>

    <h2 id="fifteen">What is the 15% limit, and what do subsection 20(11) and subsection 20(12) deduct?</h2>
    <p>For an individual, foreign tax on income from property other than real or immovable property is not all eligible for the credit. The folio says non-business-income tax cannot include any portion that is deductible under subsection 20(11), whether or not you actually deduct it. It then states the rule it is applying: only foreign income or profits tax paid by an individual, including a trust, on foreign-source income from property other than real or immovable property, in excess of 15% of that income, is deductible under subsection 20(11). The income in that sentence is gross income under the Act, not income net of the foreign tax. Tax on income from the disposition or rental of real or immovable property is not under that 15% cap. The folio says only individuals, including trusts, are subject to the cap. Other taxpayers can include all of the foreign income or profits tax on property income in non-business-income tax, subject to the rest of section 126.</p>
    <p>The Act's sentence is narrower in its wording than that summary, and it is worth reading beside the folio. <a href="${S20}">Subsection 20(11)</a>, in the consolidation current to November 12, 2026, says that in computing an individual's income from a property other than real or immovable property, for a taxation year after 1975, that is income from a source outside Canada, there may be deducted the amount by which the tax described in paragraph (a) exceeds "15% of the amount referred to in paragraph 20(11)(a)." Paragraph (a) is such part of any income or profits tax paid by the taxpayer to the government of a country other than Canada as may reasonably be regarded as having been paid in respect of an amount included in computing the taxpayer's income from the property. The amount in paragraph (a) is that tax, not the income. The folio is the CRA's statement that the deductible excess is tax above 15% of the gross income, and that the excess is left out of the credit. The illustration further down follows the folio, and it says so. It is not a claim that paragraph (b) of the statute uses the word income.</p>
    <p>This 15% is not the treaty cap on dividends. <a href="${TREATY}">Article X of the Canada-US convention</a> says that where the beneficial owner is a resident of the other country, the tax on dividends shall not exceed 5 percent of the gross amount if the beneficial owner is a company that owns at least 10 per cent of the voting stock, and 15 per cent of the gross amount in all other cases. Portfolio dividends are in that second group, subject to the rest of the article, including the permanent-establishment rule and the limitation-on-benefits article. That withholding rule is explained in the <a href="/blog/us-withholding-tax-by-account-canada/">withholding guide</a>. Subsection 20(11) is a Canadian deduction. On the folio's reading it is for tax above 15% of property income. They can both matter on the same dividend. They are not the same rule. A dividend withheld at the treaty's 15 per cent rate is often already inside the folio's 15% description, so subsection 20(11) has nothing to remove. A withholding above that, on property income that is not real property, is the case the folio is describing.</p>
    <p>Subsection 20(12) is the deduction you claim instead of a credit. The Act allows, in computing income from a business or property of a taxpayer resident in Canada at any time in the year, an amount the taxpayer claims that does not exceed the non-business-income tax paid for the year to a foreign government in respect of that income. The definition is subsection 126(7), read without paragraphs (c) and (e) of the definition of non-business-income tax. The folio says an amount deducted under subsection 20(12) is excluded from non-business-income tax for the credit, and that the deduction is the relief when the credit cannot absorb the tax and you do not get a dollar-for-dollar reduction of Canadian tax. You do not deduct the same dollar under subsection 20(12) and claim it on Form T2209. The folio also says amounts deducted under subsection 20(11) or subsection 20(12) reduce foreign non-business income in the fraction. The <a href="${L23200}">line 23200 page</a> for the 2025 return lists other deductions and does not name subsection 20(11) or subsection 20(12). Where a software program places the deduction is not printed on that page.</p>

    <h2 id="example">How does the T2209 limit work on illustration income?</h2>
    <p>Two labelled illustrations follow the folio, not a real return. The first is the folio's 15% of gross income. The second is the fraction. Neither is the folio's own numerical example.</p>
    <div class="example-box">
        <p class="did-you-know" data-info-gain>Illustration, not a filled-in Form T2209, for the 2025 tax year, following the folio's 15% of gross income and its non-business fraction. Foreign property income of $10,000 and foreign tax of $2,500 leaves $1,000 above 15% of the income. A separate illustration uses worldwide income of $100,000. Foreign non-business income is $10,000. Canadian tax otherwise payable is $8,000. Foreign non-business tax is $1,400. The credit is $800.</p>
        <p>First illustration, the folio's reading of subsection 20(11). The income is from property other than real or immovable property. Gross income under the Act is $10,000. Foreign income or profits tax on it is $2,500. Fifteen percent of $10,000 is $1,500. The excess is $1,000. The folio says that excess is deductible under subsection 20(11) and is excluded from non-business-income tax for the credit whether or not you deduct it. The $1,500 that does not exceed 15% of the income can still be non-business-income tax, and it is still subject to the fraction. If you deduct the $1,000 the folio says foreign non-business income in the fraction is reduced by that deduction as well.</p>
        <p>Second illustration, the fraction only. Assume the foreign tax is already inside the folio's 15% description, so no subsection 20(11) amount is in the file. Worldwide income for the formula is $100,000. Foreign non-business income from one country is $10,000. Canadian tax otherwise payable is $8,000. Those three figures are illustration inputs, not a bracket calculation. Foreign non-business tax is $1,400. That is under 15% of $10,000. The fraction is $10,000 divided by $100,000 times $8,000. That product is $800. The credit is the lesser of $1,400 and $800. The credit is $800. The $600 that does not fit cannot be carried to another year. Subsection 20(12) is the deduction the Act allows you to claim for non-business-income tax, and the folio says tax you deduct there is left out of the credit. The $600 is the unused portion of this illustration. It is not a line this page can assign, because the 2025 line 23200 page does not name the subsection.</p>
    </div>

    <h2 id="province">Where does the provincial foreign tax credit go?</h2>
    <p>On Form T2036 if you lived outside Quebec at the end of the year, and only for non-business tax. The <a href="${T2036}">Form T2036 page</a> says the form calculates the non-business foreign tax credit you can deduct from the income tax payable to the province or territory where you lived at the end of the year. The 2025 fillable PDF is the current download on that page. The line 40500 page says residents of a province or territory other than Quebec enter the T2036 amount on the applicable line of their Form 428. It names a separate Form 428 for Alberta, British Columbia, Manitoba, New Brunswick, Newfoundland and Labrador, the Northwest Territories, Nova Scotia, Nunavut, Ontario, Prince Edward Island, Saskatchewan, and Yukon. It does not print the line number on each of those forms on the page read for this article. The applicable line is the one on the form for the province where you lived.</p>
    <p>Quebec is not Form T2036. The line 40500 page says a Quebec resident does not complete Form T2036 and should refer to Revenu Québec for Quebec's foreign tax credit. This page did not open a Revenu Québec return. The federal credit on line 40500 is still the federal credit. The provincial credit does not replace it, and the folio's business-income carry does not become a provincial non-business credit just because Form T2036 exists. Form T2036's own description is non-business tax.</p>

    <h2 id="dollars">How do you convert foreign dividends, interest, and tax into Canadian dollars?</h2>
    <p>Use the rate the CRA page for that income tells you to use, and use the same rate for the tax as for the income. The line 40500 page says foreign income and foreign taxes must be converted to Canadian dollars using the <a href="${BOC}">Bank of Canada</a> exchange rate in effect on the day the amounts arose. If you received a monthly pension or multiple payments at different times during the year, use the average annual exchange rate. It points to the Bank of Canada for the average monthly rate and the daily rate, and it points to the folio for more on converting the tax. The <a href="${L11500}">line 11500 page</a> gives the same day-of-receipt rule for a foreign pension, and the average annual rate if the pension arrived at different times. Report the gross pension. Do not subtract the foreign tax from the income. The credit, if any, is claimed when you calculate federal and provincial or territorial tax.</p>
    <p>The folio is more specific, and it is not worded as a single rule. For the credit, it says the foreign tax in a foreign currency should be converted at the same rate as the income. For business income, that can be the average rate for the month, quarter, half-year, or year, matching how you report the income. For investment income subject only to a tax similar to Part XIII, it says the rate on the date of receipt, and that the average rate for the month or the mid-month rate would usually be acceptable. For salary, the average rate for the months in which it was earned. For a capital gain, a rate that approximates the rate when the gain was realized. It also says you may use the spot rate on the day the income and the tax arose, under the rule in section 261 that the folio cites, and that the method should be consistent from year to year. A difference between the Canadian-dollar tax used for the credit and the Canadian-dollar amount later paid to settle it can be a foreign-exchange gain or loss under the rules the folio cites. This page does not print a Bank of Canada rate. The rate for your payment date is on the Bank of Canada page the CRA links.</p>

    <h2 id="accounts">Where does foreign tax go in a taxable account, an RRSP, and a TFSA?</h2>
    <p>Onto Form T2209 only if the income was included on the Canadian return. That is the condition on the line 40500 page. The three rows apply that condition to the CRA's description of each account. They are not a second withholding table. The withholding table, including the treaty exemption for an RRSP that holds the US security directly, is the <a href="/blog/us-withholding-tax-by-account-canada/">account guide</a>.</p>
    <div class="table-wrapper">
        <table>
            <caption>Where foreign tax goes, using the 2025 line 40500 test and the CRA's description of each account. Not a filled-in return.</caption>
            <thead><tr><th>Account</th><th>Is the investment income on the T1?</th><th>Where the foreign tax goes</th></tr></thead>
            <tbody>
                <tr><td>Taxable, non-registered</td><td>Yes. Foreign dividends, interest, and taxable capital gains are income. Report the gross amount in Canadian dollars.</td><td>Non-business tax can go on Form T2209 and, outside Quebec, Form T2036, subject to the fraction and the folio's 15% property rule. Tax above that 15% reading is the subsection 20(11) deduction. Tax that does not fit the credit can be claimed under subsection 20(12) and is then left out of the credit.</td></tr>
                <tr><td>RRSP</td><td>Usually no, while the funds stay in the plan. The CRA's <a href="${RRSP}">RRSP page</a> says income you earn in the RRSP is usually exempt from tax as long as the funds remain in the plan, and that you generally pay tax when you receive payments from the plan.</td><td>The line 40500 test is income included on the return. Earnings left in the plan are not that inclusion, so this page does not put foreign tax withheld inside the RRSP on Form T2209 for that year. A later withdrawal is RRSP income on its own slip. This page does not find an instruction that reprints the old foreign tax on that slip.</td></tr>
                <tr><td>TFSA</td><td>Generally no. The CRA's <a href="${TFSA}">What is a TFSA</a> page says interest, dividends, and capital gains in the account are generally tax-free, including on withdrawal.</td><td>Tax-free income is not income included on the return. The line 40500 credit does not attach to it. Foreign tax withheld inside the TFSA is not recovered on Form T2209 on the pages read here.</td></tr>
            </tbody>
        </table>
    </div>
    <p>The folio is direct about these two accounts. It says income earned in a TFSA or in an RRSP is not counted for a foreign tax credit, and that foreign taxes paid on foreign income earned on qualifying investments held in an RRSP or through a TFSA are not counted either.</p>
    <p>A taxable account is also where the character of the income still matters: interest in full, a dividend with whatever foreign tax the slip shows, a capital gain only in part. How those characters are taxed in Canada is <a href="/blog/tax-efficient-investing/">tax-efficient investing</a>, <a href="/blog/interest-income-tax-canada/">interest income</a>, and <a href="/blog/capital-gains-tax-canada/">capital gains</a>. The credit does not change the character. It only limits how much of the foreign tax reduces Canadian tax on income you already included.</p>

    <h2 id="pensions">How are foreign pensions and US Social Security reported?</h2>
    <p>In Canadian dollars, gross, on line 11500, with any treaty exemption on line 25600 rather than as a reduction of the income. The line 11500 page says to report the gross foreign pension and to identify the type and the country on a note with a paper return. If you paid foreign tax on the pension, you may be able to claim a foreign tax credit on line 40500. Do not subtract that tax from the income. The same page says the CRA cannot refund taxes paid to a foreign country. Depending on the country and the treaty, you may be able to stop the tax from being withheld by providing certification of residency. If part of the pension is tax-free in Canada because of a treaty, the deduction is line 25600. The page tells you to contact the CRA if you do not know whether any part is tax-free. Amounts from a US individual retirement arrangement, or a conversion to a Roth IRA, are a separate sentence on that page: contact the CRA.</p>
    <p>US Social Security is on the same line, and the deduction is specific. Report the full amount, in Canadian dollars, of the benefits and of any US Medicare premiums paid on your behalf. The <a href="${L25600}">line 25600 page</a> says that under the Canada-US tax treaty you can claim a deduction equal to 15% of the US Social Security benefits, including US Medicare premiums paid on your behalf, that you reported on line 11500. If you have been a resident of Canada receiving those benefits continuously during a period starting before January 1, 1996, and ending in 2025, the deduction is 50% of the benefits received in 2025. The same 50% deduction can apply to benefits related to a deceased person if the three conditions on that page are met: the person was your spouse or common-law partner immediately before death, the deceased had been a resident of Canada receiving benefits to which paragraph 5 of Article XVIII applied continuously from before January 1, 1996, until death, and you have been a resident of Canada receiving benefits continuously from the death through 2025. The line 11500 page says benefits paid to your children are their income even if you received the payments. The line 40500 page says that if you deducted an amount on line 25600 for income that is not taxable in Canada under a treaty, you do not report that income, or any tax withheld from it, in the federal foreign tax credit calculation. The 15% or 50% US Social Security amount deducted on line 25600 is the treaty exemption. It is not also a credit.</p>

    <h2 id="lines">Which lines of the 2025 return carry these amounts?</h2>
    <p>Line 40500 for the federal credit, the applicable line of Form 428 for the provincial credit outside Quebec, line 11500 for a foreign pension and for US Social Security, and line 25600 for the treaty deduction. Those are the lines the CRA pages named above print for the 2025 tax year. Form T2209 produces the federal credit. Its line 12 is what moves to line 40500. Form T2036 produces the provincial non-business credit for a resident of a province or territory other than Quebec. Subsection 20(11) and subsection 20(12) are deductions in computing income. The line 23200 page does not name them, so this page does not tell you to type them there. Business-income tax that becomes an unused credit is carried under the folio's description of unused foreign tax credits, on whatever schedule the form for that carry uses. The number of years is not restated here.</p>
    <p>A change to a return that already claimed the wrong foreign tax, or omitted it, is the usual adjustment process, not a new credit invented on a letter. That process is <a href="/blog/change-tax-return-refile-t1-adj/">changing a return the CRA has assessed</a>. US estate tax on death is not this credit. The treaty treats it as a deduction from Canadian tax in the year of death. That page is <a href="/blog/us-estate-tax-canadians/">US estate tax for Canadians</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can the full foreign tax that was withheld be claimed?</h3>
    <p>Only if it is eligible non-business or business tax and it is not more than the Canadian tax otherwise payable on that foreign income. The line 40500 page says you claim whichever is less. The folio's fraction is how "tax otherwise payable on that income" is computed for non-business tax. Unused non-business tax does not carry forward.</p>
    <h3>Is the 15% limit the same as the US dividend withholding rate?</h3>
    <p>No. The folio's 15% is a Canadian limit on how much foreign tax on property income, other than real property, can sit in the credit. The treaty rate on a portfolio dividend is a US limit on the tax the United States may withhold. A dividend already withheld at that treaty rate is often inside the Canadian limit. A higher withholding on property income is the subsection 20(11) case, on the folio's reading.</p>
    <h3>Is foreign tax withheld inside a TFSA or an RRSP claimed on the return?</h3>
    <p>Not on the pages read here. Both accounts generally keep the investment income off the return, and line 40500 requires the income to have been included. The RRSP page says the income is usually exempt while it stays in the plan. The TFSA page says the interest, dividends, and capital gains are generally tax-free.</p>
    <h3>Does US Social Security get a foreign tax credit?</h3>
    <p>The line 25600 page gives a deduction of 15%, or 50% if the pre-1996 test is met, against benefits you reported on line 11500. The line 40500 page says income you deducted on line 25600 as treaty-exempt, and any tax withheld from it, stays out of the credit calculation. Report the gross benefit. Do not net the deduction off the slip before you enter line 11500.</p>
    <h3>Which exchange rate is used for a monthly foreign pension?</h3>
    <p>The average annual Bank of Canada rate, on both the line 40500 page and the line 11500 page, when the pension arrived at different times during the year. A single payment uses the rate on the day you received it. The folio allows other methods for other kinds of income and says to use them consistently. This page does not print a rate.</p>
    <h3>Does Quebec use Form T2036?</h3>
    <p>No. The line 40500 page says a Quebec resident does not complete Form T2036 and refers you to Revenu Québec. The federal credit is still line 40500. This page does not describe Quebec's form.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${L40500}">Canada Revenue Agency: line 40500, federal foreign tax credit, 2025 tax year</a>, reviewed December 6, 2026</li>
        <li><a href="${T2209}">Canada Revenue Agency: Form T2209, Federal Foreign Tax Credits</a>, reviewed December 6, 2026</li>
        <li><a href="${T2036}">Canada Revenue Agency: Form T2036, Provincial or Territorial Foreign Tax Credit</a>, reviewed December 6, 2026</li>
        <li><a href="${FOLIO}">Canada Revenue Agency: Income Tax Folio S5-F2-C1, Foreign Tax Credit</a>, reviewed December 6, 2026</li>
        <li><a href="${S20}">Justice Laws: Income Tax Act, section 20, including subsections 20(11) and 20(12)</a>, current to 2026-11-12, reviewed December 6, 2026</li>
        <li><a href="${L11500}">Canada Revenue Agency: line 11500, other pensions and superannuation</a>, reviewed December 6, 2026</li>
        <li><a href="${L25600}">Canada Revenue Agency: line 25600, additional deductions</a>, reviewed December 6, 2026</li>
        <li><a href="${L23200}">Canada Revenue Agency: line 23200, other deductions, 2025 return</a>, reviewed December 6, 2026</li>
        <li><a href="${RRSP}">Canada Revenue Agency: Registered Retirement Savings Plan (RRSP)</a>, reviewed December 6, 2026</li>
        <li><a href="${TFSA}">Canada Revenue Agency: What is a TFSA</a>, reviewed December 6, 2026</li>
        <li><a href="${BOC}">Bank of Canada: exchange rates</a>, the rate source named on the CRA line 40500 and line 11500 pages, reviewed December 6, 2026</li>
        <li><a href="${TREATY}">Department of Finance Canada: Convention between Canada and the United States, consolidated, Article X</a>, reviewed December 6, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account</a></li>
        <li><a href="/blog/foreign-property-t1135-canada/">Form T1135: reporting foreign property</a></li>
        <li><a href="/blog/us-estate-tax-canadians/">US estate tax for Canadians</a></li>
        <li><a href="/blog/interest-income-tax-canada/">How interest income is taxed</a></li>
        <li><a href="/blog/capital-gains-tax-canada/">Capital gains tax in Canada</a></li>
        <li><a href="/blog/tax-efficient-investing/">Tax-efficient investing</a></li>
        <li><a href="/blog/buying-us-stocks-from-canada/">Buying US stocks from Canada</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">Changing a return the CRA has assessed</a></li>
        <li><a href="/blog/american-depositary-receipts-canada/">American depositary receipts for Canadians</a></li>
        <li><a href="/blog/international-investing-risks-canadians/">International investing risks for Canadians</a></li>
        <li><a href="/blog/exchange-rates-for-foreign-investments-tax-canada/">Exchange rates for foreign investments</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The credit is a ceiling. The return around it is the rest of the tax.</strong></p>
        <p>Brackets, slips, and the foreign income beside them are the 2026 tax guide. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/us-citizen-living-in-canada-taxes/">U.S. citizens living in Canada: what to file on both sides</a> &middot; <a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account</a> &middot; <a href="/blog/foreign-property-t1135-canada/">Form T1135</a> &middot; <a href="/blog/interest-income-tax-canada/">Interest income</a> &middot; <a href="/blog/capital-gains-tax-canada/">Capital gains</a> &middot; <a href="/blog/us-estate-tax-canadians/">US estate tax for Canadians</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const foreignTaxCreditCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'investment-tax',
  slug: 'foreign-tax-credit-canada',
  title: 'Foreign Tax Credit in Canada: Claiming Tax Paid Abroad (Form T2209)',
  excerpt:
    'How the 2025 federal foreign tax credit works on Form T2209, the 15% property-income limit, Form T2036, and where foreign tax goes by account.',
  content,
});
