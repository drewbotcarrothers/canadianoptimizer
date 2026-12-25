import { batchFooter, batchPost } from './types';

const D = '2026-12-25';
const HUB = '/category/retirement/pensions-lira/';
const OSFI = 'https://www.osfi-bsif.gc.ca/en/supervision/pensions/understanding-your-pension-plan/pension-members-guide';
const FSRA = 'https://www.fsrao.ca/consumers/pensions/events-may-affect-your-pension';
const CV = 'https://www.fsrao.ca/consumers/pensions/member-guide-you-terminated-employment-what-commuted-value';
const T4040 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4040/rrsps-other-registered-plans-retirement.html';

const disclaimer = `General education, not pension, tax, or legal advice. Federal leaving-job timelines and transfer options come from OSFI's Pension Members' Guide, read December 25, 2026. Ontario timelines, the 50 percent cost rule, and multi-employer rules come from FSRA pages read the same day. Other provinces can differ. The termination statement from the plan administrator is the document that lists your options and deadlines.`;

const content = `<div class="container">

    <div class="hook">
        The last paycheque is not the pension decision. <span class="highlight">When employment ends, the plan usually offers a deferred pension or a transfer, and the statement comes with a deadline.</span> Those choices sit in the <a href="${HUB}">pensions and LIRAs hub</a>.
    </div>

    <p>Leaving a job with an employer pension in Canada usually means a deferred pension or a transfer. OSFI says a federal plan must send a termination statement within 30 days, and the member then has 60 days to elect. If no transfer is chosen, the benefit stays as a deferred pension.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${OSFI}">OSFI</a> says that within 30 days of ceasing membership, the administrator must give the member and the spouse or common-law partner a termination statement.</li>
            <li>The member then has 60 days to say which option, if any, is chosen.</li>
            <li>Before eligibility for early retirement, the administrator must offer a deferred pension and must also offer a transfer of the pension benefit credit.</li>
            <li>Transfer options OSFI lists are another pension plan willing to accept the funds, a locked-in RRSP, LIF, or restricted LIF, or an immediate or deferred life annuity.</li>
            <li><a href="${FSRA}">FSRA</a> says that in Ontario the written statement is also due within 30 days of the end of employment, and that transferring the commuted value ends further entitlement to benefits from that plan.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: OSFI's 30-day statement and 60-day election set beside FSRA's Ontario options, including the 50 percent cost rule and the 24-month multi-employer membership rule, so the deadline is read from the right regulator.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#statement">What arrives after you leave?</a></li>
            <li><a href="#deferred">What is a deferred pension?</a></li>
            <li><a href="#transfer">Where can the pension value go?</a></li>
            <li><a href="#newplan">Can a new employer plan take it?</a></li>
            <li><a href="#ontario">What does Ontario add?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="statement">What statement should you receive after leaving?</h2>
    <p>For a federally regulated plan, <a href="${OSFI}">OSFI</a> says that within 30 days of ceasing membership, such as termination of employment, the administrator must give you and your spouse or common-law partner a termination statement. The statement contains specific information about entitlements, including the transfer options.</p>
    <p>You then have 60 days to let the administrator know which option, if any, you have chosen. After you provide the necessary documents, the administrator processes the benefit according to that option. The 60 days run from the statement, not from the last day of work. Read the date on the statement.</p>
    <p>FSRA says that in Ontario, within 30 days of the end of employment, you must receive a written statement that includes the benefits payable, the options, the deadlines, and information about any refund plus interest. Ontario's deadline language is similar to the federal 30-day statement rule. The option list can still differ.</p>
    <p>If the statement does not arrive, ask the administrator in writing. Do not assume silence means the pension disappeared. Vested benefits are a legal entitlement. The <a href="/blog/pension-vesting-locked-in-canada/">vesting and locking-in guide</a> covers when those benefits belong to you.</p>

    <h2 id="deferred">What is a deferred pension?</h2>
    <p>A deferred pension is a pension payable later, usually at retirement, based on the benefit you already earned. OSFI says that if you leave before you are eligible for early retirement, which is age 55 in many pension plans, the administrator must offer a deferred pension. The administrator must also offer a transfer of the pension benefit credit instead.</p>
    <p>If you do not choose a transfer option, OSFI says the accrued benefits remain in the plan and will eventually provide a retirement pension. You are deemed to have opted for a deferred pension. Doing nothing is a choice. It keeps the plan promise, including any survivor features the plan provides, and it leaves the money under the plan's administration.</p>
    <p>After eligibility for early retirement, OSFI says you can transfer only if the plan permits it. Otherwise you are entitled to a deferred pension or an immediate pension from the plan. FSRA says that if you are eligible for early retirement, you may be able to transfer the commuted value only if the plan allows it or the plan is being wound up.</p>
    <p>A deferred defined-benefit pension keeps the formula. A defined-contribution balance left in the plan keeps the account value, subject to the plan's rules. The comparison of those two designs is the <a href="/blog/db-vs-dc-pensions-canada/">DB versus DC guide</a>.</p>

    <h2 id="transfer">Where can the pension value be transferred?</h2>
    <p>OSFI says the pension benefit credit can be transferred to another pension plan willing to accept the funds, transferred to a locked-in RRSP, LIF, or restricted LIF, or used to purchase an immediate or deferred life annuity. In a defined-contribution plan, the credit is the value of the individual account. In a defined-benefit plan, it is the commuted value.</p>
    <p>FSRA describes the commuted value as the lump-sum present value of the future pension. The <a href="/blog/commuted-value-pension-canada/">commuted value guide</a> covers that decision. FSRA says that if you transfer the commuted value, you give up the monthly pension and other plan benefits, including survivor benefits, and the decision is irreversible.</p>
    <p>CRA says the Income Tax Act limits how much can be transferred on a tax-deferred basis from a defined-benefit provision. OSFI says money exceeding that limit may be paid in cash. FSRA says the excess is paid in cash, subject to withholding, and included in income, and that you may be able to move it to a non-locked-in RRSP if you have room. The statement should show the transferable amount and the excess. This page does not reprint the tax formula.</p>
    <p>Locked-in money transferred to a LIRA stays locked. CRA says you cannot withdraw funds from a locked-in RRSP. The <a href="/blog/lira-vs-rrsp-canada/">LIRA versus RRSP guide</a> covers that difference. Unlocking, if available, is a later step under the pension law that applies.</p>
    <p>OSFI says that if a defined-benefit plan's solvency ratio is less than 1, the plan may not transfer the full credit when employment ends. The employer must normally transfer the balance, plus interest, within five years of the initial transfer. FSRA describes a similar two-step Ontario transfer, with the remainder paid within five years of the first transfer.</p>

    <div class="table-wrapper">
        <table>
            <caption>Leaving-job options named by OSFI and FSRA, reviewed December 25, 2026</caption>
            <thead>
                <tr><th>Option</th><th>What you keep</th><th>What you give up</th></tr>
            </thead>
            <tbody>
                <tr><td>Deferred pension</td><td>The plan promise, paid later</td><td>Control of the investments, and the chance to move the money now</td></tr>
                <tr><td>LIRA or locked-in RRSP</td><td>A locked-in account you direct</td><td>The plan's lifetime pension and, on a commuted-value transfer, other plan benefits</td></tr>
                <tr><td>New employer's plan</td><td>Pension membership, if the new plan accepts the transfer</td><td>The old plan's terms, unless the new plan grants equivalent credit</td></tr>
                <tr class="highlight-row"><td>Life annuity</td><td>A purchased income stream</td><td>Flexibility. OSFI says the credit may not buy the same pension the plan would pay</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is a comparison of destinations. It is not a ranking. The right destination depends on the statement, the plan type, and whether you value the lifetime promise.</p>

    <h2 id="newplan">Can you transfer to a new employer's pension plan?</h2>
    <p>Sometimes. OSFI says a transfer to another pension plan is available if that plan is willing to accept the funds. FSRA says the new employer must have a pension plan that allows such transfers. Ask the new administrator how the transferred amount will be treated. FSRA says to keep the records that show that treatment.</p>
    <p>A transfer into a new defined-benefit plan may buy credited service, or it may buy a different benefit. Those are plan terms. Do not assume year-for-year credit. A transfer into a defined-contribution plan usually adds to an account balance. Get the new plan's written explanation before you elect the transfer.</p>
    <p>If the new employer has no pension plan, the usual locked-in destination is a LIRA or locked-in RRSP, if a transfer is allowed. A regular RRSP is not the default home for locked-in pension money. CRA says locked-in funds have to stay in the plan or move to another locked-in RRSP, unless an exception applies.</p>

    <h2 id="ontario">What extra rules does Ontario publish?</h2>
    <p>FSRA lists leaving-job options that include a full pension at the normal retirement date, a reduced pension at an early retirement date, a transfer of the commuted value, and a refund of certain contributions.</p>
    <p>FSRA's 50 percent cost rule says you are entitled to a refund of a portion of your contributions, plus interest, if you belong to a contributory defined-benefit plan and the value of contributions made after December 31, 1986, plus interest, is more than 50 percent of the commuted value of the pension accumulated after that date. Additional voluntary contributions can be refunded, paid as a taxable lump sum, or transferred to an RRSP or RRIF.</p>
    <p>FSRA also says that if the annual defined-benefit pension is not more than 4 percent of the year's maximum pensionable earnings, or the commuted value is less than 20 percent of that year's maximum, you may be entitled or required to take the commuted value in cash or transfer it to an RRSP or RRIF. The year's maximum changes annually. Use the figure for the year membership ends, from the statement, rather than a remembered dollar.</p>
    <p>Multi-employer plans have a separate clock. FSRA says membership does not end automatically when you leave the job. You apply to cancel membership 24 months after contributions stop, or any shorter period the plan sets. You cannot transfer the pension value until the date of that application. FSRA's example uses a December 1, 2018 leaving date and a December 1, 2020 application date.</p>

    <div class="example-box">
        <strong>Example: a federal timeline, labelled from OSFI's rules</strong>
        <div class="example-calculation">
            <div class="line"><span>Termination statement due</span><span>Within 30 days</span></div>
            <div class="line"><span>Election window after the statement</span><span>60 days</span></div>
            <div class="line total"><span>If no transfer is elected</span><span>Deferred pension</span></div>
        </div>
        <p>These are OSFI's federal timelines, not a promise that every provincial plan uses the same 60 days. Ontario's FSRA page requires the statement within 30 days and says the statement includes the deadlines. Read the deadline printed on your own statement.</p>
    </div>

    <div class="example-box">
        <strong>Script: questions for the plan administrator</strong>
        <p>"Please send the termination statement. What is the deadline to elect? Is a deferred pension available? What is the transferable amount, and is any excess payable in cash? Will the new employer's plan accept a transfer, and how will it credit the amount? If the plan is not fully funded, will the transfer be paid in two steps? Does a spouse need to consent?"</p>
    </div>

    <div class="step-section">
        <div class="step"><div class="step-number">1</div><div class="step-title">Wait for the statement, and chase it if it is late</div><p>Federal and Ontario rules both use a 30-day statement window.</p></div>
        <div class="step"><div class="step-number">2</div><div class="step-title">Read the deadline on the statement</div><p>OSFI gives 60 days after the federal statement. Do not assume that number if the plan is provincial.</p></div>
        <div class="step"><div class="step-number">3</div><div class="step-title">Compare the deferred pension with the transfer</div><p>A commuted-value transfer gives up plan benefits. Get the monthly pension and the lump sum on the same statement.</p></div>
        <div class="step"><div class="step-number">4</div><div class="step-title">Elect in writing</div><p>If you want a transfer, complete the required form. If you do nothing on a federal plan, OSFI says the benefit stays as a deferred pension.</p></div>
    </div>

    <ul class="checklist">
        <li>Confirm whether the plan is federally or provincially regulated.</li>
        <li>Diary the statement due date and the election deadline.</li>
        <li>Ask whether you are eligible for early retirement, because transfer rights can change.</li>
        <li>Compare the deferred pension with the transferable amount.</li>
        <li>Ask the new employer whether its plan accepts transfers.</li>
        <li>Keep locked-in money out of a regular RRSP unless the rules allow it.</li>
        <li>If the plan is a multi-employer plan, ask when membership can be cancelled.</li>
        <li>Ask whether a spouse must consent before a transfer.</li>
    </ul>

    <div class="warning-box">
        <strong>Watch out:</strong> Transferring a defined-benefit commuted value is irreversible, on FSRA's description. Missing the election deadline can also close a transfer option. Read the statement before the deadline, not after.
    </div>

    <div class="tip-box">
        <strong>Pro tip:</strong> Ask for the deferred pension amount and the commuted value on the same page. A lump sum is hard to compare with a monthly promise if the two figures arrive in different letters.
    </div>

    <h2>When should you get professional help?</h2>
    <p>The plan administrator must explain the options on the statement. A tax professional can explain the cash excess and any RRSP room. A pension lawyer or a planner can help compare a lifetime pension with a lump sum. This page does not elect an option for your file. Provincial plans other than Ontario were not each opened for this page. Ask that province's regulator or the administrator.</p>

    <h2>Frequently asked questions</h2>
    <h3>How long does a federal plan have to send a termination statement?</h3>
    <p>OSFI says within 30 days of ceasing membership. The member then has 60 days to choose an option.</p>
    <h3>What happens if I do not choose a transfer?</h3>
    <p>OSFI says the accrued benefits remain in the plan and will eventually provide a retirement pension. You are deemed to have chosen a deferred pension.</p>
    <h3>Can I move the pension to my new employer's plan?</h3>
    <p>Only if the new plan is willing to accept the funds. OSFI and FSRA both make acceptance a condition. Ask how the new plan will credit the transfer.</p>
    <h3>Can I put locked-in pension money in a regular RRSP?</h3>
    <p>Generally no. CRA says locked-in funds have to stay locked in or move to another locked-in RRSP, unless an exception applies. A cash excess above the tax transfer limit is a separate amount.</p>
    <h3>What is Ontario's 50 percent cost rule?</h3>
    <p>FSRA says a refund of part of the contributions, plus interest, can apply if you were required to contribute to a defined-benefit plan and those post-1986 contributions plus interest exceed 50 percent of the commuted value accumulated after that date.</p>
    <h3>Do multi-employer plans follow the same leaving date?</h3>
    <p>Not always. FSRA says Ontario multi-employer membership does not end automatically. You apply to cancel it 24 months after contributions stop, or sooner if the plan allows, and a transfer waits until that application.</p>
    <h3>Is a commuted-value transfer reversible?</h3>
    <p>FSRA says the decision to transfer the commuted value is irreversible. You cannot change your mind after the transfer is made.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OSFI}">OSFI: Pension Members' Guide, including portability when leaving employment</a>, reviewed December 25, 2026</li>
        <li><a href="${FSRA}">FSRA: events that may affect your pension, including leaving a job</a>, reviewed December 25, 2026</li>
        <li><a href="${CV}">FSRA: commuted value member guide</a>, reviewed December 25, 2026</li>
        <li><a href="${T4040}">CRA Guide T4040: locked-in RRSPs</a>, reviewed December 25, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/lira-vs-rrsp-canada/">LIRA versus RRSP</a></li>
        <li><a href="/blog/lira-vs-lif-canada/">LIRA versus LIF</a></li>
        <li><a href="/blog/pension-vesting-locked-in-canada/">Vesting and locking-in</a></li>
        <li><a href="/blog/workplace-survivor-pension-canada/">Workplace survivor pensions</a></li>
        <li><a href="/blog/commuted-value-pension-canada/">Commuted value</a></li>
        <li><a href="/blog/db-vs-dc-pensions-canada/">Defined benefit versus defined contribution</a></li>
        <li><a href="/blog/lira-unlocking-by-province/">LIRA unlocking by province</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The election deadline is on the statement. The tax on any cash excess is on the return.</strong></p>
        <p>The Canadian Retirement Guide covers workplace pensions, locked-in accounts, and retirement income. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">Get the Retirement Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const employerPensionLeavingJobOptionsCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'pensions-lira',
  slug: 'employer-pension-leaving-job-options-canada',
  title: 'Leaving a Job With a Pension in Canada: Your Options',
  excerpt:
    'Leaving a job with a pension usually means a deferred pension or a transfer. A federal plan sends a statement within 30 days, then you have 60 days.',
  content,
});
