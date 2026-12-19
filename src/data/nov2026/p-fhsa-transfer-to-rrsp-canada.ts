import { batchFooter, batchPost } from './types';

const D = '2026-12-04';
const HUB = '/category/taxes/registered-accounts-tax/';
const CLOSE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/closing-your-fhsa.html';
const OUT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/withdrawals-transfers-out-your-fhsas.html';
const INTO = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/transfers-into-your-fhsas.html';
const EXCESS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/what-happens-contribute-transfer-too-much.html';
const DEDUCT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/tax-deductions-fhsa-contributions.html';
const DEFS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/definitions.html';
const MAIN = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html';
const REPORT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/reporting-fhsa-activities-income-benefit-return.html';
const S146 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-146.6.html';

const disclaimer = `General education, not tax advice. The maximum participation period, the direct-transfer rule, Forms RC720, RC721, RC725 and RC727, and the $8,000 and $40,000 limits come from the Canada Revenue Agency's FHSA pages, read on December 4, 2026. Subsections 146.6(6) to 146.6(10) and the definition of maximum participation period come from the Income Tax Act, consolidated current to November 12, 2026, read the same day. The three holders in the timeline are illustrations, not real account holders. A qualifying home purchase is a different withdrawal. Confirm the transfer with the issuer and the CRA or a tax professional.`;

const content = `<div class="container">

    <div class="hook">
        An FHSA that never buys a house still has a last day. <span class="highlight">A direct transfer to your own RRSP or RRIF is the move that does not use RRSP deduction room.</span> This page, in the <a href="${HUB}">TFSA, RRSP and FHSA tax rules</a> hub, is that deadline and that transfer.
    </div>

    <p>Transfer it directly to an RRSP or RRIF of which you are the annuitant, before the maximum participation period ends. The Canada Revenue Agency's <a href="${CLOSE}">closing page</a> ends that period on December 31 of the earliest of three years: the 15th anniversary of opening, the year you turn 71, and the year after your first qualifying withdrawal. With no excess, the transfer is not income and does not use RRSP room.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The CRA's three end-points and the Income Tax Act's definition land on the same December 31. The Act counts the 14th anniversary and age 70, then ends at the end of the following year. The CRA page counts the 15th anniversary, age 71, and the year after a qualifying withdrawal.</li>
            <li>A direct transfer on Form RC721, to an RRSP or RRIF under which you are the annuitant, is not included in income when you have no excess FHSA amount. It does not affect unused RRSP deduction room or unused FHSA participation room.</li>
            <li>If you withdraw the money and contribute it yourself, the withdrawal is taxable and the RRSP deposit is a new contribution that uses deduction room.</li>
            <li>The other direction, RRSP into FHSA, uses Form RC720. It uses FHSA participation room, is not deductible, and does not give the RRSP room back.</li>
            <li>A designated transfer on Form RC727 is only for an excess FHSA amount that came from RRSP-to-FHSA transfers. It is not the ordinary way to wind up an unused account.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#period">When the period ends</a></li>
            <li><a href="#same-day">Why the two clocks match</a></li>
            <li><a href="#left-open">If you miss the date</a></li>
            <li><a href="#direct">The direct transfer</a></li>
            <li><a href="#room">RRSP room</a></li>
            <li><a href="#yourself">Withdrawing it yourself</a></li>
            <li><a href="#other-way">RRSP into an FHSA</a></li>
            <li><a href="#designated">Designated transfers</a></li>
            <li><a href="#taxable">Taxable withdrawals</a></li>
            <li><a href="#timeline">Three illustration timelines</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="period">When does an unused FHSA have to close?</h2>
    <p>By December 31 of the year the maximum participation period ends, and that year is fixed when you open the first FHSA even if you never contribute. The <a href="${CLOSE}">closing page</a> says the period begins when you open your first FHSA and ends on December 31 of the year in which the earliest of three events occurs: the 15th anniversary of opening your first FHSA, the year you turn 71, or the year following your first qualifying withdrawal. You should close all of your FHSAs before that period ends.</p>
    <p>Opening is the clock, not the first deposit. The closing page's own example is a person who opens in August 2025 and does not contribute until a later year. The period still ends on December 31 of the year of the 15th anniversary, because the account was opened in 2025. Skipping contributions does not pause it. The <a href="${MAIN}">FHSA overview</a> says participation room in the first year you open an FHSA is $8,000. The <a href="${DEFS}">definitions page</a> states the lifetime FHSA limit as $40,000, which is the most you can generally contribute or transfer in from RRSPs over the life of the accounts. Those ceilings cap what can go in. They do not extend the participation period.</p>
    <p>A qualifying withdrawal is the purchase path, and it shortens the clock. The closing page says the period ends on December 31 of the year following the year of that first qualifying withdrawal. Contributions after the first qualifying withdrawal are not deductible in any year. The <a href="${DEDUCT}">deductions page</a> says that in those words. How to time the purchase itself, including the Home Buyers' Plan beside it, is the <a href="/blog/fhsa-home-purchase-sequencing-canada/">FHSA purchase sequencing guide</a>. This page is the path when that withdrawal never happens, or when property is still in the account after it does.</p>

    <h2 id="same-day">Why does the Act talk about the 14th anniversary and age 70?</h2>
    <p>Because it ends the period at the end of the year after the event, and the CRA page names the year the period actually finishes. <a href="${S146}">Section 146.6</a>, in the consolidation current to November 12, 2026, defines the maximum participation period as beginning when you first enter into a qualifying arrangement. It ends at the end of the year following the year in which the earliest of three events occurs: the 14th anniversary of that date, the day you attain 70 years of age, or the first qualifying withdrawal. The end of the following year is December 31 of the next calendar year.</p>
    <p>Put the two clocks on the same opening. The 14th anniversary falls in the fourteenth year after the opening year. The Act then runs to the end of the next year, which is the year of the 15th anniversary. Attaining age 70 happens in a calendar year. The Act ends the period at the end of the following year, which is the year you turn 71. A first qualifying withdrawal happens in a calendar year. The Act ends the period at the end of the following year, which is the year after that withdrawal. The CRA <a href="${CLOSE}">closing page</a> states those three finishing years directly and tells you to close by December 31 of the earliest one. The arithmetic in the timeline below is that identity, applied to three illustration holders, not a second rule.</p>
    <p>The Act also says the arrangement itself must cease to be an FHSA after the end of the holder's maximum participation period. That is paragraph (g) of the qualifying-arrangement conditions in subsection 146.6(2). Closing is not a courtesy. It is how the account stops being an FHSA before the statute says it has already stopped.</p>

    <h2 id="left-open">What is included in income if property is still there after that December 31?</h2>
    <p>The fair market value of all the property in the FHSAs at the end of that December 31. The <a href="${CLOSE}">closing page</a> says the accounts lose their status as FHSAs once the maximum participation period ends. You include that fair market value, as of the end of the day on December 31, as income on the return for that year. The issuer reports the amount deemed received on FHSA cessation on a T4FHSA. You do not send the CRA confirmation that you closed the account unless the CRA asks. You follow the issuer's closing instructions, and the issuer tells the CRA.</p>
    <p>Before that day, the same page says you can generally transfer the property on a tax-deferred basis to your RRSPs or RRIFs, or you can take a taxable withdrawal and include what you receive as income in the year you receive it. A taxable withdrawal is reported on the T4FHSA as well. Leaving the account open past the period is the outcome that taxes the whole remaining value in one year, including growth, with no RRSP deduction attached to it. The transfer section below is how the direct-transfer path avoids that inclusion.</p>

    <h2 id="direct">How do you transfer an FHSA to an RRSP without including it in income?</h2>
    <p>You have the issuer move the property straight to an RRSP or RRIF under which you are the annuitant, and the amount cannot exceed the fair market value of your FHSAs minus any excess FHSA amount. The <a href="${OUT}">withdrawals and transfers-out page</a> says you can transfer property from your FHSAs to your RRSPs or RRIFs without immediate tax consequences when it is a direct transfer and you do not have an excess FHSA amount. You can only transfer to a plan or fund of which you are the annuitant. You fill out Form RC721, Transfer from your FHSA to your FHSA, RRSP or RRIF, and give it to the financial institution. The institution does not have to use that form. It may use another document, and it has to confirm the details of the transfer to you.</p>
    <p><a href="${S146}">Section 146.6</a> is the statute behind that sentence. The direct-transfer subsection applies when the amount is transferred directly, for the holder, to another FHSA of the holder or to an RRSP or RRIF under which the holder is the annuitant, and, where it is not going to another FHSA, the amount does not exceed the total fair market value of the property in the FHSAs of that holder minus the excess FHSA amount immediately before the transfer. The tax-free-transfer subsection then says the amount is not included in income by reason only of the transfer, and that no deduction may be made in respect of the amount. A transfer on a marriage breakdown, or to a surviving spouse or common-law partner, is a different branch of that direct-transfer rule. This page is the holder's own transfer.</p>
    <p>A direct transfer means the institutions move the property. The withdrawals page says you must not withdraw it yourself and contribute it to the other plan. That self-directed version is not a direct transfer. After a clean direct transfer, the property sits in the RRSP or RRIF and follows ordinary RRSP or RRIF rules. A later withdrawal from that RRSP or RRIF is income in the year you receive it. The <a href="/blog/rrsp-playbook/">RRSP playbook</a> is the account it becomes. The comparison of which account to fund while you still might buy is the <a href="/blog/rrsp-vs-tfsa-vs-fhsa/">RRSP, TFSA and FHSA comparison</a>. The account rules while you are still saving for a home are the <a href="/blog/fhsa-guide/">FHSA guide</a>.</p>

    <h2 id="room">Does the transfer use RRSP deduction room?</h2>
    <p>No, when it is a direct transfer and you do not have an excess FHSA amount. The <a href="${OUT}">withdrawals and transfers-out page</a> says an amount transferred directly from your FHSAs to your RRSPs or RRIFs will not impact your unused RRSP deduction room or your unused FHSA participation room. Subsection 146.6(8) says no deduction may be made in respect of the amount. You do not claim the transferred dollars again on the RRSP line, and you do not need unused RRSP room to receive them. How the CRA builds the deduction limit you are not using is the <a href="/blog/rrsp-deduction-limit-explained/">RRSP deduction limit guide</a>. The year's ceilings, including the FHSA amounts, are the <a href="/blog/contribution-limits/">contribution limits table</a>.</p>
    <p>If you do have an excess FHSA amount, the tax-free portion is capped. The withdrawals page says the maximum you can transfer and avoid immediate tax is the total fair market value of all property in your FHSAs minus the excess FHSA amount. <a href="${S146}">Section 146.6</a> covers the rest. Where the tax-free-transfer rule does not apply, the amount is deemed received from the FHSA by the holder, and the holder or annuitant of the receiving plan is deemed to have paid it as a contribution or premium. A transfer that is only partly inside the direct-transfer limit is split: the allowed portion stays tax-free, and the remainder is deemed received and deemed contributed. That remainder is income from the FHSA and a new RRSP contribution. The new contribution uses deduction room and can create an excess RRSP contribution. This page does not restate the RRSP excess-contribution tax. The room guide is the place to see what room you actually have before you move more than the allowed portion.</p>
    <p>If there is no excess at the time of the transfer, the withdrawals page says you do not report the transfer out of the FHSAs into your RRSPs or RRIFs on the return. The <a href="${REPORT}">reporting page</a> gives Schedule 15 instructions for the 2025 tax year. You fill it out if you opened a first FHSA that year, contributed, transferred property in from an RRSP, made a designated amount, made a qualifying withdrawal, claimed an FHSA deduction, or became a successor holder of a first FHSA. A clean wind-up transfer with no excess is the case the withdrawals page tells you not to put on the return. Keep the issuer's confirmation anyway. The <a href="/blog/cra-my-account-guide/">CRA My Account guide</a> is how you read what the CRA later shows for the accounts. This page did not open a signed-in session, so it does not describe a particular screen.</p>

    <h2 id="yourself">What if you withdraw the FHSA and contribute the cash to the RRSP yourself?</h2>
    <p>The withdrawal is taxable, and the RRSP deposit is a new contribution that reduces unused RRSP deduction room. The <a href="${OUT}">withdrawals and transfers-out page</a> says that in one paragraph. It is not a direct transfer, so subsection 146.6(8) does not apply. <a href="${S146}">Subsection 146.6(6)</a> includes in income amounts received out of an FHSA, other than a qualifying withdrawal, a designated amount, or an amount otherwise included. The cash you took is that inclusion. The RRSP contribution you then make is tested against your deduction limit like any other contribution. It can also create an excess RRSP contribution if the room is not there.</p>
    <p>That is a different product from the Home Buyers' Plan. The Home Buyers' Plan is a withdrawal from an RRSP for a qualifying home, with a repayment schedule. An FHSA-to-RRSP transfer is property leaving the FHSA. They can sit beside each other when you do buy. They are not substitutes when you do not. The repayment rules are the <a href="/blog/home-buyers-plan-hbp-guide/">Home Buyers' Plan guide</a>. Using both for one purchase is the sequencing guide, not this page.</p>

    <h2 id="other-way">What happens if you transfer an RRSP into the FHSA instead?</h2>
    <p>It uses FHSA participation room, it is not deductible, and it does not restore RRSP deduction room. The <a href="${INTO}">transfers-into page</a> says you complete a direct transfer from an RRSP to an FHSA on Form RC720, Transfer from your RRSP to your FHSA. The transfer reduces unused FHSA participation room. The <a href="${DEDUCT}">deductions page</a> says transfers from RRSPs to FHSAs cannot be claimed as a deduction. The transfers-into page says the transfer will not restore unused RRSP deduction room. If you already have an excess RRSP contribution, moving it to the FHSA does not clear that excess. The page points that case to Guide T4040.</p>
    <p>Doing it yourself fails the same way, in the other direction. The transfers-into page says a withdrawal from the RRSP that you then contribute to the FHSA is not a direct transfer. The RRSP withdrawal is included as RRSP income. The FHSA deposit is a contribution, and a contribution can be deductible, unlike the direct transfer. You can end up including the RRSP withdrawal and deducting the FHSA contribution in the same year. That is not a free round trip. It uses the year's FHSA room, and the RRSP room you used when you first contributed is still gone. The overview page says the same thing in short form: transfers from RRSPs to FHSAs are not deductible.</p>
    <p>A spousal or common-law partner RRSP has an extra gate. The transfers-into page says you generally can transfer from your spousal or common-law partner RRSP to your FHSA, but not if your spouse or common-law partner contributed to any spousal or common-law partner RRSP under which you are the annuitant in the year of the transfer or the two previous calendar years. If they did, the page says the transfer is treated as a taxable withdrawal from that spousal RRSP and as a regular FHSA contribution. Form T2205 is how the page says you split that income between the two of you. The direct-transfer form is still Form RC720. None of this gives either person the RRSP room back.</p>

    <h2 id="designated">When is a designated transfer the right form?</h2>
    <p>Only when you are removing an excess FHSA amount that came from transfers in from RRSPs. The <a href="${EXCESS}">excess page</a> says one way to reduce or eliminate an excess FHSA amount is a direct transfer of a designated amount from your FHSAs to your RRSPs or RRIFs. You fill out Form RC727, Designate an Excess FHSA Amount as a Withdrawal from your FHSA or as a Transfer to your RRSP or RRIF, and give it to the issuer. A designated transfer is not included in income. The excess page says it will not impact your unused RRSP deduction room.</p>
    <p>The amount is capped by what you transferred in, not by the whole account. The excess page says a designated transfer cannot exceed the total transfers from your RRSPs to your FHSAs as of the designation date, minus designated transfers you already made. If you only contributed and never transferred from an RRSP, you cannot cure the excess with a designated transfer. You use a designated withdrawal, which is also on Form RC727, and that withdrawal is limited to contributions minus previous designated withdrawals. If you did both, you may need one of each. A designated withdrawal is not included in income either. Neither one is a substitute for the RC721 wind-up of an account that was never over the limit.</p>
    <p>The tax on an excess that you leave in place is separate from the transfer. The excess page says you pay a tax of 1% per month on the highest excess FHSA amount in the month, and you file Form RC728, First Home Savings Account (FHSA) Return, with Form RC728-SCH-A, Schedule A, Excess FHSA Amounts. A designated transfer or designated withdrawal stops the excess from continuing. It does not erase the months already counted. The ordinary RC721 transfer of a non-excess balance does not file that return.</p>

    <h2 id="taxable">What tax applies to a taxable FHSA withdrawal?</h2>
    <p>You include the amount in income for the year you receive it, and the issuer withholds income tax that you claim as a credit. The <a href="${OUT}">withdrawals and transfers-out page</a> says a withdrawal that is not a qualifying withdrawal, a designated amount, or an amount otherwise included in income is a taxable withdrawal. It must be included on the return for the year received. It is subject to income tax withholding. You claim the withheld tax as a credit toward tax owing for that year. The page does not print a percentage table for that withholding. A percentage is not published on the page reviewed. Do not borrow the RRSP withholding schedule and assume it is the FHSA schedule.</p>
    <p>A qualifying withdrawal is the exception that is not this tax. It requires Form RC725, Request to Make a Qualifying Withdrawal from your FHSA, plus the other conditions on the withdrawals page, including a written agreement to buy or build a qualifying home and Canadian residency. You do not repay a qualifying withdrawal. You also cannot cancel it. Putting the money back is a new contribution. Once the first qualifying withdrawal has been made, the closing deadline is December 31 of the following year, whether or not you still hold the home. Property left after that is the cessation income in the section above, unless you transferred it out in time.</p>
    <p>There is no direct transfer from an FHSA to a TFSA. The withdrawals page's example says the institution will not do that transfer. You would take a taxable withdrawal and then make a new TFSA contribution, which uses TFSA room. Moving securities from a non-registered account into a TFSA or RRSP is a different disposition, with its own gain and denied-loss rules. That is the <a href="/blog/in-kind-contributions-tfsa-rrsp-canada/">in-kind contribution guide</a>.</p>

    <h2 id="timeline">When must three illustration holders close?</h2>
    <p>Each date below is the earliest CRA finishing year, and it matches the Act's "end of the following year" count. The holders are not real people. No contribution balance is assumed, because the closing page's rule does not depend on the balance. It depends on the opening year, the age in that year, and whether a qualifying withdrawal happened.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> Illustration only. An account opened in 2024 at age 28, with no qualifying withdrawal, closes by December 31, 2039. One opened in 2026 at age 62, with no qualifying withdrawal, closes by December 31, 2035. One opened in 2025 at age 35, with a first qualifying withdrawal in 2030, closes by December 31, 2031. The Act's 14th-anniversary and age-70 count reaches the same three dates.</p>
    <div class="example-calculation">
        <div class="table-wrapper">
            <table>
                <caption>Illustration holders only. Ages are the age in the opening year. No real account and no real balance.</caption>
                <thead>
                    <tr><th>Illustration holder</th><th>What the CRA closing page uses</th><th>What section 146.6 uses</th><th>Close by</th></tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Illustration holder A. Opened in 2024 at age 28. No qualifying withdrawal.</td>
                        <td>The 15th anniversary falls in 2039. The year this holder turns 71 is later. No qualifying withdrawal. The earliest finishing year is 2039.</td>
                        <td>The 14th anniversary falls in 2038. The period ends at the end of the following year, which is 2039. Attaining age 70 is later than that anniversary.</td>
                        <td>December 31, 2039</td>
                    </tr>
                    <tr>
                        <td>Illustration holder B. Opened in 2026 at age 62. No qualifying withdrawal.</td>
                        <td>This holder turns 71 in 2035. The 15th anniversary falls in 2041, which is later. The earliest finishing year is 2035.</td>
                        <td>This holder attains age 70 in 2034. The period ends at the end of the following year, which is 2035. The 14th anniversary falls in 2040, which is later.</td>
                        <td>December 31, 2035</td>
                    </tr>
                    <tr>
                        <td>Illustration holder C. Opened in 2025 at age 35. First qualifying withdrawal in 2030.</td>
                        <td>The year following that withdrawal is 2031. The 15th anniversary falls in 2040. The year this holder turns 71 is later. The earliest finishing year is 2031.</td>
                        <td>The first qualifying withdrawal is in 2030. The period ends at the end of the following year, which is 2031. The 14th anniversary falls in 2039, which is later.</td>
                        <td>December 31, 2031</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
    <p>Read the table as a deadline, not as advice to open at a particular age. Holder A's anniversary rule finishes first. Holder B's age rule finishes first. Holder C's qualifying withdrawal finishes first, and it finishes in the year after the withdrawal, not in the year of the withdrawal. A contribution in a later year would not move any of the three dates. The closing page's worked examples use different names, different ages, and different years. This table does not copy those balances. If your opening year or your age in that year differs, recompute the three candidates and take the earliest. If a birthday falls on December 31, it is still the calendar year you turn 71 on the CRA page, and the calendar year you attain 70 in the Act.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can you transfer an FHSA to an RRSP more than once?</h3>
    <p>Yes, while the account is still an FHSA and the direct-transfer conditions are met. The withdrawals page does not limit you to a single transfer. Each direct transfer to your own RRSP or RRIF stays out of income if you have no excess FHSA amount, or if the amount stays within fair market value minus the excess. You still have to empty the accounts by the December 31 in the timeline. A series of transfers does not extend the period.</p>
    <h3>Does the transfer have to be cash?</h3>
    <p>No. The Act and the withdrawals page both speak of property, or an amount equal to its value. Subsection 146.6(7) applies to an amount transferred directly. The qualifying-arrangement definition in section 146.6 says the issuer transfers property held in the arrangement, or an amount equal to its value, at the holder's direction. The issuer, not you, has to be able to hold the property in the receiving RRSP or RRIF. If it cannot, the practical step is a sale inside the FHSA and a cash transfer. A sale the issuer makes inside the FHSA is the account's transaction. The pages reviewed do not call it a capital gain you report personally. This page does not describe the issuer's investment list.</p>
    <h3>Do you amend an old return when you transfer?</h3>
    <p>No. A direct transfer with no excess is not income in the year of the transfer, and the withdrawals page says you do not report it. It does not reopen the years you deducted the original FHSA contributions. Those deductions stay claimed. The RRSP does not give you a second deduction for the same dollars, which is what subsection 146.6(8) says when it denies a deduction in respect of the transferred amount.</p>
    <h3>What if you might still buy a home?</h3>
    <p>Then this transfer is optional, not required, until the participation period ends. A qualifying withdrawal on Form RC725 is tax-free if you meet every condition on the withdrawals page. Transferring to an RRSP first means a later home purchase would have to use the Home Buyers' Plan, or ordinary taxable RRSP money, instead of a qualifying FHSA withdrawal. The sequencing guide is the purchase order. This page is the order when the purchase is no longer the plan, or when the deadline will arrive first.</p>
    <h3>Is the RRSP withholding table the FHSA withholding table?</h3>
    <p>Not on the pages reviewed. The FHSA withdrawals page says a taxable withdrawal is subject to income tax withholding and that you claim the withheld amount as a credit. It does not print the percentages. Treat any percentage you are offered at the issuer as the issuer's instruction, and check it against the return for that year. The credit is claimed on the return. It is not the final tax if your rate for the year is higher.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CLOSE}">Canada Revenue Agency: Closing your FHSAs</a>, reviewed December 4, 2026</li>
        <li><a href="${OUT}">Canada Revenue Agency: Withdrawals and transfers out of your FHSAs</a>, reviewed December 4, 2026</li>
        <li><a href="${INTO}">Canada Revenue Agency: Transfers into your FHSAs</a>, reviewed December 4, 2026</li>
        <li><a href="${EXCESS}">Canada Revenue Agency: What happens if you contribute or transfer too much to your FHSAs</a>, reviewed December 4, 2026</li>
        <li><a href="${DEDUCT}">Canada Revenue Agency: Tax deductions for FHSA contributions</a>, reviewed December 4, 2026</li>
        <li><a href="${DEFS}">Canada Revenue Agency: Definitions for FHSAs</a>, reviewed December 4, 2026</li>
        <li><a href="${MAIN}">Canada Revenue Agency: First Home Savings Account (FHSA)</a>, reviewed December 4, 2026</li>
        <li><a href="${REPORT}">Canada Revenue Agency: Reporting FHSA activities on your income tax and benefit return</a>, reviewed December 4, 2026</li>
        <li><a href="${S146}">Justice Laws: Income Tax Act, section 146.6</a>, current to 2026-11-12, reviewed December 4, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/fhsa-guide/">FHSA guide</a></li>
        <li><a href="/blog/fhsa-home-purchase-sequencing-canada/">FHSA purchase sequencing</a></li>
        <li><a href="/blog/home-buyers-plan-hbp-guide/">Home Buyers' Plan</a></li>
        <li><a href="/blog/rrsp-vs-tfsa-vs-fhsa/">RRSP versus TFSA versus FHSA</a></li>
        <li><a href="/blog/rrsp-deduction-limit-explained/">RRSP deduction limit</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The transfer is one line. The return around it is the rest.</strong></p>
        <p>Deduction room, the year you claim a contribution, and the withdrawal that is actually taxable are the filing problem. The 2026 tax guide is that companion, $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/t4fhsa-slip-explained-canada/">T4FHSA slip explained</a> &middot; <a href="/blog/fhsa-guide/">FHSA guide</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const fhsaTransferToRrspCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'registered-accounts-tax',
  slug: 'fhsa-transfer-to-rrsp-canada',
  title: 'Moving an Unused FHSA to Your RRSP: Rules, Deadlines and Tax',
  excerpt:
    'How an unused FHSA transfers to an RRSP or RRIF without using deduction room, when the 15-year, age-71 and qualifying-withdrawal clocks force it closed, and how the Act’s 14th anniversary says the same date.',
  content,
});
