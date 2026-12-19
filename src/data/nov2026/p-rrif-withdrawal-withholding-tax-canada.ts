import { batchFooter, batchPost } from './types';

const D = '2026-12-04';
const HUB = '/category/retirement/decumulation-rrif/';
const FAQ = 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/registered-retirement-savings-plans-registered-retirement-income-funds-rrsps-rrifs/registered-retirement-savings-plans-registered-retirement-income-funds-rrsps-rrifs.html';
const REG = 'https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-103.html';
const RC = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4157/deducting-income-tax-on-pension-other-income-filing-t4a-slip-summary.html';
const T4079 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4079/t4rsp-t4rif-guide.html';
const FACTOR = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/t4rsp-t4rif-information-returns/payments/chart-prescribed-factors.html';
const RECEIVE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-retirement-income-fund-rrif/receiving-income-a-rrif.html';
const RQ = 'https://www.revenuquebec.ca/en/businesses/source-deductions-and-employer-contributions/calculating-source-deductions-and-contributions/special-cases-source-deductions-and-employer-contributions/payments-from-an-rrsp-a-vrsp-a-prpp-or-a-rrif/';
const T4061 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4061/nr4-non-resident-tax-withholding-remitting-reporting.html';
const T4058 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4058/non-residents-income-tax.html';
const PENSION = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/pension-income-splitting/eligible-pension-income.html';
const L314 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31400-pension-income-amount.html';
const R25 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html';

const disclaimer = `General education, not tax, pension, or financial advice. Resident withholding on a RRIF is taken from the Canada Revenue Agency's registered-plans FAQ, Guide RC4157 (2026), and Guide T4079, all read on December 4, 2026. Those guides withhold on the excess only, at 10, 20, or 30 percent, and at 5, 10, or 15 percent as the federal slice in Quebec. Income Tax Regulations subsection 103(4), current to 2026-11-12, is the employer-to-employee lump-sum table, including 7, 13, and 20 percent where the employee reports for work in a province other than Quebec. Subsection 103(6), at paragraph (d.1), includes a lifetime RRIF payment, except the minimum, in the definition that subsection (4) uses. The illustration follows the CRA guides, not that employer table. Quebec's 14 percent single-payment rate, and the usual method for a periodic excess, are on Revenu Québec's page. The 25 percent figure is the Part XIII rate in Guide T4061, not a treaty rate. The worked RRIF uses an example fair-market value and example marginal rates of 20 percent and 30 percent. Those rates are not a province's brackets. The pension income amount of $2,000 is the federal figure on the 2025 line 31400 page. A 2026 pension income amount was not on that page. Confirm the slip and your carrier's rate before you rely on a number.`;

const content = `<div class="container">

    <div class="hook">
        The percentage on a RRIF deposit is not the tax on that payment. <span class="highlight">Nothing is withheld on the yearly minimum. Tax is withheld only on the extra, and even that percentage is a prepayment.</span> This page, in our <a href="${HUB}">RRIF and decumulation hub</a>, is the withholding: the minimum, the lump-sum bands, Quebec, non-residents, and why the April bill can still show up.
    </div>

    <p>No tax is withheld on the yearly RRIF minimum. The Canada Revenue Agency withholds only on the amount above that minimum, at the lump-sum rates on its registered-plans FAQ: 10, 20, or 30 percent, and 5, 10, or 15 percent as the federal slice in Quebec. That withholding is a prepayment. The whole payment, including the minimum, is income on the return.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${T4079}">Guide T4079</a> tells the carrier to withhold on the excess paid during the annuitant's lifetime and not to withhold on the minimum. The <a href="${FAQ}">registered-plans FAQ</a> says the same thing and calls the rates estimates.</li>
            <li><a href="${RC}">Guide RC4157</a> prints 10 percent up to and including $5,000, 20 percent over $5,000 up to and including $15,000, and 30 percent over $15,000, with 5, 10, and 15 percent in Quebec. The FAQ prints the same three rates. <a href="${REG}">Subsection 103(4)</a> is a different table: an employer withholding from an employee, at 7, 13, and 20 percent where the employee reports for work in any province other than Quebec. The illustration uses the CRA rates.</li>
            <li>One request paid as monthly instalments is withheld at the rate for the whole excess, not the rate for one month. A later, separate request is withheld on its own excess. The FAQ says a string of requests made to shrink the rate can be treated as one request.</li>
            <li><a href="${RQ}">Revenu Québec</a> does not withhold on the minimum. On a single payment it withholds 14 percent of the excess. On a periodic payment it says to use the usual method on the excess, and it does not print a flat percentage for that method.</li>
            <li>A non-resident is not on that resident scale. <a href="${T4061}">Guide T4061</a> says Part XIII tax is 25 percent unless the Act or a treaty lowers it. This page does not quote a treaty rate.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#minimum">The minimum</a></li>
            <li><a href="#rates">The rates on the excess</a></li>
            <li><a href="#gap">Section 103 and the CRA guides</a></li>
            <li><a href="#quebec">Quebec</a></li>
            <li><a href="#instalments">Monthly payments</a></li>
            <li><a href="#prepay">Prepayment, not the bill</a></li>
            <li><a href="#nonresident">Non-residents</a></li>
            <li><a href="#td1">Asking for more, or for none</a></li>
            <li><a href="#pension">Pension credit and splitting</a></li>
            <li><a href="#example">Worked example</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="minimum">Is any tax withheld on the RRIF minimum?</h2>
    <p>No. <a href="${T4079}">Guide T4079</a> says the carrier withholds tax from the excess paid during the annuitant's lifetime and does not withhold income tax from the minimum. The <a href="${FAQ}">registered-plans FAQ</a> says income tax must be withheld on amounts in excess of the minimum using the lump-sum rates, and that no withholding is required on minimum amounts. <a href="${REG}">Subsection 103(6)</a>, at paragraph (d.1), includes a lifetime payment from the annuitant's RRIF in the lump-sum definition for subsection 103(4) only to the extent it is not the minimum amount for the year.</p>
    <p>The minimum still exists, and it is still income. <a href="${T4079}">Appendix D of Guide T4079</a> says the carrier calculates it by multiplying the fair market value of the property in the RRIF at the start of the year by a prescribed factor. The factor depends on the age at the beginning of the year, or on a spouse's or common-law partner's age if that election was made when the RRIF was set up and that person was younger. The guide also says the factor can be calculated by dividing 1 by 90 minus the age in whole years. The <a href="${FACTOR}">prescribed-factor chart</a> uses that formula when the age is 70 or younger. At 71, in the column for all other RRIFs, the factor is 0.0528. The full age table, and the choice to use a younger spouse's age, is <a href="/blog/rrif-minimum-withdrawal/">RRIF minimum withdrawals</a>. This page uses one factor, for one illustration, and does not reprint the table.</p>
    <p><a href="${RECEIVE}">The CRA's receiving-income page</a> says the payout starts the year after the RRIF is opened, that you can take more than the minimum and not less, and that you report the amounts on line 11500 if you were 65 or older at year-end or you received them because your spouse or common-law partner died. Otherwise they go on line 13000. Withholding does not choose the line. Opening the RRIF, and the year the minimum begins, is <a href="/blog/rrsp-to-rrif-conversion/">the RRSP-to-RRIF conversion</a>.</p>

    <h2 id="rates">What percentage is withheld on the amount above the minimum?</h2>
    <p>On a resident payment, the <a href="${FAQ}">FAQ's withholding-rate list</a> is 10 percent (5 percent for Quebec) on amounts up to $5,000, 20 percent (10 percent for Quebec) on amounts over $5,000, and 30 percent (15 percent for Quebec) on amounts over $15,000. The middle sentence does not repeat the ceiling. <a href="${RC}">Guide RC4157</a> states the bands with the ceiling included: 10 percent (5 percent for Quebec) on amounts up to and including $5,000, 20 percent (10 percent for Quebec) on amounts over $5,000 up to and including $15,000, and 30 percent (15 percent for Quebec) on amounts over $15,000. RC4157 calls those federal and provincial or territorial composite rates, and it says a payer combines the lump-sum payments it has paid or expects to pay in the calendar year when it picks the rate. An amount above the RRIF minimum is one of the lump sums that guide lists.</p>
    <p>The rate is applied to the excess, not to the minimum sitting inside the same deposit. A payment of the minimum plus a small extra is not withheld on the whole deposit. <a href="${RQ}">Revenu Québec</a> says the minimum portion is not subject to source deductions whether the payment is periodic or a single payment. The federal guides say the same thing about the minimum. The ordinary RRSP withdrawal, which has no minimum to exclude, is a different article: <a href="/blog/rrsp-withdrawal-tax-by-province/">RRSP withdrawal tax</a>.</p>
    <p>The FAQ says these rates are only estimates. Because nothing is withheld on the minimum, it says annuitants have to pay the tax on those payments no later than April 30 of the following year, unless they have to make instalment payments. The instalment rules, including who is notified, are <a href="/blog/quarterly-tax-instalments/">quarterly tax instalments</a>. This page does not restate the dollar test for instalments.</p>

    <h2 id="gap">Does section 103 use the same rates as the CRA guides?</h2>
    <p>No. <a href="${REG}">Subsection 103(4)</a> applies when an employer pays a lump sum to an employee who is resident in Canada, and the amount is withheld in lieu of the section 102 deduction. The percentage depends on where the employee reports for work at an establishment of the employer. If the payment does not exceed $5,000, the regulation says 5 percent in Quebec, 7 percent in any other province, and 10 percent in Canada beyond the limits of any province or outside Canada. Over $5,000 and not over $15,000, it says 10 percent, 13 percent, and 20 percent in that same order. Over $15,000, it says 15 percent, 20 percent, and 30 percent. The consolidation was current to 2026-11-12.</p>
    <p><a href="${REG}">Subsection 103(6)</a>, at paragraph (d.1), says that, for the purposes of subsection (4), a lump sum includes a payment under the annuitant's RRIF during the annuitant's lifetime, other than the part that is the minimum. The percentage rule stays written as an employer paying an employee. The <a href="${FAQ}">registered-plans FAQ</a> and <a href="${RC}">Guide RC4157</a> are the rate instructions for a payer of RRIF amounts, and <a href="${T4079}">Guide T4079</a> points the carrier to RC4157 for those rates. They print the composite 10, 20, and 30 percent, and 5, 10, and 15 percent in Quebec, on the excess. This page uses those CRA rates for a payment from a carrier. It does not treat the regulation's <a href="${REG}">7, 13, and 20 percent</a> as a second rate those guides tell the carrier to withhold.</p>
    <p>Subsection 103(5) reduces a subsection (4) payment before the percentage is applied, when the payment would be pension income for the pension credit, reading that definition without subparagraphs (a)(ii) and (iii). The reduction is the lesser of $1,000 and the payment when the payment does not exceed the indexed threshold in paragraph (a) of subsection 117(2). Above that threshold and not above $61,509, the reduction is $727. Above $61,509 and not above $100,000, it is $615. Above $100,000, it is $552. The FAQ and RC4157 do not apply those reductions to the RRIF bands. The illustration further down follows the guides and does not subtract them.</p>

    <h2 id="quebec">How does Quebec withhold on a RRIF?</h2>
    <p>Separately from the federal slice. <a href="${RQ}">Revenu Québec</a> says to use the usual method on the portion of a periodic RRIF payment that exceeds the minimum. It does not print a single percentage for that usual method on this page. For a single payment, it says to withhold 14 percent on the portion that exceeds the minimum. The minimum itself is not subject to Quebec source deductions in either case.</p>
    <p>On a single payment, the federal slice in the CRA guides is 5, 10, or 15 percent and Revenu Québec's slice is 14 percent of the same excess. Adding those published rates gives 19 percent, 24 percent, and 29 percent. That addition is arithmetic on this page. It is not a combined rate either agency prints as one number for a RRIF. It also does not apply to a periodic payment, because Revenu Québec points periodic excess to the usual method rather than to 14 percent. A direct transfer is a further case: Revenu Québec says not to withhold on a single payment transferred directly to another plan and not paid to the beneficiary.</p>

    <h2 id="instalments">What if the extra is paid every month?</h2>
    <p>If the months are one request, the rate follows the whole excess, not one month. The <a href="${FAQ}">FAQ</a> says the withholding is normally computed on the excess portion of each lump-sum payment. When the withdrawals are instalments of a single request, the CRA's position is that the rate on each payment uses the total sum requested. The CRA calls those blended payments: part minimum, part excess. The excess is withheld at the rate that would have applied if the annuitant had elected one lump sum equal to the year's instalments above the minimum.</p>
    <p>The FAQ's own example is $1,500 a month, $18,000 of excess for the year, on top of the minimum. Withholding 10 percent on each $1,500 was the practice the question described. The answer says that is not the rule for one request. A 30 percent rate applies to each instalment, because $18,000 is over $15,000. A separate request, made later, is not added to that series. The FAQ's answer on an extra $4,000, requested partway through a year of monthly payments, is to withhold 10 percent on the excess portion of that specific withdrawal. It also says that if a series of requests is made in a short period to minimize the tax withheld, the rate should be the rate on the total, and it tells payers to use discretion because the pattern is sometimes hard to see.</p>
    <p>Changing the request mid-year changes the rate for the revised annual excess. The FAQ works two numerical cases, one that falls from the 20 percent band into the 10 percent band and one that rises the other way, and it shows the carrier adjusting the later payments so the year matches the new total. The practical point is smaller than the arithmetic: the rate is a property of the request, not of the calendar month. Asking for the same annual excess as twelve separate decisions is the pattern the FAQ says can be recombined.</p>

    <h2 id="prepay">Is the withheld amount the tax you owe?</h2>
    <p>No. It is a prepayment. The gross RRIF payment, minimum and excess together, is income. Tax withheld is a credit on the return, in the same way tax withheld on a paycheque is a credit. The FAQ's warning is that the rates are estimates and that the minimum, with nothing withheld, still has a tax cost due by April 30 unless instalments apply. <a href="${RC}">Guide RC4157</a> says recipients may have to pay more when they file.</p>
    <p>A low withholding rate on a small excess can coexist with a large balance owing, because the minimum was paid in full and the excess was prepaid at a flat band. A high rate on a large excess can coexist with a refund, if the rest of the return has credits the carrier did not know about. The carrier does not see your other income, your province's brackets, or the pension credit. The order of which account to draw, before you ask for more than the minimum, is the <a href="/blog/retirement-withdrawal-strategy/">withdrawal strategy</a>. Taking only the minimum, and what that does to tax and to the OAS recovery tax, is <a href="/blog/rrif-minimum-only-mistake/">the minimum-only question</a>. This page does not recalculate that recovery tax.</p>

    <h2 id="nonresident">What is withheld if the annuitant is a non-resident?</h2>
    <p>A different tax. <a href="${T4061}">Guide T4061</a> says non-residents pay 25 percent on amounts that are taxable under Part XIII, unless the Income Tax Act or a tax treaty reduces the rate or exempts the amount. The 25 percent applies to taxable amounts paid to people in countries with no treaty, and to countries whose treaty is not yet in effect. The guide's income codes include RRIF periodic payments and RRIF lump-sum payments. It tells the payer to confirm the treaty rate rather than assuming the domestic 25 percent is the last word. This page does not copy a treaty schedule.</p>
    <p><a href="${T4058}">Guide T4058</a> lists registered retirement income fund payments among the Canadian-source amounts on which a payer must withhold non-resident tax at 25 percent, again subject to a treaty. It says that where non-resident tax was withheld, the income generally does not have to be reported on a Canadian return, because the withholding is the final Canadian tax, with an elective return available for certain pension payments under section 217. The resident rule that nothing is withheld on the minimum is in the FAQ, in T4079, and in section 103. None of those three sentences is written as a Part XIII exemption. This page does not create one.</p>

    <h2 id="td1">Can you have more tax withheld, or none?</h2>
    <p>Yes to both, on the terms the guides actually print. The <a href="${FAQ}">FAQ</a> says an annuitant may ask the payer to increase withholding to reduce or eliminate a later balance, and that Form TD1, Personal Tax Credits Return, is used for that request. The same page says a payer does not have to deduct tax from a lump-sum payment, including a RRIF amount, when reportable income from all sources will not leave tax owing on the return. The taxpayer certifies on the TD1 that eligible credits will exceed taxable income and gives the form to the carrier.</p>
    <p><a href="${RC}">Guide RC4157</a> describes the extra-tax request as a subtraction: tax on the year's remuneration including the lump sum, minus tax on that remuneration without the lump sum, using the payroll tables. It also says not to deduct income tax when total earnings for the year, including the lump sum, are less than the claim on the TD1. That waiver does not apply to lump-sum payments made to non-residents. Asking for extra withholding is the direct way to cover the minimum, which the scale skips. It is not a way to lower the tax. The tax is computed on the return.</p>

    <h2 id="pension">How do the pension credit and pension income splitting fit?</h2>
    <p>They are return items. They do not turn the minimum into a tax-free payment, and they do not change the carrier's withholding by themselves. On the <a href="${L314}">line 31400 page</a> for the 2025 tax year, the federal pension income amount is the lesser of $2,000 and the amount from the chart for line 31400 on the Federal Worksheet. On that page's chart for someone 65 or older, RRIF income reported on line 11500 has no further condition, except that any portion transferred to an RRSP, a RRIF, or an annuity does not qualify. On the chart for someone under 65, RRIF income qualifies when it was received because a spouse or common-law partner died, with the same transfer exception. The page is labelled 2025. It does not print a 2026 pension income amount.</p>
    <p>At the <a href="${R25}">2025 lowest federal rate of 14.5 percent</a>, a full $2,000 pension income amount is a federal credit of $290. That product is arithmetic on this page. It is non-refundable. It is not a reason to skip withholding, and it is much smaller than the tax on a large minimum. Provincial pension amounts differ. The line 31400 page lists them. This page does not repeat each one. Other credits that use the same return are in <a href="/blog/seniors-tax-credits-canada/">tax credits for seniors</a>.</p>
    <p><a href="${PENSION}">Pension income splitting</a> lets you allocate up to 50 percent of eligible pension income to a spouse or common-law partner, on one joint Form T1032 for the year. RRIF payments are eligible when the transferor was 65 or older at year-end, or the payments came because a spouse died. The receiver's age does not block the split. Both of you have to have been resident in Canada on December 31, or on the date of death, and you cannot have been living separate and apart for 90 days or more, including December 31, because the relationship broke down. Tax withheld on the eligible pension income moves in the same proportion as the income. If you allocate 50 percent of the income, you allocate 50 percent of the withholding on that income. The CRA says it cannot approve a reduction of withholding based on the election. The form steps are <a href="/blog/pension-income-splitting-canada/">pension income splitting</a>. Splitting does not shrink the minimum the carrier must pay.</p>

    <h2 id="example">What does one extra withdrawal withhold, and what might the return still charge?</h2>
    <p>The dollars in the table are an illustration. The annuitant is not a real person. The fair market value at the start of the year is an example of $200,000. The age is 71 and the RRIF uses the chart's factor for all other RRIFs, <a href="${FACTOR}">0.0528</a>. <a href="${T4079}">Guide T4079</a> says the minimum is that value times the factor, which is $10,560 in this illustration. Nothing is withheld on that $10,560. The person also takes one extra amount of $8,000, as a single payment, not as twelve instalments of one request. The marginal rates of 20 percent and 30 percent are example rates chosen so the gap is visible. They are not a province's brackets, and the illustration ignores every other credit except where a row says otherwise.</p>
    <div class="table-wrapper example-calculation">
        <table>
            <caption>Illustration: one RRIF, example value $200,000 at 71, minimum $10,560, one extra payment of $8,000</caption>
            <thead>
                <tr><th>Rule applied to the $8,000 excess</th><th>Withheld on the excess</th><th>Withheld on the $10,560 minimum</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>CRA FAQ and RC4157 composite rate. $8,000 is over $5,000 and not over $15,000, so 20 percent.</td>
                    <td>$1,600</td>
                    <td>$0</td>
                </tr>
                <tr>
                    <td>Single payment to a Quebec resident: federal slice 10 percent plus Revenu Québec's 14 percent.</td>
                    <td>$1,920</td>
                    <td>$0</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p class="did-you-know example-calculation" data-info-gain><strong>What this page adds:</strong> on an example RRIF worth $200,000 at 71, the minimum at the published 0.0528 factor is $10,560 and none of it is withheld. One extra $8,000 is withheld at $1,600 under the CRA's 20 percent band, or at $1,920 on a Quebec single payment, which is 10 percent federal plus Revenu Québec's 14 percent. At an example 30 percent marginal rate the tax on the $18,560 gross is $5,568, so the CRA-band withholding of $1,600 leaves $3,968 still to come on the return in this illustration.</p>
    <p class="example-calculation">The gross included in income is $10,560 plus $8,000, which is $18,560. At the example 30 percent rate the tax is $5,568. Subtract the $1,600 withheld under the CRA band and $3,968 remains. At the example 20 percent rate the tax is $3,712, and $2,112 remains after the same $1,600. The minimum is why a 20 percent example rate, equal to the withholding rate on the excess, still leaves a balance. Twenty percent of the excess was prepaid. Twenty percent of the minimum was not. The Quebec single-payment withholding of $1,920 covers more of that example 20 percent bill and less of the example 30 percent bill. None of the rows is a notice of assessment.</p>
    <p class="example-calculation">Move the same $8,000 into the FAQ's instalment pattern and the rate changes. The FAQ's published case is not this $8,000. It is $1,500 a month, $18,000 above the minimum, and the answer applies 30 percent to each instalment rather than 10 percent to each $1,500. Thirty percent of that $18,000 is $5,400 of withholding on the excess alone, before any tax on the minimum, which is still withheld at zero. A separate extra $4,000, which the FAQ treats as its own request, stays at 10 percent of that $4,000, or $400, and is not automatically bumped to 30 percent because of the monthly series.</p>
    <p>Two things the table leaves out on purpose. It does not subtract section 103(5)'s $1,000, $727, $615, or $552. The FAQ does not tell the carrier to. It does not subtract the $290 federal pension credit. That credit needs eligible pension income and a 2025 return, and it is not a withholding input. Change the fair market value, the age, the factor column, or the size of the extra payment, and every dollar in the table moves. The 0.0528 factor does not move. It is the chart's figure for age 71 in the all-other-RRIFs column.</p>

    <h2 id="faq">Questions people ask when the deposit is smaller than the withdrawal</h2>
    <h3>Can the carrier withhold on the minimum if I ask?</h3>
    <p>The scale does not require it. The FAQ says you can ask the payer to increase withholding, using Form TD1, so that the later balance is smaller. That request is optional. The minimum is still income either way.</p>
    <h3>Does taking the extra as several small withdrawals lower the tax?</h3>
    <p>Not the tax on the return. It can lower withholding when each request is truly separate and each excess falls in a lower band. The FAQ says instalments of one request use the rate for the whole excess, and that a series of requests made to minimize withholding can be taxed as one request.</p>
    <h3>I live outside Quebec. Is the rate 10, 20, and 30 percent, or 7, 13, and 20?</h3>
    <p>For a RRIF payment from a carrier, the <a href="${FAQ}">CRA's FAQ</a> and <a href="${RC}">Guide RC4157</a> print 10, 20, and 30 percent on the excess. <a href="${REG}">Subsection 103(4)</a> prints 7, 13, and 20 percent for an employee who reports for work in a province other than Quebec. <a href="${T4079}">Guide T4079</a> points a RRIF carrier to RC4157 for the rate. Use the percentage on the slip as the prepayment, and use the return as the tax.</p>
    <h3>Does pension income splitting cut the withholding during the year?</h3>
    <p>No. The CRA says it cannot approve a lower withholding because you intend to elect. The election moves income and the tax already withheld, in the same proportion, when you file Form T1032. It does not change the minimum.</p>
    <h3>Is a non-resident's minimum free of the 25 percent?</h3>
    <p>The pages read for this article do not say that. Guide T4061 sets Part XIII tax at 25 percent on taxable amounts, subject to the Act or a treaty, and it has codes for both periodic and lump-sum RRIF payments. The resident exemption for the minimum is a different set of pages.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FAQ}">Canada Revenue Agency: RRSP and RRIF FAQ, withholding tax on RRIF payments</a>, reviewed December 4, 2026</li>
        <li><a href="${T4079}">Canada Revenue Agency: Guide T4079, T4RSP and T4RIF information returns</a>, reviewed December 4, 2026</li>
        <li><a href="${RC}">Canada Revenue Agency: Guide RC4157(E) Rev. 26, deducting income tax on pension and other income</a>, reviewed December 4, 2026</li>
        <li><a href="${REG}">Justice Laws: Income Tax Regulations, section 103, current to 2026-11-12</a>, reviewed December 4, 2026</li>
        <li><a href="${FACTOR}">Canada Revenue Agency: chart of prescribed RRIF factors</a>, reviewed December 4, 2026</li>
        <li><a href="${RECEIVE}">Canada Revenue Agency: receiving income from a RRIF</a>, reviewed December 4, 2026</li>
        <li><a href="${RQ}">Revenu Québec: payments from an RRSP, a VRSP, a PRPP or a RRIF</a>, reviewed December 4, 2026</li>
        <li><a href="${T4061}">Canada Revenue Agency: Guide T4061, NR4 and Part XIII tax</a>, reviewed December 4, 2026</li>
        <li><a href="${T4058}">Canada Revenue Agency: Guide T4058, non-residents and income tax</a>, reviewed December 4, 2026</li>
        <li><a href="${L314}">Canada Revenue Agency: line 31400, pension income amount, 2025 tax year</a>, reviewed December 4, 2026</li>
        <li><a href="${R25}">Canada Revenue Agency: federal tax rates for 2025</a>, reviewed December 4, 2026</li>
        <li><a href="${PENSION}">Canada Revenue Agency: pension income splitting, eligible pension income</a>, reviewed December 4, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/rrif-minimum-withdrawal/">RRIF minimum withdrawals: the factor table</a></li>
        <li><a href="/blog/rrif-minimum-only-mistake/">Should you take only the RRIF minimum?</a></li>
        <li><a href="/blog/rrsp-withdrawal-tax-by-province/">Tax on an RRSP withdrawal</a></li>
        <li><a href="/blog/rrsp-to-rrif-conversion/">Converting an RRSP to a RRIF</a></li>
        <li><a href="/blog/pension-income-splitting-canada/">Pension income splitting</a></li>
        <li><a href="/blog/quarterly-tax-instalments/">Quarterly tax instalments</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Withholding is one line on the slip. The drawdown is the plan.</strong></p>
        <p>The Canadian Retirement Guide covers when to start CPP and OAS, RRIF withdrawals, and the order to draw accounts. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">See the Retirement Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/rrif-minimum-withdrawal/">RRIF minimum withdrawals</a> &middot; <a href="/blog/rrif-minimum-only-mistake/">Taking only the RRIF minimum</a> &middot; <a href="/blog/rrsp-to-rrif-conversion/">RRSP to RRIF conversion</a> &middot; <a href="/blog/pension-income-splitting-canada/">Pension income splitting</a> &middot; <a href="/blog/retirement-withdrawal-strategy/">Retirement withdrawal order</a> &middot; <a href="/blog/t4a-slip-explained-canada/">T4A slip: pensions, lump sums and other codes</a> &middot; <a href="/blog/quarterly-tax-instalments/">Quarterly tax instalments</a> &middot; <a href="/blog/lif-withdrawal-limits-canada/">LIF withdrawal limits</a> &middot; <a href="/blog/t4rsp-t4rif-slip-explained-canada/">T4RSP and T4RIF slips</a></p>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const rrifWithdrawalWithholdingTaxCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'decumulation-rrif',
  slug: 'rrif-withdrawal-withholding-tax-canada',
  title: 'RRIF Withdrawals and Withholding Tax: What Gets Held Back and Why',
  excerpt:
    'No tax is withheld on the RRIF minimum. On the excess, the CRA composite rates are 10, 20, and 30 percent. A Quebec single payment adds a 14 percent provincial slice.',
  content,
});
