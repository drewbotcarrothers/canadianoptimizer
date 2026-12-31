import { batchFooter, batchPost } from './types';

const D = '2026-12-13';
const HUB = '/category/government-benefits/provincial-programs/';
const ELIG = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/eligibility/';
const CALC = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/calculation-of-the-credit/';
const CLAIM = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/claiming-the-tax-credit/';
const LINE = 'https://www.revenuquebec.ca/en/citizens/income-tax-return/completing-your-income-tax-return/line-by-line-help/solidarity-tax-credit/';
const QST = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/components-of-the-solidarity-tax-credit/qst-component/';
const HOUSING = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/components-of-the-solidarity-tax-credit/housing-component/';
const NORTH = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/components-of-the-solidarity-tax-credit/component-for-individuals-living-in-northern-villages/';
const COMP = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/components-of-the-solidarity-tax-credit/';
const DEBT = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/situations-limiting-the-use-of-solidarity-tax-credit-payments-to-offset-a-debt-to-the-government/';
const PARAMS = 'https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/finances/publications-adm/parametres/AUTEN_IncomeTax2026.pdf';
const SCHED = 'https://www.revenuquebec.ca/documents/en/formulaires/tp/2025-12/TP-1.D.D-V(2025-12).pdf';
const GUIDE = 'https://www.revenuquebec.ca/documents/en/formulaires/tp/2025-12/TP-1.G-V(2025-12).pdf';

const disclaimer = `General education, not tax or benefits advice. Amounts, income caps, ages and payment rules are from Revenu Québec pages, Schedule D (TP-1.D.D-V, 2025-12), the 2025 income tax guide (TP-1.G-V) and the Ministère des Finances parameters of the personal income tax system for 2026, read on December 13, 2026. The period named on those pages is July 2026 to June 2027, based on the situation on December 31, 2025. The person who lived alone is a labelled example. The $40,000 of family income was chosen for the example. It is not a typical household and it is not a notice from Revenu Québec. The $1,281 figure is the sum of three published component amounts. Revenu Québec calculates the credit. The parameters table and the calculation page do not print a reduction percentage, so this page does not apply one. Confirm the notice.`;

const content = `<div class="container">

    <div class="hook">
        Quebec pays one refundable credit in up to three parts. <span class="highlight">The solidarity tax credit for July 2026 to June 2027 is based on December 31, 2025, and it is claimed on the Quebec return.</span> The caps and the components are in the <a href="${HUB}">provincial programs hub</a>.
    </div>

    <p>The Quebec solidarity tax credit for July 2026 to June 2027 adds a QST component, a housing component and, in 14 northern villages, a third component. Revenu Québec uses your situation on December 31, 2025. Claim it on Schedule D of the 2025 return and register for direct deposit. Family income at or above the published cap means no credit, unless the home is in a northern village.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The payment period on the Revenu Québec pages read today is July 2026 to June 2027. The test date is December 31, 2025. The return that feeds it is the 2025 Quebec return.</li>
            <li>The Ministère des Finances parameters table for that period prints a QST basic amount of $363, a spouse amount of $363, an extra $172 for a person living alone, housing of $746 or $906, and northern-village amounts of $2,134 per adult and $461 per child.</li>
            <li>An individual without a spouse is cut off at family income of $64,545. A couple starts from $70,395. Each dependent child for whom the Family Allowance was paid adds $2,634 to those caps. A northern-village home skips that table.</li>
            <li>Schedule D, or the same claim in My Account, is what unlocks more than the basic QST amount and the spouse amount. Direct deposit is required as a rule. The year's total decides whether the credit is monthly, quarterly or one July payment.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#qualify">Who qualifies</a></li>
            <li><a href="#parts">The three components</a></li>
            <li><a href="#income">Family income and the cap</a></li>
            <li><a href="#example">A labelled household</a></li>
            <li><a href="#apply">Schedule D and direct deposit</a></li>
            <li><a href="#paid">How often it is paid</a></li>
            <li><a href="#stops">Months you do not get</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="qualify">Who qualifies for the Quebec solidarity tax credit?</h2>
    <p>You may qualify for July 2026 to June 2027 if you met every requirement on December 31, 2025. <a href="${ELIG}">Revenu Québec's eligibility page</a> lists three. You were 18 or older. If you were younger than 18, you had a spouse, you were the father or mother of a child who lived with you, or a court or other competent authority had recognized you as an emancipated minor. You were resident in Quebec. And you or your spouse was a Canadian citizen, a permanent resident or a protected person within the meaning of the Immigration and Refugee Protection Act, or a temporary resident or holder of a temporary resident permit who had been living in Canada for the last 18 months.</p>
    <p>The same page lists three situations that end eligibility even when those tests are met. You were confined to a prison or similar institution on December 31, 2025, and in 2025 you were confined for one or more periods totalling more than 183 days. Retraite Québec paid the Family Allowance for you for December 2025, unless you turned 18 during that month. Or you and your spouse, if you had one, were refugee protection claimants on December 31, 2025. Meeting the age and residence tests is not enough if one of those three applies.</p>
    <p>Family income can still reduce the credit to zero. The eligibility page says you will not receive the credit if family income is equal to or greater than the eligibility cap, and it points to the calculation page for that cap. A home in a northern village is the exception the calculation page prints: ignore the maximum-family-income table and complete Schedule D. The credit is not the <a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit</a>, which is a different province's combination of credits, and it is not the federal groceries benefit. Those have their own notices. The map of which test belongs to which government is the <a href="/blog/provincial-benefits-programs-canada/">provincial benefits page</a>.</p>
    <p>Schedule D defines the words the form uses. A spouse is someone you have not been living separate and apart from for 90 days or more because the relationship broke down, and to whom you are married, with whom you are in a civil union, or who is your de facto spouse. A de facto spouse is living in a conjugal relationship and is the parent of a child of whom you are also the parent, or has been living in a conjugal relationship with you for at least 12 consecutive months. A separation of fewer than 90 days does not interrupt that 12-month period. The form, not a federal marital-status line, is the definition for this credit.</p>

    <h2 id="parts">What are the three parts, and what are the July 2026 to June 2027 amounts?</h2>
    <p>Three components, and you do not need all of them. <a href="${COMP}">Revenu Québec's components page</a> lists the housing component, the QST component and the component for individuals living in northern villages. You can claim the credit even if the dwelling on December 31, 2025 was not eligible, including low-rental housing (HLM). In that case only the QST component is counted, plus the northern-village component if it applies.</p>
    <p>The dollar amounts for the period are in Table 4 of the <a href="${PARAMS}">Ministère des Finances parameters of the personal income tax system for 2026</a> (legal deposit November 2025). That table prints a July 2026 to June 2027 column beside the previous July 2025 to June 2026 column. The current column is the one this page uses. The QST basic amount is $363. The amount for a spouse is $363. The additional amount for a person living alone is $172. Housing is $906 for a couple, $746 for a person living alone or a single-parent family, and $158 for each dependent child. The northern-village amount is $2,134 per adult and $461 for each dependent child. The same table prints a solidarity tax credit reduction threshold of $43,195 for July 2026 to June 2027. The previous column's basic QST amount is $356, and its reduction threshold is $42,325. Those earlier figures are not the current period.</p>
    <p>The <a href="${QST}">QST component page</a> describes the purpose, not a second set of dollars. It offsets the effect of the Quebec sales tax on buying power. The additional amount for a person living alone requires that you lived alone in a dwelling throughout the previous year. For July 2026 to June 2027, that means from January 1 through December 31, 2025. You are considered to have lived alone if you lived with only one or more people under 18. A single parent who lived only with children under 18 can meet that test. Someone who lived with another adult for part of 2025 does not, on the wording of that page.</p>
    <p>The housing component is the one that needs proof. <a href="${HOUSING}">The housing page</a> says you or your spouse had to be the owner, tenant or subtenant of an eligible dwelling on December 31, 2025. A tenant or subtenant enters the dwelling number from box A of the RL-31 slip and the number of tenants or co-tenants from box B. An owner enters the roll number or cadastral designation (the numéro matricule or désignation cadastrale) shown on the municipal tax bill. Schedule D also asks an owner for the number of owners living in the dwelling. The housing page does not print that count. If the RL-31 slip has not arrived by mid-March 2026, contact the landlord. Schedule D says the same, and it adds that in a territory where municipal tax bills are not issued, the owner uses the RL-31 path instead. The parameters table prints one housing amount for a person living alone or a single-parent family and a different amount for a couple. It does not print a step that divides those amounts by the number of occupants. Schedule D collects that number. Revenu Québec does the calculation. This page does not invent a split the table does not print.</p>
    <p>Schedule D also says what is not an eligible dwelling. Low-rental housing within the meaning of the Civil Code of Québec, including an HLM or a dwelling for which the Société d'habitation du Québec pays an amount toward the rent, is out. So is a dwelling in a facility where a public institution, or a private institution under agreement, operates a hospital centre, a CHSLD or a rehabilitation centre. A dwelling for which an amount is paid toward rent under a program governed by the National Housing Act, including a dwelling in a housing cooperative, is out. A room in the landlord's principal residence is out when fewer than three rooms are rented or offered for rent, unless the room has a separate entrance from the outside or sanitary facilities separate from the landlord's. A room in a hotel or rooming house leased for fewer than 60 consecutive days is out. A room in a hotel or rooming house is also not a "dwelling" under the form's definition, which requires a place where a person ordinarily eats and sleeps and that has kitchen and bathroom facilities. Living in an ineligible dwelling does not by itself erase the QST component.</p>
    <p>The northern-village component is a cost-of-living amount, not a second housing credit you can claim from Montreal. <a href="${NORTH}">Revenu Québec lists 14 northern villages</a>, territories constituted as a municipality under the Act respecting Northern villages and the Kativik Regional Government: Akulivik, Aupaluk, Inukjuak, Ivujivik, Kangiqsualujjuaq, Kangiqsujuaq, Kangirsuk, Kuujjuaq, Kuujjuarapik, Puvirnituq, Quaqtaq, Salluit, Tasiujaq and Umiujaq. The 2025 guide repeats that list. The parameters table's amount per adult for July 2026 to June 2027 is $2,134, and the amount for each dependent child is $461. If the principal residence is in one of those villages, the calculation page says to ignore the maximum-family-income table and complete Schedule D.</p>
    <p>The 2025 income tax guide's solidarity page still shows a callout of $356, with a note that the amount may vary. That $356 matches the parameters table's basic QST amount for July 2025 to June 2026, not the $363 in the July 2026 to June 2027 column. Use the column that names the period you are being paid for. A notice for July 2026 to June 2027 should be read against the $363 column.</p>

    <h2 id="income">What family income cuts the credit off?</h2>
    <p>Family income at or above the maximum for your situation means no solidarity tax credit, unless the home is in a northern village. <a href="${CALC}">The calculation page</a> says family income is the amount on line 275 of your return plus, if you had a spouse on December 31, 2025, line 275 of your spouse's return. If that total is equal to or greater than the maximum in the table, you will not receive the credit. If it is less, complete Schedule D so Revenu Québec can determine the amount. The <a href="${LINE}">line-by-line page</a> prints the same instruction.</p>
    <p>The maximums on that page, for the situation on December 31, 2025, are these. An individual with a spouse has a basic amount of $70,395, plus $2,634 for each dependent child. A single-parent family has a basic amount of $64,545, plus $2,634 for each dependent child. An individual without a spouse has a maximum family income of $64,545, and the child column is marked not applicable. The $2,634 is entered for each child for whom you or your spouse received the Family Allowance from Retraite Québec for December 2025, and the same amount for each child born or adopted in December 2025 for whom the Family Allowance was received for January 2026. The page leaves the couple and single-parent totals as "to be determined" once the children are counted. It does not print one number that already includes a child.</p>
    <p>The parameters table's reduction threshold of $43,195 is a different line from those caps. Revenu Québec's calculation page says the total of the components may be reduced on the basis of family income. Neither that page nor Table 4 prints the percentage used for the reduction. This page does not supply a percentage the sources do not print. What the sources do print is the threshold, the component amounts, and the family-income levels at which the credit is not paid at all. A household at or above its maximum family income is at zero, on the calculation page's rule, unless the residence is a northern village. A household under the maximum completes Schedule D and receives a notice.</p>
    <p>If you or your spouse on December 31, 2025 was not resident in Canada for all or part of 2025, family income includes all income earned in the year, including income earned while not resident in Canada. That rule is on the line-by-line page. It is the opposite of ignoring foreign income. The federal return has its own newcomer rules. The Quebec credit uses line 275, with that worldwide add-on when the year of residence was partial. Someone who arrived during 2025 and is claiming the July 2026 to June 2027 period should read that sentence before assuming only Quebec wages count. The first-year federal forms are the <a href="/blog/benefits-for-newcomers-canada/">newcomer benefits page</a>.</p>

    <h2 id="example">What do the published amounts add up to for one person living alone?</h2>
    <p>The household below is a labelled example. The income was chosen so it sits under two published lines at once: the reduction threshold and the maximum for an individual without a spouse. It is not a median, and it is not a promise of a deposit.</p>
    <p class="did-you-know" data-info-gain>Labelled example, not a notice: a person who lived alone all of 2025 in an eligible dwelling, with no spouse, no children and no northern-village residence, has published July 2026 to June 2027 components of $363, $172 and $746. Those three amounts add to $1,281. The example family income is $40,000, which is under the published reduction threshold of $43,195 and under the $64,545 cap for an individual without a spouse. Revenu Québec does not print a reduction percentage on the calculation page, so this example does not apply one.</p>
    <div class="example-box">
        <div class="example-title">Example: one adult, lived alone all of 2025, eligible dwelling, not a northern village</div>
        <p>The person was 18 or older on December 31, 2025, resident in Quebec, and a Canadian citizen. They were not confined to a prison. They lived alone in an eligible dwelling from January 1 through December 31, 2025, so the QST page's additional amount can apply. They were a tenant. They were not in any of the 14 northern villages, so the northern amount is not in the sum. Family income on line 275 is $40,000. That figure is an example income, not a statistic.</p>
        <p>The parameters table's July 2026 to June 2027 column gives a QST basic amount of $363, an additional amount for a person living alone of $172, and a housing amount for a person living alone of $746. There is no spouse amount and no per-child housing amount in this example. Adding the three published amounts gives $1,281. That addition is ours. Revenu Québec's notice is the official result.</p>
        <p>The example income of $40,000 is below the reduction threshold of $43,195 in the same parameters table, and below the $64,545 maximum family income the calculation page prints for an individual without a spouse. The calculation page says the total of the components may be reduced on the basis of family income. It does not print the rate. This example stops at the sum of the components and does not subtract a percentage. If the year's credit is that $1,281 sum, the payment-frequency table places an amount of $800 or more on a monthly schedule, paid within the first five days of the month. A couple should not reuse $1,281. A couple's housing amount in the table is $906, and the QST column includes a spouse amount of $363 as well as the basic amount.</p>
    </div>
    <p>Someone who files the return and skips Schedule D does not get this sum even if the facts match. The claiming page says that without Schedule D, or the same claim in My Account, an eligible person receives only the basic amount of the QST component and, if applicable, the spousal amount. In this example that would leave the $363 basic amount, not the $172 and not the $746. The housing component and the living-alone amount are the reason the schedule exists.</p>

    <h2 id="apply">How do you claim it, and is direct deposit required?</h2>
    <p>File the 2025 Quebec income tax return and complete Schedule D, or claim the credit in My Account for individuals. <a href="${CLAIM}">The claiming page</a> says that is how you receive the full amount of each component. The return alone, without the schedule, pays only the basic QST amount and the spouse amount if it applies. As a rule, you must have registered for direct deposit to receive the credit. A claim is not treated as complete without that registration. The line-by-line page says the same, and it adds that if you are not registered for direct deposit you must include the registration when you claim the credit.</p>
    <p>The line-by-line page lists three ways to register if you have not already. Use the Register for Direct Deposit online service, which requires My Account for individuals. Enclose with the return a voided cheque that bears your name and social insurance number, from an account at a financial institution with an establishment in Canada. Or complete form LM-3-V, Request for Direct Deposit. The eligibility page says to tell Revenu Québec when the banking information changes. You will lose eligibility for the July 2026 to June 2027 payment period if they are unable to deposit the credit by January 1, 2030. That page says to contact them if you do not have a bank account.</p>
    <p>If you had a spouse who lived with you on December 31, 2025, only one of you completes Schedule D for both. If you had a spouse who did not live with you, for example because one of you lived permanently in a CHSLD, each of you completes a separate Schedule D. A person who became resident in Quebec in 2025 must complete Schedule D of the 2025 return to claim the credit for July 2026 to June 2027. A bankruptcy is claimed on the return for the period after the bankruptcy, and the income used is the income of that same period.</p>
    <p>A wrong or incomplete Schedule D is fixed by sending a new complete Schedule D with form TP-1.R-V, Request for an Adjustment to an Income Tax Return, or by correcting the file in the solidarity tax credit service in My Account. Do not assume a second full return is the path the page describes. The deadline for the full credit for a payment period is four years after the end of the taxation year used to calculate it. Because July 2026 to June 2027 is based on the 2025 taxation year, the line-by-line page says you must claim it by December 31, 2029. Earlier payment periods have their own deadlines on the claiming page. The 2024 return's claim, for July 1, 2025 to June 30, 2026, runs until December 31, 2028. This page does not relist every prior year.</p>
    <p>Revenu Québec sends a notice showing the credit for July 2026 to June 2027 and the information used to calculate it. Documents arrive by mail unless you consent, in My Account, to receive them only online. That consent lasts until you revoke it. The online file shows the date and amount of the last direct deposit, the notices, and a way to complete or change the claim. Signing in is a Quebec account, not the federal one described in <a href="/blog/cra-my-account-guide/">CRA My Account</a>. You still file a federal return for federal benefits. The Quebec credit does not replace that filing.</p>

    <h2 id="paid">How often is the solidarity tax credit paid?</h2>
    <p>The year's total decides the rhythm. The <a href="${LINE}">line-by-line page</a> and the 2025 guide print the same table. A tax credit of $800 or more is paid once a month. A credit from $241 to $799 is paid four times a year, in July, October, January and April. A credit of $240 or less is paid once a year, in July. The payment arrives within the first five days of the month. If you do not file Schedule D, you may not get the first payment until the fall. The guide's wording matches that table, including the $800 line, the $241 to $799 band and the $240 line.</p>
    <p>There is no election, on the pages read today, to delay a large credit into a single June payment. That choice belongs to other provincial credits. Here the amount sorts you into monthly, four times a year, or one July payment. A credit that lands on $800 is in the monthly row, because that row is "$800 or more." A credit of $240 is in the once-a-year row. The band between them is the quarterly row. Revenu Québec's notice is what confirms which row you are in after they apply whatever reduction the file requires.</p>
    <p>The federal calendar beside these dates is <a href="/blog/canada-benefit-payment-dates/">Canada benefit payment dates</a>. A Quebec deposit in the first five days of a month is not the federal groceries payment and not the Canada child benefit. Stacking, in the sense of which income number moves which program, is the <a href="/blog/government-benefits-stacking-map-canada/">benefits stacking map</a>. This credit uses line 275 of the Quebec return. Federal benefits use adjusted family net income from the federal return. Do not treat one notice as the calculation of the other.</p>

    <h2 id="stops">When does a month's payment stop, and can it be taken for a debt?</h2>
    <p>You cannot receive the credit for a given month if, immediately before the first day of that month, you are no longer resident in Quebec or you are confined to a prison or similar institution. The line-by-line page says to call if that happens after you have already claimed. If your spouse received the credit for the couple and is confined, you can receive it instead, provided you meet the conditions and claim it. For a person who has died, payment stops in the month following the death. If your spouse received the credit for the couple and dies, you do not have to claim again for the current payment period. Revenu Québec pays the remaining amounts once it has been notified of the death, if you meet the eligibility requirements.</p>
    <p>A debt to the government can be paid from the credit, with a limit. <a href="${DEBT}">The debt page</a> says the Tax Administration Act allows solidarity tax credit payments to be used to pay a debt. If the family income used for the credit is less than the maximum in that page's table, no more than 50% of each payment is used. For the 2025 taxation year, the July 2026 to June 2027 period, that maximum family income is $26,190. The previous row, July 2025 to June 2026, is $25,665. The parameters table prints the same $26,190 as the maximum family income threshold at which only 50% of the credit can be allocated to a debt to the State. If you receive social assistance from the Ministère de l'Emploi et de la Solidarité sociale, the page says no more than 50% of each payment is used as well. The $26,190 line is about how much of a payment can be kept back for a debt. It is not the $43,195 reduction threshold and it is not the $64,545 eligibility cap.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>What period do the current solidarity tax credit amounts cover?</h3>
    <p>July 2026 to June 2027, based on your situation on December 31, 2025, and on the 2025 Quebec return. The parameters table's other column, July 2025 to June 2026, is the previous period. The guide's $356 callout matches that previous basic amount, not the $363 basic amount in the current column.</p>
    <h3>Do you have to live in an eligible dwelling to get anything?</h3>
    <p>No. Revenu Québec says you can still be eligible if you lived in an ineligible dwelling, such as an HLM, on December 31, 2025. Only the QST component is counted, plus the northern-village component if it applies. The housing amount is the part that requires an eligible dwelling and the RL-31 slip or the roll number.</p>
    <h3>What happens if you skip Schedule D?</h3>
    <p>You receive only the basic amount of the QST component and, if it applies, the spousal amount. The living-alone amount, the housing component and the northern-village component are the parts Schedule D, or the claim in My Account, is there to request. The first payment may also wait until the fall.</p>
    <h3>Is the credit paid every month?</h3>
    <p>Only when the year's credit is $800 or more. From $241 to $799 it is paid in July, October, January and April. At $240 or less it is one payment in July. Each payment is within the first five days of the month. Direct deposit is required as a rule.</p>
    <h3>Does a northern village use the $64,545 and $70,395 caps?</h3>
    <p>No. If your principal residence is in a northern village, the calculation page says to ignore the maximum-family-income table and complete Schedule D. The 14 villages are listed on Revenu Québec's northern-village page. The parameters table's amount per adult for July 2026 to June 2027 is $2,134.</p>
    <h3>Can the payment be used to pay a tax debt?</h3>
    <p>Yes, and the share is limited when family income is under a published line. For July 2026 to June 2027, if family income is under $26,190, no more than 50% of each payment is used to pay a debt to the government. Social assistance payments from the employment and social solidarity ministry bring the same 50% limit.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ELIG}">Revenu Québec: Eligibility for the solidarity tax credit</a>, reviewed December 13, 2026</li>
        <li><a href="${CALC}">Revenu Québec: Calculation of the solidarity tax credit</a>, reviewed December 13, 2026</li>
        <li><a href="${CLAIM}">Revenu Québec: Claiming the solidarity tax credit</a>, reviewed December 13, 2026</li>
        <li><a href="${LINE}">Revenu Québec: Solidarity tax credit, line-by-line help</a>, reviewed December 13, 2026</li>
        <li><a href="${COMP}">Revenu Québec: Components of the solidarity tax credit</a>, reviewed December 13, 2026</li>
        <li><a href="${QST}">Revenu Québec: QST component of the solidarity tax credit</a>, reviewed December 13, 2026</li>
        <li><a href="${HOUSING}">Revenu Québec: Housing component of the solidarity tax credit</a>, reviewed December 13, 2026</li>
        <li><a href="${NORTH}">Revenu Québec: Component for individuals living in northern villages</a>, reviewed December 13, 2026</li>
        <li><a href="${DEBT}">Revenu Québec: Using solidarity tax credit payments to offset a government debt</a>, reviewed December 13, 2026</li>
        <li><a href="${PARAMS}">Ministère des Finances du Québec: Parameters of the Personal Income Tax System for 2026 (Table 4)</a>, reviewed December 13, 2026</li>
        <li><a href="${SCHED}">Revenu Québec: Schedule D, Solidarity Tax Credit, TP-1.D.D-V (2025-12)</a>, reviewed December 13, 2026</li>
        <li><a href="${GUIDE}">Revenu Québec: Guide to the 2025 income tax return, TP-1.G-V (2025-12)</a>, reviewed December 13, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/provincial-benefits-programs-canada/">Provincial benefits</a> — how to tell a Quebec file from a federal one.</li>
        <li><a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit</a> — another province's combined credit, with its own form.</li>
        <li><a href="/blog/bc-family-benefit-guide/">B.C. family benefit</a> — a child payment, not a sales-tax credit.</li>
        <li><a href="/blog/alberta-child-and-family-benefit-guide/">Alberta child and family benefit</a> — a quarterly child benefit with its own income test.</li>
        <li><a href="/blog/gst-hst-credit-groceries-essentials-benefit/">Canada Groceries and Essentials Benefit</a> — the federal credit a Quebec return does not replace.</li>
        <li><a href="/blog/benefits-for-newcomers-canada/">Benefits for newcomers</a> — the federal forms for a first year in Canada, including a move to Quebec.</li>
        <li><a href="/blog/canada-benefit-payment-dates/">Canada benefit payment dates</a> — the federal calendar beside the first five days of the month.</li>
        <li><a href="/blog/government-benefits-stacking-map-canada/">Benefits stacking map</a> — which income number moves which program.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The Quebec credit still sits beside a federal return.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, including the credits that are paid from the federal return a Quebec household still files. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/ontario-trillium-benefit-guide/">Ontario Trillium Benefit: OEPTC, NOEC and the sales tax credit explained</a> &middot; <a href="/blog/bc-family-benefit-guide/">B.C. family benefit: 2026–27 amounts, thresholds and payments</a> &middot; <a href="/blog/alberta-child-and-family-benefit-guide/">Alberta child and family benefit: amounts and how it is paid</a> &middot; <a href="/blog/provincial-benefits-programs-canada/">Provincial benefits: a map of tests, not a directory</a> &middot; <a href="/blog/gst-hst-credit-groceries-essentials-benefit/">Canada Groceries and Essentials Benefit</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/ontario-guaranteed-annual-income-system-gains/">Ontario GAINS: 2026–27 rates and income limits</a></li>
        <li><a href="/blog/bc-senior-supplement-guide/">BC Senior's Supplement: 2026 rates and eligibility</a></li>
        <li><a href="/blog/saskatchewan-low-income-tax-credit-guide/">Saskatchewan Low-Income Tax Credit (SLITC)</a></li>
        <li><a href="/blog/nova-scotia-affordable-living-tax-credit-guide/">Nova Scotia Affordable Living Tax Credit (NSALTC)</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const quebecSolidarityTaxCreditPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'provincial-programs',
  slug: 'quebec-solidarity-tax-credit',
  title: 'Quebec Solidarity Tax Credit: Who Qualifies and How Much You Get',
  excerpt:
    'The Quebec solidarity tax credit for July 2026 to June 2027 has QST, housing and northern-village parts. Amounts, income caps, Schedule D and how often it is paid.',
  content,
});
