import { batchFooter, batchPost } from './types';

const D = '2026-12-06';
const HUB = '/category/earning-more/career-employment-rights/';
const CLC184 = 'https://laws-lois.justice.gc.ca/eng/acts/L-2/section-184.html';
const CLC18401 = 'https://laws-lois.justice.gc.ca/eng/acts/L-2/section-184.01.html';
const CLC166 = 'https://laws-lois.justice.gc.ca/eng/acts/L-2/section-166.html';
const CLC167 = 'https://laws-lois.justice.gc.ca/eng/acts/L-2/section-167.html';
const CLC168 = 'https://laws-lois.justice.gc.ca/eng/acts/L-2/section-168.html';
const CLC183 = 'https://laws-lois.justice.gc.ca/eng/acts/L-2/section-183.html';
const CLC185 = 'https://laws-lois.justice.gc.ca/eng/acts/L-2/section-185.html';
const CLC186 = 'https://laws-lois.justice.gc.ca/eng/acts/L-2/section-186.html';
const CLC187 = 'https://laws-lois.justice.gc.ca/eng/acts/L-2/section-187.html';
const CLC188 = 'https://laws-lois.justice.gc.ca/eng/acts/L-2/section-188.html';
const CLSR = 'https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._986/FullText.html';
const LABOUR = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/vacations-holidays.html';
const ON = 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/vacation';
const BC = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/time-off/vacation';
const AB = 'https://www.alberta.ca/vacation-pay';
const MB = 'https://www.gov.mb.ca/labour/standards/doc,vacations,factsheet.html';
const SK = 'https://www.saskatchewan.ca/business/employment-standards/vacations-and-vacation-pay';
const NS = 'https://novascotia.ca/lae/employmentrights/vacation.asp';
const CRA = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/special-payments/vacation-pay-public-holidays.html';
const T4 = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/completing-filing-information-returns/t4-information-employers/t4-slip.html';
const EI = 'https://www.canada.ca/en/services/benefits/ei/various-types-earnings.html';

const disclaimer = `General education, not tax, legal or employment advice. Vacation time, percentages, wage definitions and payment deadlines are from the Canada Labour Code, the Canada Labour Standards Regulations, the Labour Program annual-vacation page, the Ontario Employment Standards Act guide, the British Columbia annual-vacation page, the Alberta vacations page, the Manitoba vacations fact sheet and the Saskatchewan vacations page, read on December 6, 2026. Tax reporting is from the Canada Revenue Agency vacation-pay page and the T4 slip page read the same day. The $52,000 wage base, and every dollar calculated from it, is a labelled illustration. It is not a paycheque, a median or a typical Canadian salary. Provinces and territories left out of the table are left out because their amount was not read on an official page for this article. A contract or collective agreement can require more than the statute. Confirm which statute covers the workplace before you rely on a percentage.`;

const content = `<div class="container">

    <div class="hook">
        The percentage on a pay stub is not a national vacation rate. <span class="highlight">Vacation pay follows the statute that covers the workplace, and the federal figures are 4%, 6% and 8%.</span> Which threshold applies, and which provinces this page actually opened, is the subject of the <a href="${HUB}">employment standards and rights hub</a>.
    </div>

    <p>Vacation pay is a percentage of wages, and the percentage is set by the statute that covers the job. For a federally regulated employee, the <a href="${CLC18401}">Canada Labour Code</a> sets vacation pay at 4% of wages after one year, 6% after five consecutive years with the same employer, and 8% after ten. Ontario, British Columbia, Alberta and Manitoba print their own thresholds. Saskatchewan prints the weeks and does not print a percentage.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Federally regulated employees get at least two weeks after one year, three weeks after five consecutive years with the same employer, and four weeks after 10 consecutive years. Vacation pay is 4%, 6% and 8% of wages for those three steps.</li>
            <li>Ontario, British Columbia, Alberta and Manitoba stop at three weeks and six per cent, or 6%, once a five-year test is met. They do not print an eight-per-cent step. Saskatchewan prints three weeks after each year and four weeks after 10 years, and does not print a percentage on the page read here.</li>
            <li>What counts as the wage base is not the same list in each place. Ontario excludes vacation pay already earned. British Columbia's public page includes previously paid vacation pay. The federal definition is every form of remuneration for work performed, except tips and other gratuities.</li>
            <li>The <a href="${CRA}">Canada Revenue Agency</a> says vacation pay is reported as employment income on the T4 for the year it is received, with income tax, EI premiums and CPP contributions withheld. That is payroll, not a retiring allowance.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#which">Which statute applies</a></li>
            <li><a href="#federal">Federal weeks and percentages</a></li>
            <li><a href="#wages">What counts as wages</a></li>
            <li><a href="#when">When it is paid, and when the job ends</a></li>
            <li><a href="#provinces">Province-by-province thresholds</a></li>
            <li><a href="#example">A labelled $52,000 illustration</a></li>
            <li><a href="#tax">How vacation pay is taxed</a></li>
            <li><a href="#missing">Provinces not in the table</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="which">Which vacation law applies to your job?</h2>
    <p>The statute that regulates the employer, not the city on your home address. <a href="${CLC167}">Part III of the Canada Labour Code</a> applies to employment in connection with a federal work, undertaking or business, other than a work of a local or private nature in Yukon, the Northwest Territories or Nunavut, and it also applies to certain corporations that perform a federal function. A job that is not in that group is under the province or territory where the work is regulated. Sitting in Toronto does not put a federally regulated employer onto the Ontario guide.</p>
    <p><a href="${CLC168}">Section 168</a> says the Code applies despite another law, custom, contract or arrangement, and it also says nothing in the Part cuts a right that is more favourable to the employee. A contract can beat the minimum. It cannot undercut it. The same section says Divisions II, IV, V and VIII do not apply where a collective agreement gives rights and benefits at least as favourable, including length of leave, rates of pay and qualifying periods, and where disagreements on those matters go to the agreement's third-party settlement. Annual vacation is in that list of divisions. The <a href="${LABOUR}">Labour Program page</a> states the same waiver in plain language: the requirements may be waived under a collective agreement that is at least as good as the Code and that includes third-party settlement of disputes.</p>
    <p>Overtime clocks and statutory holiday formulas are a different article, <a href="/blog/overtime-stat-holiday-pay-canada/">overtime and stat holiday pay</a>. Notice and pay in lieu when the job ends are <a href="/blog/termination-pay-notice-canada/">termination notice and pay</a>. Vacation is the third minimum, and it is the one this page calculates.</p>

    <h2 id="federal">How much vacation time and vacation pay does the Canada Labour Code require?</h2>
    <p>At least two weeks after one year, three weeks after five consecutive years with the same employer, and four weeks after 10 consecutive years, with vacation pay of 4%, 6% and 8%. <a href="${CLC184}">Section 184</a> says that, in respect of every year of employment, every employee is entitled to a vacation with vacation pay of at least two weeks after at least one year of employment, at least three weeks after at least five consecutive years with the same employer, and at least four weeks after at least 10 consecutive years with the same employer. <a href="${CLC18401}">Section 184.01</a> sets the pay at 4% of wages during the year of employment for which the vacation is owed, 6% once five consecutive years with the same employer are complete, and 8% once 10 consecutive years with the same employer are complete.</p>
    <p>The <a href="${LABOUR}">Labour Program page</a> prints the same three steps in one place: when the vacation is two weeks, vacation pay is 4% of earnings; when it is three weeks, 6%; when it is four weeks, 8%. It calculates that percentage on the gross wages earned during the year of employment. The page and the statute are the same thresholds. The statute is the one that uses the defined word "wages."</p>
    <p><a href="${CLC183}">Section 183</a> defines a year of employment as continuous employment by one employer for twelve consecutive months starting on the hire date or a later anniversary, or a calendar year or another year the employer sets under the regulations for an industrial establishment. The Labour Program page says you complete that year before you are entitled to take the vacation, and that the wages earned during it are the base for the pay. <a href="${CLC185}">Section 185</a> says the vacation begins no later than ten months after the end of the year that earned it. The Labour Program page says the same deadline as 10 months, and it says that if there is no agreement on the timing, the employer gives at least two weeks' notice of the start. That two-week scheduling notice is in <a href="${CLSR}">section 13 of the Canada Labour Standards Regulations</a>.</p>
    <p>A partial year is not ignored when employment ends, and a short year can still produce time off when the employer has chosen a calendar year or another determined year. Regulation section 13 says that, within ten months after the start of that determined year or its anniversary, the employer grants a vacation with vacation pay to an employee who has completed less than 12 months of continuous employment. The length is the employee's section 184 week entitlement, divided by 12, multiplied by the completed months. The division by 12 is the regulation's pro-rate. It is not a second percentage on top of 4%, 6% or 8%.</p>
    <p><a href="${CLC186}">Section 186</a> deems vacation pay to be wages for all purposes. <a href="${CLC187}">Section 187</a> says that where one or more general holidays occur during a vacation granted under the Division, the vacation may be extended by one day for each such holiday, and the employer pays the wages for those holidays in addition to vacation pay. The holiday list itself is on the Labour Program page. Holiday pay is not a fourth vacation percentage. Provincial holiday formulas are in <a href="/blog/overtime-stat-holiday-pay-canada/">overtime and stat holiday pay</a>.</p>

    <h2 id="wages">What counts as wages when vacation pay is calculated?</h2>
    <p>Under the Code, wages include every form of remuneration for work performed and do not include tips and other gratuities. That is the definition in <a href="${CLC166}">section 166</a>, and the <a href="${LABOUR}">Labour Program page</a> repeats it for vacation: every form of payment for work performed, except tips and other gratuities. The page points to a separate interpretation guide for more detail. This article does not restate that guide. If a payment is not remuneration for work performed, the definition on section 166 does not pull it in by itself.</p>
    <p>Ontario's list is itemized, and it is not the federal list. The <a href="${ON}">Ontario vacation guide</a> says vacation pay is calculated on gross wages that include regular earnings, including commissions; bonuses and gifts that are non-discretionary or related to hours of work; overtime pay; public holiday pay; termination pay; allowances for room and board; and domestic or sexual violence leave pay. The same guide says the base does not include vacation pay paid out or earned but not yet paid, tips or other gratuities, discretionary bonuses and gifts that are not related to hours of work, production or efficiency, expenses and travelling allowances, living allowances, employer contributions to a benefit plan and payments from a benefit plan that the employee is entitled to, federal employment insurance benefits, or severance pay.</p>
    <p>British Columbia's <a href="${BC}">annual vacation page</a> says total wages for this purpose include regular wages, salary and commissions, statutory holiday pay, paid sick days required by the Employment Standards Act, and previously paid vacation pay. That last item is the opposite of Ontario's exclusion of vacation pay from the base. A dollar of vacation pay paid in British Columbia can raise next year's base. A dollar of vacation pay in Ontario is left out of the base the guide describes. The same labelled salary will not produce the same cheque once those lists diverge. The illustration later assumes the $52,000 is already the wage base each rule uses. It does not rebuild the lists.</p>
    <p>Alberta's <a href="${AB}">vacations page</a> states the percentage of wages, and for a monthly salary it states a different method: the regular rate for the time of the vacation, with each week calculated by dividing the monthly wage by 4.3333. Hourly, weekly, commission and other incentive pay use the percentage table instead. Manitoba's <a href="${MB}">fact sheet</a> says gross wages include all regular wages and any general holiday pay, and that regular wages include commission, salary, hourly pay, bonuses tied to productivity, and other wages for regular hours. It says overtime wages, wages in lieu of notice, and the previous year's vacation wages are not included. Three provinces, three bases. The federal definition is the fourth.</p>

    <h2 id="when">When must vacation pay be paid, and what is owed if the job ends?</h2>
    <p>Federally, the employer pays it within 14 days before the vacation period begins, or on the regular payday during or immediately after the vacation if paying earlier is not practicable or if that later payday is the established practice in the industrial establishment. That timing is <a href="${CLSR}">section 13 of the regulations</a>, which is the time <a href="${CLC185}">section 185</a> points to when it says vacation pay is paid at the time the regulations prescribe. If the vacation is split, section 185 says each period is paid its proportion of the vacation pay. Regulation section 14 says an employee may, by written agreement, postpone or waive the vacation for a specified year. The same section says the employer then pays the vacation pay within 10 months after the end of that year.</p>
    <p>If employment ends, <a href="${CLC188}">section 188</a> says the employer pays, within 30 days after the day employment ceases, any vacation pay still owing for a prior completed year, and the applicable percentage under section 184.01 of the wages earned in the completed portion of the current year for which vacation pay has not been paid. The <a href="${LABOUR}">Labour Program page</a> says the same payout: prior completed years within 30 days after the day employment ended, plus vacation pay for the partially completed current year. Leaving in month six does not erase the percentage on the wages of those six months.</p>
    <p>Ontario's guide says that, in most cases, vacation pay for a completed entitlement year or stub period is paid in a lump sum sometime before the employee takes the time. If the time is taken in periods of less than one week, it is paid on or before the payday for the period in which the vacation falls. If the employee has agreed electronically or in writing that vacation pay will be paid on each paycheque as it accrues, the wage statement may show that amount separately, or the employer issues a separate statement. Vacation time earned in a completed year or stub period is taken within 10 months after that year or stub ends. An employee who does not finish the year or the stub does not qualify for vacation time, but the guide says vacation pay is earned as wages are earned. One hour still carries at least four per cent, or six per cent if the length of employment calls for it.</p>
    <p>When Ontario employment ends, the guide says vacation pay must be paid within seven days of the employment ending or on what would have been the next payday, whichever is later. Its worked narrative, which is the guide's own example and not this page's illustration, is an employee who quit before a scheduled vacation: the employer pays the vacation pay already earned for the completed year plus four per cent of wages in the incomplete year. The guide also says an employee earns vacation pay on termination pay. Severance pay is on the exclusion list above, so it is not in that base. How termination pay itself is counted in weeks is the <a href="/blog/termination-pay-notice-canada/">termination notice page</a>. How a retiring allowance is withheld is <a href="/blog/severance-pay-tax-canada/">severance pay and tax</a>. Those are not vacation percentages.</p>
    <p>British Columbia's page says vacation pay is paid at least 7 days before the annual vacation starts, unless the employee and employer agree in writing to pay it on every paycheque. Any vacation pay received becomes part of total wages for that year. Employees must take the time off. The page says they cannot skip the time and just receive the pay, and the time is taken within 12 months of being earned. When employment ends, all remaining vacation pay is paid on the last paycheque. Someone employed for less than a year is paid 4 percent. Someone employed for 5 calendar days or less is not entitled to annual vacation pay.</p>
    <p><a href="${AB}">Alberta</a> says that if vacation pay is paid each pay period, it is paid at least once a month, on each pay period, or at least one day before the vacation if it has not already been paid and the employee requests it, and no later than the next regular payday after the vacation begins. Before 12 months of employment, termination requires 4% of wages earned during the employment. After the employee is entitled to annual vacation, the employer pays the unpaid entitlement for the previous year, plus at least 4% or 6% of wages from the date the employee last became entitled to an annual vacation until the termination date, matching the two-week or three-week entitlement. The payout is within 10 consecutive days after the end of the pay period in which termination occurred, or 31 consecutive days after the last day of employment. The employer chooses. Manitoba says vacation pay is paid no later than the last day of work before the vacation and within 10 months of earning it. On termination it is paid within 10 working days from the last day worked, including the portion earned from the first day if a year is not yet complete. Manitoba also says an employer cannot use vacation as the notice period. An employee who is ending the job may use vacation for the notice period if the employer agrees.</p>

    <h2 id="provinces">How do the provincial thresholds compare with the federal 4%, 6% and 8%?</h2>
    <p>Only the jurisdictions whose own page was read are in the table. A blank percentage means the page did not print one. It does not mean the percentage is zero, and it is not a guess.</p>
    <div class="table-wrapper">
    <table>
        <caption>Vacation time and vacation pay printed on the government pages linked in Sources. Percentages are copied in the form that page used. Saskatchewan's page did not print a percentage.</caption>
        <thead>
            <tr><th>Jurisdiction</th><th>Vacation time</th><th>Vacation pay</th><th>Service threshold</th></tr>
        </thead>
        <tbody>
            <tr><td>Federal</td><td>At least two weeks</td><td>4% of wages</td><td>At least one year of employment</td></tr>
            <tr><td>Federal</td><td>At least three weeks</td><td>6% of wages</td><td>At least five consecutive years with the same employer</td></tr>
            <tr><td>Federal</td><td>At least four weeks</td><td>8% of wages</td><td>At least 10 consecutive years with the same employer</td></tr>
            <tr><td>Ontario</td><td>Two weeks after each 12-month vacation entitlement year</td><td>At least four per cent of gross wages, excluding vacation pay</td><td>Less than five years of employment</td></tr>
            <tr><td>Ontario</td><td>Three weeks</td><td>At least six per cent of gross wages</td><td>Five or more years at the end of the entitlement year or stub period</td></tr>
            <tr><td>British Columbia</td><td>2 weeks</td><td>At least 4 percent of wages paid in the previous year</td><td>After 12 months</td></tr>
            <tr><td>British Columbia</td><td>3 weeks</td><td>At least 6 percent of wages earned in the previous year</td><td>After the employee completes 5 years</td></tr>
            <tr><td>Alberta</td><td>Not entitled to time unless the contract says so</td><td>4% of wages</td><td>Less than 1 year</td></tr>
            <tr><td>Alberta</td><td>2 weeks</td><td>4% of yearly wages</td><td>1 to 4 years</td></tr>
            <tr><td>Alberta</td><td>3 weeks</td><td>6% of yearly wages</td><td>5 years or more</td></tr>
            <tr><td>Manitoba</td><td>At least two weeks after each of the first four years</td><td>4% of gross wages</td><td>Before five consecutive years with the same employer are complete</td></tr>
            <tr><td>Manitoba</td><td>At least 3 weeks</td><td>6% of gross wages</td><td>After completing 5 years with the same employer</td></tr>
            <tr><td>Saskatchewan</td><td>A minimum of three weeks after each year</td><td>Not printed on the page</td><td>Each year of employment</td></tr>
            <tr><td>Saskatchewan</td><td>A minimum of four weeks</td><td>Not printed on the page</td><td>After 10 years with the same employer</td></tr>
        </tbody>
    </table>
    </div>
    <p>Read the service column before you apply the percentage. Federal 6% and 8% require consecutive years with the same employer. Ontario's six per cent is for employees with five or more years at the end of the entitlement year or stub. British Columbia's 6 percent follows completion of 5 years, and the public page says a leave under the Act, or the sale of a business, does not affect length of employment. Alberta's 6% is "5 years or more," and the page says employees must work for one year before they are entitled to vacation time, while the percentage table still shows 4% of wages in a year under one year. Manitoba's fact sheet adds a timing trap inside the fifth year: employees earn 4% during that year, and once the fifth year is complete they are entitled to 3 weeks and 6% on the prior year's earnings, so the employer pays an additional 2% on those same earnings. If employment ends during the fifth year, before it is complete, the fact sheet says the payout stays at 4%.</p>
    <p>Saskatchewan is the row people want to "complete" from memory. The <a href="${SK}">Saskatchewan page</a> that was opened prints three weeks after each year of employment and four weeks after 10 years with the same employer. It links a vacation pay calculator. It does not print a percentage. The calculator was not run for this article. The percentage is not published on that page, so the cell says so.</p>
    <p>Paying the percentage on every cheque does not, by itself, cancel the time off. Manitoba says employees are still entitled to take the time, and because the pay was already paid they do not receive a second vacation payment while they are off. Ontario allows the each-paycheque method only with an electronic or written agreement, and the amount is shown separately. British Columbia allows payday payout with a written agreement, and still requires the time to be taken. Federally, waiving the time off requires a written agreement for a specified year, and the pay is then due within 10 months after that year ends. A standing practice of adding 4% on the stub and treating that as a substitute for time off is not what those pages describe.</p>

    <h2 id="example">What does 4%, 6% and 8% produce on a labelled $52,000 wage base?</h2>
    <p>The household below is an illustration. The $52,000 is not a median wage, not a survey, and not your T4. It is a round base chosen so the federal percentages land on whole dollars. Use it only if that figure is already the wage base the statute uses. Ontario would drop vacation pay and severance out of a real base and would add overtime, public holiday pay and termination pay. British Columbia's public page would keep previously paid vacation pay inside the base. Manitoba would drop overtime, wages in lieu of notice, and the previous year's vacation wages. If those adjustments apply, the percentage is applied to a different number than $52,000.</p>
    <p class="did-you-know" data-info-gain>Labelled illustration, not a pay stub: 4% of an illustration wage base of $52,000 is $2,080, 6% is $3,120, and 8% is $4,160. Those three results are the federal steps in section 184.01. Manitoba's fact sheet, once five consecutive years are complete, also requires an additional 2% on the prior year's earnings, which is $1,040 on the same illustration base. Saskatchewan's percentage is not in the table because the page did not print one.</p>
    <div class="example-box">
        <div class="example-title">Illustration: one wage base, five statutes, no second adjustments</div>
        <p>The illustration wage base is $52,000. It is treated as the wages the relevant page uses, with none of the inclusions or exclusions applied a second time. Four percent of $52,000 is $2,080. That is the federal amount under section 184.01 for an employee who has not reached five consecutive years, and it is also 4% on Alberta's table for someone in the 1-to-4-year row and 4% on Manitoba's fact sheet before five consecutive years are complete. Ontario's guide would describe the same arithmetic as four per cent of gross wages, if $52,000 were already the gross wages after the guide's exclusions.</p>
        <p>Six percent of the illustration base is $3,120. That is the federal amount after five consecutive years with the same employer, Alberta's 6% at 5 years or more, Manitoba's 6% after five consecutive years, and British Columbia's 6 percent after 5 years, again only if $52,000 is already that province's wage base. Eight percent of the illustration base is $4,160. Among the pages read, that third step is the federal 8% after 10 consecutive years with the same employer. Ontario, British Columbia, Alberta and Manitoba do not print an 8% statutory vacation-pay step. <a href="${ON}">Ontario's guide</a> does print "eight per cent" once, as a contract example, not as a statutory step.</p>
        <p>Manitoba's additional 2% is not a fourth federal rate. It is the fact sheet's top-up so that, once the fifth year is complete, the prior year's earnings are brought from 4% to 6%. Two percent of the illustration base is $1,040. Added to the $2,080, that is the same $3,120 as 6% of $52,000. The fact sheet's own dollar example uses $40,000 of 2019 earnings and is not repeated here. If the illustration employee leaves during the fifth year, before it is complete, the fact sheet keeps the payout at 4%, which is $2,080 on this base, and the extra $1,040 is not owed.</p>
    </div>

    <h2 id="tax">How is vacation pay taxed?</h2>
    <p>It is employment income in the year it is received, and the employer withholds income tax, EI premiums and CPP contributions. The <a href="${CRA}">Canada Revenue Agency vacation-pay page</a> says the payment is reported on the employee's T4 for the year the vacation pay is received, including amounts paid to a trust as credits for vacation earned in the year. The withholdings are income tax, EI premiums and CPP contributions. The method depends on how the pay is made. If the employee receives vacation pay while on vacation leave, EI premiums and CPP contributions are calculated as they are for regular salary. If tax tables are used, the table follows the vacation period when the vacation is paid separately, and the regular pay period when the vacation pay is included with other earnings.</p>
    <p>If the employee does not take vacation and is paid the vacation amount on top of regular salary, or is paid vacation pay continuously through the year at the labour-standards rate and does not receive it again while on vacation, the same page says income tax and CPP use the bonus or irregular-payments method, while EI premiums are still calculated as for regular salary. That is why a 4% line on every paycheque can be withheld differently from a lump sum paid the week before a two-week vacation. The bonus method is the subject of <a href="/blog/bonus-tax-canada/">bonus tax</a>. It is a withholding method. It is not a statement that vacation pay has stopped being employment income.</p>
    <p>The <a href="${T4}">T4 slip instructions</a> tell the employer to report vacation pay in box 14, employment income, with the rest of salary and wages, and they also list wages in lieu of termination notice in that box. The CRA vacation-pay page adds box 24 for EI insurable earnings, box 26 for CPP or QPP pensionable earnings, and box 56 for PPIP insurable earnings if the employee worked in Quebec. The page cites the Income Tax Act rule that employment income is income from an office or employment. It does not print a special vacation-pay tax rate. There is no separate vacation bracket on that page.</p>
    <p>Employment Insurance treats the same dollars as earnings, which is a benefits question rather than an income-tax bracket. <a href="${EI}">Service Canada's earnings page</a> lists vacation pay among earnings, and it says earnings paid or payable because of a layoff or separation, including vacation pay, pay in lieu of notice and severance pay, are normally allocated starting the week of the layoff or separation, using normal weekly earnings from that job. The page has its own dollar example. This article does not copy it. The allocation can move the week benefits start. The record that carries the payment is the <a href="/blog/record-of-employment-roe-canada/">record of employment</a>. A retiring allowance, which the severance-tax article separates from wages, is not this vacation calculation.</p>

    <h2 id="missing">What about provinces that are not in the table?</h2>
    <p>Check that province's own employment-standards page, and do not borrow a neighbour's percentage. Quebec, New Brunswick, Nova Scotia's amount, Prince Edward Island, Newfoundland and Labrador, Yukon, the Northwest Territories and Nunavut are not in the table. Nova Scotia's <a href="${NS}">vacation and holidays index</a> was opened. It confirms that the Labour Standards Code guarantees a minimum vacation and vacation pay, and it links onward to the page that states the amount. That amount page was not the page that loaded, so no Nova Scotia weeks or percentage are printed here. Other provincial and territorial addresses either did not return the standards text or returned a directory that did not state a percentage. Filling those cells from memory would invent a rate. The employment standards office for the province that regulates the job is the source. A collective agreement can set a different, more favourable entitlement on top of whatever that office publishes.</p>
    <p>Vacation in a job offer is a bargaining line, not a substitute for the statute. How to price the rest of an offer is <a href="/blog/negotiate-job-offer-canada/">negotiating a job offer</a>. The weeks an employer chooses to give above the minimum are still paid under the contract. The percentages in the table are only the floors the pages printed.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is vacation pay always 4% in Canada?</h3>
    <p>No. Four percent is the federal floor after one year and before five consecutive years, and it is also the lower step Ontario, British Columbia, Alberta and Manitoba print. The federal steps continue to 6% and 8%. Several provinces do not print the 8% step. Saskatchewan's opened page does not print a percentage at all.</p>
    <h3>Do you get vacation pay if you quit before a full year?</h3>
    <p>Often yes, and the page that governs the job says how. The Canada Labour Code requires the applicable percentage on the completed portion of the current year, paid within 30 days after employment ceases, plus any amount still owing for a prior completed year. Ontario says vacation pay is earned as wages are earned, even if the year that would have produced vacation time was not finished. British Columbia says an employee who works less than a year is paid 4 percent, and an employee employed for 5 calendar days or less is not entitled to annual vacation pay. Alberta says 4% of wages if employment ends before 12 months.</p>
    <h3>Does 4% on every paycheque replace the right to take vacation?</h3>
    <p>Not on the pages read here. Manitoba still requires the time off. Ontario and British Columbia allow payday payout only with the agreement those pages describe, and they still describe time off. A federal waiver of the vacation itself has to be in writing for a specified year, and the pay is then due within 10 months after that year.</p>
    <h3>Is vacation pay the same as statutory holiday pay?</h3>
    <p>No. Vacation pay is the percentage of wages for annual vacation. General holiday pay is a separate entitlement. The <a href="${LABOUR}">Labour Program page</a> lists 10 federal general holidays. A holiday that falls during a federal vacation can add a day under section 187, with holiday wages paid in addition to vacation pay. Provincial holiday formulas are on the overtime and stat holiday page.</p>
    <h3>Is vacation pay a retiring allowance?</h3>
    <p>No. The CRA vacation-pay page treats it as employment income on the T4 for the year it is received. Ontario's vacation guide puts severance pay outside the vacation-pay wage base. The withholding on a retiring allowance is a different article. Putting vacation pay inside a round severance number hides a wage that was already earned.</p>
    <h3>Can a contract give more vacation than the statute?</h3>
    <p>Yes. The Canada Labour Code keeps any right or benefit that is more favourable to the employee. Ontario's guide says a contract or collective agreement may provide a greater right. British Columbia's page says agreements to give more vacation days or vacation pay can be enforced. The table is the floor, not a cap.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CLC184}">Justice Laws: Canada Labour Code, section 184, annual vacation with pay</a>, reviewed December 6, 2026. The Act page states it is current to 2026-11-12 and last amended on 2026-10-20.</li>
        <li><a href="${CLC18401}">Justice Laws: Canada Labour Code, section 184.01, calculation of vacation pay</a>, reviewed December 6, 2026</li>
        <li><a href="${CLC183}">Justice Laws: Canada Labour Code, section 183, year of employment</a>, reviewed December 6, 2026</li>
        <li><a href="${CLC185}">Justice Laws: Canada Labour Code, section 185, granting of vacation</a>, reviewed December 6, 2026</li>
        <li><a href="${CLC186}">Justice Laws: Canada Labour Code, section 186, vacation pay deemed to be wages</a>, reviewed December 6, 2026</li>
        <li><a href="https://laws-lois.justice.gc.ca/eng/acts/L-2/section-187.html">Justice Laws: Canada Labour Code, section 187, general holiday during vacation</a>, reviewed December 6, 2026</li>
        <li><a href="${CLC188}">Justice Laws: Canada Labour Code, section 188, vacation pay when employment ends</a>, reviewed December 6, 2026</li>
        <li><a href="${CLC166}">Justice Laws: Canada Labour Code, section 166, definition of wages</a>, reviewed December 6, 2026</li>
        <li><a href="${CLC167}">Justice Laws: Canada Labour Code, section 167, application of Part III</a>, reviewed December 6, 2026</li>
        <li><a href="${CLC168}">Justice Laws: Canada Labour Code, section 168, more favourable benefits and collective agreements</a>, reviewed December 6, 2026</li>
        <li><a href="${CLSR}">Justice Laws: Canada Labour Standards Regulations, including sections 12 to 14 on annual vacation</a>, reviewed December 6, 2026. The regulations page states they are current to 2026-11-12.</li>
        <li><a href="${LABOUR}">Labour Program: annual vacations and general holidays for federally regulated employees</a>, reviewed December 6, 2026</li>
        <li><a href="${ON}">Ontario: Your guide to the Employment Standards Act, vacation</a>, reviewed December 6, 2026</li>
        <li><a href="${BC}">British Columbia: annual vacation</a>, reviewed December 6, 2026. The page says it was last updated on January 31, 2024.</li>
        <li><a href="${AB}">Alberta: vacations and vacation pay</a>, reviewed December 6, 2026</li>
        <li><a href="${MB}">Manitoba: vacations fact sheet</a>, reviewed December 6, 2026</li>
        <li><a href="${SK}">Saskatchewan: vacations and vacation pay</a>, reviewed December 6, 2026</li>
        <li><a href="${NS}">Nova Scotia: vacation and holidays index</a>, reviewed December 6, 2026. The index does not print the weeks or the percentage.</li>
        <li><a href="${CRA}">Canada Revenue Agency: vacation pay and public holiday payments</a>, reviewed December 6, 2026</li>
        <li><a href="${T4}">Canada Revenue Agency: T4 slip, information for employers</a>, reviewed December 6, 2026</li>
        <li><a href="${EI}">Service Canada: employment insurance, various types of earnings</a>, reviewed December 6, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/bereavement-leave-canada/">Bereavement leave: paid and unpaid days</a></li>
        <li><a href="/blog/termination-pay-notice-canada/">Termination notice and pay: the statutory weeks, federally and in Ontario, British Columbia and Alberta</a></li>
        <li><a href="/blog/overtime-stat-holiday-pay-canada/">Overtime and stat holiday pay, which are not the vacation percentage</a></li>
        <li><a href="/blog/severance-pay-tax-canada/">How a retiring allowance is withheld, which is not vacation pay</a></li>
        <li><a href="/blog/how-to-negotiate-severance-canada/">How to separate earned vacation from a severance offer</a></li>
        <li><a href="/blog/record-of-employment-roe-canada/">Record of employment, including vacation pay on a separation</a></li>
        <li><a href="/blog/bonus-tax-canada/">Bonus and irregular-payment withholding, the method CRA names for some vacation pay</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The statute sets the floor. The offer is where extra weeks are priced.</strong></p>
        <p>The Canadian Raise Guide covers how to ask for pay, including the parts of a package that are not the statutory vacation percentage.</p>
        <a href="/ebooks/raise-guide/" class="cta-button">Get the 2026 Raise Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/overtime-stat-holiday-pay-canada/">Overtime and stat holiday pay</a> &middot; <a href="/blog/termination-pay-notice-canada/">Termination notice and pay</a> &middot; <a href="/blog/how-to-negotiate-severance-canada/">How to negotiate severance</a> &middot; <a href="/blog/severance-pay-tax-canada/">Severance pay and tax</a> &middot; <a href="/blog/negotiate-job-offer-canada/">How to negotiate a job offer</a> &middot; <a href="/blog/minimum-wage-by-province-canada/">Minimum wage by province</a> &middot; <a href="/blog/statutory-holidays-canada-by-province/">Statutory holidays by province: who gets paid and the 2027 dates</a> &middot; <a href="/blog/paid-sick-days-canada/">Sick leave rules</a> &middot; <a href="/blog/overtime-pay-rules-canada/">Overtime pay rules</a> &middot; <a href="/blog/final-paycheque-rules-canada/">Final paycheque rules</a></p>

    ${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const vacationPayCanadaPost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'career-employment-rights',
  slug: 'vacation-pay-canada',
  title: 'Vacation Pay in Canada: How Much You Get, Federally and by Province',
  excerpt:
    'Federal vacation pay is 4% of wages after one year, 6% after five consecutive years, and 8% after ten. Ontario, B.C., Alberta and Manitoba print their own steps. Saskatchewan prints the weeks only.',
  content,
});
