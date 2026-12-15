import { batchFooter, batchPost } from './types';

const D = '2026-12-15';
const HUB = '/category/government-benefits/family-child/';
const NEW = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/newcomers-canada-immigrants.html';
const WHO = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/who-apply.html';
const HOW = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-much.html';
const APPLY = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-apply.html';
const T4114 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4114/canada-child-benefit.html';
const RC66 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc66.html';
const RC66SCH = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc66sch.html';
const ABA = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/automated-benefits-application.html';
const TIMES = 'https://www.canada.ca/en/revenue-agency/corporate/contact-information/check-cra-processing-times.html';
const TIMESJSON = 'https://www.canada.ca/content/dam/cra-arc/includes/chck-cr-prcssng-tms/extract_Benefits_E.json';

const disclaimer = `General education, not tax, immigration or benefits advice. Eligibility, forms, the 18-month temporary-resident test, processing timelines and the July 2026 to June 2027 maximums are from Canada Revenue Agency pages read on December 15, 2026. The newcomers overview still prints older maximums; the how-much page is the one used here for July 2026 to June 2027. Amira and Jordan are a labelled illustration with example dates. The month count in that timeline is this page's reading of "the 19th month," not a CRA determination for those dates. The notice in your CRA account is the authority for your own payment.`;

const content = `<div class="container">

    <div class="hook">
        A newcomer with a child does not use the same first form as a parent who has lived in Canada for years, and a work permit does not by itself start the Canada child benefit. <span class="highlight">Residency for tax purposes is the gate. Immigration status decides when the gate opens.</span> The child-benefit rules for that first application are in our <a href="${HUB}">family and child benefits hub</a>.
    </div>

    <p>A newcomer must be a tax resident and hold a status the CRA accepts, or have a spouse or partner who does. Permanent residents and protected persons can apply on arrival. A temporary resident must have lived in Canada throughout the previous 18 months and hold a valid permit in the 19th month. The form is RC66, with Schedule RC66SCH when the CRA's newcomer triggers apply.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Tax residency and an accepted immigration status are separate tests. A refugee claimant who has not received a positive notice of decision is not a protected person for this benefit.</li>
            <li>Temporary residents: 18 continuous months in Canada, then a valid permit in the 19th month. A permit remark that says "does not confer status" or "does not confer temporary resident status" blocks the benefit. The same application can still register the child for other CRA programs.</li>
            <li>Use the birth registration only if you consent to share it with the CRA. Otherwise use "Apply for child benefits" in My Account, or Form RC66. Do not send both. Schedule RC66SCH carries status and world income for the situations guide T4114 lists.</li>
            <li>For July 2026 to June 2027 the how-much page prints a maximum of $8,157 per child under 6 and $6,883 per child aged 6 to 17, before the income reduction. The newcomers overview still prints $7,997 and $6,748.</li>
            <li>The CRA's processing-times data, read the day this page was checked, gives 8 weeks for a My Account or birth-registration application and 11 weeks for a paper RC66, assuming the file is complete. A claim that reaches back more than 11 months needs a document set. A universal year cap is not published on those pages.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#status">Which status qualifies</a></li>
            <li><a href="#table">Status, documents and the form</a></li>
            <li><a href="#income">World income on RC66SCH</a></li>
            <li><a href="#birth">Birth registration or RC66</a></li>
            <li><a href="#time">How long processing takes</a></li>
            <li><a href="#back">Payments for earlier months</a></li>
            <li><a href="#amount">The July 2026 amount</a></li>
            <li><a href="#province">Provincial child benefits</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="status">Who can get the Canada child benefit as a newcomer?</h2>
    <p>A person who lives with a child under 18, is primarily responsible for that child, is a resident of Canada for tax purposes, and who, or whose spouse or common-law partner, holds one of the statuses <a href="${WHO}">the who-can-apply page</a> lists. Those statuses are Canadian citizen, permanent resident, protected person, temporary resident who meets both permit tests, or a person registered or entitled to be registered under the Indian Act. <a href="${NEW}">The newcomers page</a> separates immigration status from tax residency. Immigration status is whether you may live, work or study here. It does not, by itself, set your tax obligations. Benefit payments, including related provincial and territorial payments, require residency for income tax purposes, and some payments also require a valid immigration status.</p>
    <p>The same newcomers page describes the statuses a newcomer may hold. A permanent resident includes someone with a permanent resident card or confirmation of permanent residence (document IMM5292 or IMM5688). A protected person has been granted that status by Immigration, Refugees and Citizenship Canada or by the Immigration and Refugee Board. A temporary resident holds a study permit, a work permit, a visitor record or a temporary resident permit, or keeps temporary resident status by applying to extend a permit before it expires. Refugee claimants may be residents for tax purposes, the page says, but they do not hold a valid immigration status permit until the claim is approved. The who-can-apply page is stricter on the benefit itself: an individual with a Refugee Protection Claimant Document is not eligible. <a href="${T4114}">Guide T4114</a> says a refugee claimant who has not yet received a positive notice of decision is not a protected person.</p>
    <p>For a temporary resident, both pages use an 18-month clock. The who-can-apply page says you must have lived in Canada for the previous 18 months and you must have a valid permit in the 19th month which does not state "does not confer status" or "does not confer temporary resident status." Guide T4114 says a temporary resident, as defined in the Immigration and Refugee Protection Act, who has lived in Canada throughout the previous 18 months, and who has a valid permit in the 19th month. The newcomers page's timing sentence is the payment version of that test: a temporary resident can start receiving the Canada child benefit in the 19th month they have lived in Canada, if they hold a valid permit and meet the other eligibility rules. If the 18 months are not yet met, or the permit has one of those remarks, T4114 says the application will only be used to register the children for the Canada Groceries and Essentials Benefit and other programs the CRA administers. You re-apply for the child benefit once every condition is met.</p>
    <p>A wider map of first-year payments, including the groceries benefit when there is no child-benefit eligibility yet, dental care and public pensions, is <a href="/blog/benefits-for-newcomers-canada/">government benefits for newcomers</a>. This page stays on the child benefit. How two homes split one child is <a href="/blog/ccb-shared-custody-canada/">shared custody</a>. Why a payment that has already started moves in July is <a href="/blog/why-did-my-ccb-change/">why a Canada child benefit payment changes</a>.</p>

    <h2 id="table">Which status uses which documents and which form?</h2>
    <p>Match the status to the form before you mail anything. The rows below are this page's grouping of the who-can-apply page, guide T4114, the how-to-apply page and the RC66 form page, read the day this page was checked. They are not a CRA decision on a file.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a status-to-form table, and a labelled timeline with example dates. Amira, a temporary resident in the example, arrives March 3, 2025 and is not yet in the 19th month, so the child benefit waits while other CRA programs can still be registered. Jordan, a permanent resident in the example, arrives January 12, 2026 and can send Form RC66 with Schedule RC66SCH on arrival, including world income for up to two years before that date.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration of which published status uses which form. Not a determination for a named person.</caption>
            <thead>
                <tr><th>Status, as the CRA pages describe it</th><th>Documents the pages name</th><th>Form</th></tr>
            </thead>
            <tbody>
                <tr><td>Canadian citizen, child born in Canada, applying at the birth registration</td><td>Birth registration, consent to share it with the CRA, and your social insurance number. Proof of birth is shared by the province. Do not also send RC66.</td><td>Automated Benefits Application inside the provincial or territorial birth registration. Not offered in Nunavut on the pages read today.</td></tr>
                <tr><td>Permanent resident or protected person, including someone who became a resident in the last two years</td><td>Proof of status, proof of birth if the CRA has never paid benefits for this child, and world income for you and your spouse or common-law partner for up to two years before you arrived, even if the amount was zero.</td><td>Form RC66 plus Schedule RC66SCH. My Account is the other application route. One application, not both.</td></tr>
                <tr><td>Temporary resident who has not yet lived in Canada throughout the previous 18 months</td><td>The permit, and identity papers if a social insurance number cannot be issued. The child-benefit test is not met yet.</td><td>The RC66 form page points newcomers who are not eligible for the child benefit to Form RC151 for the groceries benefit. Guide T4114 says a child-benefit application that fails the 18-month test is used only to register the children for the groceries benefit and other CRA programs. Re-apply for the child benefit later.</td></tr>
                <tr class="highlight-row"><td>Temporary resident in the 19th month, with a valid permit that does not say it does not confer status</td><td>The current permit, Schedule RC66SCH, proof of birth if needed, and world income for the years before Canadian residence. Send a renewed permit before the current one expires.</td><td>Form RC66 plus Schedule RC66SCH, or My Account, once the month test is met.</td></tr>
                <tr><td>Refugee claimant without a positive notice of decision</td><td>A Refugee Protection Claimant Document is named on the who-can-apply page as not eligible.</td><td>Not Form RC66 for this benefit. The newcomers page still treats tax residency as possible. That is not the same as child-benefit eligibility.</td></tr>
                <tr><td>Applying for a period that started more than 11 months ago</td><td>Proof of status for you and your spouse or partner, at least three documents showing you lived in Canada, proof of birth, and at least three documents showing you were primarily responsible for the child, for the whole period.</td><td>Form RC66 mailed with that set. The how-to-apply page says to mail them to your tax centre.</td></tr>
            </tbody>
        </table>
    </div>
    <div class="example-box">
        <div class="example-title">Illustration timeline, example dates, not a CRA file</div>
        <p>Amira arrives in Canada on March 3, 2025 with a work permit and a child. That date is an example. In the month of arrival the 18-month test is not met, so a child-benefit payment does not start. An application sent then can still put the child on file for the groceries benefit and other programs the CRA administers, which is the use guide T4114 describes, or Amira can use Form RC151 for the groceries benefit, which is the instruction on the RC66 form page for a newcomer who is not eligible for the child benefit. Counting calendar months from that example arrival, the 19th month is September 2026. That count is this page's reading of the phrase "the 19th month." It is not a date the CRA has calculated for Amira. In that illustration month the permit has to be valid, and it cannot carry a remark that it does not confer status. Amira then sends Form RC66 with Schedule RC66SCH, or applies in My Account, and does not send both.</p>
        <p>Jordan arrives on January 12, 2026 as a permanent resident, with confirmation of permanent residence and a child. That date is also an example. Jordan can apply in the month of arrival. The package is Form RC66 and Schedule RC66SCH, plus proof of birth if the CRA has not paid anyone for this child before, plus income from all sources for up to two years before arrival. A zero is still reported. Jordan does not wait 18 months. That wait is the temporary-resident test, not the permanent-resident test.</p>
    </div>

    <h2 id="income">What income goes on Schedule RC66SCH?</h2>
    <p>Income from all sources, inside and outside Canada, for you and your spouse or common-law partner, for up to two years before you arrived, converted to Canadian dollars. <a href="${RC66SCH}">Schedule RC66SCH</a> is the form the CRA describes as Status in Canada and Income Information. The form page says to fill it out if you became a resident of Canada, became a Canadian citizen, are a permanent resident, protected person or temporary resident, or are registered or entitled to be registered under the Indian Act and are not a Canadian citizen. Guide T4114 is more specific about when you must attach it: you or your spouse or common-law partner became a resident of Canada in the last 2 years, became a Canadian citizen in the last 12 months, are a permanent resident, protected person, or temporary resident who has lived in Canada for the previous 18 months, or are not a Canadian citizen and are registered or entitled to be registered under the Indian Act.</p>
    <p>The newcomers page says the CRA may ask for marital status, the date you entered Canada, immigration status, proof of birth, and that world income so payments can start before a Canadian return exists. It also says income earned outside Canada before you became a resident is not Canadian tax on that income. You still report it for the benefit math, including when the amount was zero. Convert with the Bank of Canada exchange rate on the date you received the income. Documents that are not in English or French need a copy of the original and an acceptable translation.</p>
    <p>If you already applied and left the pre-arrival income out, the newcomers page says you can send a statement of income in My Account under Benefits and credits, by mail to the tax centre, or by phone. The online update is described as processed immediately. <a href="/blog/cra-my-account-guide/">CRA My Account</a> is the sign-in path. A non-resident spouse, for any part of a year, is a different form: the how-to-apply page says to fill out Form CTB9, Canada Child Benefit Statement of Income, for each year or part of a year that spouse is a non-resident.</p>
    <p>You and your spouse or common-law partner need a social insurance number to apply. Guide T4114 says that if Service Canada will not issue one, you can still apply: attach a note to Form RC66 explaining why, and include a copy of a passport, a driver's licence, a visitor record, a birth certificate or proof of birth, a document from Immigration, Refugees and Citizenship Canada, or another document that proves identity. The newcomers page calls the CRA fallback a temporary tax number, used for benefit payments, the tax return and a CRA account. Apply for the social insurance number with Service Canada. Protect it. The newcomers page says a stolen or misused number can lead to identity theft or to losing benefits or a refund.</p>

    <h2 id="birth">Should you apply at the birth registration or on Form RC66?</h2>
    <p>Use one route. <a href="${ABA}">The Automated Benefits Application page</a> is the birth-registration route: complete the registration, apply for Canada child benefits inside that form, consent to the province or territory sharing the information with the CRA, enter your social insurance number, and submit the package to the province or territory. Vital statistics then sends the registration, including proof of birth, to the CRA. If you do not consent, nothing is sent, and you apply later in My Account or on Form RC66, and you supply proof of birth yourself. If you do not provide the social insurance number, the page says processing or payment can be delayed.</p>
    <p>The how-to-apply page says this birth-registration service is currently not available for Nunavut. The Automated Benefits Application page lists participating provinces and territories and does not list Nunavut. Yukon is on that participating list. A help note on the processing-times page says the automated application is not available in Nunavut or Yukon. The dedicated birth-registration page is the one that lists Yukon as participating. Read that page for the territory you are registering in, because the two sentences do not match.</p>
    <p>The how-to-apply page also says residents of Ontario, Quebec, British Columbia and Alberta have the option to register a birth online. Other participating provinces and territories are still on the Automated Benefits Application list. They are not limited to those four. After a birth registration, do not send a second application. The RC66 form page says not to use the form if you already applied in My Account or consented on the birth registration. Re-applying can delay the application and the payments. Guide T4114 says the same thing.</p>
    <p>Proof of birth, when you are not using the birth registration, must show the child's last name, given name and date of birth. The how-to-apply page says you need it if the CRA has never paid benefits for this child and you are applying in My Account or by mail. You upload it with "Submit documents" in your CRA account, or you mail it with Form RC66. The <a href="${RC66}">RC66 form page</a> says the form applies for the Canada child benefit and registers children for the goods and services tax/harmonized sales tax credit and related federal, provincial or territorial programs. It also says newcomers with children should apply for the Canada Groceries and Essentials Benefit on Form RC151 on arrival, and that only someone who meets the child-benefit eligibility rules should use RC66. That sentence and guide T4114's sentence about an early application being used as a registration are both on the CRA site. A temporary resident before month 19 should read both before choosing RC151 or RC66.</p>

    <h2 id="time">How long does a Canada child benefit application take?</h2>
    <p>Eight weeks for an online or birth-registration application, and 11 weeks for a paper Form RC66, on the CRA's current processing-times data, and only if the file is complete. The <a href="${TIMES}">processing-times page</a> says it was last updated on 2026-12-14. The week counts themselves are loaded from the CRA's <a href="${TIMESJSON}">benefits processing-times data</a>. For every submission date in that file from 2025-12-01 through 2026-12-31, a My Account application and an Automated Benefits Application are both described as 8 weeks to issue the notice and any payment, and a paper RC66 is described as 11 weeks. The Automated Benefits Application page states the same 8 weeks in its own text: the CRA will determine eligibility and send a notice or a payment within 8 weeks.</p>
    <p>For an application submitted on 2026-12-15, that data file's target date is February 9, 2027 for My Account and for birth registration, and March 2, 2027 for paper RC66. Those dates are the file's targets for that submission day. They are not a promise if the CRA has to ask for more information. The processing-times page says the child-benefit timeline assumes the CRA already has everything required, and that a request for more information can delay the notice and any payment. Applying does not guarantee a payment. After processing, the CRA sends a notice that says whether you will get the benefit, how much, and what information was used. The RC66 form page adds that the CRA is currently experiencing delays in processing RC66 applications and tells you to check the status in your CRA account or on the processing-times page.</p>
    <p>A permit that is about to expire is a separate clock. The newcomers page says you or your spouse or common-law partner must keep a continuous legal status, and that you should send the new temporary resident permit before the current one expires. If the permit expires, payments stop. If you applied to extend it before it expired and you are waiting, the page says you have maintained status and can keep receiving the Canada child benefit until the decision. Send the new permit, or proof of maintained status, through My Account or by mail. The keep-getting-your-payments instructions say that if the new permit is not issued yet, you send the letter or the screenshot from the immigration department's portal showing the extension is in progress.</p>
    <p>The first tax return is not the same timeline as the application. The newcomers page says you are not required to file until the year after you become a resident for tax purposes. Its example is an arrival in 2025, with the 2025 return due April 30, 2026. You and your spouse or common-law partner have until April 30 for the previous year. If either of you is self-employed, the deadline to file is June 15. Filing the return is what the CRA uses each later year to calculate the benefit, even if you owe no tax and even if you had no income. An electronic return on that page usually takes 2 weeks to process, and a paper return usually takes at least 8 weeks. Those are return times, not the child-benefit application times above.</p>

    <h2 id="back">Can you be paid for months before you applied?</h2>
    <p>You can ask, and a start date more than 11 months ago changes the documents, not a published outer year. The how-to-apply page says that if you are applying for a child who started living with you more than 11 months ago, you must provide supporting documents for the whole period and mail them with Form RC66. Guide T4114 uses the same 11-month line: if the application includes a period that started more than 11 months ago, attach clear copies, both sides, of proof of citizenship or immigration status, at least three documents showing you resided in Canada, proof of birth, and at least three documents showing you were primarily responsible. A court order or separation agreement can be one of those care documents if it states the custody arrangement and the living arrangements.</p>
    <p>A single maximum number of prior years, applying to every newcomer, is not published on the how-to-apply page or in the sections of guide T4114 read on the day this page was checked. What T4114 does say is that a person registered or entitled to be registered under the Indian Act, or a person who cared for a child under a kinship or close relationship program, may be eligible for child benefits for prior years. Everyone else should treat the 11-month document rule as the instruction that is printed, and should not invent a ten-year or other cap the pages do not state. After you are on the benefit, a late tax return is a different retroactive rule: missed amounts the CRA finds you were entitled to are paid on the next scheduled payment date once the return is assessed. That rule is about a year you were already eligible and filed late. It is not a substitute for the first application.</p>

    <h2 id="amount">How much is the benefit for July 2026 to June 2027?</h2>
    <p>Use the how-much page for that payment period, not the maximums still sitting on the newcomers overview. <a href="${HOW}">The how-much page</a> says payments from July 2026 to June 2027 are based on 2025 adjusted family net income. If that income is under $38,237 there is no reduction. The maximum is $8,157 per year ($679.75 per month) for each child under 6, and $6,883 per year ($573.58 per month) for each child aged 6 to 17. Above $38,237 the payment is reduced. The percentage depends on how many children you have. This page does not reprint that rate table. The July reset, and what a later raise does to a later July, is <a href="/blog/canada-child-benefit-optimization-canada/">the Canada child benefit guide</a>.</p>
    <p>The newcomers overview, read the same day, still says eligible families can get up to $7,997 per year for each child under 6 and up to $6,748 per year for each child aged 6 to 17. Those figures are on that page. They are not the maximums the how-much page prints for July 2026 to June 2027. If a worksheet still shows $7,997 or $6,748 then check it against the how-much page before you budget. The first payment, once you are an eligible individual, is for the following month. A monthly amount under $20 is paid as one lump sum rather than monthly. Guide T4114 puts that lump sum on July 20, 2026, or later, for the whole July 2026 to June 2027 period, and says the regular pay day is generally the 20th.</p>

    <h2 id="province">Which provincial child benefits start from the same application?</h2>
    <p>The ones the CRA administers, without a second application to the province. Guide T4114 says the CRA uses the Canada child benefit application to determine eligibility for the Alberta child and family benefit, the BC family benefit, the New Brunswick child tax benefit, the Newfoundland and Labrador child benefit, the Northwest Territories child benefit, the Nova Scotia child benefit, the Nunavut child benefit, the Ontario child benefit, the Prince Edward Island child benefit and the Yukon child benefit. If you are eligible, the amount comes from the tax returns you and your spouse or common-law partner file. The newcomers page's family list matches that set and adds the Newfoundland and Labrador early childhood nutrition supplement beside that province's child benefit. Quebec is not on either list. A Quebec family allowance is not one of these CRA-administered payments.</p>
    <p>Shared custody, if it applies, pays 50% of the provincial or territorial amount you would have received if the child lived with you all of the time. That sentence is in guide T4114. Two of the programs, with their own thresholds, are the <a href="/blog/bc-family-benefit-guide/">B.C. family benefit</a> and the <a href="/blog/alberta-child-and-family-benefit-guide/">Alberta child and family benefit</a>. Applying for the child benefit also registers the child for the Canada Groceries and Essentials Benefit, which replaced the GST/HST credit in July 2026. The income test for that quarterly payment is the <a href="/blog/gst-hst-credit-groceries-essentials-benefit/">groceries benefit guide</a>. A newcomer who is not yet eligible for the child benefit uses Form RC151 for the groceries benefit instead, which is the form-page instruction quoted above.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can a temporary resident get the Canada child benefit in the first month?</h3>
    <p>No. The who-can-apply page requires 18 previous months in Canada and a valid permit in the 19th month. The newcomers page puts the first payment in that 19th month, if the other rules are met. An earlier application does not start this benefit.</p>
    <h3>Can a permanent resident apply immediately?</h3>
    <p>Yes, if they are a resident for tax purposes, live with the child, and are primarily responsible. Permanent residence is one of the statuses the who-can-apply page accepts without the 18-month wait. Schedule RC66SCH is required in the situations guide T4114 lists, including becoming a resident in the last 2 years.</p>
    <h3>Does a refugee claimant qualify?</h3>
    <p>Not on the strength of a Refugee Protection Claimant Document. The who-can-apply page says that document is not eligibility. Guide T4114 says a claimant who has not received a positive notice of decision is not a protected person. Tax residency, which the newcomers page says a claimant may have, is a different test.</p>
    <h3>Should you send Form RC66 and a birth-registration application?</h3>
    <p>No. Send one. The RC66 page says not to use the form if you already applied in My Account or consented on the birth registration. A second application can delay processing.</p>
    <h3>How long will the application take?</h3>
    <p>On the CRA data read the day this page was checked, 8 weeks for My Account or the birth registration, and 11 weeks for a paper RC66, if the file is complete. An application submitted that day has tool targets of February 9, 2027 and March 2, 2027. A request for missing documents can take longer.</p>
    <h3>What if you do not have a social insurance number yet?</h3>
    <p>You can still apply. Guide T4114 says to attach a note to Form RC66 explaining why Service Canada will not issue a number, plus a copy of an identity document. The newcomers page says the CRA can issue a temporary tax number for the benefit, the return and a CRA account.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${NEW}">Canada Revenue Agency: newcomers to Canada and the CRA</a>, reviewed December 15, 2026</li>
        <li><a href="${WHO}">Canada Revenue Agency: Canada child benefit, who can apply</a>, reviewed December 15, 2026</li>
        <li><a href="${HOW}">Canada Revenue Agency: Canada child benefit, how much you can get</a>, reviewed December 15, 2026</li>
        <li><a href="${APPLY}">Canada Revenue Agency: Canada child benefit, how to apply</a>, reviewed December 15, 2026</li>
        <li><a href="${T4114}">Canada Revenue Agency: guide T4114, Canada child benefit</a>, reviewed December 15, 2026</li>
        <li><a href="${RC66}">Canada Revenue Agency: Form RC66, Canada Child Benefit Application</a>, reviewed December 15, 2026</li>
        <li><a href="${RC66SCH}">Canada Revenue Agency: Schedule RC66SCH, Status in Canada and Income Information</a>, reviewed December 15, 2026</li>
        <li><a href="${ABA}">Canada Revenue Agency: Automated Benefits Application</a>, reviewed December 15, 2026</li>
        <li><a href="${TIMES}">Canada Revenue Agency: check CRA processing times</a>, reviewed December 15, 2026</li>
        <li><a href="${TIMESJSON}">Canada Revenue Agency: benefits processing-times data (extract_Benefits_E.json)</a>, reviewed December 15, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/benefits-for-newcomers-canada/">Government benefits for newcomers in year one</a></li>
        <li><a href="/blog/ccb-shared-custody-canada/">Canada child benefit and shared custody</a></li>
        <li><a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit and the July reset</a></li>
        <li><a href="/blog/why-did-my-ccb-change/">Why a Canada child benefit payment changes</a></li>
        <li><a href="/blog/gst-hst-credit-groceries-essentials-benefit/">Canada Groceries and Essentials Benefit</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The child benefit is one payment in a newcomer's first year.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, including the child benefit and the groceries benefit a newcomer can ask for before the first return. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/benefits-for-newcomers-canada/">Government benefits for newcomers</a> &middot; <a href="/blog/ccb-shared-custody-canada/">Shared custody and the Canada child benefit</a> &middot; <a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit: the July reset</a> &middot; <a href="/blog/cra-my-account-guide/">CRA My Account</a> &middot; <a href="/blog/gst-hst-credit-groceries-essentials-benefit/">Canada Groceries and Essentials Benefit</a></p>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const ccbForNewcomersCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'family-child',
  slug: 'ccb-for-newcomers-canada',
  title: 'Canada Child Benefit for Newcomers: Eligibility and How to Apply',
  excerpt:
    'Who can get the Canada child benefit as a newcomer: the 18-month temporary-resident test, Form RC66 and Schedule RC66SCH, birth registration, processing times and the July 2026 to June 2027 maximums.',
  content,
});
