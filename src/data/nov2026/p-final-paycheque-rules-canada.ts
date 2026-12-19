import { batchFooter, batchPost } from './types';

const D = '2026-12-19';
const HUB = '/category/earning-more/career-employment-rights/';
const ON = 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/payment-wages';
const BC = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/termination/quit-fired';
const AB = 'https://www.alberta.ca/employment-standards-termination-and-lay-off';
const FED = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/pay-deductions.html';
const FEDV = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/vacations-holidays.html';
const ROE = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/reports/roe-guide.html';

const disclaimer = `General education, not legal, payroll or employment advice. Ontario's final-pay deadline is the payment-of-wages guide read December 19, 2026. British Columbia's 48-hour and 6-day deadlines are the quitting-or-getting-fired page read the same day. Alberta's 10-day and 31-day wording is the termination and lay-off page read the same day. Federal vacation-pay timing and permitted deductions are the Labour Program pay and vacations pages read the same day. ROE deadlines are Service Canada's employer guide read the same day. Other provinces are not given a day count because their payment pages were not opened for this draft. The $1,640 and $320 illustration amounts are not a real final cheque. Confirm the statute and the pay statement before treating a deposit as complete.`;

const content = `<div class="container">

    <div class="hook">
        The last deposit is a bundle: wages, vacation pay, and sometimes termination pay. <span class="highlight">The deadline is not the same in Ontario, British Columbia, Alberta and a federal workplace.</span> The rules sit in the <a href="${HUB}">employment standards and rights hub</a>.
    </div>

    <p>A final paycheque is every wage the employer still owes when the job ends. Ontario's <a href="${ON}">payment-of-wages guide</a> requires outstanding wages, including vacation pay and amounts due because employment ended, by the later of 7 days after employment ends or the next regular pay day. British Columbia uses 48 hours if the employer ends the job, and 6 days if the employee quits. Those clocks are not interchangeable.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Ontario: later of 7 days after employment ends or the next regular pay day. The same guide covers resignation and termination. Vacation pay that was accruing is paid when employment ends.</li>
            <li>British Columbia: within 48 hours after the last day worked when the employer ends employment, and within 6 days after the last day of work when the employee quits.</li>
            <li>Alberta: earnings within 10 calendar days after the end of the pay period in which termination occurred, or 31 calendar days after the last day of employment.</li>
            <li>Federally, vacation pay owed when employment ends must be paid within 30 days after the last day of work. A Record of Employment has its own Service Canada deadline and does not replace the paycheque.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What belongs on the final cheque</a></li>
            <li><a href="#deadlines">Deadlines by jurisdiction</a></li>
            <li><a href="#quit">Resignation versus termination</a></li>
            <li><a href="#vacation">Vacation pay</a></li>
            <li><a href="#roe">The Record of Employment</a></li>
            <li><a href="#deductions">Deductions</a></li>
            <li><a href="#example">A labelled final cheque</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What belongs on a final paycheque?</h2>
    <p>Start with wages for hours already worked, including overtime and holiday pay still unpaid. Add vacation pay that has accrued and has not been paid. If the employer ended the job and notice was not worked, add termination pay or compensation for length of service where the statute requires it. Ontario can also owe statutory severance pay as a separate amount. Those week counts are on <a href="/blog/termination-pay-notice-canada/">termination notice and pay</a>. This page is the payment deadline and the contents of the last payment, not a second week-count table.</p>
    <p>British Columbia's <a href="${BC}">quitting page</a> says final wages may include regular wages, overtime, statutory holiday pay, compensation for length of service and vacation pay. A resignation does not create compensation for length of service. A dismissal for just cause can remove notice pay, but it does not erase wages already earned.</p>
    <div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 19, 2026 deadline table for Ontario, British Columbia, Alberta and federal vacation pay, set beside the Service Canada ROE clocks, plus a labelled final cheque that separates earned wages from vacation pay.</div>

    <h2 id="deadlines">When must the final pay be paid?</h2>
    <p>Read the row for the workplace. Do not borrow Ontario's 7-day wording for a British Columbia job.</p>
    <div class="table-wrapper">
        <table>
            <caption>Final-pay timing read December 19, 2026. "Later of" means the employer may use the later date, not the earlier one.</caption>
            <thead>
                <tr><th>Place</th><th>Employer ends the job</th><th>Employee quits</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Ontario</td><td>Later of 7 days after employment ends or the next regular pay day</td><td>Same payment-of-wages rule: later of 7 days or the next regular pay day</td></tr>
                <tr><td>British Columbia</td><td>Within 48 hours after the last day worked</td><td>Within 6 days after the last day of work</td></tr>
                <tr><td>Alberta</td><td>Within 10 calendar days after the end of the pay period in which termination occurred, or 31 calendar days after the last day of employment</td><td>The Alberta page states the earnings deadline for termination; confirm which limb payroll used</td></tr>
                <tr><td>Federal</td><td>Vacation pay owed at the end of employment within 30 days after the last day of work. Regular wages stay on the regular payday until then</td><td>Same vacation-pay timing on the Labour Program pages read today</td></tr>
            </tbody>
        </table>
    </div>
    <p>Ontario's guide says that during ordinary employment, wages other than accruing vacation pay are due on the regular pay day. When employment ends, outstanding wages, vacation pay, and payments due because the job ended are due by the later of those two dates. The employer must also give a written statement of the amounts. A late regular cheque for a completed pay period is a separate duty from the termination payment.</p>
    <p>Alberta's <a href="${AB}">termination page</a> says employee earnings must be paid within 10 calendar days after the end of the pay period in which termination occurred, or 31 calendar days after the last day of employment. The page uses "or," so payroll should be able to say which date it is relying on. During a notice period the employer cannot require the employee to use vacation or banked overtime.</p>
    <p>The federal <a href="${FED}">pay page</a> says wages are paid on the regular payday. The <a href="${FEDV}">vacations page</a> says vacation pay owed for a completed year, and vacation pay for the partial current year, must be paid within 30 days after employment ends. Other provinces and territories are not given a day count here because their payment pages were not opened for this draft.</p>

    <h2 id="quit">Does resigning change the deadline?</h2>
    <p>In British Columbia, yes. The quitting page sets 6 days after the last day of work when the employee quits, and 48 hours when the employer ends the job. In Ontario, the payment-of-wages guide uses one end-of-employment deadline for outstanding wages, without a separate resignation clock on that page. Notice of resignation is a contract question. It does not let the employer hold earned wages until a replacement is hired.</p>
    <p>British Columbia also says that if the employee gives notice and the employer ends the job sooner, the employer pays the lesser of the remaining notice the employee gave and the compensation the employer would have owed if the employer had terminated the employee. That payout is still final wages. It is not a reason to miss the 48-hour clock once the employer has ended the employment.</p>

    <h2 id="vacation">Is accrued vacation paid out?</h2>
    <p>Yes, where the statute treats vacation pay as wages owing. Ontario includes vacation pay in the amounts due when employment ends. British Columbia includes vacation pay in final wages. Federally, the vacations page requires the payout within 30 days after the last day of work, including the partial current year. The percentage itself is on <a href="/blog/vacation-pay-canada/">vacation pay</a>. A final cheque that pays hours worked and omits accrued vacation is incomplete even if the hourly wages are correct.</p>
    <p>Vacation time already taken is not paid again. Vacation pay already paid on each cheque is not paid a second time. The usual gap is vacation pay that was accruing and had not yet been paid, or vacation earned and not taken. Ask payroll which of those two the stub is showing.</p>

    <h2 id="roe">When is the Record of Employment due?</h2>
    <p>The ROE is a Service Canada form. It is not the paycheque. The <a href="${ROE}">ROE guide</a> says a paper ROE must be issued within 5 calendar days of the interruption of earnings, or of the day the employer becomes aware of it. An electronic ROE for a weekly, biweekly or semi-monthly pay period is due within 5 calendar days after the end of the pay period in which the interruption occurs. For a monthly pay period, or 13 pay periods a year, the deadline is the earlier of 5 calendar days after that pay period ends or 15 calendar days after the first day of the interruption.</p>
    <p>An employee can apply for Employment Insurance before the ROE arrives. Waiting for the form is how a claim starts late. Codes, amendments and a wrong reason are on <a href="/blog/record-of-employment-roe-canada/">the record of employment guide</a>. A late ROE and a late final cheque are two complaints, often to two offices.</p>

    <h2 id="deductions">Which deductions are allowed?</h2>
    <p>The federal <a href="${FED}">pay page</a> lists deductions required by law, such as taxes and EI premiums, deductions authorized by a court order, union dues authorized by a collective agreement, and recovery of overpaid wages. Other deductions, including benefit premiums and savings, need written authorization that states the amount, the purpose and the frequency. The employer cannot deduct for property damage without written consent, and cannot force that consent. A final cheque is not an opening to invent a deduction the regular cheques did not have.</p>
    <p>Statutory deductions still apply to the final payment. Termination pay and vacation pay are generally taxable wages. The withholding is a payroll calculation, not a reason to omit the gross amount from the statement. If a deduction is unfamiliar, ask for the written authorization or the court order before agreeing that the net deposit is correct.</p>
    <div class="warning-box">
        <strong>Watch out:</strong> A release that asks the employee to accept "all amounts owing" before the final statement exists is a different document from the paycheque. Statutory wages can still be pursued through employment standards even when a release is on the table. Common-law claims are a separate conversation, covered on <a href="/blog/wrongful-dismissal-vs-termination-without-cause-canada/">wrongful dismissal and termination without cause</a>.
    </div>

    <h2 id="example">What does a labelled final cheque include?</h2>
    <p>The amounts are an illustration for an Ontario job. They are not a real payroll.</p>
    <div class="example-box">
        <strong>Example: illustration only, Ontario, job ends on a Wednesday</strong>
        <div class="example-calculation">
            <div class="line"><span>Unpaid wages for days already worked</span><span>$1,640</span></div>
            <div class="line"><span>Accrued vacation pay not yet paid</span><span>$320</span></div>
            <div class="line"><span>Overtime still unpaid</span><span>$84</span></div>
            <div class="line total"><span>Gross amount before statutory deductions</span><span>$2,044</span></div>
        </div>
        <p>$2,044 is $1,640 plus $320 plus $84. The illustration does not calculate income tax, CPP or EI. If employment ended on a Wednesday and the next regular pay day is the following Friday, Ontario's later-of rule points to that Friday if it is more than 7 days away, or to the seventh day if the next pay day is sooner. Count the actual dates. Do not assume the next pay day is always later.</p>
    </div>

    <h2>What if the cheque is late or short?</h2>
    <p>Write down the last day, the wages and vacation pay that should have been paid, and the deadline on the page for that workplace. Then ask payroll in writing and, if the deadline has passed, use the employment-standards complaint path.</p>
    <ol>
        <li>Write down the last day of work, whether the employee quit or was terminated, and the next regular pay day.</li>
        <li>List wages, overtime, holiday pay, vacation pay, and any termination or severance amount the statute requires.</li>
        <li>Compare that list with the statement and the deposit.</li>
        <li>Ask payroll in writing for the missing line.</li>
        <li>If the deadline on the government page has passed, file with the employment-standards office for that jurisdiction. Federally, the Labour Program can recover unpaid wages, vacation pay, holiday pay, severance and pay in lieu, up to 24 months of unpaid amounts.</li>
        <li>Apply for EI if eligible, even if the ROE is late.</li>
    </ol>
    <ul class="checklist">
        <li>Deadline taken from the page for this workplace, not from another province.</li>
        <li>Vacation pay included or explained.</li>
        <li>ROE issued or requested, and EI application not delayed for the paper form.</li>
        <li>Deductions matched to law, a court order, a collective agreement, or a written authorization.</li>
    </ul>
    <div class="example-box">
        <strong>Example: script for payroll</strong>
        <p>"My last day was [date]. Please send the statement showing wages, overtime, vacation pay and any termination pay, and the date those amounts will be paid. The [Ontario / British Columbia / Alberta / federal] page I am reading gives a deadline of [deadline]."</p>
    </div>

    <h2>Frequently asked questions</h2>
    <h3>When is a final paycheque due in Ontario?</h3>
    <p>The payment-of-wages guide says outstanding wages, including vacation pay and amounts due because employment ended, are due no later than the later of 7 days after employment ends or the next regular pay day.</p>
    <h3>How long does a British Columbia employer have to pay final wages?</h3>
    <p>The quitting-or-getting-fired page says within 48 hours after the last day worked when the employer ends employment, and within 6 days after the last day of work when the employee quits.</p>
    <h3>When must Alberta pay earnings after termination?</h3>
    <p>The Alberta termination page says earnings must be paid within 10 calendar days after the end of the pay period in which termination occurred, or 31 calendar days after the last day of employment.</p>
    <h3>Is vacation pay part of the final cheque?</h3>
    <p>Yes, where it is still owing. Ontario and British Columbia include vacation pay in the amounts due at the end of employment. Federally, vacation pay owed when employment ends must be paid within 30 days after the last day of work.</p>
    <h3>Does a Record of Employment replace the final pay?</h3>
    <p>No. The ROE reports insurable earnings and hours to Service Canada. Paper ROEs are due within 5 calendar days. Electronic deadlines follow the pay cycle. The wages are a separate payment under employment standards.</p>
    <h3>Can an employer deduct a cash shortage from the last cheque?</h3>
    <p>Federally, a deduction for property damage needs written consent, and consent cannot be forced. Other deductions need a legal requirement, a court order, a collective agreement, or a written authorization. Ask for that document before accepting the net amount.</p>
    <h3>Where do you complain about unpaid final wages?</h3>
    <p>Use the employment-standards office for the province or territory, or the Labour Program for a federally regulated job. Time limits are on those pages. A lawyer is the route for a common-law claim above the statutory floor.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ON}">Ontario: payment of wages</a>, reviewed December 19, 2026</li>
        <li><a href="${BC}">British Columbia: quitting or getting fired</a>, reviewed December 19, 2026</li>
        <li><a href="${AB}">Alberta: termination and lay-off</a>, reviewed December 19, 2026</li>
        <li><a href="${FED}">Labour Program: pay, deductions and wage recovery</a>, reviewed December 19, 2026</li>
        <li><a href="${FEDV}">Labour Program: vacations and general holidays</a>, reviewed December 19, 2026</li>
        <li><a href="${ROE}">Service Canada: how to complete the Record of Employment</a>, reviewed December 19, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/termination-pay-notice-canada/">Termination notice and pay</a></li>
        <li><a href="/blog/vacation-pay-canada/">Vacation pay still owing when the job ends</a></li>
        <li><a href="/blog/record-of-employment-roe-canada/">Record of employment deadlines and reason codes</a></li>
        <li><a href="/blog/overtime-pay-rules-canada/">Overtime that can still be unpaid on the last cheque</a></li>
        <li><a href="/blog/wrongful-dismissal-vs-termination-without-cause-canada/">Wrongful dismissal versus termination without cause</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The last cheque closes the old job. It does not set the next wage.</strong></p>
        <p>The Canadian Raise Guide covers how to price the next offer after the final statement is in hand.</p>
        <a href="/ebooks/raise-guide/" class="cta-button">Get the 2026 Raise Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/termination-pay-notice-canada/">Termination notice and pay</a> &middot; <a href="/blog/vacation-pay-canada/">Vacation pay</a> &middot; <a href="/blog/record-of-employment-roe-canada/">Record of employment</a> &middot; <a href="/blog/temporary-layoff-rules-canada/">Temporary layoffs</a></p>

    ${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const finalPaychequeRulesCanadaPost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'career-employment-rights',
  slug: 'final-paycheque-rules-canada',
  title: 'Final Paycheque Rules in Canada: Deadlines, Vacation Pay and ROEs',
  excerpt:
    'Ontario pays final wages by the later of 7 days or the next pay day. British Columbia uses 48 hours if the employer ends the job, and 6 days if you quit. Vacation pay and the ROE have their own clocks.',
  content,
});
