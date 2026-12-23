import { batchFooter, batchPost } from './types';

const D = '2026-12-09';
const HUB = '/category/insurance/auto-insurance/';
const SABS = 'https://www.ontario.ca/laws/regulation/100034';
const FSRA_CHG = 'https://www.fsrao.ca/industry/auto-insurance/changes-statutory-accident-benefits-coverage-ontario-july-1-2026';
const FSRA_STD = 'https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/what-standard-auto-insurance-policy';
const FSRA_CUS = 'https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/customize-your-liability-and-accident-benefits-coverage';
const FSRA_PDF = 'https://www.fsrao.ca/media/29826/download';
const FSRA_QA = 'https://www.fsrao.ca/industry/auto-insurance/changes-statutory-accident-benefits-coverage-ontario-july-1-2026/fsra-auto-reform-accident-benefits-optionality-qa-insurers';

const disclaimer = `General education, not legal advice and not a quote. Reviewed December 9, 2026. The status of each benefit is taken from the Statutory Accident Benefits Schedule, Ontario Regulation 34/10, consolidation period July 1, 2026, e-Laws currency date November 27, 2026, and from Financial Services Regulatory Authority of Ontario pages read on December 9, 2026. Where the regulation says an amount is fixed by the optional benefit, and a FSRA consumer page still prints an older standard dollar figure, both wordings are reported and neither is treated as a premium. The two drivers, their incomes and the workplace payment are labelled illustrations. They are not a household survey and not your declaration. Confirm the endorsement and the certificate before you decline a benefit.`;

const content = `<div class="container">

    <div class="hook">
        Ontario split the accident-benefit schedule into a part every policy still carries and a part you now choose. <span class="highlight">Treatment, rehabilitation and attendant care stayed on the policy. Wage-loss and most of the other injury benefits became a purchase.</span> The choice sits in the <a href="${HUB}">auto insurance hub</a>, beside the province map and the renewal-shopping page.
    </div>

    <p>On a new Ontario policy bought or renewed on or after July 1, 2026, the <a href="${SABS}">accident-benefits schedule</a> keeps medical, rehabilitation and attendant care mandatory. The other accident-benefit parts are offered as optional. An existing policy keeps the same amounts unless the named insured agrees in writing to change them. Who those optional benefits cover narrowed on July 1, 2026, even when the renewal is later.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The effective date printed in Ontario Regulation 34/10 is July 1, 2026. The consolidation read for this page carries an e-Laws currency date of November 27, 2026.</li>
            <li>Part III, medical, rehabilitation and attendant care, is still something the insurer is liable to pay. Parts II, IV, V and VI are offered as optional benefits on a contract entered into or renewed on or after that date.</li>
            <li>A renewal keeps the pre-change amounts unless you and the insurer agree in writing to decline a benefit or change the amount. FSRA's insurer Q&amp;A, updated October 14, 2026, says there is no time limit on that renewal rule.</li>
            <li>From July 1, 2026 the optional benefits apply only to the named insured, their spouse, their dependants, and drivers listed on the policy. That narrowing does not wait for the renewal date.</li>
            <li>No FSRA or ontario.ca page read for this article prints a premium saving from dropping a benefit. A lower price is a quote, not a figure on this page.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#changed">What the regulation changed</a></li>
            <li><a href="#still-in">What every policy still includes</a></li>
            <li><a href="#optional">What became a purchase</a></li>
            <li><a href="#ceilings">Ceilings the schedule still prints</a></li>
            <li><a href="#income">The income formula, if you buy it</a></li>
            <li><a href="#other">Workplace plans and workers' compensation</a></li>
            <li><a href="#who">Who is covered after the date</a></li>
            <li><a href="#drivers">Two illustration drivers</a></li>
            <li><a href="#renewal">What to read at renewal</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="changed">What did Ontario change on July 1, 2026?</h2>
    <p>The schedule made most accident benefits optional on a contract entered into or renewed on or after July 1, 2026, and left medical, rehabilitation and attendant care in place. <a href="${SABS}">Ontario Regulation 34/10</a> says, in subsection 2 (1.0.1), that the benefits in Parts II, IV, V and VI shall be offered as optional benefits under every motor vehicle liability policy entered into or renewed on or after that date. The amending citation printed beside that subsection is O. Reg. 383/24. Part III is not in that list. Section 14 still says the insurer is liable to pay medical and rehabilitation benefits, and attendant care when the impairment is not a minor injury.</p>
    <p><a href="${FSRA_STD}">FSRA's description of a standard policy</a> puts the same split in consumer language: if you purchase a new policy on or after July 1, 2026, only medical, rehabilitation and attendant care benefits are a mandatory part of the policy, and all other accident benefit coverages under new policies, such as income replacement, are optional. <a href="${FSRA_CHG}">FSRA's industry page</a> says that as of July 2026 those treatment and care benefits remain mandatory while all other accident benefits coverage will be optional. <a href="${FSRA_PDF}">FSRA's consumer fact sheet</a> says customers buying or renewing on or after July 1, 2026 can choose which optional accident benefits to purchase, and that an existing customer's policy renews with the same coverage and limits unless they agree in writing to decline the benefits or change them.</p>
    <p>One sentence on <a href="${FSRA_CUS}">FSRA's customize page</a> says "for policies entered into after July 1, 2026" when it lists income replacement, caregiver, and housekeeping as optional. The regulation and the fact sheet use "on or after." This page follows the regulation's "on or after" for the legal test, and it reports the customize page's "after" as the wording on that consumer page, not as a second effective date.</p>
    <p>The cross-Canada map of who sells the mandatory policy is <a href="/blog/car-insurance-by-province-canada/">car insurance by province</a>. How to compare two quotes without quietly dropping a benefit is <a href="/blog/lower-car-insurance-canada/">lowering car insurance</a>. Neither of those pages walks the schedule section by section. This page does.</p>

    <h2 id="still-in">Which benefits does every Ontario policy still include?</h2>
    <p>Medical benefits, rehabilitation benefits, and attendant care when the injury is not a minor injury. Section 14 of the schedule is the liability line, and it was not moved into the optional-offer sections. The fact sheet calls these the essential benefits that continue in every auto policy, available regardless of who caused the accident, covering medical expenses, therapy, and personal care such as help with bathing and dressing.</p>
    <p>A minor injury has its own cap, and attendant care is outside it. The schedule defines a minor injury as a sprain, strain, whiplash-associated disorder, contusion, abrasion, laceration or subluxation, including clinically associated sequelae. Section 18 (1) limits the sum of medical and rehabilitation benefits for an impairment that is predominantly a minor injury to $3,500 plus any applicable harmonized sales tax, for accidents on or after June 3, 2019, less amounts already paid under the Minor Injury Guideline. Section 14 does not pay attendant care when the impairment is a minor injury. A health practitioner can take a person out of the $3,500 cap with compelling evidence of a pre-existing medical condition that was documented before the accident and that will prevent maximal recovery if the cap or the guideline applies. That exception is section 18 (2). It is a clinical finding, not a box you tick at the broker's desk.</p>
    <p>For an impairment that is not stuck under the minor-injury cap, section 18 (3) limits the sum of medical, rehabilitation and attendant care benefits for any one accident to $65,000 plus applicable HST, or to $1,000,000 plus applicable HST if the impairment is catastrophic. Both figures are for accidents on or after June 3, 2019. The schedule does not print the HST rate. It says "plus the amount of any applicable harmonized sales tax." This page does not supply a rate the schedule does not print.</p>
    <p>Monthly attendant care, when it is payable, has its own ceiling inside that combined limit. Section 19 (3) says that if the optional medical benefits in paragraph 4 or 5 of subsection 28 (1) have not been purchased, attendant care shall not exceed $3,000 per month plus applicable HST when the impairment is not catastrophic, or $6,000 per month plus applicable HST when it is catastrophic, again for accidents on or after June 3, 2019. If the person who provides the care, including a family member or friend, does not do so in the course of the work they ordinarily do for pay, the benefit for that care shall not exceed the economic loss that person actually sustains. If a paid provider's bill is lower than the monthly calculation, the insurer pays the incurred expense, not the calculated maximum.</p>
    <p>Time runs out unless the impairment is catastrophic or a specified optional benefit removes the clock. Section 20 says no medical, rehabilitation and attendant care benefit is payable for expenses incurred more than 260 weeks after the accident if the person was at least 18 at the time of the accident, or after the person's 28th birthday if they were under 18. Those time limits do not apply to a catastrophic impairment, or where the optional benefit in paragraph 4 or 5 of subsection 28 (1) is available. Catastrophic impairment is defined in section 3.1. This page does not restate the medical criteria. The application for that determination is the OCF-19, which FSRA's forms list marks as updated for the optionality changes.</p>
    <p>You can buy a higher combined ceiling. Subsection 28 (1) still requires every insurer to offer an optional medical, rehabilitation and attendant care benefit of up to $130,000 plus applicable HST for a non-catastrophic impairment, instead of the $65,000 in clause 18 (3) (a). It also requires an offer of up to $1,000,000 if the impairment is not catastrophic and up to $2,000,000 if it is, in place of the subsection 18 (3) maximums, without the time limit in section 20. A further optional catastrophic benefit of up to $1,000,000 plus applicable HST is in paragraph 5. The <a href="${FSRA_CUS}">customize page</a> summarizes the same menu: the standard non-catastrophic amount of $65,000 can be increased to $130,000 or $1,000,000, and the standard catastrophic amount of $1,000,000 can be increased to $2,000,000. Those increases are purchases. The base ceilings are not.</p>

    <h2 id="optional">Which accident benefits became optional?</h2>
    <p>Everything the schedule put in Parts II, IV, V and VI, offered on a contract entered into or renewed on or after July 1, 2026, and kept on an older contract only until you agree in writing to change it. Part II is income replacement, the non-earner benefit and the caregiver benefit, which section 4.1 now tells every insurer to offer as optional. Part IV's optional list, in section 20.1, is lost educational expenses, expenses of visitors, housekeeping and home maintenance, and damage to clothing, glasses, hearing aids and similar items. Part V, in section 25.1, is the death benefit and the funeral benefit. Part VI still contains the dependant-care benefit and the indexation benefit, which were already optional purchases under section 28. Paragraphs 1 and 2 of subsection 28 (1), the old lines for buying a higher income-replacement cap inside that section, are revoked.</p>
    <p>Cost of examinations is section 25, in Part IV.1. It is not one of the four benefits section 20.1 names, and the optional-offer list does not name Part IV.1. This page does not reclassify section 25 as optional. The fact sheet's list of newly optional benefits does not name examination costs as a separate product either.</p>
    <p>The fact sheet's "you can now choose to add" list is income replacement, the non-earner benefit, caregiver benefits, lost educational expenses, expenses of visitors, housekeeping and home maintenance, damage to personal items, death benefits and funeral benefits. For each of those, the fact sheet's coverage-limits cell says available limits vary by insurer. It does not reprint a dollar maximum. A second table on the same sheet, headed as benefits that will remain optional, lists supplementary medical, rehabilitation and attendant care, dependant care, and indexation, and again says limits vary by insurer.</p>
    <p>Caregiver and housekeeping have a more specific before-and-after on <a href="${FSRA_QA}">FSRA's insurer Q&amp;A</a>, updated as of October 14, 2026. Before July 1, 2026, FSRA describes both as mandatory, with catastrophic impairment and prescribed limits as the standard coverage, and non-catastrophic impairment with prescribed limits as an optional buy-up. On or after July 1, 2026, FSRA describes both as optional, with all impairments as the legislated standard and no prescribed limits, and says an insurer may also offer a catastrophic-impairment-only buy-down for new business if that option is filed and approved. The Q&amp;A also says that for new-business quotes effective on or after July 1, 2026 the insurer must offer the all-impairment version, that the premium for all impairments will be higher than for catastrophic impairment only, and that if a quote defaults to one option the default must be the all-impairment option.</p>

    <h2 id="table">How do the before and after columns differ?</h2>
    <p>Status comes from the schedule and from FSRA's October 14, 2026 Q&amp;A. Dollar figures that the current schedule no longer prints are shown only where a FSRA page still prints them, and they are labelled as that page's figures.</p>
    <table>
        <caption>Ontario accident benefits, before July 1, 2026 and on or after that date, from the schedule and from FSRA pages linked in this article. Reviewed December 9, 2026.</caption>
        <thead>
            <tr>
                <th>Benefit</th>
                <th>Before July 1, 2026</th>
                <th>On or after July 1, 2026</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Medical, rehabilitation and attendant care</td>
                <td>Insurer liable under section 14. Combined ceilings in section 18.</td>
                <td>Still not in the optional-offer list in subsection 2 (1.0.1). <a href="${FSRA_PDF}">Fact sheet</a>: essential coverage remains in every policy.</td>
            </tr>
            <tr>
                <td>Income replacement and non-earner</td>
                <td>Part II of the schedule. The renewal rule keeps "the amounts previously payable."</td>
                <td>Optional offer under section 4.1. The weekly cap is "the amount fixed by the optional benefit." The schedule does not print a dollar cap.</td>
            </tr>
            <tr>
                <td>Caregiver, and housekeeping and home maintenance</td>
                <td><a href="${FSRA_QA}">FSRA Q&amp;A</a>: mandatory. Catastrophic impairment with prescribed limits is the standard. Non-catastrophic is a buy-up.</td>
                <td>Same Q&amp;A: optional. All impairments is the legislated standard, with no prescribed limits. A catastrophic-only buy-down may be filed.</td>
            </tr>
            <tr>
                <td>Lost education, visitors, damaged clothing and devices, death, funeral</td>
                <td>The fact sheet groups them with benefits that became optional, which is the "before" implied by that heading.</td>
                <td>Sections 20.1 and 25.1: optional offers. Amounts are fixed by the optional benefit. Fact sheet: limits vary by insurer.</td>
            </tr>
            <tr>
                <td>Dependant care and indexation</td>
                <td>Already an optional offer under section 28. <a href="${FSRA_CUS}">Customize page</a>: "Not provided" as a standard amount.</td>
                <td>Fact sheet: they remain optional. Section 28 (1.1) also lets an insurer offer a further approved benefit the schedule does not list.</td>
            </tr>
        </tbody>
    </table>
    <p>The customize page, read the same day, still prints older "standard benefit amount" lines that the amended schedule no longer states as fixed dollars: caregiver up to $250 per week for the first dependant plus $50 for each additional dependant, and only for catastrophic injuries unless you buy the wider version; housekeeping up to $100 per week, same catastrophic default; income replacement at 70 percent of gross income up to $400 per week, with weekly limits of $600, $800 or $1,000 listed as increases; death benefits of $25,000 to an eligible spouse and $10,000 to each dependant, and funeral benefits of a maximum $6,000, with a higher option of $50,000, $20,000 and $8,000; dependant care is listed as not provided in the standard amount, and the option the page prints is up to $75 per week for the first dependant and $25 for each additional dependant if the person was employed at the time of the accident, is not receiving a caregiver benefit, and is paying extra childcare because of the accident. The Q&amp;A says an insurer that files a lower limit, and it uses income replacement of $300 a week as the example, must still offer current limits. Read the endorsement. If the customize page and the endorsement disagree, the endorsement is the contract and the schedule is the regulation.</p>

    <h2 id="ceilings">What income, death and housekeeping dollars are still safe to quote?</h2>
    <p>Only the dollars the document in your hand actually prints, tied to that document. The schedule, as consolidated for July 1, 2026, still prints the medical ceilings above, the 70 per cent income formula, a $185 floor inside that formula after the first 104 weeks, and a $2,500 cap on accountant's reports. It does not print $400, $250, $100, $25,000 or $6,000 as current fixed benefits. Those five figures appear on FSRA's customize page as "standard benefit amount" lines. The fact sheet, for the newly optional benefits, says limits vary by insurer and does not repeat the customize page's dollars. Quoting $400 as "the law" overstates the schedule. Quoting it as "the figure FSRA's customize page still calls the standard weekly limit" matches the page that was read.</p>

    <h2 id="income">How is income replacement calculated if you buy it?</h2>
    <p>Seventy per cent of a weekly base, then the lesser of that result and whatever weekly amount the optional benefit fixes, with nothing payable for the first week of disability. Section 6 pays the benefit while the person has a substantial inability to perform the essential tasks of their employment or self-employment. The insurer is not required to pay for the first week. After the first 104 weeks, payment continues only if the person has a complete inability to engage in any employment or self-employment for which they are reasonably suited by education, training or experience.</p>
    <p>Section 7 sets the weekly amount, for someone who becomes entitled before their 65th birthday, as the lesser of A and B. A is the weekly base minus other income replacement assistance for that week. B is the amount fixed by the optional benefit. For the first 104 weeks the base starts at 70 per cent of gross weekly employment income and weekly self-employment income, after the schedule's self-employment loss adjustment. After 104 weeks the base is the greater of that 70 per cent amount and $185. Subsection 7 (5) caps what the insurer must pay for an accountant's income report at $2,500 in total. A person who was employed can designate gross annual employment income as either the four weeks before the accident multiplied by 13, or the 52 weeks before the accident. A self-employed person's weekly income is one fifty-second of business income for the last completed taxation year, under section 4 (3). The two methods are not interchangeable. A steady salary makes them match. A lumpy year does not.</p>
    <p>Eligibility is in section 5. An employed person qualifies if, within 104 weeks, they suffer a substantial inability to do the essential tasks of the job they had. Someone who was not employed at the accident can still qualify if they worked at least 26 of the 52 weeks before the accident, or were receiving Employment Insurance, were at least 16 or excused from school, and cannot do the essential tasks of the job where they spent the most time. A self-employed person qualifies on a substantial inability to perform the essential tasks of that self-employment. You do not collect income replacement in the same week as a non-earner benefit or a caregiver benefit. Section 35 is the election among those three.</p>
    <p>The non-earner benefit, if purchased, pays the amount the optional benefit fixes, for each week of a complete inability to carry on a normal life, minus other income replacement assistance. Section 12 withholds it for the first four weeks after that inability starts, withholds it before age 18, and stops it more than 104 weeks after the accident. Students and recent graduates have a second route into the same benefit. The schedule does not print a weekly dollar for it.</p>
    <p>Section 8 adjusts the weekly income benefit on the later of the 65th birthday and the second anniversary of the day the benefit began. The consolidation prints that adjusted weekly amount as C times 0.02 times D. C is the weekly amount the person was entitled to receive immediately before the adjustment, before the deductions in subsection 7 (3). D is the lesser of 35 and the number of years the person qualified for the benefit before the adjustment. Section 9 is in text. If entitlement first arises on or after the 65th birthday, the benefit lasts not more than 208 weeks, and the weekly amount is multiplied by 1.0 for less than 52 weeks, 0.8 from 52 weeks up to 104, 0.6 from 104 weeks up to 156, and 0.3 from 156 weeks up to 208. Section 10 says those age distinctions apply despite the Human Rights Code.</p>

    <h2 id="other">What gets paid by another plan before the auto benefit?</h2>
    <p>A workplace wage-loss plan reduces the income-replacement base. A workers' compensation entitlement can remove the auto benefit entirely, unless the person elects to sue. Those are different rules, and a drug plan is a third thing the schedule does not fold into either of them.</p>
    <p>"Other income replacement assistance," in section 4, is a gross weekly payment for loss of income that is received or available because of the accident, under any jurisdiction's laws or under an income-continuation plan. Three things are pulled out of that definition. A benefit under the Employment Insurance Act is not deducted. A sick-leave payment that is available but is not being received is not deducted. A workers' compensation payment the person is not receiving because they elected to bring an action is not deducted. What is deducted, from the weekly base and before the comparison with the purchased cap, includes a group disability or wage-continuation payment that is actually available. The customize page tells you to look at employer benefits, another policy and a supplementary health plan before you buy optional accident benefits. It does not say a health plan replaces the mandatory medical benefit. Medical bills are Part III. Wage loss is Part II.</p>
    <p>Section 61 is harsher, and it covers the whole schedule, not just income. The insurer is not required to pay benefits to a person who is entitled to receive benefits under the Workplace Safety and Insurance Act, 1997, or any other workers' compensation law or plan, because of the accident. That bar does not apply if the person elects to bring an action under section 30 of that Act and the election is not made primarily to claim accident benefits. Income replacement, the non-earner benefit and the caregiver benefit are not payable for the period before that election is made. If there is a dispute about whether section 61 applies, the insurer pays full benefits pending the dispute when the person assigns the workers' compensation benefits to the insurer and the board approves the assignment. Section 60 goes the other way for social assistance: the insurer pays the schedule's benefits even if the person is entitled to social assistance.</p>
    <p>A personal disability policy is a different contract from both of those rules. Own-occupation wording, a waiting period you fund in cash, and the tax result of who paid the premium are the <a href="/blog/disability-insurance-canada-guide/">disability insurance guide</a>. The self-employed version, where the insurable amount follows net income rather than billings, is <a href="/blog/disability-insurance-self-employed-canada/">disability insurance for self-employed Canadians</a>. A lump sum on a diagnosis is <a href="/blog/critical-illness-vs-disability-insurance-canada/">critical illness versus disability insurance</a>. Stacking the same wage loss twice is the mistake <a href="/blog/insurance-shopping-without-over-insuring-canada/">shopping without over-insuring</a> is written to stop. A workplace drug and dental plan is <a href="/blog/private-health-dental-insurance-canada/">private health and dental coverage</a>, and it is not a substitute for reading section 61.</p>

    <h2 id="who">Who do the optional benefits cover after July 1, 2026?</h2>
    <p>Four groups, and the list applies on that date even if the policy renews later. Subsection 2 (1.0.4) says that despite any provision of the contract, on and after July 1, 2026 the optional benefits in Parts II, IV, V and VI are only applicable to the named insured, the spouse of the named insured, the dependants of the named insured and of the spouse, and persons specified in the policy as drivers of the insured automobile. Sections 4.1, 20.1 and 25.1 repeat that list for the benefits they make optional. The fact sheet uses the same four groups and says who is covered for newly optional benefits changes on July 1, 2026 regardless of the renewal effective date. The Q&amp;A says the July 1, 2026 changes apply to all customers, not only to new business, and it encourages insurers to ensure that all drivers are listed on the vehicle or the policy to support clarity and transparency.</p>
    <p>The narrowing is about the optional parts. It is not a sentence that removes Part III. A passenger who is not a named insured, a spouse, a dependant or a listed driver can fall outside income replacement and the other optional benefits on July 1, 2026, while the medical, rehabilitation and attendant care rules in Part III still have their own definition of who is an insured person. This page does not paraphrase that definition. It is in the schedule, and it is longer than the four-group list.</p>
    <p>Subsection 2 (1.0.2) is the renewal bargain. If the contract renews on or after July 1, 2026, the Parts II, IV, V and VI benefits, as they read immediately before July 1, 2026, are deemed to continue as optional benefits in the amounts previously payable, unless the named insured and the insurer agree in writing to decline any of them or to change an amount. The Q&amp;A says there is no time limit: expiring policies must renew with pre-July 2026 coverages and limits until the customer agrees in writing. Asked whether an existing customer who opted out can buy back the pre-2026 coverages and limits, the Q&amp;A says a renewing customer who opts out will be subject to the post-July 2026 coverages, limits and bundles available. A mid-term change is allowed. Subsection 2 (1.0.3) says that on or after July 1, 2026 the named insured and the insurer may agree in writing to change those optional benefits on a contract entered into before that date. FSRA does not require the new OPCF 47R endorsement, titled on its forms list as optional accident benefits coverage and priority of payment, to be added on July 1, 2026 to a policy that was already in force. The Q&amp;A says the endorsement is added to reflect a mid-term change before renewal, or when the policy renews.</p>

    <h2 id="drivers">How would two illustration drivers use the income formula?</h2>
    <p>The employee illustration collects what is left after the workplace plan, up to the cap that was purchased, and the self-employed illustration collects only that cap. The households below are labelled illustrations. The salaries, the business income and the workplace cheque were picked so the division by 52 and the 70 per cent step land on whole dollars. They are not medians, not a quote, and not a recommendation to buy or to decline the benefit. Both people buy, for the illustration, the weekly cap of $400 that FSRA's customize page still calls the standard income-replacement amount. The schedule itself calls that cap "the amount fixed by the optional benefit." The $400 is the customize-page figure being used as B in section 7, not a number section 7 prints.</p>
    <p class="did-you-know" data-info-gain>Labelled illustration, not a declaration: an employee with steady gross employment income of $52,000 has a weekly base of $1,000 and a 70 per cent base of $700. A workplace plan paying $500 a week leaves $200, and the lesser of $200 and a purchased $400 cap is $200 a week after the first unpaid week. A self-employed person with $78,000 of business income in the last completed tax year has a weekly figure of $1,500 and a 70 per cent base of $1,050. With no wage-loss plan in the illustration, a $400 cap pays $400, and a purchased $1,000 cap pays $1,000.</p>
    <div class="example-box">
        <div class="example-title">Illustration: an employee with a group wage-loss plan</div>
        <p>Gross annual employment income is a steady $52,000, so the four-week method and the 52-week method in section 4 both produce $52,000. Divided by 52, gross weekly employment income is $1,000. There is no self-employment income and no self-employment loss in this illustration, so the weekly base for the first 104 weeks is 70 per cent of $1,000, which is $700. The workplace plan pays $500 a week and that payment is other income replacement assistance. A is $700 minus $500, which is $200. B is the purchased cap of $400. The weekly income replacement benefit is the lesser of $200 and $400, which is $200. The first week of disability is not payable. Employment Insurance is outside the definition of other income replacement assistance, so this illustration does not subtract an EI sickness payment. If the workplace plan were not there, A would stay $700 and the benefit would be the $400 cap, not $700. The cap is doing the work in that variant. The workplace plan is doing the work in the $200 result.</p>
    </div>
    <div class="example-box">
        <div class="example-title">Illustration: a self-employed person with no wage-loss plan</div>
        <p>Business income for the last completed taxation year is $78,000. Section 4 (3) turns that into a weekly amount by dividing by 52, which is $1,500. This illustration assumes no weekly loss from self-employment and no employment income, so the first-104-week base is 70 per cent of $1,500, which is $1,050. There is no other income replacement assistance in the illustration, so A stays $1,050. Against a purchased cap of $400, the benefit is $400 a week. Against a purchased cap of $1,000, which is one of the higher weekly limits the customize page lists, the benefit is the lesser of $1,050 and $1,000, which is $1,000. The first week is still unpaid. A group plan the person does not have cannot be subtracted. Workers' compensation is a separate question: if this person is entitled to WSIB benefits because of the accident, section 61 says the insurer is not required to pay schedule benefits at all, unless the section 30 election applies. The $1,000 result assumes section 61 does not apply.</p>
    </div>
    <p>The order of the household's other policies, including a personal disability contract sized to the gap the auto benefit does not fill, is the <a href="/blog/canadian-insurance-planning-guide/">insurance planning guide</a>. Neither illustration is a reason to drop the auto benefit, and neither is a reason to keep it. The employee already has $500 a week from work and would collect $200 more from the auto benefit at the $400 cap. The self-employed person would collect only the cap, $400 or $1,000 depending on what they bought, against a 70 per cent base of $1,050. A personal disability policy can be written to a higher monthly amount. It is not automatic, it has its own waiting period, and it is not this schedule.</p>

    <h2 id="renewal">What should you read before you change the renewal?</h2>
    <p>The declaration, the list of drivers, and a written description of each optional benefit you are asked to decline. Start with whether the contract is new or a renewal. On a renewal, subsection 2 (1.0.2) keeps the old amounts until a written agreement says otherwise. On a new contract, section 4.1 and the companion sections mean the optional benefits are there only if they are purchased. Then read the driver list against subsection 2 (1.0.4). A partner who drives the car and is not a spouse, a dependant or a listed driver is outside the optional benefits on and after July 1, 2026. Listing them is the Q&amp;A's practical point, not a favour the insurer owes you without being asked.</p>
    <p>Then match wage-loss coverage you already have to section 4 and section 61, using the illustrations above as a pattern rather than as your numbers. Write down the weekly amount the group plan actually pays, whether it is taxable, and the waiting period. Subtract it the way section 7 subtracts other income replacement assistance, and only then compare the result with the cap on the endorsement. If the workplace injury would be a WSIB claim, read section 61 before you pay to duplicate it. If you are not a worker and you have no group plan, the auto income benefit is the only no-fault wage benefit in the file, and declining it leaves the gap until a personal disability policy is in force. The personal policy is not in force the day you phone for a quote.</p>
    <p>Ask for the premium of each optional coverage or bundle. FSRA says that premium should be clear on the quote. Do not accept a single "you will save" sentence. No page read for this article prints that saving. If the insurer bundles the nine newer optional coverages, the Q&amp;A says a single all-in bundle does not meet the point of the reform, and that customers must be able to decline higher-cost coverages. Get the revised declaration before you pay. A conversation is not the written agreement subsection 2 (1.0.2) requires.</p>

    <h2 id="faq">Frequently asked questions</h2>

    <h3>Did the July 1, 2026 change remove medical benefits?</h3>
    <p>No. Medical, rehabilitation and attendant care remain the part the insurer is liable to pay. The optional-offer rule in subsection 2 (1.0.1) lists Parts II, IV, V and VI, not Part III. The minor-injury cap of $3,500 plus applicable HST, the combined ceilings of $65,000 and $1,000,000 plus applicable HST, and the monthly attendant-care ceilings of $3,000 and $6,000 plus applicable HST are still in sections 18 and 19 for accidents on or after June 3, 2019.</p>

    <h3>Does an existing policy lose income replacement on July 1, 2026?</h3>
    <p>Not by the calendar alone. Subsection 2 (1.0.2) deems the pre-July 1, 2026 amounts to continue as optional benefits on a renewal unless you and the insurer agree in writing to decline or change them. FSRA's Q&amp;A says that renewal rule has no time limit. Who is covered does change on July 1, 2026, even if your renewal is months away. The optional benefits then apply only to the named insured, their spouse, their dependants and listed drivers.</p>

    <h3>Is the income benefit 70 per cent of take-home pay up to $400?</h3>
    <p>The 70 per cent is applied to a gross weekly base, not to take-home pay, and only if the benefit was purchased or deemed to continue. The schedule does not print a $400 cap. FSRA's customize page still describes a standard amount of 70 percent of gross income up to $400 per week, and higher weekly limits of $600, $800 and $1,000. The fact sheet says the limits vary by insurer. Use the figure on the endorsement as B in section 7.</p>

    <h3>Does Employment Insurance reduce the auto income benefit?</h3>
    <p>No. Section 4 excludes a benefit under the Employment Insurance Act from other income replacement assistance. A group wage-loss plan is not excluded. It is subtracted from the weekly base before the purchased cap is applied. A sick-leave payment you could take but are not taking is also excluded.</p>

    <h3>If a workplace injury is covered by WSIB, do you also claim the schedule?</h3>
    <p>Section 61 says the insurer is not required to pay schedule benefits to someone entitled to workers' compensation because of the accident. The bar lifts if the person elects under section 30 of the Workplace Safety and Insurance Act, 1997 to bring an action, and that election is not made primarily to claim accident benefits. Until the election is made, income replacement, the non-earner benefit and the caregiver benefit are not payable for the earlier period.</p>

    <h3>Can the insurer refuse to sell income replacement at the old limit?</h3>
    <p>The Q&amp;A says an insurer may file other limits, including a lower one, and its example is $300 a week, provided current limits are offered. On the accelerated filing path, all existing limits have to be offered to new business. A renewal of an existing policy still comes across at the expiring coverages and limits until you agree in writing to a change.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${SABS}">Ontario Regulation 34/10, Statutory Accident Benefits Schedule — Effective September 1, 2010</a>, consolidation period July 1, 2026, e-Laws currency date November 27, 2026, reviewed December 9, 2026</li>
        <li><a href="${FSRA_CHG}">FSRA: Changes in Statutory Accident Benefits coverage in Ontario on July 1, 2026</a>, reviewed December 9, 2026</li>
        <li><a href="${FSRA_STD}">FSRA: What is in a standard auto insurance policy?</a>, reviewed December 9, 2026</li>
        <li><a href="${FSRA_CUS}">FSRA: Customize your liability and accident benefits coverage</a>, reviewed December 9, 2026</li>
        <li><a href="${FSRA_PDF}">FSRA fact sheet: 2026 Accident Benefits Reforms — What Ontario drivers need to know</a>, reviewed December 9, 2026</li>
        <li><a href="${FSRA_QA}">FSRA: auto reform accident benefits optionality Q&amp;A for insurers</a>, updated as of October 14, 2026, reviewed December 9, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/car-insurance-by-province-canada/">Car insurance by province</a> — which layer is public, which is private, and where Ontario's minimum liability sits.</li>
        <li><a href="/blog/lower-car-insurance-canada/">Lower car insurance</a> — comparing quotes at the same limits, including Ontario's discount ranges.</li>
        <li><a href="/blog/disability-insurance-canada-guide/">Disability insurance</a> — the personal contract that is not an optional auto benefit.</li>
        <li><a href="/blog/disability-insurance-self-employed-canada/">Disability insurance for the self-employed</a> — net income, not billings.</li>
        <li><a href="/blog/insurance-shopping-without-over-insuring-canada/">Shopping without over-insuring</a> — when a second policy pays the same loss.</li>
        <li><a href="/blog/private-health-dental-insurance-canada/">Private health and dental insurance</a> — workplace health coverage is not section 61.</li>
        <li><a href="/blog/canadian-insurance-planning-guide/">Insurance planning guide</a> — the order of the household's policies.</li>
        <li><a href="/blog/at-fault-accident-car-insurance-canada/">Fault determination after a crash</a> — who pays for the car, separate from accident benefits.</li>
        <li><a href="/blog/young-and-new-driver-car-insurance-canada/">Young and new driver insurance</a> — listing the driver who actually drives most.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The optional benefit is a wage-loss decision, not a coupon.</strong></p>
        <p>The Canadian Insurance Guide covers disability, health and car coverage a household actually buys, and what to check before dropping a benefit. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">See the Insurance Guide</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const ontarioAutoInsuranceAccidentBenefitsChangesPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'auto-insurance',
  slug: 'ontario-auto-insurance-accident-benefits-changes',
  title: 'Ontario Auto Insurance Changes: Which Accident Benefits Became Optional',
  excerpt:
    'On July 1, 2026 Ontario kept medical, rehabilitation and attendant care mandatory and made income replacement and most other accident benefits optional. Renewal keeps the old amounts unless you agree in writing.',
  content,
});
