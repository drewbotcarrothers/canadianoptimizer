import { batchFooter, batchPost } from './types';

const D = '2026-12-17';
const HUB = '/category/earning-more/career-employment-rights/';
const FED = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/vacations-holidays.html';
const ON = 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/public-holidays';
const BC = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/statutory-holidays';
const BCQ = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/statutory-holidays/qualify-for-statutory-holiday-pay';
const BCC = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/statutory-holidays/calculate-statutory-holiday-pay';
const AB = 'https://www.alberta.ca/alberta-general-holidays';
const SKL = 'https://www.saskatchewan.ca/business/employment-standards/public-statutory-holidays/list-of-saskatchewan-public-holidays';
const SKP = 'https://www.saskatchewan.ca/business/employment-standards/public-statutory-holidays/paying-employees-for-public-holidays';
const MB = 'https://www.gov.mb.ca/labour/standards/doc,gen-holidays-after-april-30-07,factsheet.html';
const NS = 'https://novascotia.ca/lae/employmentrights/holidaypay.asp';

const disclaimer = `General education, not legal or employment advice. The holiday lists, qualifying tests, pay formulas and 2027 dates come from the federal, Ontario, British Columbia, Alberta, Saskatchewan, Manitoba and Nova Scotia government pages named beside each row, read on December 17, 2026. Quebec, New Brunswick, Prince Edward Island, Newfoundland and Labrador and the territories were not read for this article and are not described. Where a page does not print a date or a test, this article says so. Maya and her pay figures are a labelled illustration, and the dollar results are this page's arithmetic. A contract or collective agreement can give more than the statute, and some industries have their own rules.`;

const content = `<div class="container">

    <div class="hook">
        Every province prints its own list of paid holidays, and the same part-time shift can earn $90 in one province and $150 in another. <span class="highlight">The list of days is the easy part. How the pay is calculated is where the money differs.</span> This page sits in our <a href="${HUB}">employment standards and rights hub</a>, beside vacation pay, minimum wage and sick days.
    </div>

    <p>There is no single national list of statutory holidays in Canada. Federally regulated employees get 10 general holidays under the Canada Labour Code, and everyone else follows the province where they work: Ontario prints 9 public holidays, British Columbia 11, Alberta 9, Saskatchewan 10, Manitoba 9 and Nova Scotia 6 paid holidays. Five days are on every one of those seven lists: New Year's Day, Good Friday, Canada Day, Labour Day and Christmas Day.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The day count runs from 6 in Nova Scotia to 11 in British Columbia. Boxing Day is a paid holiday federally and in Ontario only, among the seven jurisdictions read here. Remembrance Day is paid federally, in British Columbia, Alberta and Saskatchewan.</li>
            <li>Three jurisdictions use a flat share of recent wages: the federal one-twentieth, Saskatchewan's 5% and Manitoba's 5% for workers whose hours vary. British Columbia, Alberta and Nova Scotia pay an average day, which is wages divided by days worked.</li>
            <li>For a part-timer who worked 12 days and earned $1,800 in the four weeks before a holiday, a flat share of wages gives $90 and an average day gives $150, on this page's labelled example.</li>
            <li>Working on the day pays time-and-a-half on top of the holiday pay in the federal, Saskatchewan, Manitoba, Nova Scotia and British Columbia rules, and Alberta and Ontario let the employer choose between that and a substitute day off.</li>
            <li>2027 dates are printed by British Columbia, Alberta, Saskatchewan and Manitoba. Christmas Day 2027 is a Saturday, and the provinces treat a holiday on a day off very differently.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#which">Which days are statutory holidays where you work</a></li>
            <li><a href="#dates">2027 dates where the government prints them</a></li>
            <li><a href="#qualify">Who qualifies for holiday pay</a></li>
            <li><a href="#pay">How the holiday pay is calculated</a></li>
            <li><a href="#example">A labelled part-time example</a></li>
            <li><a href="#work">What you are paid if you work the day</a></li>
            <li><a href="#weekend">When the holiday lands on a day off</a></li>
            <li><a href="#move">Moving a holiday and what happens when the job ends</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="which">Which days are statutory holidays where you work?</h2>
    <p>The ones on the list of the government that regulates your employer. A bank, airline, railway or telecom is under the Canada Labour Code, and the <a href="${FED}">Labour Program page</a> lists 10 general holidays: New Year's Day, Good Friday, Victoria Day, Canada Day, Labour Day, the National Day for Truth and Reconciliation, Thanksgiving Day, Remembrance Day, Christmas Day and Boxing Day. Most other employees follow the province or territory where they do the work. Alberta's page, for example, says its rules cover work performed in Alberta and that the location of the head office or corporate registration is not relevant.</p>
    <p class="did-you-know" data-info-gain>The comparison below is this page's own grid. For seven jurisdictions it puts the day list, the qualifying test, the pay formula and the pay for working the day side by side, and it runs one labelled part-timer through every formula to show how far apart the dollars land.</p>
    <table>
        <caption>Paid holidays by jurisdiction, from each government page</caption>
        <thead>
            <tr>
                <th>Jurisdiction</th>
                <th>Paid holidays printed</th>
                <th>Days that are on the list</th>
                <th>Named as not required</th>
                <th>Source</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Federal (Canada Labour Code)</td>
                <td>10</td>
                <td>New Year's Day, Good Friday, Victoria Day, Canada Day, Labour Day, National Day for Truth and Reconciliation, Thanksgiving Day, Remembrance Day, Christmas Day, Boxing Day</td>
                <td>Not printed on the page read</td>
                <td><a href="${FED}">Labour Program: vacations and holidays</a></td>
            </tr>
            <tr>
                <td>Ontario</td>
                <td>9</td>
                <td>New Year's Day, Family Day, Good Friday, Victoria Day, Canada Day, Labour Day, Thanksgiving Day, Christmas Day, Boxing Day</td>
                <td>Easter Sunday, Easter Monday, the first Monday in August and Remembrance Day</td>
                <td><a href="${ON}">Ontario ESA guide: public holidays</a></td>
            </tr>
            <tr>
                <td>British Columbia</td>
                <td>11 in the 2027 list</td>
                <td>New Year's Day, Family Day, Good Friday, Victoria Day, Canada Day, B.C. Day, Labour Day, National Day for Truth and Reconciliation, Thanksgiving Day, Remembrance Day, Christmas Day</td>
                <td>Easter Sunday, Easter Monday and Boxing Day</td>
                <td><a href="${BC}">B.C. statutory holidays</a></td>
            </tr>
            <tr>
                <td>Alberta</td>
                <td>9</td>
                <td>New Year's Day, Alberta Family Day, Good Friday, Victoria Day, Canada Day, Labour Day, Thanksgiving Day, Remembrance Day, Christmas Day</td>
                <td>Easter Monday, Heritage Day, the National Day for Truth and Reconciliation and Boxing Day are optional days an employer can choose to recognize</td>
                <td><a href="${AB}">Alberta general holidays</a></td>
            </tr>
            <tr>
                <td>Saskatchewan</td>
                <td>10</td>
                <td>New Year's Day, Family Day, Good Friday, Victoria Day, Canada Day, Saskatchewan Day, Labour Day, Thanksgiving Day, Remembrance Day, Christmas Day</td>
                <td>Easter Monday, Christmas Eve, Boxing Day. The National Day for Truth and Reconciliation is not a public holiday under The Saskatchewan Employment Act.</td>
                <td><a href="${SKP}">Saskatchewan: paying employees for public holidays</a></td>
            </tr>
            <tr>
                <td>Manitoba</td>
                <td>9</td>
                <td>New Year's Day, Louis Riel Day, Good Friday, Victoria Day, Canada Day, Labour Day, Orange Shirt Day (the National Day for Truth and Reconciliation), Thanksgiving Day, Christmas Day</td>
                <td>Easter Sunday, Terry Fox Day, Remembrance Day (which has its own business-closing and pay rules) and Boxing Day</td>
                <td><a href="${MB}">Manitoba general holidays fact sheet</a></td>
            </tr>
            <tr>
                <td>Nova Scotia</td>
                <td>6 with pay under the Labour Standards Code</td>
                <td>New Year's Day, Nova Scotia Heritage Day, Good Friday, Canada Day, Labour Day, Christmas Day</td>
                <td>Remembrance Day is covered by a separate law</td>
                <td><a href="${NS}">Nova Scotia: holiday pay</a></td>
            </tr>
        </tbody>
    </table>
    <p>Reading across the rows, New Year's Day, Good Friday, Canada Day, Labour Day and Christmas Day are on all seven lists. Victoria Day and Thanksgiving Day are on every list except Nova Scotia's. Family Day appears under its own name or as Louis Riel Day in Ontario, British Columbia, Alberta, Saskatchewan and Manitoba. Boxing Day is on the federal and Ontario lists only, and the National Day for Truth and Reconciliation is on the federal, British Columbia and Manitoba lists. Alberta's page says employers can choose to recognize extra days, and if they do, all of the holiday pay rules apply to those days as well.</p>
    <p>An employer may also give you more days than the statute requires. Ontario's guide says some employers give a holiday on Easter Sunday, Easter Monday, the first Monday in August or Remembrance Day, but the employer is not required to under the Employment Standards Act. A day your employer gives that is not on the list is a contract or policy question, not a statutory one, and the formulas below do not automatically apply to it.</p>

    <h2 id="dates">What are the 2027 statutory holiday dates?</h2>
    <p>Where a government prints them, the 2027 dates are the ones in the table below. British Columbia, Alberta, Saskatchewan and Manitoba print a 2027 column. The federal page, Ontario's guide and Nova Scotia's page, as read for this article, list the holidays by name and rule and do not print 2027 dates, so this page does not fill them in from a calendar.</p>
    <table>
        <caption>2027 holiday dates, from the four government pages that print them</caption>
        <thead>
            <tr>
                <th>Holiday</th>
                <th>British Columbia</th>
                <th>Alberta</th>
                <th>Saskatchewan</th>
                <th>Manitoba</th>
            </tr>
        </thead>
        <tbody>
            <tr><td>New Year's Day</td><td>Friday, January 1</td><td>January 1</td><td>January 1</td><td>January 1</td></tr>
            <tr><td>Family Day (Louis Riel Day in Manitoba)</td><td>Monday, February 15</td><td>February 15</td><td>February 15</td><td>February 15</td></tr>
            <tr><td>Good Friday</td><td>Friday, March 26</td><td>March 26</td><td>March 26</td><td>March 26</td></tr>
            <tr><td>Victoria Day</td><td>Monday, May 24</td><td>May 24</td><td>May 24</td><td>May 24</td></tr>
            <tr><td>Canada Day</td><td>Thursday, July 1</td><td>July 1</td><td>July 1</td><td>July 1</td></tr>
            <tr><td>August civic holiday</td><td>B.C. Day, Monday, August 2</td><td>Heritage Day, August 2, optional</td><td>Saskatchewan Day, August 2</td><td>Not a general holiday</td></tr>
            <tr><td>Labour Day</td><td>Monday, September 6</td><td>September 6</td><td>September 6</td><td>September 6</td></tr>
            <tr><td>National Day for Truth and Reconciliation</td><td>Thursday, September 30</td><td>September 30, optional</td><td>Not a public holiday under the Act</td><td>September 30 (Orange Shirt Day)</td></tr>
            <tr><td>Thanksgiving Day</td><td>Monday, October 11</td><td>October 11</td><td>October 11</td><td>October 11</td></tr>
            <tr><td>Remembrance Day</td><td>Thursday, November 11</td><td>November 11</td><td>November 11</td><td>Not a general holiday</td></tr>
            <tr><td>Christmas Day</td><td>Saturday, December 25</td><td>December 25</td><td>December 25</td><td>December 25</td></tr>
        </tbody>
    </table>
    <p>The four governments agree on every date they share. Alberta also prints Easter Monday on March 29, 2027 as an optional day. British Columbia's page was last updated on December 31, 2025. Saskatchewan's page says that when New Year's Day, Christmas Day or Remembrance Day falls on a Sunday and a business is normally closed on Sundays, the following Monday is observed, and that a holiday on a Saturday is not observed on a different day. Check the date for your own year on the page for your own government before you schedule shifts around it.</p>

    <h2 id="qualify">Who qualifies for statutory holiday pay?</h2>
    <p>Almost everyone covered by the statute, but each government adds its own test. Federally regulated employees are entitled to a day off with pay on each general holiday. The tests that follow are the ones the provincial pages print, and several of them are not about how long you have worked there.</p>
    <table>
        <caption>Qualifying tests, from each government page</caption>
        <thead>
            <tr>
                <th>Jurisdiction</th>
                <th>Minimum time on the job</th>
                <th>What can disqualify you</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Federal</td>
                <td>The page read does not print a minimum period</td>
                <td>Not printed on the page read</td>
            </tr>
            <tr>
                <td><a href="${ON}">Ontario</a></td>
                <td>None. The guide says it does not matter how recently an employee was hired or how many days they worked before the holiday.</td>
                <td>Failing, without reasonable cause, to work all of the last regularly scheduled day before the holiday or all of the first regularly scheduled day after it (the "last and first rule"), or failing without reasonable cause to work the whole shift on the holiday if you agreed or were required to work</td>
            </tr>
            <tr>
                <td><a href="${BCQ}">British Columbia</a></td>
                <td>Employed for 30 calendar days</td>
                <td>Not having worked or earned wages on 15 of the 30 days before the holiday. The page says the day before and the day after test is not the B.C. rule.</td>
            </tr>
            <tr>
                <td><a href="${AB}">Alberta</a></td>
                <td>At least 30 workdays with the same employer in the 12 months before the holiday</td>
                <td>Being absent when required or scheduled to work on the holiday, or being absent from the last scheduled day before or first scheduled day after without the employer's consent</td>
            </tr>
            <tr>
                <td><a href="${SKP}">Saskatchewan</a></td>
                <td>None. A new employee is entitled even with fewer than four weeks of work. You must still be an employee on the holiday.</td>
                <td>Employment ending before the holiday</td>
            </tr>
            <tr>
                <td><a href="${MB}">Manitoba</a></td>
                <td>None. The length of time an employee has worked does not affect the requirement.</td>
                <td>Being scheduled to work on the holiday but absent without the employer's permission, or being absent without permission on the last scheduled workday before or the first scheduled workday after</td>
            </tr>
            <tr>
                <td><a href="${NS}">Nova Scotia</a></td>
                <td>Entitled to receive pay for at least 15 of the 30 calendar days before the holiday. The page says this does not mean 15 days actually worked.</td>
                <td>Not working the last scheduled shift or day before the holiday or the first scheduled shift or day after it</td>
            </tr>
        </tbody>
    </table>
    <p>Two details change the picture for part-timers and new hires. Saskatchewan, Manitoba and Ontario do not require any length of service. British Columbia, Alberta and Nova Scotia do, and British Columbia's test is about how many of the last 30 days earned wages, not about the days next to the holiday. Nova Scotia's page also says an employer cannot make an employee wait out a probation period, for example 3 months, before holiday pay applies.</p>
    <p>Industry exceptions exist. Alberta's page lists teachers, some commission salespersons, film extras and others as not eligible, and Nova Scotia's lists employees under a collective agreement, most farm employees, real estate and car salespeople and others. If your job is in a special category, read the whole page for your government before you assume the general rule.</p>

    <h2 id="pay">How is statutory holiday pay calculated?</h2>
    <p>There are two families of formula. The first takes a flat share of recent wages, and the second pays an average day.</p>
    <p>Under the Canada Labour Code, general holiday pay for most employees is at least one-twentieth of the wages, excluding overtime, earned in the 4-week period immediately before the week of the holiday. If part of your pay is commission and you have at least 12 weeks of continuous employment, the Labour Program page says it is at least one-sixtieth of the wages, excluding overtime, earned in the 12 weeks before the week of the holiday. Saskatchewan pays 5% of the wages, excluding overtime, earned in the four weeks (28 days) before the holiday, counting vacation pay for vacation taken in those weeks and public holiday pay for any other holiday in them. Manitoba pays a regular day's pay to an employee who consistently works the same hours, and 5% of gross wages in the 4 weeks before the holiday, excluding overtime, when hours or wages vary. Ontario takes the regular wages from the four work weeks before the work week of the holiday, adds the vacation pay payable for those weeks, and divides by 20.</p>
    <p>British Columbia, Alberta and Nova Scotia pay an average day. In British Columbia, total wages divided by the number of days worked, in the 30 calendar days before the holiday, with all wages counted but no overtime, is the statutory holiday pay. Alberta's average daily wage is wages divided by days worked, using either the 4 weeks before the holiday or the 4 weeks ending on the last day of the preceding pay period, and overtime is not counted. Nova Scotia pays a regular day's pay and, if hours change from day to day, says the employer should average the hours over the 30 calendar days before the holiday. Its page works one example as $2,040 of wages over 17 days, an average day's pay of $120.</p>
    <p>Salaried employees who get the day off are usually simpler. Alberta's page says a salaried employee may receive the day off and their full salary for a holiday that falls on a regular workday. Saskatchewan's page shows how a salaried day off with pay is subtracted from the 5% figure so only the balance is owed. This page does not work those cases further.</p>

    <h2 id="example">What does one part-timer get under each formula?</h2>
    <p>A labelled example shows how far apart the two families land. Maya works part-time. In the four weeks before a holiday she worked 12 days and earned $1,800 in wages with no overtime, which is $150 for each day she worked. This is an illustration, not a real payroll record, and it assumes the same 12 days and $1,800 fall inside every government's look-back window, which in practice differ by a day or two.</p>
    <table>
        <caption>Labelled example: 12 days worked, $1,800 earned, no overtime, in the look-back window</caption>
        <thead>
            <tr>
                <th>Rule</th>
                <th>Arithmetic</th>
                <th>Holiday pay</th>
            </tr>
        </thead>
        <tbody>
            <tr><td>Federal, one-twentieth of 4 weeks of wages</td><td>$1,800 ÷ 20</td><td>$90</td></tr>
            <tr><td>Saskatchewan, 5% of 4 weeks of wages</td><td>$1,800 × 5%</td><td>$90</td></tr>
            <tr><td>Manitoba, hours vary, 5% of 4 weeks of wages</td><td>$1,800 × 5%</td><td>$90</td></tr>
            <tr><td>Ontario, wages plus vacation pay payable, divided by 20 (no vacation pay in the window)</td><td>$1,800 ÷ 20</td><td>$90</td></tr>
            <tr><td>British Columbia, average day's pay</td><td>$1,800 ÷ 12 days worked</td><td>$150</td></tr>
            <tr><td>Alberta, average daily wage</td><td>$1,800 ÷ 12 days worked</td><td>$150</td></tr>
            <tr><td>Nova Scotia, average day's pay</td><td>$1,800 ÷ 12 days worked</td><td>$150</td></tr>
        </tbody>
    </table>
    <p>The gap is $60, or $150 less $90. It exists because the flat-share formulas scale with everything earned in the window, so a person who works fewer days gets a smaller amount, while the average-day formulas pay what one day of work pays that person, however few days they work. Run the same arithmetic for a full-time employee who worked 20 days and earned $4,000: one-twentieth is $200, 5% is $200 and $4,000 ÷ 20 days is $200. The formulas agree for steady full-time work and split for part-time schedules.</p>
    <p>Before you rely on a result, check which wages your government counts. British Columbia counts regular wages, salary, commission, statutory holiday pay, paid vacation and the paid sick days required by employment standards. Saskatchewan counts commissions and the vacation pay for vacation actually taken, and Alberta counts performance-related bonuses based on hours of work, production or efficiency as wages. None of the pages count overtime. How to read the overtime and the pay rules on a pay stub is on <a href="/blog/overtime-stat-holiday-pay-canada/">overtime and stat holiday pay</a>, and the wage floor itself is on <a href="/blog/minimum-wage-by-province-canada/">minimum wage by province</a>.</p>

    <h2 id="work">What do you get if you work on a statutory holiday?</h2>
    <p>In most jurisdictions, time-and-a-half for the hours you work, plus the holiday pay itself. The details differ in the choices the employer has.</p>
    <table>
        <caption>Pay for working the holiday, from each government page</caption>
        <thead>
            <tr>
                <th>Jurisdiction</th>
                <th>If you qualify and work the holiday</th>
                <th>If you do not qualify</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><a href="${FED}">Federal</a></td>
                <td>At least 1.5 times the regular rate for the time worked, plus the general holiday pay, with no extra day off. A manager or professional who works gets regular pay and a substitute general holiday with pay at another time.</td>
                <td>Not printed on the page read</td>
            </tr>
            <tr>
                <td><a href="${ON}">Ontario</a></td>
                <td>Either public holiday pay plus premium pay of 1.5 times the regular rate for the hours worked, with no substitute day, or regular wages for the hours worked plus a substitute holiday that is paid with public holiday pay. Both options need the employee's agreement in writing or electronically.</td>
                <td>Most employees who fail to qualify are still entitled to premium pay for every hour worked</td>
            </tr>
            <tr>
                <td><a href="${BCC}">British Columbia</a></td>
                <td>Time-and-a-half for hours worked, double-time for hours over 12, plus an average day's pay. The page's example uses a $150 average day's pay.</td>
                <td>Regular pay for working the day</td>
            </tr>
            <tr>
                <td><a href="${AB}">Alberta</a></td>
                <td>On a regular day of work, the employer chooses between 1.5 times the normal earnings for the hours worked plus the average daily wage, or a future day off with the average daily wage. On a day that is not a regular day of work, 1.5 times what the employee would normally earn for the hours worked.</td>
                <td>Not entitled to holiday pay</td>
            </tr>
            <tr>
                <td><a href="${SKP}">Saskatchewan</a></td>
                <td>1.5 times the regular hourly rate for all hours worked, in addition to the 5% public holiday pay</td>
                <td>Not printed on the page read</td>
            </tr>
            <tr>
                <td><a href="${MB}">Manitoba</a></td>
                <td>Normally 1.5 times the regular rate for the hours worked, in addition to general holiday pay</td>
                <td>Not printed on the page read</td>
            </tr>
            <tr>
                <td><a href="${NS}">Nova Scotia</a></td>
                <td>A regular or average day's pay plus 1.5 times the regular rate of wages for the hours worked. A continuous operation can instead pay straight time for the hours and give a different day off with pay.</td>
                <td>Not printed on the page read</td>
            </tr>
        </tbody>
    </table>
    <p>Alberta's page adds that the hours worked on a holiday do not count when overtime for that week is calculated if the employer uses the time-and-a-half option, and Saskatchewan's page says the weekly overtime threshold in a week with a public holiday drops to 32 hours, not counting hours worked on the holiday. Manitoba's page says the wages paid for a general holiday count as hours worked for overtime. Those are the three places where the holiday and the overtime rules touch, and they run in different directions.</p>

    <h2 id="weekend">What happens when a holiday lands on your day off?</h2>
    <p>It depends on the government, and 2027 is a good test because Christmas Day is a Saturday. British Columbia's 2027 list prints Saturday, December 25. Here is what each page says for a holiday that falls on a day an employee does not normally work.</p>
    <ul>
        <li><strong>Federal:</strong> for New Year's Day, Canada Day, the National Day for Truth and Reconciliation, Remembrance Day, Christmas Day and Boxing Day that fall on a Saturday or Sunday that is not a scheduled work day, you are entitled to a holiday with pay on the scheduled work day immediately before or after. For the other four, a holiday with pay may be added to your annual vacation or granted at a time convenient to both you and your employer.</li>
        <li><strong>Ontario:</strong> when a holiday falls on a day that is not ordinarily a working day, the employee is entitled to either a substitute holiday off with public holiday pay or, if the employee agrees electronically or in writing, public holiday pay without a substitute day.</li>
        <li><strong>British Columbia:</strong> employees should be paid statutory holiday pay, an average day's pay, for a regular or scheduled day off that falls on a statutory holiday.</li>
        <li><strong>Alberta:</strong> if the holiday is not a regular day of work and the employee does not work, the employee is not eligible for holiday pay and is not entitled to a day off in lieu with pay. Whether a day is a regular day of work comes from what the employee normally works, including the 5-of-9 rule for variable schedules.</li>
        <li><strong>Saskatchewan:</strong> when a public holiday falls on a Saturday, it is not observed on a different day.</li>
        <li><strong>Manitoba:</strong> when a general holiday falls on a Saturday or Sunday the employee does not normally work, the employee must get the next regular workday off with general holiday pay.</li>
        <li><strong>Nova Scotia:</strong> if the employee qualifies and the holiday falls on the regular day off, the employer must give a different day off with pay, on the working day right after the holiday, the working day right after the employee's vacation, or another day the employee agrees to.</li>
    </ul>
    <p>For a Monday-to-Friday employee, Christmas Day 2027 on a Saturday therefore means a paid day off on an adjacent working day federally, in Manitoba and in Nova Scotia, a payment or substitute in Ontario and British Columbia on those pages' wording, no pay in Alberta unless you work it, and no moved day in Saskatchewan, whose page says a Saturday holiday is not observed on a different day. Read your own page. Each rule is a minimum, and a contract can say more.</p>

    <h2 id="move">Can the employer move the holiday, and what if the job ends?</h2>
    <p>Yes, in most of these jurisdictions, within limits. Federally, a substitution for an employee under a collective agreement needs a written agreement among the employer, union and employees. Without a collective agreement it needs the employee's written approval if it applies to that employee only, or approval from at least 70% of affected employees if it applies to several, with the notice posted for at least 30 days before it takes effect. Saskatchewan allows a substitution by agreement when the day is not Remembrance Day and falls within four weeks of the original date, and the written agreement should be kept for two years after it ends. Manitoba allows a substitute day within 12 months, by a collective agreement or the written agreement of a majority of employees, except for Orange Shirt Day. British Columbia says an employer and employee may agree in writing to substitute another day, and the substitute day must be treated the same as a statutory holiday. Ontario's substitute holidays must be scheduled no later than three months after the holiday, or up to 12 months later if the employee has agreed electronically or in writing.</p>
    <p>If employment ends, the rules split by who ended it. Saskatchewan says you must be an employee on the holiday, so quitting or being laid off before it means no pay for that day. Manitoba says that if the employee ends the employment before a general holiday there is no entitlement, but if the employer ends it, the employee is still entitled to 5% of total wages for the four-week period before the holiday, excluding overtime but including wages in lieu of notice, paid no later than 10 business days after employment ended. How final pay, notice and severance fit together is on <a href="/blog/termination-pay-notice-canada/">termination notice and pay</a>, and how holiday pay feeds the vacation wage base is on <a href="/blog/vacation-pay-canada/">vacation pay</a>.</p>

    <h2 id="faq">FAQ</h2>
    <h3>Do part-time workers get statutory holiday pay?</h3>
    <p>Yes, where they meet the test. Alberta says the same calculations apply to full-time, part-time and casual employees, and Ontario says qualified employees can be full time, part time, permanent or on term contract. The amount depends on the formula: a flat share of wages gives a part-timer less than an average-day formula does, as the example above shows.</p>
    <h3>Is Boxing Day a statutory holiday?</h3>
    <p>Federally and in Ontario, yes. In British Columbia, Saskatchewan and Manitoba the pages say it is not, and in Alberta it is one of the optional days an employer may choose to recognize. Nova Scotia's list of six paid holidays does not include it.</p>
    <h3>Is Remembrance Day a paid holiday?</h3>
    <p>It is on the federal, British Columbia, Alberta and Saskatchewan lists. Ontario says employers are not required to give it under the Employment Standards Act, Manitoba says it is not a general holiday but has its own rules, and Nova Scotia covers it under a separate law that its holiday pay page explains at the end.</p>
    <h3>Do I get holiday pay if I was off sick or on vacation before the holiday?</h3>
    <p>Often yes. Ontario's last and first rule excuses absences with reasonable cause and gives examples of an employee on vacation or on leave who still qualifies. British Columbia counts paid vacation days and paid sick days required by employment standards as days of earnings in the 15-of-30 test. Nova Scotia says the 15-of-30 test counts days an employee was entitled to be paid, such as paid sick time, a paid course or vacation.</p>
    <h3>Does the holiday pay count toward overtime?</h3>
    <p>It depends. Manitoba counts general holiday wages as hours worked for overtime. Alberta excludes hours worked on a holiday from the week's overtime under its time-and-a-half option, and Saskatchewan lowers the weekly overtime threshold to 32 hours in a week with a public holiday. Check your own page, then use the <a href="/blog/overtime-stat-holiday-pay-canada/">overtime and stat holiday pay</a> guide to check a pay stub.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FED}">Labour Program: annual vacations and general holidays for employees working for federally regulated employers</a>, reviewed December 17, 2026</li>
        <li><a href="${ON}">Ontario: Your guide to the Employment Standards Act, public holidays</a>, reviewed December 17, 2026</li>
        <li><a href="${BC}">British Columbia: statutory holidays, including the 2027 list</a>, reviewed December 17, 2026. The page says it was last updated on December 31, 2025.</li>
        <li><a href="${BCQ}">British Columbia: qualify for statutory holiday pay</a>, reviewed December 17, 2026</li>
        <li><a href="${BCC}">British Columbia: calculate statutory holiday pay</a>, reviewed December 17, 2026</li>
        <li><a href="${AB}">Alberta: general holidays</a>, reviewed December 17, 2026</li>
        <li><a href="${SKL}">Saskatchewan: list of public holidays, including 2027</a>, reviewed December 17, 2026</li>
        <li><a href="${SKP}">Saskatchewan: paying employees for public holidays</a>, reviewed December 17, 2026</li>
        <li><a href="${MB}">Manitoba: general holidays fact sheet</a>, reviewed December 17, 2026</li>
        <li><a href="${NS}">Nova Scotia: holiday pay</a>, reviewed December 17, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/overtime-stat-holiday-pay-canada/">Overtime and stat holiday pay: are you being paid right?</a></li>
        <li><a href="/blog/paid-sick-days-canada/">Paid sick days, federal and provincial</a></li>
        <li><a href="/blog/bereavement-leave-canada/">Bereavement leave by the pages that print a day count</a></li>
        <li><a href="/blog/vacation-pay-canada/">Vacation pay in Canada, federally and by province</a></li>
        <li><a href="/blog/minimum-wage-by-province-canada/">Minimum wage by province, the hourly floor for the days you work</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The statute sets the floor. Your offer sets the rest.</strong></p>
        <p>The Canadian Raise Guide covers how to ask for pay, and how to negotiate the parts of a package the statute does not require, such as extra paid days off.</p>
        <a href="/ebooks/raise-guide/" class="cta-button">Get the 2026 Raise Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/overtime-stat-holiday-pay-canada/">Overtime and stat holiday pay</a> &middot; <a href="/blog/vacation-pay-canada/">Vacation pay</a> &middot; <a href="/blog/minimum-wage-by-province-canada/">Minimum wage by province</a> &middot; <a href="/blog/termination-pay-notice-canada/">Termination notice and pay</a></p>

    ${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const statutoryHolidaysCanadaByProvincePost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'career-employment-rights',
  slug: 'statutory-holidays-canada-by-province',
  title: 'Statutory Holidays in Canada: Who Gets Paid, How Much, and the 2027 Dates',
  excerpt:
    'Paid holidays run from 6 days in Nova Scotia to 11 in British Columbia. Compare the lists, the qualifying tests, the pay formulas and the 2027 dates the governments print, with a part-time example.',
  content,
});
