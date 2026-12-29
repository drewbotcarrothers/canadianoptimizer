import { batchFooter, batchPost } from './types';

const D = '2026-12-03';
const HUB = '/category/government-benefits/employment-insurance/';
const GUIDE = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/reports/roe-guide.html';
const ROE = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-roe.html';
const WEB = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/reports/completing-single-roe.html';
const MSCA = 'https://www.canada.ca/en/employment-social-development/services/my-account/ei.html';
const ELIG = 'https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/eligibility.html';
const QUIT = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/voluntary-leaving.html';
const MISC = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/loss-employment-misconduct.html';
const EARN = 'https://www.canada.ca/en/services/benefits/ei/various-types-earnings.html';
const WHILE = 'https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/while-receiving.html';

const disclaimer = `General education, not tax, employment or benefits advice. Deadlines, reason codes, block rules and retention periods are from Service Canada's ROE guide, the ROE Web guide, the record-of-employment page and the My Service Canada Account page, read on December 3, 2026. Hours needed for regular benefits are from the EI regular-benefits eligibility page read the same day. The 5-year window for misrepresentations that raise those hours is from the regular-benefits page for people already on EI, read the same day. Quit and misconduct outcomes are from those Service Canada pages, not from the reason code alone. The guide's own examples, including Julio, the self-funded leave and the deadline dates in 2022, are the publisher's examples. Confirm a claim with Service Canada.`;

const content = `<div class="container">

    <div class="hook">
        The record of employment is the payroll form behind an Employment Insurance claim, and a wrong reason code is the employer's to amend. <span class="highlight">You can see an electronic ROE in My Service Canada Account, and you should still apply if the paper copy is late.</span> Codes, deadlines and hours are in our <a href="${HUB}">employment insurance hub</a>.
    </div>

    <p>A record of employment is the form an employer completes when an employee with insurable earnings has an interruption of earnings. Service Canada uses it to decide whether EI is paid, the amount, and how long. The employer enters a reason code. A wrong code is fixed by an amended ROE, which the employee does not write. Electronic ROEs are viewed in My Service Canada Account.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The employer issues an ROE when there is an interruption of earnings, or when Service Canada asks, even if the employee does not plan to apply for EI. The <a href="${GUIDE}">ROE guide</a> calls it the single most important document in the EI program.</li>
            <li>Paper ROEs are due within five calendar days of the interruption or of the day the employer learns of it. Electronic deadlines follow the pay cycle. For a monthly pay period, or 13 pay periods a year, the deadline is the earlier of five calendar days after that pay period ends or 15 calendar days after the interruption starts.</li>
            <li>Block 16 is the reason. Code A is a layoff. Code E is a quit. Code M is a dismissal or suspension. The code is the employer's statement. Quit and misconduct decisions are made by Service Canada from the facts.</li>
            <li>Insurable hours in Block 15A are what a regular claim is measured against. The hours required run from 420 to 700, depending on the regional unemployment rate, before any violation.</li>
            <li>You cannot cancel an issued ROE. Corrections are an amended ROE. Employees can view electronic ROEs in My Service Canada Account for seven years after issue. Service Canada keeps ROEs for 11 years.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What an ROE is</a></li>
            <li><a href="#when">When one has to be issued</a></li>
            <li><a href="#deadline">Paper and electronic deadlines</a></li>
            <li><a href="#copy">How to get a copy</a></li>
            <li><a href="#codes">Reason codes and the claim</a></li>
            <li><a href="#hours">Hours and earnings on the form</a></li>
            <li><a href="#qualify">Hours the claim actually needs</a></li>
            <li><a href="#wrong">Late, wrong, or issued in error</a></li>
            <li><a href="#separation">Separation pay and the claim</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a record of employment, and who fills it out?</h2>
    <p>The employer fills it out. <a href="${GUIDE}">Service Canada's guide for employers</a> defines the ROE as the form, electronic or paper, completed for employees who receive insurable earnings, stop working, and have an interruption of earnings. It is issued even when the employee does not intend to apply. On it, the employer reports the work history, including insurable earnings and insurable hours. <a href="${ROE}">The record-of-employment page</a> says the same thing from the claim side: Service Canada uses the ROE to decide eligibility, the benefit amount, how long benefits are paid, and whether anyone misuses the funds or receives them in error.</p>
    <p>The guide says Service Canada decides where insurable earnings are allocated on the form, and the Canada Revenue Agency decides which earnings and hours are insurable. Earnings and hours are not insurable in every relationship. The guide's examples are an employee who does not deal at arm's length with the employer, and an employee of a corporation who controls more than 40% of the voting shares. If insurability is unclear, the guide says to ask the CRA for a ruling. You only issue an ROE for employees who have insurable earnings and insurable hours.</p>
    <p>For people in Quebec, the guide says ROE information is shared with the provincial government, which pays maternity, paternity, parental and adoption benefits through the Quebec Parental Insurance Plan. That share is why a Quebec parental claim still depends on a correct ROE. The federal maternity and parental choice, for people outside that plan, is the <a href="/blog/maternity-parental-benefits-standard-vs-extended/">standard versus extended comparison</a>.</p>
    <p>The guide says more than 1 million Canadian employers complete more than 9 million ROE forms a year. That volume is why the reason code and the hours have to be right the first time. A comment in Block 18 pulls the form out of automated processing, and an officer reviews it by hand. The guide says to use that block only in exceptional circumstances, not to repeat something the form already shows.</p>

    <h2 id="when">When does an employer have to issue an ROE?</h2>
    <p>Each time an employee has an interruption of earnings, or when Service Canada requests one. The <a href="${GUIDE}">guide</a> defines an interruption in three situations. The usual one is the 7-day rule: seven consecutive calendar days with no work and no insurable earnings from that employer, or the expectation of that stretch. Quit, layoff and termination are the guide's examples. The first day of that interruption is the last day for which the employee was paid.</p>
    <p>A second path does not wait for seven empty days. If salary falls below 60% of regular weekly earnings because of illness, injury or quarantine, pregnancy or maternity, care of a newborn or a newly placed child, or care of a critically ill or injured family member, the interruption starts on the Sunday of the week the salary falls below 60%. The guide's example is Julio, who usually works 40 hours for $1,000 and, while ill, works 16 hours for $400, which is 40% of his usual week. The Sunday of that $400 week is the first day of his interruption. A third path is the start of wage-loss insurance payments.</p>
    <p>The 7-day rule has exceptions the guide prints. A regular annual vacation shutdown is not an interruption when employees take it under the contract or collective agreement, stay employed, and receive vacation pay that was set aside. A firefighter's 10 days off after four consecutive 24-hour days, or a miner's 7 days off after 14 consecutive 12-hour days, is a non-standard schedule, not an interruption. Real estate agents, in the guide's account, have an interruption when the licence is surrendered, suspended or revoked, or earlier if they stop for illness, pregnancy, parental leave or caregiving. Commission salespeople have an interruption when the employment contract ends, or earlier for those same reasons. A leave or a vacation while that contract continues is not an interruption for either group. A self-funded leave, such as the guide's example of four years of work with 20% of salary deferred to fund a fifth year off, is not an interruption unless one side breaks the agreement.</p>
    <p>Part-time, on-call and casual workers are narrower still. The employer does not issue an ROE for every 7-day gap. One is required when the employee asks and an interruption has occurred, when the employee is no longer on the active list, when Service Canada asks, or when the employee has had no work and no insurable earnings for 30 days. A second job that continues can still produce an ROE: if someone loses one of two jobs and applies, Service Canada asks the current employer for an ROE even though that job continues, and uses both forms for the amount and the number of weeks.</p>

    <h2 id="deadline">How soon does the ROE have to be issued?</h2>
    <p>It depends on paper versus electronic, and on the pay cycle. <a href="${GUIDE}">The guide</a> says a paper ROE must be issued within five calendar days of the first day of the interruption, or of the day the employer becomes aware of it. Part 1, the original, goes to the employee. The employee submits that original when applying: upload it with the online application, mail it, or take it to a Service Canada Centre. The mailing address is on the confirmation page after the online application. Part 2 goes to Service Canada's ROE centre in Bathurst, New Brunswick. Part 3 stays with the employer for six years. Do not use white-out on a paper form. If all three copies are still in hand, strike the error, write the correction, and initial it. Once copies have been distributed, the paper form cannot be altered. An amended ROE is the only path.</p>
    <p>Electronic ROEs go straight into Service Canada's database. The employee does not need a paper copy, and should not drop a printout at an office. For a weekly, biweekly or semi-monthly pay period, the employer has up to five calendar days after the end of the pay period in which the interruption occurs. For a monthly pay period, or 13 pay periods a year, the deadline is the earlier of five calendar days after that pay period ends, or 15 calendar days after the first day of the interruption. The guide's monthly example is Peter, who stops on March 1, 2022, in a March pay period: five days after March 31 is April 5, 2022, and 15 days after March 1 is March 16, 2022, so the ROE is due March 16, 2022, the earlier date.</p>
    <p>There are three electronic routes in the guide: ROE Web with a payroll upload, ROE Web with data entered on Service Canada's site, and Secure Automated Transfer by a payroll provider. Serial numbers that start with W or M are ROE Web. S is ROE SAT. Y is ROE Web for self-employed fishers. <a href="${ROE}">The record-of-employment page</a> says ROE Web can submit up to 1200 ROEs at once. Filing on the pay cycle is why an electronic ROE can arrive after the employee has already applied. The guide tells employees to apply as soon as earnings stop, even if a paper ROE is not in hand yet. Waiting for the form is how weeks are lost. How a week of work changes the payment after the claim is open is <a href="/blog/ei-working-while-on-claim-canada/">working while on EI</a>.</p>

    <h2 id="copy">How do you get a copy of your ROE?</h2>
    <p>Electronic ROEs are in My Service Canada Account. <a href="${MSCA}">The EI services page</a> says to open Employment Insurance benefits, then View my records of employment, to see and print electronic ROEs and to check information about paper ROEs. They stay available for seven years after the date they are issued. <a href="${ROE}">Service Canada keeps ROEs for 11 years.</a> ROE Web lets the employer view, amend and print for that same 11-year period, and the <a href="${WEB}">ROE Web user guide</a> says an ROE can be amended if it was issued in the last 12 years, once it has a serial number.</p>
    <p>A paper copy of an already issued paper ROE is a mail or fax request, not a button in the account. The record-of-employment page asks for the business name, phone and address, the 15-character payroll account number, the employee's name and social insurance number, the year, the reason for the request, and a signature. The address it prints is Record of employment copy request, Service Canada, PO Box 14000, Bathurst NB, E2A 5A3, and the fax is 506-548-7149. That request is the employer's route to a copy of a paper form. The employee's view of an electronic form is the account. Signing in to a different government account, the CRA's, is <a href="/blog/cra-my-account-guide/">CRA My Account</a>. The T4E for benefits you were paid is in My Service Canada Account, not in the CRA account. The EI services page says other slips, such as a T4, are the CRA's.</p>

    <h2 id="codes">What do the ROE reason codes mean for an EI claim?</h2>
    <p>The code records why the employer issued the form. It is not, by itself, the decision to pay or refuse. <a href="${GUIDE}">The guide</a> says Service Canada uses the whole ROE for eligibility, the amount and the duration. If two reasons apply, the employer enters the one that happened first. Knowingly entering a false reason is an offence that can bring fines or prosecution. The claim pages then decide quit and misconduct from the facts, after talking to you and to the employer. The table uses the guide's code names. The claim column uses only what the eligibility, voluntary-leaving and misconduct pages actually say.</p>
    <p class="did-you-know" data-info-gain>Code E means the employee initiated the separation, and Code M means the employer did, for a reason other than layoff or mandatory retirement. A quit still pays regular benefits if Service Canada finds just cause. A dismissal is not automatically misconduct: a lack of skill, on the misconduct page, is generally not misconduct. The code starts the question. It does not finish it.</p>
    <div class="table-wrapper">
        <table>
            <caption>Block 16 reason codes from the ROE guide, and the claim rule on the Service Canada page that states one</caption>
            <thead>
                <tr><th>Code</th><th>When the employer guide says to use it</th><th>What that means for an EI claim</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>A, shortage of work</td>
                    <td>The most common code. Layoff, end of contract or season, end of casual or part-time work, end of a school year, a shutdown, a redundant position, restructuring, bankruptcy or receivership.</td>
                    <td><a href="${ELIG}">Regular benefits</a> require that you lost the job through no fault of your own, among other tests. The code records a layoff. It does not, on the guide, guarantee a payment.</td>
                </tr>
                <tr>
                    <td>B, strike or lockout</td>
                    <td>The employee is on strike or locked out.</td>
                    <td>The eligibility page says you may not be eligible for regular benefits if you are unemployed because you are directly participating in a labour dispute, and it names a strike or lockout as examples. The guide does not add a different outcome.</td>
                </tr>
                <tr>
                    <td>C, return to school</td>
                    <td>Being phased out. Use Code E for a return to school, or Code J for a government-approved apprenticeship. A finished fixed term, including summer or co-op, can be Code A.</td>
                    <td>The guide does not print a benefit amount for Code C. Treat a current form as E or J, which is the instruction it gives employers.</td>
                </tr>
                <tr>
                    <td>D, illness or injury</td>
                    <td>A temporary leave because the employee is ill or injured. If illness comes before a maternity leave, use D, because the first reason is the one that goes on the form, and the guide says not to amend it when maternity then starts.</td>
                    <td>The code records the leave. Whether sickness benefits are paid is the sickness test, on the <a href="/blog/ei-sickness-benefits-canada/">sickness benefits</a> page. The ROE guide does not reprint that test.</td>
                </tr>
                <tr>
                    <td>E, quit</td>
                    <td>The employee initiated the separation: another job, a move with a spouse, school, voluntary retirement, health reasons. Paper forms need a Block 18 comment. ROE Web uses a drop-down. Mandatory retirement is Code G, not E.</td>
                    <td><a href="${QUIT}">Voluntary leaving</a> can still pay regular benefits if you had just cause, meaning quitting was the only reasonable alternative. Without just cause, regular benefits are refused, and you need a new stretch of insurable hours before regular benefits can be paid again. Sickness, maternity, parental or caregiving benefits can still be paid if you qualify for them.</td>
                </tr>
                <tr>
                    <td>F, maternity</td>
                    <td>Only a person who is pregnant or has recently given birth, leaving for maternity leave. Not an adoptive parent, and not a parent who did not give birth. Those situations are Code P.</td>
                    <td>The code records that leave. The week count and the standard or extended rate are not in the ROE guide. They are the <a href="/blog/maternity-parental-benefits-standard-vs-extended/">maternity and parental comparison</a>.</td>
                </tr>
                <tr>
                    <td>G, retirement</td>
                    <td>Mandatory retirement, or a Work Force Reduction approved by Service Canada. Voluntary retirement is Code E. A paper form for an approved reduction says so in Block 18. ROE Web has the option.</td>
                    <td>The voluntary-leaving page has a workforce-reduction path: if you quit after the employer offered that chance, regular benefits may be paid if you qualify, the layoff is permanent, and your leaving preserved a coworker's job. That page is about a voluntary quit in a reduction. Code G is the guide's code for mandatory retirement or an approved reduction. The guide does not reprint the benefit math.</td>
                </tr>
                <tr>
                    <td>H, Work-Sharing</td>
                    <td>The employee is in the Service Canada Work-Sharing program.</td>
                    <td>The code records that participation. The ROE guide does not print the Work-Sharing payment. A Work-Sharing claim can be exempted from biweekly reports, and you still contact Service Canada if you work for a different employer or receive self-employment income.</td>
                </tr>
                <tr>
                    <td>J, apprentice training</td>
                    <td>A temporary leave for a government-approved apprenticeship program.</td>
                    <td>The guide does not print an apprentice benefit rate. The reporting rules allow an exemption from biweekly reports during an apprenticeship, with a duty to call if you work or receive money.</td>
                </tr>
                <tr>
                    <td>K, other</td>
                    <td>Exceptional cases only: a payroll or ownership change, a pay-period change, a death, or a form Service Canada requested. Explain it in Block 18. ROE Web also splits K into change of payroll frequency, change of ownership, requested by Employment Insurance, Canadian Forces orders, at the employee's request, and change of service provider. A comment is required for K, Other, and for the Canadian Forces choice.</td>
                    <td>A Block 18 comment takes the ROE out of automated processing. The guide does not attach a benefit rate to Code K. The reason in the comment is what an officer will read.</td>
                </tr>
                <tr>
                    <td>M, dismissal or suspension</td>
                    <td>The employer initiated the separation for a reason other than layoff or mandatory retirement, including a suspension, and including a probationary termination because the employee was not suited to the work. That probation note goes in Block 18 on paper, or in the ROE Web option.</td>
                    <td><a href="${MISC}">Misconduct</a> is a separate finding: the employee knew, or should have known, that the conduct could cost the job. A lack of skill is generally not misconduct. If Service Canada finds misconduct, regular benefits are refused. Sickness, maternity, parental or caregiving benefits can still be paid if you qualify. The code records the dismissal. It does not record the finding.</td>
                </tr>
                <tr>
                    <td>N, leave of absence</td>
                    <td>A temporary leave that is not illness, maternity, parental leave, or compassionate care or family caregiver leave. Unpaid leave is the guide's example. Those other leaves use D, F, P or Z.</td>
                    <td>The voluntary-leaving page says an authorized unpaid leave is voluntary leaving. Without just cause, regular benefits are not paid for the whole leave. Sickness, maternity, parental or caregiving benefits can still be paid during the leave if you qualify for them.</td>
                </tr>
                <tr>
                    <td>P, parental</td>
                    <td>A temporary leave for parental or adoption leave. A person who is pregnant or recently gave birth uses Code F instead.</td>
                    <td>The code records the leave. Week counts are not in the ROE guide. They are on the maternity and parental page.</td>
                </tr>
                <tr>
                    <td>Z, compassionate care or family caregiver</td>
                    <td>A temporary leave to claim compassionate care benefits or family caregiver benefits.</td>
                    <td>The code records that leave. Which of those benefits applies, and whether weeks can be shared, is the <a href="/blog/ei-caregiving-benefits-canada/">caregiving benefits</a> page. The ROE guide does not reprint those week caps.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p><a href="${WEB}">ROE Web</a> offers the same letters with more specific lines under E, G, K and M. The list includes quit to follow a spouse, return to school, health reasons, voluntary retirement, another job, an employer relocation, care for a dependant, and becoming self-employed. Those lines are how the employer describes a Code E quit. They are not a published list of which quits have just cause. Just cause, on the voluntary-leaving page, includes sexual or other harassment, a move with a spouse, common-law partner or dependent child, discrimination on a ground the Canadian Human Rights Act protects, work that is unsafe or harmful to health, care of a child or immediate family member, reasonable assurance of another job starting in the immediate future, a major change in pay or duties, unpaid or excessive overtime, a conflict with a supervisor that you did not mainly cause, an employer practice that breaks the law, discrimination because of membership in a union or similar association, and unreasonable pressure from the employer or coworkers to quit. The page says just cause is not limited to that list. An excellent reason is not enough if a reasonable alternative was still open. Service Canada asks you, asks the employer, and can ask a coworker. A disagreement with the decision can be sent for reconsideration. The deadline for that request is not printed on the voluntary-leaving page, so it is not stated here.</p>

    <h2 id="hours">Which blocks carry the hours and the earnings?</h2>
    <p>Block 15A is total insurable hours. Block 15B is total insurable earnings. Block 15C is insurable earnings by pay period, with the last pay period in field 1. <a href="${GUIDE}">The guide</a> uses a different maximum number of recent pay periods for hours than for total earnings. Hours can look further back than the earnings total on a paper-style count.</p>
    <div class="table-wrapper">
        <table>
            <caption>Maximum recent pay periods the ROE guide uses for Block 15A hours and Block 15B total insurable earnings</caption>
            <thead>
                <tr><th>Pay period type</th><th>Pay periods for hours (Block 15A)</th><th>Pay periods for total earnings (Block 15B)</th></tr>
            </thead>
            <tbody>
                <tr><td>Weekly</td><td>53</td><td>27</td></tr>
                <tr><td>Biweekly</td><td>27</td><td>14</td></tr>
                <tr><td>Semi-monthly, including non-standard</td><td>25</td><td>13</td></tr>
                <tr><td>Monthly, including non-standard</td><td>13</td><td>7</td></tr>
                <tr><td>13 pay periods a year</td><td>14</td><td>7</td></tr>
            </tbody>
        </table>
    </div>
    <p>Block 15C is the pay-period detail behind the benefit rate. On a paper ROE there are 27 fields, which covers 27 weekly pay periods, 14 biweekly, 13 semi-monthly, or 7 monthly. An electronic ROE asks for the equivalent of 53 weeks: 53 weekly pay periods, 27 biweekly, 25 semi-monthly, 13 monthly, or 14 pay periods when the employer pays 13 times a year. The guide's Variable Best Weeks section says the weekly benefit rate uses the best weeks in the qualifying period, and that the number of those weeks ranges from 14 to 22 depending on the regional unemployment rate. Employers are asked to provide 53 weeks of pay-period information where the form allows it. A paper weekly ROE runs out of boxes at 27, and the guide says the rest can go on an attached sheet. Nil pay periods are entered as 0.00. Do not round. Do not use a dollar sign. Insurable separation amounts also go into the first pay-period field.</p>
    <p>Hours are the hours for which the employee received insurable earnings, including overtime and, when the guide says to include them, statutory holiday hours. If the departure is final, statutory holiday hours after the last day for which paid are not included in Block 15A. If the departure is not final and the holiday is paid, those hours are included. Vacation pay that has hours attached is reported in Block 15A. If nobody knows whether hours attach, the guide says to ask the CRA. Foreign currency is converted to Canadian dollars by the employer before the form is completed.</p>

    <h2 id="qualify">How do those hours decide a regular claim?</h2>
    <p>They are compared with a regional hours test, not with a single national number. <a href="${ELIG}">The regular-benefits eligibility page</a> says you need between 420 and 700 hours of insurable employment in the qualifying period, based on the unemployment rate in your region. You also have to have been in insurable employment, to have lost the job through no fault of your own, to have been without work and without pay for at least seven consecutive days in the last 52 weeks, and to be ready, willing and capable of working and looking for work. The qualifying period is the shorter of the 52 weeks before the claim starts, or the stretch since a previous approved claim in that year. It can be extended to a maximum of 104 weeks in some cases where you were not employed in insurable employment or were not receiving EI benefits. The page says to apply and let Service Canada decide. The table below is the page's own grid, including the higher hours after a notice of violation.</p>
    <div class="table-wrapper">
        <table>
            <caption>Insurable hours required for EI regular benefits, from the Service Canada eligibility page</caption>
            <thead>
                <tr><th>Regional unemployment rate</th><th>No violation</th><th>Minor violation</th><th>Serious violation</th><th>Very serious violation</th><th>Subsequent violation</th></tr>
            </thead>
            <tbody>
                <tr><td>6% and under</td><td>700</td><td>875</td><td>1050</td><td>1225</td><td>1400</td></tr>
                <tr><td>6.1% to 7%</td><td>665</td><td>831</td><td>998</td><td>1164</td><td>1330</td></tr>
                <tr><td>7.1% to 8%</td><td>630</td><td>788</td><td>945</td><td>1103</td><td>1260</td></tr>
                <tr><td>8.1% to 9%</td><td>595</td><td>744</td><td>893</td><td>1041</td><td>1190</td></tr>
                <tr><td>9.1% to 10%</td><td>560</td><td>700</td><td>840</td><td>980</td><td>1120</td></tr>
                <tr><td>10.1% to 11%</td><td>525</td><td>656</td><td>788</td><td>919</td><td>1050</td></tr>
                <tr><td>11.1% to 12%</td><td>490</td><td>613</td><td>735</td><td>858</td><td>980</td></tr>
                <tr><td>12.1% to 13%</td><td>455</td><td>569</td><td>683</td><td>796</td><td>910</td></tr>
                <tr><td>More than 13%</td><td>420</td><td>525</td><td>630</td><td>735</td><td>840</td></tr>
            </tbody>
        </table>
    </div>
    <p>A notice of violation raises the hours. The eligibility page states that increase and prints the grid. It does not say how many years those misrepresentations cover. <a href="${WHILE}">The regular-benefits page for people already on EI</a> says a violation can mean more insurable hours or earnings because of misrepresentations recorded in the 5 years before the claim starts. The highest cell on the grid is 1400 hours, for a subsequent violation where regional unemployment is 6% or under. The lowest cell with no violation is 420 hours, where unemployment is above 13%. Block 15A is the hour count that gets compared with the cell for your region. If the ROE stops at the maximum pay periods in the chart above, older hours are simply not on that form. A second employer means a second ROE. Special benefits use their own hour tests. This grid is the regular-benefit grid only.</p>

    <h2 id="wrong">What do you do if the ROE is late, wrong, or issued in error?</h2>
    <p>Ask the employer to amend it, and apply anyway if the only problem is that a paper copy has not arrived. <a href="${GUIDE}">The guide</a> says an issued ROE cannot be cancelled. An ROE issued in error is corrected by an amended ROE, with the comment "Previous ROE issued in error" in Block 18. Any correction, update or change to a form already issued is also an amended ROE, and every block is completed again, not only the line that changed. On paper, Block 2 carries the serial number of the original. Amending a paper ROE through an electronic form needs the comment "Amending a paper ROE" and that serial number. <a href="${WEB}">ROE Web</a> moves the original serial number to Block 2 and assigns a new serial number to the amended form.</p>
    <p>The employee cannot strike a code on a form the employer has already filed. What you can do is read the electronic ROE in My Service Canada Account and tell the employer which block is wrong: the reason, the hours, the earnings, or the last day paid. If the employer will not amend, the quit and misconduct pages say Service Canada contacts the employer and contacts you, and decides from the evidence. A Code M that describes a dismissal is not a finding that you committed misconduct. A Code E is not a finding that you lacked just cause. How that test works is <a href="/blog/ei-quit-job-just-cause-canada/">quitting and just cause</a>. Bring the facts to the application. The pages say a reconsideration is available if you disagree with the decision. They do not print the number of days you have, so this article does not invent one.</p>
    <p>A late electronic ROE is often a pay-cycle deadline, not a refusal. Apply when earnings stop. The guide is explicit that the application should not wait for every ROE, especially paper ones. Payroll records that support the form are kept for six years after the year they relate to, whether the ROE was electronic or paper. That retention is the employer's. Your copy in the account lasts seven years from issue. If the account shows nothing and the employer says the form was electronic, the next step is the employer and Service Canada, not a new paper form you fill in yourself. The employment insurance guide is the claim around this form. Severance that shows up as a lump sum, and the tax on it, is <a href="/blog/severance-pay-tax-canada/">severance pay and tax</a>. What you can ask for before you sign a release is <a href="/blog/how-to-negotiate-severance-canada/">negotiating severance</a>. Neither of those pages calculates the ROE.</p>

    <h2 id="separation">How do vacation pay and severance on the ROE affect the claim?</h2>
    <p>They are reported in Block 17 even when they are not insurable, and insurable amounts are also placed in Blocks 15B and 15C. <a href="${GUIDE}">The guide</a> says Block 17 covers payments other than regular pay that the employer has paid or will pay because of the separation, whether the separation is final or not, and whether the money is paid in the last pay, after notice, or later during the interruption. Unpaid amounts that bankruptcy stopped are not entered there. Vacation pay the employee is paid because of the separation goes in Block 17A. Statutory holiday pay goes in Block 17B. Other monies, which can include amounts people call severance, go in Block 17C. The guide allows up to three types of other monies in that block, and a comment if there are more, on the ROE Web instructions.</p>
    <p><a href="${EARN}">The earnings page</a> lists vacation pay, severance pay and wages in lieu of notice as earnings. It says earnings paid or payable because of a layoff or separation are normally allocated starting the week of the layoff or separation, using the normal weekly earnings from that job, whatever period the payment was supposed to cover. The earnings page says separation earnings can delay the start of the claim, delay the 1-week waiting period, delay the week benefits begin, reduce the amount of benefits you receive, or extend the benefit period. The page points to section 35 of the EI Regulations for what counts as earnings and section 36 for how they are allocated. It also says the earnings it considers are the amount before deductions. A worked allocation with a specific severance cheque is on that page. This article does not copy that cheque. The tax withheld when a retiring allowance is paid to you in cash is a different calculation, on the severance-tax article. A continuation of salary and a lump sum are not the same object on a claim, and they are not the same object on the return.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Do you need the ROE in hand before you apply for EI?</h3>
    <p>No. The ROE guide tells employees to apply as soon as there is an interruption of earnings, even if they do not yet have every ROE, especially a paper one. An electronic ROE is sent to Service Canada directly. A paper original is uploaded, mailed or delivered after you apply.</p>
    <h3>What if the reason code is wrong?</h3>
    <p>The employer issues an amended ROE. An issued form cannot be cancelled. You can view an electronic ROE in My Service Canada Account for seven years after it was issued and ask the employer to correct the block. Service Canada decides quit and misconduct from the facts. Code E is not a refusal, and Code M is not a misconduct finding.</p>
    <h3>How long does the employer have to send an electronic ROE?</h3>
    <p>For a weekly, biweekly or semi-monthly pay period, up to five calendar days after the pay period in which the interruption occurs. For a monthly pay period, or 13 pay periods a year, the earlier of five calendar days after that pay period ends or 15 calendar days after the interruption starts. A paper ROE is five calendar days from the interruption or from the day the employer learns of it.</p>
    <h3>Which code is a layoff, a quit and a dismissal?</h3>
    <p>Code A is shortage of work, which is the layoff code. Code E is a quit, including voluntary retirement. Code M is a dismissal or suspension, including a probationary termination for being unsuited to the job. Mandatory retirement is Code G. Illness is Code D. Maternity is Code F. Parental leave is Code P. Compassionate care or family caregiver leave is Code Z.</p>
    <h3>How many insurable hours does a regular claim need?</h3>
    <p>Between 420 and 700 in the qualifying period if you have no violation, depending on the regional unemployment rate. The eligibility page prints the full grid, and a violation raises the hours, up to 1400 in the highest cell. Block 15A on the ROE is the hour total those cells are compared with. The qualifying period is generally 52 weeks, and it can be extended to 104 weeks in the cases the page describes.</p>
    <h3>Does a severance cheque belong on the ROE?</h3>
    <p>Separation payments go in Block 17, whether or not they are insurable, and insurable amounts are also reported in the earnings blocks. The earnings page treats severance and vacation pay on a layoff as earnings that are normally allocated from the week of the layoff, using normal weekly earnings. That can move the week benefits start. The tax on a retiring allowance paid in cash is a separate question.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${GUIDE}">Service Canada: how to complete the record of employment form</a>, reviewed December 3, 2026</li>
        <li><a href="${ROE}">Service Canada: record of employment, including electronic filing and paper copies</a>, reviewed December 3, 2026</li>
        <li><a href="${WEB}">Service Canada: ROE Web user guide, reason list and amendments</a>, reviewed December 3, 2026</li>
        <li><a href="${MSCA}">Service Canada: Employment Insurance services in My Service Canada Account</a>, reviewed December 3, 2026</li>
        <li><a href="${ELIG}">Service Canada: EI regular benefits, do you qualify, including insurable hours</a>, reviewed December 3, 2026</li>
        <li><a href="${QUIT}">Service Canada: Employment Insurance and voluntary leaving</a>, reviewed December 3, 2026</li>
        <li><a href="${MISC}">Service Canada: Employment Insurance and loss of employment due to misconduct</a>, reviewed December 3, 2026</li>
        <li><a href="${EARN}">Service Canada: Employment Insurance and the various types of earnings</a>, reviewed December 3, 2026</li>
        <li><a href="${WHILE}">Service Canada: EI regular benefits, while on EI, including the violation window</a>, reviewed December 3, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/employment-insurance-benefits-canada/">Employment insurance</a> — what the claim is, once the ROE is in the file.</li>
        <li><a href="/blog/ei-working-while-on-claim-canada/">Working while on EI</a> — how earnings change a week after the claim is paying.</li>
        <li><a href="/blog/ei-quit-job-just-cause-canada/">Quitting and just cause</a> — the test that sits behind a Code E, which is not itself a refusal.</li>
        <li><a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a> — the claim a Code D leave is usually aiming at.</li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account</a> — the tax account, which is not where the ROE lives.</li>
        <li><a href="/blog/severance-pay-tax-canada/">Severance pay and tax</a> — withholding on a retiring allowance, which is not the EI allocation.</li>
        <li><a href="/blog/how-to-negotiate-severance-canada/">Negotiating severance</a> — the letter you sign before the ROE is issued.</li>
        <li><a href="/blog/maternity-parental-benefits-standard-vs-extended/">Maternity and parental benefits</a> — Codes F and P, and the Quebec plan the ROE is shared with.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The ROE opens one benefit. The year still has the rest.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, so the form is not the only step.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/employment-insurance-benefits-canada/">Employment insurance: regular benefits, special benefits and what else is paying</a> &middot; <a href="/blog/ei-working-while-on-claim-canada/">Working while on EI: how earnings reduce your benefits</a> &middot; <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits: eligibility, weeks and how to apply</a> &middot; <a href="/blog/severance-pay-tax-canada/">Severance pay taxes: lump sums, withholding and RRSP room</a> &middot; <a href="/blog/how-to-negotiate-severance-canada/">How to negotiate severance in Canada</a> &middot; <a href="/blog/vacation-pay-canada/">Vacation pay in Canada</a> &middot; <a href="/blog/termination-pay-notice-canada/">Termination notice and pay in Canada</a> &middot; <a href="/blog/final-paycheque-rules-canada/">Final paycheque rules</a> &middot; <a href="/blog/cra-my-account-guide/">CRA My Account: how to register, sign in and what to check</a> &middot; <a href="/blog/temporary-layoff-rules-canada/">Temporary layoffs: how long before a layoff becomes a termination</a> &middot; <a href="/blog/job-seeking-leave-canada/">Ontario job seeking leave</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/ei-while-taking-training-canada/">EI while taking training</a></li>
        <li><a href="/blog/combining-ei-benefits-canada/">Combining EI benefits</a></li>
        <li><a href="/blog/ei-for-apprentices-canada/">EI for apprentices</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const recordOfEmploymentRoeCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'employment-insurance',
  slug: 'record-of-employment-roe-canada',
  title: "Record of Employment (ROE): What It Is and What to Do If It's Wrong",
  excerpt:
    'A record of employment is the employer form Service Canada uses for an EI claim. Paper and electronic deadlines differ. A wrong reason code is fixed by an amended ROE, and regular benefits need 420 to 700 insurable hours.',
  content,
});
