import { batchFooter, batchPost } from './types';

const D = '2026-12-13';
const HUB = '/category/government-benefits/credits-low-income/';
const NEW = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/newcomers-canada-immigrants.html';
const T4114 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4114/canada-child-benefit.html';
const RC4210 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4210/canada-groceries-essentials-benefit.html';
const CGEB = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html';
const CDCP = 'https://www.canada.ca/en/services/benefits/dental/dental-care-plan/qualify.html';
const OAS = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html';
const CPP = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/eligibility.html';
const OHIP = 'https://www.ontario.ca/page/apply-ohip-and-get-health-card';
const MSP = 'https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/eligibility-and-enrolment/how-to-enrol';

const disclaimer = `General education, not tax, immigration or benefits advice. Benefit amounts, ages, residence tests and forms are from Canada.ca, the CRA, ontario.ca and the Government of British Columbia, read on December 13, 2026. The Canada child benefit and Canada Groceries and Essentials Benefit figures named for a payment period are the July 2026 to June 2027 figures in booklet T4114 and guide RC4210. The newcomers overview page still prints earlier Canada child benefit maximums, and this page says so. The Old Age Security income ceilings are printed on the eligibility page without a tax year beside them in the text read today. Nothing here is a calculation of your notice. The checklist is a map of official forms, not an application.`;

const content = `<div class="container">

    <div class="hook">
        A newcomer does not wait for a first paycheque to ask about benefits. <span class="highlight">Several federal payments can start before the first tax return, if you are a resident for tax purposes and you use the right form.</span> The programs that work that way are in the <a href="${HUB}">credits and low-income benefits hub</a>.
    </div>

    <p>In the first year, a newcomer who is a tax resident can apply for the Canada child benefit and the Canada Groceries and Essentials Benefit before filing a return, on Form RC66 or Form RC151. The CRA pays those benefits to a social insurance number, or a temporary tax number if Service Canada cannot issue a SIN. Provincial health coverage is a separate application, and the wait differs by province.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Residency for tax purposes is the gate for benefit payments. Immigration status is a second test for some of them. A temporary resident's Canada child benefit can start in the 19th month in Canada, with a valid permit.</li>
            <li>One application per household. Form RC66, with the status-and-income schedule the CRA lists as RC66SCH, is the path when you are eligible for the Canada child benefit. Form RC151 is the groceries-benefit application when that child-benefit path is not the one you use.</li>
            <li>For July 2026 to June 2027, booklet T4114 prints a Canada child benefit of up to $8,157 a year for a child under 6 and up to $6,883 for a child aged 6 to 17. Guide RC4210 prints a groceries benefit of up to $679 if you are single, $890 if you are married or common-law, and $234 for each child under 19.</li>
            <li>Old Age Security is not a first-year payment for most people. The pension page requires age 65 and at least 10 years of residence in Canada after age 18 if you live in Canada. The Canada Pension Plan retirement pension requires age 60 and at least one valid contribution, not a decade of residence.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#resident">Resident, and which status counts</a></li>
            <li><a href="#sin">The social insurance number</a></li>
            <li><a href="#forms">Which form to send</a></li>
            <li><a href="#amounts">What the current benefit year pays</a></li>
            <li><a href="#file">The first tax return</a></li>
            <li><a href="#health">Provincial health coverage</a></li>
            <li><a href="#later">CPP, OAS and dental care</a></li>
            <li><a href="#checklist">A first-year checklist</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="resident">Who counts as a newcomer for these benefits?</h2>
    <p>A resident of Canada for income tax purposes. <a href="${NEW}">The CRA's newcomers page</a> separates that from immigration status. Immigration status is whether you may live, work or study here, and for how long. It does not, by itself, set your tax obligations. Benefit and credit payments, including related provincial and territorial payments, require residency for income tax purposes. Some payments also require a valid immigration status.</p>
    <p>The page describes three statuses a newcomer may hold. A permanent resident includes someone with a permanent resident card or with confirmation of permanent residence. A protected person has been granted that status by Immigration, Refugees and Citizenship Canada or by the Immigration and Refugee Board. A temporary resident holds a study permit, a work permit, a visitor record or a temporary resident permit, or keeps temporary resident status by applying to extend a permit before it expires. Refugee claimants may be residents for tax purposes, the page says, but they do not hold a valid immigration status permit until the claim is approved.</p>
    <p>The timing example the page gives is specific. A temporary resident can start receiving the Canada child benefit in the 19th month they have lived in Canada, if they hold a valid permit and meet the other eligibility rules. Send the CRA the new temporary resident permit that Immigration, Refugees and Citizenship Canada issues before the current permit expires, or payments can stop. If you applied to extend the permit before it expired and you are waiting on a decision, the page says you have maintained status and can keep receiving the Canada child benefit until the decision. Send the new permit, or proof of maintained status, through CRA My Account or by mail. How that account works is <a href="/blog/cra-my-account-guide/">CRA My Account</a>.</p>

    <h2 id="sin">Do you need a social insurance number before you apply?</h2>
    <p>You need one to be paid, and you can start the benefit application if you do not have one yet. The newcomers page calls the social insurance number a nine-digit number that is unique, personal and confidential. It says you need a SIN to get benefit and credit payments, to work, and to open most types of bank accounts. Apply for a SIN with Service Canada. The page also says you can apply for the payments as soon as you arrive even if you do not yet have a SIN, and it tells you what to do when Service Canada cannot issue one.</p>
    <p>That fallback is a temporary tax number from the CRA. Complete the benefit application or the tax return without a SIN and attach a letter explaining why you do not have one or cannot get one. To speed it up, the page says you may include certified copies of identity documents, such as a passport, a driver's licence, a birth certificate or proof of birth, an immigration document showing a spouse with a SIN is sponsoring you, or a letter from Immigration, Refugees and Citizenship Canada saying the file is under review. A temporary tax number can be used for benefit payments, for the tax return, and to register for a CRA account. Protect the SIN. The page says a stolen or misused number can lead to identity theft or to losing benefits or a refund.</p>

    <h2 id="forms">Which form do you file in the first year?</h2>
    <p>One application per household, and the form depends on children and on the Canada child benefit. The newcomers page says you are not required to do your taxes until the year after you become a resident for tax purposes. Its example is an arrival in 2025: the 2025 return is not required until April 30, 2026. You can still apply for benefits as soon as you arrive if you meet the rules. You do not need to file that first return before the Canada Groceries and Essentials Benefit can start.</p>
    <p>If you are a new resident with no children, use the web form for RC151, the Canada Groceries and Essentials Benefit application for individuals who became residents of Canada. If you have children under 19 and you are not using the Canada child benefit application, the page says to download the PDF of Form RC151, register the children in your care, and mail it to your tax centre with proof of birth. If you are eligible for the Canada child benefit, use Form RC66, the Canada child benefit application that includes federal, provincial and territorial programs, instead. The information on RC66 is also used for the groceries benefit. The forms list at the bottom of the same page names Form RC66SCH, Status in Canada and Income Information for the Canada Child Benefits Application, beside RC66 and RC151. A credit card is a different first-year question, and it is not one of these forms. Cards for people without a Canadian credit history are compared in <a href="/blog/best-credit-cards-newcomers-canada/">best credit cards for newcomers</a>.</p>
    <p>The CRA may ask for marital status, the date you entered Canada, immigration status, proof of birth for each child, and income for you and your spouse or common-law partner from all sources for up to two years before you arrived. That income is for the benefit calculation so payments can start before a Canadian return exists. It is not, on this page, a bill for Canadian tax on that pre-arrival income. The page says that if you earned money outside Canada before you became a resident, you will not have to pay Canadian tax on that income. You still report it for the benefit math, including when the amount was zero. Convert amounts to Canadian dollars using the Bank of Canada exchange rate on the date you received the income. Documents that are not in English or French need a copy of the original and an acceptable translation.</p>
    <p>If you already applied and did not send the pre-arrival income, the page says you can provide a statement of income in My Account (Benefits and credits, then Statement of Income), by mail to the tax centre, or by phone. The online update is described as processed immediately. The same page says the CRA uses the tax return each year to calculate benefit and credit payments, even if you do not owe tax, are tax-exempt, or have no income to report.</p>

    <h2 id="amounts">How much are the child benefit and the groceries benefit for July 2026 to June 2027?</h2>
    <p>Use the booklet for the payment period, not an older maximum that is still sitting on the overview. <a href="${T4114}">Booklet T4114</a>, for July 2026 to June 2027, calculates the Canada child benefit from the number and ages of children, adjusted family net income for the 2025 base year, and whether a child is eligible for the disability tax credit. The maximum is $8,157 per year ($679.75 per month) for each eligible child under 6, and $6,883 per year ($573.58 per month) for each eligible child aged 6 to 17. Those amounts start being reduced when adjusted family net income is over $38,237. The reduction rates depend on how many children you have. This page does not reprint that rate table. The July reset, and why a payment moves, is <a href="/blog/canada-child-benefit-optimization-canada/">the Canada child benefit page</a>.</p>
    <p>The newcomers overview, read the same day, still says eligible families can get up to $7,997 per year for each child under 6 and up to $6,748 per year for each child aged 6 to 17. Those are not the maximums booklet T4114 prints for July 2026 to June 2027. If a worksheet or an old printout still shows $7,997 or $6,748, check it against T4114 before you budget. The CRA pays the child benefit monthly. T4114 says you are eligible in the month after you become an eligible individual, and that a monthly amount under $20 is paid as one lump sum on July 20, 2026, or later, for the whole July 2026 to June 2027 period.</p>
    <p><a href="${RC4210}">Guide RC4210</a> is the groceries benefit booklet for the same payment period. The Canada Groceries and Essentials Benefit replaced the GST/HST credit in July 2026. <a href="${CGEB}">The overview page</a> says the eligibility, the payment calculation and the structure are the same as the GST/HST credit, and that a 25% increase to the benefit amount in July 2026 remains for 5 years, from 2026 to 2031. For the 2025 base year, July 2026 to June 2027, RC4210 says you could get up to $679 if you are single, $890 if you are married or have a common-law partner, and $234 for each child under 19. The newcomers page's own groceries line, up to $679 for an eligible single person and up to $1,358 for a couple with two children under 19, matches that booklet: $890 plus $234 plus $234 is $1,358. The annual amount is paid in four instalments, on the 5th of July and October 2026 and of January and April 2027. If the amount calculated in July 2026 is less than $50 a quarter, RC4210 says the whole benefit is paid in July 2026. The phase-in, the phase-out and the chart are the <a href="/blog/gst-hst-credit-groceries-essentials-benefit/">groceries benefit guide</a>. This page does not rebuild that chart.</p>
    <p>Where you live can add a provincial amount to the same deposit. The newcomers page says a groceries-benefit recipient may also get a related provincial or territorial credit the CRA administers, and it names, among others, the Ontario Trillium Benefit, the Nova Scotia affordable living tax credit, and the Saskatchewan low-income tax credit. A Canada child benefit recipient may also get a provincial child benefit the CRA administers, including the Alberta child and family benefit, the B.C. family benefit and the Ontario child benefit. Quebec is not in those CRA-administered lists on that page. If you live in Quebec you also file a provincial return with Revenu Québec. The Quebec solidarity tax credit is a separate claim, on Schedule D, and it is covered in <a href="/blog/quebec-solidarity-tax-credit/">the solidarity tax credit page</a>.</p>

    <h2 id="file">When is the first tax return actually due?</h2>
    <p>For the year you become a resident, by April 30 of the following year, on the rule the newcomers page states. The tax year is the calendar year, January 1 to December 31. The completed return is usually due by April 30 of the following year. The page's newcomer example is an arrival in 2025, with the 2025 return due April 30, 2026. You and your spouse or common-law partner, if you have one, have until April 30 to do the taxes for the previous year. If either of you is self-employed, the deadline to do the taxes is June 15. Filing is what keeps the payments going after the first application. The CRA uses the return even when you owe no tax and even when you had no income.</p>
    <p>A resident reports income and claims deductions, and the return decides whether money comes back or tax is owing. An employer generally withholds tax, Employment Insurance and pension contributions. Keep supporting documents for at least six years after you file. Income earned in Canada is reported even when there is no T4, including tips, side work and barter. The page is blunt about working without a permit: you are working illegally in Canada if you do not have a temporary social insurance number or a work permit and you are unable to get one. That is an immigration rule sitting on a tax page. It is not a filing tip.</p>
    <p>The first return also has newcomer-only lines the page points to: property you owned before you arrived, the federal foreign tax credit, and treaty-exempt income. This page does not walk through those forms. What it does say, because it changes the benefit, is that marital status, a child leaving your care, a departure from Canada, and an expiring permit all have to be reported when they happen, not at the next April. A late return can pause the quarterly groceries payment until the assessment, and missed amounts are then paid on a later date. The child benefit's July change is the same machinery.</p>

    <h2 id="health">How long do you wait for a provincial health card?</h2>
    <p>It is not a CRA form, and the wait is provincial. Two provinces' own pages do not say the same thing. <a href="${OHIP}">Ontario's OHIP page</a> says there is no longer a waiting period for OHIP coverage. If you are eligible, coverage is immediate. You still apply and, once approved, you receive a health card. Eligibility is not the same thing as arrival. With certain exceptions, the page says you must be physically in Ontario for 153 days in any 12-month period, be physically in Ontario for at least 153 days of the first 183 days after you began living in the province, and make Ontario your primary residence, and you must also meet at least one status test, such as citizenship, permanent residence, or a valid work permit and are working full-time in Ontario, for an Ontario employer, for at least six months.</p>
    <p><a href="${MSP}">British Columbia's MSP enrolment page</a> tells a newcomer to apply as soon as they arrive. Coverage may start three months after the arrival date in British Columbia, and the page says to get private health insurance while you wait. The coverage wait period for a new resident, or for someone re-establishing residence, is the balance of the month in which residence is established, plus two months. Someone moving from another province keeps the previous plan during that wait. Each family member's wait starts on that person's own arrival date. The page says it was last updated on November 18, 2026. Other provinces are not these two sentences. The wider comparison, including movers as well as newcomers, is <a href="/blog/provincial-health-coverage-waiting-period-canada/">provincial health coverage waiting periods</a>.</p>

    <h2 id="later">What about CPP, Old Age Security and the dental plan?</h2>
    <p>The Canada Pension Plan retirement pension is not a residence test. <a href="${CPP}">The eligibility page</a> says you must be at least 60 and you must have made at least one valid contribution to the CPP. A valid contribution can come from work in Canada or from credits received from a spouse or common-law partner after a divorce or separation. Work in Quebec is the Quebec Pension Plan. The page says to contact Retraite Québec if you only worked in Quebec, or you worked in Quebec and elsewhere and you live in Quebec, or you worked in Quebec, you live outside Canada, and Quebec was your last province. One year of Canadian wages can be enough to create a contribution record. It does not, by itself, create an Old Age Security pension.</p>
    <p>Old Age Security requires age and years in Canada. <a href="${OAS}">The eligibility page</a> says you must be 65 or older. If you live in Canada, you must be a Canadian citizen or a legal resident when the application is approved, and you must have resided in Canada for at least 10 years since the age of 18. If you live outside Canada, you must have been a citizen or a legal resident the day before you left, and you must have resided in Canada for at least 20 years since the age of 18. You can receive it even if you never worked. The same page prints annual net-income ceilings of less than $152,062 for ages 65 to 74 and less than $157,923 for age 75 and older. That eligibility text does not name a tax year beside those two ceilings. A social security agreement with another country can change the residence count. That is a later-life question for most people who arrived this year, not a form to send in month one. Deferral and the application are <a href="/blog/oas-eligibility-deferral-canada/">OAS eligibility and deferral</a>. The contribution side of the pension plan is <a href="/blog/how-to-apply-for-cpp/">how to apply for CPP</a>.</p>
    <p>The Canadian Dental Care Plan is a current application, and it has its own tests. <a href="${CDCP}">The qualify page</a> says you must meet all four. You have no access to private dental insurance or coverage, including a health spending account that covers dental costs. You filed a tax return in Canada, and so did your spouse or common-law partner if you have one. Your adjusted family net income is less than $90,000. You are a Canadian resident for tax purposes, and so is your spouse or partner. Choosing not to enrol in a workplace or pension plan, or in coverage through a professional or student organization, still counts as access. The retired exception on that page is narrow: you opted out of pension dental coverage before December 11, 2023, and you cannot opt back in. A provincial or territorial social program's dental coverage does not, by itself, block the federal plan. The co-payment tiers and the application steps are <a href="/blog/canadian-dental-care-plan-eligibility/">the dental plan guide</a>. A newcomer who has not filed a Canadian return yet does not meet the filed-return test on the qualify page. The child benefit and the groceries benefit are the payments that can start from RC66 or RC151 before that return exists.</p>

    <h2 id="checklist">What should you apply for in the first year, and on which form?</h2>
    <p class="did-you-know" data-info-gain>First-year checklist from the pages above, not a personal file: Canada child benefit on Form RC66 when you are eligible, with RC66SCH listed beside it; groceries benefit on RC151 when RC66 is not your path, or through RC66 when it is; a SIN from Service Canada, or a CRA temporary tax number; a provincial health application, with no OHIP wait if Ontario finds you eligible and an MSP wait of the rest of the arrival month plus two months in British Columbia; dental care only after a Canadian return and only under $90,000 of adjusted family net income with no private dental coverage; CPP and Old Age Security only when the age and contribution or residence tests are met.</p>
    <table>
        <caption>First-year benefits for a newcomer, from the official pages named in the sources</caption>
        <thead>
            <tr><th>Benefit</th><th>Form or office</th><th>Who the page says can qualify</th><th>Where the page sends you</th></tr>
        </thead>
        <tbody>
            <tr>
                <td>Canada child benefit, July 2026 to June 2027</td>
                <td>Form RC66, and RC66SCH is on the CRA forms list</td>
                <td>A tax resident caring for a child under 18. A temporary resident: from the 19th month in Canada, with a valid permit</td>
                <td>CRA. Proof of birth is required. The information also feeds the groceries benefit</td>
            </tr>
            <tr>
                <td>Canada Groceries and Essentials Benefit, July 2026 to June 2027</td>
                <td>Web or PDF Form RC151 if RC66 is not your path. RC66 if you are eligible for the child benefit</td>
                <td>A new tax resident, one application per household, before the first return and then by filing each year</td>
                <td>CRA. One household application. Related provincial credits may be added by the CRA</td>
            </tr>
            <tr>
                <td>Social insurance number</td>
                <td>Service Canada application. A letter to the CRA if a SIN cannot be issued</td>
                <td>The newcomers page says you need a SIN to be paid benefits, to work and to open most bank accounts</td>
                <td>Canada.ca social insurance number service, or a temporary tax number from the CRA</td>
            </tr>
            <tr>
                <td>Provincial health coverage</td>
                <td>The province's own enrolment, not RC66</td>
                <td>Ontario: no waiting period if you are eligible. British Columbia: apply on arrival; the wait is the rest of the arrival month plus two months</td>
                <td>ontario.ca for OHIP. The B.C. government page for MSP. Other provinces: their own sites</td>
            </tr>
            <tr>
                <td>Canadian Dental Care Plan</td>
                <td>The dental plan application, after a Canadian tax return</td>
                <td>No private dental coverage, a filed return, adjusted family net income under $90,000, and tax residency</td>
                <td>Canada.ca dental care plan. Not a substitute for a provincial health card</td>
            </tr>
            <tr>
                <td>CPP retirement pension and Old Age Security</td>
                <td>Service Canada, when the age test is met</td>
                <td>CPP: at least 60, and at least one valid contribution. OAS in Canada: 65, and at least 10 years of residence after age 18</td>
                <td>Canada.ca. Not a month-one application for most new arrivals</td>
            </tr>
        </tbody>
    </table>
    <p>The rows are the official tests, shortened. A notice can still differ because income, marital status, a missing proof of birth, or an expired permit changes the file. Provincial benefits that are not on the CRA's administered list, including Quebec's solidarity tax credit, are claimed with the province.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can you get the Canada child benefit before you file a tax return?</h3>
    <p>Yes, if you meet the eligibility rules and you apply. The newcomers page says you can apply as soon as you arrive. Use Form RC66 when you are eligible for the Canada child benefit. The same application is used for the groceries benefit. A temporary resident's child benefit can start in the 19th month in Canada, with a valid permit.</p>
    <h3>What is Form RC151 for?</h3>
    <p>It is the Canada Groceries and Essentials Benefit application for individuals who became residents of Canada. Use the web form if you have no children. Use the PDF, mailed with proof of birth, if you have children under 19 and you are not applying on Form RC66. Only one application per household.</p>
    <h3>Which child-benefit maximum should you use?</h3>
    <p>Booklet T4114 for July 2026 to June 2027: up to $8,157 a year for each child under 6, and up to $6,883 for each child aged 6 to 17, before the reduction that starts when adjusted family net income is over $38,237. The newcomers overview still prints $7,997 and $6,748. Those are not the T4114 maximums for this payment period.</p>
    <h3>Does a newcomer qualify for Old Age Security right away?</h3>
    <p>Not on residence alone, and not before 65. If you live in Canada you need at least 10 years of residence since age 18, and you must be a citizen or a legal resident when the application is approved. Living outside Canada, the residence test on the same page is at least 20 years since age 18. The Canada Pension Plan retirement pension is a different test: age 60 and at least one valid contribution.</p>
    <h3>Is the dental plan available in the first year?</h3>
    <p>Only if you already meet all four tests on the qualify page. One of them is a filed Canadian tax return for you and for your spouse or common-law partner. Adjusted family net income must be less than $90,000, and you cannot have access to private dental coverage. Arriving and applying for the child benefit does not, by itself, enrol you in the dental plan.</p>
    <h3>Do Ontario and British Columbia make you wait for a health card?</h3>
    <p>Ontario's page says there is no longer a waiting period. If you are eligible, OHIP coverage is immediate, and you still have to apply. British Columbia's page says a newcomer's MSP coverage may start three months after arrival, and it defines the wait as the balance of the month residence is established, plus two months. Buy private coverage for the gap the B.C. page describes.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${NEW}">Canada Revenue Agency: Newcomers to Canada and the CRA</a>, reviewed December 13, 2026</li>
        <li><a href="${T4114}">Canada Revenue Agency: Booklet T4114, Canada child benefit, July 2026 to June 2027</a>, reviewed December 13, 2026</li>
        <li><a href="${RC4210}">Canada Revenue Agency: Guide RC4210, Canada Groceries and Essentials Benefit, 2026-2027 payment period</a>, reviewed December 13, 2026</li>
        <li><a href="${CGEB}">Canada Revenue Agency: Canada Groceries and Essentials Benefit overview</a>, reviewed December 13, 2026</li>
        <li><a href="${CDCP}">Canada.ca: Do you qualify for the Canadian Dental Care Plan</a>, reviewed December 13, 2026</li>
        <li><a href="${OAS}">Canada.ca: Old Age Security, do you qualify</a>, reviewed December 13, 2026</li>
        <li><a href="${CPP}">Canada.ca: Canada Pension Plan retirement pension, do you qualify</a>, reviewed December 13, 2026</li>
        <li><a href="${OHIP}">Government of Ontario: Apply for OHIP and get a health card</a>, reviewed December 13, 2026</li>
        <li><a href="${MSP}">Government of British Columbia: How to apply for the Medical Services Plan</a>, reviewed December 13, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit</a> — adjusted family net income and the July reset.</li>
        <li><a href="/blog/gst-hst-credit-groceries-essentials-benefit/">Canada Groceries and Essentials Benefit</a> — the quarterly payment, including the phase-in.</li>
        <li><a href="/blog/canadian-dental-care-plan-eligibility/">Canadian Dental Care Plan</a> — co-payments and how to apply after the return is filed.</li>
        <li><a href="/blog/provincial-health-coverage-waiting-period-canada/">Provincial health coverage waiting periods</a> — more than the two provinces on this page.</li>
        <li><a href="/blog/best-credit-cards-newcomers-canada/">Credit cards for newcomers</a> — a first card, not a government benefit.</li>
        <li><a href="/blog/oas-eligibility-deferral-canada/">OAS eligibility and deferral</a> — the pension this page only times.</li>
        <li><a href="/blog/how-to-apply-for-cpp/">How to apply for CPP</a> — the contribution pension, once a year of work exists.</li>
        <li><a href="/blog/quebec-solidarity-tax-credit/">Quebec solidarity tax credit</a> — the provincial credit a Quebec return claims on Schedule D.</li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account</a> — where a permit renewal and a statement of income are sent.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The first return is what keeps the payments going.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, including the child benefit and the groceries benefit a newcomer can ask for before that return exists. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit: why the amount changes in July</a> &middot; <a href="/blog/gst-hst-credit-groceries-essentials-benefit/">Canada Groceries and Essentials Benefit</a> &middot; <a href="/blog/canadian-dental-care-plan-eligibility/">Canadian Dental Care Plan: eligibility and income tiers</a> &middot; <a href="/blog/provincial-health-coverage-waiting-period-canada/">Provincial health coverage waiting periods</a> &middot; <a href="/blog/best-credit-cards-newcomers-canada/">Best credit cards for newcomers to Canada</a> &middot; <a href="/blog/ccb-for-newcomers-canada/">Canada child benefit for newcomers</a> &middot; <a href="/blog/super-visa-health-insurance-parents-grandparents-canada/">Super visa health insurance for parents and grandparents</a></p>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const benefitsForNewcomersCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'credits-low-income',
  slug: 'benefits-for-newcomers-canada',
  title: 'Government Benefits for Newcomers to Canada: What to Apply For in Year One',
  excerpt:
    'What a newcomer can apply for in year one: the Canada child benefit, the groceries benefit, Form RC66 and RC151, the SIN, provincial health waits, and CPP, OAS and dental rules.',
  content,
});
