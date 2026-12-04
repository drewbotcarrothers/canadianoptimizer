import { batchFooter, batchPost } from './types';

const D = '2026-11-30';
const HUB = '/category/taxes/filing-cra/';
const WHO = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest/who-can-apply.html';
const HOW = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest/how-to-apply.html';
const AFTER = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest/after-you-apply.html';
const LIMIT = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/limitation-period-on-exercising-discretion-deadline-requesting-relief.html';
const CANCEL = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest.html';
const JUD = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/judicial-review.html';
const RC4288 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc4288.html';
const S220 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-220.html';

const disclaimer = `General education, not tax advice. The 10-year limit, the circumstances, the documents and the Federal Court deadline come from the Canada Revenue Agency pages and Income Tax Act section 220 cited below, read on November 30, 2026. The 2026 column in the window table applies the CRA's published examples (a 2015 request covers 2005 and later; a 2023 request covers 2013 and later). It is not a separate example the CRA has printed for 2026. Relief is discretionary. A listed circumstance is not a promise.`;

const content = `<div class="container">

    <div class="hook">
        A penalty on a notice of assessment is not always the end of the charge. <span class="highlight">The CRA can cancel penalties and interest. Applied to a request made in 2026, the CRA's 10-year examples still reach a penalty for a tax year ending in 2016 or later.</span> This guide, in our <a href="${HUB}">filing and CRA hub</a>, is the form, the 10-year window, the circumstances the CRA lists, and what a "no" leaves you.
    </div>

    <p>Ask in My Account under Request relief of penalties and interest, or send Form RC4288. For a request made in 2026, the CRA's own examples point to a penalty for a tax year ending in 2016 or later, and to interest that accrued in 2016 or later. The CRA lists extraordinary circumstances, its own actions, and inability to pay or financial hardship. Meeting a listed situation does not guarantee relief.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Taxpayer relief cancels penalties or interest. It does not cancel the tax itself. The CRA says assessed tax does not qualify.</li>
            <li>Penalties and interest use different clocks. A penalty follows the tax year. Interest follows the year the interest accrued, including interest on an older balance if the interest itself is recent enough.</li>
            <li>The window moves every January 1. A year that was still open for a request filed in 2025 can be closed for a request filed in 2026.</li>
            <li>Send the documents the CRA names for your situation. A financial-hardship request is built on income, expenses, assets and debts, not on a one-line letter.</li>
            <li>The current average processing time on the CRA's page is about 16 months. Interest keeps accruing while you wait. A second review comes before Federal Court, and the Court filing is 30 calendar days from the day you received the decision.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What relief is</a></li>
            <li><a href="#years">Which years are still open</a></li>
            <li><a href="#situations">Which situations qualify</a></li>
            <li><a href="#evidence">What to send</a></li>
            <li><a href="#apply">How to apply</a></li>
            <li><a href="#after">After you apply</a></li>
            <li><a href="#second">A second review and the Court</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is taxpayer relief, and what will it not do?</h2>
    <p>It is the CRA's discretion to cancel or waive penalties and interest, not a second opinion on the tax. The CRA's <a href="${CANCEL}">Cancel or waive penalties and interest</a> page says that where events beyond your control kept you from meeting your tax obligations, the CRA may grant that relief. The <a href="${WHO}">Who can apply</a> page says the CRA will consider requests, and that meeting the criteria on the page does not guarantee relief.</p>
    <p>Three things on that page are outside the program. Penalties and interest outside the 10-year limit. Assessed tax. Charges the CRA has no legislative authority to waive, and the page's example is the GST/HST gross negligence penalty under section 285 of the Excise Tax Act. Administrative charges such as bank chargeback fees are also outside it. The page tells you to call the number on the letter for those. If the problem is the tax itself, the path is an objection, not this form. That route is <a href="/blog/cra-notice-of-objection/">how to file a notice of objection</a>. If the problem is a missed slip rather than a penalty, it is <a href="/blog/change-tax-return-refile-t1-adj/">a change to the return</a>.</p>
    <p><a href="${S220}">Subsection 220(3.1) of the Income Tax Act</a> is the authority. The Minister may waive or cancel all or any portion of a penalty or interest otherwise payable, on or before the day that is ten calendar years after the end of the taxation year, or on an application made on or before that day. The CRA's web pages explain how that sentence works in practice. They are the ones that separate penalties from interest.</p>

    <h2 id="years">Which years are still open for a request filed in 2026?</h2>
    <p>A penalty for a tax year or fiscal period ending in 2016 or later, and interest that accrued in 2016 or later. That is the CRA's published pattern, applied to a request made in 2026. It is not a sentence the CRA has printed with the year 2026 filled in.</p>
    <p>The <a href="${WHO}">Who can apply</a> page says the CRA will consider a penalty only if it relates to a tax year or fiscal period ending in any of the 10 calendar years before the year you make the request. Its example: a request made in 2023 must relate to a penalty for a tax year or fiscal period ending in 2013 or later. The same page says that for interest, the CRA will consider only amounts that accrued during the 10 calendar years before the year of the request. Its example: a request made in 2023 must relate to interest that accrued in 2013 or later.</p>
    <p>The CRA's <a href="${LIMIT}">limitation-period page</a> uses an older example of the same subtraction and adds the cutoff day for interest. A request filed in the 2015 calendar year must deal with the 2005 and later tax years. Interest that accrued in 2005 and later can be considered. Interest that accrued before January 1, 2005 cannot. The limitation page says the 10-year limit rolls forward every January 1. The Who can apply page uses the same 10-calendar-year count and sends you to that page. On the limitation page, a taxpayer has 10 years from the end of the calendar year in which the tax year ended to ask for penalty relief. The Minister has no authority, that page says, when the tax year or fiscal period ended more than 10 years before the calendar year of the request.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration of the CRA's own examples, and the same subtraction for a request made in 2026</caption>
            <thead><tr><th>Request made in</th><th>Penalty: tax year ending in</th><th>Interest that accrued</th><th>Where that pair is printed</th></tr></thead>
            <tbody>
                <tr><td>2015</td><td>2005 and later</td><td>2005 and later, not before January 1, 2005</td><td>CRA limitation-period page, its published example</td></tr>
                <tr><td>2023</td><td>2013 and later</td><td>2013 and later</td><td>CRA Who can apply page, its published example</td></tr>
                <tr><td>Illustration for 2026, using the same subtraction</td><td>2016 and later</td><td>2016 and later, not before January 1, 2016</td><td>Not printed by the CRA as a 2026 example. 2026 minus 10 is 2016, the same step as 2023 minus 10 and 2015 minus 10</td></tr>
            </tbody>
        </table>
    </div>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a window table that applies the CRA's published 10-year examples (a 2015 request covers 2005 and later; a 2023 request covers 2013 and later) to a request made in 2026, separating penalties from interest, plus a table of the documents the CRA tells you to attach to each circumstance it lists.</p>
    <p>For an individual whose tax year is the calendar year, the Act and that subtraction land on the same day. The 2016 tax year ended on December 31, 2016. Ten calendar years after that day is December 31, 2026, so a request made on or before December 31, 2026 is still inside subsection 220(3.1) for that year. The 2015 tax year ended on December 31, 2015. Ten calendar years after that day is December 31, 2025, which has passed. A penalty for the 2015 year is outside a request made in 2026. Interest is not identical to that test. The limitation page allows interest that accrued inside the 10 calendar years before the request year, for any tax year. Interest that piled up in 2016 or later on an older balance can still be inside the interest window, even when the penalty for the old year is not.</p>
    <p>A fiscal period that does not end on December 31 needs the actual year-end, not the illustration column alone. The Act measures ten calendar years after the end of that taxation year or fiscal period. A period that ended on a day earlier in 2016 can reach its ten-year anniversary before December 31, 2026. Use the year-end on the notice, then count.</p>

    <h2 id="situations">Which circumstances does the CRA say may qualify?</h2>
    <p>Three groups, plus a residual one, and none of them is automatic. The Who can apply page says you have to explain why you are asking.</p>
    <p><strong>Extraordinary circumstances.</strong> The page's list is not closed. It names natural or human-made disasters such as a flood or a fire, civil disturbances or disruptions in services such as a postal strike, serious illness or accident, and serious emotional or mental distress such as a death in the immediate family. It also covers the same kind of event happening to an authorized representative or other third party, if that event is what stopped you meeting the obligation. If an event hits a large number of people, the page says the CRA may announce special consideration in a news release, and you still have to make a request. The announcement is not the request.</p>
    <p><strong>Actions of the CRA.</strong> The page lists processing delays that left you unaware, within a reasonable time, that an amount was owing; errors in CRA materials that led you to file or pay on incorrect information; incorrect information the CRA gave you; processing errors; delays in providing information so that you could not meet an obligation on time; and undue delays in resolving an objection or an appeal, or in completing an audit.</p>
    <p><strong>Financial hardship.</strong> Read this paragraph closely. Once the CRA has confirmed you cannot pay what you owe, the page says it may waive or cancel interest, in whole or in part, to let you pay the debt. The examples are: you cannot pay because of financial hardship; interest is a major part of what is due and you cannot make a reasonable payment arrangement; for an individual, paying the interest would make it hard to provide food, medical care, transportation or shelter for a prolonged period; for a business, paying the interest would jeopardize the business, employees' jobs and the welfare of the community. That paragraph is about interest. Do not describe it as a promise to wipe a penalty.</p>
    <p><strong>Other circumstances and third parties.</strong> The page says the CRA may still grant relief when your facts sit outside the lists above, if you send the information and documents you think support the request. Errors and delays by a representative are generally your responsibility. The page allows exceptional situations where relief is considered because of a representative's or other third party's error or delay on a tax matter. A busy accountant is not, on that wording, the exceptional case. The page's exceptional case is a real extraordinary circumstance on the representative's side, or an error serious enough that the CRA is prepared to look.</p>

    <h2 id="evidence">What does the CRA say to send with each situation?</h2>
    <p>The documents named on the <a href="${HOW}">How to apply</a> page, matched to the situation you are claiming. Every request needs a detailed, complete and accurate description of what happened and how it stopped you paying, filing or otherwise meeting the obligation. The page also asks for the account number the CRA assigned (a social insurance number, a business number, a trust number, a partnership number, or another CRA identifier) and the tax years or fiscal periods involved.</p>
    <div class="table-wrapper">
        <table>
            <caption>Documents the CRA's How to apply page tells you to include</caption>
            <thead><tr><th>Situation, as the CRA lists it</th><th>What that page says to include</th></tr></thead>
            <tbody>
                <tr><td>Inability to pay or financial hardship, individual</td><td>An income and expense statement, for example Form RC376, plus documents that support the disclosure: current mortgage statements, property assessments, rental agreements, loans and recurring bills, bank and credit card statements for the most recent 3 months, and current investment statements</td></tr>
                <tr><td>Financial situation, business</td><td>Current documents the business is responsible for providing. The page's list includes a statement of earnings (dividends, gross sales, interest, rental income, other income), a statement of expenses (cost of goods sold, interest, operating expenses, other expenses), and a balance sheet with assets, liabilities, receivables, creditors, repayment terms, security, and shareholder or related-party loans</td></tr>
                <tr><td>Death of a significant other or loved one</td><td>A death certificate or an obituary</td></tr>
                <tr><td>Serious illness, an accident, or emotional distress</td><td>A doctor's certificate or letter with the type of illness, the length of treatment, the onset, and the date or expected date of recovery; hospital dates if they apply; documents that explain how the condition affected the tax obligation</td></tr>
                <tr><td>Natural or human-made disaster</td><td>Insurance statements, and a fire, police or other disturbance report</td></tr>
                <tr><td>Civil disturbance or a disruption in services</td><td>News reports or links, information from the service provider, and a fire, police or other report if you have one</td></tr>
                <tr><td>Actions of the CRA</td><td>Documents that show the delay or the error and the dates, such as CRA correspondence or notes of telephone conversations</td></tr>
                <tr><td>Any other circumstance</td><td>A detailed description of the event, and any documents that support it</td></tr>
            </tbody>
        </table>
    </div>
    <p>The page says to attach documentation as it relates to your situation, and that the business list is not closed ("could include, but is not limited to"). Send what shows the fact you are relying on. Do not send originals you cannot replace. The <a href="/blog/tax-record-keeping/">record-keeping guide</a> is how those papers should already be organized before a relief request exists.</p>

    <h2 id="apply">How do you submit the request?</h2>
    <p>Online for an individual, or on paper if you prefer. The How to apply page says that for an individual's relief request you sign in to My Account or Represent a Client, and under Accounts and payments you select "Request relief of penalties and interest." The <a href="${RC4288}">RC4288 form page</a> says the same shortcut: the electronic service in My Account, My Business Account or Represent a Client, with the PDF as the alternative. Our <a href="/blog/cra-my-account-guide/">My Account guide</a> is the sign-in path. A representative files through Represent a Client rather than by borrowing your password.</p>
    <p>On paper, download Form RC4288, Request for Taxpayer Relief – Cancel or Waive Penalties and Interest, complete it, and mail or courier it to the designated office shown on the last page of the form for your place of residence. The form page's PDFs are the fillable file, the print file and a large-print file. Open a fillable PDF in Acrobat Reader after you download it. The How to apply page also names Form RC7288 for a selected listed financial institution's GST/HST or QST relief. That is a different form for a different filer. An individual income-tax penalty uses RC4288 or the online service.</p>
    <p>There is a self-evaluation tool linked from the Who can apply page. It does not file the request. You still submit the request if you decide to go ahead. The CRA's processing message, on both the overview page and the After you apply page, is that volume is high.</p>

    <h2 id="after">What happens after the request is in?</h2>
    <p>Expect a long review, and expect interest to keep running. The <a href="${AFTER}">After you apply</a> page says the current average processing time is approximately 16 months, and that your file may be shorter or longer depending on complexity, how many tax years are involved, how many programs are affected, and how complete the documents are. The overview page says the same 16-month average. Check status in Progress Tracker, in My Account, My Business Account or Represent a Client. People who mailed a request can use Progress Tracker too. If the CRA needs more paper, you can send it through Submit documents online or to the address on the letter they send.</p>
    <p>The decision looks at four things the After you apply page names: your history of filing and paying; whether you knowingly let a balance sit and earn more interest; whether you took reasonable care of your tax affairs; and whether you acted quickly to fix the delay or the omission. A clean history helps. A long silence after you knew about the debt is one of the factors on that list.</p>
    <p>Two timing traps sit on the same page. If the assessment is already under objection or appeal, the CRA will not make a final decision on the relief request until the objection or appeal is resolved and the appeal rights have expired. And interest continues to accrue on any amount owing while the relief request is reviewed. Paying some or all of the balance reduces the interest that builds during those months. If relief is later approved in whole or in part, the cancelled interest can be refunded, with interest when that applies.</p>
    <p>An approval cancels the penalties and interest that were granted, and the CRA will generally refund what you already paid of those cancelled amounts. The same page says a refund can be applied to debts from other years or other accounts, and it can be held until you file returns that are still outstanding. Getting the penalty cancelled does not produce a cheque if another year is unpaid or unfiled. The <a href="/blog/cra-deadlines/">deadline guide</a> is how those other years get filed before the refund is released.</p>

    <h2 id="second">What if the decision is no?</h2>
    <p>Ask for a second administrative review before you go to court. The After you apply page says you can ask for that second look online, or by letter to the address on the decision, or by mail to the designated office on the form for where you live. The request has to say why the decision was wrong. The page's examples are that not all the information was considered, or that facts were missing, misread or taken out of context. You can add new documents, new facts or correspondence. The officials who did the first review do not do the second one.</p>
    <p>Judicial review is the court step, and it is narrow. The CRA's <a href="${JUD}">Judicial review</a> page says that if you believe the CRA did not exercise its discretion properly, you can apply to the Federal Court within 30 days of the date you received the decision. The After you apply page says 30 calendar days from the day you received it, and recommends the second administrative review first. The application is Form 301, Notice of Application, filed with the Federal Court registry with the Court's filing fee. The fee amount is not printed on the CRA page, so it is not stated here. If the Court finds the discretion was not properly exercised, it cannot replace the CRA's decision with its own. It can send the decision back to the CRA to be reconsidered by another official. A relief file is not a Tax Court appeal about whether the tax was right. Those are different courts and different questions.</p>
    <p>If the underlying problem is a late return that created the penalty in the first place, the calculation of that penalty is <a href="/blog/late-filing-penalty-canada/">the late-filing penalty guide</a>. Relief asks the CRA to forgive a charge the law already imposed. It does not rewrite the percentage.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does a request in 2026 still cover the 2015 tax year?</h3>
    <p>Not for a penalty, on the CRA's example pattern. A request in 2026 reaches a penalty for a tax year ending in 2016 or later. The 2015 year ended more than 10 years before 2026. Interest that accrued in 2016 or later can still be asked about, including interest on an older balance.</p>
    <h3>Will the CRA cancel the tax as well as the penalty?</h3>
    <p>No. The Who can apply page says assessed tax does not qualify for this relief. Dispute the tax with a notice of objection if you are still inside that deadline.</p>
    <h3>Is financial hardship a way to cancel a late-filing penalty?</h3>
    <p>The financial-hardship paragraph on the Who can apply page talks about cancelling interest, after the CRA has confirmed you cannot pay. It does not say a penalty falls away because money is tight. Extraordinary circumstances and CRA error are the headings that name penalties and interest together.</p>
    <h3>Can the request wait until the 16-month queue shrinks?</h3>
    <p>Waiting does not preserve a year that is about to fall out of the 10-year window. The limit rolls forward every January 1, and interest keeps accruing during the review. File while the year is still inside the window.</p>
    <h3>Does an open objection pause the relief request?</h3>
    <p>It delays the final relief decision. The After you apply page says no final decision is made until the objection or appeal is finished and the appeal rights have expired.</p>
    <h3>Can Federal Court order the penalty cancelled?</h3>
    <p>No. The judicial-review page says the Court cannot change the CRA's decision. It can refer the file back to a different CRA official if the discretion was not exercised properly. The filing deadline is 30 days from the day you received the decision.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${WHO}">Canada Revenue Agency: Cancel or waive penalties and interest, who can apply</a>, reviewed November 30, 2026</li>
        <li><a href="${HOW}">Canada Revenue Agency: Cancel or waive penalties and interest, how to apply</a>, reviewed November 30, 2026</li>
        <li><a href="${AFTER}">Canada Revenue Agency: Cancel or waive penalties and interest, after you apply</a>, reviewed November 30, 2026</li>
        <li><a href="${LIMIT}">Canada Revenue Agency: Limitation period on exercising discretion and the deadline for requesting relief</a>, reviewed November 30, 2026</li>
        <li><a href="${CANCEL}">Canada Revenue Agency: Cancel or waive penalties and interest</a>, reviewed November 30, 2026</li>
        <li><a href="${JUD}">Canada Revenue Agency: Judicial review</a>, reviewed November 30, 2026</li>
        <li><a href="${RC4288}">Canada Revenue Agency: RC4288 Taxpayer Relief Request</a>, reviewed November 30, 2026</li>
        <li><a href="${S220}">Justice Laws: Income Tax Act, section 220</a>, current to 2026-11-12, reviewed November 30, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/late-filing-penalty-canada/">How the late-filing penalty is calculated</a></li>
        <li><a href="/blog/cra-notice-of-objection/">How to file a notice of objection</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a return the CRA has already assessed</a></li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account: register, sign in and what to check</a></li>
        <li><a href="/blog/cra-audit-guide/">What to do if the CRA audits you</a></li>
        <li><a href="/blog/cra-deadlines/">CRA deadlines for the filing year</a></li>
        <li><a href="/blog/tax-record-keeping/">What tax records to keep</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Relief is how a penalty gets cancelled. The return is how the balance got there.</strong></p>
        <p>The Canadian Optimizer Tax Guide covers the deductions and credits that shrink the balance owing before a penalty has anything to multiply.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/voluntary-disclosures-program-canada/">CRA Voluntary Disclosures Program: how to fix past tax mistakes</a> &middot; <a href="/blog/cra-payment-arrangement-tax-debt-canada/">CRA payment arrangements when you cannot pay the balance</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const craTaxpayerReliefPenaltiesInterestPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'filing-cra',
  slug: 'cra-taxpayer-relief-penalties-interest',
  title: 'CRA Taxpayer Relief: How to Ask to Cancel Penalties and Interest',
  excerpt:
    'How to ask the CRA to cancel penalties and interest: Form RC4288, which years a 2026 request can still reach, the circumstances and documents the CRA lists, a second review, and Federal Court.',
  content,
});
