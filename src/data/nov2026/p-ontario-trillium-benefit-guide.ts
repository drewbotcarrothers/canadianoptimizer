import { batchFooter, batchPost } from './types';

const D = '2026-12-02';
const HUB = '/category/government-benefits/provincial-programs/';
const ON = 'https://www.ontario.ca/page/ontario-trillium-benefit';
const CRA = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html';
const OTBQA = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-trillium-benefit-questions-answers.html';
const OEQA = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-questions-answers.html';
const SHEETS = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-oeptc-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheets.html';
const SINGLE = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-oeptc-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheet-single-individuals-no-children.html';
const SENIOR = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-oeptc-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheet-single-senior-no-children.html';
const NOEC = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/northern-ontario-energy-credit-questions-answers.html';
const OSTC = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario/ostc-seniors-income-threshold-qa.html';

const disclaimer = `General education, not tax or benefits advice. Maximums, income thresholds, ages and payment rules are from ontario.ca and the Canada Revenue Agency pages for the 2026 Ontario Trillium Benefit, which is the July 2026 to June 2027 benefit year based on the 2025 return, read on December 2, 2026. ontario.ca states the $1,488 energy and property maximum for someone who is 65 or older. The CRA senior calculation sheet that reaches $1,488 is for someone who was 64 or older on December 31, 2025. The renter and the senior homeowner are labelled examples. Their rent, property tax and income are not a typical household and are not your notice. A couple uses the married calculation sheet, which this page does not walk through. The Ontario senior homeowners' property tax grant is a separate amount, with a maximum of $500 for 2010 and later years on the CRA's Ontario page. The senior example assumes the grant is not being received, so the sheet's grant step does not apply. Confirm the notice from the CRA.`;

const content = `<div class="container">

    <div class="hook">
        Ontario combines three credits into one deposit. <span class="highlight">The Ontario Trillium Benefit is the energy and property tax credit, the northern energy credit and the sales tax credit, paid together.</span> The 2026 maximums and the income tests are in our <a href="${HUB}">provincial programs hub</a>.
    </div>

    <p>The Ontario Trillium Benefit combines the energy and property tax credit, the Northern Ontario energy credit and the Ontario sales tax credit. For July 2026 to June 2027, <a href="${ON}">ontario.ca</a> states maximums of $1,307 or $1,488 for energy and property tax, up to $378 a person for the sales tax credit, and up to $189 or $290 for the northern credit. Claim the energy credits on Form ON-BEN with the 2025 return.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The 2026 benefit year runs from July 2026 to June 2027 and is calculated from the 2025 return. File that return, and complete Form ON-BEN for the energy and property credit and the northern credit.</li>
            <li>ontario.ca states an Ontario energy and property tax credit maximum of $1,307 for ages 18 to 64 and $1,488 at 65 or older. The CRA senior sheet that reaches $1,488 is for someone who was 64 or older on December 31, 2025. Those are two published age tests for the same ceiling.</li>
            <li>The sales tax credit for July 2026 to June 2027 is up to $378 for each adult and each child. A single person with no children is reduced by 4% of income over $29,047. A couple or a single parent is reduced by 4% of family income over $36,309.</li>
            <li>If the year's Ontario Trillium Benefit is more than $500 you can choose monthly payments or one payment in June 2027. At $500 or less, the CRA issues one payment, usually in July.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#three">The three credits</a></li>
            <li><a href="#energy">Energy and property tax</a></li>
            <li><a href="#north">Northern Ontario</a></li>
            <li><a href="#sales">Sales tax credit</a></li>
            <li><a href="#examples">A renter and a senior homeowner</a></li>
            <li><a href="#apply">How to apply</a></li>
            <li><a href="#paid">When it is paid</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="three">What is included in the Ontario Trillium Benefit?</h2>
    <p>Three credits, and you need only one of them to receive the benefit. <a href="${ON}">ontario.ca</a> lists the Northern Ontario energy credit, the Ontario energy and property tax credit and the Ontario sales tax credit. The payment is tax-free. The province says the benefit is adjusted each year for inflation using the Ontario Consumer Price Index. The <a href="${CRA}">CRA's Ontario page</a> says the program is legislated and funded by Ontario and administered by the CRA. Your 2026 payments are based on the 2025 income tax and benefit return.</p>
    <p>ontario.ca says the Ontario sales tax credit does not affect GST/HST credit payments. The CRA's Ontario page lists booklet RC4210, Canada Groceries and Essentials Benefit, beside that credit. The two deposits in one month are two programs. How the income tests sit together is the <a href="/blog/government-benefits-stacking-map-canada/">benefits stacking map</a>. The federal credit's own rules are the <a href="/blog/gst-hst-credit-groceries-essentials-benefit/">groceries benefit guide</a>.</p>

    <h2 id="energy">How much is the Ontario energy and property tax credit?</h2>
    <p>ontario.ca states the maximums for the 2026 benefit year, July 2026 to June 2027. You could get up to $1,307 if you are between 18 and 64, up to $1,488 if you are 65 or older, up to $290 if you live on a reserve or in a public long-term care home, and $25 for the time you lived in a designated college, university or private school residence in 2025. The CRA's <a href="${OEQA}">questions and answers</a> split those first two ceilings into components: $1,307 for non-seniors is $290 for the energy component plus $1,017 for the property tax component, and $1,488 for seniors is $290 for energy plus $1,198 for property tax.</p>
    <p>To qualify, ontario.ca says you must be a resident of Ontario on December 31, 2025, and, at some time before June 1, 2027, be 18 or older, be currently or previously married or in a common-law relationship, or be a parent who lives or previously lived with your child. In 2025 you also need one of these: property tax paid for your principal residence, rent where the landlord had to pay property tax, energy costs for a home on a reserve, or an amount paid for accommodation in a public long-term care home. The CRA's eligibility list adds a designated university, college or private school residence in 2025, which is the $25 amount. Eligibility also depends on where you live on the first of each month. ontario.ca's example is a move out of Ontario on November 10: the November payment can still be paid, and later months are not.</p>
    <p>The two sites publish different age tests for those two ceilings. ontario.ca states up to $1,307 if you are between 18 and 64, and up to $1,488 if you are 65 or older. It does not date those ages to December 31, 2025. The CRA's <a href="${SHEETS}">index of 2026 calculation sheets</a> assigns the senior worksheets to someone who was 64 or older on December 31, 2025, and the other worksheets to someone under 64 on that date. The <a href="${SENIOR}">single-senior sheet</a> says to use it if you were 64 or older and single on December 31, 2025, and that is the sheet whose energy and property components add to the $1,488 ceiling. A person who was 64 on December 31, 2025 turns 65 during 2026, so the senior sheet includes someone who is not yet 65 when the July 2026 payment starts. Someone under 64 on December 31, 2025 uses the non-senior sheet, whose components add to $1,307. The questions and answers say that if only one spouse was 64 or older on December 31, 2025, that spouse must apply for both of you. The worked example below follows the CRA sheet, not ontario.ca's undated "65 or older" line.</p>
    <p>The <a href="${SINGLE}">single individual, no children, sheet</a> builds the credit in steps. Occupancy cost is 20% of 2025 Ontario rent, plus 2025 Ontario property tax, plus $25 for a student residence. The energy component is that cost, after the sheet's long-term-care and reserve additions and the student-residence subtraction, or $290 (whichever is less). The property tax component is 10% of occupancy cost, limited to $944 plus $73 and then limited to the occupancy cost. The $944 cap plus $73 is $1,017. With a full energy component, that is the $1,307 non-senior maximum. Income is last: subtract $29,047 from 2025 adjusted family net income, use zero if the difference is negative, take 2%, and subtract it. Divide the annual result by 12.</p>
    <p>The <a href="${SENIOR}">single senior sheet</a> uses the same $290 energy cap. Its property component is 10% of occupancy cost, limited to $581 plus $617 and then limited to occupancy cost. The $581 plus $617 is $1,198. That is the senior property piece in the questions and answers. The income subtraction is $36,309 and the rate is still 2%. If a 2026 Ontario senior homeowners' property tax grant is being received, the sheet says to run a further step that uses the grant amount. The sheet itself does not print a grant maximum. The <a href="${CRA}">CRA's Ontario page</a> states a maximum grant of $500 for 2010 and later years. The senior example below assumes that grant is not being received, so the sheet's grant step does not apply and that $500 is not in the example. The married calculation sheet is a different worksheet, and this page does not walk through it. The CRA's Ontario page says the grant is for someone who, on December 31, 2025, was 64 or older and owned and occupied an Ontario principal residence for which 2025 property tax was paid.</p>
    <p>Rent and property tax go on Form ON-BEN, not as the credit itself. The questions and answers say to enter total rent beside box 61100 and property tax beside box 61120. The 20% is the sheet's step, not a number you write on the form. A designated residence is a tick beside box 61140, and the CRA uses $25 for the property tax component for that part of the year. You do not enter the residence fees as rent. If a private long-term care home, hospital, group home or similar institution paid full municipal and school property taxes and does not break out room and board, the questions and answers say you can claim an amount of up to 75% of the amount you paid, as rent. Social housing that was exempt from property tax is not eligible rent.</p>

    <h2 id="north">Who gets the Northern Ontario energy credit, and how much is it?</h2>
    <p>It is a separate credit for higher home energy costs in the north, paid inside the same Ontario Trillium Benefit. ontario.ca lists the districts: Algoma, Cochrane, Kenora, Manitoulin, Nipissing, Parry Sound, Rainy River, Sudbury, Thunder Bay and Timiskaming. For the 2026 benefit year you must have been a resident of Northern Ontario on December 31, 2025, meet the same kind of age, spouse or parent test before June 1, 2027, and in 2025 have rented or paid property tax, paid home energy on a reserve, or paid for a portion of accommodation in a public long-term care home. Where you live on the first of the month still matters. The province's example is Sudbury on November 1 and London by the end of November: November can be paid, and later months cannot.</p>
    <p>ontario.ca states a maximum of $189 if you are single and $290 for families. The CRA's <a href="${NOEC}">Northern Ontario energy credit questions and answers</a> say the 2026 maximum is $189 for a single individual with no children and $290 for couples and single parents. A single person with no children is reduced by 1% of adjusted net income over $50,833. A family is reduced by 1% of adjusted family net income over $65,356. The questions and answers do not, in that answer, print a rent or property-tax worksheet. The CRA points to the Northern Ontario energy credit calculation sheets for the full calculation. This page does not invent an occupancy percentage the questions and answers do not state. Someone in the north can receive this credit and the energy and property tax credit. The worked examples below are southern Ontario, so the northern credit is zero in them.</p>

    <h2 id="sales">How much is the Ontario sales tax credit?</h2>
    <p>For payments based on the 2025 return, which are the payments from July 2026 to June 2027, the <a href="${CRA}">CRA's Ontario page</a> says the maximum is $378 for each adult and each child. A single individual with no children is reduced by 4% of adjusted net income over $29,047. A single parent, or someone married or in a common-law relationship, is reduced by 4% of adjusted family net income over $36,309. ontario.ca describes the same $378 ceiling, including an additional credit of up to $378 for a spouse or common-law partner and for each dependent child under 19 on the first of the payment month. You do not apply. The CRA uses the return and sends a notice if you are entitled.</p>
    <p>The previous benefit year is a different set of figures, and it is easy to keep using it by accident. For payments based on the 2024 return, July 2025 to June 2026, the same page says the maximum was $371. The single threshold was $28,506 and the family threshold was $35,632. A 2026 payment should be checked against the $378 line, not the $371 line.</p>
    <p>Seniors who receive the credit for a family can have a higher threshold. The <a href="${OSTC}">seniors' income threshold questions and answers</a> say the threshold applies when you or your spouse was 64 or older on December 31 of the tax year, and when that seniors' threshold is higher than the standard one. For payments from the 2025 return, the credit is still up to $378 for each adult and each child, reduced by 4% of adjusted family net income over $37,273. That $37,273 figure is for a senior with a spouse or a qualified dependant. It is not a second threshold for a single senior with no children. The single-person rule on the Ontario page, 4% over $29,047 is the one the example below uses for a senior who lives alone. The questions and answers also say the seniors' threshold applies to the 2021, 2024, 2025 and 2026 benefit years, and that if the non-senior spouse's return is assessed first, the senior becomes the recipient for the family once the senior's return is assessed. Amounts the other spouse already received have to be paid back.</p>

    <h2 id="examples">What do a renter and a senior homeowner get at the same income?</h2>
    <p>The two households below are labelled examples. The rent, the property tax and the income were chosen so the worksheets land on exact cents. They are not medians, and they are not a promise. Both people are single, with no children, living in southern Ontario, so the northern credit is not in the total. Neither lived in a student residence, on a reserve, or in long-term care. The income, $32,001 of adjusted family net income for 2025, is above the single sales-tax threshold and below the single-senior energy-credit threshold, which is why the two credits do not move together.</p>
    <p class="did-you-know" data-info-gain>Labelled example, not a notice: a single renter under 64 who paid $15,000 of rent in 2025, with adjusted family net income of $32,001 gets $603.92 of Ontario energy and property tax credit and $259.84 of Ontario sales tax credit on the 2026 single-person sheets, $863.76 for the year or $71.98 a month. A single senior homeowner, 64 or older on December 31, 2025, who paid $6,000 of property tax and has the same income, and who is not receiving the senior homeowners' grant, gets the $1,488 energy-and-property maximum plus the same $259.84 sales tax credit, $1,747.84 for the year.</p>
    <div class="example-box">
        <div class="example-title">Example: a renter, single, no children, under 64 on December 31, 2025</div>
        <p>Rent paid in 2025 is $15,000. Occupancy cost is 20% of that rent, $3,000. There is no property tax and no student-residence amount. The energy component is the lesser of $3,000 and $290. The energy component is $290. Ten percent of occupancy cost is $300. That amount is under the $944 cap. Adding $73 gives $373. That amount is under the occupancy cost, so the property tax component is $373. The two components add to $663. Income of $32,001 is $2,954 over $29,047. Two percent of $2,954 is $59.08. The annual energy and property tax credit is $663 minus $59.08, which is $603.92.</p>
        <p>The sales tax credit uses the same single-person threshold. Four percent of $2,954 is $118.16. The $378 maximum minus $118.16 is $259.84. There is no northern credit in this example. The Ontario Trillium Benefit for the year is $603.92 plus $259.84, which is $863.76. Divided by 12, that is $71.98 a month. Because $863.76 is more than $500 the monthly payments are the default, and a single June payment is a choice, not the automatic result.</p>
    </div>
    <div class="example-box">
        <div class="example-title">Example: a senior homeowner, single, no children, 64 or older on December 31, 2025</div>
        <p>Property tax paid in 2025 is $6,000. There is no rent. Occupancy cost is $6,000. The energy component is the lesser of $6,000 and $290. The energy component is $290. Ten percent of occupancy cost is $600. The senior sheet uses the lesser of that amount and $581. That lesser amount is $581 and then the sheet adds $617. The sum is $1,198 and it is under the occupancy cost, so the property tax component is $1,198. Energy plus property tax is $1,488. That is the maximum. Income of $32,001 is below $36,309 so the 2% reduction is zero and the annual energy and property tax credit stays $1,488. This example assumes no Ontario senior homeowners' property tax grant, so the sheet's grant step is not applied. The married calculation sheet is not used in this example. Dividing $1,488 by 12 gives $124 a month for this credit alone.</p>
        <p>The sales tax credit does not switch to the seniors' family threshold of $37,273 because that threshold is for a senior with a spouse or a qualified dependant. This person is single with no children, so the credit is still $378 minus 4% of the income over $29,047. That is the same $259.84 as the renter. The year's Ontario Trillium Benefit is $1,488 plus $259.84, which is $1,747.84. Divided by 12, that is $145.6533, which rounds to $145.65 a month to the nearest cent. The CRA sheet says to divide by 12 and does not print a rounding rule. The $145.65 figure is our rounding, not a second published amount. The annual total, $1,747.84, is the figure to compare with a notice.</p>
    </div>
    <p>At this labelled income the renter's energy and property credit is still reduced, because $32,001 is over $29,047 and the senior's is not, because $32,001 is under $36,309. A couple should not reuse the totals. The married sheet is a different worksheet, and a couple's sales tax credit uses $36,309 or $37,273 when the seniors' family threshold applies.</p>

    <h2 id="apply">How do you apply for the Ontario Trillium Benefit?</h2>
    <p>File the 2025 income tax and benefit return, even with no income, and enclose Form ON-BEN, Application for the 2026 Ontario Trillium Benefit and the Ontario Senior Homeowners' Property Tax Grant. ontario.ca says the form is in the Ontario tax package. The CRA calculates the sales tax credit from the return without that form. The energy and property credit and the northern credit require the form. If you are married or in a common-law relationship, ontario.ca says the sales tax credit is paid to the person whose return is assessed first, and the energy credits are paid to the person who applied on Form ON-BEN. The payment is the same no matter who applies, except where the CRA requires the older spouse to be the one who applies.</p>
    <p>If you turn 18 before June 2027, ontario.ca says to file the 2025 return so you can be considered. Its example is a person who turns 18 in November 2026 and files the 2025 return by April 30, 2026. If they qualify, the next scheduled payment after the birthday is the one that starts. The energy-credit questions and answers use a sharper version of the same rule: payments are issued only for months after you turn 18. Missing the form is fixed by adjusting the 2025 return, not by filing a second return. The questions and answers say the request can be made in My Account, or by sending Form T1-ADJ or a signed letter to the tax centre. How to change a return is <a href="/blog/change-tax-return-refile-t1-adj/">Change my return, ReFILE or T1-ADJ</a>, and how to sign in is <a href="/blog/cra-my-account-guide/">CRA My Account</a>.</p>

    <h2 id="paid">When is the Ontario Trillium Benefit paid, and when is it one cheque?</h2>
    <p>The CRA issues the 2026 payments on the 10th of each month, starting in July 2026, if the 2025 return is assessed in time. If the 10th falls on a weekend or a statutory holiday, the payment goes out on the last working day before the 10th. The energy-credit questions and answers name the first date as July 10, 2026, when the return is assessed by June 19, 2026. A return assessed after June 19, 2026, produces a first payment that includes the missed months, within four to eight weeks after the assessment, and then the 10th of each later month. ontario.ca says direct deposit follows the income-tax refund: if the refund is deposited, the benefit is deposited. If it is not, the payments are mailed. The federal calendar that sits beside these dates is <a href="/blog/canada-benefit-payment-dates/">Canada benefit payment dates</a>.</p>
    <p>The lump-sum line on the 2026 pages is $500. It is not a lower figure these pages no longer print. ontario.ca says that if you qualify for more than $500 you choose monthly payments starting in July 2026 or a single payment in June 2027, and the total is the same either way. If the amount is $500 or less, you receive a single payment in July 2026. The CRA's wording is the same threshold with a date: if you chose to wait and the annual amount is over $500 it is paid on June 10, 2027. If it is $500 or less, it is one payment in the first month, usually July. The choice is box 61060 on Form ON-BEN, "Choice for delayed single OTB payment." The questions and answers say you can make this choice only when you initially file the return. If you have not filed the 2025 return yet, the choice has to be on that return by December 31, 2026. If you forgot the choice when you first filed, you will not be able to make the election for this year's payments.</p>
    <p>Very small amounts are rounded by rule, not by the worksheet. If the annual Ontario Trillium Benefit is $2 or less, no payment is issued. If it is above $2 but less than $10 you receive one payment of $10. The single calculation sheet writes the band as $2.00 or less, and from $2.01 to $10.00. ontario.ca says to contact the CRA if you qualify but do not receive a payment by July 24, or by the 24th of a following month. Filing by April 30 is what the province says keeps the payments on time. A late return still pays, later.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>What are the three parts of the Ontario Trillium Benefit?</h3>
    <p>The Ontario energy and property tax credit, the Northern Ontario energy credit and the Ontario sales tax credit. ontario.ca says you need to be eligible for at least one of them. The CRA pays them as one benefit.</p>
    <h3>What is the maximum Ontario energy and property tax credit for 2026?</h3>
    <p>ontario.ca states $1,307 if you are between 18 and 64, and $1,488 if you are 65 or older, for the July 2026 to June 2027 benefit year. The CRA describes those ceilings as $290 of energy plus $1,017 or $1,198 of property tax. A reserve or a public long-term care home is up to $290 and a designated student residence is $25.</p>
    <h3>Do students in residence get the energy and property tax credit?</h3>
    <p>Yes, a specific amount, if the other conditions are met. ontario.ca states $25 for the time you lived in a designated college, university or private school residence in 2025. The calculation sheet says to tick box 61140 and not to enter the residence fees as rent. The CRA uses $25 for that part of the year.</p>
    <h3>What income reduces the Ontario sales tax credit?</h3>
    <p>For July 2026 to June 2027, 4% of adjusted net income over $29,047 if you are single with no children, and 4% of adjusted family net income over $36,309 if you are a single parent or a couple. A senior claiming for a family can use $37,273 instead, when the seniors' threshold applies. The maximum before that reduction is $378 for each adult and each child.</p>
    <h3>Is the Ontario Trillium Benefit paid monthly or once a year?</h3>
    <p>Monthly on the 10th, starting in July 2026, when the annual amount is more than $500 and you did not choose to wait. When the annual amount is over $500 you may choose one payment on June 10, 2027. At $500 or less, the payment is a single amount in the first month, usually July. The line the 2026 pages print for that choice is $500.</p>
    <h3>Does the Northern Ontario energy credit have an income test?</h3>
    <p>Yes. The CRA states a 2026 maximum of $189 for a single person with no children, reduced by 1% of adjusted net income over $50,833 and $290 for couples and single parents, reduced by 1% of adjusted family net income over $65,356. You also had to live in Northern Ontario on December 31, 2025.</p>
    <h3>What if you forgot Form ON-BEN?</h3>
    <p>You can still apply for the 2026 credits by asking the CRA to adjust the 2025 return. Do not file a second 2025 return. The questions and answers say to use My Account. The sales tax credit does not use Form ON-BEN. The energy credits do.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ON}">Government of Ontario: Ontario Trillium Benefit</a>, reviewed December 2, 2026</li>
        <li><a href="${CRA}">Canada Revenue Agency: Province of Ontario, including the Ontario Trillium Benefit and the Ontario sales tax credit</a>, reviewed December 2, 2026</li>
        <li><a href="${OTBQA}">Canada Revenue Agency: Ontario Trillium Benefit questions and answers</a>, reviewed December 2, 2026</li>
        <li><a href="${OEQA}">Canada Revenue Agency: Ontario energy and property tax credit questions and answers</a>, reviewed December 2, 2026</li>
        <li><a href="${SHEETS}">Canada Revenue Agency: 2026 Ontario energy and property tax credit calculation sheets</a>, reviewed December 2, 2026</li>
        <li><a href="${SINGLE}">Canada Revenue Agency: 2026 OEPTC calculation sheet, single individuals with no children</a>, reviewed December 2, 2026</li>
        <li><a href="${SENIOR}">Canada Revenue Agency: 2026 OEPTC calculation sheet, single seniors with no children</a>, reviewed December 2, 2026</li>
        <li><a href="${NOEC}">Canada Revenue Agency: Northern Ontario energy credit questions and answers</a>, reviewed December 2, 2026</li>
        <li><a href="${OSTC}">Canada Revenue Agency: Ontario sales tax credit, seniors' income threshold questions and answers</a>, reviewed December 2, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/provincial-benefits-programs-canada/">Provincial benefits</a> — how to tell a provincial test from a federal one.</li>
        <li><a href="/blog/canada-benefit-payment-dates/">Canada benefit payment dates</a> — the federal calendar beside the 10th of the month.</li>
        <li><a href="/blog/gst-hst-credit-groceries-essentials-benefit/">Canada Groceries and Essentials Benefit</a> — the federal credit the Ontario sales tax credit does not change.</li>
        <li><a href="/blog/government-benefits-stacking-map-canada/">Benefits stacking map</a> — which income test binds when more than one payment is live.</li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account</a> — where the notice and a missed ON-BEN are handled.</li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a tax return</a> — the path for a forgotten form.</li>
        <li><a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit</a> — the other CRA payment that also requires the return.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The Ontario payment still starts with a federal return.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, including the credits that share a return with the Ontario Trillium Benefit. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/bc-family-benefit-guide/">B.C. family benefit: 2026–27 amounts, thresholds and payments</a> &middot; <a href="/blog/alberta-child-and-family-benefit-guide/">Alberta child and family benefit: amounts and how it is paid</a> &middot; <a href="/blog/quebec-solidarity-tax-credit/">Quebec solidarity tax credit: who qualifies and how much you get</a> &middot; <a href="/blog/provincial-benefits-programs-canada/">Provincial benefits: a map of tests, not a directory</a> &middot; <a href="/blog/canada-benefit-payment-dates/">Canada benefit payment dates</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/ontario-guaranteed-annual-income-system-gains/">Ontario GAINS: 2026–27 rates and income limits</a></li>
        <li><a href="/blog/bc-senior-supplement-guide/">BC Senior's Supplement: 2026 rates and eligibility</a></li>
        <li><a href="/blog/alberta-seniors-benefit-guide/">Alberta Seniors Benefit: 2026–27 thresholds and formula</a></li>
        <li><a href="/blog/saskatchewan-low-income-tax-credit-guide/">Saskatchewan Low-Income Tax Credit (SLITC)</a></li>
        <li><a href="/blog/nova-scotia-affordable-living-tax-credit-guide/">Nova Scotia Affordable Living Tax Credit (NSALTC)</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const ontarioTrilliumBenefitGuidePost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'provincial-programs',
  slug: 'ontario-trillium-benefit-guide',
  title: 'Ontario Trillium Benefit: OEPTC, NOEC and Sales Tax Credit Explained',
  excerpt:
    'The 2026 Ontario Trillium Benefit combines the energy and property tax credit, the Northern Ontario energy credit and the sales tax credit. Maximums, income tests, ON-BEN and the $500 payment rule.',
  content,
});
