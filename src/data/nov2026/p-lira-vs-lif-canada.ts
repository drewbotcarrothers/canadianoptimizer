import { batchFooter, batchPost } from './types';

const D = '2026-12-25';
const HUB = '/category/retirement/pensions-lira/';
const OSFI = 'https://www.osfi-bsif.gc.ca/en/supervision/pensions/understanding-your-pension-plan/pension-members-guide';
const LIF = 'https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/life-income-funds-restricted-life-income-funds-variable-benefits-accounts';
const UNLOCK = 'https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/unlocking-funds-pension-plan-or-locked-retirement-savings-plan';
const T4040 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4040/rrsps-other-registered-plans-retirement.html';
const IC = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic78-18/registered-retirement-income-funds.html';
const FSRA = 'https://www.fsrao.ca/consumers/pensions/member-guide-you-terminated-employment-what-commuted-value';

const disclaimer = `General education, not pension, tax, or investment advice. LIRA and LIF descriptions come from CRA Guide T4040, Information Circular IC78-18R7, and OSFI pages read December 25, 2026. OSFI's 2026 federal LIF maximum at age 65 is 6.0272 percent, using the November 2025 bond yield of 3.49 percent. Provincial LIF rules differ. Confirm the statute on the contract before you convert or withdraw.`;

const content = `<div class="container">

    <div class="hook">
        Locked-in pension money has a saving stage and an income stage. <span class="highlight">A LIRA holds the money, and a LIF pays it out between a minimum and a maximum.</span> Both accounts sit in the <a href="${HUB}">pensions and LIRAs hub</a>.
    </div>

    <p>A LIRA in Canada is a locked-in account that holds pension money and generally does not pay retirement income yet. A LIF, or life income fund, is the locked-in income account. OSFI says a federal LIF has a minimum withdrawal set by the Income Tax Regulations and a maximum set by the Pension Benefits Standards Regulations. For 2026, OSFI's federal maximum at age 65 is 6.0272 percent of the January 1 balance.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${T4040}">CRA</a> says locked-in RRSP money, often called a LIRA, cannot be withdrawn and is used to provide retirement income. Some provinces allow a transfer to a locked-in RRIF, also called a LIF.</li>
            <li><a href="${IC}">CRA</a> says a LIF must pay at least the RRIF minimum and cannot pay more than the pension-law maximum.</li>
            <li><a href="${OSFI}">OSFI</a> says federal locked-in funds cannot be transferred to a regular RRIF, because a RRIF is not a locked-in vehicle.</li>
            <li>OSFI's 2026 federal LIF table uses a November 2025 bond yield of 3.49 percent. At age 65 on December 31, 2025, the maximum is 6.0272 percent.</li>
            <li>FSRA says a LIF transfer of a commuted value is available only if you are at or near the earliest retirement age in the plan.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: CRA's LIRA and LIF definitions set beside OSFI's 2026 federal maximum of 6.0272 percent at age 65, with a labelled income illustration that uses that percentage and does not treat a LIF as a regular RRIF.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#lira">What does a LIRA do?</a></li>
            <li><a href="#lif">What does a LIF do?</a></li>
            <li><a href="#limits">What are the 2026 federal limits?</a></li>
            <li><a href="#convert">When can a LIRA become a LIF?</a></li>
            <li><a href="#rrif">Why is a LIF not a RRIF?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="lira">What is a LIRA used for?</h2>
    <p>A LIRA holds money that came out of a pension plan and is still locked in. <a href="${T4040}">CRA</a> says a locked-in RRSP contains funds transferred from a registered pension plan, and that some provinces call it a LIRA. The member cannot receive the transferred funds. They stay in the plan or move to another locked-in RRSP.</p>
    <p>CRA says you cannot withdraw funds from a locked-in RRSP. Limited exceptions may apply, and they vary by province. The <a href="/blog/lira-vs-rrsp-canada/">LIRA versus RRSP guide</a> covers that access difference. This page covers the next stage: turning locked-in savings into locked-in income.</p>
    <p><a href="${OSFI}">OSFI</a> says a federal locked-in RRSP can be transferred to another locked-in RRSP, a pension plan willing to accept the funds, a LIF or restricted LIF, or an insurer to buy an annuity. It cannot be transferred to a RRIF. OSFI also says a federal locked-in RRSP is not equivalent to a provincial LIRA. Read the statute on the contract.</p>
    <p>While the money is in the LIRA, the job is investment and record-keeping, not a yearly pension payment. You can usually change investments inside the account, subject to the institution's rules. You cannot treat the balance as a chequing account.</p>

    <h2 id="lif">What is a LIF used for?</h2>
    <p>A LIF pays retirement income from locked-in money. <a href="${IC}">CRA</a> says a LIF meets both the locking-in requirements of pension standards legislation and the Income Tax Act requirements for a RRIF. A LIF must pay at least the minimum amount required by the Act each year, and pension law restricts the total payments in a year to a maximum.</p>
    <p>OSFI says a LIF is similar to a RRIF, except that it has additional restrictions. Like a RRIF, it has a minimum withdrawal. Because the money came from an employer pension plan, it also has a maximum, so the funds provide income until at least age 90.</p>
    <p>The <a href="/blog/lif-withdrawal-limits-canada/">LIF withdrawal limits guide</a> covers the minimum and maximum tables in more detail. This page uses one federal percentage to show the difference between holding money in a LIRA and drawing it from a LIF.</p>
    <p>FSRA says a transfer of a commuted value to a LIF is available only if you are at or near the earliest retirement age in the plan. A younger member who transfers out of a plan usually lands in a LIRA first, not a LIF. Age and plan rules decide the landing account.</p>

    <div class="table-wrapper">
        <table>
            <caption>LIRA and LIF, from CRA and OSFI, reviewed December 25, 2026</caption>
            <thead>
                <tr><th>Question</th><th>LIRA</th><th>LIF</th></tr>
            </thead>
            <tbody>
                <tr><td>Main job</td><td>Hold locked-in pension money</td><td>Pay locked-in retirement income</td></tr>
                <tr><td>Yearly payment</td><td>Generally no free withdrawal</td><td>At least the minimum, and not more than the maximum</td></tr>
                <tr><td>Can it become a regular RRIF?</td><td>OSFI says federal locked-in funds cannot move to a RRIF</td><td>A LIF is already the locked-in income vehicle</td></tr>
                <tr class="highlight-row"><td>2026 federal maximum at age 65</td><td>Not an income account</td><td>6.0272 percent of the January 1 balance</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is the stage difference. Converting too early, or never converting when income is needed, are both plan-and-age questions. Ask the institution which conversion ages the statute allows.</p>

    <h2 id="limits">What federal LIF limits apply in 2026?</h2>
    <p><a href="${LIF}">OSFI</a> says the 2026 federal maximum uses the November 2025 Series V122487 rate of 3.49 percent for the first 15 years, and 6.00 percent for the years remaining to the end of the year the holder turns 90. The percentage depends on age on December 31 of the previous year.</p>
    <p>On OSFI's 2026 table, age 65 corresponds to a maximum of 6.0272 percent of the balance on January 1, 2026. Age 71 corresponds to 7.0804 percent. Age 55 corresponds to 5.2096 percent. Those percentages are maximums, not required payments. The minimum is the RRIF minimum, which can be lower. If the tax minimum is higher than the pension maximum, OSFI says the amount paid should equal the minimum.</p>
    <p>OSFI says the maximum for the year is based on the balance at the start of the year. Money transferred into the LIF during the year does not raise that year's maximum. The first year of a new LIF is prorated by the months remaining, with a partial month counted as a full month.</p>
    <p>Ontario uses its own LIF table. This page does not treat the federal percentage as the Ontario percentage. The withdrawal-limits guide compares the two tables. Ask which statute governs the account before you use either percentage.</p>

    <div class="chart-container">
        <h3>OSFI 2026 federal LIF maximums at three ages</h3>
        <div class="bar-chart">
            <div class="bar-item"><div class="bar-label">55</div><div class="bar-wrapper"><div class="bar" style="width: 74%;"><span>5.2096%</span></div></div></div>
            <div class="bar-item"><div class="bar-label">65</div><div class="bar-wrapper"><div class="bar" style="width: 85%;"><span>6.0272%</span></div></div></div>
            <div class="bar-item"><div class="bar-label">71</div><div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>7.0804%</span></div></div></div>
        </div>
        <p>These percentages are from OSFI's 2026 federal table, reviewed December 25, 2026. The maximum rises with age. A LIRA has no equivalent annual payment percentage because it is not the income account.</p>
    </div>

    <h2 id="convert">When does a LIRA become a LIF?</h2>
    <p>Conversion is allowed when the pension law and the contract allow it, often around the plan's early-retirement age. FSRA says a LIF option on a commuted-value transfer is only available at or near the earliest retirement age. OSFI says a person under age 71 may transfer a federal LIF back to a locked-in RRSP. Age 71 is the Income Tax Act maximum age OSFI cites for that reverse transfer.</p>
    <p>Converting starts the payment rules. A LIRA that never converts does not pay the LIF minimum. A LIF that is opened starts a minimum, which can be zero in the year the fund is opened under the RRIF rules described in the withdrawal-limits guide. Confirm the first-year minimum with the carrier.</p>
    <p>Unlocking is separate from conversion. OSFI's federal unlocking page says a one-time 50 percent unlock at age 55 is available from a restricted LIF, within 60 days of the deposit, not from every LIF. Small-balance unlocking at age 55 uses 50 percent of the year's maximum pensionable earnings, which OSFI states as $37,300 for 2026 because the 2026 YMPE is $74,600. Those are federal tests. The <a href="/blog/lira-unlocking-by-province/">unlocking guide</a> covers provincial versions.</p>

    <h2 id="rrif">Why can a LIF not be treated as a regular RRIF?</h2>
    <p>A RRIF has a minimum and no pension-law maximum. A LIF has both. OSFI says locked-in federal funds cannot be transferred to a RRIF because a RRIF is not locked in. Moving the money to a RRIF would drop the maximum and the locking-in rule.</p>
    <p>CRA says LIRAs and locked-in RRIFs are taxed in the same manner as regular RRSPs and RRIFs. Payments are income. The tax similarity does not erase the payment maximum. A withdrawal above the LIF maximum is not made lawful by the fact that RRIF withdrawals are taxable.</p>
    <p>At death, locked-in accounts have their own successor and beneficiary rules under the pension statute and the tax rules. This page does not restate those estate rules. Ask the carrier which designation the contract allows, and read the <a href="/blog/workplace-survivor-pension-canada/">survivor pension guide</a> if the money is still in the employer plan.</p>

    <div class="example-box">
        <strong>Example: federal LIF maximum at age 65, labelled illustration</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration balance on January 1, 2026</span><span>$200,000</span></div>
            <div class="line"><span>OSFI 2026 maximum at age 65</span><span>6.0272%</span></div>
            <div class="line total"><span>Illustration maximum payment</span><span>$12,054.40</span></div>
        </div>
        <p>Illustration, not a payment instruction. $200,000 times 6.0272 percent is $12,054.40. The balance is a teaching amount. The percentage is OSFI's 2026 federal figure for age 65. A LIRA with the same balance does not have this annual maximum, because it is not paying LIF income. The minimum payment is a separate RRIF calculation.</p>
    </div>

    <div class="example-box">
        <strong>Script: questions before converting a LIRA to a LIF</strong>
        <p>"Which pension statute governs this LIRA? At what age can it convert to a LIF? What are this year's minimum and maximum? Is the account federal or provincial? Can any amount be unlocked, and from which account? If I am under 71, can a federal LIF move back to a locked-in RRSP?"</p>
    </div>

    <ul class="checklist">
        <li>Confirm whether the account is a LIRA or a LIF.</li>
        <li>Read the pension statute named on the contract.</li>
        <li>Ask the conversion age before you need income.</li>
        <li>If the account is a federal LIF, use OSFI's table for the age and year.</li>
        <li>Do not use a federal percentage on an Ontario LIF.</li>
        <li>Ask for both the minimum and the maximum.</li>
        <li>Keep unlocking separate from the annual LIF payment.</li>
        <li>Do not ask to move locked-in money to a regular RRIF.</li>
    </ul>

    <div class="warning-box">
        <strong>Watch out:</strong> A LIF maximum is not a target. Taking the maximum every year can empty the account faster than a lifetime pension would. A LIRA that is never converted does not pay that income at all.
    </div>

    <div class="tip-box">
        <strong>Pro tip:</strong> Ask the carrier for the January 1 balance, the age used for the table, and both payment limits in one letter. Those three figures decide the year's LIF range.
    </div>

    <h2>When should you get professional help?</h2>
    <p>The carrier can state the statute, the conversion age, and the payment limits. A tax professional can explain how LIF payments are taxed. A planner can compare LIF income with an annuity or a deferred pension. This page does not set a withdrawal for your account. Provincial rules other than the federal table were not fully restated here.</p>

    <h2>Frequently asked questions</h2>
    <h3>What is the difference between a LIRA and a LIF?</h3>
    <p>A LIRA holds locked-in pension money. A LIF pays income from that money, subject to a minimum and a maximum. CRA describes the LIF as a locked-in RRIF.</p>
    <h3>Can I withdraw from a LIRA whenever I want?</h3>
    <p>CRA says you cannot withdraw funds from a locked-in RRSP. Exceptions depend on the pension jurisdiction. A LIF is the account designed for regulated withdrawals.</p>
    <h3>What is the 2026 federal LIF maximum at age 65?</h3>
    <p>OSFI's 2026 table sets the maximum at 6.0272 percent of the January 1, 2026 balance for a person aged 65 on December 31, 2025.</p>
    <h3>Can a LIF be transferred to a RRIF?</h3>
    <p>OSFI says federal locked-in funds cannot be transferred to a RRIF, because a RRIF is not a locked-in vehicle.</p>
    <h3>Can a younger person transfer a pension directly to a LIF?</h3>
    <p>FSRA says a LIF transfer of a commuted value is available only if you are at or near the earliest retirement age in the plan. Otherwise the usual locked-in destination is a LIRA.</p>
    <h3>Does a mid-year transfer raise the LIF maximum?</h3>
    <p>OSFI says no. The maximum is based on the balance at the beginning of the year.</p>
    <h3>Is the federal LIF table the same in every province?</h3>
    <p>No. The statute named on the contract sets the maximum. Ontario publishes its own table. Use the table that matches the account.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T4040}">CRA Guide T4040: locked-in RRSPs, LIRAs, and LIFs</a>, reviewed December 25, 2026</li>
        <li><a href="${IC}">CRA Information Circular IC78-18R7: locking-in provisions</a>, reviewed December 25, 2026</li>
        <li><a href="${OSFI}">OSFI: Pension Members' Guide</a>, reviewed December 25, 2026</li>
        <li><a href="${LIF}">OSFI: LIF, restricted LIF, and variable benefit maximums, including the 2026 table</a>, reviewed December 25, 2026</li>
        <li><a href="${UNLOCK}">OSFI: unlocking funds from a locked-in plan</a>, reviewed December 25, 2026</li>
        <li><a href="${FSRA}">FSRA: commuted value member guide</a>, reviewed December 25, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/lira-vs-rrsp-canada/">LIRA versus RRSP</a></li>
        <li><a href="/blog/employer-pension-leaving-job-options-canada/">Leaving a job with a pension</a></li>
        <li><a href="/blog/pension-vesting-locked-in-canada/">Vesting and locking-in</a></li>
        <li><a href="/blog/workplace-survivor-pension-canada/">Workplace survivor pensions</a></li>
        <li><a href="/blog/lif-withdrawal-limits-canada/">LIF withdrawal limits</a></li>
        <li><a href="/blog/lira-unlocking-by-province/">LIRA unlocking by province</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The LIF maximum is a pension rule. The tax on the payment is a return rule.</strong></p>
        <p>The Canadian Retirement Guide covers locked-in accounts, RRIF withdrawals, and retirement income. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">Get the Retirement Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const liraVsLifCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'pensions-lira',
  slug: 'lira-vs-lif-canada',
  title: 'LIRA vs LIF in Canada: Locked-In Saving vs Income',
  excerpt:
    'A LIRA holds locked-in pension money. A LIF pays it out between a minimum and a maximum. OSFI\'s 2026 federal maximum at age 65 is 6.0272 percent.',
  content,
});
