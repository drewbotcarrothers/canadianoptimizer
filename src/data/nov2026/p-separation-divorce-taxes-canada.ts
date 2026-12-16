import { batchFooter, batchPost } from './types';

const D = '2026-12-02';
const HUB = '/category/taxes/life-events-estates/';
const STATUS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-address-information/marital-status.html';
const BENEFITS = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/update-your-marital-status-canada-revenue-agency.html';
const RC65 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc65.html';
const SUPPORT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/support-payments.html';
const AMOUNT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/support-payments/what-amount-claim-report.html';
const REG = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/support-payments/registering-your-court-order-written-agreement.html';
const PAID = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-21999-22000-support-payments-made.html';
const FOLIO = 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-1-individuals/folio-3-family-unit-issues/income-tax-folio-s1-f3-c3-support-payments.html';
const T1158 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1158.html';
const T1157 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1157.html';
const DEP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30400-amount-eligible-dependant.html';
const CUSTODY = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/support-payments/shared-custody-amount-eligible-dependant.html';
const INDEX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html';
const T2220 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2220.html';
const S73 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-73.html';
const S745 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.5.html';
const S146 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-146.html';

const disclaimer = `General education, not tax, legal, or family-law advice. Separation, support, the eligible dependant amount, legal fees, and property transfers are taken from the Canada Revenue Agency pages and Income Tax Act sections linked below, read on December 2, 2026. The marital-status instructions on the return are written for status on December 31, 2025, which is the 2025 tax year filed in 2026. Indexed credit maximums are shown for the 2025, 2026, and 2027 tax years from the CRA indexation table. The checklist is a reading of those rules, not a filing program. A court order, a written agreement, and provincial family law decide support and property. Confirm the lines on your own return, and talk to a tax professional and a family lawyer about your file.`;

const content = `<div class="container">

    <div class="hook">
        A separation is a date the Canada Revenue Agency will backdate, and only after <span class="highlight"><a href="${STATUS}">90 days</a> apart because the relationship broke down</span>. This page, in our <a href="${HUB}">life events and estates hub</a>, is the filing map: when the status flips, what happens to benefits, which support is deducted, who claims a child, and which form moves an RRSP.
    </div>

    <p>The CRA treats you as separated only after you have lived apart for <a href="${STATUS}">90 days</a> because the relationship broke down, and the separation date is the day you started living apart. Tell the CRA once those 90 days have passed. Child support under an order made <a href="${AMOUNT}">after April 1997</a> is not deducted or taxed. Spousal support generally is.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Living apart for work, school, health, or incarceration is not a separation. The cause has to be a breakdown.</li>
            <li>Wait until the <a href="${STATUS}">90 days</a> have run, then report the first day apart. Benefits are recalculated from the month after that status change.</li>
            <li>An order with spousal support is registered on Form T1158. An order that is child support only is not.</li>
            <li>In the year you split, the support deduction and the spouse or eligible-dependant credit are a choice. You do not take both.</li>
            <li>A direct RRSP transfer on breakdown uses Form T2220. Capital property can roll at cost under section 73 unless you elect out.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#separated">When you are separated</a></li>
            <li><a href="#tell">Telling the CRA</a></li>
            <li><a href="#benefits">Benefits after the split</a></li>
            <li><a href="#support">Support that is deducted</a></li>
            <li><a href="#dependant">The eligible dependant</a></li>
            <li><a href="#fees">Legal fees</a></li>
            <li><a href="#property">Property and RRSPs</a></li>
            <li><a href="#attribution">Attribution</a></li>
            <li><a href="#checklist">First-year checklist</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="separated">When does the CRA say you are separated?</h2>
    <p>After you have been living apart from your spouse or common-law partner for at least <a href="${STATUS}">90 days</a> because the relationship broke down. The <a href="${STATUS}">marital-status page</a> for the return, updated through a page date of September 17, 2026, says the effective date of that separated status is the day you started living apart, not the ninetieth day. Until the 90 days have run, you are not separated for the return.</p>
    <p>The same page draws a hard line around why you are apart. You still have a spouse or common-law partner if the separation was involuntary and not because of a breakdown. The examples it gives are living away for work, school, or health, or being incarcerated. A temporary posting does not change the tick box.</p>
    <p>If you are filing before the 90-day period is over, and that period includes <a href="${STATUS}">December 31, 2025</a>, the page says to enter married or living common-law, whichever applied. If you then stay apart and the 90 days complete, you change the status to separated and use the first day of that period as the date. The page also says you then file an amended return so credits claimed as a couple can be adjusted. How to send that change is covered in <a href="/blog/change-tax-return-refile-t1-adj/">changing a return the CRA has already assessed</a>.</p>
    <p>Common-law has its own clock. The <a href="${STATUS}">marital-status page</a> says 12 continuous months includes any stretch you were separated for less than 90 days because of a breakdown. A short split does not restart that clock. When the <a href="${STATUS}">12 months</a>, a shared child, or custody of a child makes you common-law in the first place is the subject of <a href="/blog/common-law-taxes-benefits-canada/">common-law for taxes and benefits</a>. This page starts at the point that status ends.</p>
    <p>Divorced, on the same page, means you are legally divorced. Separated is the status while you are apart and not yet divorced. The tax rules below mostly turn on living separate and apart because of a breakdown, which can be true before a divorce judgment exists.</p>

    <h2 id="tell">When do you tell the CRA, and which form do you use?</h2>
    <p>After the 90 days, and by the end of the month that follows the month your status changed. The <a href="${STATUS}">return page</a> says you must wait at least 90 days before informing the CRA of a separation, and that once those 90 days have passed the effective date is the day you started living apart. The <a href="${BENEFITS}">benefits page</a> does not use that sentence. It says you must tell the CRA if you are separated for <a href="${BENEFITS}">more than 90 days</a> because of a breakdown in the relationship. Those are two wordings, on two pages, and this page does not treat them as the same quote. The benefits marital-status page, page date March 20, 2026, states the general deadline this way: if the status changed in March, tell the CRA by the end of April. It also says you should not wait for tax filing season. For a separation, the 90-day wait on the return page comes first, because that page says you must wait before you inform the CRA.</p>
    <p>The benefits page lists four ways to send the change. Online, in your CRA account: sign in, open the individual account, choose Profile, scroll to Marital status, select Edit, and follow the steps. The page says that path's processing time is immediate. If you cannot receive the multi-factor sign-in code because your phone number changed, the same page says you have to update by phone. Signing in is covered in <a href="/blog/cra-my-account-guide/">the CRA account guide</a>.</p>
    <p>By phone, the benefits page's processing time is also immediate. It says to have your social insurance number, full name, date of birth, complete address, and an assessed return, notice of assessment or reassessment, or other tax document. The individual line it prints is 1-800-959-8281, with 1-866-426-1527 for Yukon, the Northwest Territories, and Nunavut, and 1-613-940-8495 (collect, through an operator) from outside Canada and the United States. Hours on that page are Monday to Friday, 8 am to 8 pm Eastern time. Someone else can call only if you are on the line and authorize them, or if they are your legal representative.</p>
    <p>By mail or fax, use <a href="${RC65}">Form RC65, Marital Status Change</a>, or a letter. The benefits page says a letter needs your name, phone numbers, social insurance number, the new status, the date of the change, and your signature. The form page, page date July 2, 2026, says individuals use RC65 to tell the CRA about a change of marital status. Mail or fax processing on the benefits page is 4 to 6 weeks after the documents arrive. You can also change the status when you file the return, on paper or by NETFILE or EFILE, but the page says not to wait for that if the change affects benefits.</p>
    <p>The CRA will not pass the new status to other departments. The benefits page says you have to tell each organization that pays you yourself.</p>

    <h2 id="benefits">What happens to the Canada child benefit and the GST/HST credit?</h2>
    <p>Both are recalculated from adjusted family net income, and that income drops the former partner once you are separated. The <a href="${BENEFITS}">benefits page</a> says payments are based on adjusted family net income, which includes your income and your spouse's or common-law partner's income if you have one. If that income changes because the status was updated, the CRA recalculates to see whether it paid too much or too little. The adjustment, if any, starts the month after the marital status changed.</p>
    <p>The credit people still call the GST/HST credit is named, on the <a href="${INDEX}">indexation page</a>, as the Canada Groceries and Essentials Benefit, formerly the goods and services tax/harmonized sales tax credit. The marital-status page points to booklet RC4210 for that benefit and booklet T4114 for the Canada child benefit. This page does not reprint payment tables. The July reset, and why a child-benefit deposit moves, is <a href="/blog/why-did-my-ccb-change/">why a Canada child benefit payment changes</a>. The benefit that replaced the GST/HST credit is the <a href="/blog/gst-hst-credit-groceries-essentials-benefit/">Groceries and Essentials Benefit guide</a>. How family net income sets the child benefit is the <a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit page</a>.</p>
    <p>If the recalculation shows an overpayment, the benefits page says the CRA sends a notice with a remittance voucher for the balance owing. It also points to the child and family benefits calculator for an estimate under the new status. Because the effective separation date is the first day apart, the month the adjustment starts can be earlier than the month you were allowed to call. That is why the <a href="${STATUS}">return page</a> tells you to amend credits after the 90 days complete, rather than guessing the status on a return filed too early.</p>

    <h2 id="support">Which support payments are deductible, and which are not?</h2>
    <p>Spousal support under a court order or written agreement is generally deducted by the payer and included by the recipient. Child support under an order or agreement made after April 1997 is neither deducted nor included. The <a href="${SUPPORT}">support-payments hub</a> says that with no court order or written agreement, the payments are not subject to the support rules at all: the payer deducts nothing, and the recipient does not report them.</p>
    <p>The <a href="${AMOUNT}">amount-to-claim page</a> splits the history at the same point the <a href="${FOLIO}">Income Tax Folio S1-F3-C3</a> uses. The folio, effective May 16, 2019, says the rules differ for orders and agreements made before May 1997 and after April 1997. <a href="${FOLIO}">Its paragraph 3.22</a> says that if the order or agreement has a commencement day, child support paid on or after that day, for a period that began on or after that day, is not included in the recipient's income and is not deductible by the payer. <a href="${FOLIO}">Paragraph 3.21</a> says a commencement day cannot be a day that is before May 1997, and that for an order or agreement made after April 1997 the commencement day is the day the order or agreement is made. A court order is made on the date it is rendered.</p>
    <p>An older order does not stay on the old system forever. The amount page says a pre-May 1997 order can switch if the payer and recipient elect, on <a href="${T1157}">Form T1157, Election for Child Support Payments</a>, to make child support not taxable and not deductible, or if the order says child support received after April 1997 is not taxable and not deductible, or if the order was changed after April 1997 to modify the child-support amount. The page says a cost-of-living adjustment is not that kind of change. The <a href="${FOLIO}">folio's paragraph 3.26</a> says the same about automatic cost-of-living increases and adjustments tied to the payer's income.</p>
    <p>Where one order sets a global amount for a spouse and a child, and it does not specify an amount for the spouse, the amount page says the CRA treats all of it as child support. The <a href="${FOLIO}">folio's paragraph 3.13</a> says the same: a support amount is a child support amount unless the order identifies it as being solely for the recipient.</p>
    <p>Child support also has to be caught up before spousal support is deductible, when both are payable to the same person under an order that has a commencement day. <a href="${FOLIO}">Folio paragraph 3.18</a> says amounts paid in the year are considered first to be for that child support. Only the balance can be spousal support, or child support for an earlier period. If the child support and the spousal support are payable to different people under different orders, <a href="${FOLIO}">paragraph 3.35</a> says that priority is applied separately to each recipient.</p>
    <p>On the return, the lines are split on purpose. The <a href="${PAID}">lines 21999 and 22000 page</a> says to enter on line 21999 the total support you paid under court orders or written agreements, including non-deductible child support, and on line 22000 only the deductible part. It warns that both lines have to be filled correctly or the claim can be delayed or denied. The recipient's side, described on the amount page, uses line 12799 for the total received and line 12800 for the taxable part.</p>
    <p>Register the paperwork when spousal support is in it. The <a href="${REG}">registration page</a> says that if the order or written agreement includes a payment of spousal support, you must register it with the CRA so it can verify which part is spousal and which part is child support. Use <a href="${T1158}">Form T1158, Registration of Family Support Payments</a>. The form page says people who pay spousal support use it to register the order or agreement. Do not attach the order to the return. Do not register an order that requires child support only. Send a separate T1158 for each order. If the amount later changes, other than a cost-of-living adjustment or a change the order already states, the registration page says to contact the CRA.</p>
    <p>A single lump sum that buys a release from future support is not periodic support. <a href="${FOLIO}">Folio paragraph 3.46</a> says a lump sum paid to obtain a release is not a support amount, whether it covers arrears, future payments, or both. <a href="${FOLIO}">Paragraph 3.44</a> allows a lump sum to qualify when it is arrears of periodic amounts that fell due after the order, an advance of future periodic support paid under a court order to secure the funds, or a court order that sets retroactive periodic maintenance for a specified period before the order. A lump sum under a written agreement for a period before the agreement is not a support amount.</p>

    <h2 id="dependant">Who can claim the amount for an eligible dependant?</h2>
    <p>One person in the household, for one dependant, and usually not the parent who has to pay child support for that child. The <a href="${DEP}">line 30400 page</a>, written for the 2025 tax year, says you can generally claim it if you did not claim the spouse or common-law partner amount, you did not have a spouse or partner or you had one but were not living together or supporting each other, and you supported an eligible dependant who lived with you in a home you maintained. The same page's text version says the dependant must be related by blood, marriage, common-law partnership, or adoption, and, while you supported them and lived with them, must have been a parent or grandparent, a child, grandchild, brother, or sister under 18, or a child, grandchild, brother, or sister who is 18 or older and has a mental or physical infirmity.</p>
    <p>The page is explicit about support. You cannot claim the amount for a child you had to make support payments for in the year. The exception is a separation that lasted only part of the year: you may claim line 30400 for that child, plus allowable amounts on line 30425 and line 31800, if you do not claim support paid to your spouse or partner on line 22000. The page says to claim whichever is better. If you claim the credits instead of the support, the <a href="${PAID}">lines 21999 and 22000 page</a> says to put the total support on line 21999 and zero on line 22000, so the CRA still has a record of the payments.</p>
    <p>The <a href="${CUSTODY}">custody page</a> states the ongoing rule. If you make child support and the other parent does not, you cannot claim line 30400 for that child. Only the parent who does not pay can claim it. If each of you has a clearly established requirement, under a court order or written agreement, to pay child support for the same child, one of you can still claim it if you agree who will. If you cannot agree, neither of you can. A change of custody during the year, so that each of you had to pay at some point, is the same agree-or-neither rule.</p>
    <p>A guidelines calculation is not, by itself, a requirement that both parents pay. The custody page says an order that calculates support from a statutory scheme such as the Federal Child Support Guidelines does not necessarily establish a requirement for both parents to pay, and using both incomes in the calculation is not enough. Unless the order clearly says both must pay, only one parent is the payer, that payer cannot claim the amount, and the recipient may, if they otherwise qualify. <a href="${FOLIO}">Folio paragraphs 3.75 and 3.76</a>, which discuss the Federal Court of Appeal decision in Verones, say the same thing.</p>
    <p>The dollar maximum depends on the tax year and on your income. The <a href="${INDEX}">indexation table</a> shows the amount for an eligible dependant for someone whose net income is at or below the start of the 29% bracket: $16,129 for the 2025 tax year, $16,452 for the 2026 tax year, and $16,879 for the 2027 tax year. The same table puts the start of that 29% bracket at $177,882 for 2025, $181,440 for 2026, and $186,157 for 2027. Once net income reaches the 33% bracket, the maximum on the table is lower: $14,538 for 2025, $14,829 for 2026, and $15,214 for 2027. That bracket starts at $253,414 for 2025, $258,482 for 2026, and $265,203 for 2027. The line 30400 page, for the 2025 tax year, also says the dependant's net income must be under your basic personal amount, or under that amount plus $2,687 if they are dependent because of an infirmity. The indexation table's 2025 Canada caregiver amount on that row is $2,687. The claim goes on line 30400 federally and, outside Quebec, on line 58160 of the provincial or territorial Form 428. Quebec uses its own return. The wider life-events overview is <a href="/blog/life-events-tax-implications/">life events and their tax consequences</a>; the amount and the support lines on this page are the detail that overview does not file.</p>

    <h2 id="fees">Which legal fees does the CRA say you can deduct?</h2>
    <p>The recipient can deduct fees to get, defend, or collect support. The payer cannot deduct the fees to negotiate it, or the fees for the divorce itself. The <a href="${PAID}">lines 21999 and 22000 page</a> says the payer cannot claim legal and accounting fees, on line 22000, line 22100, or line 23200, that were incurred to get a separation or divorce, to establish, negotiate, or contest the amount of support, or to establish child custody or visitation rights.</p>
    <p>Folio S1-F3-C3, under legal and accounting fees, matches that list and adds that a payer cannot deduct fees incurred to reduce or terminate support. <a href="${FOLIO}">Paragraphs 3.78 and 3.80</a> say neither person deducts fees to get a separation or divorce, to establish custody or visitation, or to equalize family assets, and a payer does not deduct fees to establish, negotiate, contest, reduce, or terminate support.</p>
    <p><a href="${FOLIO}">Paragraph 3.81</a> says a recipient can deduct legal and accounting fees incurred to establish the amount of support from a current or former spouse or common-law partner; to establish support from the legal parent of their child, where that person is not a spouse or partner and the support is payable under a court order; to seek an increase; to defend against a reduction; to collect late support; or to request that child support payments be non-taxable. <a href="${FOLIO}">Paragraph 3.83</a> says the recipient can still deduct the fees if the claim was unsuccessful, as long as it was bona fide, not frivolous, and had a reasonable chance of success. <a href="${FOLIO}">Paragraph 3.84</a> says qualifying fees may be deducted on an accrual basis, and that if costs are awarded only the net fees are deducted. A costs award for fees already deducted in an earlier year is included in income in the year it is received. <a href="${FOLIO}">Paragraph 3.79</a> says a recipient cannot deduct fees to collect a lump sum that is not arrears of periodic support, an amount that is not a support amount, or an amount from an estate.</p>

    <h2 id="property">Can you transfer property or an RRSP without tax on the transfer?</h2>
    <p>Capital property can move at cost, and an RRSP can move directly, when the conditions in the Act are met. Neither rule is a cash-out. Selling first, then paying the other person, is a different transaction.</p>
    <p><a href="${S73}">Subsection 73(1)</a> of the Income Tax Act applies when capital property of an individual, other than a trust, is transferred in circumstances described in subsection 73(1.01), and both the individual and the transferee are resident in Canada at that time. Unless the individual elects in the return for the year of the transfer that subsection 73(1) not apply, the property is deemed disposed of for proceeds equal to its adjusted cost base immediately before the transfer, or, for depreciable property of a prescribed class, a portion of the undepreciated capital cost. The transferee is deemed to acquire it for that same amount. Subsection 73(1.01) covers a transfer to the individual's spouse or common-law partner, and a transfer to a former spouse or common-law partner in settlement of rights arising out of the marriage or common-law partnership. The election out is made on the transferor's return for that year. This page does not compute a gain, because the rollover is the absence of one unless that election is filed.</p>
    <p>For an RRSP, <a href="${S146}">subsection 146(16)</a> allows a plan to provide for a payment or transfer before maturity. Paragraph 146(16)(b) is the breakdown case: a transfer to an RRSP or RRIF of the spouse, common-law partner, or former spouse or partner, where the two people are living separate and apart, and the transfer is made under a decree, order, or judgment of a competent tribunal, or under a written separation agreement, relating to a division of property in settlement of rights arising out of, or on the breakdown of, the marriage or common-law partnership. Paragraph 146(16)(c) says that amount is not, solely because of the payment or transfer, included in the income of the transferor or of the spouse or former spouse. <a href="${T2220}">Form T2220</a> is the CRA form for a direct transfer of all or part of an annuitant's RRSP or RRIF to an RRSP or RRIF of the current or former spouse or common-law partner in the specific situations the form describes. The form's title also names a PRPP or an SPP. Withdrawing the RRSP and handing over the cash is not this transfer, and the withdrawal would be income. The form page does not set out a dollar limit.</p>

    <h2 id="attribution">When do the attribution rules stop applying?</h2>
    <p>Income attribution stops for the period you live apart because of the breakdown. Capital-gain attribution stops for a disposition during that period only if you both elect. <a href="${S745}">Subsection 74.5(3)</a> says that where property was lent or transferred to a spouse or common-law partner, subsection 74.1(1) does not apply to income or loss from the property, or from substituted property, that relates to any period throughout which the two of you are living separate and apart because of a breakdown. Section 74.2, which attributes capital gains and losses, does not apply to a disposition that happens while you are living separate and apart for that reason, if an election made jointly with that person, choosing not to have section 74.2 apply, is filed with your return for the year of the disposition or for any preceding year.</p>
    <p>Subsection 74.5(4) is the corporate cousin. It says no amount is included under subsection 74.4(2) for a spouse or common-law partner for any period throughout which you are living separate and apart because of a breakdown. The income rule in paragraph 74.5(3)(a) does not ask for a form. The capital-gain rule in paragraph 74.5(3)(b) does. Missing the joint election leaves the gain attributed.</p>

    <h2 id="checklist">What belongs on a first-year checklist, and which form or line is it?</h2>
    <p class="did-you-know" data-info-gain>The first year is a sequence, not a single tick box: wait out the 90 days, report the first day apart on Form RC65 or in the CRA account, register spousal support on Form T1158, put total support on line 21999 and only the deductible part on line 22000, choose line 30400 or that deduction, and use Form T2220 if an RRSP or RRIF moves under a separation agreement.</p>
    <p>The table below is a checklist built from the pages linked in this article. It is not a sample family's year, and it does not pick a calendar date for you. The day count starts when you begin living apart because of the breakdown.</p>
    <table>
        <caption>First year after a separation: what the CRA rules require, and the form or line</caption>
        <thead>
            <tr><th>When</th><th>What the rule does</th><th>Form or line</th></tr>
        </thead>
        <tbody>
            <tr>
                <td>The day you start living apart</td>
                <td>You are not separated yet. If this period includes December 31 and you file before <a href="${STATUS}">90 days</a> have run, the return still says married or common-law.</td>
                <td>Marital status on page 1 of the return</td>
            </tr>
            <tr>
                <td>Once 90 days apart have passed</td>
                <td>You are separated. The date of separation is the day you started living apart. Do not report it before the 90 days.</td>
                <td><a href="${RC65}">Form RC65</a>, or Profile, Marital status, in the CRA account</td>
            </tr>
            <tr>
                <td>By the end of the month after the status change</td>
                <td>Tell the CRA. The benefits page's example is a March change reported by the end of April. For a separation, the 90-day wait comes first.</td>
                <td>RC65, the account, or the individual enquiries line on the benefits page</td>
            </tr>
            <tr>
                <td>The month after the status change</td>
                <td>Child benefits and the groceries benefit (formerly the GST/HST credit) are recalculated from adjusted family net income without the former partner.</td>
                <td>No line on the T1. The CRA recomputes the benefit.</td>
            </tr>
            <tr>
                <td>When the order includes spousal support</td>
                <td>Register the order or agreement. Do not attach it to the return. Skip registration if the order is child support only.</td>
                <td><a href="${T1158}">Form T1158</a>, one per order</td>
            </tr>
            <tr>
                <td>On the return for the year you paid support</td>
                <td>Report every dollar paid under the order, then claim only the deductible spousal part. Child support under an after-April-1997 order is not the deductible part.</td>
                <td>Line 21999 for the total, line 22000 for the deductible part</td>
            </tr>
            <tr>
                <td>On the return for the year you received support</td>
                <td>Report the total received, and include only the taxable part. The same after-April-1997 child support is not taxable.</td>
                <td>Line 12799 for the total, line 12800 for the taxable part</td>
            </tr>
            <tr>
                <td>The year the breakdown happens</td>
                <td>Choose the support deduction or the spouse or eligible-dependant credit, whichever is better. Do not claim both. If you keep the credit, enter zero on line 22000.</td>
                <td>Line 22000, or line 30300 or <a href="${DEP}">line 30400</a></td>
            </tr>
            <tr>
                <td>A later year, while you still pay child support</td>
                <td>The parent who must pay for that child does not claim line 30400 for the child, unless you both must pay and you agree who claims.</td>
                <td>Line 30400, and line 58160 outside Quebec</td>
            </tr>
            <tr>
                <td>When capital property is transferred in settlement</td>
                <td>It rolls at adjusted cost base if both people are resident, unless the transferor elects out on that year's return.</td>
                <td>Subsection 73(1) and (1.01). The election is on the return.</td>
            </tr>
            <tr>
                <td>When an RRSP is divided</td>
                <td>A direct transfer to the other person's RRSP or RRIF, under an order or written separation agreement, is not income solely because of the transfer.</td>
                <td><a href="${T2220}">Form T2220</a>, under subsection 146(16)</td>
            </tr>
            <tr>
                <td>While you live apart because of the breakdown</td>
                <td>Income attribution on property lent or transferred to the spouse stops for that period. A capital gain on a disposition during the period stays unattributed only if you file a joint election.</td>
                <td>Subsection 74.5(3). The gain election goes with the return.</td>
            </tr>
        </tbody>
    </table>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does a divorce judgment replace the 90-day test?</h3>
    <p>No. Divorced means you are legally divorced, which is its own tick box. Separated is the status after 90 days apart because of a breakdown, and it can apply before any divorce judgment. Support, the rollover, and the RRSP transfer look at living separate and apart and at the order or written agreement, which can exist while you are still only separated.</p>
    <h3>Can the groceries benefit and the child benefit switch to one income the week someone moves out?</h3>
    <p>Not from the week you move out. You report the separation after 90 days, using the first day apart as the date, and the benefits page says the adjustment starts the month after the status changed. Until then, adjusted family net income still includes a spouse or partner.</p>
    <h3>If my order is from the 1990s, is the child support still deductible?</h3>
    <p>It can be, until a commencement day exists. The folio says an order made before May 1997 has no commencement day unless one is triggered, including a T1157 election, a change after April 1997 to the child-support amount that is more than a cost-of-living adjustment, or a later order that changes the total child support. After that day, child support for periods from that day on is not deducted and not taxed.</p>
    <h3>We share the children equally. Can we each claim an eligible dependant?</h3>
    <p>Not for the same child, and not automatically for one each. The amount cannot be split. If the order clearly requires both of you to pay child support, you must agree which one of you claims line 30400 for that child, or neither can. If the order requires only one of you to pay, that payer cannot claim the child, even when both incomes were used to set the number.</p>
    <h3>Are the lawyer's bills for the separation agreement deductible?</h3>
    <p>Not the bill for getting the separation or for dividing property. The payer also cannot deduct fees to negotiate or contest the amount of support or to settle custody. The recipient can deduct fees to establish support, to raise it, to resist a reduction, to collect arrears, or to ask that child support be non-taxable, on the folio's list.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${STATUS}">Canada Revenue Agency: Marital status on the return</a>, reviewed December 2, 2026</li>
        <li><a href="${BENEFITS}">Canada Revenue Agency: Change your marital status for benefits and credits</a>, reviewed December 2, 2026</li>
        <li><a href="${RC65}">Canada Revenue Agency: Form RC65, Marital Status Change</a>, reviewed December 2, 2026</li>
        <li><a href="${SUPPORT}">Canada Revenue Agency: Support payments</a>, reviewed December 2, 2026</li>
        <li><a href="${AMOUNT}">Canada Revenue Agency: Support payments, amount you can claim or report</a>, reviewed December 2, 2026</li>
        <li><a href="${REG}">Canada Revenue Agency: Registering your court order or written agreement</a>, reviewed December 2, 2026</li>
        <li><a href="${PAID}">Canada Revenue Agency: Lines 21999 and 22000, support payments made</a>, reviewed December 2, 2026</li>
        <li><a href="${FOLIO}">Canada Revenue Agency: Income Tax Folio S1-F3-C3, Support Payments</a>, reviewed December 2, 2026</li>
        <li><a href="${T1158}">Canada Revenue Agency: Form T1158, Registration of Family Support Payments</a>, reviewed December 2, 2026</li>
        <li><a href="${T1157}">Canada Revenue Agency: Form T1157, Election for Child Support Payments</a>, reviewed December 2, 2026</li>
        <li><a href="${DEP}">Canada Revenue Agency: Line 30400, amount for an eligible dependant (2025 tax year)</a>, reviewed December 2, 2026</li>
        <li><a href="${CUSTODY}">Canada Revenue Agency: Child custody and the amount for an eligible dependant</a>, reviewed December 2, 2026</li>
        <li><a href="${INDEX}">Canada Revenue Agency: Indexation adjustment for personal income tax and benefit amounts</a>, reviewed December 2, 2026</li>
        <li><a href="${T2220}">Canada Revenue Agency: Form T2220, transfer on breakdown of marriage or common-law partnership</a>, reviewed December 2, 2026</li>
        <li><a href="${S73}">Justice Laws: Income Tax Act, section 73</a>, reviewed December 2, 2026</li>
        <li><a href="${S745}">Justice Laws: Income Tax Act, section 74.5</a>, reviewed December 2, 2026</li>
        <li><a href="${S146}">Justice Laws: Income Tax Act, section 146</a>, reviewed December 2, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/common-law-taxes-benefits-canada/">When the CRA says you are common-law</a></li>
        <li><a href="/blog/why-did-my-ccb-change/">Why a Canada child benefit payment changes</a></li>
        <li><a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit and adjusted family net income</a></li>
        <li><a href="/blog/gst-hst-credit-groceries-essentials-benefit/">Canada Groceries and Essentials Benefit</a></li>
        <li><a href="/blog/life-events-tax-implications/">Life events and taxes, the wider map</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a return after you assess</a></li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The separation changes a handful of lines. The rest of the return is still there.</strong></p>
        <p>The 2026 tax guide walks through the credits and deductions on a Canadian return, including the lines that move when a household splits.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/cpp-credit-splitting-canada/">CPP credit splitting after divorce or separation</a> &middot; <a href="/blog/common-law-taxes-benefits-canada/">Common-law status</a> &middot; <a href="/blog/why-did-my-ccb-change/">Why a CCB payment changes</a> &middot; <a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit</a> &middot; <a href="/blog/life-events-tax-implications/">Life events and taxes</a> &middot; <a href="/blog/change-tax-return-refile-t1-adj/">Changing a return</a> &middot; <a href="/blog/ccb-shared-custody-canada/">Canada child benefit and shared custody</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const separationDivorceTaxesCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'life-events-estates',
  slug: 'separation-divorce-taxes-canada',
  title: 'Separation and Divorce Taxes in Canada: What Changes and When',
  excerpt:
    'When the CRA says you are separated, what happens to the Canada child benefit and the former GST/HST credit, which support is deductible, who claims line 30400, and which form moves an RRSP.',
  content,
});
