import { batchFooter, batchPost } from './types';

const D = '2026-11-30';
const WORK = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/cpp/canada-pension-plan-cpp-contributions-cpp-working-beneficiaries.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html';
const CPP2 = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html';
const AMOUNT = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-post-retirement/benefit-amount.html';
const RECEIVE = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-post-retirement/receive-benefit.html';
const TABLE = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html';

const disclaimer = `General education, not tax or benefits advice. Contribution rules, the 2026 ceilings and the post-retirement benefit amounts were read on the Canada Revenue Agency and Canada.ca pages listed under Sources on November 30, 2026. The $40,000 of earnings is a labelled example. Service Canada has not published the post-retirement benefit that those earnings produce, and this page does not estimate one. Quebec Pension Plan dollar amounts are not on the pages reviewed. Confirm My Service Canada Account before you rely on a figure.`;

const content = `<div class="container">

    <div class="hook">
        Starting the Canada Pension Plan does not turn off contributions if you are still working. <span class="highlight">Under 70 you generally keep contributing, and those contributions can add a separate post-retirement benefit the next year.</span> The start-date choice itself is our <a href="/category/retirement/cpp-oas-timing/">CPP and OAS timing hub</a>. This page is what happens after the pension has already started.
    </div>

    <p>If you are already receiving a CPP retirement pension and you keep working, you contribute from 60 up to 70 unless you are at least 65 and under 70 and you elect to stop. Each year of contributions can create a post-retirement benefit that is added to your pension the following year. For 2026, the published maximum of that benefit at age 65 is $54.69 a month.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>From 60 to 70, a person who is working and already receiving a CPP or QPP retirement pension is a CPP working beneficiary and generally must contribute.</li>
            <li>There is no election to stop before 65. From 65 until you turn 70, stopping is optional and, for an employee, it is Form CPT30.</li>
            <li>Contributions stop at 70 even if you are still working. You cannot choose to keep contributing after that birthday.</li>
            <li>Each year of contributions can create its own post-retirement benefit. The receiving page says that benefit is added automatically to the pension.</li>
            <li>The 2026 maximum at age 65 is published. The benefit for a year of contributions below that maximum is not published as a dollar amount.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#must">Do you have to contribute?</a></li>
            <li><a href="#cpt30">How do you stop between 65 and 70?</a></li>
            <li><a href="#prb">What is the post-retirement benefit?</a></li>
            <li><a href="#ceilings">What are the 2026 ceilings?</a></li>
            <li><a href="#example">What does one example year contribute?</a></li>
            <li><a href="#quebec">What is different in Quebec?</a></li>
            <li><a href="#other">Does the extra benefit affect other income?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="must">Do you have to contribute to CPP while you are collecting it?</h2>
    <p>Yes, in the years the CRA calls you a CPP working beneficiary, unless you are in one of the exceptions. The CRA's <a href="${WORK}">page on contributions for CPP working beneficiaries</a> says you must contribute to the CPP or the Quebec Pension Plan if you are 60 to 70, you are employed or self-employed, and you are receiving a CPP or QPP retirement pension. That page adds contributions on top of a pension already in pay. It does not describe a reduction of that pension.</p>
    <p>Under 65 there is no form that turns the contributions off. The same page says you cannot elect to stop until you are at least 65. For example, someone who started CPP at 60 and is still employed at 62 contributes, and someone who is 64 and self-employed contributes. The election exists only for a person who is at least 65 and under 70.</p>
    <p>The exceptions on that page are narrow. You do not contribute to the CPP if you are an employee working in Quebec, if the employment income is not subject to the CPP, if you are self-employed and a resident of Quebec, or if you are at least 65 and under 70 and you have elected to stop. Quebec is the QPP, discussed below, and this page does not replace Retraite Québec's figures with CPP figures.</p>
    <p>After 70 the contributions end whether or not you file anything. The Canada.ca page on <a href="${RECEIVE}">receiving the post-retirement benefit</a> says you cannot make CPP contributions after age 70. There is no late election that keeps them going.</p>
    <p>The decision to start the pension early or late is a different article. Our <a href="/blog/cpp-when-to-take-canada/">when to take CPP</a> guide is the age adjustment. How the pension is estimated from your own record is <a href="/blog/how-much-cpp-will-i-get/">how much CPP you will get</a>. Applying, once you have chosen a month, is <a href="/blog/how-to-apply-for-cpp/">how to apply for CPP</a>.</p>

    <h2 id="cpt30">How do you stop contributions from 65 to 70?</h2>
    <p>An employee uses Form CPT30. A person who is only self-employed does not. The CRA page says an employee who earned employment income outside Quebec completes CPT30, gives a copy to every employer, and sends the original to the CRA. The election takes effect on the first day of the month after you give the employer the form. The page's own example is that a form given in June 2026 takes effect on July 1, 2026. The same page says you cannot elect to stop until you are at least 65, and it does not give the election an effective date earlier than that first day of the following month.</p>
    <p>The election stays in effect until you turn 70 or until you revoke it. You cannot revoke it in the same calendar year you elected to stop. The page's example is that an election made in 2025 cannot be revoked before 2026. A revocation, again for an employee, is the same form, given to employers, and it takes effect on the first day of the month after they receive it.</p>
    <p>If you are self-employed only, and you are not a Quebec resident, the page says not to use CPT30. You complete the relevant part of Schedule 8 and file it with the return. The page says an election that begins in 2025 must be filed on or before June 15, 2027 to be valid. The earliest month it can take effect is the month you turn 65. If you later take a job outside Quebec, you have to put the election on CPT30 in that year or it does not keep covering the employment income.</p>
    <p>If you have both a job and self-employment, CPT30 covers the employment income earned outside Quebec, and it can also cover self-employment if you were not a Quebec resident. The effective date is still the first of the month after the employer gets the form. Someone who wants an earlier stop on self-employment income than that date uses Schedule 8 as well, on the terms the page sets out.</p>
    <p>Until the effective date, the employer keeps deducting. A year of contributions can create the benefit below. The how-much page ties that benefit to the previous year's contributions and earnings, so months with no contributions do not create a benefit from contributions that were not made.</p>

    <h2 id="prb">What is the post-retirement benefit, and when is it paid?</h2>
    <p>It is a separate lifetime amount, earned one contribution year at a time, and added to the pension you already receive. The Canada.ca page on <a href="${AMOUNT}">how much the post-retirement benefit can be</a> says the amount depends on your age on January 1 of the year the benefit starts, on how much you contributed the previous year, and on your earnings that previous year. Each year of eligible contributions may create a new benefit. The benefits stack. Stopping work does not cancel the ones you have already earned.</p>
    <p>The <a href="${RECEIVE}">receiving page</a> says the benefit is paid monthly and is automatically added to the CPP retirement pension, effective January 1. That page does not describe a separate application. The first payment of a new benefit is usually issued in early April and includes a lump sum for January through April. After that it is part of the monthly payment. Each January the amount can rise with the cost of living. The page says the payments do not decrease if the cost of living goes down.</p>
    <p>The published 2026 amounts, at age 65, are on the <a href="${AMOUNT}">how-much page</a> and the <a href="${TABLE}">CPP payment-amounts table</a>. The average for new beneficiaries, dated July 2026, is $26.25 a month. The maximum monthly amount for 2026 is $54.69. The payment-amounts page says the maximums in its table are for benefits beginning in January 2026 and that maximums increase every month because of the CPP enhancement. It does not print the February or December maximum on that page, so this article does not invent them. The how-much page also says the maximum and the average may not be what you receive, because your benefit depends on your own earnings and contributions.</p>
    <p>Age is one of the three inputs, and the published maximum is labelled "at age 65". The page prints the maximum at age 65 and does not print a dollar maximum at any other age, or a monthly percentage that would turn the age-65 figure into another age. This article will not apply the retirement-pension early or late factors to the post-retirement benefit. Those factors belong to the pension start date, which is the <a href="/blog/cpp-when-to-take-canada/">CPP timing guide</a>, not a formula this benefit page states.</p>
    <p>If you start the retirement pension part way through a year and keep contributing, Service Canada splits that year's contributions. The how-much page says it will decide which portion of the year still builds the retirement pension and which portion, if any, builds the post-retirement benefit. A partial year is not something you prorate from the $54.69 maximum at home.</p>

    <h2 id="ceilings">What are the 2026 YMPE, YAMPE and contribution rates?</h2>
    <p>The base contribution and the second ceiling are different rates, and both are printed for 2026. On the CRA's <a href="${RATES}">CPP contribution rates page</a>, the year's maximum pensionable earnings are $74,600. The basic exemption is $3,500. Maximum contributory earnings are $71,100. The employee and the employer each pay 5.95% of contributory earnings. The maximum each of them pays is $4,230.45. A self-employed person pays both shares, and the maximum self-employed contribution on this base is $8,460.90.</p>
    <p>Earnings above that first ceiling can attract a second contribution. The CRA's <a href="${CPP2}">CPP2 rates page</a> sets the 2026 additional maximum pensionable earnings at $85,000. The employee and the employer each pay 4% on earnings between the first ceiling and that second ceiling. The maximum each of them pays is $416. The self-employed maximum is $832. The gap between $85,000 and $74,600 is $10,400, and 4% of $10,400 is $416, which matches the published employee maximum. That check uses only those two ceilings and the 4% rate.</p>
    <p>CPP2 is still a contribution on pensionable earnings. The post-retirement benefit pages reviewed today do not say that a dollar of CPP2 produces a stated extra benefit, separate from the base contribution. The payment-amounts note says the published maximums reflect the enhancement. They do not give a line that isolates CPP2 inside the $54.69. Do not add a second benefit on top of the published maximum because earnings went past $74,600.</p>

    <h2 id="example">What does one example year of contributions produce?</h2>
    <p>On a labelled example of $40,000 of 2026 earnings, the employee contribution is $2,171.75, which is 51.34% of the $4,230.45 maximum employee contribution. The published post-retirement benefit for that contribution is not on the Canada.ca pages. The published maximum at age 65 is $54.69 a month, and the July 2026 average for new beneficiaries is $26.25. The average is a statistic about new benefits. It is not a floor this example is promised.</p>

    <div class="example-box">
        <strong>Labelled example: $40,000 of earnings in 2026 while a CPP retirement pension is already in pay</strong>
        <p>The person is an employee outside Quebec, under 70, and has not filed CPT30. Earnings are pensionable and are under the $74,600 ceiling, so the second contribution does not apply. The contribution is 5.95% of earnings above the $3,500 exemption. The employer pays the same amount. A self-employed person in the same example pays both shares. None of these rows is a quote from a statement of contributions.</p>
        <div class="table-wrapper">
            <table>
                <caption>Example contributions, and what the published benefit pages will and will not say</caption>
                <thead>
                    <tr><th>Situation</th><th>Contribution on these earnings</th><th>Post-retirement benefit the pages print</th></tr>
                </thead>
                <tbody>
                    <tr><td>Employee, $40,000</td><td>$2,171.75, and the same amount from the employer</td><td>Not published for this earnings level</td></tr>
                    <tr><td>Self-employed, $40,000</td><td>$4,343.50</td><td>Not published for this earnings level</td></tr>
                    <tr><td>Employee at the $74,600 ceiling</td><td>The published maximum, $4,230.45</td><td>The age-65 maximum of $54.69 a month is the top of the 2026 table, for a benefit beginning in January 2026. The pages do not say every maximum contributor receives that figure.</td></tr>
                    <tr><td>Valid CPT30 election, no contributions</td><td>No contribution for the months the election covers</td><td>No new benefit from contributions that were not made</td></tr>
                </tbody>
            </table>
        </div>
        <p>The employee amount is $40,000 minus $3,500, times 5.95%, which is $2,171.75. Double that, for both shares, is the self-employed $4,343.50. Dividing $2,171.75 by the published maximum of $4,230.45 gives 51.34%. That percentage describes the contribution. It is not a Service Canada formula for the benefit. The how-much page lists age, contributions and earnings as separate inputs, and it does not say the benefit is the contribution's share of $54.69.</p>
    </div>

    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> on a labelled $40,000 of 2026 earnings the employee contribution is $2,171.75, 51.34% of the $4,230.45 maximum, and the self-employed contribution is $4,343.50. The post-retirement benefit for that year is not published. The published age-65 maximum is $54.69 a month and the July 2026 average for new beneficiaries is $26.25.</p>

    <p>A year at the first ceiling contributes the published $4,230.45 as an employee. That is the contribution that sits under the published maximum benefit, but the how-much page still refuses to treat the maximum as your amount. Age on January 1 of the year the benefit starts can change it, and a pension that began mid-year can split the contributions. Use the statement of contributions for the dollar. Use this table to see whether you are near the ceiling or far from it.</p>
    <p>Several of these benefits can pile up. The receiving page says each year of eligible contributions can create another one. For example, a person who works from 65 to 69 and does not opt out can earn a string of them, each added the following January and each indexed later. The pages reviewed today do not print a combined maximum for a stack of benefits. They print the maximum for the benefit at age 65 in the 2026 table.</p>

    <h2 id="quebec">What should a Quebec worker not copy from this page?</h2>
    <p>The contribution rule is not the CPP rule. The CRA's working-beneficiary page lists an employee working in Quebec, and a self-employed Quebec resident, as people who are not in the "you have to contribute to the CPP" instruction. It says Quebec self-employment follows the Quebec Pension Plan. The CPT30 instructions on that page are for contributions outside Quebec. This article does not print a QPP rate, a QPP earnings ceiling, or a QPP post-retirement amount, because those figures were not on the CRA and Canada.ca pages read for this article.</p>
    <p>One bridge is printed. The receiving page says a person who gets a QPP retirement pension and a CPP post-retirement benefit is paid the two amounts separately. That is a payment fact, not a QPP contribution table. The estimate for a Quebec record belongs with Retraite Québec. Our <a href="/blog/cpp-timing-benefits-stacking-canada/">CPP timing and benefits stacking</a> piece makes the same warning about not pasting a CPP illustration onto a QPP record.</p>

    <h2 id="other">Does the extra amount change tax or income-tested benefits?</h2>
    <p>It is retirement income once it is paid. The how-much page does not calculate tax, and it does not calculate an Old Age Security recovery. A larger monthly deposit can still move net income. The recovery tax and the Guaranteed Income Supplement test are the <a href="/blog/oas-gis-clawback-canada/">OAS and GIS guide</a>. Whether the extra dollars are worth it next to a RRIF minimum is a withdrawal question, covered in the <a href="/blog/retirement-withdrawal-strategy/">retirement withdrawal guide</a>, not a reason this page will rank the benefit against a tax bracket.</p>
    <p>The benefit also does not rewrite the pension you started with. It is added. It is not a fresh calculation of the retirement pension, and it does not change the start date you already chose. If the planning question is still the start date, read that guide before you read the contribution form.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does working reduce a CPP pension already in pay?</h3>
    <p>No. The working-beneficiary rules add contributions. They do not describe a reduction of the pension in pay. The new amount, if you contribute, is a post-retirement benefit added later.</p>
    <h3>Can contributions stop at 63?</h3>
    <p>No. The CRA page says you cannot elect to stop until you are at least 65. The age 63 in the question is an illustration of that rule, not a separate cutoff the page prints. From 60 until that birthday, a working beneficiary contributes.</p>
    <h3>Is the post-retirement benefit automatic?</h3>
    <p>Yes. It is added to the pension effective January 1 of the year after the contributions, and the first deposit usually arrives in early April with the months back to January included. You do not send a separate application.</p>
    <h3>What is the most this benefit can be in 2026?</h3>
    <p>The published maximum at age 65 is $54.69 a month, in the table for benefits beginning in January 2026. The same table's average for new beneficiaries in July 2026 is $26.25. Your amount depends on age, contributions and earnings, and it is not published for a partial year of contributions.</p>
    <h3>Can contributions continue after 70?</h3>
    <p>No. Contributions are not allowed after 70. Benefits you earned in earlier years continue. A new contribution year does not.</p>
    <h3>Does CPT30 apply to the Quebec Pension Plan?</h3>
    <p>Not on the page reviewed. Quebec employees and Quebec self-employed residents are pointed away from the CPP election. QPP contribution amounts are not published on the pages this article used.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${WORK}">Canada Revenue Agency: CPP contributions for CPP working beneficiaries</a>, reviewed November 30, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: CPP contribution rates, maximums and exemptions</a>, reviewed November 30, 2026</li>
        <li><a href="${CPP2}">Canada Revenue Agency: Second additional CPP contribution rates and maximums</a>, reviewed November 30, 2026</li>
        <li><a href="${AMOUNT}">Canada.ca: CPP post-retirement benefit, how much you could receive</a>, reviewed November 30, 2026</li>
        <li><a href="${RECEIVE}">Canada.ca: CPP post-retirement benefit, receiving your benefit</a>, reviewed November 30, 2026</li>
        <li><a href="${TABLE}">Canada.ca: Canada Pension Plan monthly payment amounts</a>, reviewed November 30, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/cpp-when-to-take-canada/">When to take CPP</a></li>
        <li><a href="/blog/how-much-cpp-will-i-get/">How much CPP you will get</a></li>
        <li><a href="/blog/how-to-apply-for-cpp/">How to apply for CPP</a></li>
        <li><a href="/blog/oas-gis-clawback-canada/">OAS clawback and the GIS</a></li>
        <li><a href="/blog/cpp-timing-benefits-stacking-canada/">CPP timing and benefits stacking</a></li>
        <li><a href="/blog/retirement-withdrawal-strategy/">Retirement withdrawal order</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The contribution is a payroll line. The start date is the larger choice.</strong></p>
        <p>The Canadian Retirement Guide covers when to start CPP and OAS, RRIF withdrawals, and the order to draw accounts. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">See the Retirement Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/cpp-enhancement-explained-canada/">The CPP enhancement: how the bigger pension is phasing in</a> &middot; <a href="/blog/cpp-pension-sharing-spouses-canada/">CPP pension sharing for spouses and common-law partners</a> &middot; <a href="/blog/cpp-child-rearing-provision-canada/">CPP child-rearing provision: years at home</a> &middot; <a href="/blog/cpp-contributions-employees-self-employed-canada/">CPP contributions: 2026 and 2027 rates, YMPE and what you pay</a></p>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const workingWhileCollectingCppPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'cpp-oas-timing',
  slug: 'working-while-collecting-cpp',
  title: 'Working While Collecting CPP: The Post-Retirement Benefit',
  excerpt:
    'CPP contributions continue while you work and collect, unless you are 65 to 69 and file CPT30. Each year can add a post-retirement benefit. The 2026 maximum at 65 is $54.69 a month.',
  content,
});
