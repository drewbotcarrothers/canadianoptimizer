import { batchFooter, batchPost } from './types';

const D = '2026-11-30';
const HUB = '/category/government-benefits/family-child/';
const AMOUNTS = 'https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html';
const NOTICE = 'https://www.canada.ca/en/employment-social-development/services/student-financial-aid/education-savings/resp/resp-promoters/bulletin/notice-2025-1114.html';
const LIMIT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/resp-contributions.html';
const BC = 'https://www2.gov.bc.ca/gov/content/education-training/k-12/support/scholarships/bc-training-and-education-savings-grant';
const PROV = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/provincial-education-savings-programs.html';
const QESI = 'https://www.revenuquebec.ca/en/citizens/tax-credits/quebec-education-savings-incentive/determining-the-qesi-amount/';
const SAGES = 'https://www.canada.ca/en/employment-social-development/services/student-financial-aid/education-savings/resp/resp-promoters/bulletin/notice-2022-966.html';

const disclaimer = `General education, not tax, legal or financial advice. Rates, income brackets, age cut-offs and the lifetime caps were read on November 30, 2026 from the Government of Canada estimating-amounts page, ESDC Notice #1114, ESDC Notice #966, the Canada Revenue Agency RESP contributions page, the Province of British Columbia's BCTESG page, and Revenu Québec's page on determining the Quebec education savings incentive. The contribution-pattern totals are our arithmetic on the published federal rates. The patterns are labelled examples, not a quote of any family's plan. Revenu Québec does not print family-income brackets for the extra $50 on that page, so none are stated here. Confirm the promoter's statement and the current pages before you contribute.`;

const content = `<div class="container">

    <div class="hook">
        Money that goes into a Registered Education Savings Plan can bring a government top-up, and money that waits can miss the top-up for good. <span class="highlight">The federal grant stops at the end of the year the child turns 17, and a first deposit after that window can collect nothing.</span> This page, in our <a href="${HUB}">family and child benefits</a> hub, is about the grants themselves: how much each one pays, who qualifies, and what a contribution pattern is worth.
    </div>

    <p>Federal RESP grants are the Canada Education Savings Grant and the Canada Learning Bond. The basic grant is 20% of the first $2,500 contributed in a year, up to $500, with a lifetime cap of $7,200. The bond can add up to $2,000 with no contribution required. British Columbia and Quebec still add their own amounts. Saskatchewan's grant is no longer open to new applications.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Basic grant: 20% on the first $2,500 in a calendar year ($500), lifetime ceiling $7,200 per child, available through the year the child turns 17.</li>
            <li>For 2026, an extra 20% or 10% applies to the first $500 of contributions when adjusted income is in the brackets in ESDC Notice #1114. On a full $500, that extra piece is $100 or $50.</li>
            <li>Unused basic grant can be picked up later, but only up to $1,000 of grant in one calendar year, which takes a contribution of up to $5,000.</li>
            <li>Ages 16 and 17 stay open only if, before the end of the year the child turns 15, the plan holds at least $2,000 that was not withdrawn, or $100 was contributed in any four earlier years.</li>
            <li>The Canada Learning Bond does not need a deposit. It is $500 in the first eligible year and $100 a year after that through age 15, up to $2,000.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#basic">What the basic grant pays</a></li>
            <li><a href="#extra">The 2026 extra grant</a></li>
            <li><a href="#catchup">Catch-up and the yearly ceiling</a></li>
            <li><a href="#teens">Ages 16 and 17</a></li>
            <li><a href="#bond">Canada Learning Bond</a></li>
            <li><a href="#province">Provincial grants still open</a></li>
            <li><a href="#patterns">Grant dollars by contribution pattern</a></li>
            <li><a href="#limit">The $50,000 contribution ceiling</a></li>
            <li><a href="#get">How the money gets into the plan</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="basic">What does the basic Canada Education Savings Grant pay?</h2>
    <p>It pays 20% of RESP contributions for an eligible child, and only the first $2,500 of contributions in the calendar year count, so the basic amount in a full year is $500. The <a href="${AMOUNTS}">Government of Canada's estimating-amounts page</a> sets the lifetime maximum at $7,200 per child, and it says the grant is available until the end of the calendar year the beneficiary turns 17.</p>
    <p>A contribution has to be made. The same page says the grant is paid only when a contribution is made. The child must be a resident of Canada when the contribution is made, have a social insurance number, be named as a beneficiary, and be 17 or younger. The page says to use the calendar year to measure eligibility, the contributions, and the room earned and used.</p>
    <p>Our <a href="/blog/resp-investing-age-glide-path-canada/">RESP investing guide</a> is about what the account holds after the grant arrives. This page stops at the grant. It does not pick a fund, and it does not describe how an educational assistance payment is taxed on the way out.</p>

    <h2 id="extra">Who gets the extra grant in 2026, and how much is it?</h2>
    <p>Families inside the income brackets get an additional 10% or 20% on the first $500 contributed that year. On a full $500, that extra piece is $50 or $100. A smaller contribution draws the same percentage of what was contributed, not the full $50 or $100. Everyone else gets the basic amount only. <a href="${NOTICE}">ESDC Notice #1114</a> sets the 2026 brackets from adjusted income: $0 to $58,523 pays the additional grant at 20%, and income greater than $58,523 but not more than $117,045 pays it at 10%. The notice says the basic 20% calculation is unchanged.</p>
    <p>The estimating-amounts summary chart turns those rates into dollars for 2026. Its columns are headed "Less than $58,523," "Between $58,523 and $117,045," and "More than $117,045." On the first $500, the additional amount is $100 in the first column and $50 in the second. The third column says the beneficiary is not eligible for the additional amount. Basic grant on the first $2,500 stays $500 in every column. The chart lists yearly totals of $600, $550 and $500, and the lifetime column is $7,200 in every row.</p>
    <p>Read the notice if income lands on a boundary. It puts exactly $58,523 inside the 20% band, written as $0 to $58,523. The chart's first column is "Less than $58,523," and its middle heading is "Between $58,523 and $117,045" for the $50 column. A family sitting on $58,523 should treat the notice as the bracket and ask the promoter which figure was sent to Employment and Social Development Canada.</p>
    <p>The income figure is not last month's pay. The estimating-amounts page defines adjusted family income as the primary caregiver's line 23600 and the spouse's or common-law partner's line 23600, minus Universal Child Care Benefit and RDSP income received, plus any of those amounts repaid. That is a close cousin of the income the <a href="/blog/canada-child-benefit-optimization-canada/">Canada Child Benefit</a> uses, and a change that moves one can move the other. Why a child-benefit payment itself changes in July is a separate article, <a href="/blog/why-did-my-ccb-change/">why a CCB payment changed</a>.</p>

    <h2 id="catchup">How much missed grant can one year of contributions catch up?</h2>
    <p>One prior year, not the whole childhood. The estimating-amounts page says unused grant accumulates until the end of the year the child turns 17, even if the child was not yet a beneficiary of a plan. When unused room exists, a subscriber can contribute more than $2,500 and receive 20% on contributions up to $5,000. The page says that produces up to $1,000 of grant in that calendar year.</p>
    <p>A single large deposit does not empty the backlog. Room keeps carrying forward, and each later year can again pay up to that $1,000 while unused room and the lifetime cap both allow it. The summary chart's $600 and $550 figures are the ordinary-year totals, with the extra $100 or $50 on the first $500. The page does not print a catch-up year that stacks that extra on top of the $1,000. This article does not invent one. The catch-up rows below use the $1,000 figure the page actually states.</p>

    <h2 id="teens">What has to be true before the child can still get the grant at 16 and 17?</h2>
    <p>One of two contribution tests has to be met before the end of the calendar year the child turns 15. The estimating-amounts page says a 16- or 17-year-old can still receive the grant only if, by then, either a total of at least $2,000 has been contributed and not withdrawn, or a minimum of $100 was contributed and not withdrawn in any four earlier years.</p>
    <p>A family that contributes nothing until the year the child turns 16 has missed both tests. The grant for 16 and 17 is then closed, and the year the child turned 15 is already over. A family that puts at least $2,000 in during the year the child turns 15, and leaves it in, meets the first test in time. Ages 16 and 17 stay open, and each of those years can still pay up to $1,000 if unused room remains and the contribution is large enough.</p>
    <p>Withdrawals matter inside the test. The page counts contributions that were not withdrawn. Taking the contributions back out before the deadline can fail a test that the deposits alone would have passed.</p>

    <h2 id="bond">How much is the Canada Learning Bond, and who can get it without contributing?</h2>
    <p>Eligible children can receive $500 in the first year and $100 for each later year of eligibility through age 15, up to a lifetime maximum of $2,000, and no contribution is required. The estimating-amounts page says the amounts accumulate through December 31 of the year the beneficiary turns 15. A primary caregiver can request the bond for an eligible child until the day before the child turns 18. From 18, the young person has until the day before they turn 21 to request it, which can include opening a plan of their own.</p>
    <p>The child must be a resident of Canada before the payment, have a social insurance number, be named in a plan, have been born on or after January 1, 2004, and be from a low-income family. The primary caregiver must have filed a return for each year being requested and must be eligible for the Canada Child Benefit. Children in care, where a Children's Special Allowance is payable, are also eligible.</p>
    <p>For July 1, 2026 to June 30, 2027 the page's income table is: 1 to 3 children, adjusted income at or under $58,523; 4 children, under $66,036; 5 children, under $73,577. Families with more than 5 children are told to call the number printed on that page. The $58,523 figure matches the top of the additional-grant bracket for calendar 2026, but the bond uses this July-to-June table and the number of children. Do not treat one threshold as the other.</p>
    <p>Our arithmetic on a child eligible every year from the first year through age 15 is $500 plus 15 years at $100, which is $2,000, the published lifetime maximum. A year the family is over the line does not add $100. The missed year is simply not a year of eligibility. The bond is retroactive for the years that did qualify, which is why filing the old returns still matters.</p>

    <h2 id="province">Which provincial education grants are actually open?</h2>
    <p>British Columbia and Quebec are the two the estimating-amounts page still describes, and they are the two the <a href="${PROV}">Canada Revenue Agency provincial page</a> names. Saskatchewan is no longer open to new applications.</p>
    <p>British Columbia pays $1,200 once. The <a href="${BC}">province's BCTESG page</a> says a child may apply between the 6th birthday and the day before they turn 9, and that the parent or guardian and the child must be residents of British Columbia at the time of application, each with a valid social insurance number. The page says the grant does not require a matching contribution. The federal summary says the same $1,200, with the child aged 6 to 8 and named on a plan at a participating institution. A promoter that does not offer the grant is a reason to open a second plan at one that does, which is what the provincial page tells families who already have an account elsewhere. Canadian Forces families posted overseas can still qualify if they are normally B.C. residents.</p>
    <p>Quebec's education savings incentive is a refundable tax credit. The <a href="${AMOUNTS}">estimating-amounts page</a> states a lifetime maximum of $3,600 and does not print a yearly rate. <a href="${QESI}">Revenu Québec's page on determining the amount</a> says that for a given year an RESP can receive 10% of the net contributions paid in that year, up to $250. Net contributions are the contributions paid that year that had not been withdrawn when the trustee applied for the credit. Since 2008, accumulated rights from earlier years can increase the basic amount by up to another $250, and the basic amount cannot exceed $500 in a year. An additional amount of up to $50, calculated from family income, may be added. The same page says the total cumulative amount for one beneficiary cannot exceed $3,600. The credit is paid once a year, in May, after the provider requests it within 90 days of the year-end. That page does not print the family-income brackets for the extra $50, so this article does not state them.</p>
    <p>Saskatchewan is closed to new applications. <a href="${SAGES}">ESDC Notice #966</a>, dated October 03, 2022, says subscribers are no longer able to apply for the Saskatchewan Advantage Grant for Education Savings. The same notice says that on September 1, 2023 promoters must convert all SAGES held in RESPs into accumulated income. The short address saskatchewan.ca/SAGES returned a Page Not Found page when opened on November 30, 2026. The cancellation statement rests on Notice #966.</p>

    <h2 id="patterns">How much grant money does each contribution pattern actually collect?</h2>
    <p>The lifetime basic grant is reached on a predictable contribution total, and starting late leaves a gap that a single catch-up year cannot close. The table uses only the published 20% rate, the $500 ordinary-year basic amount, the $1,000 catch-up ceiling, the $600 and $550 chart totals, and the $7,200 cap. Every total below is our arithmetic. The families are examples.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a contribution-pattern table from those official rates. Putting in $2,500 a year from the birth year, with no additional grant, collects the full $7,200 on $36,000 of contributions. The same ceiling takes only $30,000 of contributions when the family also receives the $100 additional grant. A first contribution in the year the child turns 16, with neither age test met, collects $0 of this grant.</p>
    <div class="table-wrapper">
        <table>
            <caption>Example contribution patterns and the grant they collect (our arithmetic from the published rates, reviewed November 30, 2026; not a real family's plan)</caption>
            <thead>
                <tr><th>Example pattern</th><th>Contributions that earn the grant</th><th>CESG collected</th><th>Canada Learning Bond</th></tr>
            </thead>
            <tbody>
                <tr><td>$2,500 each year from the birth year, income above $117,045 so no additional grant</td><td>$36,000</td><td>$7,200</td><td>$0, income is over the bond table</td></tr>
                <tr class="highlight-row"><td>$2,500 each year, adjusted income at or under $58,523</td><td>$30,000</td><td>$7,200</td><td>Up to $2,000 if eligible every year from the first year through age 15</td></tr>
                <tr><td>$2,500 each year, income in the 10% additional band</td><td>$32,500 across 13 years, then a further deposit that can attract at most the remaining lifetime room</td><td>$7,200</td><td>Only if that year's income is also under the bond table</td></tr>
                <tr><td>$5,000 a year starting in the year the child turns 10, through the year they turn 17, catch-up ceiling only</td><td>$36,000</td><td>$7,200</td><td>Separate from contributions; still depends on the income years</td></tr>
                <tr><td>$5,000 in the year the child turns 15, left in the plan, then $5,000 at 16 and at 17</td><td>$15,000</td><td>$3,000</td><td>Can still be the full bond if earlier income years qualified and someone requests it in time</td></tr>
                <tr><td>First contribution in the year the child turns 16, and neither age test was met</td><td>Whatever is deposited earns no CESG at 16 or 17</td><td>$0</td><td>Still requestable for past eligible years, until the day before 18 by the caregiver or the day before 21 by the young person</td></tr>
            </tbody>
        </table>
    </div>
    <p>The high-income path hits the cap in the 15th grant year: 14 years at $500 is $7,000, and the next $200 of grant is 20% of a further $1,000, for $36,000 of contributions in all. The low-income path uses the chart's $600 year. Twelve of those years are $7,200 exactly, and 12 times $2,500 is $30,000. The same lifetime grant costs $6,000 less in contributions because each year carried the extra $100. The middle band uses the chart's $550. Thirteen years is $7,150, so $50 of lifetime room remains. This table does not split that last $50 between the basic rate and the additional rate, because the page does not.</p>
    <p>In the example, catch-up from the year the child turns 10 works because eight calendar years remain, counting that year through the year they turn 17. Seven years at the $1,000 ceiling is $7,000, and the eighth year can pay the last $200, which is 20% of $1,000. Seven contributions of $5,000 plus that $1,000 is again $36,000. The grant dollars match the slow path. The difference is the calendar, not a larger lifetime cheque.</p>
    <p>In the example, start one year later, in the year the child turns 11, and only seven grant years remain. Seven times $1,000 is $7,000. The last $200 cannot be paid, because the year they turn 17 is the last year the grant exists. That $200 gap is small. The gap from waiting until 15 is not. Three open years at $1,000, the year they turn 15 plus 16 and 17, is $3,000. Against the $7,200 cap, $4,200 is never paid. Waiting until 16, with neither test met, pays $0 of CESG. The bond can still be worth up to $2,000 in that last row, which is why opening the plan late is still worth doing for a low-income family even after the grant window has shut.</p>
    <div class="example-box">
        <div class="example-title">Illustration: two example families with the same child age</div>
        <p>Example family A has income above $117,045 and contributes $2,500 in the birth year and every year after. Example family B has income at or under $58,523 and does the same. Example family A needs $36,000 of contributions to collect $7,200 of grant. Example family B collects the same $7,200 on $30,000 of contributions and, if the bond table is met every year through age 15, another $2,000 with no deposit at all. Example family B's public money is $9,200. Example family A's is $7,200. This illustration does not include investment growth, a B.C. $1,200 grant, or a Quebec credit. They are illustration totals from the federal rates above.</p>
    </div>
    <p>A gift from a grandparent into the plan follows the same grant rules. Who pays tax on a gift that is not inside an RESP is the subject of <a href="/blog/gifting-money-to-children-canada/">gifting money to children</a>. The grant does not change that article's attribution rules, and that article does not change the $1,000 yearly catch-up ceiling.</p>

    <h2 id="limit">Does the grant count toward the $50,000 contribution limit?</h2>
    <p>No. The <a href="${LIMIT}">Canada Revenue Agency's RESP contributions page</a> says there is no annual contribution limit for 2007 and later years, and that the lifetime limit on amounts contributed to all plans for one beneficiary is $50,000. Payments under the Canada Education Savings Act, and payments under a designated provincial program, are not included when the CRA tests that limit.</p>
    <p>The same page says each subscriber pays a 1% per-month tax on their share of an excess that is still in the plan at month-end. The tax is due within 90 days after the end of the year, on Form T1E-OVP. Withdrawing the excess stops the tax going forward, but the withdrawn amount still counts as a contribution when the CRA checks the lifetime limit. A family chasing the last year of grant room should add the contributions already in every plan for that child before they add another $5,000. The grant they are trying to collect does not use up the $50,000. The contribution that earns the grant does.</p>
    <p>Contributions themselves are not deductible, and interest on money borrowed to contribute is not deductible either. A family choosing between this plan and a registered retirement plan is making a different decision, covered in outline by the <a href="/blog/canada-government-benefits-guide/">government benefits guide</a> and by the family tax pages, not by the grant rate.</p>

    <h2 id="get">What do you have to do for the grant to be paid?</h2>
    <p>Open the plan with a promoter, get a social insurance number for the child, name the child, and contribute if you want the education savings grant. The promoter requests the grant. The bond is requested by the primary caregiver, or later by the young person, and the caregiver's returns have to be filed for the years being claimed. A missed return is a missed bond year until the return exists.</p>
    <ul class="checklist">
        <li>Confirm the child's social insurance number is on the plan before the contribution, not after the year ends.</li>
        <li>For 2026, know which Notice #1114 bracket the caregiver's adjusted income falls in before you assume the extra $100 or $50.</li>
        <li>If the child is turning 15 this calendar year, get at least $2,000 contributed and left in the plan before that year ends, or confirm that four earlier years already had $100 left in.</li>
        <li>If income has been under the bond table in past years, ask the promoter to request the bond even when you cannot contribute.</li>
        <li>In British Columbia, apply for the $1,200 between the 6th birthday and the day before the 9th birthday, at a promoter that offers it.</li>
        <li>Add up contributions already made for that child, in every plan, before a catch-up deposit pushes the total through $50,000.</li>
    </ul>
    <p>Common-law status belongs in the income figure. If the caregiver has a partner the CRA treats as common-law, that partner's line 23600 is in the adjusted income the brackets use. When that status starts is <a href="/blog/common-law-taxes-benefits-canada/">common-law for taxes and benefits</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does the Canada Learning Bond require a contribution?</h3>
    <p>No. The estimating-amounts page says no contribution is needed. The child still needs a plan, a social insurance number, and a request from the primary caregiver or, from age 18, from the young person.</p>
    <h3>Can one deposit catch up every missed year of the education savings grant?</h3>
    <p>No. Unused room carries forward, but the page caps a catch-up year at 20% of contributions up to $5,000, which is $1,000 of grant in that calendar year. Another year of room waits for another calendar year.</p>
    <h3>What is the lifetime maximum of the Canada Education Savings Grant?</h3>
    <p>$7,200 per eligible child. The summary chart shows that ceiling in every income column. Additional grant does not raise it. It only fills it sooner.</p>
    <h3>Is the Saskatchewan education grant still open?</h3>
    <p>No. ESDC Notice #966 says subscribers are no longer able to apply. It says promoters must convert all SAGES held in RESPs into accumulated income on September 1, 2023.</p>
    <h3>Do the grants count as contributions toward $50,000?</h3>
    <p>No. The CRA excludes payments under the Canada Education Savings Act and designated provincial programs from the lifetime contribution limit. The dollars you put in are what the limit counts.</p>
    <h3>Can a 16-year-old still receive the grant if the family starts this year?</h3>
    <p>Only if one of the two tests was already met before the end of the year the child turned 15. A first contribution at 16, with neither test met, does not earn the grant at 16 or 17.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${AMOUNTS}">Government of Canada: How much money can be added to a Registered Education Savings Plan</a>, reviewed November 30, 2026</li>
        <li><a href="${NOTICE}">Employment and Social Development Canada: Notice #1114, additional Canada Education Savings Grant income brackets for 2026</a>, reviewed November 30, 2026</li>
        <li><a href="${LIMIT}">Canada Revenue Agency: Registered education savings plan contributions</a>, reviewed November 30, 2026</li>
        <li><a href="${BC}">Province of British Columbia: B.C. Training and Education Savings Grant</a>, reviewed November 30, 2026</li>
        <li><a href="${PROV}">Canada Revenue Agency: Provincial education savings programs</a>, reviewed November 30, 2026</li>
        <li><a href="${QESI}">Revenu Québec: Determining the Québec education savings incentive amount</a>, reviewed November 30, 2026</li>
        <li><a href="${SAGES}">Employment and Social Development Canada: Notice #966, Saskatchewan Advantage Grant for Education Savings cancellation</a>, reviewed November 30, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/resp-investing-age-glide-path-canada/">RESP investing by age: what to hold after the grant arrives</a></li>
        <li><a href="/blog/canada-child-benefit-optimization-canada/">Canada Child Benefit and the July income reset</a></li>
        <li><a href="/blog/why-did-my-ccb-change/">Why a Canada Child Benefit payment changed</a></li>
        <li><a href="/blog/gifting-money-to-children-canada/">Gifting money to children, and where an RESP fits</a></li>
        <li><a href="/blog/common-law-taxes-benefits-canada/">Common-law status and the income the brackets use</a></li>
        <li><a href="/blog/canada-government-benefits-guide/">Government benefits guide</a></li>
        <li><a href="/blog/tax-tips-families/">Family tax tips</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The grant is one payment. The child benefit, the workers benefit and the dental plan use the same return.</strong></p>
        <p>The Canadian Government Benefits Guide walks through who qualifies and how to apply for the major federal benefits, including the filing steps that keep family payments moving. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/resp-vs-tfsa-vs-in-trust-account/">Saving for kids: RESP vs TFSA vs an in-trust account</a> &middot; <a href="/blog/resp-withdrawals-eap-canada/">RESP withdrawals: how EAPs and PSE payments work</a> &middot; <a href="/blog/resp-accumulated-income-payment-canada/">RESP accumulated income payments: tax, rules and the RRSP rollover</a></p>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const respGrantsCesgClbCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'family-child',
  slug: 'resp-grants-cesg-clb-canada',
  title: 'RESP Grants Explained: CESG, Canada Learning Bond and Provincial Grants',
  excerpt:
    'CESG pays 20% on the first $2,500 a year, up to $7,200 for life, with a one-year catch-up and a hard stop after age 17. The Canada Learning Bond adds up to $2,000 without a deposit. What B.C. and Quebec still pay.',
  content,
});
