import { batchFooter, batchPost } from './types';

const D = '2026-12-12';
const HUB = '/category/government-benefits/seniors-cpp-oas/';
const CHILD = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html';
const PAY = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html';
const L114 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11400-cpp-qpp-benefits.html';
const RQFIG = 'https://www.retraitequebec.gouv.qc.ca/en/programs/quebec-pension-plan/quebec-pension-plan-figures';
const RQCHILD = 'https://www.retraitequebec.gouv.qc.ca/en/citizens/disability/disability-benefits-quebec-pension-plan/pension-disabled-contributor-child';

const disclaimer = `General education, not tax, legal or benefits advice, and not a calculation of a child's file. The 2026 flat rates, the age and school rules, the two-benefit cap, who is paid, and the form names were read on December 12, 2026 from the Canada.ca children's-benefit page (page date 2026-11-23) and the Canada Pension Plan payment-amounts page (page date 2026-09-29). Tax reporting was read the same day from the CRA line 11400 page (page date 2026-01-20), which is written for CPP or QPP benefits received in the 2025 tax year. Yearly totals and the half-rate check are our arithmetic on the printed monthly amounts. The two-parent household is a labelled example, not a Service Canada decision. Retraite Québec's 2026 figures page and its disabled-contributor's-child page, read the same day, print QPP amounts of $307.81 and $97.74 a month. Those are not CPP rates. The adult disability pension and the spouse's survivor pension are different benefits. Confirm My Service Canada Account and the T4A(P) for the year you are filing.`;

const content = `<div class="container">

    <div class="hook">
        A child does not inherit a parent's Canada Pension Plan cheque. <span class="highlight">Service Canada pays a flat monthly children's benefit, and one child can be paid two of them.</span> This page, in our <a href="${HUB}">CPP, OAS and GIS</a> hub, is that flat amount for 2026, the student rule from age 18 through 25, and whose bank account the deposit uses. It is not the spouse's survivor pension and it is not the contributor's own disability pension.
    </div>

    <p>It is a flat monthly payment, not a share of a parent's pension. For 2026, the <a href="${CHILD}">Canada.ca children's-benefit page</a> sets the maximum at $307.81 a month for a child under 18 and for a full-time student from 18 to 25, and at $153.91 a month for a part-time student in that range. A child can be paid at most 2 of these benefits.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Two benefits exist: one for a child of a person receiving a CPP disability benefit or a post-retirement disability benefit, and one for a child of a contributor who died after meeting the death-benefit contribution test.</li>
            <li>The 2026 maximum is $307.81 a month under 18 or in full-time studies from 18 to 25, and $153.91 a month for part-time studies in that age range. The payment-amounts page shows the same figures as both the average and the maximum.</li>
            <li>Under 18, a parent, guardian, or the disabled contributor is paid on the child's behalf. From 18 to 25 the payment goes to the student, and only while attendance continues.</li>
            <li>For benefits received in the 2025 tax year, box 17 of the T4A(P) is the child benefit, already inside box 20. The CRA says that money is the child's income even when a parent received the deposit.</li>
            <li>Back pay is limited to 12 months. The children's page counts that window as 11 months and the month the application is made. Do not wait for a disability approval before applying for the child.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#amount">The 2026 flat rates</a></li>
            <li><a href="#two">When one child can receive two</a></li>
            <li><a href="#child">Who counts as the child</a></li>
            <li><a href="#parent">What the contributor's record must show</a></li>
            <li><a href="#school">The student rule from 18 to 25</a></li>
            <li><a href="#payee">Who receives the deposit</a></li>
            <li><a href="#tax">How it is taxed</a></li>
            <li><a href="#apply">How to apply</a></li>
            <li><a href="#stop">When the payment stops</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="amount">How much is the CPP children's benefit in 2026?</h2>
    <p>One flat rate for the year, not a percentage of the parent's cheque. The <a href="${CHILD}">children's-benefit page</a> says the monthly amount is a flat rate adjusted annually. Its 2026 table lists $307.81 for a child under 18, $307.81 for a student aged 18 to 25 in full-time attendance at a recognized school, college, or university, and $153.91 for part-time attendance in that same age range.</p>
    <div class="table-wrapper">
        <table>
            <caption>CPP children's benefit maximums for 2026, from the Canada.ca children's-benefit page</caption>
            <thead>
                <tr><th>Child's situation</th><th>Maximum monthly amount in 2026</th></tr>
            </thead>
            <tbody>
                <tr><td>Under 18</td><td>$307.81</td></tr>
                <tr class="highlight-row"><td>Age 18 to 25, full-time at a recognized school, college, or university</td><td>$307.81</td></tr>
                <tr><td>Age 18 to 25, part-time at a recognized school, college, or university</td><td>$153.91</td></tr>
            </tbody>
        </table>
    </div>
    <p>The <a href="${PAY}">payment-amounts page</a> prints the same three dollars as both the average for new beneficiaries in July 2026 and the maximum: $307.81 under 18, $307.81 for a full-time student, and $153.91 for a part-time student. An average that matches the maximum is what a flat rate looks like. It is not a hint that some children are assessed at a percentage of a parent's pension.</p>
    <p>A full year at the 2026 full flat rate is $3,693.72. A full year at the part-time rate is $1,846.92. Those products are our multiplication of the monthly figures on the children's page. The page does not print a yearly amount. Half of $307.81 is $153.905. The page prints the part-time maximum as $153.91. The one-cent gap is our division, rounded to the cent already on the page. It is not a second official rate.</p>
    <p>The children's page describes an annual adjustment and prints one 2026 column. The payment-amounts note says maximums in that table are for benefits beginning in January 2026 and that maximum CPP amounts increase every month because of the enhancement. The children's page does not print a different dollar for a later month of 2026, and the payment-amounts table shows the same July 2026 average and maximum for each children's row. This article does not invent a later-month children's dollar. Use the decision letter if a later start month shows a different figure.</p>
    <p>These flat rates are the Canada Pension Plan. <a href="${RQFIG}">Retraite Québec's 2026 Québec Pension Plan figures</a> list a maximum monthly orphan's pension of $307.81 and a maximum monthly pension for a disabled contributor's child of $97.74. The monthly maximums on that page were updated on 1 January 2026. Those are QPP amounts, not the CPP flat rates above.</p>
    <p>The <a href="${RQCHILD}">Retraite Québec page on the pension for a disabled contributor's child</a> states that 2026 amount as $97.74 a month, per child under 18. It also says a child who is already receiving an orphan's pension, or a pension for a disabled contributor's child, cannot receive a second one. That sentence is the QPP page's rule. It is not the CPP cap described above.</p>
    <p>The adult disability pension has its own maximum, explained in <a href="/blog/cpp-disability-benefit-canada/">the CPP disability benefit</a>. The spouse's monthly pension is <a href="/blog/cpp-survivor-benefit-canada/">the CPP survivor's pension</a>. The one-time payment to an estate is <a href="/blog/cpp-death-benefit-canada/">the CPP death benefit</a>. None of those dollars is this flat rate.</p>

    <h2 id="two">Can one child receive both a survivor benefit and a disabled-contributor benefit?</h2>
    <p>The page allows up to two children's benefits, and it defines two types, so a child can hold one of each when two contributors each support a benefit. The <a href="${CHILD}">children's-benefit page</a> names a disabled contributor's child's benefit, for a child of a person receiving a CPP disability benefit or a post-retirement disability benefit, and a surviving child's benefit, for a child of a contributor who died after making enough contributions for a death benefit. It then says a child can be paid a maximum of 2 children's benefits. It does not print a worked household. The box below is ours.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a labelled example of one child under 18 who can qualify for a surviving child's benefit because one parent has died and for a disabled contributor's child's benefit because the other parent is receiving a CPP disability benefit, using the 2026 flat rate for each and our addition of the two rates.</p>
    <div class="example-box">
        <strong>Example: one child, two contributors, 2026 flat rates</strong>
        <p>This is an example, not a file Service Canada has assessed. Assume a child under 18. Parent A has died after meeting the contributory requirements for a death benefit, so the surviving child's benefit can be paid. Parent B is receiving a CPP disability benefit, and the child lives with Parent B, so the disabled contributor's child's benefit can be paid. Each benefit uses the 2026 under-18 flat rate. The page's cap is 2 children's benefits, so this example stops at two.</p>
        <div class="example-calculation">
            <div class="line"><span>Surviving child's benefit, under 18</span><span>$307.81</span></div>
            <div class="line"><span>Disabled contributor's child's benefit, under 18</span><span>$307.81</span></div>
            <div class="line total"><span>Monthly total, our addition</span><span>$615.62</span></div>
        </div>
        <p>A year at that monthly total is $7,387.44, our multiplication. The children's page does not print a combined payee rule for a child who qualifies for both. On its own rows, a disabled contributor living with a child under 18 receives that benefit on the child's behalf, and the person with decision-making responsibility receives a surviving child's benefit on the child's behalf. This example adds the rates. It does not merge the deposits into one account.</p>
    </div>
    <p>Two benefits are not two copies of the same parent's payment. The cap is 2, and each benefit still needs its own contributor status. A child with one disabled parent and no death in the family has one benefit, not two. After a disabled contributor dies, the disabled contributor's child's benefit ends in the month of the death. The child may then qualify for a surviving child's benefit. That sequence is a conversion, which the page describes later, not a third benefit stacked on the cap.</p>

    <h2 id="child">Who counts as the contributor's child?</h2>
    <p>Three relationships, and the child also has to meet the age rule. The <a href="${CHILD}">children's-benefit page</a> says the child must be the contributor's natural child, a child the contributor adopted legally or in fact before age 21, or a child who lived with the contributor and was under the contributor's decision-making responsibility before age 21. The before-21 limit is on the adoption test and the decision-making test. The page does not put that age on the natural-child test.</p>
    <p>Age is the other half of the test. The child must be under 18, or a student from 18 to 25 attending a recognized school, college, or university full time or part time. All three of the page's criteria have to be met: age and school, relationship, and the contributor's CPP status. Meeting two of them is not enough.</p>

    <h2 id="parent">What does the contributor's record have to show?</h2>
    <p>One of three statuses on the <a href="${CHILD}">children's-benefit page</a>. The contributor has died after meeting the contributory requirements for a CPP death benefit. Or the contributor is receiving a CPP disability benefit, including a post-retirement disability benefit. Or the contributor had been receiving a CPP disability benefit that converted to a CPP retirement pension at age 65. If that disabled contributor is 65 or older and the child stops attending school, eligibility for the disabled contributor's child's benefit ends.</p>
    <p>The year-count that makes a death benefit possible is a different article, <a href="/blog/cpp-death-benefit-canada/">the CPP death benefit</a>. This page does not restate that year-count. The medical test for the adult disability pension is <a href="/blog/cpp-disability-benefit-canada/">the CPP disability benefit</a>. Approval of that pension is not approval of this child's payment, and you do not wait for the pension decision before you apply for the child. The children's page says a parent or guardian who has applied for a disability benefit or a post-retirement disability benefit can apply for the child without waiting for that benefit to be approved.</p>
    <p>Years at home with a child under 7 can change the parent's own pension calculation. That dropout is <a href="/blog/cpp-child-rearing-provision-canada/">the child-rearing provision</a>. It is not a payment to the child, and it is not this flat rate.</p>

    <h2 id="school">What are the student rules from 18 to 25?</h2>
    <p>Attendance is the condition that keeps the payment after 18. The <a href="${CHILD}">children's-benefit page</a> says a child from 18 to 25 must stay in attendance at a recognized school, college, or university on a full-time or part-time basis. Full-time keeps the $307.81 maximum. Part-time moves the maximum to $153.91. A change from one status to the other has to be reported, because the rate changes with it.</p>
    <p>A recognized institution can be a school, college, university, or other educational institution. It has to provide training or instruction of an educational, professional, vocational, or technical nature, and it has to be recognized by the province where it is located. Evening classes are treated the same as daytime classes. A student can be full-time or part-time without being physically present, so virtual or off-site classes can count. A school outside Canada has to be recognized by the CPP, and the student still has to meet every other eligibility rule. The page does not publish a list of accepted schools. The decision is Service Canada's, school by school.</p>
    <p>The benefit is paid during normal school vacation. It stops if a completed school-attendance form is not sent when the student returns. A declaration on form ISP-1402 is required when the student first applies, at the start of every school year, and when the student returns after a break. Service Canada may also ask for a renewal at the start of each semester if the school uses a semester system or attendance starts in the middle of the traditional school year. Leaving and later returning, full time or part time, needs a new declaration.</p>
    <p>Proof of attendance can be an official document from the student portal, a written attestation from a school official confirming full-time or part-time attendance, or section E of ISP-1402 completed by an authorized school representative. The attestation has to include the student's name, student identifier, program of study, the school's name and address, the start and end dates of the semester, term, or school year, and whether attendance is full time or part time. An illness that pulls a student out of class can require form ISP-1403 when the absence happens during the school year, lasts until the end of that year, or runs into the next school year. Record the reason and the length of any absence on ISP-1402.</p>
    <p>A summer job does not end the benefit if every other requirement is still met. Marriage does not end it either. The page states both of those directly. A job in the school year is not given that same sentence. If attendance itself stops, or full-time attendance becomes part-time, the page says to tell Service Canada. Amounts paid when the child was not entitled have to be repaid.</p>

    <h2 id="payee">Who actually receives the payment?</h2>
    <p>It depends on age and on which contributor the benefit comes from. The <a href="${CHILD}">children's-benefit page</a> splits the payee into three rows. A child under 18 who lives with a disabled contributor is paid through that contributor. A child under 18 of a person who has died is paid through the person or agency with decision-making responsibility and care of the child. A student from 18 to 25, full time or part time, is paid directly.</p>
    <div class="table-wrapper">
        <table>
            <caption>Who receives a CPP children's benefit, from the Canada.ca children's-benefit page</caption>
            <thead>
                <tr><th>Situation</th><th>Who is paid</th></tr>
            </thead>
            <tbody>
                <tr><td>Under 18, child of a disabled contributor, living with that contributor</td><td>The disabled contributor, on the child's behalf</td></tr>
                <tr><td>Under 18, child of a deceased contributor</td><td>The person or agency with decision-making responsibility and care of the child</td></tr>
                <tr class="highlight-row"><td>Age 18 to 25, in school full time or part time</td><td>The child, directly</td></tr>
            </tbody>
        </table>
    </div>
    <p>The person with decision-making responsibility and care of a child under 18 applies on the child's behalf. A child under 18 may apply alone if the child lives independently and can make decisions about the benefits and handle the file without a parent, guardian, or other representative. From 18 to 25 the student applies, if the student is a dependent child of a disabled or deceased contributor and is in recognized studies full time or part time.</p>
    <p>The page calls direct deposit the fastest, easiest, and most secure way to receive the payment. Cheques are mailed in the last 3 business days of the month. The page points readers to a payment-dates list. This article does not copy that calendar. The dates we publish separately are <a href="/blog/canada-benefit-payment-dates/">Canada benefit payment dates</a>. Tell Service Canada if the address or the bank account changes.</p>

    <h2 id="tax">Is the children's benefit the child's income?</h2>
    <p>Yes, even when a parent received the deposit. For CPP or QPP benefits received in the 2025 tax year, the <a href="${L114}">CRA line 11400 page</a> says box 17 of the T4A(P) is the child benefit, and that the amount is already included in box 20. Report box 17 only if you received it because you were the child of a deceased or disabled contributor. Benefits paid for your children are their income, even if you received the payment. Do not add box 17 on top of box 20.</p>
    <p>The <a href="${L114}">line 11400 page</a> is written for the 2025 tax year. It does not print a separate box list for the 2026 tax year. Use the slip for the year being filed. That page also says that if you received a lump-sum CPP or QPP payment in 2025 and $300 or more of it relates to previous years, the CRA will calculate the tax as if those parts were received in those years when that result is better for you. The paragraph does not name the children's benefit. This article does not extend it to a monthly children's payment.</p>
    <p>This flat rate is also not the Canada child benefit, and it is not the child disability supplement paid with that benefit. Those follow family income and a July to June benefit year, covered in <a href="/blog/canada-child-benefit-optimization-canada/">the Canada child benefit</a> and <a href="/blog/child-disability-benefit-canada/">the child disability benefit</a>. A family can be dealing with both systems. Approval in one is not approval in the other.</p>

    <h2 id="apply">When should you apply, and which form matches the child?</h2>
    <p>As soon as the event happens, because delay costs months that are not repaid. The <a href="${CHILD}">children's-benefit page</a> says to apply when a parent or guardian has applied for a disability benefit or a post-retirement disability benefit, when a child begins living with a parent or guardian who already receives one of those benefits, or when a parent or guardian dies. You do not wait for the disability benefit to be approved. If you delay, you might lose benefits. Back payments go back at most 12 months, which the page counts as 11 months and the month you apply.</p>
    <p>Payments start at the latest of the dates the page lists: the month the contributor's disability benefit or post-retirement disability benefit starts, the month after the child is born or becomes the contributor's child, or a start that can reach back only as far as 12 months before the application was received, including the month it was received. A retirement pension you forgot to start has its own retroactive rule, in <a href="/blog/how-to-apply-for-cpp/">how to apply for CPP</a>. Do not borrow that rule for a child's application.</p>
    <div class="table-wrapper">
        <table>
            <caption>Which CPP children's application the Canada.ca page names</caption>
            <thead>
                <tr><th>Situation</th><th>Online choice</th><th>Paper form</th></tr>
            </thead>
            <tbody>
                <tr><td>Child under 18 of a disabled contributor</td><td>Apply for Canada Pension Plan disability benefits</td><td>ISP-1152, or section F of the disability application ISP-1151</td></tr>
                <tr><td>Child under 18 of a deceased contributor</td><td>Apply for Canada Pension Plan survivor's pension and children's benefits</td><td>ISP-1300</td></tr>
                <tr class="highlight-row"><td>Student aged 18 to 25, first application or a renewal</td><td>Apply for CPP child(ren)'s benefit aged 18 to 25, or submit a declaration of attendance</td><td>ISP-1402, with proof of attendance or section E completed by the school</td></tr>
            </tbody>
        </table>
    </div>
    <p>Copies of documents are acceptable until Service Canada asks for an original or a certified copy. Put the social insurance numbers the page asks for on the documents before they are mailed. For the package the children's page describes, that means both your number and your spouse's or common-law partner's number. A student from 18 to 25 who wants the payment to continue past the 18th birthday has to apply as a student. The payment does not carry forward on its own.</p>
    <ul class="checklist">
        <li>Name which contributor supports the benefit: a person who has died after meeting the death-benefit contribution test, a person receiving a disability or post-retirement disability benefit, or a disability benefit that converted to a retirement pension at 65.</li>
        <li>For a child under 18, confirm who has decision-making responsibility, unless the child lives independently and can handle the file.</li>
        <li>For a student from 18 to 25, gather proof of attendance or section E of ISP-1402, and state whether attendance is full time or part time.</li>
        <li>Apply in My Service Canada Account using the on-screen choice in the table, or mail the paper form that matches the row.</li>
        <li>At 18, send the student application. At each new school year, send the declaration again. After a break, send a new one.</li>
        <li>Tell Service Canada if attendance stops, if full-time attendance becomes part-time or the reverse, if decision-making responsibility changes, or if the name, address, or bank account changes.</li>
    </ul>

    <h2 id="stop">When does the CPP children's benefit stop?</h2>
    <p>At 18 if the child is not in school full time or part time, at 25, or if the child dies. The <a href="${CHILD}">children's-benefit page</a> lists those three endings. A child can keep the payment through age 25 only by attending a recognized school, college, or university full time or part time and by still meeting the other rules. Continuing past 18 requires the student application.</p>
    <p>If a disabled contributor dies, the disabled contributor's child's benefit ends in the month of the death. The child may then qualify for a surviving child's benefit. Students from 18 to 25 who are already receiving a benefit are converted automatically once Service Canada is told of the death, if the other requirements are still met. A child under 18 needs an application for the surviving child's benefit. Automatic conversion is not the same as keeping both payments. The disabled contributor's benefit has ended.</p>
    <div class="warning-box">
        <p><strong>The usual mix-up:</strong> treating this flat rate as the Canada child benefit, as the child disability supplement, or as a percentage of a parent's CPP. It is a separate monthly amount. The <a href="${CHILD}">children's-benefit page</a> sets the 2026 maximum at $307.81 or $153.91. The cap is 2 children's benefits, and a student from 18 to 25 keeps it only while attendance continues.</p>
    </div>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>How much is the CPP children's benefit in 2026?</h3>
    <p>$307.81 a month for a child under 18 or a full-time student aged 18 to 25, and $153.91 a month for a part-time student in that age range. The payment-amounts page shows those same figures as both the July 2026 average and the maximum. A yearly total is not printed. Our multiplication of the full flat rate across a year is $3,693.72.</p>
    <h3>Can one child receive two CPP children's benefits?</h3>
    <p>Yes, up to 2. The page defines a disabled contributor's child's benefit and a surviving child's benefit, and it caps a child at 2 children's benefits. The example on this page adds the two 2026 under-18 rates, $307.81 and $307.81, for a monthly total of $615.62. That total is our addition, not a combined amount Service Canada prints.</p>
    <h3>Does the benefit stop at age 18?</h3>
    <p>It stops at 18 if the child is not attending a recognized school full time or part time. It can continue through age 25 if attendance continues and the student applies. The student is paid directly from 18 to 25. Part-time attendance uses the $153.91 maximum, not the $307.81 full-time maximum.</p>
    <h3>Does a part-time student get the full $307.81?</h3>
    <p>No. For 2026 the part-time maximum is $153.91 a month. Full-time attendance, and every child under 18, uses $307.81. Half of $307.81 is $153.905, which rounds to the $153.91 the page prints. A switch between full-time and part-time attendance has to be reported.</p>
    <h3>Who is the payment deposited to?</h3>
    <p>Under 18, the disabled contributor receives it if the child lives with that contributor. Under 18 after a death, the person or agency with decision-making responsibility and care of the child receives it. From 18 to 25 the student receives it. Cheques, if used, are mailed in the last 3 business days of the month.</p>
    <h3>Is the children's benefit taxed as the parent's income?</h3>
    <p>No. For the 2025 tax year, the CRA line 11400 page says box 17 is the child's income even if a parent received the payment. Box 17 is already inside box 20. Report it only if you were the child of a deceased or disabled contributor. The page does not print a separate box list for the 2026 tax year.</p>
    <h3>Does a summer job or a marriage end the benefit?</h3>
    <p>Neither one does, if the other requirements are still met. The children's page says working in the summer does not affect eligibility, and marriage does not affect it either. Stopping school, or moving between full-time and part-time attendance, does have to be reported. Money paid when the child was not entitled has to be repaid.</p>
    <h3>What happens if the disabled parent dies?</h3>
    <p>The disabled contributor's child's benefit ends in the month of the death. The child may qualify for a surviving child's benefit. Students aged 18 to 25 who are already being paid are converted once Service Canada is notified, if the other rules are still met. A child under 18 needs a new application for the surviving child's benefit.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CHILD}">Government of Canada: CPP benefits for children under 25</a>, reviewed December 12, 2026</li>
        <li><a href="${PAY}">Government of Canada: Canada Pension Plan payment amounts</a>, reviewed December 12, 2026</li>
        <li><a href="${L114}">Canada Revenue Agency: Line 11400, CPP or QPP benefits (2025 tax year)</a>, reviewed December 12, 2026</li>
        <li><a href="${RQFIG}">Retraite Québec: Québec Pension Plan figures (2026)</a>, reviewed December 12, 2026</li>
        <li><a href="${RQCHILD}">Retraite Québec: Pension for a disabled contributor's child</a>, reviewed December 12, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/cpp-disability-benefit-canada/">CPP disability benefit</a> — the adult pension that can support a child's flat rate.</li>
        <li><a href="/blog/cpp-survivor-benefit-canada/">CPP survivor's pension</a> — the monthly payment to a spouse, not to the child.</li>
        <li><a href="/blog/cpp-death-benefit-canada/">CPP death benefit</a> — the one-time lump sum, and the contribution test a surviving child's benefit depends on.</li>
        <li><a href="/blog/cpp-child-rearing-provision-canada/">CPP child-rearing provision</a> — a dropout in the parent's own pension, not a payment to the child.</li>
        <li><a href="/blog/child-disability-benefit-canada/">Child disability benefit</a> — the Canada child benefit supplement, which is a different program.</li>
        <li><a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit</a> — the income-tested family payment this flat rate does not replace.</li>
        <li><a href="/blog/how-to-apply-for-cpp/">How to apply for a CPP retirement pension</a> — a different retroactive rule.</li>
        <li><a href="/blog/canada-benefit-payment-dates/">Canada benefit payment dates</a> — the calendar the children's page points toward for deposits.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The child's flat rate is one benefit. The adult disability pension, the survivor pension, and the Canada child benefit are separate files.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much, and how to apply for the major federal benefits, including the Canada Pension Plan and benefits paid for children. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/cpp-disability-benefit-canada/">CPP disability benefit: who qualifies, how much and how to apply</a> &middot; <a href="/blog/cpp-survivor-benefit-canada/">CPP survivor's pension and death benefit: who gets what</a> &middot; <a href="/blog/cpp-death-benefit-canada/">CPP death benefit: who gets it and how to apply</a> &middot; <a href="/blog/child-disability-benefit-canada/">Child disability benefit: who gets it and how much it pays</a> &middot; <a href="/blog/cpp-child-rearing-provision-canada/">CPP child-rearing provision: years at home</a></p>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const cppChildrensBenefitCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'seniors-cpp-oas',
  slug: 'cpp-childrens-benefit-canada',
  title: "CPP Children's Benefit: Amounts, Age Limits and Student Rules",
  excerpt:
    'The CPP children\'s benefit is a flat $307.81 a month in 2026, or $153.91 part time from 18 to 25. One child can be paid two benefits.',
  content,
});
