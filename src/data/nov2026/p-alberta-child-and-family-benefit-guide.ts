import { batchFooter, batchPost } from './types';

const D = '2026-12-11';
const HUB = '/category/government-benefits/provincial-programs/';
const AB = 'https://www.alberta.ca/alberta-child-and-family-benefit';
const CRA = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-alberta.html';
const T4114 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4114/canada-child-benefit.html';
const DATES = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html';
const PKG = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/alberta/5009-pc.html';

const disclaimer = `General education, not tax or benefits advice. Maximums, the $2,760 working-income threshold, the 15 percent phase-in, the $28,116 and $47,115 reduction points, and the payment months are from alberta.ca, the Canada Revenue Agency's Alberta page, guide T4114 for July 2026 to June 2027, the CRA payment-dates page and the Alberta page of the 2025 income tax package, read on December 11, 2026. The phase-out percentage above those income points is not printed on those pages, and this article does not estimate it. The illustration family, with family employment income of $6,760 and adjusted family net income of $20,000, is a labelled example. Those two incomes were chosen so the phase-out rate is not required. They are not a median household and they are not your notice. The quarterly figure is this page's division of the example annual total by four. Confirm the notice from the CRA.`;

const content = `<div class="container">

    <div class="hook">
        Alberta's child benefit does not arrive inside the Canada child benefit. <span class="highlight">It is a separate quarterly payment, with a base amount and a working amount, and the July 2026 to June 2027 maximums are printed.</span> Thresholds, the 15 percent phase-in and one worked family are collected in our <a href="${HUB}">provincial programs hub</a>.
    </div>

    <p>For July 2026 to June 2027, the Alberta child and family benefit is a tax-free amount with a base component and a working component, paid in four instalments rather than with the Canada child benefit. Alberta's table lists a two-child maximum of $2,293 base and $1,494 working. The base is reduced once income is over $28,116. The working piece starts once family employment income is over $2,760.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The July 2026 to June 2027 base maximums on <a href="${AB}">alberta.ca</a> run from $1,529 for one child to $3,821 for four or more. The working maximums run from $782 to $2,061. <a href="${T4114}">Guide T4114</a> states a combined ceiling of $5,882, which matches the four-or-more row added together.</li>
            <li>Alberta's page phases the working component in at 15 percent of family employment income over $2,760, until the maximum for that number of children. The percentage that reduces the base above $28,116, or the working component above $47,115, is not printed on the Alberta or CRA pages read for this article.</li>
            <li>No provincial form. The return and a Canada child benefit registration are the application. The <a href="${PKG}">Alberta tax package</a> tells both spouses to file the 2025 return by April 30, 2026 so the quarterly payments are on time, and it says the annual amount is divided into four deposits that are not the Canada child benefit.</li>
            <li>Assured Income for the Severely Handicapped, Income Support and the Alberta child care subsidy do not block this benefit, and Alberta's page says receiving it does not reduce those programs.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who qualifies</a></li>
            <li><a href="#maximums">July 2026 to June 2027 maximums</a></li>
            <li><a href="#phase">Phase-in and phase-out</a></li>
            <li><a href="#example">One family's figures</a></li>
            <li><a href="#paid">When it is paid</a></li>
            <li><a href="#apply">How you get it</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who qualifies for the Alberta child and family benefit?</h2>
    <p>A parent of one or more children under 18, resident in Alberta, who files a return and meets the income test. <a href="${AB}">alberta.ca</a> lists those four conditions. The payment is not taxable. The same page says someone on Assured Income for the Severely Handicapped, Income Support or the Alberta child care subsidy can still receive this benefit, and that this benefit does not change what those programs pay. That is a different rule from a needs-tested program that counts every other cheque. How to tell those tests apart, without treating this quarterly payment as social assistance, is the <a href="/blog/provincial-benefits-programs-canada/">provincial benefits map</a>.</p>
    <p>There is no Alberta form. The page says you are considered automatically when you file and you qualify for the Canada child benefit. The <a href="${PKG}">Alberta tax package</a> says the CRA uses Form RC66, the Canada Child Benefits Application, and that you do not need to apply for this benefit on its own. <a href="${T4114}">Guide T4114</a>, for July 2026 to June 2027, lists the Alberta child and family benefit with the other provincial programs and says you do not need to apply to the province. The CRA calculates it from the returns you and your spouse or common-law partner file. A parent who is not yet on the Canada child benefit uses "Apply for child benefits" in My Account or sends Form RC66. Where to sign in is <a href="/blog/cra-my-account-guide/">CRA My Account</a>.</p>
    <p>Watch the income label. Alberta's reduction sentence uses the words "family net income." The CRA Alberta page and guide T4114 use "adjusted family net income." In that guide, family net income is the two partners' net incomes added together, and a child's own net income stays out. Adjusted family net income then removes universal child care benefit income and registered disability savings plan income that was received, and puts back any of those amounts that were repaid. The illustration later picks $20,000 and calls it adjusted family net income in that guide's sense. It is under both reduction points, so the missing phase-out percentage never enters the arithmetic. The federal child benefit has a separate table, which this page leaves alone. The July movement of that federal deposit is <a href="/blog/why-did-my-ccb-change/">why a Canada child benefit payment changes</a>. The federal amounts themselves are <a href="/blog/canada-child-benefit-optimization-canada/">the Canada child benefit guide</a>.</p>
    <p>Residency is counted by the month. A household that arrives becomes eligible the month after it is resident, and a household that leaves may have to send back the money for months spent outside Alberta. The illustration assumes Alberta residence for every month of July 2026 to June 2027.</p>
    <p>Shared custody has no Alberta-only percentage on the provincial page. <a href="${T4114}">Guide T4114</a> pays 50% of the provincial amount that full-time care of that child would have produced, and earlier in the same guide shared custody means the child is with you 40% to 60% of the time. The worked figures later are not a shared-custody split.</p>

    <h2 id="maximums">What are the July 2026 to June 2027 maximums?</h2>
    <p>Alberta publishes family totals. The CRA publishes the same year child by child. <a href="${AB}">alberta.ca</a> says the July 2026 to June 2027 base component and working component are reduced once family net income exceeds $28,116 or $47,115, and it prints the maximums in a table that also shows July 2025 to June 2026. <a href="${CRA}">The CRA's Alberta page</a> and <a href="${T4114}">guide T4114</a> pair the lower point with the base component and the higher point with the working component. This page follows that pairing and does not invent a different one from the word "or" on the Alberta table note.</p>
    <table>
        <caption>Alberta child and family benefit maximums on alberta.ca for the two benefit years in the column headings</caption>
        <thead>
            <tr>
                <th>Children</th>
                <th>Base, July 2025 to June 2026</th>
                <th>Working, July 2025 to June 2026</th>
                <th>Base, July 2026 to June 2027</th>
                <th>Working, July 2026 to June 2027</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>1</td>
                <td>$1,499</td>
                <td>$767</td>
                <td>$1,529</td>
                <td>$782</td>
            </tr>
            <tr>
                <td>2</td>
                <td>$2,248</td>
                <td>$1,465</td>
                <td>$2,293</td>
                <td>$1,494</td>
            </tr>
            <tr>
                <td>3</td>
                <td>$2,997</td>
                <td>$1,883</td>
                <td>$3,057</td>
                <td>$1,920</td>
            </tr>
            <tr>
                <td>4 or more</td>
                <td>$3,746</td>
                <td>$2,021</td>
                <td>$3,821</td>
                <td>$2,061</td>
            </tr>
        </tbody>
    </table>
    <p>The CRA's per-child lines for July 2026 to June 2027 add up to those family totals. Base amounts are $1,529 for the first child and $764 for the second, third and fourth. Working amounts are $782, $712, $426 and $141. First plus second base is $1,529 plus $764, which is $2,293, the two-child base on Alberta's table. First plus second working is $782 plus $712, which is $1,494, the two-child working maximum. Guide T4114 states a combined maximum of $5,882. Adding the four-or-more base of $3,821 to the four-or-more working maximum of $2,061 gives $5,882. That ceiling is the top of the range, for four or more children receiving both components at the maximum. It is not the payment for a one-child family.</p>
    <p>Beside each annual figure the CRA also prints a monthly equivalent, even though the benefit is not paid monthly. Twelve times the first child's base monthly figure of $127.41 is $1,528.92, which is $0.08 under the $1,529 printed beside it. This page does not "correct" the other monthly lines. A notice should be read against the annual amounts and the quarterly payments, not against a monthly deposit this program does not make. British Columbia's child benefit is the one that is added to the monthly Canada child benefit. That schedule is the <a href="/blog/bc-family-benefit-guide/">B.C. family benefit guide</a>.</p>

    <h2 id="phase">How do the base and working components phase in and phase out?</h2>
    <p>The working component phases in at 15%. The phase-out percentage is not published. <a href="${AB}">alberta.ca</a> says the base component is available whether or not the family has employment income. It says families are eligible for the working component if family employment income exceeds $2,760, with the amount growing at 15 percent of every additional dollar over that threshold until the maximum for that family is reached. The CRA's Alberta page says families with working income of more than $2,760 may get the working component, and guide T4114 says families may be eligible for it once family employment income exceeds $2,760. None of those pages prints the percentage that reduces the base once income is past $28,116, or the working component once adjusted family net income is past $47,115. This page does not fill that gap with an older year's rate or a guess. Above those points, the amount is "not published" as a formula you can finish by hand from these pages. Alberta points readers to the CRA's child and family benefits calculator for an estimate.</p>
    <p>Guide T4114 says the working income used for certain provincial benefits includes employment, self-employment, training allowances, taxable scholarships, research grants, and disability payments from the Canada Pension Plan and the Quebec Pension Plan. Alberta's page says "family employment income" and does not, on that page, list those items or a tax line. The example below treats $6,760 as the family employment income Alberta's 15 percent rule uses. It is a chosen total, not a single pay figure, and it is not the same number as adjusted family net income.</p>
    <p>For two children the working maximum is $1,494. Dividing $1,494 by 15 percent gives $9,960 of employment income above $2,760. Adding $2,760 gives $12,720. On this arithmetic, the two-child working component reaches its maximum when family employment income hits $12,720, provided adjusted family net income is not already over $47,115, because that is where the unpublished reduction would start. $12,720 itself is under $28,116, so a family whose threshold income was still at or under $28,116 would not be in the base phase-out either. The province did not print $12,720. It is this page's division.</p>

    <h2 id="example">What does one Alberta family get from the printed rules?</h2>
    <p>This illustration family gets $2,893 for the year, or $723.25 if that annual total is split into four equal payments. The illustration inputs are chosen, not observed: two children, family employment income of $6,760, and adjusted family net income of $20,000. In this illustration both income figures are under $28,116, and $20,000 is under $47,115, so neither unpublished phase-out rate is used. The family is treated as resident in Alberta for the whole benefit year, with no shared custody.</p>
    <p class="did-you-know" data-info-gain>Worked figures for one illustration family, not a notice: two children, family employment income of $6,760 and adjusted family net income of $20,000. Employment income is $4,000 over $2,760. Fifteen percent of $4,000 is $600, under the two-child working maximum of $1,494. The two-child base maximum is $2,293 and is not reduced at this income. The year is $2,293 plus $600, which is $2,893. Divided by four, that is $723.25 a payment.</p>
    <div class="example-box">
        <div class="example-title">Example: two children, employment income $6,760, adjusted family net income $20,000</div>
        <p>The excess over $2,760 is $4,000. Fifteen percent of $4,000 is $600. The two-child working maximum on Alberta's July 2026 to June 2027 table is $1,494, so $600 is still on the way up, not at the cap. The two-child base maximum is $2,293. Because $20,000 is not over $28,116, the base stays at that maximum. Adding $2,293 and $600 gives $2,893 for the year. The Alberta tax package says the annual amount is split into four payments. Dividing $2,893 by four gives $723.25. Alberta's page says a quarterly amount below $10 can be paid less often. $723.25 is not below $10, so that consolidation rule does not apply to this example. A real return can have employment income and adjusted family net income that differ by deductions and by the universal child care benefit and disability-savings amounts in the guide's definition. This example sets the two inputs on purpose so the missing phase-out percentage is never used.</p>
    </div>
    <p>Do not reuse $2,893 for one child, for four children, or for a family over $28,116. One child has a base maximum of $1,529 and a working maximum of $782. Four or more children are the row that, added together, matches the $5,882 combined ceiling in guide T4114. Income over $28,116 or $47,115 needs the phase-out percentage these pages do not print. Where several income tests meet, without borrowing one program's rate for another, is the <a href="/blog/government-benefits-stacking-map-canada/">benefits stacking map</a>.</p>

    <h2 id="paid">When is the Alberta child and family benefit paid?</h2>
    <p>Four times in the benefit year, and not on the Canada child benefit date. <a href="${AB}">alberta.ca</a> says the CRA pays it in August, November, February and May. The <a href="${CRA}">CRA's Alberta page</a> says the payments are separate from the Canada child benefit and are issued in those same four months. <a href="${T4114}">Guide T4114</a> names the quarterly amounts for this booklet as August 2026, November 2026, February 2027 and May 2027. The <a href="${DATES}">payment-dates page</a> prints four 2026 days for this benefit: February 27, 2026, May 27, 2026, August 27, 2026 and November 27, 2026. February 27, 2026 and May 27, 2026 fall before July 2026, so they are not the opening payments of the July 2026 to June 2027 benefit year. August 27, 2026 and November 27, 2026 are the 2026 dates inside that benefit year. The day of the February 2027 and May 2027 payments is not on that page. This article does not invent it. The footnote on the Alberta list says to wait 5 working days from the payment date before contacting the CRA.</p>
    <p>The bank account can still be the Canada child benefit account. Guide T4114 says that if you use direct deposit for the Canada child benefit, provincial payments go to the same account, even when the payment is a separate deposit. The provincial page says the CRA reassesses when the household changes. A larger entitlement produces an extra payment for the difference. A smaller entitlement produces a letter, and the excess has to be returned. The number the page prints for that balance is 1-800-959-2809. The federal dates around these quarters are listed in <a href="/blog/canada-benefit-payment-dates/">Canada benefit payment dates</a>.</p>

    <h2 id="apply">How do you get the benefit?</h2>
    <p>The 2025 return is the application, due April 30, 2026 when you want the quarters to start on schedule. Both spouses file. That timing, and the statement that there is no separate Alberta application, are on the <a href="${PKG}">Alberta tax package</a>, which also says the CRA reads Form RC66. The same package says the year's amount is split into four payments and kept off the Canada child benefit deposit. If the child is not yet registered, Alberta's page points to an online Canada child benefit application, and it mentions free tax clinics for eligible lower-income Albertans without putting a dollar test for the clinic on that page. A return that left off a child or a spouse is corrected through <a href="/blog/change-tax-return-refile-t1-adj/">Change my return, ReFILE or T1-ADJ</a>.</p>
    <p>The Ontario payment people sometimes place next to this one is not a child benefit and uses its own form. That is the <a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit</a>. A B.C. family that moved should not keep using these Alberta maximums. The monthly benefit added to the Canada child benefit in that province is the <a href="/blog/bc-family-benefit-guide/">B.C. family benefit</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the Alberta child and family benefit taxable?</h3>
    <p>No. Alberta's page says the payments are not taxable. The Alberta tax package calls the benefit a non-taxable amount. It is still calculated from the return.</p>
    <h3>Is it paid with the Canada child benefit?</h3>
    <p>No. The CRA's Alberta page says the payments are separate from the Canada child benefit and are issued in August, November, February and May. Guide T4114 names August 2026, November 2026, February 2027 and May 2027 for this booklet. Direct deposit can still use the same bank account as the Canada child benefit.</p>
    <h3>What percentage reduces the benefit above $28,116?</h3>
    <p>Not published on the Alberta page, the CRA's Alberta page or guide T4114. Those pages state that the base is reduced once income passes $28,116 and that the working component is reduced once adjusted family net income passes $47,115. They do print the phase-in: 15 percent of family employment income over $2,760, until the maximum. The worked example stays under both reduction points so it does not need the missing rate.</p>
    <h3>Does Assured Income for the Severely Handicapped cancel it?</h3>
    <p>No. Alberta's page says you can receive this benefit if you receive Assured Income for the Severely Handicapped, Income Support or the Alberta child care subsidy, and that this benefit does not affect those payments.</p>
    <h3>What if a quarter is under $10?</h3>
    <p>Alberta's page says an amount below $10 in a quarter could be consolidated and paid less often. The illustration family's $723.25 quarter is above $10, so that rule is not what sets the four payments in the example.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${AB}">Government of Alberta: Alberta child and family benefit</a>, reviewed December 11, 2026</li>
        <li><a href="${CRA}">Canada Revenue Agency: Province of Alberta, Alberta child and family benefit</a>, reviewed December 11, 2026</li>
        <li><a href="${T4114}">Canada Revenue Agency: guide T4114, Canada child benefit and related provincial programs, July 2026 to June 2027</a>, reviewed December 11, 2026</li>
        <li><a href="${DATES}">Canada Revenue Agency: payment dates for CRA-administered benefits and credits</a>, reviewed December 11, 2026</li>
        <li><a href="${PKG}">Canada Revenue Agency: Alberta tax information for 2025, including the Alberta child and family benefit</a>, reviewed December 11, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/bc-family-benefit-guide/">B.C. family benefit</a> — the monthly amount that is added to the Canada child benefit.</li>
        <li><a href="/blog/provincial-benefits-programs-canada/">Provincial benefits</a> — how to tell a quarterly child benefit from income support.</li>
        <li><a href="/blog/why-did-my-ccb-change/">Why a Canada child benefit payment changes</a> — the federal July reset this payment does not share.</li>
        <li><a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit</a> — the registration this benefit uses, and a different formula.</li>
        <li><a href="/blog/canada-benefit-payment-dates/">Canada benefit payment dates</a> — the calendar that includes the Alberta quarters.</li>
        <li><a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit</a> — another CRA payment, not a child benefit.</li>
        <li><a href="/blog/government-benefits-stacking-map-canada/">Benefits stacking map</a> — which income test binds when more than one payment is live.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The Alberta payment still starts with a federal return.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, including the Canada child benefit you file for before this quarterly amount is calculated. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/quebec-solidarity-tax-credit/">Quebec solidarity tax credit: who qualifies and how much you get</a> &middot; <a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit: OEPTC, NOEC and the sales tax credit explained</a> &middot; <a href="/blog/bc-family-benefit-guide/">B.C. family benefit: 2026–27 amounts, thresholds and payments</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/alberta-seniors-benefit-guide/">Alberta Seniors Benefit: 2026–27 thresholds and formula</a></li>
        <li><a href="/blog/ontario-guaranteed-annual-income-system-gains/">Ontario GAINS: 2026–27 rates and income limits</a></li>
        <li><a href="/blog/saskatchewan-low-income-tax-credit-guide/">Saskatchewan Low-Income Tax Credit (SLITC)</a></li>
        <li><a href="/blog/nova-scotia-affordable-living-tax-credit-guide/">Nova Scotia Affordable Living Tax Credit (NSALTC)</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const albertaChildAndFamilyBenefitGuidePost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'provincial-programs',
  slug: 'alberta-child-and-family-benefit-guide',
  title: "Alberta Child and Family Benefit: 2026–27 Amounts and How It's Paid",
  excerpt:
    'The Alberta child and family benefit for July 2026 to June 2027: base and working maximums, the 15 percent phase-in over $2,760, the $28,116 and $47,115 thresholds, and the quarterly payment months.',
  content,
});
