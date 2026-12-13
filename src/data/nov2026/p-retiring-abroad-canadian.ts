import { batchFooter, batchPost } from './types';

const D = '2026-12-13';
const HUB = '/category/retirement/retirement-planning/';
const QUAL = 'https://www.canada.ca/en/services/benefits/publicpensions/international/qualify.html';
const AGR = 'https://www.canada.ca/en/services/benefits/publicpensions/international/agreements.html';
const TAX = 'https://www.canada.ca/en/services/benefits/publicpensions/international/taxes.html';
const RES = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/determining-your-residency-status.html';
const NR73 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/nr73.html';
const LEAVE = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/leaving-canada-emigrants.html';
const S217 = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/electing-under-section-217.html';
const WHO = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/electing-under-section-217/who-file.html';
const OASRI = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/old-security-return-income-oasri.html';
const RECOV = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/recovery-tax.html';
const T4061 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4061/nr4-non-resident-tax-withholding-remitting-reporting.html';
const OHIP = 'https://www.ontario.ca/page/apply-ohip-and-get-health-card';
const AB = 'https://www.alberta.ca/ahcip-absence-from-alberta';

const disclaimer = `General education, not tax, benefits, immigration or medical advice. Residence tests, pension payment rules, withholding, the Old Age Security Return of Income, and the health-card day counts come from the government pages linked below, read on December 13, 2026. The OASRI arithmetic in the worked box is the CRA page's own example for the 2025 tax year, not a household on this site. The checklist is a reading order for those pages. It is not a filing determination. A treaty rate for a country that is not named in a sentence here is on the international taxes page, which this article does not reprint. Provincial health coverage after a permanent move is the presence test each province prints. It is not a promise of emergency care abroad.`;

const content = `<div class="container">

    <div class="hook">
        A retirement outside Canada is a stack of notices, not a change of address. <span class="highlight">Pensions, tax residency, withholding and the health card each have their own test, and failing one does not settle the others.</span> The planning questions are in our <a href="${HUB}">retirement planning hub</a>.
    </div>

    <p>On the <a href="${QUAL}">qualify page</a>, CPP can be paid outside Canada after one valid contribution once you are 60. OAS paid outside Canada needs 20 years of Canadian residence after age 18, or an agreement that fills that test. A move also raises residency, Part XIII tax on pensions, and the provincial health card. The checklist names the filings those pages require.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Tax residency follows residential ties. <a href="${LEAVE}">Leaving Canada</a> says you usually become a non-resident on the latest of the day you leave, the day your spouse or common-law partner and dependants leave, and the day you become a resident of the country you settle in. <a href="${NR73}">Form NR73</a> asks the CRA for an opinion. It is not what creates the status.</li>
            <li>The <a href="${QUAL}">international qualify page</a> says CPP retirement can be paid outside Canada. OAS paid outside Canada needs 20 years in Canada after age 18. The fraction of a full pension, and the country-by-country withholding table, are <a href="/blog/oas-living-outside-canada/">OAS and CPP if you live outside Canada</a>.</li>
            <li><a href="${TAX}">Service Canada's taxes page</a> says non-resident tax on monthly OAS and CPP is 25% unless a treaty sets another rate, and that an NR4 slip arrives the next year. <a href="${T4061}">Guide T4061</a> states the same 25% Part XIII rate for amounts taxable under that Part, and it lists RRIF periodic payments and RRIF lump-sum payments among the NR4 income codes.</li>
            <li>Non-residents who must file the <a href="${OASRI}">Old Age Security Return of Income</a> for 2025 file by April 30, 2026. The recovery-tax threshold on that page for 2025 is $93,454. Residents of the countries on the page's treaty list, including the United States and the United Kingdom, generally do not file it if the other conditions on the list are met.</li>
            <li><a href="${OHIP}">Ontario</a> says you may have to reapply for OHIP after more than 212 days outside the province in any 12-month period. <a href="${AB}">Alberta</a> says to contact AHCIP if you will not be physically present for at least 183 days in a 12-month period. A winter trip that stays inside a temporary-absence rule is <a href="/blog/snowbird-health-coverage-absence-rules-canada/">snowbird health coverage</a>, not this page.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#resident">Residency and Form NR73</a></li>
            <li><a href="#pensions">OAS, CPP and agreements</a></li>
            <li><a href="#withholding">Part XIII, the NR4 and section 217</a></li>
            <li><a href="#oasri">The OAS return of income</a></li>
            <li><a href="#health">Ontario and Alberta health cards</a></li>
            <li><a href="#checklist">What to file and notify</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="resident">When do you become a non-resident for tax?</h2>
    <p>When you sever residential ties, not when a form is stamped. <a href="${RES}">The CRA's residency page</a> says significant residential ties are a home in Canada, a spouse or common-law partner in Canada, and dependants in Canada. Secondary ties that may count include personal property such as a car or furniture, social memberships, Canadian bank accounts or credit cards, a Canadian driver's licence, a Canadian passport, and provincial or territorial health insurance. The page says the list is general and points the detail to Income Tax Folio S5-F1-C1.</p>
    <p><a href="${LEAVE}">Leaving Canada (emigrants)</a> says you are generally an emigrant if you leave to live in another country and you sever those ties. Severing, on that page, can mean giving up the Canadian home and establishing a permanent home elsewhere, your spouse or common-law partner or dependants leaving, and disposing of personal property and social ties in Canada while establishing them in the other country. If you keep residential ties, the page says you are usually a factual resident, not an emigrant. If you are also a resident of a treaty country, you may be a deemed non-resident, and deemed non-residents follow the same rules as emigrants.</p>
    <p>The date is the latest of three dates on that <a href="${LEAVE}">emigrants page</a>, for someone who leaves to settle elsewhere: the date you leave Canada, the date your spouse or common-law partner and dependants leave, and the date you become a resident of the country you settle in. A person who lived in the other country before Canada, and who leaves to resettle there, usually becomes a non-resident on the date of leaving, even if a spouse or common-law partner stays behind temporarily to sell the home. The page's interactive tool, and the residency page, both tell many fact patterns to file <a href="${NR73}">Form NR73</a>, Determination of Residency Status (leaving Canada), when the person wants the CRA's opinion. The form page says to complete it if you have left or plan to leave, temporarily or permanently, and you need help determining status. Filing it does not, on that page, replace the tie test.</p>
    <p>For the year you leave, <a href="${LEAVE}">the emigrants page</a> says to use the tax package for the province or territory where you lived on the departure date, enter that date on page 1, and report world income for the resident part of the year. After departure, Canadian tax is on Canadian-source income, and only some of that income goes on the return. The rest is withholding at source. If you still have Canadian bank accounts or amounts paid from Canada, the page says you must tell Canadian payers and financial institutions that you are no longer a resident. If you do not have to file, it still says to tell the CRA the date you left. Benefits such as the Canada child benefit generally stop, and the page says to contact the CRA if one keeps arriving.</p>

    <h2 id="pensions">Can OAS and CPP be paid after you leave?</h2>
    <p>CPP retirement can. OAS can if the longer residence test, or an agreement, is met. The <a href="${QUAL}">qualify page</a> puts CPP retirement at a minimum of one valid contribution, and it says that pension can be paid outside Canada. The other eligibility lines on that page are age, at least 60, and a valid contribution from work in Canada or from credits after a divorce or separation. OAS paid while living outside Canada requires that you were a Canadian citizen or a legal resident on the day before you left, and that you resided in Canada for at least 20 years since age 18. Living in Canada, the same page's floor is 10 years after age 18, and you must be a citizen or legal resident when the application is approved. How those years become a fraction of a full pension is the other article, <a href="/blog/oas-living-outside-canada/">OAS and CPP outside Canada</a>. This page does not recompute that fraction.</p>
    <p>An agreement can fill a residence or contribution gap. It does not raise the Canadian payment. <a href="${AGR}">The agreements page</a> says a social security agreement coordinates similar programs so periods abroad can help you meet a minimum, and that the payment stays based on contributions or residence in each country. Its OAS example is Thomas, age 65, with 16 years in Canada after turning 18, who moved back to Austria. The page says the usual rule is 20 years of Canadian residence to receive Old Age Security while living outside Canada, and that the Austria agreement lets him count adult years in Austria toward that 20-year test. The payment, the page says, is still based only on the 16 years in Canada. The same page's country index includes the United States and the United Kingdom, among others. A country with no agreement does not block an application. The page says to apply anyway and let each country decide.</p>
    <p>The qualify table also says the Guaranteed Income Supplement, the Allowance, and the Allowance for the Survivor require life in Canada, and that they are payable abroad for six months. That is a different clock from the OAS 20-year test. Someone who keeps OAS after a permanent move should not assume the supplement continues. Application timing for the pension itself, including deferral, is <a href="/blog/how-to-apply-for-oas/">how to apply for OAS</a> and <a href="/blog/cpp-when-to-take-canada/">when to take CPP</a>. Those choices are about the start date. They are not the departure file.</p>

    <h2 id="withholding">What Canadian tax is withheld on CPP, OAS and a RRIF?</h2>
    <p>Part XIII tax, taken off the payment, is usually the final Canadian tax on that income unless you elect otherwise. <a href="${TAX}">Service Canada's taxes page</a> says monthly OAS and CPP benefits may face non-resident tax at 25% unless a treaty reduces or eliminates it, and that the tax is deducted from the benefit. The country table on that page is long. Two rows a retiree often asks about are printed there in full: the United States is 0% on OAS benefits, 0% on CPP or QPP pensions, and 0% on CPP or QPP death benefits. The United Kingdom is 0% on OAS benefits, 0% on CPP or QPP pensions, and 25% on CPP or QPP death benefits. The table's last row, all other countries, is 25% on each of those three columns. A country between those rows can be 15% or another printed rate. This article does not copy the rest of the table. The live companion page links it.</p>
    <p>A RRIF is not on that Service Canada table. <a href="${T4061}">Guide T4061</a> says non-residents pay 25% on amounts taxable under Part XIII, unless the Income Tax Act or a treaty lowers the rate or exempts the amount. The same guide's NR4 income-code list includes RRIF periodic payments and RRIF lump-sum payments. The line under those codes tells the payer to contact the CRA for information about RRIF payments to a non-resident, rather than printing a second rate beside the code. This page does not invent a RRIF rate other than that Part XIII 25% rule. Withholding on a resident's RRIF, which skips the minimum, is a different statute and is <a href="/blog/rrif-withdrawal-withholding-tax-canada/">RRIF withdrawal withholding</a>. What leaving does to the RRSP and the TFSA themselves is <a href="/blog/investing-when-leaving-canada-tfsa-rrsp/">leaving Canada with a TFSA and an RRSP</a>.</p>
    <p>The slip is the NR4. <a href="${TAX}">The taxes page</a> says that early each year a non-resident receives an NR4 showing OAS or CPP paid in the previous year, that the slip is included with the annual return, and that a mailed slip that has not arrived by February 28 is a reason to contact International Social Security Agreements. Online slips can be viewed as early as February 1. A reduction of withholding, where a treaty exemption is not automatic, uses Form NR5. The page says to submit the NR5 by October 31 so that, once approved, the lower withholding starts in January of the following year. An approved NR5 is valid for five years unless income changes, and a second pension requires a new NR5. The page also says that if you live in a treaty country you do not need to ask for the treaty rate on the payment to be applied, because it is applied when you file. Read that sentence against the country row. A 0% row and a 25% row are not the same instruction.</p>
    <p>Section 217 is the election to put certain Canadian-source income on a return and be taxed at resident rates, which can refund some or all of the Part XIII tax. <a href="${S217}">The election page</a> says the withheld tax is usually your final obligation, and that electing under section 217 lets you pay at the same rates as residents. <a href="${WHO}">Who can elect</a> lists the income: the OAS pension, CPP and QPP benefits, most superannuation and pension benefits, and most RRSP, PRPP and RRIF income, among other items. Do not include supplements under the Old Age Security Act. If you emigrated in 2025, the page says the election applies to Canadian-source income received after you left. The OASRI, below, can still be required even when you do not elect. They are two filings.</p>

    <h2 id="oasri">Who files the Old Age Security Return of Income?</h2>
    <p>A non-resident who is paid OAS, unless a treaty exception on the page applies. <a href="${OASRI}">The OASRI page</a> says you must file if you are a non-resident senior receiving OAS, and that recovery tax generally applies to non-residents unless a treaty limits or eliminates it. You do not file for the year if you were a resident of a listed country at the end of the year, you received OAS during 2025, and you do not plan to move before July 1, 2027 to a country that is not on the list. The list on that page includes the United States and the United Kingdom. Separate notes say a Brazilian national who was resident in Brazil in 2025 does not file, and a resident of the Philippines in 2025 does not file if total 2025 Canadian pensions were $5,000 or less. The page says the return is only used for recovery tax. The CRA does not compute other Canadian income tax from it, and the CRA does not issue the OAS payment.</p>
    <p>The threshold on that page for the 2025 tax year is $93,454 of net world income. Net world income is Canadian and foreign income, after allowable deductions, with no reduction for tax already withheld. The recovery tax rate is 15% of income above the threshold, and it cannot exceed OAS pension income, including supplements, received in the year. Non-resident tax and recovery tax together cannot exceed that OAS income either. The chart then multiplies the lesser of those two amounts by 75% and puts the result on line 23500. <a href="${RECOV}">Service Canada's recovery-tax page</a> states the same $93,454 threshold for 2025 and a 15% repayment, and it says its own dollar example is not official. Use the OASRI chart. The Service Canada page also says you must pay the recovery tax if net world income is over the threshold and you live where non-resident tax on Canadian pensions is 25% or more, and that you do not file the return if that non-resident tax is lower than 25%.</p>
    <div class="example-box">
        <p>The CRA's own example on the <a href="${OASRI}">OASRI page</a>, for the 2025 tax year, not a household invented here. OAS pension income of $5,000. Net world income of $94,779. Income above the $93,454 threshold is $1,325. Fifteen percent of $1,325 is $198.75. That amount is less than the $5,000 of OAS, so the lesser amount is $198.75. Seventy-five percent of $198.75 is $149.06, which the page calls the recovery tax for 2025. If the tax applies, monthly OAS from the July 2026 payment might have recovery tax deducted. The 2025 return is due April 30, 2026. A late return with a balance owing draws a penalty of 5% of the balance plus 1% for each full month late, up to 12 months, with a higher penalty if a late-filing penalty was charged for 2022, 2023 or 2024.</p>
    </div>
    <p>Filing on time also keeps the pension from being suspended. <a href="${OASRI}">The OASRI page</a> and <a href="${RECOV}">the Service Canada page</a> both say that if the return is not in, OAS payments stop beginning in July. The Service Canada page says the form and an NR4 OAS slip arrive in January, and that the NR4 shows OAS paid and tax deducted. Recovery tax for a resident, and the GIS interaction, are <a href="/blog/oas-gis-clawback-canada/">OAS clawback and the GIS</a>. The non-resident return is this filing, not that resident worksheet.</p>

    <h2 id="health">What happens to a provincial health card?</h2>
    <p>The card is a presence test, and a permanent move fails a temporary-absence rule. <a href="${OHIP}">Ontario's apply page</a>, updated November 9, 2026, says that if you have been outside Ontario for more than 212 days in any 12-month period, you may have to reapply for OHIP at a ServiceOntario centre. The same page's qualification test is physical presence in Ontario for 153 days in any 12-month period, plus 153 days of the first 183 days after you began living in the province, and Ontario as your primary residence, along with a status test such as citizenship. A retirement abroad is not a short absence inside those day counts. This page does not describe what OHIP pays for a hospital bill outside Canada. That emergency slice, province by province, is <a href="/blog/snowbird-health-coverage-absence-rules-canada/">snowbird absence rules</a>.</p>
    <p><a href="${AB}">Alberta's absence page</a> says to contact AHCIP if you are not or will not be physically present in Alberta for at least 183 days in a 12-month period. Temporary absence that keeps coverage, on that page, is a stay in another province or territory of less than 12 consecutive months, or a stay outside Canada of less than six consecutive months, and you must return to Alberta and keep a permanent residence at the end of the stay. A recurring vacation of up to 212 days in a 12-month period might keep coverage if you contact AHCIP before you leave and when you return. Extended absences for work, study or travel have their own month counts on that page, and the page tells you to contact AHCIP about them. A move that does not return, and that does not keep a permanent residence in Alberta, is outside those temporary rules. The page does not print a calendar day on which coverage ends for a permanent emigrant. It tells you to contact AHCIP. Private care you would buy because the provincial plan no longer covers you is the cost question in <a href="/blog/healthcare-costs-retirement/">healthcare costs in retirement</a>, which is about bills inside Canada, not a foreign hospital contract.</p>
    <p>Health insurance is also a secondary residential tie on the <a href="${RES}">CRA residency page</a>. Keeping a card by meeting a province's day count is not, by itself, the tax-residency answer, and dropping the card is not, by itself, the severance of every tie. The two systems ask different questions. Tell the health plan you are leaving. Tell the CRA the departure date. Do not treat one phone call as both.</p>

    <h2 id="checklist">What do you file and notify before you leave?</h2>
    <p class="did-you-know" data-info-gain>Labelled checklist, built only from the pages linked in the table, for a person retiring outside Canada. It is a reading order, not a ruling. Departure tax on the deemed sale is a separate return, covered in <a href="/blog/departure-tax-canada/">departure tax</a>. The emigrants page says to file Form T1161 when the total fair market value of property owned at departure was more than $25,000.</p>
    <div class="table-wrapper">
        <table>
            <caption>Filings and notices before and after a retirement abroad</caption>
            <thead>
                <tr><th>When</th><th>What the page tells you to do</th><th>Page</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Before the move</td>
                    <td>List significant ties: a home, a spouse or common-law partner, dependants. Secondary ties include a driver's licence, a passport, bank accounts and provincial health coverage.</td>
                    <td><a href="${RES}">Residency</a></td>
                </tr>
                <tr>
                    <td>If you want a written opinion</td>
                    <td>File Form NR73. The form is for a temporary or permanent departure when you need the CRA's view of status.</td>
                    <td><a href="${NR73}">NR73</a></td>
                </tr>
                <tr>
                    <td>The day status changes</td>
                    <td>For a settler leaving Canada, non-resident status usually starts on the latest of the departure date, the date a spouse or common-law partner and dependants leave, and the date you become resident in the new country.</td>
                    <td><a href="${LEAVE}">Emigrants</a></td>
                </tr>
                <tr>
                    <td>Tell payers</td>
                    <td>If Canadian bank accounts or Canadian payments continue, notify the payers and the financial institutions that you are no longer a resident. Tell the CRA the departure date even if no return is due.</td>
                    <td><a href="${LEAVE}">Emigrants</a></td>
                </tr>
                <tr>
                    <td>Departure-year return</td>
                    <td>Use the package for the province or territory of residence on the departure date. Enter the date on page 1. Report world income for the resident months. File Form T1161 if total fair market value of property at departure was more than $25,000.</td>
                    <td><a href="${LEAVE}">Emigrants</a></td>
                </tr>
                <tr>
                    <td>Pensions</td>
                    <td>CPP retirement can be paid abroad after one valid contribution, and you must be at least 60. OAS abroad needs 20 years in Canada after age 18, or an agreement. Agreements do not increase the Canadian amount.</td>
                    <td><a href="${QUAL}">Qualify</a>, <a href="${AGR}">agreements</a></td>
                </tr>
                <tr>
                    <td>Health card, Ontario</td>
                    <td>More than 212 days outside Ontario in any 12-month period may mean you reapply. Qualification also uses 153 days of presence in a 12-month period.</td>
                    <td><a href="${OHIP}">OHIP</a></td>
                </tr>
                <tr>
                    <td>Health card, Alberta</td>
                    <td>Contact AHCIP if you will not be present for at least 183 days in a 12-month period. A temporary stay outside Canada that keeps coverage is less than six consecutive months, with a return and a permanent residence.</td>
                    <td><a href="${AB}">AHCIP</a></td>
                </tr>
                <tr>
                    <td>Each year the tests say so</td>
                    <td>NR4 slips for OAS and CPP. OASRI for 2025 by April 30, 2026, unless the treaty exception applies. Section 217 if you want resident rates on eligible pension income instead of final withholding.</td>
                    <td><a href="${TAX}">Taxes</a>, <a href="${OASRI}">OASRI</a>, <a href="${WHO}">section 217</a></td>
                </tr>
                <tr>
                    <td>If you want less withheld before the return</td>
                    <td>Form NR5 by October 31, for withholding that, once approved, starts the following January. An approved form lasts five years unless income changes.</td>
                    <td><a href="${TAX}">Taxes</a></td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>The deemed disposition, which property is excluded, and Forms T1243 and T1244 are not restated here. They are <a href="/blog/departure-tax-canada/">departure tax</a>. The $25,000 T1161 line above is the threshold the emigrants page prints for filing the list. It is not the tax on the gain.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does moving abroad cancel OAS?</h3>
    <p>Not by itself. The <a href="${QUAL}">qualify page</a> pays OAS outside Canada if you had 20 years of residence after age 18, or an agreement fills that test, and you were a citizen or legal resident the day before you left. Fewer years can still support a pension while you live in Canada. The amount is not restated on this page.</p>
    <h3>Does CPP stop at the border?</h3>
    <p>No. The qualify page says CPP retirement can be paid outside Canada. The minimum it prints is one valid contribution, and you must be at least 60. A social security agreement can help a survivor or a disability test. It does not enlarge the retirement pension beyond the contributions.</p>
    <h3>Is the withholding the tax you will actually pay?</h3>
    <p>It is the usual Part XIII rate, and it is often the final Canadian tax, on <a href="${S217}">the section 217 page</a>. A treaty row can replace it. The United States row on the <a href="${TAX}">taxes page</a> is 0% for OAS and for CPP or QPP pensions. Electing under section 217 puts eligible income, including most RRIF payments, on a return at resident rates and can produce a refund of tax that was withheld.</p>
    <h3>Does a United States resident file the OAS return?</h3>
    <p>Usually no, if you meet every condition on the <a href="${OASRI}">OASRI page</a>: resident of a listed country at year-end, OAS received during 2025, and no plan to move before July 1, 2027 to a country that is not listed. The United States is on the list. A person who spends the year in a country that is not listed does file, even when net world income is under $93,454. The page says to file so the pension is not suspended, not only when tax is owing.</p>
    <h3>Does keeping a house in Canada keep tax residency?</h3>
    <p>A home is a significant residential tie on the <a href="${RES}">residency page</a>. Keeping it points toward factual residence. It does not, alone, answer every case, because the page says all the relevant facts matter, including ties in a treaty country. Form NR73 is how you ask the CRA for an opinion. The health card is a separate test and a secondary tie, not a substitute for that opinion.</p>
    <h3>Which health-card rule is the permanent-move rule?</h3>
    <p>Ontario's apply page uses more than 212 days outside the province in any 12-month period as a reason you may have to reapply, and 153 days of presence as a qualification test. Alberta tells you to contact AHCIP when you will not be present for 183 days in a 12-month period, and its temporary outside-Canada rule assumes a stay under six consecutive months and a return. A province not named here prints its own page. The snowbird article collects temporary-absence limits. This article is the move that does not come back.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${QUAL}">Service Canada: pensions and benefits outside Canada, do you qualify</a>, reviewed December 13, 2026</li>
        <li><a href="${AGR}">Service Canada: social security agreements</a>, reviewed December 13, 2026</li>
        <li><a href="${TAX}">Service Canada: taxes on Canadian and foreign pensions and benefits</a>, reviewed December 13, 2026</li>
        <li><a href="${RES}">Canada Revenue Agency: determining your residency status</a>, reviewed December 13, 2026</li>
        <li><a href="${NR73}">Canada Revenue Agency: Form NR73, Determination of Residency Status (leaving Canada)</a>, reviewed December 13, 2026</li>
        <li><a href="${LEAVE}">Canada Revenue Agency: leaving Canada (emigrants)</a>, reviewed December 13, 2026</li>
        <li><a href="${S217}">Canada Revenue Agency: electing under section 217</a>, reviewed December 13, 2026</li>
        <li><a href="${WHO}">Canada Revenue Agency: who can elect under section 217</a>, reviewed December 13, 2026</li>
        <li><a href="${OASRI}">Canada Revenue Agency: Old Age Security Return of Income</a>, reviewed December 13, 2026</li>
        <li><a href="${RECOV}">Service Canada: Old Age Security pension recovery tax</a>, reviewed December 13, 2026</li>
        <li><a href="${T4061}">Canada Revenue Agency: Guide T4061, NR4 non-resident tax withholding, remitting and reporting</a>, reviewed December 13, 2026</li>
        <li><a href="${OHIP}">Ontario: apply for OHIP and get a health card</a>, reviewed December 13, 2026. Page updated November 9, 2026.</li>
        <li><a href="${AB}">Alberta: leaving Alberta and AHCIP coverage</a>, reviewed December 13, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/oas-living-outside-canada/">OAS and CPP if you live outside Canada</a></li>
        <li><a href="/blog/departure-tax-canada/">Departure tax: the deemed sale when you leave</a></li>
        <li><a href="/blog/investing-when-leaving-canada-tfsa-rrsp/">Leaving Canada with a TFSA and an RRSP</a></li>
        <li><a href="/blog/snowbird-health-coverage-absence-rules-canada/">Snowbird health coverage and absence limits</a></li>
        <li><a href="/blog/healthcare-costs-retirement/">Healthcare costs in retirement</a></li>
        <li><a href="/blog/rrif-withdrawal-withholding-tax-canada/">RRIF withdrawal withholding</a></li>
        <li><a href="/blog/oas-gis-clawback-canada/">OAS clawback and the GIS</a></li>
        <li><a href="/blog/how-to-apply-for-oas/">How to apply for OAS</a></li>
        <li><a href="/blog/cpp-when-to-take-canada/">When to take CPP</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The departure file is one year. The income plan is the years after it.</strong></p>
        <p>The Canadian Retirement Guide covers when to start CPP and OAS, RRIF withdrawals, and the order to draw accounts. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">See the Retirement Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/oas-living-outside-canada/">OAS and CPP if you live outside Canada</a> &middot; <a href="/blog/departure-tax-canada/">Departure tax</a> &middot; <a href="/blog/investing-when-leaving-canada-tfsa-rrsp/">Leaving Canada with a TFSA and an RRSP</a> &middot; <a href="/blog/snowbird-health-coverage-absence-rules-canada/">Snowbird health coverage</a> &middot; <a href="/blog/oas-gis-clawback-canada/">OAS clawback and the GIS</a></p>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const retiringAbroadCanadianPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'retirement-planning',
  slug: 'retiring-abroad-canadian',
  title: 'Retiring Abroad as a Canadian: OAS, CPP, Taxes and Health Coverage',
  excerpt:
    'CPP can be paid abroad after one contribution. OAS abroad needs 20 years in Canada after age 18. Residency, Part XIII tax, the OAS return and the health card are separate tests.',
  content,
});
