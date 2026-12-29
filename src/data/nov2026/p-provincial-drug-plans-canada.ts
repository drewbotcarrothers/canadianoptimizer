import { batchFooter, batchPost } from './types';

const D = '2026-12-09';
const HUB = '/category/insurance/health-dental/';
const ON = 'https://www.ontario.ca/page/get-coverage-prescription-drugs';
const OHIP = 'https://www.ontario.ca/page/learn-about-ohip-plus';
const TDP = 'https://www.ontario.ca/page/get-help-high-prescription-drug-costs';
const BC = 'https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/pharmacare-for-bc-residents/who-we-cover/fair-pharmacare-plan';
const ABS = 'https://www.alberta.ca/coverage-for-seniors-program';
const ABN = 'https://www.alberta.ca/non-group-coverage';
const SK = 'https://www.saskatchewan.ca/residents/health/prescription-drug-plans-and-health-coverage/extended-benefits-and-drug-plan';
const MB = 'https://www.gov.mb.ca/health/pharmacare/index.html';
const QC = 'https://www.ramq.gouv.qc.ca/en/citizens/prescription-drug-insurance';
const QCPAY = 'https://www.ramq.gouv.qc.ca/en/citizens/prescription-drug-insurance/amount-pay-prescription-drugs';
const NB = 'https://www.gnb.ca/en/topic/health-wellness/nb-drug-plans/premiums-payments.html';
const NS = 'https://www.novascotia.ca/register-family-pharmacare-program';
const PE = 'https://www.princeedwardisland.ca/en/information/health-and-wellness/seniors-drug-program';
const NL = 'https://www.gov.nl.ca/hcs/prescription/nlpdp-plan-overview/';
const YT = 'https://yukon.ca/en/health-and-wellness/care-services/learn-about-yukon-national-pharmacare-program';
const NT = 'https://www.hss.gov.nt.ca/en/services/extended-health-benefits';
const NU = 'https://www.gov.nu.ca/en/health/extended-health-benefits-ehb-seniors-coverage';
const NUP = 'https://www.gov.nu.ca/sites/default/files/policies-legislations/2025-04/Extended_Health_Benefits_Policy_03__25.pdf';
const WHO = 'https://www.canada.ca/en/health-canada/services/health-services-benefits/national-pharmacare/whos-covered.html';

const disclaimer = `General education, not insurance, tax or benefits advice. Plan names, deductibles, co-payments, premiums and eligibility tests are taken from the provincial, territorial and federal pages linked in Sources, read on December 9, 2026. Where a page did not print a dollar amount, this article says not published and links the page. The Ontario household that uses about 4 percent of a labelled income, and the pharmacy invoice that repeats RAMQ's published $60 example, are illustrations. They are not a confirmation letter, a notice of assessment or your pharmacy receipt. A private plan's booklet can still pay first, or pay a different share, than the public rule described here. Confirm the current page, the formulary and the pharmacist's coordination of benefits before you fill a prescription or cancel a workplace plan.`;

const content = `<div class="container">

    <div class="hook">
        A prescription can be free, a few dollars, or a deductible that resets every year. The rule depends on the province, your age, your income and whether a private plan pays first. <span class="highlight">There is no single Canadian drug card with one deductible.</span> The public plans are compared in the <a href="${HUB}">health and dental insurance hub</a>.
    </div>

    <p>There is no single national deductible. Each province and territory runs its own public drug plan, and Health Canada lists pharmacare agreements in only four of them. On the <a href="${ON}">Ontario page</a> read for this article, a senior outside the Seniors Co-Payment Program pays the first $100 of prescription costs in the August-to-July program year, then up to $6.11 a prescription. The table names every plan and links the page that states the amount.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Name the plan before you ask what you pay. Ontario's Drug Benefit, OHIP+, the Trillium Drug Program, B.C. Fair PharmaCare, Quebec's public plan, Alberta's Coverage for Seniors and Non-Group Coverage, and the other provincial and territorial programs are different tests.</li>
            <li><a href="${QC}">Quebec</a> requires many residents who have access to a private plan to use it, and <a href="${OHIP}">OHIP+</a> stops at 24 or under when a private plan exists. Alberta and several other programs pay only what the private plan does not.</li>
            <li>Dollar amounts below are only the ones printed on the government's own page on the day this article was checked. A cell that says not published is a missing figure, not a guess.</li>
            <li>National pharmacare, where a bilateral agreement exists, is a separate list of contraception and diabetes products. The rest of the formulary is still this provincial file. The agreement map is <a href="/blog/national-pharmacare-canada/">what the Pharmacare Act covers so far</a>.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#table">The comparison table</a></li>
            <li><a href="#private">Private plans first</a></li>
            <li><a href="#ontario">Ontario</a></li>
            <li><a href="#bc">British Columbia</a></li>
            <li><a href="#quebec">Quebec</a></li>
            <li><a href="#prairies">Alberta, Saskatchewan, Manitoba</a></li>
            <li><a href="#atlantic">Atlantic provinces</a></li>
            <li><a href="#territories">Territories</a></li>
            <li><a href="#pharmacare">Where pharmacare fits</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="table">Which public drug plan applies where you live?</h2>
    <p>Use the plan named for your province or territory, then open that government's page before you rely on a dollar figure. The cells below repeat only amounts those pages printed. A deductible calculator, an income band in the middle of a table, or a program this review did not open is marked not published on this page, with the link beside it.</p>
    <p class="did-you-know" data-info-gain>Checked against each government's own page: one row for every province and territory, and a dollar figure only where that page printed it. Example: an Ontario adult with line 23600 income of $40,000 and no RDSP income, using the Trillium page's description of about 4 percent, has an illustrated annual deductible of $1,600, or $400 a quarter, and then pays up to $2 a prescription. That illustration is not the confirmation letter.</p>
    <table>
        <caption>Public prescription plans as of December 9, 2026, from each government's page linked in the row. Dollar cells are omitted where that page did not print them.</caption>
        <thead>
            <tr>
                <th>Place</th>
                <th>Plan on the page read</th>
                <th>What that page says you pay</th>
                <th>Private plan</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Ontario</td>
                <td><a href="${ON}">Ontario Drug Benefit</a>, <a href="${OHIP}">OHIP+</a>, <a href="${TDP}">Trillium Drug Program</a></td>
                <td>Senior outside the Seniors Co-Payment Program: first $100 in the program year, then up to $6.11 a prescription. OHIP+: no charge for a covered drug if there is no private plan. Trillium: usually about 4 percent of after-tax household income, then up to $2.</td>
                <td>OHIP+ stops if a private plan covers you. Trillium counts only what the household paid out of pocket.</td>
            </tr>
            <tr>
                <td>British Columbia</td>
                <td><a href="${BC}">Fair PharmaCare</a></td>
                <td>After the income-based deductible, PharmaCare pays 70 percent of eligible costs, or 75 percent if a family member was born before 1940. Dispensing fees count up to $11. No income consent sets the deductible at $10,000. The dollar table of deductibles is on the assistance-levels page, not repeated here.</td>
                <td>The page says you may still get help if you have private health insurance.</td>
            </tr>
            <tr>
                <td>Alberta</td>
                <td><a href="${ABS}">Coverage for Seniors</a> and <a href="${ABN}">Non-Group Coverage</a></td>
                <td>Seniors: premium-free drug coverage, co-payment 30 percent to a maximum of $35, effective April 1, 2026. Non-Group: the same co-payment, plus a monthly premium of $63.50 for a single person or $118 for a family at the full rate.</td>
                <td>Government plans are described as the payer of last resort. A private or employer plan pays first.</td>
            </tr>
            <tr>
                <td>Saskatchewan</td>
                <td><a href="${SK}">Children's Drug Plan, Seniors' Drug Plan, Special Support Program</a></td>
                <td>Children 14 and under: families pay a maximum of $25 for prescription drugs. Age 65 and older: a maximum of $25 for covered drugs. Special Support: a deductible and a co-payment for the calendar year. The dollar formula is not published on this page.</td>
                <td>Not published on this page. See the province's page.</td>
            </tr>
            <tr>
                <td>Manitoba</td>
                <td><a href="${MB}">Manitoba Pharmacare</a>, including the Enhanced Pharmacare Program from April 15, 2025</td>
                <td>An annual deductible based on adjusted family income. The dollar method is not published on the program home page. See the deductible estimator linked there.</td>
                <td>The home page requires that prescriptions are not covered by other provincial or federal programs. A private-plan rule is not published on that page.</td>
            </tr>
            <tr>
                <td>Quebec</td>
                <td><a href="${QC}">Public Prescription Drug Insurance Plan</a></td>
                <td>For adults 18 to 64, from July 1, 2026 to June 30, 2027, the payment page's example uses a monthly deductible of $21.25 and co-insurance of 30 percent. A later answer on the same page says the deductible has not exceeded $22. Read both lines before you budget.</td>
                <td>If you are eligible for a private plan you must join it. Under 65, that duty includes your spouse and children.</td>
            </tr>
            <tr>
                <td>New Brunswick</td>
                <td><a href="${NB}">New Brunswick Drug Plan</a></td>
                <td>A 30 percent co-payment up to an income-based maximum per prescription, plus a monthly premium per adult. Effective November 1, 2026, the lowest printed band is a $7.42 monthly premium and a $5.25 maximum, and the highest is $257.25 a month and a $36 maximum. The bands between those two are on the page.</td>
                <td>Not restated on the premiums page. See the province's enrolment page.</td>
            </tr>
            <tr>
                <td>Nova Scotia</td>
                <td><a href="${NS}">Family Pharmacare Program</a></td>
                <td>No premium to join. You pay the full cost until you reach a deductible. Annual family co-payment and deductible maximums depend on family size and income. Those dollar maximums are not published on the registration page. See the program guide and calculator.</td>
                <td>The page is for families with no drug coverage or for whom drug costs are a burden. A coordination formula is not published on this page.</td>
            </tr>
            <tr>
                <td>Prince Edward Island</td>
                <td><a href="${PE}">Seniors' Drug Program</a></td>
                <td>At 65 or older, $8.25 plus $7.69 of the pharmacy professional fee on each eligible prescription. Other PEI programs' co-payments are not published on this page. See the province's drug-program pages.</td>
                <td>Claims go to the private insurer first. PEI Pharmacare assesses what is left.</td>
            </tr>
            <tr>
                <td>Newfoundland and Labrador</td>
                <td><a href="${NL}">Newfoundland and Labrador Prescription Drug Program</a></td>
                <td>Five plans. The 65Plus Plan leaves a dispensing fee of up to $6. The Assurance Plan opens when drug costs pass 5 percent, 7.5 percent or 10 percent of net income, depending on the income band. Access Plan income ceilings are on the same page.</td>
                <td>Not published on the plan-overview page. See the province's page.</td>
            </tr>
            <tr>
                <td>Yukon</td>
                <td><a href="${YT}">Yukon National Pharmacare Program</a></td>
                <td>Listed contraceptives and diabetes medications are free, subject to the lower-cost alternative rule if you choose a brand. The deductible for Yukon's other pharmacare program is not published on this page.</td>
                <td>The program pays first for covered medications, even if you have private insurance. Federal drug plans listed on the page are excluded.</td>
            </tr>
            <tr>
                <td>Northwest Territories</td>
                <td><a href="${NT}">Extended Health Benefits</a></td>
                <td>Eligible drugs at no cost-share below the low-income threshold, for seniors 60 or older, and for income bands 1 to 10. Above band 10: a deductible, then you pay 30 percent until a family maximum, then the plan pays 100 percent. The dollar deductible for each band is not published on this page. See the calculator.</td>
                <td>Extended Health Benefits is the payer of last resort. Claim the other plan first.</td>
            </tr>
            <tr>
                <td>Nunavut</td>
                <td><a href="${NU}">Extended Health Benefits, seniors' coverage</a></td>
                <td>A registered non-Indigenous resident 65 or older may be entitled to the cost of formulary drugs, including exception drugs. A co-payment dollar amount is not published on that page. The <a href="${NUP}">policy</a> says the benefit is the full cost of listed drugs, reduced by a third-party plan, and limited to the least expensive version unless the policy's exception is approved.</td>
                <td>You are not eligible for a benefit category if you decline a third-party plan that covers it. Amounts are reduced by what that plan pays.</td>
            </tr>
        </tbody>
    </table>
    <p>The table is a map of tests, not a quote. A formulary can still exclude the drug, require special authority, or prefer a biosimilar. Workplace dental and drug booklets are a different product, covered in <a href="/blog/private-health-dental-insurance-canada/">private health and dental insurance</a>. The retirement budget that sits on top of these rules is <a href="/blog/healthcare-costs-retirement/">healthcare costs in retirement</a>.</p>

    <h2 id="private">Who has to use a private plan first?</h2>
    <p>Quebec requires it when you have access to one, Ontario blocks OHIP+ when a private plan exists, and several other provinces calculate the public share only after the private plan pays. There is no national "public always pays first" rule.</p>
    <p><a href="${QC}">RAMQ's public-plan page</a> says everyone who has taken up residence in Quebec permanently must have prescription drug insurance. You qualify for the public plan, as a rule, if you do not have access to a private plan. If you are eligible for a private plan, you must join it and provide coverage for your spouse and children. The same page says that if you have access through employment, a spouse or a parent, you must join that plan if you are under 65. <a href="${QCPAY}">The amount-to-pay page</a> says children under 18 without a private plan, and students 18 to 25 who meet that page's conditions, are generally covered free of charge on the public plan. That duty is why cancelling a thin workplace drug plan can be the wrong move in Quebec even when the public premium looks smaller. Whether a private dental add-on is worth buying is a separate question, and it can also affect the <a href="/blog/canadian-dental-care-plan-eligibility/">Canadian Dental Care Plan</a>.</p>
    <p><a href="${OHIP}">OHIP+</a> covers someone who is 24 or under, has OHIP coverage, and is not covered by a private plan. The page says coverage stops on your 25th birthday or if you become covered by a private plan. It also says that if you are on the Ontario Drug Benefit through Ontario Works, the Ontario Disability Support Program, long-term care, home care or a community home for opportunity, the pharmacy fills a covered prescription at no charge even if a private plan exists. A household that has a private plan and still has large out-of-pocket costs is pointed to the Trillium Drug Program, not to OHIP+.</p>
    <p><a href="${ABS}">Alberta's Coverage for Seniors page</a> says government-sponsored plans are the payer of last resort. Where private or other coverage is available, it pays first. The page dates a further change to October 1, 2026: employer-sponsored plans must maintain drug coverage for employees 65 or older who are still working, and the private plan pays first. No eligible Albertan loses government-sponsored drug coverage because of that change. <a href="${PE}">PEI's Seniors' Drug Program</a> uses the same order in shorter words: submit the claim to the private insurer first. <a href="${NT}">The Northwest Territories</a> say Extended Health Benefits are the payer of last resort, so you claim the other plan first and send the other plan's payment confirmation with anything that is left. <a href="${NUP}">Nunavut's policy</a> goes further: if you are eligible for a third-party plan and you choose not to join it, or not to take the drug category, you are not eligible for that category under the territorial policy.</p>
    <p>British Columbia does not use that "must join" sentence. <a href="${BC}">Fair PharmaCare</a> says that if you have private health insurance you may still get help with costs. Yukon's pharmacare program for the listed contraception and diabetes products pays first even when private insurance exists. That exception is narrow, and it is explained in <a href="/blog/national-pharmacare-canada/">the pharmacare article</a>. Do not treat it as the rule for every drug in every province.</p>

    <h2 id="ontario">What does Ontario charge?</h2>
    <p>It depends which of the three doors you use: the <a href="${ON}">Ontario Drug Benefit</a> as a senior or as a social-assistance recipient, <a href="${OHIP}">OHIP+</a> if you are 24 or under without a private plan, or the Trillium Drug Program if drug costs are high relative to income and you are not already on the Drug Benefit.</p>
    <p><a href="${ON}">The coverage page</a> says a senior who is not in another eligibility category and is not in the Seniors Co-Payment Program pays the first $100 of total prescription costs each program year, August 1 to July 31, and then up to $6.11 for each prescription filled or refilled. The Seniors Co-Payment Program has no annual deductible and a co-payment of up to $2, if you apply and qualify under income thresholds. Those dollar thresholds are not published on the coverage page. The page says a letter arrives about three months before your 65th birthday and that coverage starts on the first day of the month after you turn 65. In the first program year the deductible can be lower than $100, because it is based on the months from that start date through July 31. The page's own example is a birthday of April 15, a start date of May 1, and a first-year deductible of $25. The chart of the other birth months is on that page.</p>
    <p><a href="${OHIP}">OHIP+</a> says it covers the cost of more than 5,900 medications that are on the Ontario Drug Benefit list, for anyone 24 or under who is not covered by a private plan. You do not enrol. The pharmacy fills the prescription at no charge when the health card is presented and there is no private plan. The page was marked updated February 11, 2026.</p>
    <p><a href="${TDP}">The Trillium page</a> says you should apply if you live in Ontario, have a health card, are not already on the Ontario Drug Benefit, do not have a plan that pays 100 percent of your drugs, and spend about 4 percent or more of after-tax household income on prescription drugs. The deductible, for most people, equals about 4 percent of household income after taxes. The page defines that income as line 23600 on the notice of assessment, minus an RDSP withdrawal on line 12500. Only money the household paid out of pocket counts. A private insurer, a drug company or a discount card does not count toward the deductible. After the deductible, you pay up to $2 for each drug filled or refilled until the program year ends. The year runs from August 1 to July 31, and the deductible is split into four quarterly amounts. Unpaid deductible carries to the next quarter inside the year, not into the next year. Apply by September 30 if you want reimbursement for eligible drugs from the previous program year.</p>
    <div class="example-box">
        <div class="example-title">Example: one Ontario adult on Trillium, using the page's "about 4 percent"</div>
        <p>Example: the person is not a senior, is not on OHIP+, and is not on Ontario Works or the Ontario Disability Support Program. Line 23600 for the previous tax year is $40,000. Line 12500 is zero. The Trillium page says the deductible is usually about 4 percent of that after-tax household income. Four percent of $40,000 is $1,600 for the year. Divided by four quarters, that is $400 a quarter. After the quarter's amount is met, the page's co-payment is up to $2 a prescription. This illustration uses the page's "about 4 percent" description. It is not the confirmation letter, and a household of a different size can land on a different deductible than a flat 4 percent.</p>
    </div>

    <h2 id="bc">What does British Columbia charge under Fair PharmaCare?</h2>
    <p>An income-based deductible, then PharmaCare pays most of the eligible cost until a family maximum, then it pays the rest of the year's eligible costs. You register. Coverage is not automatic for every resident the way a hospital bill is.</p>
    <p><a href="${BC}">The Fair PharmaCare page</a>, last updated November 23, 2026, says coverage is based on income and that a family can be a single person or a couple, with or without children. You need a Personal Health Number, and adults provide a social insurance number and net income from line 23600 on the notice of assessment from two years ago, plus RDSP income from line 12500 if it applies. Temporary coverage can start the day you register. A consent form has to go back within 30 days so PharmaCare can check income with the Canada Revenue Agency. If you do not return it, temporary coverage ends and the family's deductible is set at $10,000. Each year's coverage uses income from two years prior.</p>
    <p><a href="${BC}">The Fair PharmaCare page</a> counts dispensing fees of up to $11 a prescription as eligible costs. Once the family meets the deductible, PharmaCare pays 70 percent of eligible costs, or 75 percent if a family member was born before 1940. The amount you still pay counts toward the family maximum. After the family maximum, Fair PharmaCare pays 100 percent of eligible costs for the rest of the year. The deductible and the maximum for a given income are on the assistance-levels page the ministry links. This article does not copy that grid. The page also says registering does not affect federal coverage, and that Fair PharmaCare may cover some drugs the federal plan does not.</p>
    <div class="example-box">
        <div class="example-title">Example: the Garcia family, as British Columbia prints it</div>
        <p>Example: the ministry's own walk-through, not a second household invented here. The Garcia family registers in January 2026. Family income in 2024 was $30,589. The deductible is $650 and the family maximum is $900. They pay eligible costs until $650. PharmaCare then pays 70 percent. Between June and September the page uses $833 of eligible costs. PharmaCare pays $583, which is 70 percent of $833, and the family pays $250. That $250 plus the $650 deductible reaches the $900 maximum. For the rest of the year PharmaCare pays 100 percent. In January 2027 the deductible resets to $650.</p>
    </div>

    <h2 id="quebec">What does Quebec charge on the public plan?</h2>
    <p>A monthly deductible, then a share of the remaining cost, until you hit a maximum contribution for the month. The rates on the payment page are for a defined period, and one answer on that page does not match the example's deductible.</p>
    <p><a href="${QCPAY}">RAMQ's amount-to-pay page</a> says that, as a rule, your contribution is a deductible plus your portion of the co-insurance. The deductible in the worked invoice is a set monthly amount of $21.25, paid through the first purchases of the month. Co-insurance is 30 percent of the cost of covered drugs after the deductible, until the maximum monthly contribution. The page says these rates are adjusted each July 1, and that the invoice example is in effect from July 1, 2026 to June 30, 2027 for adults age 18 to 64. People covered free of charge, including children and some students who meet the conditions, and persons 65 or over who receive 94 percent or more of the maximum Guaranteed Income Supplement, do not pay the premium, the deductible or the co-insurance. A later question on the same page tells you to check that the deductible has not exceeded $22. This article does not pick one of those two deductible lines. The example that states the period July 1, 2026 to June 30, 2027 uses $21.25. The $22 line is also printed. Use the statement the pharmacist and RAMQ apply to the month you are in.</p>
    <p><a href="${QC}">The plan overview</a> says the public plan covers over 8,000 prescription drugs, with the list and the conditions in the List of Medications. Private insurers must offer at least the public plan's coverage and may offer more. An exceptional medication needs an authorization. The annual premium is a separate bill from the amount you pay at the pharmacy. The premium dollar amount is not copied here because this article uses the payment page's deductible and co-insurance, and the premium schedule is the rates page RAMQ links.</p>
    <div class="example-box">
        <div class="example-title">Example: RAMQ's published $60 invoice for an adult 18 to 64</div>
        <p>Example: this is the payment page's own invoice, for the first purchase of the month, at rates the page ties to July 1, 2026 through June 30, 2027. The prescription costs $60. You pay the deductible of $21.25 first. The remainder is $38.75. Your 30 percent of that remainder is $11.63, and RAMQ's 70 percent is $27.12. You pay $32.88 in total, which is $21.25 plus $11.63. If the first prescription of the month costs less than the deductible, the page says the rest of the deductible waits for the next purchase. The $22 sentence elsewhere on the page is not used in this invoice.</p>
    </div>

    <h2 id="prairies">What do Alberta, Saskatchewan and Manitoba publish?</h2>
    <p>Alberta prints a co-payment maximum and, for Non-Group Coverage, a premium. <a href="${SK}">Saskatchewan</a> prints a $25 cap for children and for seniors and does not print the Special Support deductible on the page read here. Manitoba prints the existence of an income-based deductible and the start date of the Enhanced Pharmacare Program, not the deductible formula.</p>
    <p><a href="${ABS}">Coverage for Seniors</a> is premium-free prescription coverage outside the Alberta Health Care Insurance Plan, administered by Alberta Blue Cross, for someone with active coverage and a validated age. It is added on the first of the month after the 65th birthday, or on the first if the birthday is the first. Prescription drugs on the Alberta Drug Benefit List carry a co-payment of 30 percent to a maximum of $35, effective April 1, 2026. Diabetes supplies from a licensed pharmacy are covered up to a maximum of $2,400 per eligible person, depending on the method of diabetes management, each benefit year, July 1 to June 30, with no co-payment on those eligible supplies. Continuous glucose monitors are not included in that maximum, and the page says co-payments apply to them. The page says there is no travel insurance in this program. Out-of-country care is <a href="/blog/travel-medical-insurance-canada/">travel medical insurance</a>.</p>
    <p><a href="${ABN}">Non-Group Coverage</a> uses the same drug co-payment, 30 percent to a maximum of $35, effective April 1, 2026. A monthly premium is charged. The full premium on the page is $63.50 for a single person and $118 for a family. Subsidized premiums are $44.45 and $82.60. A $50 annual deductible applies to eligible health benefits other than prescription drugs and diabetes supplies, for the benefit year July 1 to June 30. Drug claims are not inside that $50. The premium-subsidy income test uses taxable income. The page prints thresholds, including less than $20,970 for one of the single tests. Read the table for the family lines rather than reusing the single figure. Coverage can be cancelled if premiums stop, and reinstatement is not the next day: the page says coverage restarts on the first day of the fourth month after Alberta Health receives a new application, once arrears are cleared.</p>
    <p><a href="${SK}">Saskatchewan's extended-benefits page</a> says families pay a maximum of $25 for prescription drugs listed for children 14 and under, and that a resident 65 or older pays a maximum of $25 for prescription drugs covered under the Seniors' Drug Plan. The Special Support Program is income-tested and gives applicants a deductible and a co-payment for each calendar year. Those two dollar amounts are not published on this page. The Children's Drug Plan and the Seniors' Drug Plan are the figures the page actually prints.</p>
    <p><a href="${MB}">Manitoba Pharmacare</a> is for eligible residents, regardless of disease or age, whose income is seriously affected by high drug costs. Coverage uses total family income, adjusted for a spouse and the number of dependants, and the amount you pay for eligible drugs. You pay a portion each year. That portion is the annual deductible, set from adjusted family income. You need Manitoba Health coverage, and prescriptions must not be covered by other provincial or federal programs. The page says the Manitoba Enhanced Pharmacare Program was implemented effective April 15, 2025. The home page does not print the deductible percent or a dollar table. Use the deductible estimator it links. A percent remembered from an older year is not published here, so it is not stated.</p>

    <h2 id="atlantic">What do the Atlantic provinces publish?</h2>
    <p><a href="${NB}">New Brunswick</a> publishes a monthly premium and a 30 percent co-payment up to a maximum. The premium and that maximum both rise with income. Nova Scotia publishes a deductible structure without the dollar grid. Prince Edward Island's seniors page publishes a fixed amount per prescription. Newfoundland and Labrador publishes five plans, with income tests on two of them.</p>
    <p><a href="${NB}">New Brunswick's premiums page</a> says premiums and maximum co-payments follow annual family income from the previous year's tax return, line 15000 minus any elected split-pension amount on line 11600. Every plan member pays a 30 percent co-payment up to a maximum per prescription. Adults pay a monthly premium. Dependants do not pay a premium, but a parent or guardian must enrol and pay one. Two adults on the plan pay two premiums. If a return is not filed, or income cannot be verified, the maximum annual premium is charged. The table in force on the page is labelled effective November 1, 2026. At the bottom, an individual at $19,571 or less, or a couple or a parent at $39,141 or less, pays $7.42 a month, $89 a year, and a maximum co-payment of $5.25. At the top, an individual over $95,976, or a household over $162,625, pays $257.25 a month, $3,087 a year, and a maximum co-payment of $36. The bands between those two ends are on the page and are not retyped here. Missed premiums can suspend or cancel coverage so that claims are not paid. The page also says these premiums and co-payments can be claimed as medical expenses. That tax treatment is the return, not a reason to pick a band.</p>
    <p><a href="${NS}">Nova Scotia's Family Pharmacare registration page</a> says there is no premium or fee to join, and that if you need no prescriptions you pay nothing. If you need prescriptions you pay the full cost until you reach your deductible. Annual family co-payment and deductible maximums depend on family size and income. The dollar maximums are not published on this page. The page points to a guide and a calculator. You need a Nova Scotia health card, you agree to let the Canada Revenue Agency verify family income, and you renew by April 1. The page says you are not eligible if you already have the Seniors' Pharmacare Program, the Under 65 Long Term Care Pharmacare Plan, or the Department of Opportunities and Social Development Pharmacare Benefits Program. One person applies for the family. The registration page defines a family. A dependant child on that page is 17 or younger, supported by the adult, and neither married nor in a common-law relationship. That age is Nova Scotia's definition, not a rule for other provinces.</p>
    <p><a href="${PE}">PEI's Seniors' Drug Program</a>, with a published date of October 23, 2025, covers a resident 65 or older who has a PEI health card, as the Drug Cost Assistance Act defines a resident. There is no application. The program adds you when you turn 65. For each eligible prescription you pay $8.25 plus $7.69 of the pharmacy professional fee, and the program covers the rest. A drug that is not on the PEI Pharmacare Formulary is not covered. Special authorization is a separate request. Coverage is not retroactive. Private insurance is billed first. Other PEI drug programs, including programs for diabetes products that sit outside a national list, were not the page read for the dollar cells above. See the province's drug-program index rather than reuse the seniors fee.</p>
    <p><a href="${NL}">The Newfoundland and Labrador Prescription Drug Program</a> lists five plans: the Foundation Plan, the 65Plus Plan, the Access Plan, the Assurance Plan and the Select Needs Plan. The Foundation Plan is full coverage of eligible drugs for people who need the greatest support, including income-support recipients and certain children and people in supervised care. No application is required for that plan. The 65Plus Plan covers residents 65 or older who receive Old Age Security and the Guaranteed Income Supplement. They pay the dispensing fee up to a maximum of $6. The card is issued when the department is told by Service Canada that both benefits are in pay. The Access Plan is for low incomes. The page prints net-income ceilings of $42,870 or less for families with children, $30,009 or less for couples without children, and $27,151 or less for a single person. The Assurance Plan covers people whose eligible drug costs exceed 5 percent of net income below $40,000, 7.5 percent from $40,000 to under $75,000, and 10 percent from $75,000 to under $150,000. The page's example is a family with net income of $30,000 and $5,000 of eligible drug costs. Five percent of that income is $1,500, so the costs exceed the threshold. The family pays $1,500 and the co-payment rate in the example is 30 percent. Eligibility is reassessed every six months. The Select Needs Plan is full coverage of disease-specific drugs for cystic fibrosis and growth hormone deficiency. Those are the figures on the overview. A co-payment grid beyond the example is not printed there.</p>

    <h2 id="territories">What do the territories publish?</h2>
    <p>Yukon's page read for this article is the national pharmacare program for listed contraception and diabetes drugs, not a general deductible. <a href="${NT}">The Northwest Territories</a> publish an income-band cost share and name seniors 60 or older. <a href="${NU}">Nunavut's seniors page</a> lists formulary drugs for non-Indigenous residents 65 or older, and the policy makes a third-party plan the first payer.</p>
    <p><a href="${YT}">The Yukon National Pharmacare Program page</a>, last updated October 19, 2026, says you are eligible if you are a Yukon resident, you have Yukon Health Care Insurance Plan coverage, and you are not covered by a federal program on its list: Indigenous Services Canada's Non-Insured Health Benefits, the Canadian Armed Forces drug plan, Veterans Affairs treatment benefits, Correctional Service Canada, or the Interim Federal Health Program. Enrolment is automatic. Covered medications are free. A lower-cost alternative, usually a generic, is what the program pays. The brand difference is yours if you choose it. The page says the program does not cover diabetes equipment, supplies or glucose monitors, drugs such as GLP-1 receptor agonists, or medications that are not on the list. It points those items to the Chronic Disease and Disability Benefits Program or the Pharmacare program. The deductible and co-payment of that other Pharmacare program are not published on the page read here. Supply limits that are published: up to a 100-day supply, and a refill once 66 percent of the supply has been used. Fills outside Yukon are not covered, with a narrow note about some out-of-territory reimbursements.</p>
    <p><a href="${NT}">The Northwest Territories Extended Health Benefits page</a> still carries a banner that the site is no longer being updated and that current information is on GNWT.ca. The drug rules on the page, as retrieved, are these. Alberta Blue Cross administers the plan. Eligible drugs are those on the NWT Pharmacare Formulary. Below the low-income threshold, for seniors 60 or older, and for income bands 1 to 10, eligible prescription drugs are covered at no cost-share. The page says bands two through ten were temporarily moved to no cost-share. Above band 10 you pay a deductible based on the income assessment, then 30 percent of eligible drug costs while the plan pays 70 percent, until a family maximum, after which the plan pays 100 percent for the rest of the benefit year. The dollar amount of each band's deductible is not published on this page. The page points to a calculator. An employer plan, Workers' Safety and Compensation Commission benefits, or other private coverage is claimed first.</p>
    <p><a href="${NU}">Nunavut's seniors' Extended Health Benefits page</a> says all non-Indigenous residents on the Nunavut Health Care Plan who are 65 or older may be eligible. A person registered for seniors' coverage may be entitled to the cost of prescription drugs on the formulary, including exception drugs. A co-payment figure is not published on that page. <a href="${NUP}">The Extended Health Benefits policy</a> says a person is not eligible for a benefit category if they are eligible for a third-party plan that covers it and they choose not to participate. It also says the amounts under the policy are reduced by what the third-party plan pays. For seniors, the policy's eligibility lines are: not aboriginal, as the policy words it, 65 or older, and on the Nunavut Health Care Plan. The benefit is the full cost of formulary drugs prescribed to the person, and the full cost of exception drugs that are pre-approved. Where a generic and a brand exist, the policy covers the least expensive version unless a practitioner documents an adverse reaction to that version, the director approves an exception, and the prescription says no substitution. The public page's word is non-Indigenous. The policy's word is the one quoted above. Both were read for this article. Indigenous Services Canada coverage is a different program and is not given a dollar rule here.</p>

    <h2 id="pharmacare">How does national pharmacare change the provincial bill?</h2>
    <p>Only in a province or territory that has a signed agreement, and only for the products that agreement lists. Everywhere else, the plan in the table is still the public drug plan.</p>
    <p><a href="${WHO}">Health Canada's page on who is covered</a> lists British Columbia, Manitoba, Prince Edward Island and Yukon. It says you are covered no matter your age, income, or private insurance, if you live in a place with an agreement, you are eligible for that place's public health insurance, and you have a valid prescription. If a federal public drug program already covers you, you keep that coverage. Delivery fees and pharmacist prescribing fees are a different page, and they are not waived by the sentence that says the listed products are free. A diabetes drug that is not on the annex, a GLP-1 product Yukon names as outside the program, and every other therapeutic category still run through the provincial plan, the private plan, or both. The dates the agreements were signed, and the dates coverage was scheduled to start, are in <a href="/blog/national-pharmacare-canada/">the pharmacare guide</a>. This page does not restate that calendar.</p>
    <p>Two mistakes follow from treating pharmacare as a replacement card. The first is cancelling a group plan because a short list became free. Quebec can still require the private plan, and the group plan is what pays for drugs the annex does not list. The second is assuming a senior's provincial co-payment disappeared in a province that is not on the federal list. <a href="${ON}">Ontario's $6.11</a>, <a href="${ABS}">Alberta's 30 percent to $35</a>, <a href="${SK}">Saskatchewan's $25</a>, <a href="${PE}">PEI's $8.25 plus $7.69</a>, and <a href="${NL}">Newfoundland and Labrador's dispensing fee of up to $6</a> were all still on those governments' pages. How provincial tests differ from federal ones, beyond drugs, is <a href="/blog/provincial-benefits-programs-canada/">provincial benefits</a>. A facility co-payment years later is <a href="/blog/long-term-care-costs/">long-term care costs</a>, not this deductible.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is there one pharmacare deductible for all of Canada?</h3>
    <p>No. The public deductible, co-payment or premium is the provincial or territorial plan. Health Canada's covered-population page lists agreements in British Columbia, Manitoba, Prince Edward Island and Yukon for a range of contraception and diabetes products. It does not replace the other provincial and territorial plans for every other drug.</p>
    <h3>Does a workplace plan always pay before the province?</h3>
    <p>No. <a href="${QC}">Quebec</a> requires you to join a private plan you are eligible for, and to cover a spouse and children, if you are under 65. <a href="${OHIP}">OHIP+</a> is not available if a private plan covers you. Alberta, PEI's seniors program, the Northwest Territories and Nunavut's policy put the private plan first or reduce the public amount by what the private plan pays. British Columbia says private insurance does not stop you from getting Fair PharmaCare help. Yukon's listed pharmacare products are paid by that program first.</p>
    <h3>What does a senior in Ontario pay for a covered drug?</h3>
    <p>On the <a href="${ON}">Ontario Drug Benefit page</a>, a senior who is not in the Seniors Co-Payment Program pays the first $100 of prescription costs from August 1 to July 31, then up to $6.11 a prescription. The Seniors Co-Payment Program, if you qualify, has no deductible and a co-payment of up to $2. The income cut-offs for that program are not printed on the coverage page.</p>
    <h3>What is the Trillium deductible?</h3>
    <p>Ontario says it is usually about 4 percent of after-tax household income, using line 23600 minus line 12500, split into four quarters from August 1 to July 31. After that, the co-payment is up to $2 a prescription. Only out-of-pocket spending counts. The confirmation letter is the deductible that applies to the household. A flat 4 percent of a labelled income is an illustration, not that letter.</p>
    <h3>What if the province's page does not print a dollar amount?</h3>
    <p>This article says not published and links the page. Saskatchewan's Special Support deductible, Manitoba's deductible formula, Nova Scotia's dollar maximums, the Northwest Territories' band-by-band deductible, and Yukon's non-pharmacare deductible were in that category on the pages read. Do not fill the blank with a figure from a different year or a different province.</p>
    <h3>Do these plans cover drugs bought in another province?</h3>
    <p>Not as a general rule. Ontario says prescriptions filled outside Ontario are not covered by the Ontario Drug Benefit. Yukon says medications filled outside Yukon are not covered under the pharmacare program described on its page, aside from a note about some reimbursements. PEI says out-of-province claims are limited to cases where the medication cannot be dispensed in PEI. Read the fill-location line on your own plan before you travel. Emergency care outside Canada is a travel-medical question, not a drug-formulary question.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ON}">Government of Ontario: Get coverage for prescription drugs</a>, reviewed December 9, 2026</li>
        <li><a href="${OHIP}">Government of Ontario: Learn about OHIP+</a>, reviewed December 9, 2026</li>
        <li><a href="${TDP}">Government of Ontario: Get help with high prescription drug costs (Trillium Drug Program)</a>, reviewed December 9, 2026</li>
        <li><a href="${BC}">Government of British Columbia: Fair PharmaCare plan</a>, reviewed December 9, 2026</li>
        <li><a href="${ABS}">Government of Alberta: Coverage for Seniors program</a>, reviewed December 9, 2026</li>
        <li><a href="${ABN}">Government of Alberta: Non-Group Coverage</a>, reviewed December 9, 2026</li>
        <li><a href="${SK}">Government of Saskatchewan: Extended Benefits and Drug Plan</a>, reviewed December 9, 2026</li>
        <li><a href="${MB}">Government of Manitoba: Pharmacare Program</a>, reviewed December 9, 2026</li>
        <li><a href="${QC}">Régie de l'assurance maladie du Québec: Prescription drug insurance</a>, reviewed December 9, 2026</li>
        <li><a href="${QCPAY}">Régie de l'assurance maladie du Québec: Amount to pay for prescription drugs</a>, reviewed December 9, 2026</li>
        <li><a href="${NB}">Government of New Brunswick: Premiums and co-payments, New Brunswick Drug Plan</a>, reviewed December 9, 2026</li>
        <li><a href="${NS}">Government of Nova Scotia: Register for the Family Pharmacare Program</a>, reviewed December 9, 2026</li>
        <li><a href="${PE}">Government of Prince Edward Island: Seniors' Drug Program</a>, reviewed December 9, 2026</li>
        <li><a href="${NL}">Government of Newfoundland and Labrador: Prescription Drug Program, plan overview</a>, reviewed December 9, 2026</li>
        <li><a href="${YT}">Government of Yukon: Learn about the Yukon National Pharmacare Program</a>, reviewed December 9, 2026</li>
        <li><a href="${NT}">Government of the Northwest Territories: Extended Health Benefits</a>, reviewed December 9, 2026</li>
        <li><a href="${NU}">Government of Nunavut: Extended Health Benefits, seniors' coverage</a>, reviewed December 9, 2026</li>
        <li><a href="${NUP}">Government of Nunavut: Extended Health Benefits Policy</a>, reviewed December 9, 2026</li>
        <li><a href="${WHO}">Health Canada: Who's covered under national pharmacare</a>, reviewed December 9, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/national-pharmacare-canada/">National pharmacare</a> — the Pharmacare Act, the four agreements, and what is still not a pharmacy benefit.</li>
        <li><a href="/blog/private-health-dental-insurance-canada/">Private health and dental insurance</a> — when a workplace or individual plan is the first payer, and when it blocks a public dental test.</li>
        <li><a href="/blog/healthcare-costs-retirement/">Healthcare costs in retirement</a> — the bills that remain after a provincial drug plan pays.</li>
        <li><a href="/blog/provincial-benefits-programs-canada/">Provincial benefits</a> — how to tell a provincial income test from a federal one.</li>
        <li><a href="/blog/canadian-dental-care-plan-eligibility/">Canadian Dental Care Plan</a> — a federal dental test, not a drug formulary.</li>
        <li><a href="/blog/travel-medical-insurance-canada/">Travel medical insurance</a> — care outside Canada, which these formularies do not replace.</li>
        <li><a href="/blog/long-term-care-costs/">Long-term care costs</a> — facility co-payments, which are not this deductible.</li>
        <li><a href="/blog/canadian-insurance-planning-guide/">Insurance planning guide</a> — the order of policies around a group health plan.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The group plan and the provincial plan are two different contracts.</strong></p>
        <p>The Canadian Insurance Guide walks through health, dental, disability, life and travel coverage, including what a workplace plan does and does not replace. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">See the Insurance Guide</a>
    </div>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/vision-care-coverage-canada/">Vision care coverage</a></li>
        <li><a href="/blog/hearing-aid-coverage-canada/">Hearing aid coverage</a></li>
        <li><a href="/blog/ambulance-fees-canada/">Ambulance fees</a></li>
    </ul>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const provincialDrugPlansCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'health-dental',
  slug: 'provincial-drug-plans-canada',
  title: "Provincial Drug Plans in Canada: Who's Covered and What You Pay",
  excerpt:
    'Each province and territory runs its own public drug plan. Deductibles, co-payments and private-plan rules from government pages, including Ontario, B.C., Quebec and the territories.',
  content,
});
