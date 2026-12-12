import { batchFooter, batchPost } from './types';

const D = '2026-12-12';
const DIED = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died';
const DEADLINES = `${DIED}/prepare-returns/filing-deadlines.html`;
const WHAT = `${DIED}/prepare-returns/what-to-file.html`;
const FILE = `${DIED}/prepare-returns/file-final-return.html`;
const CLEAR = `${DIED}/clearance-certificate.html`;
const REP = `${DIED}/represent-deceased.html`;
const TX19 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/tx19.html';
const DEATHBEN = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html';
const CANCEL = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cancel-cpp.html';
const LIFE = 'https://www.canada.ca/en/services/life-events/death.html';

const disclaimer = `General education, not tax, legal or estate advice. The 2026 tax-year filing rules, the clearance certificate, and the Canada Pension Plan and Old Age Security cancellation rules were read on the Canada Revenue Agency and Service Canada pages listed under Sources on December 12, 2026. April 8, 2026 and December 9, 2026 are labelled example dates of death. The calendar dates built from them are arithmetic on the CRA's printed rules, not a quote of any estate. A due date that falls on a weekend or a public holiday the CRA recognizes moves to the next business day. Confirm the current pages, and use a tax professional or an estate lawyer for a real death.`;

const content = `<div class="container">

    <div class="hook">
        The will names you, and the family wants to know when the money moves. <span class="highlight">The Canada Revenue Agency's calendar, not the funeral date, decides when the final return is due and when a payout is safe.</span> This checklist in our <a href="/category/retirement/estate-legacy/">estate and legacy hub</a> is the sequence: Service Canada, the CRA file, the final T1, the estate's T3, Form TX19, then distribution. It is not the will-drafting guide and it is not the provincial fee table.
    </div>

    <p>The legal representative settles tax and benefits before the estate is paid out. For a 2026 death from January 1 to October 31, the CRA filing page sets the final T1 at April 30, 2027. A November or December death is due six months later, on the same calendar day. OAS and CPP are payable only for the month of death.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Tell Service Canada as soon as you can. Old Age Security and Canada Pension Plan payments are payable for the month of death. Later payments have to be returned.</li>
            <li>For a 2026 death with no business, the final T1 is due April 30, 2027 if the death fell from January 1 to October 31, and six months after the death, on the same calendar day, if it fell from November 1 to December 31.</li>
            <li>A business changes the filing date. It does not change the payment date. The CRA says so on the filing-deadlines page.</li>
            <li>Ask for a clearance certificate on Form TX19 only after the returns are assessed and the balances are paid or secured. Distributing before that can make the legal representative personally liable, up to the value distributed.</li>
            <li>Probate is a provincial court certificate. This page points at it. The dollar schedule is the probate-fees guide.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who has to do this work?</a></li>
            <li><a href="#service-canada">What do you tell Service Canada?</a></li>
            <li><a href="#cra-file">How do you tell the CRA you can act?</a></li>
            <li><a href="#calendar">What is the deadline for each step?</a></li>
            <li><a href="#final-t1">When is the final T1 due, and how is it sent?</a></li>
            <li><a href="#optional">Which optional returns exist?</a></li>
            <li><a href="#t3">When is the estate's T3 due?</a></li>
            <li><a href="#clearance">When can the estate be distributed?</a></li>
            <li><a href="#probate">Where does probate fit?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who has to do this work?</h2>
    <p>The legal representative, which <a href="${REP}">Represent someone who died</a> describes as typically the executor named in the will. That person files the returns and clears balances owing to the CRA before the estate is distributed. In Quebec the same page says you are the legal representative if you are registered as the liquidator, and that Revenu Québec may add duties this federal page does not list.</p>
    <p>If there is no will, or the will names no executor, the page says people apply through the court where the person lived. While that appointment is pending, Form RC552 can register you with the CRA for tax matters only. The page says that approval is not authority outside the CRA. A power of attorney from life is a different document. It is the <a href="/blog/power-of-attorney-canada-guide/">power of attorney guide</a>. Naming the person in the will is the <a href="/blog/estate-planning-wills-poa/">wills guide</a>. Someone the deceased had already authorized for their tax accounts stays authorized until you ask for the removal. The page also tells you to cancel or transfer the GST/HST credit, the Canada workers benefit and the Canada child benefit, and to look for uncashed CRA cheques.</p>

    <h2 id="service-canada">What do you tell Service Canada?</h2>
    <p>Tell them the date of death soon. <a href="${CANCEL}">Cancel CPP and OAS benefits after a death</a> says those benefits are payable for the month of death, and that anything received for a later month has to be repaid. The list is the OAS pension, the Guaranteed Income Supplement, the Allowance, the Allowance for the Survivor, the CPP retirement pension, CPP disability, CPP children's benefits and CPP survivor benefits. Direct deposit goes back through the bank, or by a cheque to the Receiver General. A paper cheque for a later month goes back uncashed. Phone 1-800-277-9914 with the social insurance number, or mail the facts that page lists. Proof of death is not required unless they ask. If the person was on the Quebec Pension Plan, contact Retraite Québec as well. The <a href="${LIFE}">What to do when someone dies</a> page is the wider federal map. It does not replace the cancellation page.</p>
    <p>The death benefit is a separate application. <a href="${DEATHBEN}">Service Canada's death benefit page</a> says that for deaths on or after January 1, 2025 the benefit is a basic amount of $2,500 plus a possible top-up of $2,500, and that the maximum is $5,000. It can be less when a social security agreement is needed. The top-up requires both of the conditions printed there: no CPP or QPP disability benefit, post-retirement disability benefit or retirement pension was ever paid, and no surviving spouse or common-law partner is eligible for a survivor's pension. If an estate exists, the executor or the court-named administrator applies, and the page says the executor should apply within 60 days of the death. Otherwise the order is the person who paid the funeral, then the spouse or common-law partner, then the next of kin. A complete application takes approximately 6 to 12 weeks. The contributor test on that page is at least one-third of the calendar years in the contributory period for the base CPP, and not fewer than 3 calendar years, or 10 calendar years. Ongoing survivor payments are the <a href="/blog/cpp-survivor-benefit-canada/">CPP survivor benefit guide</a>.</p>
    <p><a href="${WHAT}">What returns you need to file</a> says you might not need a T3 if the only income after death can be reported by a beneficiary, and it uses the CPP/QPP death benefit as that example. Other income on the final return, including a registered plan, is the <a href="/blog/final-tax-return-deceased-canada/">final return guide</a> and the <a href="/blog/rrsp-at-death-canada/">RRSP and RRIF at death guide</a>.</p>

    <h2 id="cra-file">How do you tell the CRA you can act?</h2>
    <p>You send documents, and then you wait. <a href="${REP}">Represent someone who died</a> asks for a death certificate or a funeral director's statement of death, plus a legal document that names an executor or liquidator, such as the will, a grant of probate, or letters of administration. If none of those exist, Form RC552 is the substitute, and it is still only a CRA registration. Put the person's social insurance number on each document. If you want online access, register for Represent a Client first, get a RepID, and put that RepID on each document too. Submit them with "Update to owner/legal representative/executor," or mail or fax them to the tax centre for the person who died.</p>
    <p><a href="${REP}">Represent someone who died</a> says documents are generally processed 28 business days from the day they are received. Online access then shows prior-year T1 returns and slips. Prior-year T3 returns stay offline. Our <a href="/blog/cra-my-account-guide/">CRA My Account guide</a> is the living person's sign-in, not the estate's.</p>
    <p>An accountant or lawyer you add later is an authorized representative, not a second executor. Online access for that person is done in Represent a Client and needs their RepID, business number or GroupID. Offline access, meaning mail, phone or fax, uses Form AUT-01, and the legal representative signs it. The clearance page repeats that AUT-01 rule when you want the certificate sent to someone else. AUT-01 does not, on these pages, replace the will or the court appointment.</p>

    <h2 id="calendar">What is the deadline for each step?</h2>
    <p>The split the CRA prints is January 1 to October 31, versus November 1 to December 31. <a href="${DEADLINES}">Filing and payment due dates</a> says the final return, and any balance, is due on April 30 of the year following the death in the first band, and six months after the death, on the same calendar day, in the second band. If the person who died, or a spouse or common-law partner who lived with them, was operating a business, the filing date moves to June 15 of the following year when the death falls from January 1 to December 15, or to six months after the death when it falls from December 16 to December 31. The page says that later filing date is not available when the business's expenditures were mainly the cost or capital cost of tax shelter investments. It also says the payment date does not move. You may have to pay before you file.</p>

    <div class="example-box">
        <p data-info-gain>Worked dates for two 2026 deaths, using only the CRA rules above, reviewed December 12, 2026: an April 8 death with no business has a final T1 due April 30, 2027, and a December 9 death is due June 9, 2027. If either person, or a spouse who lived with them, was operating a business, the December 9 return can be filed until June 15, 2027, while the balance is still due June 9, 2027.</p>
        <p><strong>Example only.</strong> April 8, 2026 stands in for a death from January 1 to October 31. December 9, 2026 stands in for a death from November 1 to December 31, and it is also on or before December 15, so the business filing rule and the payment rule land on different days. Neither date is a real file.</p>
        <div class="table-wrapper">
            <table>
                <caption>Example deadline table for an April 8, 2026 death and a December 9, 2026 death. Dates are arithmetic on the CRA and Service Canada rules cited in this section.</caption>
                <thead>
                    <tr><th>Step</th><th>April 8, 2026 example</th><th>December 9, 2026 example</th></tr>
                </thead>
                <tbody>
                    <tr><td>Stop OAS and CPP</td><td>As soon as you can. April 2026 is still payable.</td><td>As soon as you can. December 2026 is still payable.</td></tr>
                    <tr><td>CPP death benefit, executor applies</td><td>By June 7, 2026, the end of 60 days.</td><td>By February 7, 2027, the end of 60 days.</td></tr>
                    <tr><td>Final T1, no business, file and pay</td><td>April 30, 2027.</td><td>June 9, 2027.</td></tr>
                    <tr><td>Final T1, business operating, file</td><td>June 15, 2027.</td><td>June 15, 2027. December 9 is on or before December 15.</td></tr>
                    <tr><td>Final T1, business operating, pay</td><td>April 30, 2027. Payment does not move.</td><td>June 9, 2027. Payment does not move, so it is before the filing date.</td></tr>
                    <tr><td>Unfiled 2025 T1, only if the death was on or before that return's filing due date</td><td>October 8, 2026 to file and pay the deceased's 2025 balance. A cohabiting spouse may file by that day. The spouse's own balance is still due April 30, 2026.</td><td>Not assumed. If the 2025 due date had already passed, that old due date is unchanged.</td></tr>
                    <tr><td>Rights or things, pay</td><td>April 30, 2027, same as the final return.</td><td>June 9, 2027, same as the final return.</td></tr>
                    <tr><td>Rights or things, file</td><td>Later of April 8, 2027 and 90 days after the final return's notice of assessment.</td><td>Later of December 9, 2027 and 90 days after that notice.</td></tr>
                    <tr><td>T3 if the first graduated-rate year-end is the anniversary</td><td>Year-end April 8, 2027. Due July 7, 2027, 90 days later.</td><td>Year-end December 9, 2027. Due March 8, 2028, 90 days later.</td></tr>
                    <tr><td>Form TX19 clearance certificate</td><td>After assessment and payment. Acknowledgement within 45 days. Assessment can take up to 120 days.</td><td>Same 45-day and 120-day periods. The month of death does not move them.</td></tr>
                </tbody>
            </table>
        </div>
    </div>

    <p><a href="${DEADLINES}">Filing and payment due dates</a> says a due date on a Saturday, Sunday or CRA public holiday is still on time if the return is received or postmarked on the next business day, and a payment is on time on the first business day after the due date. No instalment is due after the date of death. Only instalments already due and unpaid still have to be paid. A late return with a balance owing draws a penalty of 5% of the balance plus 1% for each full month, up to 12 months, and more if a late-filing penalty was assessed on a return of the deceased in any of the 3 previous tax years. Interest is compound daily. A late T3 can also draw $25 a day even when nothing is owing, from a minimum of $100 to a maximum of $2,500. Filing on time avoids the percentage penalty. It does not stop interest on an unpaid balance.</p>

    <h2 id="final-t1">When is the final T1 due, and how is it sent?</h2>
    <p>On the dates in the table, and for every death. <a href="${WHAT}">What returns you need to file</a> says the final T1 reports income and increases in fair market value up to the date of death, and that a final return must be filed for every person who dies. Use the package for the year of death and the province or territory of residence that day. If it is not out yet, use the latest package and write the year at the top right of page 1. Outside Quebec, provincial tax is Form 428 for that province. The page says a Quebec resident may also have to file with Revenu Québec. That provincial due date is not on the CRA page, so it is not stated here.</p>
    <p><a href="${FILE}">File the returns</a> says consumer software does not currently support the final return or the optional T1 returns. Mail them, or have an authorized preparer EFILE. Write "The Estate of the Late" before the name, use your address, enter the date of death, and sign with your title. Pay a T1 balance under the social insurance number and a T3 balance under the estate's account number. The income lines, including a deemed sale and a registered plan, stay in the <a href="/blog/final-tax-return-deceased-canada/">final return guide</a> and the <a href="/blog/inheritance-tax-canada/">inheritance tax guide</a>.</p>
    <p><a href="${DEADLINES}">Filing and payment due dates</a> adds one amended-return clock. If the graduated rate estate elects, on the T3 for its first year or for its first three years when the death was after August 11, 2024, to treat certain capital losses and terminal losses as losses of the deceased in the final year, the amended final return is due by the later of the final return's due date and that T3 due date. The page allows a late election in some cases. It does not print a dollar cap there.</p>

    <h2 id="optional">Which optional returns exist?</h2>
    <p>Up to three, and none is mandatory. <a href="${WHAT}">What returns you need to file</a> says you use one only with eligible income for that return, and that it may cut tax because some credits can be claimed again, split, or matched to a kind of income. All of the income that belongs on it goes there, not on the final return. Each uses the same year's package and a code the page tells you to write at the top right of page 1.</p>
    <p>Rights or things are amounts earned and not yet received that would have been on an ordinary T1. The page says they do not include capital gains. The list includes unpaid salary, commissions and vacation pay for a pay period that ended before death, some retroactive pay, OAS and CPP or QPP paid after death for the month of death, CPP and EI arrears, uncashed matured bond coupons, bond interest earned and not already reported, and dividends declared before death but not paid before death. Cash-method inventory can qualify. Work in progress is limited to named professionals who had elected to exclude it. <a href="${DEADLINES}">Filing and payment due dates</a> says you file by the later of one year after death and 90 days after the notice of assessment or reassessment, and you pay on the final return's payment date, which that page calls generally April 30. Part of the balance can be delayed with security and Form T2075 under subsection 159(5). Interest still runs. The number printed for that election is 1-888-863-8657.</p>
    <p>The partner or proprietor return is business income after a fiscal year that does not end on December 31, up to the date of death, and only if the person was a sole proprietor or a partner. Filing and payment follow the final return. The graduated-rate-estate return is income from someone else's graduated rate estate, usually a T3 slip, between that estate's year-end and the date of death. It uses the final return's dates. The CRA page's own illustrations use 2025 deaths. They are not the April 8 and December 9 examples above.</p>

    <h2 id="t3">When is the estate's T3 due?</h2>
    <p>Ninety days after the estate's year-end, or 90 days after the final distribution if the trust has ended. <a href="${DEADLINES}">Filing and payment due dates</a> states both. <a href="${WHAT}">What returns you need to file</a> puts post-death income the estate keeps, such as investment income or an employer death benefit, on Form T3RET. A T3 is not automatic when a beneficiary can report the amount. The CPP death benefit is the page's example of income that can stay off it.</p>
    <p>A graduated rate estate, on that page, exists only while all of these are true: no more than 36 months after the death, the estate is a testamentary trust, the social insurance number is on the T3 for that year and for each earlier year of the estate that ended after 2015, the estate designates itself, and no other estate does. Its income is taxed at individual graduated rates. The first year-end can be any date up to one year after the death. The table uses the anniversary only as an example. The deadlines page says status ends at 36 months, and that any other year-end forces an extra T3 for the stub between the third year-end and that 36-month date. A testamentary trust that is not a graduated rate estate uses December 31, including in the year it ends. Gifts the estate makes can, on the conditions that page prints, be claimed in the year of the gift or any of the next 5 years, carried back inside the estate, or carried to the final return or the year before death.</p>

    <h2 id="clearance">When can the estate be distributed?</h2>
    <p>After a clearance certificate, if you want the protection <a href="${CLEAR}">Apply for a clearance certificate</a> describes. The certificate confirms the income tax and GST/HST, interest and penalties owing at issue were paid, or that security was accepted. Distribute without it and the legal representative is personally liable for unpaid amounts under the Income Tax Act or Part IX of the Excise Tax Act, up to the value distributed. With it, that liability sits with the estate, the beneficiaries, or others who received the property.</p>
    <p>Do not send <a href="${TX19}">Form TX19</a> with the returns. The clearance page says that delays assessing them. Ask after the notices of assessment, after any reassessment you requested, after income tax, CPP, EI, interest and penalties are paid or secured, and after the CRA has the papers that show you are the legal representative. An estate that cannot pay generally cannot get the certificate. A GST/HST account also needs Form GST352. Include the will, codicils, renunciations, disclaimers and probate documents, or letters of administration or letters of verification if there was no will. The asset list includes jointly held property and RRSPs and RRIFs that have a named beneficiary, with cost base and fair market value at distribution, plus what has been paid out, what you propose to hold back, and the beneficiaries of property other than cash. Mail by region: Atlantic for the four Atlantic provinces, Western Quebec for Quebec, GTA East for Ontario and Nunavut, Coastal and Central British Columbia for British Columbia and Yukon, and Eastern Prairie for Manitoba, Saskatchewan, Alberta and the Northwest Territories.</p>
    <p>The same clearance page says an acknowledgement goes out within 45 days, and the assessment can take up to 120 days when the file is complete, longer if they audit. The T1 and T3 number on that page is 1-800-959-8281. Property found after the certificate needs a second certificate before it is distributed.</p>

    <h2 id="probate">Where does probate fit?</h2>
    <p>It is the provincial court process that confirms the will and your authority to deal with banks and land. The CRA does not set the fee. It does ask for the probate documents when you request a clearance certificate, and for letters of administration when there is no will. Whether a particular account can move without a court certificate is a question for the province and the institution. The dollar schedules, read from each province's own page, are in <a href="/blog/probate-fees-by-province-canada/">probate fees by province</a>. A named beneficiary on a registered plan can keep that plan out of the probate inventory and still leave tax on the final return. That split is the <a href="/blog/rrsp-at-death-canada/">RRSP and RRIF guide</a> and the <a href="/blog/tfsa-successor-holder-vs-beneficiary/">TFSA successor holder guide</a>. Passing wealth with fewer deemed dispositions is <a href="/blog/tax-efficient-wealth-transfer/">tax-efficient wealth transfer</a>. None of those pages is a substitute for filing the final T1 on the date in the table.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does a power of attorney let me file the final return?</h3>
    <p>No. A power of attorney is authority during life. After death, the CRA's represent-someone-who-died page looks for the executor named in the will, a court-appointed administrator, or Form RC552 while a court appointment is pending. RC552 is a CRA registration. It is not a grant of probate.</p>
    <h3>What if the person died in December 2026 and there was no business?</h3>
    <p>The final T1 is due six months after the death, on the same calendar day. The December 9, 2026 example is June 9, 2027 for both filing and payment. A death from December 16 to December 31 keeps that six-month filing date even when a business was operating. A death from November 1 to December 15, with a business, can be filed as late as June 15 of the next year and is still paid on the six-month date.</p>
    <h3>Can the final return be NETFILEd?</h3>
    <p>Not by the legal representative in consumer software. The file-the-returns page says those programs do not currently support the final return or the optional T1 returns. Mail them, or have an authorized preparer EFILE. A T3 can be EFILED by an approved provider or mailed.</p>
    <h3>Is the CPP death benefit still capped at $2,500?</h3>
    <p>Not on the Service Canada page reviewed for this article. For a death on or after January 1, 2025, that page states a basic amount of $2,500, a possible top-up of $2,500, and a maximum of $5,000. The top-up depends on pension history and on whether a survivor's pension is payable. A social security agreement can make the payment smaller.</p>
    <h3>Does the funeral have to wait for the clearance certificate?</h3>
    <p>The clearance page's warning is about handing estate assets to beneficiaries before the certificate. That can leave the legal representative personally liable up to the value distributed. Paying the CRA, and paying a debt of the estate, is how you get to the certificate. The residue to the heirs is the step that waits.</p>
    <h3>What if the estate cannot pay the tax?</h3>
    <p>The clearance page says a certificate is generally unavailable when the assets cannot cover the tax, interest and penalties. The personal-liability rule for a representative who distributes anyway is still on that page. Filing on time avoids the late-filing penalty on a balance that cannot be paid yet.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${DIED}.html">Canada Revenue Agency: Doing taxes for someone who died</a>, reviewed December 12, 2026</li>
        <li><a href="${DEADLINES}">Canada Revenue Agency: Filing and payment due dates for someone who died</a>, reviewed December 12, 2026</li>
        <li><a href="${WHAT}">Canada Revenue Agency: What returns you need to file</a>, reviewed December 12, 2026</li>
        <li><a href="${FILE}">Canada Revenue Agency: File the returns</a>, reviewed December 12, 2026</li>
        <li><a href="${REP}">Canada Revenue Agency: Represent someone who died</a>, reviewed December 12, 2026</li>
        <li><a href="${CLEAR}">Canada Revenue Agency: Apply for a clearance certificate</a>, reviewed December 12, 2026</li>
        <li><a href="${TX19}">Canada Revenue Agency: Form TX19, Asking for a Clearance Certificate</a>, reviewed December 12, 2026</li>
        <li><a href="${DEATHBEN}">Service Canada: Canada Pension Plan death benefit</a>, reviewed December 12, 2026</li>
        <li><a href="${CANCEL}">Service Canada: Cancel CPP and OAS benefits after a death</a>, reviewed December 12, 2026</li>
        <li><a href="${LIFE}">Government of Canada: What to do when someone dies</a>, reviewed December 12, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/final-tax-return-deceased-canada/">Final tax return for a deceased person</a> — the income lines and credits this checklist does not rebuild.</li>
        <li><a href="/blog/rrsp-at-death-canada/">RRSP or RRIF at death</a> — who can keep the plan off the final return.</li>
        <li><a href="/blog/probate-fees-by-province-canada/">Probate fees by province</a> — the court tariff, which is not income tax.</li>
        <li><a href="/blog/estate-planning-wills-poa/">Wills and powers of attorney</a> — naming the person who will do this job.</li>
        <li><a href="/blog/power-of-attorney-canada-guide/">Power of attorney by province</a> — the lifetime documents, which end at death.</li>
        <li><a href="/blog/inheritance-tax-canada/">Inheritance tax in Canada</a> — what the estate can owe besides a filing fee.</li>
        <li><a href="/blog/tfsa-successor-holder-vs-beneficiary/">TFSA successor holder or beneficiary</a> — an account that does not go on the final return.</li>
        <li><a href="/blog/cpp-survivor-benefit-canada/">CPP survivor benefit</a> — the ongoing pension, not the one-time death benefit.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The estate file starts years before the final return.</strong></p>
        <p>The Canadian Retirement Guide covers CPP and OAS, what you leave, and the accounts an executor will have to find. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">See the Retirement Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/final-tax-return-deceased-canada/">Final tax return for a deceased person</a> &middot; <a href="/blog/probate-fees-by-province-canada/">Probate fees by province</a> &middot; <a href="/blog/estate-planning-wills-poa/">Wills and powers of attorney</a> &middot; <a href="/blog/rrsp-at-death-canada/">What happens to an RRSP or RRIF at death</a> &middot; <a href="/blog/power-of-attorney-canada-guide/">Power of attorney by province</a></p>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const executorDutiesCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'estate-legacy',
  slug: 'executor-duties-canada',
  title: 'Executor Duties in Canada: A Step-by-Step Checklist',
  excerpt:
    'What an executor files and when: Service Canada, the CRA final T1 for a 2026 death, optional returns, the estate T3, Form TX19, and when it is safe to distribute.',
  content,
});
