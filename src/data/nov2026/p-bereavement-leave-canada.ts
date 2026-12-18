import { batchFooter, batchPost } from './types';

const D = '2026-12-18';
const HUB = '/category/earning-more/career-employment-rights/';
const FED = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html';
const ON = 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/bereavement-leave';
const BC = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/time-off/leaves-of-absence';
const BCS = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/forms-resources/igm/esa-part-6-section-53';
const AB = 'https://www.alberta.ca/bereavement-leave';

const disclaimer = `General education, not legal or employment advice. Federal day counts, pay and the child-death leave are the Labour Program leaves page. Ontario's two unpaid days are the Ontario bereavement guide. British Columbia's three unpaid days are the leaves-of-absence page and the section 53 interpretation. Alberta's three unpaid days, the 90-day wait and pregnancy loss are the Alberta bereavement page. All were read December 18, 2026. Other provinces were not read and are not described. A contract can pay more. The pages do not calculate a reader's wages.`;

const content = `<div class="container">

    <div class="hook">
        The funeral is the same. The number of protected days is not. <span class="highlight">Federally, the first three days can be paid. In Ontario, British Columbia and Alberta, the statutory days read here are unpaid.</span> The counts sit in the <a href="${HUB}">employment standards and rights hub</a>, beside sick leave and vacation.
    </div>

    <p>Federally, bereavement leave is up to 10 days, and the first 3 are paid after 3 consecutive months. Ontario prints 2 unpaid days a year after 2 weeks. British Columbia prints up to 3 unpaid days. Alberta prints 3 unpaid days a year after 90 days, including pregnancy loss. There is no single national count.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Federal leave for an immediate family member is up to 10 days, in one or two periods, ending 6 weeks after the latest of the funeral, burial or memorial. The first 3 days are paid after 3 consecutive months.</li>
            <li>If the person who died is your child, or your spouse's or common-law partner's child, the federal page allows up to 8 weeks, ending 12 weeks after that same latest date.</li>
            <li>Ontario: up to 2 unpaid days each calendar year, after 2 consecutive weeks. A paid day in the contract counts against those 2 days. Unused days do not carry over.</li>
            <li>British Columbia: up to 3 unpaid days. They need not be consecutive, need not be for a funeral, and need not start on the date of death. Pay is required only if you and the employer agree.</li>
            <li>Alberta: 3 unpaid days per calendar year, not per death, after 90 days. The leave also covers pregnancy loss. Unused days are not carried and do not have to be paid out.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#which">Which bereavement rule applies</a></li>
            <li><a href="#table">Paid and unpaid days</a></li>
            <li><a href="#federal">Federal leave, including the death of a child</a></li>
            <li><a href="#ontario">Ontario's two days</a></li>
            <li><a href="#bc">British Columbia's three days</a></li>
            <li><a href="#alberta">Alberta's three days and pregnancy loss</a></li>
            <li><a href="#pay">What "unpaid" does to a paycheque</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="which">Which bereavement rule applies to your job?</h2>
    <p>The statute that regulates the employer. The <a href="${FED}">Labour Program leaves page</a> is the rule for a federally regulated workplace. Ontario, British Columbia and Alberta each print their own leave, and this article uses those four pages only. Quebec and the Atlantic provinces were not read. A collective agreement or contract can give more days or can pay days the statute leaves unpaid. It cannot replace a statutory day with a shorter one where the page says the statute is the minimum. Sick days, which are a different absence, are on <a href="/blog/paid-sick-days-canada/">paid sick days</a>.</p>
    <p class="did-you-know" data-info-gain>The grid below is this page's own comparison of four governments: how many days, whether any are paid, how long you must have worked, and whether the count is per death or per year.</p>

    <h2 id="table">How many days, and are any of them paid?</h2>
    <p>Paid means the page says the employer must pay. Unpaid means the page does not require wages for the day. A contract can still pay.</p>
    <div class="table-wrapper">
        <table>
            <caption>Bereavement leave on the four government pages read December 18, 2026</caption>
            <thead>
                <tr><th>Jurisdiction</th><th>Days</th><th>Pay</th><th>Service</th><th>Source</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Federal, immediate family</td>
                    <td>Up to 10 days, in 1 or 2 periods</td>
                    <td>First 3 days paid after the service line. The rest of the 10 are not described as paid</td>
                    <td>3 consecutive months for the paid days</td>
                    <td><a href="${FED}">Labour Program leaves</a></td>
                </tr>
                <tr>
                    <td>Federal, death of a child</td>
                    <td>Up to 8 weeks</td>
                    <td>The paid-day sentence is the same first 3 days after 3 months. The page does not say the rest of the 8 weeks is paid</td>
                    <td>3 consecutive months for those paid days</td>
                    <td><a href="${FED}">Labour Program leaves</a></td>
                </tr>
                <tr>
                    <td>Ontario</td>
                    <td>Up to 2 days each calendar year</td>
                    <td>Unpaid, unless the contract pays</td>
                    <td>At least 2 consecutive weeks</td>
                    <td><a href="${ON}">Ontario bereavement leave</a></td>
                </tr>
                <tr>
                    <td>British Columbia</td>
                    <td>Up to 3 days</td>
                    <td>Unpaid, unless the employer and employee agree</td>
                    <td>Not printed on section 53</td>
                    <td><a href="${BC}">B.C. leaves of absence</a></td>
                </tr>
                <tr>
                    <td>Alberta</td>
                    <td>3 days per calendar year, not per death</td>
                    <td>Unpaid, unless a contract or collective agreement says otherwise</td>
                    <td>At least 90 days</td>
                    <td><a href="${AB}">Alberta bereavement leave</a></td>
                </tr>
            </tbody>
        </table>
    </div>

    <h2 id="federal">How does the federal leave actually run?</h2>
    <p>The <a href="${FED}">leaves page</a> entitles you to up to 10 days on the death of a member of your immediate family. The bereavement section uses that phrase and does not, in the paragraphs read here, print a list of who counts as immediate family. The leave can be taken in one or two periods, starting the day of the death and ending 6 weeks after the latest of the funeral, burial or memorial service. If you were already on compassionate care leave or critical-illness leave for that family member, you are still entitled to take bereavement leave.</p>
    <p>If your child, or your spouse's or common-law partner's child, dies, the page allows up to 8 weeks. That leave starts the day of the death and ends 12 weeks after the latest of the funeral, burial or memorial. The page defines child as a person under 18, or a person for whom you or your spouse or common-law partner is entitled to the Canada caregiver credit under paragraph 118(1)(d) of the Income Tax Act. The 8 weeks and the 10 days are different leaves on the same page. This article does not merge them into one bank of days.</p>
    <p>Pay is limited. If you have 3 consecutive months of continuous employment, you receive pay for the first 3 days. If your pay varies from day to day, or you are paid on a basis other than an hourly rate, you must receive the average of your daily earnings, exclusive of overtime, for the 20 days you worked immediately before the first day of the leave. The page does not say the remaining days of the 10, or the remaining weeks of the 8, are paid.</p>
    <p>Notice is written, as soon as possible, and it states the start date, the reasons and the length. The page says you are not required to provide any documentation other than that notice. A change in length is also written notice as soon as you can. If the leave is longer than 4 weeks and you want to change the length, you give at least 4 weeks' written notice, unless you have a good reason not to. You can ask the employer to extend the window in which the leave is taken.</p>

    <h2 id="ontario">What does Ontario actually give?</h2>
    <p>Up to 2 unpaid, job-protected days each calendar year, after at least 2 consecutive weeks with the employer. The <a href="${ON}">guide</a> says most employees have that right because of the death of certain family members: a spouse, a parent, step-parent, foster parent, child, step-child, foster child, grandparent, step-grandparent, grandchild or step-grandchild of the employee or the employee's spouse, the spouse of the employee's child, a brother or sister, or a relative who is dependent on the employee for care or assistance. The leave can be at the death, later for a funeral or memorial, or to attend to estate matters.</p>
    <p>The 2 days are not pro-rated if you start mid-year. They need not be consecutive. A part day can be counted by the employer as a full day of the entitlement. Unused days do not carry into the next calendar year. There is one pool of 2 days for the year, not 2 days per relative.</p>
    <p>A contract that pays 1 bereavement day does not, in the guide's example, replace the statute with a greater right. The employee is still entitled to 2 job-protected days. The paid contract day counts against both the contract and the statute, so 1 statutory day remains that year and no further paid contract day remains. The guide says this is true whether the contract day is paid or unpaid. If the contract is truly greater than the standard, the contract applies instead. One paid day is the guide's example of a contract that is not greater.</p>

    <h2 id="bc">What does British Columbia print?</h2>
    <p>Up to 3 days of unpaid leave if an immediate family member dies. The <a href="${BC}">leaves page</a>, last updated August 13, 2026, says the days do not have to be consecutive, do not need to be for a funeral, and do not have to start on the date of death. <a href="${BCS}">Section 53</a> is the statutory sentence: an employee is entitled to up to 3 days of unpaid leave on the death of a member of the employee's immediate family. The interpretation, last updated April 1, 2021, says there is no requirement for payment unless the employer and the employee agree, and that the employee may take fewer than 3 days.</p>
    <p>Immediate family, in that interpretation, means the spouse, child, parent, guardian, sibling, grandchild or grandparent of the employee, and any person who lives with the employee as a member of the employee's family. It includes common-law spouses, step-parents and step-children, and same-sex partners and their children as long as they live with the employee as a member of the family. In a dispute, the interpretation says it would be reasonable for the employer to request proof of death and of the relationship. Section 53 itself does not print a minimum length of employment. The leaves page says that, in most cases, an employee does not need to have been employed for a set time to take a leave.</p>

    <h2 id="alberta">How is Alberta different, including pregnancy loss?</h2>
    <p>Eligible employees can take up to 3 days of unpaid leave on a family member's death or a pregnancy loss. The <a href="${AB}">Alberta page</a> says you are eligible after at least 90 days with the same employer. The 3 days are per calendar year, not per death. Someone with fewer than 90 days may still be allowed time off, but the employer is not required by the legislation to grant the leave. Employers are not required to pay wages or benefits during the leave unless a contract or collective agreement says so. You give notice as soon as is reasonable. A medical note or other proof is not required by the legislation. Unused days do not carry into the next year and do not have to be paid out if employment ends.</p>
    <p>Family, on that page, includes an immediate or extended list: a spouse, adult interdependent partner or common-law partner, children and their partners, foster children, wards, parents, guardians, siblings, grandchildren, grandparents, aunts, uncles, nieces, nephews, and a person the employee considers to be like a close relative, plus a parallel list for the spouse's family. Pregnancy loss is any situation where a pregnancy ends other than in a live birth. The bereaved employees include the person who was pregnant, their spouse or common-law partner, and any other person who would have been a parent. If the loss is within 16 weeks of the estimated due date, the person who was pregnant may also be eligible for maternity leave. That 16-week sentence is about maternity leave, not about adding bereavement days.</p>

    <h2 id="pay">What does an unpaid statutory day do to the paycheque?</h2>
    <p>It protects the job. It does not, on the Ontario, British Columbia or Alberta pages, require the employer to pay the day's wages. A federal employee past 3 months is different: the first 3 days are paid, at the regular rate or, if pay varies, at the average of the prior 20 worked days excluding overtime. Days beyond those 3 are not given a pay formula on the leaves page.</p>
    <div class="example-box">
        <strong>Illustration: the same week in two workplaces</strong>
        <p>Illustration only. Nora is scheduled for 5 days in the week of a funeral, at $200 a day, and she takes 3 of those days. She has worked well past every service line on this page. In a federally regulated job, the leaves page pays the first 3 days, so the illustration pay for those days is $600, and the other 2 scheduled days are ordinary work. In an Ontario, British Columbia or Alberta job, the statutory days are unpaid, so the illustration pay for the 3 days is $0 unless a contract pays them. Three times $200 is $600. The gap between the workplaces, on this illustration, is that $600. It is not a forecast of her pay stub, and it ignores overtime, commissions and a contract that pays more than the statute.</p>
    </div>
    <p>Vacation pay is a different percent of wages, on <a href="/blog/vacation-pay-canada/">vacation pay</a>. Using a vacation day for a funeral is a workplace choice unless a page requires it. None of the four pages read here says the employer may force the bereavement day to be taken as vacation. A record of employment, if the absence is long enough to be a separation, is a different form, on <a href="/blog/record-of-employment-roe-canada/">the record of employment</a>.</p>
    <div class="checklist">
        <ul>
            <li>Statute identified before you count days.</li>
            <li>Service line checked: 3 months federally for pay, 2 weeks in Ontario, 90 days in Alberta, none printed on the B.C. section.</li>
            <li>Per year versus per death: Alberta and Ontario are yearly pools. The federal 10 days are tied to the death.</li>
            <li>Written notice given in the form the page asks for.</li>
            <li>Contract read for paid days the statute does not require.</li>
        </ul>
    </div>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Are bereavement days paid in Canada?</h3>
    <p>Federally, the first 3 days are paid after 3 consecutive months. Ontario, British Columbia and Alberta do not require pay for the statutory days on the pages read here, unless a contract or, in British Columbia, an agreement with the employer provides it.</p>
    <h3>How many days apply if more than one relative dies in a year?</h3>
    <p>Ontario's guide is 2 days for the calendar year, not 2 per relative. Alberta is 3 days per calendar year, not per death. The federal 10 days are tied to the death of an immediate family member. This page does not merge a second federal death into the first 10 days, because the leaves page does not print that stacking rule.</p>
    <h3>Can my employer demand a death certificate?</h3>
    <p>Federally, the leaves page says you need not provide documentation other than the written notice of start, reasons and length. Alberta says a medical certificate or other documentation is not required by the legislation. British Columbia's interpretation says that, in a dispute, it would be reasonable to ask for proof of death and of the relationship. Those are three different sentences.</p>
    <h3>Does a paid day in my contract replace Ontario's two days?</h3>
    <p>Not if the contract is one paid day, which is the guide's example of a term that is not a greater right. That paid day counts against the 2 statutory days. A contract that is actually greater than the standard applies instead of the standard.</p>
    <h3>Is pregnancy loss bereavement leave?</h3>
    <p>On Alberta's page, yes: pregnancy loss is a reason for the same 3 unpaid days. The federal, Ontario and British Columbia pages read here do not put pregnancy loss inside the bereavement section. Federal pregnancy-loss leave is a different heading on the leaves page and is not restated here.</p>
    <h3>Do unused days get paid out when the job ends?</h3>
    <p>Alberta says unused bereavement days do not have to be paid out if employment ends. Ontario says they do not carry into the next year. The federal page carries nothing forward in the bereavement section read here, because the days are tied to the death rather than banked.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FED}">Labour Program: bereavement leave for federally regulated employees</a>, reviewed December 18, 2026</li>
        <li><a href="${ON}">Ontario: bereavement leave</a>, reviewed December 18, 2026</li>
        <li><a href="${BC}">British Columbia: leaves of absence, including bereavement leave</a>, last updated August 13, 2026, reviewed December 18, 2026</li>
        <li><a href="${BCS}">British Columbia: Employment Standards Act, section 53, bereavement leave</a>, interpretation last updated April 1, 2021, reviewed December 18, 2026</li>
        <li><a href="${AB}">Alberta: bereavement leave</a>, reviewed December 18, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/paid-sick-days-canada/">Paid sick days, a different absence with its own day count</a></li>
        <li><a href="/blog/vacation-pay-canada/">Vacation pay, which is not a bereavement day</a></li>
        <li><a href="/blog/statutory-holidays-canada-by-province/">Statutory holidays, and how a day off is paid</a></li>
        <li><a href="/blog/record-of-employment-roe-canada/">The record of employment if the absence becomes a separation</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The statute counts the days. A contract is where extra paid days are written.</strong></p>
        <p>The Canadian Raise Guide covers how to ask for the parts of a package the statute does not require, including paid leave.</p>
        <a href="/ebooks/raise-guide/" class="cta-button">Get the 2026 Raise Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/paid-sick-days-canada/">Paid sick days</a> &middot; <a href="/blog/vacation-pay-canada/">Vacation pay</a> &middot; <a href="/blog/statutory-holidays-canada-by-province/">Statutory holidays</a> &middot; <a href="/blog/termination-pay-notice-canada/">Termination notice and pay</a> &middot; <a href="/blog/probation-period-rights-canada/">Probation period rules</a></p>

    ${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const bereavementLeaveCanadaPost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'career-employment-rights',
  slug: 'bereavement-leave-canada',
  title: 'Bereavement Leave in Canada: Paid and Unpaid Days Compared',
  excerpt:
    'Federally, the first 3 of up to 10 bereavement days are paid after 3 months. Ontario gives 2 unpaid days, and British Columbia and Alberta give 3 unpaid days.',
  content,
});
