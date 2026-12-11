import { batchFooter, batchPost } from './types';

const D = '2026-12-03';
const HUB = '/category/government-benefits/employment-insurance/';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html';
const SE = 'https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers.html';
const PREM = 'https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers/premiums.html';
const ELIG = 'https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers/eligibility.html';

const disclaimer = `General education, not tax, legal, payroll or benefits advice. Employee and employer rates, maximum insurable earnings and the annual maximum premiums are from the Canada Revenue Agency EI premium rates and maximums table, read on December 3, 2026. Self-employed premiums, the weekly maximum and the opt-in tests are from Service Canada pages read the same day. The $40,000, $60,000, $68,900, $70,800 and $90,000 rows are labelled example incomes. Premiums below the ceiling are this page's multiplication of the published rate, rounded to the cent where the employer multiple is applied. A 2027 self-employed premium is not printed on the self-employed premiums page. Confirm the deduction with the CRA and a claim with Service Canada.`;

const content = `<div class="container">

    <div class="hook">
        A pay stub stops deducting Employment Insurance once earnings hit a ceiling, and the ceiling is not last year's. The <a href="${RATES}">Canada Revenue Agency</a> has already printed the 2026 and 2027 rates. How those rates become a dollar, including Quebec and a self-employed opt-in, is in our <a href="${HUB}">employment insurance hub</a>.
    </div>

    <p>Outside Quebec, the employee rate for 2027 is 1.64% of insurable earnings, on a maximum of $70,800, so the annual employee premium is $1,161.12. For 2026 the same <a href="${RATES}">CRA table</a> shows 1.63% on $68,900, or $1,123.07. The employer pays 1.4 times the employee premium. Quebec's employee rates on that table are lower.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The 2027 maximum insurable earnings are $70,800. The employee rate outside Quebec is 1.64%, the maximum employee premium is $1,161.12, and the maximum employer premium is $1,625.57, on the <a href="${RATES}">CRA rates table</a>.</li>
            <li>For 2026 those figures are $68,900, 1.63%, $1,123.07 and $1,572.30. The same page says the employer premium is 1.4 times the employee premium.</li>
            <li>Quebec employees pay 1.30% in 2026, up to $895.70, and 1.29% in 2027, up to $913.32. The CRA says the province administers maternity, parental and adoption benefits, which is why the EI rate is lower.</li>
            <li>A self-employed person who opts in pays the 2026 employee rate through the tax return, $1.63 per $100 up to $1,123.07, or $1.30 per $100 up to $895.70 in Quebec, on the <a href="${PREM}">self-employed premiums page</a>. That page does not print a 2027 premium.</li>
            <li>The opt-in pays special benefits, not a cheque because a contract ended. The agreement has to be at least 12 months old, and 2025 net self-employed earnings of at least $9,254 are one of the tests on the <a href="${ELIG}">eligibility page</a>.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#rates">The 2026 and 2027 rates</a></li>
            <li><a href="#ceiling">The ceiling on a paycheque</a></li>
            <li><a href="#employer">The employer multiple</a></li>
            <li><a href="#quebec">Quebec's lower rate</a></li>
            <li><a href="#examples">Premiums at example incomes</a></li>
            <li><a href="#self">Self-employed opt-in</a></li>
            <li><a href="#not">What the premium does not buy</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="rates">What are the EI premium rates for 2026 and 2027?</h2>
    <p>Both years are on the <a href="${RATES}">CRA EI premium rates and maximums page</a>. Outside Quebec, 2027 uses a 1.64% employee rate on maximum insurable earnings of $70,800. The maximum annual employee premium is $1,161.12 and the maximum annual employer premium is $1,625.57. For 2026 the employee rate is 1.63%, maximum insurable earnings are $68,900, the maximum employee premium is $1,123.07 and the maximum employer premium is $1,572.30. The 2027 row is marked new on that table. It is published. It is not an estimate.</p>
    <p>The same page defines the pieces in its own words. Maximum annual insurable earnings are the maximum on which the employer and the employee pay EI premiums in a year for employment with that employer. The rate is a fixed percentage of the employee's insurable earnings for a specific year. The maximum annual employee premium is the most the employee pays in a year for employment with that employer, and the employer column is the matching employer maximum. A second job is a second employment. This page does not describe a refund when two employers each deduct toward their own maximum. The CRA page's definition is per employer.</p>
    <p>The arithmetic on the published pairs is exact for the employee column. Multiplying $70,800 by 1.64% gives $1,161.12. Multiplying $68,900 by 1.63% gives $1,123.07. Those products are the maximums the table prints, not a separate CRA formula this article is inventing. Below the ceiling, the annual employee premium is the rate times insurable earnings. Above the ceiling, it stops. A raise from $70,800 to a higher salary in 2027 does not add employee EI on the dollars past $70,800.</p>
    <p>The 2025 row is still on the table, for anyone comparing a T4 from that year. Maximum insurable earnings were $65,700, the employee rate was 1.64%, and the maximum employee premium was $1,077.48. Use the 2026 row for a 2026 paycheque and the 2027 row for a 2027 paycheque. A limits roundup that still shows the older ceiling is not this table. Registered-plan room, which moves on a different CRA page, is the <a href="/blog/contribution-limits/">contribution limits guide</a>. The wider list of amounts already announced for 2027 is <a href="/blog/canada-tax-money-changes/">Canada's 2027 tax and money changes</a>.</p>

    <h2 id="ceiling">How does maximum insurable earnings cap what you pay?</h2>
    <p>It caps the earnings the rate can see. On the <a href="${RATES}">CRA table</a>, that cap is $68,900 in 2026 and $70,800 in 2027. An employee whose insurable earnings for the year with that employer stay under the cap pays the rate on what they earned. An employee whose earnings pass the cap pays the maximum and then nothing further for that employment. The cap is annual. A large bonus in one pay period can finish the year's premium early, and later paycheques in that employment show no further EI, even though income tax and the Canada Pension Plan may still be moving. CPP is a different ceiling and a different rate. The contribution on pensionable earnings is <a href="/blog/cpp-contributions-employees-self-employed-canada/">CPP contributions for employees and self-employed people</a>.</p>
    <p>Insurable earnings are not every dollar on a tax return. The <a href="${SE}">self-employed benefits page</a> describes insurable earnings, for the employment side of a mixed year, as most types of compensation from employment, such as wages, tips, bonuses and commissions, and it says the CRA determines what counts. The page does not name a dividend. It says the CRA determines what types of earnings are insurable, and that sentence does not decide a dividend. The salary-versus-dividend choice is a tax decision with this side effect. The return that reports the business is the <a href="/blog/self-employed-tax-guide/">self-employed tax guide</a>.</p>
    <p>The premium and the benefit are related and they are not the same number. The <a href="${SE}">benefits page for self-employed people</a> says support can be up to 55% of earnings, to a maximum of $729 a week in 2026. It does not print a 2027 weekly maximum. This article does not invent one. Dividing the 2026 maximum insurable earnings by the weeks in a year and then taking 55% is how a reader can see why a weekly ceiling sits near $729, but the figure this page relies on is the $729 the benefits page prints for 2026, not a homemade weekly amount for 2027. What the weeks are for, and how other income is treated on a claim, is <a href="/blog/employment-insurance-benefits-canada/">employment insurance benefits</a>. This page is the premium.</p>

    <h2 id="employer">How much does the employer pay?</h2>
    <p>1.4 times the employee premium, on the <a href="${RATES}">CRA rates page</a>. The page says the employer's premium will be 1.4 times the employee amount. The table then prints the annual result of that multiple at the ceiling. For 2026 the maximum employer premium is $1,572.30. For 2027 it is $1,625.57. In Quebec the maximum employer premiums on the second table are $1,253.98 for 2026 and $1,278.65 for 2027. The employee does not pay the employer column. It is the employer's cost of the same insurable earnings.</p>
    <p>Below the ceiling, this page multiplies the employee premium by 1.4 and rounds to the nearest cent. At the ceiling, that multiplication lands on the employer maximum the CRA already prints. The 2026 employee maximum of $1,123.07 times 1.4 is $1,572.298, which rounds to the $1,572.30 on the table. The 2027 employee maximum of $1,161.12 times 1.4 is $1,625.568, which rounds to the $1,625.57 on the table. Use the printed maximum when earnings are over the cap. Use the rate times earnings, then 1.4, when they are under it. A payroll table that stops at the printed maximum is doing what this page describes.</p>
    <p>The employer multiple is not optional for insurable employment, and it is not something the employee claims back as a deduction of their own. It does not appear as a second line on the employee's T4 in the employee's premium box. Self-employed people who opt in are in a different rule, described below: the <a href="${PREM}">premiums page</a> charges them the employee rate, not 1.4 times that rate. Someone who is both an employee and self-employed can meet both systems in one year. The job still carries the employer multiple. The business, if they have opted in, carries the employee-rate premium on the return.</p>

    <h2 id="quebec">Why is the Quebec EI rate lower?</h2>
    <p>Because Quebec pays maternity, parental and adoption benefits through its own plan, and the federal EI premium is reduced to match that split. The <a href="${RATES}">CRA page</a> says the province of Quebec administers maternity, parental and adoption benefits for residents of Quebec, and it prints a separate rate table. For 2026 the Quebec employee rate is 1.30% and the maximum employee premium is $895.70. For 2027 the Quebec employee rate is 1.29% and the maximum employee premium is $913.32. Maximum insurable earnings are the same dollars as outside Quebec: $68,900 in 2026 and $70,800 in 2027. The ceiling did not shrink. The rate did.</p>
    <p>Check the products. Multiplying $68,900 by 1.30% gives $895.70. Multiplying $70,800 by 1.29% gives $913.32. Those are the maximums on the Quebec table. The employer maximums are 1.4 times those employee maximums, and the table prints them: $1,253.98 in 2026 and $1,278.65 in 2027. A Quebec employee does not pay the outside-Quebec rate and then apply for a refund of the difference. The lower rate is the rate.</p>
    <p>The CRA rates page names maternity, parental and adoption as the benefits Quebec administers. The <a href="${SE}">self-employed benefits page</a> adds paternity to that list and sends Quebec residents to the Québec Parental Insurance Plan for those benefits. The same page still describes sickness, family caregiver and compassionate care benefits for someone in the self-employed program. It does not list regular benefits after a layoff among those six special benefits. A Quebec parental claim is not priced with the outside-Quebec EI premium. The comparison of standard and extended parental weeks, on the federal side, is <a href="/blog/maternity-parental-benefits-standard-vs-extended/">standard versus extended parental benefits</a>. Read that for the federal weeks. Use the Quebec plan's own pages for a Quebec parental claim. This article does not restate Quebec Parental Insurance Plan amounts.</p>

    <h2 id="examples">What do you pay at example incomes?</h2>
    <p>The rate times insurable earnings, until the earnings hit the maximum for that year. The four incomes below are labelled examples, not a survey and not a median. Two of them sit under both ceilings. One sits on the 2026 ceiling and under the 2027 ceiling. One sits on the 2027 ceiling. Anything above the year's maximum pays that year's maximum and no more. The <a href="${RATES}">CRA table</a> is the source of the rates and of the maximums. The cells under the ceiling are this page's multiplication.</p>
    <p class="did-you-know" data-info-gain>At a labelled example income of $40,000, the 2026 employee premium is $652.00 outside Quebec and $520.00 in Quebec. The 2027 employee premium at the same income is $656.00 outside Quebec and $516.00 in Quebec. At $60,000 the 2026 employee premiums are $978.00 and $780.00. Earnings above that year's maximum insurable earnings do not raise the premium further.</p>
    <div class="table-wrapper">
        <table>
            <caption>Annual EI premiums at labelled example incomes. Rates and ceilings are the CRA table for that year. Amounts under the ceiling are the rate times the example income. Amounts at the ceiling are the CRA maximum. Employer amounts are 1.4 times the employee premium, rounded to the nearest cent, and they match the CRA employer maximum when the employee premium is the maximum.</caption>
            <thead>
                <tr>
                    <th>Example insurable earnings</th>
                    <th>2026 employee, outside Quebec</th>
                    <th>2026 employer, outside Quebec</th>
                    <th>2027 employee, outside Quebec</th>
                    <th>2027 employer, outside Quebec</th>
                    <th>2026 employee, Quebec</th>
                    <th>2027 employee, Quebec</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>$40,000</td>
                    <td>$652.00</td>
                    <td>$912.80</td>
                    <td>$656.00</td>
                    <td>$918.40</td>
                    <td>$520.00</td>
                    <td>$516.00</td>
                </tr>
                <tr>
                    <td>$60,000</td>
                    <td>$978.00</td>
                    <td>$1,369.20</td>
                    <td>$984.00</td>
                    <td>$1,377.60</td>
                    <td>$780.00</td>
                    <td>$774.00</td>
                </tr>
                <tr>
                    <td>$68,900</td>
                    <td>$1,123.07</td>
                    <td>$1,572.30</td>
                    <td>$1,129.96</td>
                    <td>$1,581.94</td>
                    <td>$895.70</td>
                    <td>$888.81</td>
                </tr>
                <tr>
                    <td>$70,800</td>
                    <td>$1,123.07</td>
                    <td>$1,572.30</td>
                    <td>$1,161.12</td>
                    <td>$1,625.57</td>
                    <td>$895.70</td>
                    <td>$913.32</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>Read the $68,900 row from the left. In 2026 that income is the maximum insurable earnings, so the employee pays the published maximum of $1,123.07 outside Quebec and $895.70 in Quebec, and the outside-Quebec employer pays the published maximum of $1,572.30. In 2027 the ceiling is $70,800, so $68,900 is still under it. The 2027 employee premium is 1.64% of $68,900, which is $1,129.96, and the employer multiple is $1,581.94. The Quebec 2027 premium at that income is 1.29% of $68,900, which is $888.81. The person did not get a raise between the two columns. The year's ceiling moved, and so did the rate.</p>
    <p>The $70,800 row is the other way around. In 2027 it is the maximum, so the premiums are the published maximums: $1,161.12 and $1,625.57 outside Quebec, and $913.32 for a Quebec employee. In 2026 that income is already past $68,900, so the premium stays at the 2026 maximum. An example income of $90,000 pays those same maximums and not a dollar more. There is no third tier of EI the way the Canada Pension Plan has a second ceiling. Once insurable earnings pass the maximum, the premium is finished for that employment.</p>
    <p>$40,000 times 1.63% is $652.00, and $40,000 times 1.30% is $520.00. $60,000 times 1.63% is $978.00, and $60,000 times 1.30% is $780.00. The 2027 versions use 1.64% and 1.29%: $656.00 and $516.00 at $40,000, and $984.00 and $774.00 at $60,000. The employer figures on those rows are 1.4 times the employee figure. None of these example incomes is a recommendation to earn that amount, and none of them is a benefit estimate. A week on claim is a different calculation, in <a href="/blog/employment-insurance-benefits-canada/">the benefits guide</a>.</p>

    <h2 id="self">What does a self-employed person pay if they opt in?</h2>
    <p>The employee rate, once a year, on the tax return, and only if they enter an agreement. The <a href="${PREM}">self-employed premiums page</a> says that entering the agreement means you start paying EI premiums, and that the premiums are paid yearly when you file. For 2026 it says you pay $1.63 for every $100 you earn, to a maximum of $1,123.07. In Quebec, for 2026, it says $1.30 for every $100, to a maximum of $895.70, and that the premium is lower because the province provides maternity, paternity, parental and adoption benefits. Those dollars match the employee maximums on the CRA table. They are not 1.4 times the employee maximum. The Quebec paragraph on that page says this premium rate changes annually. It does not print a 2027 self-employed premium. That 2027 figure is not published on the premiums page. Do not paste the 2027 employee maximum onto a self-employed return until Service Canada or the CRA prints it for that agreement.</p>
    <p>The premium uses self-employment income for the whole calendar year, starting the year you enter the agreement, on that <a href="${PREM}">premiums page</a>. Each year you complete Schedule 13, Employment Insurance Premiums on Self-Employment and Other Eligible Earnings, and send it to the CRA. It is not a payroll deduction unless you are also an employee. Set the money aside during the year. The instalment calendar for the rest of the return is <a href="/blog/quarterly-tax-instalments/">quarterly tax instalments</a>. Schedule 13 is a separate line from income tax instalments, and missing it does not mean the premium was optional after you signed the agreement.</p>
    <p>The agreement is not a same-week insurance policy. The <a href="${ELIG}">eligibility page</a> says that to receive the benefits you must be a Canadian citizen or a permanent resident, own your own business or control more than 40% of the corporation's voting shares, have decreased the time spent on the business by more than 40% for at least one week, have earned at least $9,254 in net self-employed earnings between January 1 and December 31, 2025, meet the conditions of the specific benefit, and have an agreement with the Canada Employment Insurance Commission that has been in place for at least 12 months. The $9,254 test on that page is tied to 2025 earnings. The page does not print a 2026 earnings minimum for a later benefit period. This article does not invent one.</p>
    <p>You enter the agreement in My Service Canada Account. The <a href="${ELIG}">eligibility page</a> says that after you sign in, you find the Employment Insurance section, select "View my agreement status (self-employed)", and then receive a letter confirming the agreement. It also says you pay premiums through the yearly return for as long as you remain self-employed. The agreement has to be active for at least 12 months before you can receive special benefits. After a benefit has been paid, the <a href="${PREM}">premiums page</a> says you must keep paying for the duration of the self-employment and you will not be able to withdraw. That lock is the point people miss when the annual premium looks small beside a week of benefits. The longer version of the opt-in choice is <a href="/blog/ei-self-employed-canada/">EI for the self-employed</a>.</p>

    <h2 id="not">What does the premium not buy?</h2>
    <p>The <a href="${SE}">benefits page</a> describes special benefits for time away from the business, not regular benefits for a lost contract. It lists six types for someone participating as a self-employed person: maternity, parental, sickness, family caregiver benefits for children, family caregiver benefits for adults, and compassionate care. Maternity cannot be shared. Parental can be shared. Sickness can provide up to 26 weeks if you cannot work for medical reasons. Quebec residents are sent to the province for maternity, paternity, parental and adoption benefits. The page does not describe regular benefits after a layoff as part of that program. Quitting a job to invoice is not described on these pages as a regular claim, and the opt-in is not described as converting it into one. Confirm that with Service Canada before you resign.</p>
    <p>Someone who is both employed and self-employed can have the earnings combined for the benefit rate. The <a href="${SE}">benefits page</a> says that if you are self-employed and also receive insurable earnings from an employer, both may be combined to increase the benefit rate. The job's premiums were already deducted at source. The self-employed premium, if you opted in, is still calculated on the self-employment income through Schedule 13. Combining earnings for a benefit rate is not the same thing as paying twice on the same dollar. The pages read today do not print a worksheet that subtracts the T4 premium from Schedule 13. Use Schedule 13 and the CRA's instructions for the year you are filing.</p>
    <p>Sickness weeks have their own length and their own interaction with an employer plan. The federal sickness benefit length named above is the self-employed page's "up to 26 weeks." How those weeks sit beside an employer's sick pay is <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a>. Caregiving weeks, and whether a family can share them, are <a href="/blog/ei-caregiving-benefits-canada/">EI caregiving benefits</a>. This premium page does not restate the medical certificates or the week counts beyond the lines quoted here.</p>
    <p>The premium is also not a Canada Pension Plan contribution. CPP is compulsory on pensionable self-employment over the basic exemption, with no opt-in and no opt-out of the kind EI uses, and the self-employed person pays both halves. EI special benefits are optional, employee-rate only, and locked after a payment. Budget them as two lines. A year with a thin profit can still owe CPP, and it owes EI only if the agreement exists. The CPP dollars are the other article. The set-aside habit for the tax itself is the <a href="/blog/self-employed-tax-guide/">self-employed tax guide</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the 2027 EI premium rate published?</h3>
    <p>Yes, on the CRA's EI premium rates and maximums table. Outside Quebec the 2027 employee rate is 1.64%, maximum insurable earnings are $70,800, and the maximum employee premium is $1,161.12. The maximum employer premium is $1,625.57. In Quebec the 2027 employee rate is 1.29% and the maximum employee premium is $913.32.</p>
    <h3>What is the maximum EI premium for 2026?</h3>
    <p>Outside Quebec, $1,123.07 for the employee and $1,572.30 for the employer, on maximum insurable earnings of $68,900 at 1.63%. In Quebec the 2026 employee maximum is $895.70 at 1.30%, and the employer maximum is $1,253.98. A self-employed person who has opted in pays the employee maximum, not the employer maximum.</p>
    <h3>Do employers pay the same rate as employees?</h3>
    <p>No. The CRA says the employer premium is 1.4 times the employee premium. At the 2027 ceiling that is $1,625.57 against an employee premium of $1,161.12. The employee does not remit the employer share.</p>
    <h3>Why do Quebec workers pay less EI?</h3>
    <p>Quebec administers maternity, parental and adoption benefits, so the CRA prints a lower EI rate for Quebec. The 2026 Quebec employee rate is 1.30% and the 2027 rate is 1.29%, on the same maximum insurable earnings as the rest of Canada. Sickness and regular benefits are still federal.</p>
    <h3>Has the 2027 self-employed EI premium been published?</h3>
    <p>Not on the Service Canada premiums page. That page prints the 2026 amounts, $1.63 per $100 up to $1,123.07, and $1.30 per $100 up to $895.70 in Quebec, and it says the rate changes annually. It does not give a 2027 dollar. The CRA employee table for 2027 is a different page.</p>
    <h3>Can a self-employed person claim EI for a lost client?</h3>
    <p>No. The self-employed program described on Canada.ca is special benefits, after an agreement that has lasted at least 12 months, when time on the business has dropped by more than 40% for at least a week. It is not regular benefits for a quiet month. After you have been paid, the premiums page says you cannot withdraw while you remain self-employed.</p>
    <h3>Does EI have a second ceiling the way CPP does?</h3>
    <p>No. One maximum insurable earnings figure ends the premium. For 2026 it is $68,900. For 2027 it is $70,800. Dollars above that maximum are not insured and are not charged.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${RATES}">Canada Revenue Agency: EI premium rates and maximums, including 2026 and 2027 employee and employer amounts and the Quebec table</a>, reviewed December 3, 2026</li>
        <li><a href="${PREM}">Service Canada: premiums for self-employed special benefits, 2026 amounts and Schedule 13</a>, reviewed December 3, 2026</li>
        <li><a href="${ELIG}">Service Canada: who can qualify for self-employed special benefits, including the 12-month agreement and the 2025 earnings test</a>, reviewed December 3, 2026</li>
        <li><a href="${SE}">Service Canada: benefits for self-employed people, including the 2026 weekly maximum and Quebec parental benefits</a>, reviewed December 3, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/employment-insurance-benefits-canada/">Employment insurance benefits</a> — regular versus special benefits, which this premium is paying for.</li>
        <li><a href="/blog/ei-self-employed-canada/">EI for the self-employed</a> — the opt-in decision and the lock after a payment.</li>
        <li><a href="/blog/maternity-parental-benefits-standard-vs-extended/">Standard versus extended parental benefits</a> — the federal weeks a parental claim chooses between.</li>
        <li><a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a> — the medical weeks, and who pays first.</li>
        <li><a href="/blog/ei-caregiving-benefits-canada/">EI caregiving benefits</a> — which caregiving benefit applies, and sharing weeks.</li>
        <li><a href="/blog/cpp-contributions-employees-self-employed-canada/">CPP contributions</a> — the other payroll line, with its own ceilings.</li>
        <li><a href="/blog/canada-tax-money-changes/">2027 tax and money changes</a> — the amounts already announced around this premium.</li>
        <li><a href="/blog/self-employed-tax-guide/">Self-employed tax guide</a> — the return the Schedule 13 premium sits beside.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The premium is one line. The benefit rules are the rest of the file.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for the major federal benefits, including Employment Insurance special benefits. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/t4-slip-explained-canada/">T4 slip explained: box 18, box 24 and line 45000</a> &middot; <a href="/blog/cpp-contributions-employees-self-employed-canada/">CPP contributions for employees and self-employed people</a> &middot; <a href="/blog/employment-insurance-benefits-canada/">Employment insurance benefits</a> &middot; <a href="/blog/ei-self-employed-canada/">EI for the self-employed</a></p>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const eiPremiumsMaximumInsurableEarningsCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'employment-insurance',
  slug: 'ei-premiums-maximum-insurable-earnings-canada',
  title: 'EI Premiums: 2027 Rate, Maximum Insurable Earnings and What You Pay',
  excerpt:
    'The 2027 EI employee rate is 1.64% on maximum insurable earnings of $70,800, or $1,161.12. The 2026 rate is 1.63% on $68,900. Quebec rates and a worked premium table.',
  content,
});
