import { batchFooter, batchPost } from './types';

const D = '2026-12-04';
const HUB = '/category/taxes/filing-cra/';
const HOME = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program.html';
const ABOUT = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program/about-vdp.html';
const ELIG = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program/eligible-vdp.html';
const APPLY = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program/how-apply-vdp.html';
const REVIEW = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program/review-decison-vdp.html';
const CHANGES = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program/changes-vdp.html';
const RC199 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc199.html';
const IC = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic00-1.html';
const CHG = 'https://www.canada.ca/en/services/taxes/income-tax/personal-income-tax/after-you-file/change-return.html';
const RELIEF = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest.html';
const WHO = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest/who-can-apply.html';
const OBJ = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection-cppei-appeal-minister/income-tax.html';

const disclaimer = `General education, not tax advice. The October 1, 2025 effective date, the relief percentages, the five conditions, the document windows and the comparison with a changed return, taxpayer relief and an objection come from the Canada Revenue Agency pages cited below, read on December 4, 2026. Relief is decided case by case. Nothing here is a prediction of how the CRA will treat your file. Talk to a tax professional before you apply.`;

const content = `<div class="container">

    <div class="hook">
        A return you never filed, or income you left off, does not fix itself when you later feel ready. <span class="highlight">The CRA's Voluntary Disclosures Program is the route that can cancel penalties and part of the interest if you come forward first.</span> This guide, in our <a href="${HUB}">filing, CRA and disputes</a> hub, follows the program pages, including the rules that took effect on <a href="${CHANGES}">October 1, 2025</a>. It is not a substitute for the form.
    </div>

    <p>The <a href="${ABOUT}">CRA's VDP page</a> grants relief case by case when you correct an error or omission. You still pay the tax and any interest that is not cancelled. Since <a href="${CHANGES}">October 1, 2025</a>, an unprompted application normally gets <a href="${REVIEW}">general relief: 100% of the penalties and 75% of the interest</a>. A prompted application normally gets <a href="${REVIEW}">partial relief: up to 100% of the penalties and 25% of the interest</a>. Relief from criminal prosecution comes with a qualifying application.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Applications the CRA received on or after <a href="${CHANGES}">October 1, 2025</a> are reviewed under the updated policy. Earlier applications stay on the previous circular.</li>
            <li>General relief is <a href="${REVIEW}">100% of the penalties and 75% of the interest</a>. Partial relief is up to 100% of the penalties and 25% of the interest. You pay the tax either way.</li>
            <li>An education letter that only offers general guidance is still treated as unprompted. A letter that names your error, or a deadline to fix it, is prompted.</li>
            <li>You must apply before an audit or investigation of the information, include the years that have errors, be at least one year past the due date, and pay or ask for a payment arrangement.</li>
            <li>A changed return, taxpayer relief and a notice of objection solve different problems. The table below is the sort.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the program is</a></li>
            <li><a href="#relief">How much relief</a></li>
            <li><a href="#who">Who can apply</a></li>
            <li><a href="#not">What does not qualify</a></li>
            <li><a href="#conditions">The five conditions</a></li>
            <li><a href="#type">Unprompted or prompted</a></li>
            <li><a href="#apply">How to apply</a></li>
            <li><a href="#after">After you apply</a></li>
            <li><a href="#choose">Which path</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is the Voluntary Disclosures Program?</h2>
    <p>It is a relief program for taxpayers and registrants who come forward to fix errors or omissions, decided one file at a time. The <a href="${HOME}">program home page</a> says that, effective October 1, 2025, the program was changed to make it easier to apply and to understand. The <a href="${ABOUT}">about page</a> adds that the relief has to be fair, and that it is not meant to reward someone looking for a way to avoid their share of tax. Most people who file and pay on time are the reason the CRA gives more relief to a correction made before contact than to a correction made after a prompt.</p>
    <p>The <a href="${CHANGES}">changes page</a> says applications received before October 1, 2025 are reviewed on the old pages: Information Circular IC00-1R6 and the older GST/HST memorandum. Applications under the updated policy follow <a href="${IC}">Information Circular IC00-1R7</a>. That circular's own page shows a last update in September 2025. The GST/HST memorandum named beside it is the one for applications received on or after October 1, 2025. This guide follows the web pages the CRA tells you to use for the current program, not the pre-October circular.</p>

    <h2 id="relief">What relief can the CRA actually give?</h2>
    <p>Penalties, part of the interest, and protection from prosecution. Not the tax. The <a href="${ABOUT}">about page</a> says a qualifying application receives relief from penalties and part of the interest, and relief from criminal prosecution. You still have to pay the taxes you owe, plus the interest that is not cancelled.</p>
    <p>The <a href="${REVIEW}">review page</a> sets two tiers, and the <a href="${CHANGES}">changes page</a> describes them the same way:</p>
    <ul>
        <li><strong>General relief</strong> normally applies to an unprompted application: <a href="${REVIEW}">75% relief of the applicable interest and 100% relief of the applicable penalties</a>.</li>
        <li><strong>Partial relief</strong> normally applies to a prompted application: <a href="${REVIEW}">25% relief of the applicable interest and up to 100% relief of the applicable penalties</a>.</li>
        <li><strong>Wash transactions</strong>, for GST/HST, are normally eligible for 100% relief of the applicable penalties and interest where the transaction would qualify under the CRA's wash-transaction policy. That is a registrant issue. It is not a second tier for an individual's missed T4.</li>
    </ul>
    <p>Whatever tier is granted, the <a href="${REVIEW}">review page</a> says the CRA will protect the person from criminal prosecution and that gross-negligence penalties will not apply. The same page limits how far back the Minister can go, under the Income Tax Act provision it cites: penalty relief is limited to a penalty that could apply to a tax year that ended within the previous 10 years before the calendar year the application is filed, and interest relief is limited to interest that accrued during the 10 calendar years before the year of the request. A year older than that window is not something these pages promise to wipe.</p>

    <h2 id="who">Who can apply, and for what?</h2>
    <p>Most taxpayers and registrants. The <a href="${ELIG}">eligibility page</a> lists individuals, employers, corporations, partnerships and trusts, and, on the registrant side, GST/HST registrants, excise licensees, air travellers security charge registrants and others who must report or remit a tax. The situations it gives as examples that may qualify include failing to meet an obligation, not filing a return that is now one year late, not reporting income, claiming ineligible expenses, not remitting employee source deductions, not filing an information return such as Form T1135, not reporting taxable foreign income, undisclosed tax liabilities, failing to charge or report GST/HST, claiming ineligible GST/HST credits, and sending incomplete information.</p>
    <p>Those are examples, not a checklist that guarantees relief. The page says the CRA decides on the information you provide.</p>

    <h2 id="not">What does not qualify?</h2>
    <p>The <a href="${ELIG}">eligibility page</a> says you will typically not be eligible, though special situations are considered case by case, if any of these is true:</p>
    <ul>
        <li>The application relates to returns that produce a refund, or to no taxes or penalties owing.</li>
        <li>It only increases input tax credits, other credit adjustments or rebates, with no corresponding increase in tax for the period.</li>
        <li>You are seeking relief on penalties or interest that have already been assessed. That request belongs with <a href="/blog/cra-taxpayer-relief-penalties-interest/">taxpayer relief</a>, not with this program.</li>
        <li>You want to make or change an election.</li>
        <li>There is an insolvency for the years in the disclosure.</li>
        <li>The matter is covered by an advance pricing arrangement, or it depends on a competent-authority agreement under a tax treaty.</li>
    </ul>
    <p>The <a href="${CHANGES}">changes page</a> adds that the program is less restrictive than it was: someone prompted by a letter about a potential problem, such as an education letter about unreported income or ineligible expenses, can now be eligible. The CRA still restricts eligibility for anyone under audit or investigation, and for anyone who was egregiously non-compliant. The review page defines the audit bar widely. An application is not voluntary if an audit or investigation has started against you or a related person about the information being disclosed, and that audit can be the CRA's or a law-enforcement agency's, a securities commission's, or another federal or provincial authority's.</p>

    <h2 id="conditions">What are the five conditions?</h2>
    <p>You need all five. The <a href="${ELIG}">eligibility page</a> says you must meet all five conditions to be eligible for relief. Missing one means the application is not eligible.</p>
    <div class="step-section">
        <div class="step"><span class="step-number">1</span><span class="step-title">Before an audit.</span> Submit before an audit or investigation has been started against you, or against a related taxpayer, about the information you are disclosing.</div>
        <div class="step"><span class="step-number">2</span><span class="step-title">Complete information.</span> Include all relevant information and documentation for the required years or reporting periods.</div>
        <div class="step"><span class="step-number">3</span><span class="step-title">There is tax at stake.</span> The information includes an error or omission with applicable interest, penalties, or both.</div>
        <div class="step"><span class="step-number">4</span><span class="step-title">It is late enough.</span> The information is at least one year, or one reporting period, past the filing due date. The <a href="${APPLY}">how-to-apply page</a> repeats that you can apply any time of year, as long as that lateness test is met.</div>
        <div class="step"><span class="step-number">5</span><span class="step-title">Payment, or a request to pay over time.</span> Include payment of the estimated tax owing, or request a payment arrangement, which needs CRA approval.</div>
    </div>
    <p>If you are unsure, the eligibility page says you may still apply, and it offers a pre-disclosure discussion. That discussion is anonymous until you choose otherwise, informal and non-binding. It does not guarantee relief, and it does not stop the CRA from auditing, penalizing or referring a case for prosecution. You ask for it with the online callback form linked from that page. The eligibility page does not print a phone number for that discussion.</p>

    <h2 id="type">Is your application unprompted or prompted?</h2>
    <p>Unprompted is general relief. Prompted is partial relief. The <a href="${REVIEW}">review page</a> draws the line at whether the CRA had already spoken to you about the specific problem.</p>
    <p>An application is normally unprompted, and considered for general relief, when there has been no verbal or written communication about an identified compliance issue related to the disclosure, or when what you received was an education letter or a notice that offers general guidance and filing information on a topic. An application is normally prompted, and considered for partial relief, when you apply after a verbal or written communication about an identified issue. That includes a letter or notice, other than an education letter, that names a specific error or omission on your account, or that sets a deadline to correct one where you are expected to comply. It is also prompted if you apply after the CRA has already received third-party information about your involvement, or a related person's involvement, in the non-compliance.</p>
    <p>Read the letter before you assume the higher tier. A general education mailing can leave you in the unprompted tier. A letter that points at your slip, or that gives you a date to fix it, does not.</p>

    <h2 id="apply">How do you apply?</h2>
    <p>On <a href="${RC199}">Form RC199</a>, Voluntary Disclosures Program (VDP) Application, with the returns and schedules that correct the error, and with a payment or a payment-arrangement request. The <a href="${RC199}">form page</a> says an application may be sent electronically through My Account, My Business Account or Represent a Client, by fax, or by mail. The <a href="${APPLY}">how-to-apply page</a> says to use only one of those methods. Online is My Account for an individual, My Business Account for a business, and Represent a Client for a representative. The fax number on that page is 1-888-452-8994. By mail, send it to the Voluntary Disclosures Program, 4695 Shawinigan-Sud Boulevard, Shawinigan, QC, G9P 5H9.</p>
    <p>The application has to be complete or the CRA will not consider it. For an error that spans years, the how-to-apply page and the changes page both say to include supporting documents for the last ten years of foreign-sourced income or assets, the last six years of Canadian-sourced income or assets, and the last four years of GST/HST information. A year inside that span with no error does not have to be included. The CRA may ask for years beyond those windows. The changes page says the updated RC199 is meant to be simpler than the old form.</p>
    <p>A representative may submit the application, and both of you sign it. The representative's name has to be on file with the CRA. If it is not, the authorization documents go in with the application. Once the CRA receives the file, it sends an acknowledgement letter that confirms the effective date of disclosure. Signing in to send the form is covered in <a href="/blog/cra-my-account-guide/">the CRA account guide</a>. The papers you will be asked to attach are the same habit as <a href="/blog/tax-record-keeping/">what records to keep</a>.</p>

    <h2 id="after">What happens after you apply, and can you object?</h2>
    <p>The CRA checks the five conditions, and it can deny an incomplete file. The <a href="${REVIEW}">review page</a> says an officer may ask for more documents. If they do not arrive within a reasonable time, the application may be denied as incomplete. The page does not publish a number of days for that "reasonable" time.</p>
    <p>If relief is granted, the letter states whether the application was unprompted or prompted, which tier you received (general, partial, or wash transactions), and which years or reporting periods are covered. If relief is refused, the letter gives the reason.</p>
    <p>There is no objection right against the VDP decision. The review page says legislation does not let you dispute that discretionary decision by notice of objection, and that the Income Tax Act bars an objection to an assessment of penalties and interest made under the taxpayer-relief discretion. If you think the decision is unfair, the page gives two routes: a second administrative review, in writing to the Assistant Director of the Shawinigan National Verification and Collections Centre, or a judicial review at the Federal Court on Form 301 with the filing fee the Court requires. It says you should generally ask for the second review before you go to Court. The same page points to paragraphs of IC00-1R7 for the detail. The fee amount is not printed on the VDP page, so it is not stated here.</p>
    <p>You can also use the callback form to ask where a file sits, or to ask about a decision letter, before you take a formal step. If you do not qualify, the review page names two alternatives: the taxpayer relief provisions, and a remission review. This guide does not describe remission. The page names it and does not set out the test.</p>

    <h2 id="choose">Should you use the VDP, change the return, ask for relief, or object?</h2>
    <p>Use the path that matches the problem. The four CRA pages do not overlap cleanly, and picking the wrong one wastes the deadline that does exist. A disclosure of income the CRA has not assessed is the VDP. A wrong figure on a return that has already been assessed is a change request. Penalties and interest already on the account, caused by circumstances beyond your control, are taxpayer relief. A notice you believe misreads the law is an objection.</p>
    <p class="did-you-know" data-info-gain><strong>Sort it before you file anything:</strong> the VDP review page refuses applications that only ask to cancel penalties and interest already assessed, and it says there is no objection against a VDP decision. The taxpayer-relief "who can apply" page lists a voluntary disclosure, a changed return and a formal objection as other options, not as the relief request itself. The <a href="${OBJ}">income-tax objection page</a> is for a notice you say is wrong, and an RRSP or TFSA contribution objection has 90 days from the notice of assessment.</p>
    <div class="table-wrapper">
        <table>
            <caption>Four CRA paths, taken from the pages linked in this section</caption>
            <thead><tr><th>Path</th><th>Use it when</th><th>What the CRA page says you can get</th><th>What it does not do</th></tr></thead>
            <tbody>
                <tr><td><a href="${ABOUT}">Voluntary disclosures</a></td><td>You are correcting an error or omission, at least one year past due, before an audit of that information</td><td>General relief is 100% of penalties and 75% of interest. Partial relief is up to 100% of penalties and 25% of interest. Prosecution protection either way. You pay the tax.</td><td>It is typically refused for a refund return, for an election, and for penalties or interest already assessed. There is no objection against the VDP decision.</td></tr>
                <tr><td><a href="${CHG}">Change my return</a></td><td>The return has been assessed and you need to correct an amount or add something you left off, such as a slip</td><td>The change page says you wait for the notice of assessment, then adjust income, a deduction, a credit, an expense or a missing slip, online or by mail. Certified software uses ReFILE. The page lists a 2-week processing time for online requests.</td><td>It is not how you apply for benefits, make or revise an election, or update your address, direct deposit, marital status or name. It does not grant the VDP's penalty percentages.</td></tr>
                <tr><td><a href="${WHO}">Taxpayer relief</a></td><td>Penalties or interest are already charged, and events beyond your control are why you did not comply</td><td>The <a href="${RELIEF}">relief page</a> says the CRA may grant relief of penalties and interest. The <a href="${WHO}">who-can-apply page</a> lists extraordinary circumstances, financial hardship, CRA error or delay, and other circumstances. Meeting the list does not guarantee relief. That page says a request made in 2023 can cover a penalty for a year ending in 2013 or later, and interest that accrued in 2013 or later, because only the 10 calendar years before the request are in scope. The relief page says the current average processing time is approximately 16 months.</td><td>Assessed tax is on the who-can-apply list of things that do not qualify. So is a penalty outside the 10-year period. The same page points you to a disclosure, a changed return or an objection when those fit better.</td></tr>
                <tr><td><a href="${OBJ}">Notice of objection</a></td><td>You think the CRA misread the facts or applied the law incorrectly on a notice of assessment, reassessment, determination or redetermination</td><td>An impartial review. If the CRA agrees in whole or in part, it adjusts the return. For an individual, the deadline is the later of one year after the tax filing deadline for the return and 90 days from the notice of assessment or determination. If the objection is about RRSP or TFSA contributions, the page says the deadline is 90 days from the notice of assessment.</td><td>You cannot object to a statement of account or to an auditor's proposal letter. You cannot use an objection to dispute the VDP decision itself. How the objection is filed is <a href="/blog/cra-notice-of-objection/">the objection guide</a>.</td></tr>
            </tbody>
        </table>
    </div>
    <p>Two edges are easy to miss. If the CRA has started a review of the return, the excess-contribution page's note on disclosures, and the VDP eligibility rules on audits, both point away from this program. What an audit looks like from the taxpayer's side is <a href="/blog/cra-audit-guide/">the audit guide</a>. If the only problem is that a filed return was late, the penalty math is <a href="/blog/late-filing-penalty-canada/">the late-filing penalty</a>, and relief from that penalty is the taxpayer-relief column, not a disclosure of income you already reported. Changing a figure the CRA has already assessed, without any unreported year, is <a href="/blog/change-tax-return-refile-t1-adj/">changing a return</a>. An RRSP excess that needs its own T1-OVP is <a href="/blog/rrsp-overcontribution-penalty-canada/">the RRSP over-contribution guide</a>, not a voluntary disclosure of a forgotten T-slip, unless the information you gave the CRA was wrong or incomplete and the other VDP conditions are met.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Do you still pay the tax if the CRA accepts the disclosure?</h3>
    <p>Yes. The about page says you pay the taxes owing and the interest that is not cancelled. General relief removes 100% of the applicable penalties and 75% of the applicable interest. Partial relief removes up to 100% of the penalties and 25% of the interest.</p>
    <h3>Does an education letter remove general relief?</h3>
    <p>Not by itself. The review page treats an education letter, or a notice that only offers general guidance, as an unprompted application, which is normally general relief. A letter that identifies your specific error, or that gives you a deadline to fix it, is prompted, which is normally partial relief.</p>
    <h3>Can you disclose a return that is only a few months late?</h3>
    <p>No. The eligibility page requires the information to be at least one year, or one reporting period, past the filing due date. A return that is merely weeks late is a filing problem, not this program.</p>
    <h3>The CRA already charged the penalty. Can the VDP cancel it?</h3>
    <p>Typically no. The eligibility page says an application that seeks relief on penalties or interest already assessed is not eligible. The taxpayer-relief page is the request to cancel penalties and interest that are already on the account, and it does not cancel the underlying tax.</p>
    <h3>Can you object if the CRA refuses the disclosure?</h3>
    <p>Not by notice of objection. The review page says there is no objection right against a VDP decision. You can ask for a second administrative review at the Shawinigan centre, or apply to the Federal Court for judicial review.</p>
    <h3>How many years of paper do you attach?</h3>
    <p>The how-to-apply page says the last ten years for foreign income or assets, the last six years for Canadian income or assets, and the last four years for GST/HST. Skip years in that span that have no error. The CRA may ask for more.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${HOME}">CRA: Voluntary Disclosures Program</a>, reviewed December 4, 2026</li>
        <li><a href="${ABOUT}">CRA: What is the VDP</a>, reviewed December 4, 2026</li>
        <li><a href="${ELIG}">CRA: Who is eligible for the VDP</a>, reviewed December 4, 2026</li>
        <li><a href="${APPLY}">CRA: How to apply to the VDP</a>, reviewed December 4, 2026</li>
        <li><a href="${REVIEW}">CRA: VDP review and decision</a>, reviewed December 4, 2026</li>
        <li><a href="${CHANGES}">CRA: Changes to the Voluntary Disclosures Program</a>, reviewed December 4, 2026</li>
        <li><a href="${RC199}">CRA: Form RC199, Voluntary Disclosures Program (VDP) Application</a>, reviewed December 4, 2026</li>
        <li><a href="${IC}">CRA: Information Circular IC00-1R7, Voluntary Disclosures Program</a>, reviewed December 4, 2026</li>
        <li><a href="${CHG}">CRA: Changing a tax return</a>, reviewed December 4, 2026</li>
        <li><a href="${RELIEF}">CRA: Cancel or waive penalties and interest</a>, reviewed December 4, 2026</li>
        <li><a href="${WHO}">CRA: Taxpayer relief, who can apply</a>, reviewed December 4, 2026</li>
        <li><a href="${OBJ}">CRA: File an objection – income tax</a>, reviewed December 4, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a return the CRA has already assessed</a></li>
        <li><a href="/blog/cra-taxpayer-relief-penalties-interest/">How to ask the CRA to cancel penalties and interest</a></li>
        <li><a href="/blog/cra-notice-of-objection/">How to file a notice of objection</a></li>
        <li><a href="/blog/late-filing-penalty-canada/">How the late-filing penalty is calculated</a></li>
        <li><a href="/blog/cra-audit-guide/">What to do if the CRA audits you</a></li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account</a></li>
        <li><a href="/blog/tax-record-keeping/">What tax records to keep</a></li>
        <li><a href="/blog/rrsp-overcontribution-penalty-canada/">RRSP over-contribution: the buffer, the 1% tax and the forms</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A disclosure fixes a year you skipped. It does not rebuild the return you should have filed.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks through the T1 line by line, so the next return is complete before a penalty has anything to attach to.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const voluntaryDisclosuresProgramCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'filing-cra',
  slug: 'voluntary-disclosures-program-canada',
  title: 'CRA Voluntary Disclosures Program: How to Fix Past Tax Mistakes',
  excerpt:
    'How the CRA Voluntary Disclosures Program works after the October 1, 2025 changes: general and partial relief, the five conditions, Form RC199, and when to change a return, ask for relief or object instead.',
  content,
});
