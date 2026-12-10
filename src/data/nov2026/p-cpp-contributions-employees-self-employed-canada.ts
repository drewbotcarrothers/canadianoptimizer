import { batchFooter, batchPost } from './types';

const D = '2026-12-03';
const HUB = '/category/government-benefits/seniors-cpp-oas/';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html';
const CPP2 = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html';
const ABOUT = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp.html';
const L22215 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22215-deduction-for-cpp-or-qpp-enhanced-contributions-on-employment-income.html';
const L22200 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22200-deduction-cpp-qpp-contributions-on-self-employment-other-earnings.html';
const L30800 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30800-cpp-qpp-contributions-through-employment.html';

const disclaimer = `General education, not tax, legal, payroll or retirement advice. Rates, the basic exemption, the YMPE, the YAMPE and the maximum contributions are from the Canada Revenue Agency CPP and CPP2 tables, read on December 3, 2026. The enhanced-deduction maximum of $1,074 is from the CRA's 2025-return instructions for line 22215, read the same day. The $30,000, $55,000, $80,000 and $90,000 rows are labelled example earnings. Contributions under a ceiling are this page's multiplication of the published rate. Quebec Pension Plan rates are not stated. The pension those contributions support is a separate estimate. Confirm the T4 and Schedule 8 with the CRA.`;

const content = `<div class="container">

    <div class="hook">
        The Canada Pension Plan takes two bites out of earnings, and the second one starts only after the first ceiling. Both ceilings for 2026 and for 2027 are already on the <a href="${RATES}">Canada Revenue Agency</a> tables. What an employee pays, what a self-employed person pays, and what is a deduction rather than a credit, is in our <a href="${HUB}">seniors, CPP and OAS hub</a>.
    </div>

    <p>For 2026, employees and employers each pay 5.95% on pensionable earnings between the $3,500 basic exemption and the year's maximum pensionable earnings of $74,600, a maximum of $4,230.45. A second contribution, CPP2, is 4% between $74,600 and $85,000, a maximum of $416. For 2027 the <a href="${RATES}">CRA rates table</a> shows 5.75% up to $76,700, a maximum of $4,209.00, and the <a href="${CPP2}">CPP2 table</a> shows 4% up to $87,400, a maximum of $428. Self-employed people pay both halves.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The 2026 YMPE is $74,600 and the basic exemption is $3,500, so maximum contributory earnings are $71,100. At 5.95%, the employee maximum is $4,230.45 and the self-employed maximum is $8,460.90, on the <a href="${RATES}">CRA rates table</a>.</li>
            <li>CPP2 in 2026 applies from that YMPE up to a year's additional maximum pensionable earnings of $85,000, at 4%. The employee maximum is $416 and the self-employed maximum is $832, on the <a href="${CPP2}">CPP2 table</a>.</li>
            <li>For 2027 the same tables show a YMPE of $76,700, contributory earnings of $73,200, a 5.75% rate, and an employee maximum of $4,209.00. The self-employed maximum is $8,418.00. CPP2 runs to $87,400, with maximums of $428 and $856.</li>
            <li>The CRA describes the 5.95% rate as a 4.95% base plus a 1% first additional contribution. The 2027 row is 5.75%. The enhancement page read today does not print a separate 2027 split of that 5.75%.</li>
            <li>On the 2025 return, the deduction for enhanced contributions on employment income has a maximum of $1,074.00, made up of $678.00 and $396.00, on <a href="${L22215}">line 22215</a>. That page does not print a 2026 or 2027 deduction maximum.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#base">The base rate, YMPE and exemption</a></li>
            <li><a href="#cpp2">CPP2 and the second ceiling</a></li>
            <li><a href="#self">Employees versus self-employed</a></li>
            <li><a href="#deduction">The enhanced deduction</a></li>
            <li><a href="#examples">Contributions at example earnings</a></li>
            <li><a href="#pension">What the contribution does not set</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="base">What CPP rate, YMPE and exemption apply in 2026 and 2027?</h2>
    <p>The <a href="${RATES}">CRA contribution rates page</a>, which shows a date modified of November 9, 2026, prints a full row for each year. For 2026 the year's maximum pensionable earnings are $74,600, the basic exemption is $3,500, maximum contributory earnings are $71,100, and the employee and employer rate is 5.95%. The maximum employee and employer contribution is $4,230.45. The maximum self-employed contribution is $8,460.90. For 2027 the YMPE is $76,700, the basic exemption is still $3,500, maximum contributory earnings are $73,200, and the employee and employer rate is 5.75%. The maximum employee and employer contribution is $4,209.00. The maximum self-employed contribution is $8,418.00.</p>
    <p>The products match the table. $71,100 times 5.95% is $4,230.45, and twice that is $8,460.90. $73,200 times 5.75% is $4,209.00, and twice that is $8,418.00. The basic exemption is the annual amount on which contributions are not required. The page says that if an employee will make less than this amount during the year with you, you do not withhold CPP. Earnings between the exemption and the YMPE are the contributory earnings the rate multiplies. Earnings above the YMPE are not charged this first rate. They may be charged CPP2, which is the next section.</p>
    <p>The drop from 5.95% to 5.75% is the published rate. It is not a guess about indexation. The <a href="${ABOUT}">CRA page on deducting CPP</a> explains the rate people had been paying. From 2003 to 2018, employees contributed 4.95% up to the first ceiling, matched by the employer. The page calls those the base contributions. From 2019 to 2023 the employee rate rose gradually from 4.95% to 5.95%. The page calls that total the base of 4.95% plus a first additional contribution of 1%. The 2024, 2025 and 2026 rows on the rates table are all 5.95%, which is the same combined rate. The 2027 row is 5.75%. The enhancement explanation does not reprint a 2027 base percentage and a 2027 first-additional percentage as two separate figures. For a 2027 paycheque, use 5.75% from the rates table. Do not invent a split the enhancement page does not print.</p>
    <p>Quebec has its own plan. The line instructions for the return say Canada Pension Plan and Quebec Pension Plan rates for base contributions are different. This article does not state QPP rates, QPP ceilings or a Retraite Québec maximum. A person who contributed to the QPP follows the Quebec schedule and, where the CRA asks for it, Form RC381. Pasting a CPP maximum onto a Quebec T4 is how a return goes wrong.</p>

    <h2 id="cpp2">What is CPP2, and what are the 2026 and 2027 second ceilings?</h2>
    <p>CPP2 is the second additional contribution on earnings above the YMPE and up to a higher ceiling. The <a href="${CPP2}">CPP2 rates page</a> says that beginning January 1, 2024, employers must deduct it on earnings above the annual maximum pensionable earnings. The higher ceiling is the additional maximum pensionable earnings, which the table also calls the additional year's maximum pensionable earnings. For 2026 that ceiling is $85,000. The employee and employer rate is 4%. The maximum employee and employer contribution is $416. The maximum self-employed contribution is $832. For 2027 the ceiling is $87,400, the rate is still 4%, the employee and employer maximum is $428, and the self-employed maximum is $856.</p>
    <p>The band is the whole story of the maximum. From $74,600 to $85,000 is $10,400, and 4% of $10,400 is $416. From $76,700 to $87,400 is $10,700, and 4% of $10,700 is $428. Twice those employee maximums are the self-employed maximums the table prints, $832 and $856. There is no third ceiling. Earnings above the YAMPE are not pensionable for CPP2. Earnings above the YAMPE do not produce a larger CPP2 deduction than earnings at $87,400 in 2027. The dollars between the two ceilings are the only dollars the 4% rate sees.</p>
    <p>The <a href="${ABOUT}">deduction-of-CPP page</a> dates the second ceiling to 2024 and states the rate as 4.0% from the first ceiling up to the second. It does not say the 4% rate changes in 2027. The CPP2 table agrees: 4% in 2024, 2025, 2026 and 2027. What changed for 2027 is the width of the band, because both ceilings moved, and the first-tier rate, which fell from 5.95% to 5.75%. A pay stub can show a smaller first-tier deduction in 2027 and a slightly larger CPP2 deduction in the same year. Those are two lines, not one blended rate.</p>
    <p>Someone under the YMPE pays no CPP2 at all. The second contribution is not a surtax on the first dollar. It starts at the first ceiling. A person earning $74,600 in 2026 pays the first-tier maximum and a CPP2 contribution of zero. An illustration of one dollar past the 2026 ceiling, $74,601, is where the 4% rate starts. Payroll systems do this by pay period. This page uses the annual ceilings. A single paycheque can look uneven when a bonus crosses a ceiling mid-year. The annual maximums above are the stop.</p>

    <h2 id="self">What does a self-employed person pay, compared with an employee?</h2>
    <p>Both halves. The <a href="${RATES}">rates page</a> says the employee and employer each contribute the percentage, and that a self-employed worker pays both the employer and the employee contribution, up to the self-employed maximum, on the personal return. The <a href="${CPP2}">CPP2 page</a> says the same thing for the second contribution. An employee earning at the 2026 ceilings pays $4,230.45 plus $416, and the employer pays the same $4,230.45 plus $416 again. A self-employed person with pensionable earnings at those ceilings pays $8,460.90 plus $832. The rates page prints one self-employed maximum at those ceilings, equal to both halves. It does not print a second maximum for having paid both.</p>
    <p>The obligation starts above the exemption. The <a href="${ABOUT}">CPP deduction page</a> says that if your net self-employment income or pensionable employment income is more than $3,500, you have to contribute. That page tells you to calculate the amount on the return and names line 22200, line 31000, line 42100 and Schedule 8. The <a href="${L22200}">line 22200 page</a> is titled the deduction for CPP or QPP contributions on self-employment income and other earnings. Its related links title line 31000 as the base contributions on that income and line 42100 as the contributions payable on that income. Schedule 8 is where those pages tell you to do the arithmetic. Investment income is not described on these pages as pensionable self-employment income.</p>
    <p>Employment and self-employment in the same year share one set of maximums. The <a href="${L22200}">line 22200 page</a>, written for the 2025 return, says the contributions you have to make, or choose to make, depend on how much you have already contributed as an employee. Those amounts are in boxes 16, 16A, 17 and 17A of the T4 slips. It also says you cannot use self-employment or partnership losses to reduce the CPP or QPP contributions paid on employment earnings. A loss year does not erase the CPP that was already withheld on a T4. A partnership reports only that partner's share of the net profit on Schedule 8 or Form RC381.</p>
    <p>The same 2025 instructions say contributions must be prorated in stated situations. For a CPP participant, that includes turning 18 or 70, or receiving a CPP disability pension. It also includes a working beneficiary who elected to stop contributing or who revoked an election, and a return filed for a person who died in 2025. The page says the CRA may prorate the basic exemption if you started receiving CPP retirement benefits in 2025. Those are 2025-return rules, as the page is written. A partial year is not the full $4,230.45. The election to stop contributing while a pension is already in pay is a different decision, covered in <a href="/blog/working-while-collecting-cpp/">working while collecting CPP</a>. This page does not restate the form for that election.</p>

    <h2 id="deduction">How much of the enhanced contribution is a deduction?</h2>
    <p>The base contribution on employment income is claimed as a non-refundable credit. The enhanced part is a deduction. <a href="${L30800}">Line 30800</a> is titled as the base CPP or QPP contributions through employment income. <a href="${L22215}">Line 22215</a> is the deduction for enhanced contributions on employment income. The line 22215 page says contributions consist of a base amount, a first additional amount depending on the YMPE, and a second additional amount if pensionable earnings are above the YMPE but not above the YAMPE. You can claim a deduction for the enhanced contributions on pensionable earnings you made through employment. The amount comes from Schedule 8, the Quebec schedule, or Form RC381, whichever applies.</p>
    <p>For the 2025 return, that page gives a maximum. Whether you contributed to the CPP or the QPP, the maximum allowable deduction is $1,074.00. It consists of a maximum first additional amount of $678.00 and a second additional amount of $396.00. The same page sets the 2025 YMPE at $71,300 and the 2025 YAMPE at $81,200. Adding $678.00 and $396.00 gives the $1,074.00 maximum the page prints. The second additional amount of $396.00 is the same figure as the 2025 CPP2 employee maximum on the <a href="${CPP2}">CPP2 table</a>. The page does not print a 2026 maximum deduction, and it does not print a 2027 maximum deduction. Those amounts are not published on the line 22215 page. When you file the 2026 return, use the Schedule 8 for that year rather than inflating $1,074.00 by the change in the ceilings.</p>
    <p>The first-tier rate and the deduction are easy to mix up. The 5.95% you see on a 2026 pay stub is the whole first-tier contribution, base plus first additional. Only the enhanced slice of that contribution, plus CPP2, is the line 22215 deduction on the instructions above. The rest of the employee contribution is the base credit on line 30800. A person who deducts the entire $4,230.45 as if it were all enhanced is overstating the deduction. The 2025 page's split, $678.00 of first additional against a much larger total contribution, is the shape of the rule. It is not a 2026 dollar you can copy.</p>
    <p>Self-employed contributors use a different pair of lines for the same idea. Line 22200 is the deduction on self-employment income and other earnings. Line 31000 is the base on that income. The <a href="${L22200}">line 22200 page</a> does not print a maximum deduction in dollars. It sends you to Schedule 8. A self-employed person at the 2026 ceilings has paid $8,460.90 plus $832. Not all of that is a deduction, and not all of it is a credit. The schedule separates them. Half of the story is that you funded the employer share. The credit-versus-deduction story is which slice is base and which slice is enhanced. This page does not invent the 2026 split of that $8,460.90.</p>

    <h2 id="examples">What do example earnings pay in CPP and CPP2?</h2>
    <p>The first rate applies to earnings between $3,500 and the YMPE. The 4% rate applies only to the slice between the YMPE and the YAMPE. The four earnings below are labelled examples. They are not average wages and they are not a recommendation. Amounts that land on a published maximum are the maximum from the CRA table. Amounts under a ceiling are this page's multiplication, using the rate and the exemption for that year.</p>
    <p class="did-you-know" data-info-gain>At a labelled example of $55,000, under both years' YMPE, the 2026 employee contribution is $3,064.25 and the 2027 employee contribution is $2,961.25, with no CPP2 in either year. At a labelled example of $80,000, inside the CPP2 band, the 2026 employee pays the $4,230.45 maximum plus $216.00 of CPP2, and the 2027 employee pays the $4,209.00 maximum plus $132.00 of CPP2.</p>
    <div class="table-wrapper">
        <table>
            <caption>Employee CPP and CPP2 at labelled example earnings. The exemption, rates and ceilings are the CRA tables for that year. A result that equals a published maximum is that maximum. Other cells are pensionable earnings times the rate for that tier. Self-employed contributions are both halves, so double the employee amount on that row.</caption>
            <thead>
                <tr>
                    <th>Example earnings</th>
                    <th>2026 employee, first tier</th>
                    <th>2026 employee CPP2</th>
                    <th>2027 employee, first tier</th>
                    <th>2027 employee CPP2</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>$30,000</td>
                    <td>$1,576.75</td>
                    <td>$0</td>
                    <td>$1,523.75</td>
                    <td>$0</td>
                </tr>
                <tr>
                    <td>$55,000</td>
                    <td>$3,064.25</td>
                    <td>$0</td>
                    <td>$2,961.25</td>
                    <td>$0</td>
                </tr>
                <tr>
                    <td>$80,000</td>
                    <td>$4,230.45</td>
                    <td>$216.00</td>
                    <td>$4,209.00</td>
                    <td>$132.00</td>
                </tr>
                <tr>
                    <td>$90,000</td>
                    <td>$4,230.45</td>
                    <td>$416</td>
                    <td>$4,209.00</td>
                    <td>$428</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>$30,000 minus the $3,500 exemption is $26,500. In 2026, 5.95% of $26,500 is $1,576.75. In 2027, 5.75% of $26,500 is $1,523.75. The earnings are under both YMPEs, so CPP2 is zero. $55,000 minus $3,500 is $51,500. In 2026, 5.95% of $51,500 is $3,064.25. In 2027, 5.75% of $51,500 is $2,961.25. Again no CPP2. The same earnings cost less in 2027 because the first-tier rate is lower, not because the exemption changed. The exemption is $3,500 in both years.</p>
    <p>$80,000 is above the 2026 YMPE of $74,600 and above the 2027 YMPE of $76,700, and it is below both YAMPEs. The first tier is therefore the published employee maximum, $4,230.45 in 2026 and $4,209.00 in 2027. CPP2 in 2026 is 4% of the $5,400 between $74,600 and $80,000, which is $216.00. CPP2 in 2027 is 4% of the $3,300 between $76,700 and $80,000, which is $132.00. The band the 4% rate sees got narrower at this particular income because the YMPE rose faster than the example. At $90,000 the income is above both second ceilings, so CPP2 is the published maximum, $416 in 2026 and $428 in 2027, and the first tier is again the published maximum.</p>
    <p>A self-employed person doubles the employee cell. At the example of $55,000 in 2026, both halves are $6,128.50, which is two times $3,064.25, and CPP2 is still zero. At the 2026 ceilings, do not double by hand if you already have the table: the CRA prints $8,460.90 and $832. At the 2027 ceilings the printed self-employed amounts are $8,418.00 and $856. An employee does not pay those doubled figures. The employer pays the other half, and that employer half is not a deduction on the employee's return.</p>

    <h2 id="pension">Does a higher contribution mean a higher pension?</h2>
    <p>Not dollar for dollar, and not on a delay you can read off the contribution table. The contribution tables set the earnings that are pensionable and the dollars contributed. They do not print the pension payment. The <a href="${RATES}">rates page</a> says a self-employed person pays both halves, up to one self-employed maximum. It does not print a second maximum for having paid both halves. The <a href="${CPP2}">CPP2 page</a> stops the second contribution at the higher ceiling. The estimate that uses your own record is <a href="/blog/how-much-cpp-will-i-get/">how much CPP you will get</a>. When to start, once you have that estimate, is <a href="/blog/cpp-when-to-take-canada/">when to take CPP</a>.</p>
    <p>The 2027 rate cut is a contribution fact. The rates page does not say it reduces a pension that has already been calculated, and this article does not invent that effect. Ceilings still move. A 2027 YMPE of $76,700 means more earnings can be pensionable at the first tier than the 2026 YMPE of $74,600, even though the rate on those earnings is 5.75% instead of 5.95%. Which of those two changes matters more to a future pension is not a figure on the contribution pages. Read the estimate after the year is posted to the record, not a blog multiplication of the rate change.</p>
    <p>Two other programs get confused with this deduction. Employment Insurance is a premium with its own ceiling and, outside an opt-in, it is not paid by a self-employed person. The EI rates and the maximum insurable earnings are <a href="/blog/ei-premiums-maximum-insurable-earnings-canada/">EI premiums</a>. Registered-plan room, including the RRSP dollar limit that uses the YMPE on a different CRA page, is the <a href="/blog/contribution-limits/">contribution limits guide</a>. The amounts already announced for 2027 across accounts and brackets are <a href="/blog/canada-tax-money-changes/">Canada's 2027 tax and money changes</a>. None of those pages is a substitute for Schedule 8.</p>
    <p>If you also have a job, the T4 and the self-employment calculation have to see each other. The line 22200 instructions say the required contribution depends on what was already withheld. Over-contributing because two employers each ignored the other, or because a T4 and a business both went to the maximum, is a Schedule 8 problem, not a second pension. The related-topics list on the line 22215 page includes a line for a CPP or QPP overpayment. This article does not restate that refund calculation. Open Schedule 8 for the year you are filing. The set-aside for the tax on the business, which should include these contributions, is the <a href="/blog/self-employed-tax-guide/">self-employed tax guide</a>. Instalments, when the balance owing repeats, are <a href="/blog/quarterly-tax-instalments/">quarterly tax instalments</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>What is the CPP contribution rate for 2026?</h3>
    <p>5.95% each for the employee and the employer, on earnings between the $3,500 basic exemption and the YMPE of $74,600. The maximum is $4,230.45 each. Self-employed people pay both halves, a maximum of $8,460.90. CPP2 is a separate 4% on earnings from $74,600 to $85,000, up to $416 for an employee.</p>
    <h3>What is the YMPE for 2027?</h3>
    <p>$76,700, on the CRA rates table. The basic exemption stays $3,500, so maximum contributory earnings are $73,200. The employee and employer rate is 5.75%, and the maximum employee contribution is $4,209.00. The YAMPE, the second ceiling, is $87,400.</p>
    <h3>What is the maximum CPP2 contribution for 2027?</h3>
    <p>$428 for the employee and $428 for the employer, at 4% of the earnings between $76,700 and $87,400. A self-employed person pays both halves, a maximum of $856. Earnings above $87,400 do not raise CPP2.</p>
    <h3>Do self-employed people pay both the employee and employer CPP?</h3>
    <p>Yes. The CRA says a self-employed worker pays both contributions, up to the self-employed maximum, on the personal tax return. For 2026 that maximum is $8,460.90 on the first tier and $832 of CPP2. You calculate it on Schedule 8 if net self-employment income or pensionable employment income is more than $3,500.</p>
    <h3>Is the enhanced CPP contribution deductible?</h3>
    <p>The enhanced portion on employment income is a deduction at line 22215. The base portion is the credit at line 30800. For the 2025 return the maximum deduction is $1,074.00, which the CRA splits into $678.00 and $396.00. The line 22215 page does not print a 2026 or 2027 maximum. Use that year's Schedule 8.</p>
    <h3>Did the 2027 rate fall because the basic exemption rose?</h3>
    <p>No. The basic exemption is $3,500 in both years on the CRA table. The employee and employer rate changed from 5.95% to 5.75%. The YMPE and the YAMPE both rose. The enhancement page still describes the 5.95% rate as a 4.95% base plus 1%, and it does not print a 2027 split of the 5.75%.</p>
    <h3>Does this page cover the Quebec Pension Plan?</h3>
    <p>No. The CRA says CPP and QPP base rates are different. The dollar maximums in this article are the CPP tables. A Quebec contributor uses the QPP figures and, where the return requires it, Form RC381.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${RATES}">Canada Revenue Agency: CPP contribution rates, maximums and exemptions, 2026 and 2027 rows</a>, reviewed December 3, 2026</li>
        <li><a href="${CPP2}">Canada Revenue Agency: second additional CPP (CPP2) contribution rates and maximums, 2026 and 2027</a>, reviewed December 3, 2026</li>
        <li><a href="${ABOUT}">Canada Revenue Agency: about the deduction of CPP contributions, including the base, the first additional contribution and self-employed contributions</a>, reviewed December 3, 2026</li>
        <li><a href="${L22215}">Canada Revenue Agency: line 22215, deduction for enhanced CPP or QPP contributions on employment income, 2025 return</a>, reviewed December 3, 2026</li>
        <li><a href="${L30800}">Canada Revenue Agency: line 30800, base CPP or QPP contributions through employment income</a>, reviewed December 3, 2026</li>
        <li><a href="${L22200}">Canada Revenue Agency: line 22200, deduction for CPP or QPP contributions on self-employment and other earnings, 2025 return</a>, reviewed December 3, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/how-much-cpp-will-i-get/">How much CPP you will get</a> — the pension the contribution record feeds, from your own estimate.</li>
        <li><a href="/blog/cpp-enhancement-explained-canada/">The CPP enhancement</a> — how the higher pension and the two additional contribution streams are phasing in.</li>
        <li><a href="/blog/cpp-when-to-take-canada/">When to take CPP</a> — the start-age choice after the earnings record is known.</li>
        <li><a href="/blog/working-while-collecting-cpp/">Working while collecting CPP</a> — contributions that continue after a pension has started.</li>
        <li><a href="/blog/how-to-apply-for-cpp/">How to apply for CPP</a> — the application, once the month is chosen.</li>
        <li><a href="/blog/ei-premiums-maximum-insurable-earnings-canada/">EI premiums</a> — the other deduction on the pay stub, with its own ceiling.</li>
        <li><a href="/blog/self-employed-tax-guide/">Self-employed tax guide</a> — the return Schedule 8 is filed with.</li>
        <li><a href="/blog/canada-tax-money-changes/">2027 tax and money changes</a> — the other amounts already set for 2027.</li>
        <li><a href="/blog/contribution-limits/">Contribution limits</a> — RRSP and TFSA room, which is not this payroll line.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The contribution builds the record. The pension is a separate decision.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies and how to apply for CPP, OAS and the other major federal benefits. $29 CAD. For the start-age and drawdown plan, see the <a href="/ebooks/retirement-guide/">Canadian Retirement Guide</a>.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/t4-slip-explained-canada/">T4 slip explained: boxes 16, 16A and the return lines</a> &middot; <a href="/blog/ei-premiums-maximum-insurable-earnings-canada/">EI premiums and maximum insurable earnings</a> &middot; <a href="/blog/cpp-enhancement-explained-canada/">The CPP enhancement</a> &middot; <a href="/blog/working-while-collecting-cpp/">Working while collecting CPP</a></p>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const cppContributionsEmployeesSelfEmployedCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'seniors-cpp-oas',
  slug: 'cpp-contributions-employees-self-employed-canada',
  title: 'CPP Contributions: 2026 and 2027 Rates, YMPE and What You Pay',
  excerpt:
    'For 2026, CPP is 5.95% up to a YMPE of $74,600, a maximum of $4,230.45, plus CPP2 of 4% to $85,000. For 2027 the rate is 5.75% up to $76,700. Self-employed people pay both halves.',
  content,
});
