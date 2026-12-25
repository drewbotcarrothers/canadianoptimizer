import { batchFooter, batchPost } from './types';

const D = '2026-12-25';
const HUB = '/category/retirement/pensions-lira/';
const OSFI = 'https://www.osfi-bsif.gc.ca/en/supervision/pensions/understanding-your-pension-plan/pension-members-guide';
const UNLOCK = 'https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/unlocking-funds-pension-plan-or-locked-retirement-savings-plan';
const FSRA = 'https://www.fsrao.ca/consumers/pensions/events-may-affect-your-pension';
const T4040 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4040/rrsps-other-registered-plans-retirement.html';

const disclaimer = `General education, not pension or legal advice. Federal vesting, the two-year locking-in rule, and the small-benefit test come from OSFI pages read December 25, 2026. OSFI states the 2026 YMPE as $74,600, so 20 percent is $14,920. Ontario small-amount rules come from FSRA's leaving-job page, read the same day. Other provinces can vest or lock in on different clocks. Confirm the plan text and the regulator that governs the plan.`;

const content = `<div class="container">

    <div class="hook">
        Joining a pension plan and being free to cash it out are different events. <span class="highlight">On a federal plan, benefits vest immediately, and they lock in after two years of continuous membership.</span> Pension choices sit in the <a href="${HUB}">pensions and LIRAs hub</a>.
    </div>

    <p>Pension vesting in Canada means the benefit belongs to you when you leave the plan. OSFI says that on a federally regulated plan, benefits vest immediately when you become a member. Locking-in is a separate rule: OSFI says federal benefits must be locked in after two years of continuous membership, although a plan may use a shorter period. Locked-in money is generally for retirement income, not a cash refund.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${OSFI}">OSFI</a> says pension benefits are immediately vested when you become a member of a federal plan. You are entitled to the accrued benefit when you cease membership.</li>
            <li>In a defined-contribution plan, that entitlement includes employer contributions plus interest, and your own contributions plus interest.</li>
            <li>In a defined-benefit plan, the entitlement is the benefit accrued under the plan formula.</li>
            <li>OSFI says federal benefits must be locked in after two years of continuous membership. Some plans lock in sooner.</li>
            <li>OSFI says a federal small benefit may be paid out if its value is less than 20 percent of the YMPE in the year membership ends. For 2026, the YMPE is $74,600.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: OSFI's immediate-vesting rule set beside the separate two-year federal locking-in rule, with the 2026 small-benefit test of 20 percent of the $74,600 YMPE, and FSRA's Ontario small-amount tests kept as a provincial comparison.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#vest">What does vesting mean?</a></li>
            <li><a href="#lock">What does locking-in mean?</a></li>
            <li><a href="#small">When can a small benefit be paid out?</a></li>
            <li><a href="#leave">What happens if you leave before locking-in?</a></li>
            <li><a href="#ontario">How does Ontario describe small amounts?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="vest">What does vesting mean for a workplace pension?</h2>
    <p>Vesting means you have a right to the benefit you have earned. <a href="${OSFI}">OSFI</a> says that upon becoming a member of a federal plan, pension benefits are immediately vested. You are entitled to receive the accrued pension benefits when you cease to be a member.</p>
    <p>The form of the entitlement depends on the plan type. OSFI says a defined-contribution member is entitled to employer contributions plus interest, and to their own contributions, if any, plus interest. A defined-benefit member is entitled to the benefit accrued according to the formula in the plan text.</p>
    <p>Immediate vesting is not the same as immediate cash. A vested benefit can still be locked in. Vesting answers "is this benefit mine?" Locking-in answers "can I take it as cash?" The <a href="/blog/employer-pension-leaving-job-options-canada/">leaving-a-job guide</a> covers the election after the benefit is yours.</p>
    <p>Provincial plans can use different vesting clocks. This page states the federal rule from OSFI. If the plan is registered in a province, ask the administrator for that plan's vesting rule rather than assuming the federal rule applies.</p>

    <h2 id="lock">What does locking-in mean?</h2>
    <p>Locking-in means the money is generally reserved for retirement income. OSFI says that under the federal Pension Benefits Standards Act, money payable to a member can generally be used only to provide retirement income, even if the member leaves the plan. Benefits are required to be locked in after two years of continuous membership. Some plans have a shorter locking-in period.</p>
    <p>CRA describes the result after a transfer. <a href="${T4040}">Guide T4040</a> says you cannot withdraw funds from a locked-in RRSP. The money stays in the plan or moves to another locked-in RRSP to provide retirement income. The <a href="/blog/lira-vs-rrsp-canada/">LIRA versus RRSP guide</a> covers that account.</p>
    <p>OSFI lists limited ways to unlock federal pension money while it is still in the plan: a small benefit, shortened life expectancy, and non-residency after at least two consecutive calendar years, if you are no longer employed by the sponsoring employer. A person is considered a resident of Canada for a calendar year if they stayed in Canada for 183 days or more. The plan administrator may permit the unlock. The unlocking page says the administrator is not required to release plan funds in every case.</p>
    <p>After the money has moved to a locked-in account, OSFI lists further federal unlocking options, including financial hardship, a one-time 50 percent unlock from a restricted LIF at age 55, and a small-balance unlock at age 55. Those later options are the <a href="/blog/lira-unlocking-by-province/">unlocking guide</a>. Vesting and the first lock are the earlier events.</p>

    <div class="table-wrapper">
        <table>
            <caption>Vesting and locking-in on a federal plan, from OSFI, reviewed December 25, 2026</caption>
            <thead>
                <tr><th>Rule</th><th>When OSFI says it applies</th><th>What it decides</th></tr>
            </thead>
            <tbody>
                <tr><td>Vesting</td><td>Immediately on becoming a member</td><td>The accrued benefit belongs to you when membership ends</td></tr>
                <tr class="highlight-row"><td>Locking-in</td><td>After two years of continuous membership, or sooner if the plan says so</td><td>The benefit is generally reserved for retirement income</td></tr>
                <tr><td>Small-benefit unlock from the plan</td><td>Value less than 20 percent of the YMPE when membership ends</td><td>The administrator can choose to pay a lump sum</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table separates three federal rules. A benefit can be vested and not yet locked in. A benefit can be vested and locked in. A small locked-in benefit can still be payable if the small-benefit test is met and the plan permits it.</p>

    <h2 id="small">When can a small pension benefit be paid out?</h2>
    <p>OSFI says that if you have ceased membership and the value of the pension benefit is less than 20 percent of the YMPE for the calendar year membership ceased, the plan administrator can choose to pay the amount in a lump sum. The money may be paid in cash or transferred to an RRSP or RRIF, subject to tax rules. The terminating member receives a termination statement. No prescribed unlocking form is required for this plan-level option.</p>
    <p><a href="${UNLOCK}">OSFI</a> states that the YMPE for 2026 is $74,600. Twenty percent of $74,600 is $14,920. That dollar is derived from OSFI's YMPE and the 20 percent test. It is the 2026 federal small-benefit threshold, not a provincial threshold.</p>
    <p>The administrator can choose to pay the small benefit. OSFI's wording is that the administrator can choose to pay it out. Ask whether your plan uses that option. A small balance is not automatically cash.</p>
    <p>A different federal test applies later, after money is in locked-in accounts. At age 55, OSFI says small-account unlocking can apply if all federal locked-in holdings are less than or equal to 50 percent of the YMPE, which is $37,300 for 2026. That is not the same test as the 20 percent plan-level test.</p>

    <div class="example-box">
        <strong>Example: the 2026 federal small-benefit threshold</strong>
        <div class="example-calculation">
            <div class="line"><span>2026 YMPE, OSFI</span><span>$74,600</span></div>
            <div class="line"><span>Small-benefit test</span><span>20%</span></div>
            <div class="line total"><span>20% of $74,600</span><span>$14,920</span></div>
        </div>
        <p>The $14,920 figure is 20 percent of the 2026 YMPE OSFI published. It is a threshold for the federal plan-level small-benefit rule, not a statement that every benefit under $14,920 will be paid in cash. The administrator can choose, and the plan text matters.</p>
    </div>

    <h2 id="leave">What if you leave before the benefit locks in?</h2>
    <p>If federal membership ends before the locking-in period is complete, the benefit may not yet be locked in. OSFI's two-year rule is the federal clock, unless the plan locks in sooner. Ask the administrator whether your membership length has reached the plan's locking-in point.</p>
    <p>Even before locking-in, immediate vesting means the accrued benefit is yours. The payout form can differ from a locked-in transfer. Do not assume a short-service refund is available, and do not assume it is forbidden, until the administrator states the plan rule in writing.</p>
    <p>Once the benefit is locked in, a cash refund is the exception, not the default. The leaving-job statement should say whether the benefit is locked in and which transfer options apply. OSFI says that statement is due within 30 days of ceasing membership.</p>

    <h2 id="ontario">How does Ontario describe small amounts?</h2>
    <p><a href="${FSRA}">FSRA</a> says that when you leave an Ontario plan, if the annual defined-benefit pension is not more than 4 percent of the YMPE, or the commuted value is less than 20 percent of the YMPE, you may be entitled, or required, to receive the commuted value in cash or transfer it to an RRSP or RRIF.</p>
    <p>Ontario's test is not identical to the federal test. FSRA uses both a 4 percent annual-pension test and a 20 percent commuted-value test, and says the member may be entitled or required to take the small amount out. OSFI's federal page uses a 20 percent value test and says the administrator can choose to pay it. Use the rule for the jurisdiction that governs the plan.</p>
    <p>FSRA also describes Ontario's 50 percent cost rule for a refund of part of a member's own contributions. That refund is a different calculation from the small-amount cash-out. The leaving-job guide covers the Ontario options in the election sequence.</p>

    <div class="flowchart">
        <div class="flow-node decision">Has membership ended, and is the benefit vested?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">If it is not yet locked in, ask what payout the plan allows.</div>
            <div class="flow-node result">If it is locked in, ask whether a small-benefit rule still permits a cash-out.</div>
            <div class="flow-node result">If it is locked in and not small, expect a deferred pension or a locked-in transfer.</div>
        </div>
    </div>
    <p>The flowchart is the order of questions. The administrator's statement is the document that answers them for your plan.</p>

    <div class="example-box">
        <strong>Script: questions about vesting and locking-in</strong>
        <p>"Is my benefit vested? On what date did locking-in apply? Is the benefit below the small-benefit threshold for this plan's jurisdiction? Will the plan pay a small benefit in cash, or only transfer it? If I leave now, what statement will I receive, and by what date?"</p>
    </div>

    <ul class="checklist">
        <li>Confirm which regulator governs the plan.</li>
        <li>Ask whether the benefit is vested.</li>
        <li>Ask the plan's locking-in period, not only the federal two-year rule.</li>
        <li>Ask whether a small-benefit cash-out applies.</li>
        <li>Use the YMPE for the year membership ends.</li>
        <li>Do not treat vesting as permission to withdraw cash.</li>
        <li>Keep the termination statement with the plan booklet.</li>
    </ul>

    <div class="warning-box">
        <strong>Watch out:</strong> Immediate vesting does not mean immediate cash. And a federal two-year locking-in rule does not automatically describe a provincial plan. The plan text and the governing statute decide both clocks.
    </div>

    <div class="tip-box">
        <strong>Pro tip:</strong> Ask for the vesting date and the locking-in date as two separate dates. A single "you are eligible" sentence can hide the difference.
    </div>

    <h2>When should you get professional help?</h2>
    <p>The plan administrator can state the vesting date, the locking-in date, and the small-benefit result. The pension regulator can explain the statute. A lawyer is useful if a short-service refund is disputed. This page does not decide whether your benefit is locked in.</p>
    <p>Ask those questions before the last day of work if you can. A short membership can still produce a vested benefit, and the locking-in date decides whether that benefit can be paid as cash or must stay in a retirement vehicle. The administrator's written answer is the record to keep with the termination statement.</p>
    <p>If the plan booklet and the administrator disagree, ask which document controls and which regulator supervises the plan. A federal rule does not rewrite a provincial plan, and a provincial cash-out test does not rewrite a federal plan.</p>

    <h2>Frequently asked questions</h2>
    <h3>When does a federal pension benefit vest?</h3>
    <p>OSFI says benefits are immediately vested when you become a member. You are entitled to the accrued benefit when membership ends.</p>
    <h3>When does a federal pension benefit lock in?</h3>
    <p>OSFI says benefits must be locked in after two years of continuous membership. A plan may set a shorter period.</p>
    <h3>Does vesting mean I can take the pension in cash?</h3>
    <p>No. Vesting means the benefit is yours. Locking-in can still require that the money be used for retirement income.</p>
    <h3>What is the 2026 federal small-benefit threshold?</h3>
    <p>OSFI says the benefit must be less than 20 percent of the YMPE. The 2026 YMPE is $74,600, so 20 percent is $14,920. The administrator can choose to pay a qualifying small benefit.</p>
    <h3>Is Ontario's small-amount rule the same?</h3>
    <p>No. FSRA says a cash-out or RRSP transfer may be available or required if the annual pension is not more than 4 percent of the YMPE, or the commuted value is less than 20 percent of the YMPE.</p>
    <h3>Can a plan lock benefits in sooner than two years?</h3>
    <p>OSFI says some federal plans may have a shorter locking-in period. Ask for the plan rule.</p>
    <h3>Who confirms whether my benefit is locked in?</h3>
    <p>The plan administrator. The termination statement should describe the entitlement and the options. Ask if the statement is silent.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OSFI}">OSFI: Pension Members' Guide, vesting and locking-in</a>, reviewed December 25, 2026</li>
        <li><a href="${UNLOCK}">OSFI: unlocking funds, including the 2026 YMPE and small-benefit rule</a>, reviewed December 25, 2026</li>
        <li><a href="${FSRA}">FSRA: events that may affect your pension, including small amounts</a>, reviewed December 25, 2026</li>
        <li><a href="${T4040}">CRA Guide T4040: locked-in RRSPs</a>, reviewed December 25, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/employer-pension-leaving-job-options-canada/">Leaving a job with a pension</a></li>
        <li><a href="/blog/lira-vs-rrsp-canada/">LIRA versus RRSP</a></li>
        <li><a href="/blog/lira-vs-lif-canada/">LIRA versus LIF</a></li>
        <li><a href="/blog/workplace-survivor-pension-canada/">Workplace survivor pensions</a></li>
        <li><a href="/blog/lira-unlocking-by-province/">LIRA unlocking by province</a></li>
        <li><a href="/blog/db-vs-dc-pensions-canada/">Defined benefit versus defined contribution</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Vesting decides ownership. Locking-in decides access.</strong></p>
        <p>The Canadian Retirement Guide covers workplace pensions and locked-in accounts. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">Get the Retirement Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const pensionVestingLockedInCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'pensions-lira',
  slug: 'pension-vesting-locked-in-canada',
  title: 'Pension Vesting and Locking-In Rules in Canada',
  excerpt:
    'On a federal plan, pension benefits vest immediately and lock in after two years. OSFI\'s 2026 small-benefit test is 20 percent of the $74,600 YMPE.',
  content,
});
