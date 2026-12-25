import { batchFooter, batchPost } from './types';

const D = '2026-12-25';
const HUB = '/category/retirement/pensions-lira/';
const OSFI = 'https://www.osfi-bsif.gc.ca/en/supervision/pensions/understanding-your-pension-plan/pension-members-guide';
const FSRA = 'https://www.fsrao.ca/joint-and-survivor-pension-or-annuity-entitlement-waiver-and-cancellation';
const FSRA_PDF = 'https://www.fsrao.ca/media/9331/download';
const CV = 'https://www.fsrao.ca/consumers/pensions/member-guide-you-terminated-employment-what-commuted-value';
const LEAVE = 'https://www.fsrao.ca/consumers/pensions/events-may-affect-your-pension';

const disclaimer = `General education, not pension, legal, or estate advice. Federal joint-and-survivor rules and pre-retirement death-benefit timelines come from OSFI's Pension Members' Guide, read December 25, 2026. Ontario's 60 percent survivor minimum and waiver timing come from FSRA guidance, read the same day. Other provinces can set a different survivor percentage. Confirm the plan text, the spouse's status, and any waiver before a pension starts.`;

const content = `<div class="container">

    <div class="hook">
        A workplace pension can stop, shrink, or continue after a death. <span class="highlight">A joint and survivor pension is the form that keeps a lifetime payment going to a surviving spouse.</span> Pension choices sit in the <a href="${HUB}">pensions and LIRAs hub</a>.
    </div>

    <p>A workplace survivor pension in Canada is the benefit a spouse may receive after the member dies. OSFI says a federal pension must use the joint and survivor form unless the spouse waives it. The survivor minimum is at least 60 percent. Ontario uses the same 60 percent floor.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${OSFI}">OSFI</a> says a federal joint and survivor pension lets the surviving spouse or common-law partner receive a lifetime pension of at least 60 percent after the member's death.</li>
            <li>The member's own pension may be reduced from the normal amount because payments can continue for two lives.</li>
            <li>A waiver must be in writing. OSFI says both people should consider independent legal advice before waiving.</li>
            <li>If a federal member dies before retirement, OSFI says the survivor is entitled to the value of the benefit as a locked-in death benefit.</li>
            <li><a href="${FSRA_PDF}">FSRA</a> says an Ontario survivor pension cannot be less than 60 percent of the pension in pay, and a waiver must be delivered within the 12 months before payments start.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: OSFI's federal 60 percent joint-and-survivor rule set beside FSRA's Ontario 60 percent minimum and 12-month waiver window, with OSFI's own illustration of a $1,000 single-life pension compared with an $850 joint pension and a $510 survivor pension.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#joint">What is a joint and survivor pension?</a></li>
            <li><a href="#waiver">How does a waiver work?</a></li>
            <li><a href="#death">What if death happens before retirement?</a></li>
            <li><a href="#transfer">What if the pension was already transferred out?</a></li>
            <li><a href="#example">OSFI's payment illustration</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="joint">What is a joint and survivor workplace pension?</h2>
    <p>It is a pension that continues, at a reduced rate, for the life of the surviving spouse or common-law partner. <a href="${OSFI}">OSFI</a> says that if you have a spouse or common-law partner when you retire, the pension must be paid in that form unless the spouse or partner waives the right. The survivor receives a lifetime pension of at least 60 percent of the member's pension after the member's death.</p>
    <p>OSFI says the amount payable to the member at retirement may be reduced from the normal amount, because payments may continue through both lifetimes. A higher starting pension and a survivor pension are a trade. The plan's statement should show both forms.</p>
    <p>OSFI says that after retirement, if the member dies first, the spouse or common-law partner continues to receive the joint and survivor payments even if that person remarries. If the spouse or partner dies first and the member remarries, the subsequent spouse is not entitled to the 60 percent survivor pension. The person who was the spouse or partner at retirement is the person the rule protects.</p>
    <p>FSRA says Ontario's joint and survivor form is the only form that gives both the retired member and the surviving spouse a lifetime pension. For pensions starting on or after January 1, 1988, the joint and survivor form is automatic if the member has a spouse who is not living separate and apart, unless both waive it before the first instalment.</p>

    <div class="table-wrapper">
        <table>
            <caption>Survivor-pension rules from OSFI and FSRA, reviewed December 25, 2026</caption>
            <thead>
                <tr><th>Point</th><th>Federal plans, OSFI</th><th>Ontario plans, FSRA</th></tr>
            </thead>
            <tbody>
                <tr><td>Default form at retirement</td><td>Joint and survivor, unless waived</td><td>Joint and survivor, unless waived, for pensions starting on or after January 1, 1988</td></tr>
                <tr class="highlight-row"><td>Survivor minimum</td><td>At least 60 percent</td><td>Not less than 60 percent of the pension in pay</td></tr>
                <tr><td>Waiver</td><td>Written waiver to the administrator</td><td>Waiver delivered within the 12 months before payments start</td></tr>
                <tr><td>Remarriage of the survivor</td><td>Survivor payments continue</td><td>The spouse at the first instalment keeps the right, on FSRA's guidance</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table compares two regulators. It is not a national rule for every province. If the plan is registered elsewhere, ask that regulator or the administrator for the survivor percentage and the waiver window.</p>

    <h2 id="waiver">Can a spouse waive the survivor pension?</h2>
    <p>Yes, if the waiver meets the statute. OSFI says the member and the spouse or common-law partner can waive the joint and survivor benefit by giving a written waiver with specified information to the administrator. OSFI says both people should consider independent legal advice about their rights and the effect of the waiver before deciding.</p>
    <p>FSRA says an Ontario waiver must be delivered to the administrator or insurer within the 12 months before the pension or annuity starts. A waiver signed years earlier, outside that window, is not the waiver FSRA describes. FSRA also says the spouse who qualified on the date of the first instalment keeps the survivor right even if the relationship later breaks down, subject to the waiver and separation rules in the guidance.</p>
    <p>Waiving can raise the member's starting pension and leave the survivor with no lifetime pension from that plan. OSFI's illustration, below, shows that trade. A guarantee period is a different option: it can continue payments for a set number of years, not for the survivor's life.</p>
    <p>CPP survivor benefits are a separate federal program, covered in the <a href="/blog/cpp-survivor-benefit-canada/">CPP survivor benefit guide</a>. A workplace survivor pension is a plan benefit. One does not replace the other.</p>

    <h2 id="death">What happens if the member dies before retirement?</h2>
    <p>OSFI says that if a federal member dies before retirement, the member is deemed to have terminated employment, and the survivor is entitled to the value of the benefits the member would have had that day. The survivor is the common-law partner at death or, if there is none, the spouse at death. A prior spousal waiver does not remove this pre-retirement death benefit.</p>
    <p>OSFI says the value is payable as a locked-in death benefit to the survivor. Depending on early-retirement eligibility and the plan terms, the survivor may transfer the benefit or leave it in the plan as an immediate or deferred pension. If there is no survivor, the value goes to the designated beneficiary or, if none, to the estate. Death benefits payable to anyone other than the spouse or common-law partner are not locked in.</p>
    <p>OSFI says that within 30 days after being informed of the death, the administrator must give the survivor, beneficiary, or executor a written statement of the death benefits and the payment options. If eligible, the survivor may choose a transfer option within 60 days after receiving the statement. If the survivor does not choose within 60 days, the administrator can pay the death benefit as a pension.</p>
    <p>Those 30-day and 60-day clocks match the federal leaving-job clocks, but the event is death, not resignation. The <a href="/blog/employer-pension-leaving-job-options-canada/">leaving-a-job guide</a> covers the employment version.</p>

    <h2 id="transfer">What happens to survivor rights if the pension is transferred out?</h2>
    <p>FSRA says that if a member transfers the commuted value out of a defined-benefit plan, the member gives up the monthly pension and other plan benefits, including survivor benefits. The decision is irreversible. A LIRA or LIF does not automatically recreate the plan's joint and survivor pension.</p>
    <p>OSFI says that if a departing federal member uses the pension credit to buy an annuity, the annuity must provide at least a 60 percent joint and survivor pension unless the spouse or partner waives that right. An annuity purchase is not a way to drop the survivor form without a waiver.</p>
    <p>If locked-in money stays in a LIRA or LIF, the survivor rules are the rules of that account and the pension statute, not the old plan's pension formula. Ask the carrier what happens at death before you treat a transfer as neutral for a spouse. The <a href="/blog/lira-vs-lif-canada/">LIRA versus LIF guide</a> covers the account types.</p>
    <p>FSRA's leaving-job page says that once the commuted value is paid or transferred out, the member has no further entitlement to pension benefits from the plan. That includes the survivor features that belonged to the plan pension.</p>

    <h2 id="example">What does OSFI's payment illustration show?</h2>
    <p>OSFI gives a labelled illustration for a member named Jack. The figures are OSFI's example, not a quote for any reader.</p>

    <div class="example-box">
        <strong>Example: OSFI's joint and survivor illustration</strong>
        <div class="example-calculation">
            <div class="line"><span>Single life pension, spouse waives</span><span>$1,000 per month</span></div>
            <div class="line"><span>Joint and survivor pension to Jack</span><span>$850 per month</span></div>
            <div class="line total"><span>Survivor pension, 60 percent of $850</span><span>$510 per month</span></div>
        </div>
        <p>OSFI's illustration. The joint pension is lower than the single-life pension because it can continue for two lives. After Jack's death, the spouse receives $510 until she dies. If the spouse waives, the single-life pension stops at Jack's death. OSFI also illustrates a 10-year guarantee at $930 per month, which pays only for the rest of the guarantee if death occurs inside 10 years.</p>
    </div>

    <div class="example-box">
        <strong>Script: questions before a pension starts</strong>
        <p>"What is the normal pension, the joint and survivor pension, and the survivor percentage? Who is treated as my spouse or common-law partner under this plan? What waiver form is required, and what is the deadline? If I die before retirement, what does my survivor receive, and what is the election deadline? If I transfer the commuted value, which survivor benefits end?"</p>
    </div>

    <ul class="checklist">
        <li>Ask for the single-life and joint-and-survivor amounts in writing.</li>
        <li>Confirm the survivor percentage. Federal and Ontario minimums reviewed here are 60 percent.</li>
        <li>Do not sign a waiver without reading what the survivor loses.</li>
        <li>Check the waiver deadline. Ontario's window is the 12 months before payments start.</li>
        <li>If death occurs before retirement, diary the 30-day statement and the 60-day election on a federal plan.</li>
        <li>Before a commuted-value transfer, ask which survivor benefits end.</li>
        <li>Keep workplace survivor benefits separate from CPP survivor benefits.</li>
    </ul>

    <div class="warning-box">
        <strong>Watch out:</strong> A higher single-life pension can look better on the retirement statement and leave a surviving spouse with no lifetime workplace pension. The waiver is a legal document, not a preference box.
    </div>

    <div class="tip-box">
        <strong>Pro tip:</strong> Ask the administrator to show the survivor's monthly amount, not only the member's starting amount. The 60 percent figure is applied to the pension in pay, which may already be reduced.
    </div>

    <h2>When should you get professional help?</h2>
    <p>The plan administrator can show the pension forms. A lawyer can explain a waiver. A tax professional can explain how survivor payments are taxed. This page does not recommend waiving or keeping the joint form. Provincial plans outside Ontario were not each opened for this comparison.</p>
    <p>Ask for the survivor amount in dollars, the waiver deadline, and the name of the person the plan treats as the spouse. Those three answers decide whether the pension continues after a death. Keep a copy of the signed election with the retirement statement, because the form chosen at the start is the form that governs later payments. If the statement shows only the member's pension, ask the administrator to add the survivor's monthly amount before anyone signs. A missing survivor figure is a reason to pause, not a reason to assume the default form was applied.</p>

    <h2>Frequently asked questions</h2>
    <h3>What is the federal survivor pension minimum?</h3>
    <p>OSFI says the joint and survivor form provides a lifetime pension of at least 60 percent to the surviving spouse or common-law partner.</p>
    <h3>Is Ontario's survivor minimum also 60 percent?</h3>
    <p>FSRA says the Ontario survivor pension cannot be less than 60 percent of the pension or annuity in pay immediately before death. Bridge benefits may be excluded from that calculation.</p>
    <h3>Can the survivor pension be waived?</h3>
    <p>Yes, with a valid written waiver. OSFI recommends considering independent legal advice first. FSRA says an Ontario waiver must be delivered within the 12 months before payments start.</p>
    <h3>Does the survivor pension stop if the survivor remarries?</h3>
    <p>OSFI says federal joint and survivor payments continue even if the survivor remarries.</p>
    <h3>What does a federal survivor receive if death occurs before retirement?</h3>
    <p>OSFI says the survivor is entitled to the value of the member's benefit as a locked-in death benefit, with transfer or pension options depending on the plan.</p>
    <h3>How long does a federal administrator have to send a death-benefit statement?</h3>
    <p>OSFI says within 30 days after being informed of the death. An eligible survivor then has 60 days to choose a transfer option.</p>
    <h3>Does transferring the commuted value keep the plan's survivor pension?</h3>
    <p>FSRA says no. Transferring the commuted value gives up the monthly pension and other plan benefits, including survivor benefits.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OSFI}">OSFI: Pension Members' Guide, joint and survivor pensions and death benefits</a>, reviewed December 25, 2026</li>
        <li><a href="${FSRA}">FSRA: joint and survivor pension guidance page</a>, reviewed December 25, 2026</li>
        <li><a href="${FSRA_PDF}">FSRA: joint and survivor pension or annuity guidance document</a>, reviewed December 25, 2026</li>
        <li><a href="${CV}">FSRA: commuted value member guide</a>, reviewed December 25, 2026</li>
        <li><a href="${LEAVE}">FSRA: events that may affect your pension</a>, reviewed December 25, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/employer-pension-leaving-job-options-canada/">Leaving a job with a pension</a></li>
        <li><a href="/blog/pension-vesting-locked-in-canada/">Vesting and locking-in</a></li>
        <li><a href="/blog/lira-vs-lif-canada/">LIRA versus LIF</a></li>
        <li><a href="/blog/lira-vs-rrsp-canada/">LIRA versus RRSP</a></li>
        <li><a href="/blog/commuted-value-pension-canada/">Commuted value</a></li>
        <li><a href="/blog/cpp-survivor-benefit-canada/">CPP survivor benefits</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The survivor form is chosen before the first payment. The tax on that payment comes later.</strong></p>
        <p>The Canadian Retirement Guide covers workplace pensions, survivor income, and retirement withdrawals. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">Get the Retirement Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const workplaceSurvivorPensionCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'pensions-lira',
  slug: 'workplace-survivor-pension-canada',
  title: 'Workplace Survivor Pension in Canada: The 60% Rule',
  excerpt:
    'A workplace joint and survivor pension continues for a spouse. OSFI and FSRA both set a 60 percent minimum, and a waiver has to meet the plan\'s deadline.',
  content,
});
