import { batchFooter, batchPost } from './types';

const D = '2026-11-30';
const HUB = '/category/taxes/filing-cra/';
const OBJ = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection-cppei-appeal-minister/income-tax.html';
const TREE = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection-cppei-appeal-minister/income-tax-decision-tree.html';
const TIMES = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/complexity-level-processing-time.html';
const T400A = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t400a.html';
const RC592 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc592.html';
const COURT = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-appeal-in-court/income-tax-gst-hst.html';
const DATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/important-dates-individuals/filing-dates-tax-return.html';
const S165 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-165.html';
const S166 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-166.1.html';
const S169 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-169.html';
const S225 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-225.1.html';

const disclaimer = `General education, not tax advice. Deadlines, filing routes, collection limits and appeal timing come from the Canada Revenue Agency's File an income tax objection page, its income tax objections decision tree, its processing-times page, its T400A and RC592 form pages, its appeal-to-court page, its filing-dates page for the 2025 return, and the Income Tax Act sections cited below, all read on November 30, 2026. The notice dates in the deadline table are illustrations, not a real assessment. A notice of objection is time-sensitive. Talk to a tax professional about your own file before the deadline.`;

const content = `<div class="container">

    <div class="hook">
        Disagreeing with a notice of assessment is not the same thing as fixing a slip you forgot. <span class="highlight">A notice of objection is the formal dispute, and for an individual the clock is the later of 90 days after the notice and one year after the return's filing deadline.</span> This guide, in our <a href="${HUB}">filing and CRA hub</a>, is the route, the paperwork, the wait, and the point where the Tax Court of Canada takes over.
    </div>

    <p>An individual or a graduated rate estate objects by the later of 90 days after the notice date and one year after the return's filing deadline. Send it in My Account under Register my formal dispute, or mail a signed letter to the Chief of Appeals at the Sudbury Appeals Intake Centre. Form T400A was cancelled on October 26, 2026 and replaced by Form RC592.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>You can object to a notice of assessment, reassessment, determination or redetermination. A statement of account and an auditor's proposal letter are not objection notices.</li>
            <li>For an individual or a graduated rate estate, take the later of the two statutory dates. A TFSA or RRSP contribution dispute is 90 days only. A corporation is 90 days only.</li>
            <li>Online filing is "Register my formal dispute" in My Account or Represent a Client. By mail or fax, the how-to page still names Form T400A, but the form catalogue cancelled that form on October 26, 2026 in favour of Form RC592. A signed letter is also accepted.</li>
            <li>Income tax amounts in dispute are usually not collected while the objection is open. Interest keeps running. Amounts you had to withhold and remit are different, and so is half the tax in a gifting-shelter or large-corporation dispute.</li>
            <li>If the objection deadline has passed, an extension application has to be made within one year after that deadline, and the Act sets tests the CRA must be satisfied of before it grants one.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#deadline">The deadline</a></li>
            <li><a href="#notices">Which notices qualify</a></li>
            <li><a href="#file">How to file</a></li>
            <li><a href="#include">What to include</a></li>
            <li><a href="#wait">How long Appeals takes</a></li>
            <li><a href="#pay">Paying while you dispute</a></li>
            <li><a href="#extension">A missed deadline</a></li>
            <li><a href="#court">Tax Court</a></li>
            <li><a href="#which">Which path fits</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="deadline">When is the deadline to object?</h2>
    <p>For an individual (other than a trust) or a graduated rate estate, it is the later of two days. <a href="${S165}">Section 165 of the Income Tax Act</a> says those days are one year after the filing-due date for the year, and 90 days after the day the notice of assessment was sent. The CRA's <a href="${OBJ}">File an income tax objection</a> page says the same choice in plain language: one year after the tax filing deadline for the return, or 90 days from the date on the notice of assessment or determination, whichever is later.</p>
    <p>The CRA's <a href="${TREE}">income tax objections decision tree</a> names the filing deadlines it is using for that one-year count: April 30 or June 15. For the 2025 return, the CRA's <a href="${DATES}">filing due dates page</a> puts most people on April 30, 2026. If you or your spouse or common-law partner carried on a business in 2025, and the business expenditures were not mostly a tax shelter, that page moves the filing date to June 15, 2026. The balance owing is still due on April 30, 2026. One year after those filing deadlines is April 30, 2027, or June 15, 2027 if the June filing date applied.</p>
    <p>Two disputes do not get the "later of" rule. The objection page says a dispute about contributions to a TFSA or an RRSP has a deadline of 90 days from the date on the notice of assessment. A corporation's deadline on that page is 90 days from the notice, with no one-year alternative.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration: objection deadlines built from example notice dates for a 2025 return</caption>
            <thead><tr><th>Illustration notice date</th><th>90 days after that date</th><th>One year after the filing deadline</th><th>Deadline used (the later day)</th></tr></thead>
            <tbody>
                <tr><td>Illustration, April 30 filer, notice dated May 10, 2026</td><td>August 8, 2026</td><td>April 30, 2027</td><td>April 30, 2027</td></tr>
                <tr><td>Illustration, April 30 filer, notice dated January 20, 2027</td><td>April 20, 2027</td><td>April 30, 2027</td><td>April 30, 2027</td></tr>
                <tr><td>Illustration, April 30 filer, notice dated March 15, 2027</td><td>June 13, 2027</td><td>April 30, 2027</td><td>June 13, 2027</td></tr>
                <tr><td>Illustration, June 15 filer, notice dated February 1, 2027</td><td>May 2, 2027</td><td>June 15, 2027</td><td>June 15, 2027</td></tr>
                <tr><td>Illustration, June 15 filer, notice dated April 1, 2027</td><td>June 30, 2027</td><td>June 15, 2027</td><td>June 30, 2027</td></tr>
            </tbody>
        </table>
    </div>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration deadline table that adds 90 days to example notice dates and then takes the later of that day and one year after the 2025 filing deadline (April 30, 2027 or June 15, 2027), plus a decision table that separates an objection from a change request, taxpayer relief and an extension application using the CRA's own tests.</p>
    <p>Read the date on the notice you actually received. The Act counts 90 days after the day of sending. The CRA page counts 90 days from the date on the notice. When those two days differ, the statute is the one that sets the legal limit. The table above is an illustration of the arithmetic on made-up notice dates, not a calculation for a real file.</p>
    <p>An early notice is the situation people mis-time. On the illustration row with a notice dated May 10, 2026, 90 days lands on August 8, 2026, but one year after an April 30, 2026 filing deadline is April 30, 2027, and April 30, 2027 is later. Objecting "within 90 days" of that May notice would be early, not late. A spring notice in 2027 can flip the result: the illustration notice dated March 15, 2027 produces a 90-day day of June 13, 2027, which is later than April 30, 2027.</p>

    <h2 id="notices">Which notices can you object to?</h2>
    <p>Only four kinds. The objection page lists a notice of assessment, a notice of reassessment, a notice of determination and a notice of redetermination. That list includes notices about benefits and credits, including the Canada Groceries and Essentials Benefit, the Canada child benefit, the disability tax credit, and provincial or territorial credits.</p>
    <p>You cannot object to a statement of account, and you cannot object to a proposal letter from an auditor that explains proposed changes. Wait for the notice that follows. If you are in a loss position, the same page says there is nothing to object to until you have a notice of loss determination, which you ask for by writing to your tax services office or tax centre. If the CRA assessed you for someone else's debt, call the number on the memorandum assessment before you object.</p>
    <p>A reassessment can usually be objected to on any item. The page says that in a few situations you can object only to the matter that caused the reassessment, and that Appeals will tell you if that limit applies. You also cannot object to an issue you waived in writing.</p>
    <p>Missing a slip, or claiming a credit you forgot, is not this process. That is a change to the return, covered in <a href="/blog/change-tax-return-refile-t1-adj/">how to change a return the CRA has already assessed</a>. The decision tree says that if a change request is already in progress, waiting for it can be faster than objecting, and that missing the objection deadline because you were trying to get the return adjusted is a reason you can raise in an extension application.</p>

    <h2 id="file">How do you file the objection?</h2>
    <p>Three ways, all on the objection page: online, through an authorized representative, or by mail or fax. Online, sign in to My Account for Individuals or My Business Account and select "Register my formal dispute" (notice of objection). The page says you receive a case number automatically, and that you need that number when you send documents. Supporting documents go in through "Submit documents online." The objection goes to the Appeals Division for validation and review. A representative uses Represent a Client and the same "Register my formal dispute" item. Our <a href="/blog/cra-my-account-guide/">CRA My Account guide</a> covers getting into the account in the first place.</p>
    <p>By mail or fax, the objection page tells you to print and complete Form T400A, Objection – Income Tax Act, and send it to the Chief of Appeals at your Appeals Intake Centre. It also says you can mail or fax a signed letter that sets out the facts and reasons. The address it prints is:</p>
    <p>Chief of Appeals, Appeals Intake Centre, 1050 Notre Dame Avenue, Sudbury ON P3A 5C1. The fax numbers on that page are 705-670-6649 and 1-866-443-4955, and 604-587-2672 and 1-866-489-6832. The page does not assign those numbers to provinces. Use the pair that matches any instruction on your own notice, and keep the transmission record.</p>
    <p>There is a conflict in the CRA's own pages, and it matters. The <a href="${T400A}">T400A form page</a> says the form was cancelled as of 2026-10-26, which is October 26, 2026, and replaced with RC592, Notice of Objection. The <a href="${RC592}">RC592 page</a> is the live form page. It says you must download the fillable PDF and open it in Acrobat Reader 10 or higher. Until the how-to page is updated, do not treat a cancelled T400A PDF as the current form. File online, send RC592, or send the signed letter the how-to page still accepts. Section 165 says a notice of objection is served by being addressed to the Chief of Appeals and delivered or mailed, and it also says the Minister may accept a notice that was not served in that manner. A letter that states the facts, the reasons and the year is what the Act asks for.</p>

    <h2 id="include">What has to be in the objection?</h2>
    <p>The objection page says you must explain what you are objecting to and why you disagree, and include all relevant facts and supporting documentation. Section 165 uses the same standard: the reasons for the objection and all relevant facts, in writing. An objection that leaves out the documents tends to stall, because the page says the file can take longer if the CRA has to ask for missing information.</p>
    <p>Large corporations have an extra statutory burden. The objection page says they must describe each issue, specify the relief sought for each issue, and give the facts and reasons for each issue. If you held back documents during an audit and attach them for the first time to the objection, the page says that information may be sent back to the area that issued the assessment for a second look. That is a reason to answer an audit letter when it arrives. What to keep, and for how long, is the <a href="/blog/tax-record-keeping/">record-keeping guide</a>. How an audit letter differs from an objection is the <a href="/blog/cra-audit-guide/">audit guide</a>.</p>
    <ul class="checklist">
        <li>The notice you are disputing: type, date and tax year.</li>
        <li>Each amount or determination you disagree with, and the result you say is correct.</li>
        <li>The facts, in the order they happened, and the reasons you say the assessment is wrong.</li>
        <li>Copies of the records that support those facts. Keep the originals.</li>
        <li>Your name, address and the account number the notice uses, so the file matches.</li>
        <li>If you are late, a separate explanation of why, sent with the objection.</li>
    </ul>

    <h2 id="wait">How long does the Appeals Division take?</h2>
    <p>As long as the complexity level the CRA assigns, and the published times are averages, not a promise. The objection page says files are resolved case by case. The count of days includes time the file is with the Government of Canada and excludes time you take to send more information.</p>
    <p>The CRA's <a href="${TIMES}">processing times and complexity page</a>, read November 30, 2026, gives these income-tax figures. Low-complexity objections resolved in September 2026 were completed in an average of 153 days. The page describes those as individual tax credits, personal deductions, the Canada child benefit and the disability tax credit. The majority of low-complexity files being assigned to an appeals officer had been received in February 2026. In the 2024–2025 fiscal year the CRA met its low-complexity service standard 76% of the time. The page does not print the target number of days inside that standard.</p>
    <p>Medium-complexity objections resolved in September 2026 averaged 386 days. The page describes those as business expenses, partnerships, more complex individual issues, and small and medium corporation issues. Most of the medium-complexity files being assigned had been received in May 2025. The medium-complexity standard was met 71% of the time in 2024–2025. High-complexity files are a different scale: the page says they are only 2% to 3% of the objections workload and may take over 690 days. It describes them as large corporations, complex transactions, transfer pricing, general anti-avoidance assessments and tax-avoidance schemes. Both the objection page and the processing page say intake is higher than normal, including objections tied to the 2020 Phoenix pay damages agreement, and that some files will take longer.</p>
    <p>To see where a filed objection sits, the processing page points to Progress Tracker in My Account, My Business Account or Represent a Client. If you do not have an appeals officer's number, the objection enquiries line on that page is 1-800-959-5513, and from outside Canada 613-940-8563, collect calls accepted. Calling does not pause the deadline to object or to appeal.</p>

    <h2 id="pay">Do you have to pay the tax while the objection is open?</h2>
    <p>Usually not, for income tax that is actually in dispute, but interest does not stop. The objection page says that in most cases you do not have to pay income tax amounts in dispute until the CRA finishes its review. It lists the exceptions in the same paragraph. Taxes you had to withhold and remit must be paid on time, and the CRA will not postpone collection of those. A charitable-donation credit claimed under a gifting tax shelter requires payment of half the amount in dispute. A large corporation pays half the disputed amount when it files the objection. <a href="${S225}">Section 225.1</a> is the collection rule behind that page: for 90 days after a notice is sent, and then while a notice of objection is outstanding, the Minister is barred from a listed set of collection actions on the amount in controversy. Those actions include suing, certifying the debt, and requiring a third party to pay the CRA. The bar lasts until 90 days after the CRA sends notice that it confirmed or varied the assessment. Amounts that had to be withheld and remitted are outside that bar, which matches the webpage.</p>
    <p>The same section defines a large corporation, for this purpose, as one whose taxable capital employed in Canada, counted with related corporations, exceeds $10 million. For those corporations, and for a tax-shelter gift, the Act lets the CRA collect half even while the dispute is open. The webpage's "half" and the Act's one-half are the same rule.</p>
    <p>Interest keeps accruing on an amount owing while it is in dispute. The objection page says you can pay all or part of the disputed amount to limit further interest. If you have already paid, and 120 days pass with no decision, you can ask for a refund of the amount in dispute. Refunds tied to charitable-donation objections or large corporations are limited to half the amount in dispute. After a decision, you pay whatever is no longer in dispute, and the page says collection action is usually delayed for 90 days after the decision is sent. None of that delay cancels interest.</p>

    <h2 id="extension">What if the objection deadline has already passed?</h2>
    <p>You apply for an extension, and you do it within one year after the objection deadline. The objection page says you can apply if you missed the deadline because you were trying to resolve the issue with the office that issued the assessment, or because of circumstances beyond your control. You can send the extension request at the same time as the objection. It goes to the Chief of Appeals at the Appeals Intake Centre, and it has to explain why the objection was late and still give the facts and reasons.</p>
    <p><a href="${S166}">Section 166.1</a> is stricter than a short summary. The Minister cannot grant the application unless it was made within one year after the objection deadline, and unless you show three things: that within the original deadline you were unable to act or to instruct someone to act, or you had a real intention to object; that granting the application would be just and equitable; and that you applied as soon as circumstances permitted. The decision tree's point about waiting on a change request fits the "intention to object" branch, but it is not an automatic extension. If the Minister refuses, the next step is an application to the Tax Court to extend time, which is a court filing rather than another letter to Appeals.</p>

    <h2 id="court">When can you appeal to the Tax Court of Canada?</h2>
    <p>After the objection, not instead of it. The CRA's <a href="${COURT}">appeal-to-court page</a> says you must send a notice of objection first. The review ends in a reassessment, a confirmation or a redetermination. If you still disagree, you can appeal to the Tax Court of Canada, which sits in major centres across the country and hears income-tax appeals under an informal procedure and a general procedure. The page sends you to the Court for the dollar rules that separate those two procedures. It does not print the cutoff on the CRA page, so this guide does not guess it.</p>
    <p>You have 90 days from the date on the CRA's notice of confirmation, reassessment or redetermination to appeal. You may also appeal if the CRA has not decided within 90 days after you filed the income tax objection. <a href="${S169}">Section 169</a> says the same thing: appeal after the Minister has confirmed or reassessed, or after 90 days from service of the objection with no notification, and not later than 90 days after the Minister's notice. If you miss the appeal deadline, the CRA page says you can ask the Tax Court for an extension, and that for income tax you have one year and 90 days from the date of the confirmation, reassessment or redetermination to make that application. The tests the page lists are that, within the appeal period, you could not appeal or have someone appeal for you, or you intended to appeal; that it would be fair to grant the application; that you applied as soon as you could; and that you have reasonable grounds.</p>
    <p>There is no filing fee for an informal-procedure appeal. The general procedure has a fee based on the amount in dispute, and the page points to the Court's own fee schedule rather than printing the amounts. For an income-tax appeal the CRA says it will usually postpone collection of amounts in dispute until the Court decides, with the same kind of exception for taxes that had to be withheld and remitted. Interest continues in every case. You can pay some or all of it to limit interest, and the page says a successful appeal produces a refund with interest. A Tax Court judgment can be appealed to the Federal Court of Appeal. A further appeal to the Supreme Court of Canada needs leave.</p>
    <p>The appeal page also notes that the Time Limits and Other Periods Act (COVID-19) allowed a temporary extension of some of these deadlines in some cases, and it tells you to check the Tax Court site for any deadline that still depends on that statute. Do not assume a pandemic extension is still open in 2026 without reading the Court's current notice.</p>

    <h2 id="which">Is it an objection, a change, relief, or an extension?</h2>
    <p>Use the path that matches what you are actually asking the CRA to do. An objection disputes the assessment. A change request corrects the return. Taxpayer relief asks for penalties or interest to be cancelled without rewriting the tax. An extension asks permission to object late. Mixing them up is how deadlines get missed.</p>
    <div class="table-wrapper">
        <table>
            <caption>Which CRA path matches the problem (from the objection page, the decision tree, and the Act)</caption>
            <thead><tr><th>What you want</th><th>Path</th><th>The rule that points there</th></tr></thead>
            <tbody>
                <tr><td>The facts on the return were incomplete or a slip was missed</td><td>Change the return</td><td>The decision tree points you to the change-your-return process before an objection</td></tr>
                <tr><td>The facts are complete and you say the law was applied wrongly</td><td>Notice of objection</td><td>Section 165, within the later of the two dates for an individual or graduated rate estate</td></tr>
                <tr><td>You accept the tax and want penalties or interest cancelled</td><td>Taxpayer relief</td><td>The objection page says the CRA can grant that relief only in certain circumstances. See <a href="/blog/cra-taxpayer-relief-penalties-interest/">how to ask</a></td></tr>
                <tr><td>The objection deadline has passed and you still want a dispute</td><td>Extension application, with the objection attached</td><td>Section 166.1, within one year after the missed deadline, and only if the statutory tests are met</td></tr>
                <tr><td>Appeals confirmed the assessment and you still disagree</td><td>Tax Court appeal</td><td>90 days from the confirmation, or 90 days after the objection if no decision arrived</td></tr>
            </tbody>
        </table>
    </div>
    <p>The dates that drive the first two rows sit on the <a href="/blog/cra-deadlines/">deadline guide</a> and the <a href="/blog/tax-planning-calendar/">tax calendar</a>. If the dispute is large enough that you want someone else to sign the objection, the <a href="/blog/working-with-tax-professional/">guide to working with a tax professional</a> is about hiring, not about the legal deadline. Hiring someone does not move the 90-day or one-year date.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can a second tax return replace a notice of objection?</h3>
    <p>No. A second return is not how you dispute an assessment. File a notice of objection, or ask for a change if the problem is a missing fact rather than a disagreement.</p>
    <h3>Does the 90-day count start on the day the notice arrives in the mail?</h3>
    <p>The Act counts 90 days after the day of sending. The CRA page counts 90 days from the date on the notice. Use the date printed on the notice unless you have proof the notice was sent on a different day.</p>
    <h3>Is the deadline shorter for a TFSA contribution assessment?</h3>
    <p>Yes. The objection page says a TFSA or RRSP contribution objection is due 90 days from the notice, without the one-year alternative that applies to an ordinary individual assessment.</p>
    <h3>Does filing the objection stop interest?</h3>
    <p>No. The objection page says interest continues on an amount owing while it is in dispute. Paying the disputed amount limits further interest. A refund is available later if you succeed.</p>
    <h3>What if no appeals officer calls?</h3>
    <p>Check Progress Tracker in My Account. The processing page's objection line is 1-800-959-5513. Silence does not extend the deadline to appeal once a confirmation is issued, and it does not extend the original objection deadline.</p>
    <h3>Where does a late-filing penalty fit?</h3>
    <p>A penalty for filing the return late is a different charge from the assessment you may want to dispute. How that penalty is calculated is covered in <a href="/blog/late-filing-penalty-canada/">the late-filing penalty guide</a>. Cancelling it is taxpayer relief, not an objection, unless you are disputing the underlying tax.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OBJ}">Canada Revenue Agency: File an income tax objection</a>, reviewed November 30, 2026</li>
        <li><a href="${TREE}">Canada Revenue Agency: Income tax objections decision tree</a>, reviewed November 30, 2026</li>
        <li><a href="${DATES}">Canada Revenue Agency: Filing due dates for the 2025 tax return</a>, reviewed November 30, 2026</li>
        <li><a href="${T400A}">Canada Revenue Agency: T400A Notice of Objection (cancelled)</a>, reviewed November 30, 2026</li>
        <li><a href="${RC592}">Canada Revenue Agency: RC592 Notice of Objection</a>, reviewed November 30, 2026</li>
        <li><a href="${TIMES}">Canada Revenue Agency: Processing times and complexity levels, income tax and GST/HST objections</a>, reviewed November 30, 2026</li>
        <li><a href="${COURT}">Canada Revenue Agency: File an appeal to the Court, income tax or GST/HST</a>, reviewed November 30, 2026</li>
        <li><a href="${S165}">Justice Laws: Income Tax Act, section 165</a>, current to 2026-11-12, reviewed November 30, 2026</li>
        <li><a href="${S166}">Justice Laws: Income Tax Act, section 166.1</a>, current to 2026-11-12, reviewed November 30, 2026</li>
        <li><a href="${S169}">Justice Laws: Income Tax Act, section 169</a>, current to 2026-11-12, reviewed November 30, 2026</li>
        <li><a href="${S225}">Justice Laws: Income Tax Act, section 225.1</a>, current to 2026-11-12, reviewed November 30, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a return the CRA has already assessed</a></li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account: register, sign in and what to check</a></li>
        <li><a href="/blog/cra-audit-guide/">What to do if the CRA audits you</a></li>
        <li><a href="/blog/cra-deadlines/">CRA deadlines for the filing year</a></li>
        <li><a href="/blog/tax-record-keeping/">What tax records to keep</a></li>
        <li><a href="/blog/late-filing-penalty-canada/">How the late-filing penalty is calculated</a></li>
        <li><a href="/blog/cra-taxpayer-relief-penalties-interest/">How to ask the CRA to cancel penalties and interest</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Most objections start because the first return was incomplete.</strong></p>
        <p>The Canadian Optimizer Tax Guide covers the deductions and credits that belong on the return the first time, with the lines to put them on, so the assessment you receive is one you can live with.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/voluntary-disclosures-program-canada/">CRA Voluntary Disclosures Program: how to fix past tax mistakes</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const craNoticeOfObjectionPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'filing-cra',
  slug: 'cra-notice-of-objection',
  title: 'How to File a Notice of Objection With the CRA',
  excerpt:
    'How to file a CRA notice of objection: the later of 90 days and one year after the filing deadline, My Account, Form RC592, what happens at Appeals, and the Tax Court route.',
  content,
});
