import { batchFooter, batchPost } from './types';

const D = '2026-12-19';
const HUB = '/category/earning-more/career-employment-rights/';
const FED = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html';
const ON = 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/pregnancy-and-parental-leave';
const BC = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/time-off/leaves-of-absence';
const EI = 'https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html';

const disclaimer = `General education, not legal, employment or benefits advice. Federal maternity leave of up to 17 weeks, parental leave of up to 63 weeks, the shared 71-week parental maximum, reinstatement, and the comparison with EI are from the Labour Program leaves page read December 19, 2026. Ontario pregnancy leave of up to 17 weeks, parental leave of 61 or 63 weeks, the 13-week qualifying rules, notice, and reinstatement are from the Ontario pregnancy and parental leave guide read the same day. British Columbia's 17-week maternity leave is from the leaves-of-absence page read the same day. Other provinces are not given week counts because their leave pages were not opened for this draft. EI benefit rates and weekly caps are not restated; they are on the EI maternity and parental benefits guide. Confirm the statute and the Service Canada decision separately.`;

const content = `<div class="container">

    <div class="hook">
        Job-protected leave and EI payments are two decisions that people treat as one. <span class="highlight">The leave holds the job. EI may replace part of the wage. Neither one automatically creates the other.</span> The leave rules sit in the <a href="${HUB}">employment standards and rights hub</a>.
    </div>

    <p>Maternity and parental leave are unpaid, job-protected absences under employment standards. The <a href="${FED}">Labour Program leaves page</a> gives a pregnant employee up to 17 weeks of maternity leave and a parent up to 63 weeks of parental leave. Ontario's <a href="${ON}">guide</a> also uses 17 weeks of pregnancy leave, and 61 or 63 weeks of parental leave. EI maternity and parental benefits are a separate federal payment, explained on <a href="/blog/maternity-parental-benefits-standard-vs-extended/">standard versus extended parental benefits</a>.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Federal maternity leave is up to 17 weeks and is unpaid. Parental leave is up to 63 weeks for one employee, or 71 weeks shared. Combined maternity and parental leave for one parent cannot exceed 78 weeks, or 86 weeks if parental leave is shared.</li>
            <li>Ontario pregnancy leave is up to 17 weeks if employment started at least 13 weeks before the due date. Birth mothers who take pregnancy leave get up to 61 weeks of parental leave. Other new parents get up to 63 weeks.</li>
            <li>EI can pay benefits during part of the leave. The Labour Program comparison shows that EI weeks and Code weeks are not the same length. You do not have to collect EI to take the leave.</li>
            <li>On return, the employer must reinstate the employee in the former position or a comparable one. Ontario says the returning employee must be paid at least the pre-leave wage, or the higher wage the job would have reached.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#split">Leave versus EI</a></li>
            <li><a href="#federal">Federal leave</a></li>
            <li><a href="#ontario">Ontario leave</a></li>
            <li><a href="#bc">British Columbia</a></li>
            <li><a href="#notice">Notice and reinstatement</a></li>
            <li><a href="#example">A labelled timeline</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="split">Is job-protected leave the same as EI?</h2>
    <p>No. Leave is the right to be absent and to return. EI is money, paid only if the claimant meets the hours and other conditions. The Labour Program page says an employee does not have to collect EI maternity or parental benefits to be eligible for the Code leave. A person can take the leave and receive no EI, or receive EI and still need the employment-standards leave so the job is protected after the benefit weeks end.</p>
    <p>The same page compares the two systems. For maternity only, the Code leave is 17 weeks, while EI is described as a 1-week waiting period plus 15 weeks of maternity benefits. For parental leave, the Code allows 63 weeks for one employee, while EI parental benefits are described as up to 35 or 61 weeks depending on the standard or extended option. Those EI figures are the Labour Program's comparison. The benefit rates, the weekly maximums, and the choice between standard and extended are on the EI guide, not recalculated here.</p>
    <div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 19, 2026 split between federal and Ontario job-protected leave weeks and the EI comparison printed on the Labour Program leaves page, without treating the benefit weeks as the length of the leave.</div>

    <h2 id="federal">How long is federal maternity and parental leave?</h2>
    <p>A pregnant employee is entitled to up to 17 weeks of maternity leave. The leave can begin any time in the period that ends 17 weeks after the actual birth. If the child is not born during those 17 weeks, the leave extends until the birth. The Code does not provide paid maternity leave. A pregnant or nursing employee may also have a separate unpaid maternity-related reassignment or leave, which needs a health-care practitioner's certificate and is not the same as the 17-week maternity leave.</p>
    <p>A natural or adoptive parent can take up to 63 weeks of parental leave. If both parents work for federally regulated employers and share the parental leave, they have access to 71 weeks. One parent still cannot take more than 63 weeks. Parental leave must be taken in one continuous period, with listed interruptions such as another Code leave. It cannot extend beyond 104 weeks after the birth or placement. Combined maternity and parental leave for one parent cannot exceed 78 weeks. If parental leave is shared, the combined maternity and parental maximum is 86 weeks.</p>
    <p>The leaves page says that on return from maternity or parental leave, the employer must reinstate the employee in the former position or a comparable position, in the same location and with the same wages and benefits. Pension, health and disability benefits continue during most leaves if the employee pays any required contributions, and the employer continues its share. Seniority continues. The employer must, on written request, tell the employee about employment, training and promotion opportunities that arise during the leave.</p>

    <h2 id="ontario">How does Ontario pregnancy and parental leave work?</h2>
    <p>Pregnant employees can take up to 17 weeks of unpaid pregnancy leave, or longer in some cases. The employee must have started employment at least 13 weeks before the due date. The guide says the employee does not have to have worked those 13 weeks. Employment that began at least 13 weeks before the due date is enough, even if the employee was off sick. The earliest start is usually 17 weeks before the due date. The employer cannot choose the start date.</p>
    <p>Birth mothers who take pregnancy leave are entitled to up to 61 weeks of parental leave. Birth mothers who do not take pregnancy leave, and all other new parents, are entitled to up to 63 weeks. Parental leave requires at least 13 weeks of employment before the leave starts. The employee does not have to have worked those 13 weeks. Time on pregnancy leave can count. Once pregnancy leave starts, it must be taken all at once. Returning to work, even part-time, gives up the unused portion.</p>
    <p>Notice rules differ. An employee changing a pregnancy-leave end date gives at least four weeks' written notice. Parental leave requires at least two weeks' written notice before it begins. If the employee does not say how many weeks of parental leave will be taken, the employer assumes the full 61 or 63 weeks. Returning early then requires four weeks' written notice. A resignation during or at the end of the leave also requires four weeks' written notice, unless the employee was constructively dismissed.</p>

    <h2 id="bc">What does British Columbia say about maternity leave?</h2>
    <p>The British Columbia <a href="${BC}">leaves page</a> says pregnant employees can take up to 17 consecutive weeks of unpaid maternity leave. Parental leave length, notice and reinstatement for British Columbia are not restated here because the maternity sentence is the figure confirmed on that page today. Use the same leaves page, or the Employment Standards Act, before relying on a parental week count for a B.C. job. Other provinces are omitted for the same reason: their leave pages were not opened for this draft.</p>
    <p>The employer still has to issue a <a href="/blog/record-of-employment-roe-canada/">record of employment</a> if EI will be claimed. A pregnancy complication that starts before maternity leave can also raise <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a> or the short sick-leave rules on <a href="/blog/paid-sick-days-canada/">paid and unpaid sick leave</a>. Vacation pay while employment continues is a separate entitlement, on <a href="/blog/vacation-pay-canada/">vacation pay</a>.</p>

    <div class="table-wrapper">
        <table>
            <caption>Job-protected leave read December 19, 2026. EI weeks are the Labour Program comparison, not a benefit calculation.</caption>
            <thead>
                <tr><th>Item</th><th>Federal Code</th><th>Ontario ESA</th></tr>
            </thead>
            <tbody>
                <tr><td>Maternity or pregnancy leave</td><td>Up to 17 weeks, unpaid</td><td>Up to 17 weeks, unpaid, if employment started at least 13 weeks before the due date</td></tr>
                <tr class="highlight-row"><td>Parental leave, one parent</td><td>Up to 63 weeks</td><td>Up to 61 weeks after pregnancy leave, otherwise up to 63 weeks</td></tr>
                <tr><td>Shared parental leave</td><td>Up to 71 weeks combined; one parent still capped at 63</td><td>Each eligible parent has their own parental entitlement under the guide</td></tr>
                <tr><td>EI comparison on the federal page</td><td>Maternity: waiting period plus 15 weeks. Parental: up to 35 or 61 weeks</td><td>EI is federal and is not an Ontario leave</td></tr>
                <tr><td>Reinstatement</td><td>Former or comparable position, same location, wages and benefits</td><td>Same job or comparable job, at least the pre-leave wage or the higher wage the job reached</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="notice">What notice and reinstatement rules matter?</h2>
    <p>Notice protects the leave. Missing a notice step does not always erase the leave, but Ontario's guide is specific about written notice for changing dates and for resigning. Federal parental leave that is interrupted requires written notice of the interruption and of the return to parental leave. Keep copies. A verbal plan is harder to prove if the return date is disputed.</p>
    <p>Reinstatement is the point of the leave. Ontario says the employee gets the same job, or a comparable job if the old job no longer exists, and must be paid at least the pre-leave wage. If wages rose, or would have risen, the higher wage applies. An employer who dismisses for reasons totally unrelated to the leave does not have to reinstate. A dismissal because the employee took the leave is a different problem, and it is a reason to contact the standards office and, if needed, an employment lawyer.</p>
    <div class="warning-box">
        <strong>Watch out:</strong> Choosing EI extended parental benefits does not automatically extend the employment-standards leave, and taking the full statutory leave does not automatically extend EI. Write down the leave end date and the benefit end date separately. The EI choice is on the standard-versus-extended benefits page.
    </div>

    <h2 id="example">What does a labelled leave timeline look like?</h2>
    <p>The weeks are the statutory figures already cited. The calendar dates are an illustration.</p>
    <div class="example-box">
        <strong>Example: illustration only, Ontario birth mother who takes pregnancy leave</strong>
        <div class="example-calculation">
            <div class="line"><span>Pregnancy leave</span><span>17 weeks</span></div>
            <div class="line"><span>Parental leave after pregnancy leave</span><span>61 weeks</span></div>
            <div class="line total"><span>Illustration combined leave</span><span>78 weeks</span></div>
        </div>
        <p>78 is 17 plus 61. That addition is this page's arithmetic on the Ontario maximums. It is not a statement that every employee must take the maximum. EI may pay for fewer weeks than the leave lasts, depending on the standard or extended choice and on sharing. The illustration does not calculate a weekly EI amount.</p>
    </div>

    <h2>What should you do before the leave starts?</h2>
    <p>Confirm the statute, the qualifying service and the written notice, then decide the EI option separately from the leave length. The steps below keep those two clocks apart.</p>
    <ol>
        <li>Confirm whether the job is federally regulated or covered by the province.</li>
        <li>Check the qualifying service rule on that page. Ontario uses 13 weeks before the due date for pregnancy leave, and 13 weeks before parental leave starts.</li>
        <li>Give the written notice the page requires, and keep a copy.</li>
        <li>Decide the EI option separately, using the benefits guide, and tell the employer the planned leave length.</li>
        <li>Ask how benefit premiums will be handled during the leave.</li>
        <li>Before returning, confirm the job, the wage, and any change that happened while you were away.</li>
    </ol>
    <ul class="checklist">
        <li>Leave weeks and EI weeks written on two lines, not one.</li>
        <li>Notice dates diarized, including the four-week Ontario notices.</li>
        <li>Return wage checked against the pre-leave wage.</li>
        <li>Record of Employment requested if EI will be claimed.</li>
    </ul>
    <div class="example-box">
        <strong>Example: script for the employer</strong>
        <p>"I am giving written notice that my pregnancy leave will start on [date]. I plan to take parental leave after that, for [number] weeks. Please confirm how benefits continue and what wage I will return to."</p>
    </div>

    <h2>Frequently asked questions</h2>
    <h3>How long is federal maternity leave?</h3>
    <p>The Labour Program leaves page says a pregnant employee is entitled to up to 17 weeks of unpaid maternity leave. The Code does not provide paid maternity leave.</p>
    <h3>How long is federal parental leave?</h3>
    <p>Up to 63 weeks for one employee. If two employees share the parental leave, the combined maximum is 71 weeks. One employee still cannot take more than 63 weeks.</p>
    <h3>How long is Ontario parental leave?</h3>
    <p>Birth mothers who take pregnancy leave can take up to 61 weeks. Birth mothers who do not take pregnancy leave, and all other new parents, can take up to 63 weeks. The employee must have been employed for at least 13 weeks before the parental leave starts.</p>
    <h3>Do I have to take EI to get the leave?</h3>
    <p>No. The Labour Program page says EI benefits are not required for eligibility for Code maternity or parental leave. EI is a separate application with its own conditions.</p>
    <h3>Can I lose my job because I took the leave?</h3>
    <p>The leave is job-protected. Ontario requires reinstatement to the same or a comparable job, at the required wage. A dismissal for reasons totally unrelated to the leave is the exception the guide names. A dismissal because of the leave is a complaint, and possibly a legal claim.</p>
    <h3>Does extended EI give me a longer job-protected leave?</h3>
    <p>Not by itself. EI extended benefits change the payment pattern. The leave length is set by the employment-standards law. Check both end dates before telling the employer when you will return.</p>
    <h3>Which provinces are not covered here?</h3>
    <p>Alberta, Saskatchewan, Manitoba, Quebec, the Atlantic provinces and the territories are not given week counts because their leave pages were not opened for this draft. British Columbia's 17-week maternity figure is included. Parental rules for B.C. should be read on the provincial page.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FED}">Labour Program: federal labour standards leaves</a>, reviewed December 19, 2026</li>
        <li><a href="${ON}">Ontario: pregnancy and parental leave</a>, reviewed December 19, 2026</li>
        <li><a href="${BC}">British Columbia: leaves of absence</a>, reviewed December 19, 2026</li>
        <li><a href="${EI}">Service Canada: EI maternity and parental benefits</a>, reviewed December 19, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/maternity-parental-benefits-standard-vs-extended/">EI maternity and parental benefits: standard versus extended</a></li>
        <li><a href="/blog/paid-sick-days-canada/">Paid and unpaid sick leave</a></li>
        <li><a href="/blog/record-of-employment-roe-canada/">Record of employment for an EI claim</a></li>
        <li><a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits during pregnancy complications</a></li>
        <li><a href="/blog/vacation-pay-canada/">Vacation pay while employment continues</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The leave holds the job. The household still has to price the year.</strong></p>
        <p>The Canadian Raise Guide covers how pay is set, which matters when the return wage and the next increase are negotiated.</p>
        <a href="/ebooks/raise-guide/" class="cta-button">Get the 2026 Raise Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/maternity-parental-benefits-standard-vs-extended/">EI maternity and parental benefits</a> &middot; <a href="/blog/paid-sick-days-canada/">Sick leave rules</a> &middot; <a href="/blog/record-of-employment-roe-canada/">Record of employment</a> &middot; <a href="/blog/ei-caregiving-benefits-canada/">EI caregiving benefits</a> &middot; <a href="/blog/domestic-or-sexual-violence-leave-canada/">Domestic or sexual violence leave</a> &middot; <a href="/blog/family-responsibility-leave-canada/">Family responsibility leave</a></p>

    ${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const maternityParentalJobProtectedLeaveCanadaPost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'career-employment-rights',
  slug: 'maternity-parental-job-protected-leave-canada',
  title: 'Maternity and Parental Leave in Canada: Job Protection vs EI',
  excerpt:
    'Federal maternity leave is up to 17 unpaid weeks and parental leave up to 63. Ontario uses 17 weeks, then 61 or 63. EI benefits are a separate payment and do not set the length of the leave.',
  content,
});
