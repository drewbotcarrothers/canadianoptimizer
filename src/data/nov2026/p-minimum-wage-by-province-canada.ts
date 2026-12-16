import { batchFooter, batchPost } from './types';

const D = '2026-12-16';
const HUB = '/category/earning-more/career-employment-rights/';
const FED = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/pay-deductions.html';
const FEDNEWS = 'https://www.canada.ca/en/employment-social-development/news/2026/03/government-of-canada-raises-the-federal-minimum-wage.html';
const ON = 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/minimum-wage';
const BC = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/wages/minimum-wage';
const AB = 'https://www.alberta.ca/minimum-wage';
const SK = 'https://www.saskatchewan.ca/business/employment-standards/payment-of-wages-payroll-administration-benefits-and-time-sheets/minimum-wage-and-reporting-for-duty-pay';
const SKNEWS = 'https://www.saskatchewan.ca/government/news-and-media/2026/june/29/protecting-jobs-and-increasing-workers-wages';
const MB = 'https://www.gov.mb.ca/labour/standards/doc,minimum-wage,factsheet.html';
const MBNEWS = 'https://news.gov.mb.ca/news/?item=73242';
const QC = 'https://www.cnesst.gouv.qc.ca/en/working-conditions/wage-and-pay/wages';
const NS = 'https://novascotia.ca/lae/employmentrights/minimumwage.asp';
const NSNEWS = 'https://news.novascotia.ca/en/2026/10/01/minimum-wage-rises-17';
const NB = 'https://www.gnb.ca/en/topic/jobs-workplaces/labour-market-workforce/employment-standards/wage-pay.html';
const PEI = 'https://www.princeedwardisland.ca/sites/default/files/legislation/e06-2-4-minimum_wage_order.pdf';
const NL = 'https://www.gov.nl.ca/gs/files/Your-Rights-At-Work.pdf';
const YT = 'https://yukon.ca/en/doing-business/employer-responsibilities/find-minimum-wage-yukon';
const NT = 'https://www.ece.gov.nt.ca/en/minimum-wage';
const NU = 'https://www.gov.nu.ca/en/employment-training-and-career-development/labour-and-employment-standards-nunavut';

const disclaimer = `General education, not tax, legal or employment advice. General minimum wages, effective dates, indexation rules and special rates are taken from the government page named beside each figure, read on December 16, 2026. Where that page does not print a date or a next rate, this article says not published. The 37.5-hour week, and every weekly gross calculated from it, is a labelled illustration. It is not a paycheque, a median or a typical Canadian schedule. A contract or collective agreement can require more than the statute. Confirm which government regulates the workplace before you rely on a rate.`;

const content = `<div class="container">

    <div class="hook">
        The hourly floor is not one Canadian number. <span class="highlight">It is the general minimum wage of the government that regulates the job, and a higher provincial or territorial rate replaces the federal rate.</span> Where that comparison sits beside overtime and vacation is the <a href="${HUB}">employment standards and rights hub</a>.
    </div>

    <p>The general minimum wage is set by the statute that regulates the employer. For a federally regulated employee the <a href="${FED}">Labour Program pay page</a> sets $18.15 an hour as of April 1, 2026, unless the province or territory of the work sets a higher general rate, in which case that higher rate applies. The table lists each jurisdiction's general rate, the date its own page prints, and the next change only if that page published one.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Fourteen governments print a general hourly minimum. The federal rate is $18.15 from April 1, 2026. Nunavut's page prints $20.17 from September 1, 2026. Alberta's page prints $15 an hour and does not print an effective date for that rate.</li>
            <li>The only next general rate published on a page read for this article is Prince Edward Island's: $17.60 an hour on and after April 1, 2027. Every other 2027 amount is not published.</li>
            <li>Student, tipped, guide, homeworker, live-in and piece rates exist only where that government's page prints them. A rate that is not on the page is not filled in here.</li>
            <li>Overtime clocks and vacation percentages are different minimums. They are on <a href="/blog/overtime-stat-holiday-pay-canada/">overtime and stat holiday pay</a> and <a href="/blog/vacation-pay-canada/">vacation pay</a>.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#which">Which rate applies</a></li>
            <li><a href="#table">General rates</a></li>
            <li><a href="#special">Special rates the pages actually print</a></li>
            <li><a href="#next">Indexation and the next increase</a></li>
            <li><a href="#week">A labelled 37.5-hour week</a></li>
            <li><a href="#not">What the hourly floor does not decide</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="which">Which minimum wage applies to your job?</h2>
    <p>The government that regulates the employer, not the city on a home address. The <a href="${FED}">Labour Program pay page</a> says an employee of a federally regulated employer must receive at least the federal minimum wage, including an intern, and that a person under 18 is covered by the same minimum. If the minimum wage set by the province or territory where you are employed is greater than the federal minimum, that provincial or territorial rate applies instead. A federally regulated workplace in a province with a lower general rate does not drop to the provincial number. A provincial employer does not rise to the federal number just because the federal number is higher.</p>
    <p>The <a href="${FED}">same pay page</a> says a person who is not paid by the hour must still receive at least the equivalent of the minimum wage. Where pay is not based on time, such as a salary or a mileage rate, the Minister of Labour may fix an equivalent by dividing the salary, excluding vacation pay, general holiday pay and overtime pay, by the hours worked. Reporting to work at the employer's call requires wages for at least 3 hours at the regular rate, whether or not any work is assigned after you arrive. A registered apprentice paid under a provincial apprenticeship act is exempt from the federal minimum wage. If you accept room or board, the employer may reduce wages below the minimum by no more than 50 cents for each meal and 60 cents a day for living quarters.</p>
    <p>Coverage is the same Part III question as vacation and termination, which are already set out on <a href="/blog/vacation-pay-canada/">vacation pay</a> and <a href="/blog/termination-pay-notice-canada/">termination notice and pay</a>. This page does not restate that application section. It prices the hourly floor once you know which statute applies. A contract can pay more. None of the pages read here treat the general rate as a cap.</p>

    <h2 id="table">What is the general minimum wage in each province, territory and the federal jurisdiction?</h2>
    <p>Use the row for the government that regulates the job. "Not published" means the page read on December 16, 2026 did not print that date or that next rate. It is not an estimate.</p>
    <p class="did-you-know" data-info-gain>This table is the page's own comparison of the fourteen general minimum wages, each taken from that government's page: the rate, the effective date the page prints, and the next change only where a page has published one. The illustration further down multiplies each general rate by a 37.5-hour week and rounds half up to the cent.</p>
    <table>
        <caption>General minimum wage by jurisdiction, from each government's page read on December 16, 2026</caption>
        <thead>
            <tr>
                <th>Jurisdiction</th>
                <th>General rate</th>
                <th>Effective date the page prints</th>
                <th>Next published change</th>
                <th>Source</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Federal</td>
                <td>$18.15 an hour</td>
                <td>April 1, 2026</td>
                <td>Adjusted each April 1. The 2027 rate is not published.</td>
                <td><a href="${FED}">Labour Program pay page</a></td>
            </tr>
            <tr>
                <td>Alberta</td>
                <td>$15 an hour</td>
                <td>Not published</td>
                <td>Not published</td>
                <td><a href="${AB}">Alberta minimum wage</a></td>
            </tr>
            <tr>
                <td>British Columbia</td>
                <td>$18.25 an hour</td>
                <td>June 1, 2026</td>
                <td>Not published</td>
                <td><a href="${BC}">B.C. minimum wage</a></td>
            </tr>
            <tr>
                <td>Manitoba</td>
                <td>$16.40 an hour</td>
                <td>October 1, 2026</td>
                <td>Not published</td>
                <td><a href="${MB}">Manitoba fact sheet</a></td>
            </tr>
            <tr>
                <td>New Brunswick</td>
                <td>$15.90 an hour</td>
                <td>April 1, 2026</td>
                <td>Not published</td>
                <td><a href="${NB}">New Brunswick wages</a></td>
            </tr>
            <tr>
                <td>Newfoundland and Labrador</td>
                <td>$16.35 an hour</td>
                <td>April 1, 2026</td>
                <td>Not published. The booklet says the next rate is announced on April 1.</td>
                <td><a href="${NL}">Your Rights at Work</a></td>
            </tr>
            <tr>
                <td>Northwest Territories</td>
                <td>$17.20 an hour</td>
                <td>Not published. The page says the rate is adjusted each September 1.</td>
                <td>Not published</td>
                <td><a href="${NT}">N.W.T. minimum wage</a></td>
            </tr>
            <tr>
                <td>Nova Scotia</td>
                <td>$17 an hour</td>
                <td>1 October 2026</td>
                <td>Not published</td>
                <td><a href="${NS}">Nova Scotia minimum wage</a></td>
            </tr>
            <tr>
                <td>Nunavut</td>
                <td>$20.17 an hour</td>
                <td>September 1, 2026</td>
                <td>Not published. The page says the adjusted rate is announced by July 31.</td>
                <td><a href="${NU}">Nunavut labour standards</a></td>
            </tr>
            <tr>
                <td>Ontario</td>
                <td>$17.95 an hour</td>
                <td>October 1, 2026</td>
                <td>The guide prints this rate through September 30, 2027. The rate after that date is not published.</td>
                <td><a href="${ON}">Ontario minimum wage guide</a></td>
            </tr>
            <tr>
                <td>Prince Edward Island</td>
                <td>$17.30 an hour</td>
                <td>October 1, 2026</td>
                <td>$17.60 an hour on and after April 1, 2027</td>
                <td><a href="${PEI}">P.E.I. Minimum Wage Order</a></td>
            </tr>
            <tr>
                <td>Quebec</td>
                <td>$16.60 an hour</td>
                <td>May 1, 2026</td>
                <td>Not published</td>
                <td><a href="${QC}">CNESST wages</a></td>
            </tr>
            <tr>
                <td>Saskatchewan</td>
                <td>$15.70 an hour</td>
                <td>October 1, 2026</td>
                <td>Not published. Changes are generally announced on or before June 30 and take effect on October 1.</td>
                <td><a href="${SK}">Saskatchewan minimum wage</a></td>
            </tr>
            <tr>
                <td>Yukon</td>
                <td>$18.51 an hour</td>
                <td>April 1, 2026</td>
                <td>Not published. The page says the wage increases every April 1.</td>
                <td><a href="${YT}">Yukon minimum wage</a></td>
            </tr>
        </tbody>
    </table>
    <p>The <a href="${FED}">Labour Program pay page</a> also prints the previous federal step: $17.75 an hour effective April 1, 2025. The <a href="${FEDNEWS}">March 24, 2026 news release</a> says the federal minimum is adjusted annually on April 1 based on Canada's annual average Consumer Price Index for the previous calendar year, which rose 2.1% in 2025, and rounded up to the nearest $0.05. The pay page itself states the CPI link and the two hourly rates. It does not print the rounding step. That sentence is the news release.</p>
    <p>Alberta's <a href="${AB}">minimum wage page</a> sets the general rate at $15 an hour in the Employment Standards Regulation table and does not print the day that $15 took effect. The page also does not describe an annual formula or a scheduled next increase. Both cells stay "not published."</p>
    <p>British Columbia's <a href="${BC}">minimum wage page</a>, last updated on June 1, 2026, says the minimum wage is $18.25 an hour as of that date. Every year since June 1, 2024, each B.C. minimum wage goes up by the same percentage as the B.C. all-items Consumer Price Index, rounded to the nearest 5 cents for the general minimum wage and to the nearest cent for every other minimum wage. If the CPI goes down, minimum wages stay the same. The page does not print the next general rate.</p>
    <p>Manitoba's <a href="${MB}">fact sheet</a>, dated October 1, 2026, says the minimum wage is $16.40 an hour effective that day, and that it applies equally regardless of age or hours. The <a href="${MBNEWS}">April 1, 2026 news bulletin</a> says the increase is 40 cents, from $16 to $16.40, and that the adjustment reflects Manitoba's 2025 inflation rate, rounded up to the nearest five cents. The bulletin does not print the 2027 rate.</p>
    <p>New Brunswick's <a href="${NB}">wage page</a> says the minimum wage is $15.90 an hour as of April 1, 2026, for employees paid by salary, commission or piece work, for every hour worked. The rate will be adjusted in accordance with the Consumer Price Index of New Brunswick. The page names special minimum wages for certain government construction work and for counsellors and program staff at residential summer camps, and it does not print those dollar rates. The minimum overtime wage on the same page is $23.85 an hour as of April 1, 2026, for each hour beyond 44 in a work week. That overtime figure is one and a half times the general minimum. It is not a second general rate.</p>
    <p>Newfoundland and Labrador's <a href="${NL}">Your Rights at Work</a> booklet, last updated April 2026, says the current minimum wage is $16.35 an hour, effective April 1, 2026. Future adjustments are based on the annual Consumer Price Index for Canada, and the new rate is announced annually on April 1. The booklet also prints a minimum overtime wage of $24.53 an hour, adjusted on the same CPI rule. The next general rate is not in the booklet.</p>
    <p>The <a href="${NT}">Northwest Territories minimum wage page</a> says the minimum wage is $17.20 an hour and that it is adjusted annually on September 1 using the percentage change in the Consumer Price Index for Yellowknife and the percentage change in the average hourly wage in the territory for the preceding calendar year. If that formula would decrease the rate, the rate stays the same. The page does not print the calendar date on which this $17.20 took effect, so the table does not supply one. The next rate is not published.</p>
    <p>Nova Scotia's <a href="${NS}">minimum wage page</a> says that as of 1 October 2026 employers must pay at least $17 an hour under the Minimum Wage Order (General). The <a href="${NSNEWS}">October 1, 2026 news release</a> calls this the second adjustment of the year, after an April 1 increase to $16.75, and says the adjustment reflects the consumer price index plus one per cent, as outlined in the minimum wage regulations. Separate orders cover construction and property maintenance, and logging and forest operations. Those dollar rates are not on the general page, so they are not printed here. The next general rate is not published.</p>
    <p>Nunavut's <a href="${NU}">labour standards page</a> says that as of September 1, 2026 the minimum wage is $20.17 an hour, with no age restriction. Since September 1, 2025 the rate has been adjusted annually from the percentage change in the Consumer Price Index for Iqaluit and the percentage change in the average hourly wage in Nunavut for the previous year. The formula is not used to decrease the rate. The adjusted rate is announced by July 31 and published in the Nunavut Gazette. The dollar that would be announced at the next July 31 is not published.</p>
    <p>Ontario's <a href="${ON}">minimum wage guide</a> says that effective October 1, 2026 the rates increased, tied to the Ontario Consumer Price Index for 2026. The general rate in the column "October 1, 2026 to September 30, 2027" is $17.95 an hour. The guide does not print a percentage for that CPI, and it does not print the rate that would start after September 30, 2027.</p>
    <p>Prince Edward Island's <a href="${PEI}">Minimum Wage Order</a>, an office consolidation current to October 1, 2026, sets $17.30 an hour effective from October 1, 2026, and $17.60 an hour effective on and after April 1, 2027. That second line is the only future general rate this article found on a primary page. The consolidation says it is not the official text. The order is the page that prints both numbers.</p>
    <p>The <a href="${QC}">CNESST wages page</a> says the Quebec minimum wage is $16.60 an hour, in effect since May 1, 2026. The page does not print an indexation formula or the next rate. Saskatchewan's <a href="${SK}">minimum wage page</a> says the minimum wage is $15.70 an hour effective October 1, 2026, and that changes are generally announced on or before June 30 and take effect on October 1. The <a href="${SKNEWS}">June 29, 2026 news release</a> says the wage is calculated with an indexation formula that gives equal weight to changes in the Consumer Price Index and the average hourly wage for Saskatchewan. The 2027 rate is not on either page.</p>
    <p>Yukon's <a href="${YT}">minimum wage page</a>, last updated on February 5, 2026, says that until March 31, 2026 the minimum wage is $17.94 an hour, and that starting April 1, 2026 it increases by 3.2 per cent, or $0.57 an hour, to $18.51. The page says the wage increases every year on April 1, tied to the Consumer Price Index. Because April 1, 2026 is already past, the rate the page schedules for that day is the rate it prints as current. The amount for the next April 1 is not published. Fair-wage rates for public works contracts are a different schedule on the same page. This article does not copy those contract rates.</p>

    <h2 id="special">Which special minimum wages do the official pages print?</h2>
    <p>Only the categories the page itself lists, at the rate it prints for the current period. Older columns on the Ontario and British Columbia pages are left out so a prior-year rate is not mistaken for the rate in force.</p>
    <p>Ontario's <a href="${ON}">guide</a> prints three specialized rates in the same October 1, 2026 to September 30, 2027 column as the general $17.95. The student minimum wage is $16.90 an hour. It applies to students under 18 who work 28 hours a week or less when school is in session, or who work during a school break or summer holidays. The guide does not, in that paragraph, state the rate for a student hour above 28 while school is in session, so this article does not fill one in. Hunting, fishing and wilderness guides are paid by the block, not the hour: $89.75 for working less than five consecutive hours in a day, and $179.50 for working five or more hours in a day, whether or not those hours are consecutive. Homeworkers, who do paid work in their own homes, have a minimum of $19.70 an hour, and students of any age who are employed as homeworkers must be paid that homeworker rate rather than the student rate. The guide's rate table has no liquor-server row. Its call-in example for a liquor server uses the general rate.</p>
    <p>Alberta's <a href="${AB}">page</a> prints a job-creation student wage of $13 an hour for students under 18, implemented June 26, 2019. During a school session it applies to the first 28 hours in a week. Hours above 28 in that week must be at least the general $15. When school is not in session, including spring break, Christmas break and summer, the $13 rate applies to all regular hours. It does not apply to a person under 18 who is out of school. Salespersons on the page's list, including some commissioned sellers and listed professionals, have a weekly minimum of $598. A domestic employee who lives in the employer's home has a monthly minimum of $2,848. One who does not live in has the general $15 an hour. With written authorization, an employer may reduce wages below the minimum by at most $3.35 for each meal consumed and $4.41 for each day of lodging. Wages on that page do not include tips or expense money.</p>
    <p>British Columbia's <a href="${BC}">page</a> says that as of June 1, 2021 liquor servers must be paid the regular minimum wage for hours worked, in addition to tips. The June 1, 2026 line for liquor servers is the same $18.25 as the general rate. Live-in camp leaders, who work for a charity at a seasonal camp on a 24-hour live-in basis without paying for room and board, have a daily rate of $145.64 as of June 1, 2026, for each day or part day. Live-in home support workers on a 24-hour live-in basis have a daily rate of $135.88 as of the same date. A resident caretaker in a building with 9 to 60 residential suites has a monthly minimum, as of June 1, 2026, of $1,092.10 plus $43.75 for each suite. A building with 61 or more suites has a monthly minimum of $3,719.96. Online platform workers must receive $21.89 an hour for engaged time as of June 1, 2026, from accepting an order or ride request until it is completed or cancelled, plus a distance allowance of at least $0.35 per kilometre for delivery other than walking and at least $0.45 per kilometre while operating a motor vehicle for ride-hail. The page points to a separate farm piece-rate page. Those piece rates were not copied here.</p>
    <p>Quebec's <a href="${QC}">wages page</a> prints a tipped minimum of $13.30 an hour, in effect since May 1, 2026, beside the general $16.60. It also prints harvest piece rates in force at the time of the page: $1.32 per kilogram for strawberry pickers and $4.93 per kilogram for raspberry pickers. Workers paid by the piece or on commission must still reach at least the hourly minimum for the time worked, except where a specific piece rate is the rule the page states.</p>
    <p>Nova Scotia's <a href="${NS}">general order page</a> caps what can be taken from the minimum wage for board and lodging the employer provides: $68.20 a week for board and lodging, $55.55 a week for board only, $15.45 a week for lodging only, and $3.65 for a single meal. A meal not received cannot be charged. A call-in outside regular hours must be paid for at least three hours at the minimum wage, which the page calculates as at least $51. Manitoba's <a href="${MB}">fact sheet</a> says room and meal deductions cannot take an employee below the minimum wage in a pay period by more than $1 for each meal and $7 a week for the room. Federal meal and lodging caps are the 50 cents and 60 cents on the <a href="${FED}">pay page</a>, which are not the same dollars as Alberta, Manitoba or Nova Scotia.</p>

    <h2 id="next">When is the next increase, and what rule sets it?</h2>
    <p>Only Prince Edward Island has published the next general dollar amount. The <a href="${PEI}">Minimum Wage Order</a> sets $17.60 an hour on and after April 1, 2027. Everywhere else, the page describes a rule, a calendar date, or both, and does not print the dollar that will apply on the following adjustment.</p>
    <p>The federal rule, on the <a href="${FEDNEWS}">news release</a>, is an April 1 adjustment from the previous calendar year's average CPI, rounded up to the nearest $0.05. British Columbia, on the <a href="${BC}">minimum wage page</a>, uses the B.C. all-items CPI, with the rounding and the no-decrease rule already stated, and does not name the 2027 dollar. Ontario's <a href="${ON}">guide</a> ties the October 1, 2026 increase to the Ontario Consumer Price Index for 2026 and prints rates through September 30, 2027. Saskatchewan's <a href="${SKNEWS}">news release</a> gives equal weight to the CPI and the average hourly wage, with the standards page putting the usual announcement on or before June 30 and the change on October 1. Manitoba's <a href="${MBNEWS}">bulletin</a> describes an annual adjustment from the 2025 inflation rate, rounded up to the nearest five cents. Nova Scotia's <a href="${NSNEWS}">release</a> describes the consumer price index plus one per cent. New Brunswick's <a href="${NB}">page</a> says the rate will be adjusted with the Consumer Price Index of New Brunswick. Newfoundland and Labrador's <a href="${NL}">booklet</a> uses the annual CPI for Canada, announced on April 1. Yukon's <a href="${YT}">page</a> uses the CPI, every April 1. The Northwest Territories <a href="${NT}">page</a> uses Yellowknife CPI and the territorial average hourly wage, every September 1, and will not cut the rate if the formula is negative. Nunavut's <a href="${NU}">page</a> uses Iqaluit CPI and the territorial average hourly wage, announced by July 31, and will not cut the rate. Alberta's <a href="${AB}">page</a> and the <a href="${QC}">CNESST wages page</a> do not print an annual formula. None of those sentences is a forecast of next year's dollar.</p>

    <h2 id="week">What is one week of gross pay at the general rate for a 37.5-hour week?</h2>
    <p>Multiply the general hourly rate by 37.5 and round half up to the nearest cent. The 37.5-hour week is an illustration chosen for this page so the fourteen rates can be compared on the same clock. It is not a standard work week in any statute read here, and it is not overtime, vacation pay, or a deduction for tax, EI or CPP.</p>
    <table>
        <caption>Illustration: weekly gross at the general rate for a 37.5-hour week, before deductions</caption>
        <thead>
            <tr>
                <th>Jurisdiction</th>
                <th>General rate used</th>
                <th>Illustration: weekly gross</th>
            </tr>
        </thead>
        <tbody>
            <tr class="example-calculation"><td>Federal</td><td>$18.15</td><td>Illustration: $680.63</td></tr>
            <tr class="example-calculation"><td>Alberta</td><td>$15</td><td>Illustration: $562.50</td></tr>
            <tr class="example-calculation"><td>British Columbia</td><td>$18.25</td><td>Illustration: $684.38</td></tr>
            <tr class="example-calculation"><td>Manitoba</td><td>$16.40</td><td>Illustration: $615.00</td></tr>
            <tr class="example-calculation"><td>New Brunswick</td><td>$15.90</td><td>Illustration: $596.25</td></tr>
            <tr class="example-calculation"><td>Newfoundland and Labrador</td><td>$16.35</td><td>Illustration: $613.13</td></tr>
            <tr class="example-calculation"><td>Northwest Territories</td><td>$17.20</td><td>Illustration: $645.00</td></tr>
            <tr class="example-calculation"><td>Nova Scotia</td><td>$17</td><td>Illustration: $637.50</td></tr>
            <tr class="example-calculation"><td>Nunavut</td><td>$20.17</td><td>Illustration: $756.38</td></tr>
            <tr class="example-calculation"><td>Ontario</td><td>$17.95</td><td>Illustration: $673.13</td></tr>
            <tr class="example-calculation"><td>Prince Edward Island</td><td>$17.30</td><td>Illustration: $648.75</td></tr>
            <tr class="example-calculation"><td>Quebec</td><td>$16.60</td><td>Illustration: $622.50</td></tr>
            <tr class="example-calculation"><td>Saskatchewan</td><td>$15.70</td><td>Illustration: $588.75</td></tr>
            <tr class="example-calculation"><td>Yukon</td><td>$18.51</td><td>Illustration: $694.13</td></tr>
        </tbody>
    </table>
    <p>One check on the federal line: the <a href="${FED}">$18.15</a> rate times 37.5 is $680.625, which rounds half up to $680.63. The <a href="${NL}">Newfoundland</a> rate of $16.35 times 37.5 is $613.125, which rounds half up to $613.13. The <a href="${NU}">Nunavut</a> rate of $20.17 times 37.5 is $756.375, which rounds half up to $756.38. The <a href="${AB}">Alberta</a> rate of $15 times 37.5 is $562.50, already on a cent. Student, tipped, daily and monthly rates are not in this table. A homeworker hour, a guide day, or a live-in camp day is a different unit.</p>

    <h2 id="not">What does the general minimum wage not decide?</h2>
    <p>It does not decide overtime, vacation pay, or termination pay. Those are separate minimums, with their own clocks and percentages, on <a href="/blog/overtime-stat-holiday-pay-canada/">overtime and stat holiday pay</a> and <a href="/blog/vacation-pay-canada/">vacation pay</a>, and the statutory weeks when a job ends are on <a href="/blog/termination-pay-notice-canada/">termination notice and pay</a>. A minimum-wage hour can still be an overtime hour once the overtime clock in that statute is passed. The New Brunswick and Newfoundland pages print a minimum overtime wage that is higher than the general hourly minimum. Other provinces describe overtime as a multiple of the employee's own regular rate. That multiple is not recalculated here.</p>
    <p>It also does not decide what a job offer should be. The general rate is the floor under a wage. Pricing a salary, a range on a posting, or a counter-offer is a different conversation, covered in <a href="/blog/negotiate-job-offer-canada/">how to negotiate a job offer</a>. Sick time, paid or unpaid, is not an hourly rate either. The day counts are on <a href="/blog/paid-sick-days-canada/">paid sick days</a>.</p>

    <h2 id="faq">FAQ</h2>
    <h3>Does the federal minimum wage apply in every province?</h3>
    <p>No. It applies to employees of a federally regulated employer. The <a href="${FED}">Labour Program pay page</a> says that if the province or territory where you are employed sets a higher minimum, the higher rate applies. A job regulated by the province uses that province's rate even when the provincial rate is lower than $18.15.</p>
    <h3>Why does Alberta's row say the effective date is not published?</h3>
    <p>Because the <a href="${AB}">Alberta page</a> read on December 16, 2026 prints $15 an hour as the current general minimum and does not print the day that rate took effect. The student wage on the same page does have a date: June 26, 2019. Those are different lines. This article does not borrow a date from memory or from another site.</p>
    <h3>Is there a lower minimum wage for liquor servers?</h3>
    <p>Not on the pages that used to be the usual place to look, as those pages read today. British Columbia says liquor servers have been on the regular minimum wage since June 1, 2021, which is $18.25 as of June 1, 2026. Ontario's current rate table has no liquor-server line. Quebec does print a lower rate, and it is the tipped rate of $13.30 an hour since May 1, 2026, not a liquor-server label.</p>
    <h3>Can an employer deduct meals and still be at the minimum wage?</h3>
    <p>Only inside the cap the page prints, and the caps are not national. <a href="${FED}">Federal law</a> allows no more than 50 cents a meal and 60 cents a day for lodging. <a href="${AB}">Alberta</a> prints $3.35 a meal and $4.41 a day of lodging. <a href="${MB}">Manitoba</a> prints $1 a meal and $7 a week for a room. <a href="${NS}">Nova Scotia</a> prints $3.65 a meal and the weekly board and lodging amounts in the section above. A cap from one of those pages does not travel to another province.</p>
    <h3>Will the minimum wage rise on the next scheduled date?</h3>
    <p>Prince Edward Island has already printed the rise: $17.60 on April 1, 2027. Other pages describe an annual date or a formula and do not print the next dollar. Where the formula can be zero or negative, British Columbia, the Northwest Territories and Nunavut say the rate does not fall. Alberta's page does not promise an annual change at all.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FED}">Labour Program: pay and minimum wage, deductions, and wage recovery</a>, reviewed December 16, 2026</li>
        <li><a href="${FEDNEWS}">Employment and Social Development Canada: news release, federal minimum wage rising April 1, 2026</a>, reviewed December 16, 2026</li>
        <li><a href="${ON}">Ontario: Your guide to the Employment Standards Act, minimum wage</a>, reviewed December 16, 2026</li>
        <li><a href="${BC}">British Columbia: minimum wage</a>, reviewed December 16, 2026. The page says it was last updated on June 1, 2026.</li>
        <li><a href="${AB}">Alberta: employment standards rules, minimum wage</a>, reviewed December 16, 2026</li>
        <li><a href="${SK}">Saskatchewan: minimum wage and reporting for duty pay</a>, reviewed December 16, 2026</li>
        <li><a href="${SKNEWS}">Saskatchewan: news release, minimum wage increase to $15.70 on October 1, 2026</a>, reviewed December 16, 2026</li>
        <li><a href="${MB}">Manitoba: Employment Standards fact sheet, What is minimum wage?</a>, reviewed December 16, 2026. The fact sheet says it was published October 1, 2026.</li>
        <li><a href="${MBNEWS}">Manitoba: news bulletin, provincial minimum wage to increase to $16.40</a>, reviewed December 16, 2026</li>
        <li><a href="${QC}">CNESST: wages, including the general minimum, the tipped minimum, and berry piece rates</a>, reviewed December 16, 2026</li>
        <li><a href="${NS}">Nova Scotia: minimum wage, Minimum Wage Order (General)</a>, reviewed December 16, 2026</li>
        <li><a href="${NSNEWS}">Nova Scotia: news release, minimum wage rises to $17</a>, reviewed December 16, 2026</li>
        <li><a href="${NB}">New Brunswick: minimum wage, overtime and minimum pay for reporting for work</a>, reviewed December 16, 2026</li>
        <li><a href="${PEI}">Prince Edward Island: Employment Standards Act Minimum Wage Order, office consolidation current to October 1, 2026</a>, reviewed December 16, 2026</li>
        <li><a href="${NL}">Newfoundland and Labrador: Your Rights at Work, Labour Standards Division booklet last updated April 2026</a>, reviewed December 16, 2026</li>
        <li><a href="${YT}">Yukon: find the minimum wage</a>, reviewed December 16, 2026. The page says it was last updated on February 5, 2026.</li>
        <li><a href="${NT}">Northwest Territories: minimum wage</a>, reviewed December 16, 2026</li>
        <li><a href="${NU}">Nunavut: labour and employment standards</a>, reviewed December 16, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/overtime-stat-holiday-pay-canada/">Overtime and stat holiday pay, which start after the hourly floor</a></li>
        <li><a href="/blog/vacation-pay-canada/">Vacation pay, a percentage of wages rather than an hourly minimum</a></li>
        <li><a href="/blog/termination-pay-notice-canada/">Termination notice and pay when the job ends</a></li>
        <li><a href="/blog/paid-sick-days-canada/">Paid and unpaid sick days, which are days off rather than an hourly rate</a></li>
        <li><a href="/blog/negotiate-job-offer-canada/">How to negotiate a job offer above the statutory floor</a></li>
        <li><a href="/blog/record-of-employment-roe-canada/">The record of employment when hours and wages have to be reported</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The statute sets the floor. The offer is where pay is negotiated.</strong></p>
        <p>The Canadian Raise Guide covers how to ask for pay above the minimum the statute already requires.</p>
        <a href="/ebooks/raise-guide/" class="cta-button">Get the 2026 Raise Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/overtime-stat-holiday-pay-canada/">Overtime and stat holiday pay</a> &middot; <a href="/blog/vacation-pay-canada/">Vacation pay</a> &middot; <a href="/blog/termination-pay-notice-canada/">Termination notice and pay</a> &middot; <a href="/blog/negotiate-job-offer-canada/">How to negotiate a job offer</a> &middot; <a href="/blog/paid-sick-days-canada/">Paid sick days</a> &middot; <a href="/blog/statutory-holidays-canada-by-province/">Statutory holidays by province: who gets paid and the 2027 dates</a></p>

    ${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const minimumWageByProvinceCanadaPost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'career-employment-rights',
  slug: 'minimum-wage-by-province-canada',
  title: 'Minimum Wage by Province in Canada: Current Rates and Next Increases',
  excerpt:
    'The federal general minimum wage is $18.15 an hour as of April 1, 2026. Provincial and territorial rates differ, and only Prince Edward Island has published its next dollar amount.',
  content,
});
