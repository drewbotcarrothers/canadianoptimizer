import { batchFooter, batchPost } from './types';

const D = '2026-12-06';
const HUB = '/category/retirement/pensions-lira/';
const OSFI = 'https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/life-income-funds-restricted-life-income-funds-variable-benefits-accounts';
const PBSR = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-87-19/section-20.1.html';
const ITR = 'https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-7308.html';
const MIN = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/t4rsp-t4rif-information-returns/payments/minimum-amount-a-rrif.html';
const IC = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic78-18/registered-retirement-income-funds.html';
const FSRA = 'https://www.fsrao.ca/industry/pensions/regulatory-framework/guidance-pensions/life-income-fund-lif-and-locked-retirement-income-fund-lrif-maximum-annual-income-payment-amount-table';
const BOC = 'https://www.bankofcanada.ca/valet/observations/V122487/json?start_date=2025-11-01&end_date=2025-11-30';

const disclaimer = `General education, not tax, pension or legal advice. Minimum factors come from the Income Tax Regulations, section 7308 (current to November 12, 2026), Information Circular IC78-18R7 and the CRA minimum-amount page. Federal maximums come from the Pension Benefits Standards Regulations, 1985, section 20.1 (current to November 12, 2026), and from OSFI's 2026 LIF table. Ontario maximums come from FSRA guidance PE0196INF, read as Active on December 6, 2026. The November 2025 bond yield is the Bank of Canada series V122487 observation for that month. Riley, the $200,000 balance, the birth date, and the dollar results are a labelled illustration. Other provinces are not stated. The carrier's contract and the statute named on it control the payment.`;

const content = `<div class="container">

    <div class="hook">
        A life income fund will not pay an open-ended amount. <span class="highlight">It has a minimum and a maximum, and they come from different laws.</span> Locked-in pension money sits in our <a href="${HUB}">pensions and LIRAs hub</a>.
    </div>

    <p>A life income fund pays an Income Tax Regulations minimum and a pension-law maximum. The minimum is zero in the year the fund is opened. For 2026, the federal table uses a 3.49% November bond yield for the first 15 years and 6.00% after that. Ontario uses 6.00% for those first 15 years. At the printed ages compared below, Ontario's percentage is higher. The two tables do not share a birthday.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The minimum follows the RRIF rules. <a href="${IC}">IC78-18R7</a> sets it at zero in the year the annuitant enters the fund. Later years use the fair market value at the start of the year times a prescribed factor.</li>
            <li>Under age 71 at the start of the year, <a href="${ITR}">section 7308</a> sets that factor at 1 divided by (90 minus the age) for a fund that is not a qualifying RRIF.</li>
            <li>A federal maximum is C divided by F, in <a href="${PBSR}">section 20.1</a>. OSFI's <a href="${OSFI}">2026 table</a> is built with the November 2025 series V122487 rate of 3.49% for the first 15 years and 6.00% after that.</li>
            <li>Ontario's active <a href="${FSRA}">FSRA table</a> uses 6.00% for the first 15 years as well, because that November yield is below 6.00%. The printed percentages do not move until a future November yield is above 6.00%.</li>
            <li>The age tests are not the same birthday. Federal 2026 percentages use age on December 31, 2025. Ontario uses the age attained during the fiscal year. Cash unlocking is a separate door, covered in the unlocking guide.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#minimum">The minimum</a></li>
            <li><a href="#federal">The federal maximum</a></li>
            <li><a href="#rate">The reference rate</a></li>
            <li><a href="#ontario">Ontario</a></li>
            <li><a href="#example">One illustration</a></li>
            <li><a href="#first-year">The first year</a></li>
            <li><a href="#unlock">Unlocking</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="minimum">What is the minimum you must take from a LIF?</h2>
    <p>The Income Tax Act minimum, which is zero in the year the fund is opened and a prescribed fraction of the January value after that. <a href="${OSFI}">OSFI</a> says the minimum annual withdrawal from a life income fund, a restricted life income fund or a variable benefit account is determined under the Income Tax Regulations, and that the maximum is determined under the Pension Benefits Standards Regulations, 1985. <a href="${PBSR}">Section 20.1</a> says that if the holder does not decide the amount to be paid in a calendar year, the minimum amount determined in accordance with the Income Tax Act is paid.</p>
    <p><a href="${IC}">Paragraph 10 of IC78-18R7</a> says that minimum is zero for the year the annuitant enters into the fund. For each later year it is the fair market value of the property held in the fund at the beginning of the year, multiplied by a prescribed factor. The <a href="${MIN}">CRA minimum-amount page</a> says the same thing in carrier language: pay a minimum every year after the year the RRIF is set up, equal to the fair market value at the start of the year times the prescribed factor. A LIF that the carrier has registered as a RRIF is in that system. This page does not invent a second minimum that those pages do not print.</p>
    <p>The factor depends on age in whole years at the beginning of the year. <a href="${ITR}">Subsection 7308(4)</a> covers a retirement income fund that was not a qualifying retirement income fund at the start of the year. If that age is under 71, the factor is 1 divided by (90 minus the age). At 71 the factor in that table is 0.0528, and it rises with each later age. A qualifying fund, defined in subsection 7308(2) as a fund entered into before 1993 that has not taken property after 1992 except from another qualifying fund, uses 1 divided by (90 minus the age) while the age is under 72. A LIF opened in recent years is not that pre-1993 fund. At an age under 71 the two columns use the same fraction anyway. The full age-by-age list is the regulation, not a number this page needs to reprint.</p>
    <p>The <a href="${MIN}">minimum-amount page</a> also allows the factor that matches a spouse's or common-law partner's age, if the annuitant elected that age when the fund was set up, before any payment. <a href="${IC}">Paragraph 11 of the circular</a> says the election, once made, cannot be changed, even if that person dies. The annuitant can open another fund by a transfer and elect again on the new fund. The illustration further down does not use that election. Someone who wants the smallest legal payment, and who has a younger spouse, should ask the carrier whether an election is still open before the first dollar is paid. The longer argument about living on the minimum alone, including what it does to Old Age Security, is <a href="/blog/rrif-minimum-only-mistake/">taking only the RRIF minimum</a>. The factor table in ordinary RRIF language is <a href="/blog/rrif-minimum-withdrawal/">RRIF minimum withdrawals</a>.</p>
    <p><a href="${IC}">Paragraph 12</a> adds a tax point that is easy to miss. Payments can start in the year the annuitant enters the arrangement, but any payment in that year exceeds the minimum, because the minimum is zero, and it is subject to withholding. Withholding percentages are not restated here. They are in <a href="/blog/rrif-withdrawal-withholding-tax-canada/">RRIF withdrawal withholding</a>. A payment above the minimum can also be eligible pension income in cases the splitting rules allow. That election is <a href="/blog/pension-income-splitting-canada/">pension income splitting</a>, and it does not raise the LIF maximum.</p>

    <h2 id="federal">What is the maximum on a federally regulated LIF?</h2>
    <p>For a calendar year before the year the holder reaches 90, the maximum is the fund balance divided by an annuity factor, and OSFI prints the resulting percentage. <a href="${PBSR}">Paragraph 20.1(1)(d)</a> says the income paid shall not exceed C divided by F. C is the balance at the beginning of the calendar year. If that beginning balance is zero, C is the balance on the date the initial amount was transferred in. F is the value, at the beginning of the year, of a pension of $1 payable on January 1 of each year from then through December 31 of the year the holder reaches 90. In the year the holder reaches 90, and in later years, paragraph 20.1(1)(d.1) caps each payment at the value of the fund immediately before that payment.</p>
    <p>The interest rate inside F is a ceiling, not a single mandated quote. <a href="${PBSR}">Section 20.1</a> says the rate for the first 15 years after January 1 of the valuation year is less than or equal to the monthly average yield on Government of Canada marketable bonds of maturity over 10 years, as published by the Bank of Canada, for the November before the calendar year. For any later year the rate is not more than 6%. A lower rate makes F larger, and a larger F makes C divided by F smaller. The ceiling is what produces the largest maximum the paragraph allows.</p>
    <p><a href="${OSFI}">OSFI's FAQ</a> says sections 20.1, 20.3 and 21.1 require the November yield for those first 15 years and 6.00% for the years remaining until the end of the year the holder, or the survivor, attains 90. The same page says that if the FAQ conflicts with the Act or the regulations, the Act or the regulations govern. Read together, the regulation is the ceiling and OSFI's table is the percentage OSFI calculated at that ceiling. This page uses the table. It does not recompute F.</p>
    <p>The 2026 table is "age on December 31, 2025" times "the percentage of the balance as at January 1, 2026". <a href="${OSFI}">OSFI</a> heads it with the November 2025 series V122487 rate of 3.49%. Four rows, copied from that table:</p>
    <div class="table-wrapper">
        <table>
            <caption>Selected 2026 federal maximums from OSFI, and the Ontario percentage at the same printed age from FSRA, reviewed December 6, 2026. The age tests differ, as the next section explains. The gap is our subtraction.</caption>
            <thead>
                <tr><th>Printed age</th><th>Federal percentage</th><th>Ontario percentage</th><th>Ontario minus federal</th></tr>
            </thead>
            <tbody>
                <tr><td>55</td><td><a href="${OSFI}">5.2096%</a></td><td><a href="${FSRA}">6.45234%</a></td><td>1.24274 points</td></tr>
                <tr><td>65</td><td><a href="${OSFI}">6.0272%</a></td><td><a href="${FSRA}">7.25513%</a></td><td>1.22793 points</td></tr>
                <tr><td>71</td><td><a href="${OSFI}">7.0804%</a></td><td><a href="${FSRA}">8.22496%</a></td><td>1.14456 points</td></tr>
                <tr><td>80</td><td><a href="${OSFI}">11.6128%</a></td><td><a href="${FSRA}">11.96160%</a></td><td>0.34880 points</td></tr>
            </tbody>
        </table>
    </div>
    <p><a href="${OSFI}">OSFI's table</a> runs from age 20 to age 89, where the percentage becomes 100.0000%. The four rows above are the ones used in the comparison. Within those four rows the gap shrinks toward age 80, because more of F sits in the years that both regimes price at 6.00% or at the 6% ceiling. That sentence is a reading of the two interest rules. It is not a second annuity calculation, and it does not describe printed ages past 80, where the federal percentage is not always the smaller one.</p>
    <p><a href="${OSFI}">A note under OSFI's tables</a> says that if the Income Tax Regulations minimum is higher than the table maximum, the amount that should be paid is the minimum. In the illustration below, the minimum is under both maximums, so the note does not change the payment. A transfer into an existing fund during the year does not raise that year's maximum. OSFI's third answer says the maximum is calculated on the balance at the beginning of the year. Money that arrived in March does not get its own full-year percentage on top of the January calculation.</p>

    <h2 id="rate">Where is the reference rate published?</h2>
    <p>OSFI prints it on the LIF page, and the Bank of Canada publishes the series OSFI names. For the 2026 table, <a href="${OSFI}">OSFI</a> states the November 2025 series V122487 rate as 3.49%. The <a href="${BOC}">Bank of Canada Valet observation</a> for series V122487, dated the first of November 2025, is 3.49. The series description on that feed is "Government of Canada marketable bonds - average yield - over 10 years." The same OSFI page shows 3.26% as the November 2024 rate used for the 2025 table. This article uses the 2026 column.</p>
    <p>The rate is not a mortgage rate, a GIC rate, or a rate a bank may advertise as a "LIF rate." <a href="${PBSR}">Section 20.1</a> points at one published yield, for one month, and only as a ceiling on the interest assumption inside F. A carrier that assumed a rate above that November yield would be above the ceiling the paragraph allows. A reader who is offered a percentage should be able to find it in the OSFI row for the age on December 31, 2025, applied to the January 1, 2026 balance, with the first-year fraction below if the contract is new.</p>

    <h2 id="ontario">How does Ontario's LIF maximum differ?</h2>
    <p>Ontario still uses C divided by F, but it prices the first 15 years at 6.00% whenever the November yield is lower, and it also lets the year's investment earnings set the maximum when those earnings are larger. <a href="${FSRA}">FSRA guidance PE0196INF</a> is marked Active. It is effective January 1, 2021. It says the maximum rules for a pre-2009 LIF, a post-2008 LIF and an LRIF were harmonized on January 1, 2011. New purchases of a pre-2009 LIF or an LRIF stopped after December 31, 2008, and FSRA says money could not be transferred into an existing pre-2009 LIF or LRIF after that date. The guidance still states the formula for funds that already exist.</p>
    <p>For a pre-2009 LIF or an LRIF, section 6 of Schedules 1 and 2, as FSRA describes it, is the greater of two amounts. One is the investment earnings of the previous fiscal year, including unrealized gains and losses. The other is C divided by F. C is the asset value at the beginning of the fiscal year. F runs to December 31 of the year the owner reaches 90. For a post-2008 LIF, section 6 of Schedule 1.1 is the greatest of three amounts: those same earnings, the same C divided by F, and, in one transfer case, a sum of earnings from the transferring fund and the receiving fund. The transfer case applies when the money came directly from a pre-2009 LIF, another post-2008 LIF or an LRIF, and the income is being paid in the fiscal year after the year the receiving fund was established. This page does not restate that sum beyond FSRA's description.</p>
    <p>The interest rate is the difference that shows up in the percentages. <a href="${FSRA}">FSRA</a> says F uses CANSIM series V122487, and the percentages change from year to year only if the applicable rate for the year is greater than 6.00%. It says that in recent decades the rate has been below 6.00% every year. Until a later guidance replaces this one because a November rate exceeds 6.00%, the table at the end of PE0196INF is the percentage for any year. The rate FSRA says it used is 6.00%, described as the greater of the November V122487 rate and 6.00%, for the first 15 years, and 6.00% for the sixteenth year and each year after that. The November 2025 yield on the <a href="${BOC}">Bank of Canada feed</a> is 3.49, which is below 6.00%, so the Ontario table on the site today is still that 6.00% table.</p>
    <p>Ontario's age column is "age attained during the year," not "age on the previous December 31." The percentage applies to the balance at the start of the fiscal year. The footnote says the percentage is calculated on a twelve-month fiscal year to December 31. Someone who is 65 on December 31, 2025 attains 66 during 2026 if the birthday falls in 2026. The federal row for that person is the age-65 row, <a href="${OSFI}">6.0272%</a>. The Ontario row is the age-66 row, <a href="${FSRA}">7.37988%</a>, not the age-65 row of 7.25513%. Putting the same age number in both columns, as the table above does, is a comparison of the published grids. It is not yet one person's payment. Other provinces are not in the pages read for this article. British Columbia, Alberta, Quebec and the rest keep their own pension statutes. The unlocking guide is where those statutes are compared for cash-outs, not for this maximum formula.</p>

    <h2 id="example">What do the minimum and the maximum pay on one illustration?</h2>
    <p>On a labelled $200,000 balance, the 2026 minimum is $8,000, the federal maximum is $12,054.40, and the Ontario maximum at the age attained during the year is $14,759.76. The person in the illustration is Riley. Riley was born on a date that makes Riley 65 on December 31, 2025, and makes Riley attain 66 during 2026. The life income fund was opened in an earlier year, so there is no first-year fraction. Nothing was transferred in from another life income fund of Riley's earlier in 2026. The balance on January 1, 2026 is $200,000. Riley did not elect a spouse's age. The fund is not a qualifying RRIF.</p>
    <div class="example-box">
        <div class="example-title">Illustration: Riley's 2026 minimum and maximums</div>
        <p>These dollar figures are our arithmetic on the published factors. They are not a carrier's quote.</p>
        <div class="example-calculation">
            <div class="line"><span>Balance on January 1, 2026 (illustration)</span><span>$200,000</span></div>
            <div class="line"><span>Age at the start of 2026, under 71</span><span>65</span></div>
            <div class="line"><span>Factor, 1 divided by (90 minus 65)</span><span>4%</span></div>
            <div class="line"><span>Minimum, 4% of $200,000</span><span>$8,000</span></div>
            <div class="line"><span>Federal percentage, age 65 on December 31, 2025</span><span>6.0272%</span></div>
            <div class="line"><span>Federal maximum</span><span>$12,054.40</span></div>
            <div class="line"><span>Ontario percentage, age 66 attained in 2026</span><span>7.37988%</span></div>
            <div class="line total"><span>Ontario C/F maximum</span><span>$14,759.76</span></div>
        </div>
    </div>
    <p class="did-you-know" data-info-gain><strong>Worked 2026 payment, labelled illustration:</strong> Riley is 65 on December 31, 2025, attains 66 in 2026, and has $200,000 on January 1, 2026 in a fund opened in a prior year. The minimum is $8,000. The federal maximum is $12,054.40. The Ontario maximum, using the age attained during 2026, is $14,759.76. Ontario can also pay the prior fiscal year's investment earnings if that amount is greater than $14,759.76. This illustration does not assume an earnings figure.</p>
    <p>The factor is 1 divided by 25, because 90 minus 65 is 25, which is 4% on the <a href="${ITR}">section 7308</a> rule for an age under 71. Four percent of the illustration balance of $200,000 is $8,000. The federal percentage 6.0272% is the <a href="${OSFI}">OSFI</a> cell for age 65 on December 31, 2025. Applied to $200,000 it is $12,054.40. The Ontario percentage 7.37988% is the <a href="${FSRA}">FSRA</a> cell for age 66 attained during the year. Applied to $200,000 it is $14,759.76. The federal cap in this illustration is $4,054.40 above the minimum. The Ontario C/F cap is $6,759.76 above the minimum. Both of those gaps are our subtraction. If Riley's Ontario fund earned more than $14,759.76 in the previous fiscal year, including unrealized gains and losses, FSRA's "greater of" rule could set a higher maximum. No earnings amount is assumed here, so the C/F figure is only the formula branch.</p>
    <p>The same salary does not appear, because a LIF maximum does not depend on salary. It depends on the balance, the age test, the interest rule and, in Ontario, last year's earnings inside the fund. A defined-benefit pension that was never commuted does not become a LIF. The decision to take a lump sum instead of the pension is <a href="/blog/commuted-value-pension-canada/">commuted value</a>. Whether the plan was defined benefit or defined contribution in the first place is <a href="/blog/db-vs-dc-pensions-canada/">defined benefit versus defined contribution</a>.</p>

    <h2 id="first-year">What changes in the year the LIF is opened?</h2>
    <p>The maximum is multiplied by the number of months left in the year, counting a partial month as a full month, and divided by 12. The minimum is zero. <a href="${PBSR}">Paragraph 20.1(1)(e)</a> says that in the calendar year the contract was entered into, the amount from the maximum formula is multiplied by the number of months remaining in that year and then divided by 12, with any part of an incomplete month counting as one month. <a href="${OSFI}">OSFI</a> repeats that fraction. <a href="${FSRA}">FSRA</a> says percentages must be prorated for the initial fiscal year if it is shorter than twelve months, and that part of a month is treated as a full month.</p>
    <p>There is a second federal limit on money that has already been in a life income fund. <a href="${PBSR}">Paragraph 20.1(1)(f)</a> says that if, when the fund was established, part of it was money held in another life income fund of the same holder earlier in that same calendar year, the maximum on that part is deemed to be zero for that year. The rule stops a person from resetting the maximum by moving a LIF to a new LIF in March and taking a second slice. It is not a tax rule. A transfer from a locked-in RRSP or from a pension plan is a different event. If the LIF's balance at January 1 was zero, section 20.1 measures C on the date the initial amount was transferred in, and the month-count fraction still applies.</p>
    <div class="example-box">
        <div class="example-title">Illustration: the same federal maximum, opened in March</div>
        <p>Suppose Riley's federal life income fund is entered on a day in March 2026, the January 1 balance was zero, and the initial transfer equals the same illustration balance of $200,000. March counts as a month. March through December is 10 months. The full-year federal maximum in the earlier illustration is $12,054.40. The first-year amount is that maximum multiplied by 10 and divided by 12.</p>
        <div class="example-calculation">
            <div class="line"><span>Full-year federal maximum, from above</span><span>$12,054.40</span></div>
            <div class="line"><span>Months remaining, partial March counted</span><span>10</span></div>
            <div class="line total"><span>$12,054.40 times 10, divided by 12</span><span>$10,045.33</span></div>
        </div>
        <p>$10,045.33 is $12,054.40 multiplied by 10 and divided by 12, rounded to the cent in this illustration. The regulation states the multiplication. It does not print a rounding rule. The minimum for that opening year is zero under <a href="${IC}">IC78-18R7</a>, so a payment of $10,045.33, or of any smaller amount Riley chooses, is above the minimum. Withholding on an amount above the minimum is the other guide. This March variant is not the Ontario calculation, and it is not the paragraph that deems a maximum of zero when the money came from another LIF earlier in the year.</p>
    </div>
    <p>Opening a RRIF, as distinct from a LIF, has its own deadline, which is <a href="/blog/rrsp-to-rrif-conversion/">RRSP to RRIF conversion</a>. A locked-in account does not become an ordinary RRIF just because the holder would prefer no maximum. The pension statute on the contract has to allow the move.</p>

    <h2 id="unlock">When can a federal LIF be unlocked?</h2>
    <p>Section 20.1 lists several cash events that sit outside the annual minimum and maximum. They are not a higher annual percentage. <a href="${PBSR}">Section 20.1</a> allows a lump sum in the year the holder reaches 55, or in a later year, if the holder certifies that the total value of the locked-in RRSPs, life income funds, restricted locked-in savings plans and restricted life income funds the paragraph lists, created by the transfers it names, is less than or equal to 50% of the year's maximum pensionable earnings, and if the holder gives the financial institution the forms the paragraph names. It allows a lump sum when a physician certifies that mental or physical disability is likely to shorten life expectancy considerably. It allows any amount once the holder has ceased to be a resident of Canada for at least two years. Paragraph 20.1(1)(m) also allows a withdrawal capped by the formula in subsection 20(1.1), and it requires a physician's certificate in the case that paragraph describes. This page does not restate that formula.</p>
    <p>The dollar tests, the forms, and the provincial versions of unlocking are <a href="/blog/lira-unlocking-by-province/">LIRA unlocking by province</a>. Ontario's one-time transfer out of a new LIF, which FSRA handles on its own form, is part of that guide. It is not a change to the C divided by F percentage. A withdrawal that is unlocked and paid in cash is income. A withdrawal that stays inside a registered account is a different tax event. This page does not quote a withholding rate for either one.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can the maximum be based on my spouse's age?</h3>
    <p>The minimum can, if you elected your spouse's or common-law partner's age before any payment, on the <a href="${MIN}">CRA minimum-amount page</a>. The federal maximum table is headed "Age on December 31, 2025." <a href="${OSFI}">OSFI's</a> interest-rate sentence also names the survivor when the survivor is the person whose age 90 ends the annuity. The Ontario table says "age attained during the year" for the owner. Do not copy the minimum's spouse election onto the maximum grid unless the contract and the pension law say so. Ask the carrier which birthday it used.</p>
    <h3>Does a good investment year raise the federal maximum?</h3>
    <p>Not by an earnings formula. <a href="${OSFI}">OSFI</a> calculates the federal maximum from the balance at the start of the year. Growth during the year shows up in next year's balance, and therefore in next year's maximum. Ontario is different. <a href="${FSRA}">FSRA</a> includes the previous fiscal year's investment earnings, realized or not, as one of the amounts the maximum can be. A federal contract does not pick up that Ontario branch.</p>
    <h3>What if the minimum is larger than the maximum?</h3>
    <p>Pay the minimum. <a href="${OSFI}">OSFI's table note</a> says the maximum that should be paid is the Income Tax Regulations minimum when that minimum is higher. The illustration at age 65 does not hit that note: $8,000 is below $12,054.40 and below $14,759.76.</p>
    <h3>Are these percentages the tax that will be withheld?</h3>
    <p>No. They are the share of the account that may be, or must be, paid. Tax withheld at source is a separate calculation, and it depends on whether the payment is above the minimum. The rates are in <a href="/blog/rrif-withdrawal-withholding-tax-canada/">the withholding guide</a>. The amount paid is still reported on the slip. Withholding is a prepayment, not the final tax.</p>
    <h3>Which law applies after a move between provinces?</h3>
    <p>The statute named on the contract, not the province you live in now. A federally regulated LIF stays on the <a href="${PBSR}">Pension Benefits Standards Regulations, 1985</a> maximum. An Ontario LIF stays on the Ontario schedules FSRA describes. Moving does not by itself swap the table. The same point, for unlocking rather than for the annual percentage, is in <a href="/blog/lira-unlocking-by-province/">the unlocking guide</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OSFI}">OSFI: life income funds, restricted life income funds and variable benefit accounts, including the 2026 maximum table</a>, reviewed December 6, 2026</li>
        <li><a href="${PBSR}">Justice Laws: Pension Benefits Standards Regulations, 1985, section 20.1</a>, reviewed December 6, 2026. Regulations current to November 12, 2026, last amended May 27, 2024.</li>
        <li><a href="${ITR}">Justice Laws: Income Tax Regulations, section 7308, prescribed factors</a>, reviewed December 6, 2026. Regulations current to November 12, 2026, last amended November 4, 2026.</li>
        <li><a href="${IC}">CRA: Information Circular IC78-18R7, Registered Retirement Income Funds</a>, reviewed December 6, 2026</li>
        <li><a href="${MIN}">CRA: minimum amount from a RRIF</a>, reviewed December 6, 2026</li>
        <li><a href="${BOC}">Bank of Canada Valet: series V122487, November 2025 observation</a>, reviewed December 6, 2026</li>
        <li><a href="${FSRA}">FSRA: LIF and LRIF maximum annual income payment amount table, guidance PE0196INF</a>, reviewed December 6, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/lira-unlocking-by-province/">LIRA unlocking by province</a></li>
        <li><a href="/blog/rrif-minimum-withdrawal/">RRIF minimum withdrawals</a></li>
        <li><a href="/blog/rrif-minimum-only-mistake/">Taking only the RRIF minimum</a></li>
        <li><a href="/blog/rrif-withdrawal-withholding-tax-canada/">RRIF withdrawal withholding</a></li>
        <li><a href="/blog/commuted-value-pension-canada/">Commuted value</a></li>
        <li><a href="/blog/rrsp-to-rrif-conversion/">Converting an RRSP to a RRIF</a></li>
        <li><a href="/blog/pension-adjustment-canada/">Pension adjustment: how a workplace pension cuts RRSP room</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The percentage is the pension statute. The tax is the return.</strong></p>
        <p>The Canadian Retirement Guide covers RRIF withdrawals, when to start CPP and OAS, and the order to draw accounts. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">See the Retirement Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/individual-pension-plan-canada/">Individual pension plans for incorporated owners</a> &middot; <a href="/blog/lira-unlocking-by-province/">LIRA unlocking by province</a> &middot; <a href="/blog/rrif-minimum-withdrawal/">RRIF minimum withdrawals</a> &middot; <a href="/blog/rrif-withdrawal-withholding-tax-canada/">RRIF withdrawal withholding</a> &middot; <a href="/blog/commuted-value-pension-canada/">Commuted value</a> &middot; <a href="/blog/rrif-minimum-only-mistake/">Taking only the RRIF minimum</a> &middot; <a href="/blog/pension-adjustment-canada/">Pension adjustment</a></p>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const lifWithdrawalLimitsCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'pensions-lira',
  slug: 'lif-withdrawal-limits-canada',
  title: 'LIF Withdrawal Limits in Canada: Minimums, Maximums and Unlocking',
  excerpt:
    'A LIF pays a RRIF minimum and a pension-law maximum. For 2026, OSFI uses a 3.49% November bond yield and Ontario uses 6.00%. At the printed ages compared here, the Ontario percentage is higher. A labelled example shows both.',
  content,
});
