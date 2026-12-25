import { batchFooter, batchPost } from './types';

const D = '2026-12-25';
const HUB = '/category/retirement/pensions-lira/';
const T4040 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4040/rrsps-other-registered-plans-retirement.html';
const LIMIT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/contributions-affect-your-rrsp-prpp-deduction-limit.html';
const WITHDRAW = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals/tax-rates-on-withdrawals.html';
const AGE71 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/rrsp-options-when-you-turn-71/options-your-rrsps.html';
const OSFI = 'https://www.osfi-bsif.gc.ca/en/supervision/pensions/understanding-your-pension-plan/pension-members-guide';
const IC = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic72-22/registered-retirement-savings-plans.html';

const disclaimer = `General education, not tax, pension, or legal advice. Locked-in RRSP and LIRA descriptions come from CRA Guide T4040 and Information Circular IC72-22, read December 25, 2026. The 2026 RRSP dollar limit of $33,810, the age-71 contribution rule, and the resident withholding rates come from CRA pages read the same day. Federal locked-in transfer limits come from OSFI's Pension Members' Guide. Provincial unlocking rules differ. Confirm the statute named on the account and your own notice of assessment.`;

const content = `<div class="container">

    <div class="hook">
        Both accounts can hold retirement savings and defer tax. <span class="highlight">An RRSP can usually be withdrawn, with tax withheld, and a LIRA generally cannot.</span> Workplace pensions and locked-in accounts sit in the <a href="${HUB}">pensions and LIRAs hub</a>.
    </div>

    <p>A LIRA, or locked-in retirement account, is a locked-in RRSP that holds money transferred from a registered pension plan. The Canada Revenue Agency says you cannot withdraw funds from a locked-in RRSP, and the money is used to provide retirement income. A regular RRSP can receive contributions up to your deduction limit and can be withdrawn, subject to tax. For 2026, the RRSP dollar limit is $33,810.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${T4040}">CRA Guide T4040</a> says a locked-in RRSP holds funds transferred from a registered pension plan, and that some provinces call it a LIRA.</li>
            <li>You cannot withdraw funds from a locked-in RRSP. Limited exceptions vary by province and generally include reduced life expectancy, unemployment or low income, non-residence, and a small balance.</li>
            <li>A regular RRSP contribution uses deduction room. For 2026, <a href="${LIMIT}">CRA</a> says the annual RRSP limit is $33,810, or 18 percent of prior-year earned income, whichever is less, plus unused room and other adjustments.</li>
            <li>A direct transfer from a pension plan to a LIRA is not a new RRSP contribution. It does not use that year's contribution room in the way a cash contribution does.</li>
            <li>LIRAs and locked-in RRIFs are taxed in the same manner as regular RRSPs and RRIFs. The difference is access, not the basic tax deferral.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: CRA's locked-in RRSP rule set beside the 2026 RRSP dollar limit and the resident withholding rates, so a LIRA transfer is not mistaken for a contribution and a LIRA withdrawal is not mistaken for an ordinary RRSP withdrawal.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#define">What is a LIRA?</a></li>
            <li><a href="#contribute">How do contributions differ?</a></li>
            <li><a href="#withdraw">How do withdrawals differ?</a></li>
            <li><a href="#spouse">What about a spouse?</a></li>
            <li><a href="#convert">What happens at retirement age?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="define">What is the difference between a LIRA and an RRSP?</h2>
    <p>Both are registered plans. The difference is locking-in. <a href="${T4040}">CRA</a> says a locked-in RRSP contains funds transferred from a registered pension plan for a member of that plan. Under the pension laws of certain provinces, locked-in RRSPs are sometimes called LIRAs. The member cannot receive the transferred funds. They have to stay in the plan or be transferred to another locked-in RRSP to provide retirement income.</p>
    <p>CRA says you cannot withdraw funds from a locked-in RRSP. The money has to stay in the RRSP and will be used to buy a life annuity at retirement age. A regular RRSP does not have that pension-law lock. You can withdraw, and the withdrawal is income.</p>
    <p><a href="${IC}">CRA Information Circular IC72-22</a> says a locked-in RRSP meets both the Income Tax Act requirements for RRSPs and the locking-in requirements under federal or provincial pension standards legislation. It is sometimes referred to as a LIRA. The federal Pension Benefits Standards Act, 1985, or the equivalent provincial law, allows the transfer of locked-in pension money to a locked-in RRSP.</p>
    <p>CRA warns not to confuse a locked-in RRSP with a fixed-term investment inside an RRSP. A guaranteed investment certificate can have a locked-in interest rate for the term of the certificate. That is an investment term, not a pension lock.</p>

    <div class="table-wrapper">
        <table>
            <caption>LIRA and RRSP, using CRA descriptions reviewed December 25, 2026</caption>
            <thead>
                <tr><th>Question</th><th>LIRA or locked-in RRSP</th><th>Regular RRSP</th></tr>
            </thead>
            <tbody>
                <tr><td>Where the money usually comes from</td><td>A transfer from a registered pension plan</td><td>Contributions, and some permitted transfers</td></tr>
                <tr><td>Can you withdraw freely?</td><td>CRA says you cannot withdraw funds</td><td>Yes, with tax withheld and income inclusion</td></tr>
                <tr><td>Contribution room</td><td>A direct pension transfer is not an ordinary contribution</td><td>2026 dollar limit $33,810, subject to the deduction-limit formula</td></tr>
                <tr class="highlight-row"><td>Tax while invested</td><td>Taxed in the same manner as a regular RRSP</td><td>Income usually exempt while funds remain in the plan</td></tr>
                <tr><td>Later income vehicle</td><td>Often a LIF or locked-in RRIF, depending on the pension law</td><td>RRIF, annuity, or withdrawal</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is the access difference. Investment choice inside either account depends on the financial institution. The lock is a legal restriction, not a statement about which investments are allowed.</p>

    <h2 id="contribute">Can you contribute new money to a LIRA?</h2>
    <p>A LIRA is built to receive locked-in pension money, not ordinary yearly contributions. CRA describes the locked-in RRSP as a plan containing funds transferred from a registered pension plan. New retirement savings that are not locked-in pension money generally go to an RRSP, a TFSA, or another account, subject to the rules of that account.</p>
    <p>For a regular RRSP, <a href="${LIMIT}">CRA</a> says you can generally contribute until December 31 of the year you turn 71, and only when you have deduction room. The 2026 annual limit is $33,810. The deduction limit is generally unused room, plus the lesser of 18 percent of prior-year earned income and that annual limit, minus the pension adjustment, plus any pension adjustment reversal, minus any net past-service pension adjustment.</p>
    <p>CRA says amounts transferred directly to an RRSP do not affect the RRSP deduction limit, although you may need to include an amount in income and claim an offsetting deduction. A pension transfer to a LIRA is a transfer, not a fresh contribution of earned income. Do not report it as if you had written a cheque for new RRSP room.</p>
    <p>The pension adjustment that reduces RRSP room while you are in a pension plan is covered in the <a href="/blog/pension-adjustment-canada/">pension adjustment guide</a>. Leaving the plan can produce a pension adjustment reversal. That is a separate calculation from whether the transferred money is locked in.</p>

    <h2 id="withdraw">Can you withdraw from a LIRA the way you withdraw from an RRSP?</h2>
    <p>Not as a general rule. CRA says you cannot withdraw funds from a locked-in RRSP. A regular RRSP withdrawal is allowed. For residents of Canada, <a href="${WITHDRAW}">CRA</a> says the financial institution withholds 10 percent on amounts up to $5,000, 20 percent on amounts over $5,000 up to $15,000, and 30 percent on amounts over $15,000. In Quebec those rates are 5 percent, 10 percent, and 15 percent, and provincial tax may also be withheld.</p>
    <p>Withholding is not the final tax. CRA says the amount withheld may not be enough for your tax bracket, and you may owe more when you file. Those withholding rates apply to RRSP withdrawals. They are not a permission slip to withdraw from a LIRA.</p>
    <p>CRA says some exceptions might allow access to LIRA money before retirement, and that the rules vary by province. The general exceptions CRA lists are reduced life expectancy, unemployment or low income, becoming a non-resident of Canada, and a LIRA balance below a certain amount. CRA says to contact the plan administrator and then the jurisdiction under which the LIRA is held. The provincial map is the <a href="/blog/lira-unlocking-by-province/">LIRA unlocking guide</a>. This page does not reprint every provincial dollar test.</p>
    <p>For a federally regulated locked-in RRSP, OSFI publishes specific unlocking options, including financial hardship, non-residency after 2 calendar years, shortened life expectancy, and, at age 55, a small-balance test tied to the year's maximum pensionable earnings. Those federal tests are not automatically the Ontario or Quebec tests. The statute named on the account controls.</p>

    <h2 id="spouse">How do spousal rules differ?</h2>
    <p>A spousal RRSP is an RRSP with your spouse or common-law partner as the annuitant. CRA says you can contribute to a spouse's RRSP until the end of the year that spouse turns 71. Attribution rules can tax some withdrawals back to the contributor. Those rules belong to regular and spousal RRSPs.</p>
    <p>A LIRA is the member's locked-in account. It is not a spousal RRSP. Pension law often gives a spouse or common-law partner rights when locked-in money is transferred or unlocked. <a href="${OSFI}">OSFI's Pension Members' Guide</a> says that after July 1, 2016, a federal transfer to a locked-in RRSP, LIF, or restricted LIF after eligibility for early retirement requires spousal consent on the prescribed form. Provincial plans have their own consent rules.</p>
    <p>Do not move LIRA money into a spouse's RRSP to "unlock" it. A locked-in transfer has to stay in a locked-in vehicle unless an unlocking rule applies. CRA says the funds either stay in the plan or move to another locked-in RRSP.</p>

    <h2 id="convert">What happens when you need retirement income?</h2>
    <p>In the year you turn 71, <a href="${AGE71}">CRA</a> says you must withdraw your RRSP, transfer it to a RRIF, or use it to buy an annuity. A direct transfer to a RRIF does not trigger withholding. Payments from the RRIF are income later.</p>
    <p>A LIRA does not simply become a regular RRIF. CRA says that under the pension laws of certain provinces, funds from a locked-in RRSP can be transferred to a locked-in RRIF, sometimes called a life income fund or a locked-in retirement income fund. OSFI says funds in federal locked-in arrangements cannot be transferred to a RRIF, because a RRIF is not a locked-in vehicle.</p>
    <p>A LIF has a minimum payment and a maximum payment. The maximum is a pension-law limit, not an RRSP rule. The <a href="/blog/lira-vs-lif-canada/">LIRA versus LIF guide</a> covers that conversion. The <a href="/blog/lif-withdrawal-limits-canada/">LIF withdrawal limits guide</a> covers the annual percentages. An RRSP that becomes a RRIF follows the RRIF minimum, without that pension-law maximum.</p>
    <p>OSFI also says a locked-in RRSP under the federal pension statute is not equivalent to a LIRA as described under some provincial pension laws. The label on the statement matters. Read the statute named in the contract.</p>

    <div class="example-box">
        <strong>Example: two accounts, one household, labelled illustration</strong>
        <div class="example-calculation">
            <div class="line"><span>Regular RRSP withdrawal, illustration</span><span>$10,000</span></div>
            <div class="line"><span>CRA withholding outside Quebec, over $5,000 and up to $15,000</span><span>20%</span></div>
            <div class="line"><span>LIRA withdrawal requested for the same purpose</span><span>Generally not allowed</span></div>
            <div class="line total"><span>2026 RRSP dollar limit, for new room</span><span>$33,810</span></div>
        </div>
        <p>Illustration. The $10,000 withdrawal is a teaching amount. CRA's 20 percent withholding applies to a resident RRSP withdrawal in that band, outside Quebec. The same cash request from a LIRA is generally blocked unless an unlocking rule applies. The $33,810 figure is the 2026 RRSP dollar limit, not a LIRA contribution limit.</p>
    </div>

    <div class="example-box">
        <strong>Script: questions for the financial institution</strong>
        <p>"Is this account a regular RRSP or a locked-in RRSP, also called a LIRA? Which pension statute is named on the contract? Can I withdraw cash, or only transfer to another locked-in account? If I am moving pension money in, is this a direct transfer that does not use new RRSP room? At retirement, does this account convert to a LIF rather than a regular RRIF?"</p>
    </div>

    <ul class="checklist">
        <li>Read the account name and the pension statute on the statement.</li>
        <li>Do not treat a pension transfer as a new RRSP contribution.</li>
        <li>Check your RRSP deduction limit before making ordinary contributions.</li>
        <li>Do not request a cash withdrawal from a LIRA unless an unlocking rule applies.</li>
        <li>If you need income, ask whether the next vehicle is a LIF or a RRIF.</li>
        <li>Ask whether a spouse must consent to a transfer or an unlock.</li>
        <li>Keep locked-in money separate from non-locked-in RRSP money.</li>
    </ul>

    <div class="warning-box">
        <strong>Watch out:</strong> A LIRA statement can look like an RRSP statement. The lock is in the pension addendum, not in the investment name. Withdrawing because "it is an RRSP" can be a request the institution must refuse, or a taxable mistake if the money was never locked in and you thought it was.
    </div>

    <div class="tip-box">
        <strong>Pro tip:</strong> If you have both a LIRA and an RRSP, ask the institution to confirm that the accounts are not merged. CRA says locked-in and non-locked-in portions need separate accounts when a locking-in addendum is used.
    </div>

    <h2>Creditor protection and professional help</h2>
    <p>Creditor protection for pensions and locked-in accounts depends on the pension statute and on federal bankruptcy rules. This page does not state a national creditor-protection dollar amount, because the sources reviewed on December 25, 2026, for this comparison are CRA's tax descriptions and OSFI's federal transfer rules. Ask a lawyer if creditor protection is the reason you prefer one account.</p>
    <p>A tax professional can explain the withholding and the income inclusion on an RRSP withdrawal. The pension regulator named on the LIRA can explain unlocking. This page does not choose between keeping money locked in and unlocking it for your file.</p>

    <h2>Frequently asked questions</h2>
    <h3>Is a LIRA the same as an RRSP?</h3>
    <p>A LIRA is a locked-in RRSP. CRA says it meets RRSP tax rules and pension locking-in rules. The tax deferral is similar. The withdrawal rights are not.</p>
    <h3>Can I withdraw from a LIRA?</h3>
    <p>CRA says you cannot withdraw funds from a locked-in RRSP. Limited exceptions may apply, and they vary by the pension jurisdiction. Ask the institution and the regulator named on the account.</p>
    <h3>Does transferring a pension to a LIRA use RRSP room?</h3>
    <p>CRA says direct transfers do not affect the RRSP deduction limit, though income and an offsetting deduction may still be reported. A transfer is not the same as a new contribution of earned income.</p>
    <h3>What is the 2026 RRSP dollar limit?</h3>
    <p>CRA says the annual RRSP limit for 2026 is $33,810. Your deduction limit can be lower or higher after the pension adjustment, unused room, and other adjustments.</p>
    <h3>How much tax is withheld on an RRSP withdrawal?</h3>
    <p>For residents outside Quebec, CRA says 10 percent up to $5,000, 20 percent over $5,000 up to $15,000, and 30 percent over $15,000. Quebec rates are half of those, and provincial tax may also apply. Withholding is not the final tax.</p>
    <h3>Does a LIRA become a RRIF at 71?</h3>
    <p>A regular RRSP must be withdrawn, transferred to a RRIF, or used to buy an annuity in the year you turn 71. A LIRA generally moves to a locked-in income vehicle, such as a LIF, under the pension law that applies. OSFI says federal locked-in funds cannot be transferred to a RRIF.</p>
    <h3>Are LIRA earnings taxed each year?</h3>
    <p>CRA says LIRAs and locked-in RRIFs are taxed in the same manner as regular RRSPs and RRIFs. Income is usually sheltered while it stays in the plan, and taxable when paid out.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T4040}">CRA Guide T4040: locked-in RRSPs and LIRAs</a>, reviewed December 25, 2026</li>
        <li><a href="${IC}">CRA Information Circular IC72-22: locked-in RRSP provisions</a>, reviewed December 25, 2026</li>
        <li><a href="${LIMIT}">CRA: how contributions affect the RRSP deduction limit, including the 2026 limit</a>, reviewed December 25, 2026</li>
        <li><a href="${WITHDRAW}">CRA: tax rates on RRSP withdrawals</a>, reviewed December 25, 2026</li>
        <li><a href="${AGE71}">CRA: options for your RRSPs when you turn 71</a>, reviewed December 25, 2026</li>
        <li><a href="${OSFI}">OSFI: Pension Members' Guide</a>, reviewed December 25, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/lira-vs-lif-canada/">LIRA versus LIF</a></li>
        <li><a href="/blog/pension-vesting-locked-in-canada/">Vesting and locking-in</a></li>
        <li><a href="/blog/employer-pension-leaving-job-options-canada/">Leaving a job with a pension</a></li>
        <li><a href="/blog/workplace-survivor-pension-canada/">Workplace survivor pensions</a></li>
        <li><a href="/blog/lira-unlocking-by-province/">LIRA unlocking by province</a></li>
        <li><a href="/blog/rrsp-deduction-limit-explained/">RRSP deduction limit</a></li>
        <li><a href="/blog/rrsp-to-rrif-conversion/">RRSP to RRIF conversion</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The lock decides access. The return decides the tax.</strong></p>
        <p>The Canadian Retirement Guide covers pensions, locked-in accounts, RRIF withdrawals, and the order to draw income. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">Get the Retirement Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const liraVsRrspCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'pensions-lira',
  slug: 'lira-vs-rrsp-canada',
  title: 'LIRA vs RRSP in Canada: Locked-In Rules Compared',
  excerpt:
    'A LIRA is a locked-in RRSP from a pension transfer, and CRA says you generally cannot withdraw from it. A regular RRSP can be withdrawn, with tax withheld.',
  content,
});
