import { batchFooter, batchPost } from './types';

const D = '2026-12-11';
const HUB = '/category/government-benefits/provincial-programs/';
const BC = 'https://www2.gov.bc.ca/gov/content/family-social-supports/affordability/family-benefit';
const CRA = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-british-columbia.html';
const T4114 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4114/canada-child-benefit.html';
const DATES = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html';
const PKG = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/british-columbia/5010-pc.html';

const disclaimer = `General education, not tax or benefits advice. Maximums, floors, the 4 percent reduction, the single-parent supplement and the payment dates are from the Government of British Columbia B.C. family benefit page, the Canada Revenue Agency's British Columbia page, guide T4114 for July 2026 to June 2027, the CRA payment-dates page and the British Columbia page of the 2025 income tax package, read on December 11, 2026. The two-child household with 2025 adjusted family net income of $40,076 is a labelled example. That income was chosen so the arithmetic lands on exact cents. It is not a median family and it is not your notice. The income where the two-child floor starts to bind, and the income where that benefit reaches zero, are this page's arithmetic from the printed maximums, floors and 4 percent rate. The province did not print those two incomes. Twelve times a CRA monthly figure can sit a few cents away from the annual figure on the provincial page. The CRA notice is the amount that will be paid.`;

const content = `<div class="container">

    <div class="hook">
        The B.C. family benefit does not show up as its own deposit. <span class="highlight">It is added to the Canada child benefit, and the July 2026 to June 2027 amounts are already printed.</span> Who qualifies, how the 4 percent reduction works, and a worked two-child example sit with the other provincial tests in our <a href="${HUB}">provincial programs hub</a>.
    </div>

    <p>For July 2026 to June 2027, the B.C. family benefit is a tax-free amount paid with the Canada child benefit. The province's page states a maximum of $1,750 for the first child, $1,100 for the second and $900 for each additional child when 2025 adjusted family net income is under $30,176. Income above that is reduced by 4%, with a floor until $96,562.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The benefit year July 2026 to June 2027 uses the 2025 return. <a href="${BC}">gov.bc.ca</a> states the maximum when adjusted family net income is under $30,176, a reduced amount that does not fall below a per-child floor between $30,176 and $96,562, and a further 4 percent cut above $96,562.</li>
            <li>A single parent can receive an extra amount of up to $500 a year. The <a href="${CRA}">CRA's British Columbia page</a> prints that supplement as $41.66 a month on the first child. The pages do not print a separate floor just for the supplement.</li>
            <li>You do not need to apply to the province. File the return, and be registered for the Canada child benefit. The <a href="${PKG}">British Columbia tax package</a> says to file the 2025 return by April 30, 2026 if you want payments on time.</li>
            <li>A new children and youth disability supplement is announced for July 2027. The provincial page does not print a dollar amount for it.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who qualifies</a></li>
            <li><a href="#maximum">July 2026 to June 2027 maximums</a></li>
            <li><a href="#reduce">How income reduces it</a></li>
            <li><a href="#example">A two-child example</a></li>
            <li><a href="#single">Single parents</a></li>
            <li><a href="#paid">When it is paid</a></li>
            <li><a href="#apply">How to get it</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who can get the B.C. family benefit?</h2>
    <p>Families with a child under 18, living in B.C., who are on the Canada child benefit file and have filed a return. <a href="${BC}">gov.bc.ca</a> says the benefit is a tax-free monthly payment for families with children under 18, administered by the Canada Revenue Agency for the province. Each month it is paid together with the Canada child benefit. The <a href="${CRA}">CRA's British Columbia page</a> uses the same description: a tax-free monthly payment to families with children under 18, combined with the Canada child benefit into one monthly payment, and fully funded by the province.</p>
    <p>There is no separate B.C. application. The provincial page says that if the child is already registered for the Canada child benefit, the child is registered for this benefit and no further action is required. If the child is not registered, you apply for the Canada child benefit, and the CRA uses that registration. <a href="${T4114}">Guide T4114</a>, written for July 2026 to June 2027, lists the B.C. family benefit among the provincial programs the CRA administers and says you do not need to apply to the province. The guide says the CRA uses the Canada child benefit application and then calculates the provincial amount from the tax returns you and your spouse or common-law partner file.</p>
    <p>Both adults file. The provincial page says you and your spouse or common-law partner must file a T1 return, and the amount comes from those returns. <a href="${T4114}">Guide T4114</a> defines family net income as your net income plus your spouse's or common-law partner's net income, excluding a child's net income. Adjusted family net income subtracts universal child care benefit and registered disability savings plan income received, and adds those amounts if they were repaid. This page uses that definition and does not reprint the federal Canada child benefit table. A July change that is not this provincial formula is <a href="/blog/why-did-my-ccb-change/">why a Canada child benefit payment changes</a>. The federal test itself is <a href="/blog/canada-child-benefit-optimization-canada/">the Canada child benefit guide</a>.</p>
    <p>Shared custody pays half of that child's amount, not a second full benefit. The provincial page says you receive half of what full custody of that child would have paid. Guide T4114 treats shared custody as the child living with you 40% to 60% of the time, and it says you then get 50% of the provincial payment you would have received if the child lived with you all of the time. A child who lives with you every second weekend, which the guide calls less than 40% of the time, does not make you eligible for the child and family benefits for that child. Each parent's amount uses that parent's own adjusted family net income.</p>
    <p>A move is a CRA update, not a new formula. The provincial page says a move into B.C. is picked up once you update the CRA, and a move out should be reported so an overpayment does not build up. The page also says the province will not text you about this benefit. Payment questions go to the CRA at 1-800-387-1193, the number the provincial page prints.</p>

    <h2 id="maximum">What is the maximum for July 2026 to June 2027?</h2>
    <p>On the provincial page, $1,750 for the first child, $1,100 for the second and $900 for each child after that, if 2025 adjusted family net income is under $30,176. Those are annual figures. The page says the monthly amount is the annual amount divided by 12. The same maximums are printed again in <a href="${T4114}">guide T4114</a> for the July 2026 to June 2027 booklet: $1,750, $1,100 and $900. The CRA's British Columbia page prints the same period as monthly amounts instead: $145.83 for the first child, $91.66 for the second and $75 for each additional child.</p>
    <p>Those two presentations are a few cents apart on the first child. Twelve times $145.83 is $1,749.96, which is $0.04 under the $1,750 annual maximum on the provincial page. This page's worked example uses the annual dollars from gov.bc.ca and divides by 12 at the end. It does not replace those annual dollars with the CRA's monthly line. The notice from the CRA is the payment. A reader comparing a notice to the provincial page should expect a possible cent gap of that kind, not a second benefit.</p>
    <table>
        <caption>B.C. family benefit parameters for July 2026 to June 2027</caption>
        <thead>
            <tr>
                <th>Child</th>
                <th>Annual maximum if 2025 income is under $30,176</th>
                <th>Annual floor while income is from $30,176 to $96,562</th>
                <th>CRA monthly maximum</th>
                <th>CRA monthly floor</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>First</td>
                <td>$1,750 on gov.bc.ca and in guide T4114</td>
                <td>$775</td>
                <td>$145.83</td>
                <td>$64.58</td>
            </tr>
            <tr>
                <td>Second</td>
                <td>$1,100</td>
                <td>$750</td>
                <td>$91.66</td>
                <td>$62.50</td>
            </tr>
            <tr>
                <td>Each additional</td>
                <td>$900</td>
                <td>$725</td>
                <td>$75</td>
                <td>$60.41</td>
            </tr>
        </tbody>
    </table>
    <p>The previous benefit year used the same child maximums and lower thresholds. For July 2025 to June 2026, <a href="${BC}">gov.bc.ca</a> states the same $1,750, $1,100 and $900 maximums, and the same $775, $750 and $725 floors, but the 2024-income bands are under $29,526 for the maximum, between $29,526 and $94,483 for the floor, and above $94,483 for the final 4 percent reduction. A payment in the July 2026 to June 2027 benefit year should be checked against $30,176 and $96,562, not against the July 2025 to June 2026 bands of $29,526 and $94,483. The page also prints a higher set of maximums for July 2024 to June 2025 because that year included a bonus, and it says the amounts return to the usual levels for the July 2025 to June 2026 benefit period. This article does not reprint the bonus figures or the older years on that page.</p>
    <p>One announced change has no dollar figure yet. The provincial page says that starting in July 2027 a children and youth disability supplement will be paid with this benefit for a child under 18 who has a severe and prolonged impairment in physical or mental functions. It does not print the amount. Until that amount is printed, it is not published. The federal supplement that already exists, and that is not this future B.C. amount, is the <a href="/blog/child-disability-benefit-canada/">child disability benefit</a>.</p>

    <h2 id="reduce">How does income reduce the B.C. family benefit?</h2>
    <p>One 4 percent reduction off the family's total, then a floor, then a second 4 percent reduction above $96,562. <a href="${BC}">gov.bc.ca</a> says the annual benefit is the total maximum allowed for each child, reduced by 4 percent of the amount by which adjusted family net income exceeds the threshold. The threshold table for the 2025 base year names $30,176 as the income under which the maximum is paid. The <a href="${CRA}">CRA's British Columbia page</a> says that if adjusted family net income is more than $30,176 but less than $96,562, the benefit is reduced by 4% of the portion over $30,176. The same CRA page says that between $30,176 and $96,562 the benefit is not less than $64.58 a month for the first child, $62.50 for the second and $60.41 for each additional child. Those monthly floors are the CRA's version of the annual floors on the provincial page: $775, $750 and $725.</p>
    <p>At exactly $30,176 the descriptions meet. The provincial page reserves the untouched maximum for income under $30,176 and puts $30,176 inside the middle band. The CRA page starts the 4% sentence at income more than $30,176. Four percent of zero is zero, so both pay the maximum at that point. The example below uses $40,076, inside the reduced-with-floor band on both pages. Above $96,562 the floor itself falls. The provincial page reduces the floor amounts by 4 percent of income over $96,562 until they reach zero. The CRA page says that from $96,562 upward the remaining benefit is reduced by 4% of income over $96,562. At exactly $96,562 that second cut is 4 percent of zero.</p>
    <p>The 4 percent applies once to the family total, not once per child. The provincial calculation sentence says the total maximum for the children is reduced by 4 percent of the income over the threshold. The CRA sentence says the benefit is reduced by 4%. Applying 4 percent separately to each child would be a different, steeper rule, and it is not the sentence either page prints. A family with more children has a larger maximum and a larger floor, so the same 4 percent takes longer to reach the floor and longer to reach zero. This page does the arithmetic for two children only.</p>
    <p>For two children, and not a single parent, the pieces are $1,750 plus $1,100, which is $2,850 at the maximum, and $775 plus $750, which is $1,525 at the floor. The gap between those totals is $1,325. Dividing $1,325 by 4 percent gives $33,125 of income above $30,176. Adding that span to $30,176 gives $63,301. On this arithmetic, a two-child family that is not a single-parent family reaches the floor at $63,301 of 2025 adjusted family net income and stays on the $1,525 floor until $96,562. Neither page prints $63,301. It is this page's division, not a published cut-off. From $96,562, the $1,525 floor declines by 4 percent of income over $96,562. Dividing $1,525 by 4 percent gives $38,125. Adding that to $96,562 gives $134,687, which is where this arithmetic reaches zero for two children. The province did not print $134,687 either. A one-child family, a three-child family, or a single parent has a different maximum and a different floor, so both of those derived incomes move.</p>

    <h2 id="example">What does the two-child example get at $40,076?</h2>
    <p>At that labelled example income, the annual benefit is $2,454, which is $204.50 a month. The example household is two adults and two children, not a single-parent family, resident in B.C. for the whole July 2026 to June 2027 period, with 2025 adjusted family net income of $40,076. The income was picked so that 4 percent of the excess is an amount of dollars and cents that divides by 12 without a remainder. It is not a survey average.</p>
    <p class="did-you-know" data-info-gain>Labelled example, not a notice: two children, not a single parent, 2025 adjusted family net income of $40,076. The July 2026 to June 2027 maximum on the B.C. page is $1,750 plus $1,100, which is $2,850. Income is $9,900 over $30,176. Four percent of $9,900 is $396. The annual benefit is $2,850 minus $396, which is $2,454, or $204.50 a month. That result sits above the $1,525 floor, so the floor does not change it.</p>
    <div class="example-box">
        <div class="example-title">Example: two children, not a single parent, 2025 adjusted family net income of $40,076</div>
        <p>Step by step, $1,750 plus $1,100 is $2,850. The $9,900 excess over $30,176, times 4 percent, is $396. Subtracting leaves $2,454. The floor, $775 plus $750, is $1,525, and $2,454 is above it, so the floor does not replace the result. Dividing by 12 gives $204.50. The example has no single-parent supplement and no shared-custody split. Half of a child's portion would apply only if custody of that child were shared, which this household is not.</p>
    </div>
    <p>That $2,454 figure is only for this benefit year, this family shape and this income. The prior year's first threshold was $29,526, and a single parent has a different maximum because of the supplement. The federal Canada child benefit is a different formula, and this page does not calculate it. How a provincial test sits beside a federal one is the <a href="/blog/provincial-benefits-programs-canada/">provincial benefits map</a> and the <a href="/blog/government-benefits-stacking-map-canada/">benefits stacking map</a>.</p>

    <h2 id="single">What is the single-parent supplement?</h2>
    <p>Up to $500 a year for the family, on top of the per-child amounts, if you are receiving the benefit that month and you are not living with a spouse or common-law partner. <a href="${BC}">gov.bc.ca</a> calls it an annual supplement of up to $500 per family. The test is applied at the beginning of the month. If adjusted family net income is more than $30,176, the page says the supplement is reduced as part of the overall calculation, not as a second percentage of its own. <a href="${T4114}">Guide T4114</a> states the same supplement as an additional annual amount of up to $500 for single-parent families. The <a href="${CRA}">CRA's British Columbia page</a> prints $41.66 per month for the first child in a single-parent family, listed with the other monthly amounts rather than instead of the $145.83 first-child line.</p>
    <p>Twelve times $41.66 is $499.92, which is $0.08 under the $500 annual figure. A one-child single parent at the maximum is $1,750 plus $500, which is $2,250, on the annual figures. Twelve times the sum of the CRA's $145.83 and $41.66 is $2,249.88, which is $0.12 under $2,250. Those three cent gaps are this page's multiplication. They are not extra benefits and they are not errors to "correct" on a notice. The pages do not print a single-parent floor separate from the per-child floors of $775, $750 and $725. This page therefore does not invent one, and the worked example leaves the supplement out so the floor arithmetic stays on figures both sites print as floors.</p>

    <h2 id="paid">When is the B.C. family benefit paid?</h2>
    <p>With the Canada child benefit, on the dates the CRA prints for that benefit, not on a separate B.C. calendar. <a href="${BC}">gov.bc.ca</a> says the payment is combined with the Canada child benefit each month. The <a href="${DATES}">CRA payment-dates page</a> says the Canada child benefit list includes related provincial and territorial programs. For 2026 that page prints July 20, 2026, August 20, 2026, September 18, 2026, October 20, 2026, November 20, 2026 and December 11, 2026. Those six dates fall inside the July 2026 to June 2027 benefit year. The page's earlier 2026 dates, from January 20, 2026 through June 19, 2026, belong to the previous benefit year. The page does not list January through June 2027. This article does not guess those later dates. If a payment has not arrived, the page's footnote for the Canada child benefit says to wait 5 working days from the payment date before contacting the CRA.</p>
    <p>Direct deposit follows the Canada child benefit. Guide T4114 says that if that benefit is deposited, the provincial amount goes to the same account. Tell the CRA if you move, if your marital status changes, if the number of children in your care changes, or if a payment was issued for someone who has died. An overpayment has to be repaid. The wider federal calendar is <a href="/blog/canada-benefit-payment-dates/">Canada benefit payment dates</a>.</p>

    <h2 id="apply">How do you apply and keep the payments?</h2>
    <p>File the 2025 return, and make sure the Canada child benefit application exists. You do not send a B.C. form. The <a href="${PKG}">British Columbia tax package</a> says you and your spouse or common-law partner need to file the 2025 return by April 30, 2026 to get payments on time, and that the CRA uses Form RC66, the Canada Child Benefits Application, to decide entitlement. It also says you do not need to apply for the B.C. family benefit itself. <a href="${T4114}">Guide T4114</a> says a parent can apply for the Canada child benefit with "Apply for child benefits" in My Account, or by sending Form RC66. A mother of a newborn can use the Automated Benefits Application. Someone who became a resident of Canada in the last 2 years, became a citizen in the last 12 months, or is a permanent resident, protected person or temporary resident in the situations the guide lists also completes Form RC66SCH. Signing in to see the notice is <a href="/blog/cra-my-account-guide/">CRA My Account</a>.</p>
    <p>The provincial page says the benefit is legislated in section 13.092 of the Income Tax Act of British Columbia. The <a href="${CRA}">CRA's British Columbia page</a> gives the province's tax-policy line as 1-877-387-3332 or ITBTaxQuestions@gov.bc.ca. That number is not on the provincial page read today. Payment questions stay with the CRA. A missed or wrong return is fixed by changing that return, which is <a href="/blog/change-tax-return-refile-t1-adj/">Change my return, ReFILE or T1-ADJ</a>. The Ontario credit that people sometimes confuse with a child benefit, because it is also paid by the CRA, is a different program with its own form: the <a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit</a>. Alberta's child benefit is quarterly and is not added to the Canada child benefit payment. That payment is the <a href="/blog/alberta-child-and-family-benefit-guide/">Alberta child and family benefit</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the B.C. family benefit taxable?</h3>
    <p>No. The provincial page and the CRA's British Columbia page both call it tax-free. Guide T4114 calls it a non-taxable amount. It is paid with the Canada child benefit, which does not make it employment income.</p>
    <h3>Do you apply to the B.C. government?</h3>
    <p>No. You file a return and you are registered for the Canada child benefit. Guide T4114 says you do not need to apply to the province for this program. The British Columbia tax package says the CRA uses Form RC66.</p>
    <h3>What if income is exactly $30,176 or exactly $96,562?</h3>
    <p>The maximum still applies at $30,176, because 4 percent of zero is zero, even though the provincial page describes income under $30,176 as the maximum band and the CRA starts its 4% sentence at income more than $30,176. At $96,562 the second reduction is also 4 percent of zero. The worked example uses $40,076, which is inside the reduced-with-floor band on both pages.</p>
    <h3>Does the payment stop in the month a child turns 18?</h3>
    <p>The pages read for this article say the benefit is for a child under 18. They do not print the exact month a payment stops when a child reaches that age. That timing is not published on those pages. Tell the CRA when the number of children in your care changes, which is the instruction the provincial page does print.</p>
    <h3>What is the July 2027 disability supplement worth?</h3>
    <p>Not published. The provincial page says a children and youth disability supplement starts in July 2027 for a child under 18 with a severe and prolonged impairment. It does not print a dollar amount. This page does not estimate one.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${BC}">Government of British Columbia: B.C. family benefit</a>, reviewed December 11, 2026</li>
        <li><a href="${CRA}">Canada Revenue Agency: Province of British Columbia, BC family benefit</a>, reviewed December 11, 2026</li>
        <li><a href="${T4114}">Canada Revenue Agency: guide T4114, Canada child benefit and related provincial programs, July 2026 to June 2027</a>, reviewed December 11, 2026</li>
        <li><a href="${DATES}">Canada Revenue Agency: payment dates for CRA-administered benefits and credits</a>, reviewed December 11, 2026</li>
        <li><a href="${PKG}">Canada Revenue Agency: British Columbia tax information for 2025, including the BC family benefit</a>, reviewed December 11, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/provincial-benefits-programs-canada/">Provincial benefits</a> — how to tell a provincial test from a federal one.</li>
        <li><a href="/blog/alberta-child-and-family-benefit-guide/">Alberta child and family benefit</a> — the quarterly benefit that is not folded into the Canada child benefit.</li>
        <li><a href="/blog/why-did-my-ccb-change/">Why a Canada child benefit payment changes</a> — the July reset this provincial amount rides on.</li>
        <li><a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit</a> — the federal payment this page does not recalculate.</li>
        <li><a href="/blog/child-disability-benefit-canada/">Child disability benefit</a> — the federal supplement, not the July 2027 B.C. amount that has no printed figure yet.</li>
        <li><a href="/blog/canada-benefit-payment-dates/">Canada benefit payment dates</a> — the wider calendar beside the Canada child benefit dates.</li>
        <li><a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit</a> — a different CRA payment, with its own form.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The B.C. amount still starts with a federal return.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, including the Canada child benefit this payment is added to. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/quebec-solidarity-tax-credit/">Quebec solidarity tax credit: who qualifies and how much you get</a> &middot; <a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit: OEPTC, NOEC and the sales tax credit explained</a> &middot; <a href="/blog/alberta-child-and-family-benefit-guide/">Alberta child and family benefit: amounts and how it is paid</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/ontario-guaranteed-annual-income-system-gains/">Ontario GAINS: 2026–27 rates and income limits</a></li>
        <li><a href="/blog/bc-senior-supplement-guide/">BC Senior's Supplement: 2026 rates and eligibility</a></li>
        <li><a href="/blog/saskatchewan-low-income-tax-credit-guide/">Saskatchewan Low-Income Tax Credit (SLITC)</a></li>
        <li><a href="/blog/nova-scotia-affordable-living-tax-credit-guide/">Nova Scotia Affordable Living Tax Credit (NSALTC)</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const bcFamilyBenefitGuidePost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'provincial-programs',
  slug: 'bc-family-benefit-guide',
  title: 'BC Family Benefit: 2026–27 Amounts, Income Thresholds and Payments',
  excerpt:
    'The B.C. family benefit for July 2026 to June 2027: maximums per child, the $30,176 and $96,562 thresholds, the 4 percent reduction, the single-parent supplement, and how it is paid with the Canada child benefit.',
  content,
});
