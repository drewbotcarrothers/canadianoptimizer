import { batchFooter, batchPost } from './types';

const D = '2026-12-06';
const HUB = '/category/budgeting-saving/banking/';
const FILE = 'https://www.canada.ca/en/financial-consumer-agency/services/complaints/file-complaint-financial-institution.html';
const ECB = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-banking/external-complaint-bodies.html';
const RIGHTS = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-banking/make-complaint.html';
const NEWS = 'https://www.canada.ca/en/financial-consumer-agency/news/2024/10/canadians-now-have-a-single-external-complaints-body-for-banking.html';
const GUIDE = 'https://www.canada.ca/en/financial-consumer-agency/services/industry/commissioner-guidance/complaint-handling-procedures-banks.html';
const S62743 = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.43.html';
const S62749 = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.49.html';
const REG14 = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/section-14.html';
const S62765 = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.65.html';

const disclaimer = `General education, not legal advice. Deadlines and the external-complaints rules come from the Bank Act, the Financial Consumer Protection Framework Regulations, and the Financial Consumer Agency of Canada pages linked below, all read on December 6, 2026. The Bank Act and the regulations are current to November 12, 2026. The January 6, 2026 complaint in the deadline table is an illustration, not a real file. The revised complaint-handling guideline is published with an effective date of June 23, 2027, so expectations in it are not described here as rules already in force. A bank's own process page can add steps. Read that page, and get legal advice if a court limitation period may be running.`;

const content = `<div class="container">

    <div class="hook">
        A fee, a hold, or a payment that went to the wrong place is a complaint, and the bank has a clock. <span class="highlight">The prescribed period is 56 days after the day the bank receives it.</span> This guide, in our <a href="${HUB}">banking and accounts hub</a>, is the internal path, the day you can go to the Ombudsman for Banking Services and Investments, what the Financial Consumer Agency of Canada will not do, and the records worth keeping.
    </div>

    <p>File with the bank first. <a href="${REG14}">Section 14 of the Financial Consumer Protection Framework Regulations</a> sets 56 days after the day the bank receives the complaint. You may go to the Ombudsman for Banking Services and Investments on the earlier of a written response that closes the file, or more than 56 calendar days since you filed, on <a href="${FILE}">FCAC's how-to page</a>. The Financial Consumer Agency of Canada does not decide the complaint or pay you.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The binding day-count is in the <a href="${REG14}">regulations</a>: 56 days after the day of receipt. FCAC's consumer pages also say 56 days, with slightly different surrounding words. Count from the date on the bank's written acknowledgement.</li>
            <li>The external complaints body for banks is OBSI. You do not wait for a second internal "ombudsman." <a href="${S62743}">Section 627.43</a> bars the bank from using that word for its own staff.</li>
            <li><a href="${S62749}">Section 627.49</a> says the external complaints body must explain in writing within 30 days if the complaint is outside its terms. That body is OBSI. A final written recommendation is due no later than 120 days after it has the information it needs. A public summary follows within 90 days.</li>
            <li>FCAC supervises the system. It does not award the refund. A revised <a href="${GUIDE}">guideline</a> that expects a document titled "Notice of Final Decision" takes effect on June 23, 2027.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#first">File with the bank</a></li>
            <li><a href="#days">The bank's deadline</a></li>
            <li><a href="#obsi">When OBSI can take it</a></li>
            <li><a href="#fcac">What FCAC does</a></li>
            <li><a href="#one">One external complaints body</a></li>
            <li><a href="#records">Records and a letter template</a></li>
            <li><a href="#invest">Bank complaint or investment complaint</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="first">Where do you start a bank complaint?</h2>
    <p>With the bank, not with the regulator. <a href="${FILE}">FCAC's how-to page</a> says to file with the bank directly, and that FCAC does not resolve individual complaints. It can explain the steps. The same page says each bank publishes its own process, usually on its website and at branches, and that you can usually expect two internal steps. Those two steps are the bank's process. They are not a second organization.</p>
    <p><a href="${S62743}">Section 627.43 of the Bank Act</a> requires the institution to have procedures, satisfactory to the Commissioner, for dealing with complaints within the prescribed period. It must designate an officer or employee in Canada to implement those procedures, and one or more officers or employees in Canada to receive and deal with complaints. It must not use a misleading term for that internal process, including a term that suggests independence, "such as the term 'ombudsman' or any other term with a similar meaning." If a bank employee offers to send you to the bank's own ombudsman, ask for the name of the external complaints body instead. For a bank, that body is OBSI.</p>
    <p>When you complain, <a href="${S62743}">section 627.43</a> says the institution must give you a written acknowledgement of the date it received the complaint, the information <a href="${S62765}">section 627.65</a> requires it to make public, and any other information you need in order to follow its procedures. Section 627.65 is that public list: the procedures, the name of the external complaints body and how to contact it, and the Agency's mailing address, website and telephone number. The Act does not print a number of days for how fast that acknowledgement must go out. A shorter acknowledgement deadline is not published in section 627.43. The date on the acknowledgement is the date you should use when you count.</p>
    <p>Find the process before you phone. FCAC's page says it is usually on the bank's site and in branches, and that the bank must give you the information and explain how to move through each step. A branch conversation that is not written down is a weak start. The page's own tip is to record the date, the employee's name and what was discussed. Put the complaint in the channel the bank's process names, and keep the copy the electronic channel gives you back.</p>

    <h2 id="days">How many days does the bank get?</h2>
    <p>56 days, with four official wordings that are not identical. The regulation is the prescribed period. The consumer pages describe the same duty in plainer sentences. Read them side by side rather than averaging them.</p>
    <div class="table-wrapper">
        <table>
            <caption>Complaint deadlines printed by the regulations, the Bank Act and FCAC</caption>
            <thead><tr><th>What</th><th>The words on the page</th><th>Source</th></tr></thead>
            <tbody>
                <tr><td>Prescribed period</td><td>56 days after the day on which the complaint is received</td><td><a href="${REG14}">Regulations, section 14</a></td></tr>
                <tr><td>Rights page</td><td>A written final response within 56 days after the bank receives the complaint</td><td><a href="${RIGHTS}">FCAC, filing a complaint: your rights</a></td></tr>
                <tr><td>How-to page</td><td>A detailed written response within 56 calendar days from when you first made the complaint. A tracking line on the same page says within 56 days after you first made it</td><td><a href="${FILE}">FCAC, how to file</a></td></tr>
                <tr><td>Go to OBSI</td><td>The earlier of more than 56 calendar days since you first filed, or a detailed written response that closed the file</td><td><a href="${FILE}">FCAC, how to file</a> and <a href="${ECB}">FCAC, external complaints body</a></td></tr>
                <tr><td>Outside OBSI's terms</td><td>Written reasons within 30 days after OBSI receives the complaint</td><td><a href="${S62749}">Bank Act, section 627.49</a></td></tr>
                <tr><td>OBSI's recommendation</td><td>A final written recommendation no later than 120 days after OBSI has all the information it requires</td><td><a href="${S62749}">Bank Act, section 627.49</a></td></tr>
                <tr><td>Public summary</td><td>Within 90 days after the final recommendation, a summary on OBSI's website, free of charge</td><td><a href="${S62749}">Bank Act, section 627.49</a></td></tr>
            </tbody>
        </table>
    </div>
    <p>The regulation counts from receipt: "56 days after the day on which the complaint is received." The <a href="${RIGHTS}">rights page</a> says a written final response within 56 days after the bank receives it. The <a href="${FILE}">how-to page</a> says a detailed written response within 56 calendar days from when you first made the complaint, and later says the bank must give you a written response within 56 days after you first made it. If you sent the complaint on a Friday and the bank's acknowledgement says Monday, those phrases can point at different calendar days. Use the date the acknowledgement names as the day of receipt, and treat section 14 as the prescribed period.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> the four official wordings of the 56-day rule in one table, an illustration that adds 56 days to a made-up receipt date of January 6, 2026, and a letter template that follows FCAC's list of what to write down. The revised guideline's June 23, 2027 effective date is kept separate from the rule that is already in the regulations.</p>
    <div class="example-box">
        <strong>Illustration: complaint received January 6, 2026</strong>
        <p>This receipt date is made up. It is not a file at a bank. Adding 56 days to January 6, 2026, which is the <a href="${REG14}">regulation's</a> "56 days after the day" wording, lands on March 3, 2026. That is the illustration's end of the prescribed period if the acknowledgement says the bank received the complaint on January 6, 2026. The how-to page's phrase "within 56 calendar days from when you first made the complaint," and the phrase "more than 56 calendar days since you first filed," are different sentences. Do not assume they fall on March 3, 2026 unless the acknowledgement date and the day you sent the complaint are the same day. If the bank closes the file with a detailed written response before that period ends, the <a href="${ECB}">external-complaints page</a> says you may contact OBSI then, on the earlier of the two dates.</p>
    </div>
    <p>FCAC has also published a <a href="${GUIDE}">guideline on complaint-handling procedures</a>. The page is dated January 27, 2022, revised June 23, 2026, and effective June 23, 2027. Until that effective date, do not treat its expectations as the statute. From June 23, 2027, the guideline says FCAC expects a written acknowledgement without delay, in a notice that includes the date of receipt, and a written "Notice of Final Decision" when the bank's internal process is finished. It also says FCAC expects the 56-day prescribed period not to be paused. None of that replaces section 14. It is the supervisor's reading of how banks should run the period the regulation already sets.</p>

    <h2 id="obsi">When can you take the complaint to OBSI?</h2>
    <p>On the earlier of two dates, in the words of the <a href="${ECB}">external-complaints page</a> and the <a href="${FILE}">how-to page</a>. One date is when it has been more than 56 calendar days since you first filed with the bank. The other is when the bank has provided a detailed written response and closed the file. You may contact OBSI on those dates. The how-to page says you can generally escalate inside the bank. It does not say you must finish every later internal step before you do. You may escalate inside the bank while the 56 days are running. That is optional speed, not an extra legal wait.</p>
    <p><a href="${S62749}">Section 627.49</a> is what OBSI must do once it has the complaint. Its services are free of charge and available in English and French. If all or part of the complaint is outside its terms of reference, it must give written reasons, and the name of anyone else you could complain to, within 30 days after the day it receives the complaint. The how-to page says the same 30 calendar days. It must deal impartially with complaints the bank has not resolved to your satisfaction, or has not dealt with inside the prescribed period. No later than 120 days after the day it has all the information it requires, it must make a final written recommendation to you and to the bank. Within 90 days after that recommendation, it must post a summary on its website, free of charge, including the nature of the complaint, the bank's name, any compensation, and the reasons.</p>
    <p>A recommendation is not a court judgment. The external-complaints page says OBSI can recommend a resolution, and that if OBSI cannot resolve the complaint you may consult a legal professional, which can cost money. The Act requires OBSI to tell the Commissioner, without delay, when an institution does not comply with a final recommendation. "Without delay" is not a number of days. A day-count for that report is not published in that paragraph. Court limitation periods are provincial and are not printed on these FCAC pages. If the dollars are large, or the events are old, get advice on the limitation period before you treat OBSI as the only route. Using the complaint process is not described on these pages as a pause of a lawsuit deadline.</p>
    <p>OBSI also handles many investment complaints, on a different firm-response window. That path, including what CIPF covers if a dealer fails, is the <a href="/blog/advisor-complaint-obsi-cipf-canada/">advisor, OBSI and CIPF guide</a>. Do not paste this page's 56-day bank period onto a complaint about advice at an investment dealer.</p>

    <h2 id="fcac">What does FCAC do with your complaint?</h2>
    <p>It does not decide it and it does not pay you. The <a href="${FILE}">how-to page</a> says FCAC does not resolve individual complaints. The <a href="${NEWS}">November 1, 2024 news release</a> says consumers can report complaints to FCAC, and that the agency does not resolve individual disputes. It uses what people report to supervise banks and to watch for patterns. Reporting to FCAC can matter for the next person's problem. It is not a substitute for the bank's process or for OBSI, and it is not how a refund gets ordered.</p>
    <p>FCAC's job on this system is supervision. The news release says the agency supervises banks and the external complaints body against their legal obligations, including a fair, timely and accessible complaint process. If you want a person to look at your facts and recommend a result, that person is inside the bank's process and then, if you escalate, at OBSI. If you want the rule enforced across banks, that is FCAC. Sending the same letter only to FCAC, and not to the bank, skips the only clock that makes OBSI available.</p>
    <p>A provincial credit union is outside this federal path. The how-to page says the process may differ and points you to the provincial or territorial regulator. This page does not print those provincial day-counts. A deposit that has already been transferred to the Bank of Canada as unclaimed is a claim for the money, covered in the <a href="/blog/unclaimed-bank-balances-canada/">unclaimed-balances guide</a>, not a complaint about a fee. A bank failure is deposit insurance, covered in the <a href="/blog/cdic-coverage-explained-canada/">CDIC guide</a>. If the real problem is that the debt cannot be paid, the legal options are a different decision, covered in <a href="/blog/consumer-proposal-vs-bankruptcy-canada/">consumer proposal versus bankruptcy</a>.</p>

    <h2 id="one">Is there still more than one banking ombudsman?</h2>
    <p>No, for a complaint you start now at a bank. The <a href="${NEWS}">November 1, 2024 release</a> says OBSI assumed its responsibilities that day as the single external complaints body for federally regulated banks. All of those banks must be members of OBSI. Before that, a bank could use OBSI or the ADR Chambers Banking Ombuds Office. The release names the six banks that had used ADR Chambers and have transferred to OBSI: Royal Bank of Canada, TD Bank, Scotiabank, National Bank of Canada, Tangerine Bank and Digital Commerce Bank. ADR Chambers, the release says, will finish complaints it had already received that remained open as of November 1, 2024. A new complaint goes to OBSI even if your bank used the other office in 2023.</p>
    <p>The <a href="${ECB}">external-complaints page</a>, read today, names OBSI as the external complaints body and says all banks and federal credit unions must be members. It does not tell you to pick between two offices. If a bank's PDF still names ADR Chambers for new complaints, use the process the bank is required to offer and escalate to OBSI on the dates above. The membership rule is the release and the external-complaints page, not an old brochure.</p>

    <h2 id="records">What should you keep, and how should the letter be built?</h2>
    <p>The <a href="${FILE}">how-to page</a> says to write down the key facts, the dates, the names and the outcome you want, such as a refund or a correction. Its tip is to note each conversation's date, the employee's name and what you discussed. Add the written acknowledgement, because that document is where section 627.43 puts the receipt date. Keep the detailed written response, or the note that the period passed with none. Keep screen captures of the transaction, the fee line and the account number you are actually disputing. A later OBSI file is built from those pages, not from memory.</p>
    <div class="example-box">
        <strong>Template: structure of a complaint to the bank</strong>
        <p>This is a blank structure, not a letter anyone sent and not a description of a real dispute. Replace the brackets. Do not invent a dollar figure you cannot point to on a statement.</p>
        <ol>
            <li>Your name, the last four characters of the account or card, and the branch or the online profile the bank will recognize. State that you are the account holder, or say what authority you have if you are writing for someone else.</li>
            <li>One sentence on what happened, with the dates of the transaction and of any call or message you already sent. Name the employee if you have it.</li>
            <li>The result you want: a reversal, a correction, a letter for your file, or a specific amount copied from the statement. Attach the page of the statement. Do not attach your whole history.</li>
            <li>A request for the written acknowledgement of the date the bank received this complaint, and for the name of the person designated to deal with it. Ask the bank to point you to its published complaint process.</li>
            <li>A sentence that you want a detailed written response, and that you understand you can go to the Ombudsman for Banking Services and Investments if the file is closed or the prescribed period ends.</li>
        </ol>
        <p>Send it through the channel the bank's process names. Save the confirmation. When the acknowledgement arrives, write the receipt date on the front of your folder and count from that date using section 14. If you are not satisfied with the written response, or the period ends with none, use OBSI's intake rather than starting a new letter at the branch that pretends the first one did not exist.</p>
    </div>
    <p>A product you are unhappy with for ordinary reasons, such as a monthly fee you agreed to and can see on the <a href="/blog/best-no-fee-chequing-account-canada/">no-fee chequing comparison</a>, is not automatically a complaint the bank must reverse. The complaint is for something that went wrong: a fee that does not match the agreement, a payment the bank mishandled, a hold it will not explain. Switching accounts can still be the practical fix while the complaint runs. An online bank's day-to-day limits are a product choice, which is what the <a href="/blog/eq-bank-review/">EQ Bank review</a> and the <a href="/blog/koho-review/">KOHO review</a> are for. They are not a complaint procedure.</p>

    <h2 id="invest">Is this the same path as a complaint about an advisor?</h2>
    <p>No. This page is a complaint about a bank: a deposit account, a card, a loan, a mortgage, a payment. The <a href="/blog/advisor-complaint-obsi-cipf-canada/">advisor guide</a> is a complaint about advice or about property missing at an investment firm, and it is where CIPF belongs. OBSI's name appears in both places because it is the external complaints body for banks and it also takes investment complaints. The firm you write to first is different, and the day-count you read on this page is the bank count in section 14. If the product sits at a dealer the bank owns, rather than on the bank's own deposit contract, start with the advisor guide and the firm's complaint page before you assume section 14 is the clock.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can FCAC order the bank to refund me?</h3>
    <p>No. <a href="${FILE}">FCAC's how-to page</a> says the agency does not resolve individual complaints. The refund conversation happens with the bank and, if you escalate, with OBSI, which can recommend a resolution. Reporting the story to FCAC helps its supervision. It is not the order.</p>
    <h3>Do you have to wait out the whole period?</h3>
    <p>Not if the bank sends a detailed written response and closes the file sooner. The <a href="${ECB}">external-complaints page</a> says you may contact OBSI on the earlier of that closing response and more than 56 calendar days since you first filed. The prescribed period in <a href="${REG14}">section 14</a> is still 56 days after the day of receipt. Leaving early is allowed when the file is closed. It is not allowed simply because you are tired of the branch on day ten.</p>
    <h3>What if the bank calls its complaints desk an ombudsman?</h3>
    <p><a href="${S62743}">Section 627.43</a> says the bank must not use "ombudsman," or a similar word, for its own procedures or for the employees who run them. The external body is OBSI. Ask which of the two you are being offered. Only OBSI is outside the bank.</p>
    <h3>Does OBSI's recommendation deadline start when the form is submitted?</h3>
    <p>Not on the statute's wording. <a href="${S62749}">Section 627.49</a> says no later than 120 days after the day OBSI has all the information it requires to deal with the complaint. The how-to page says within 120 calendar days after OBSI receives the information needed. A file that is missing the bank's response, or the statement, has not started that 120-day count just because you opened it.</p>
    <h3>What about a complaint already open at ADR Chambers?</h3>
    <p>The <a href="${NEWS}">November 1, 2024 release</a> says ADR Chambers will complete complaints it received that were still open as of that date. A complaint you file now goes to OBSI. The six banks named in the release have transferred their membership.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${REG14}">Financial Consumer Protection Framework Regulations, section 14, period for dealing with complaints</a>, reviewed December 6, 2026. Regulations current to November 12, 2026.</li>
        <li><a href="${S62743}">Bank Act, section 627.43, procedures for dealing with complaints</a>, reviewed December 6, 2026. Act current to November 12, 2026.</li>
        <li><a href="${S62765}">Bank Act, section 627.65, public disclosure of the complaint procedure</a>, reviewed December 6, 2026</li>
        <li><a href="${S62749}">Bank Act, section 627.49, external complaints body requirements</a>, reviewed December 6, 2026</li>
        <li><a href="${FILE}">FCAC: How to file a complaint with your bank</a>, reviewed December 6, 2026</li>
        <li><a href="${RIGHTS}">FCAC: Filing a complaint with a bank, your rights</a>, reviewed December 6, 2026</li>
        <li><a href="${ECB}">FCAC: Dealing with your bank's external complaints body</a>, reviewed December 6, 2026</li>
        <li><a href="${NEWS}">FCAC news release, November 1, 2024: a single external complaints body for banking</a>, reviewed December 6, 2026</li>
        <li><a href="${GUIDE}">FCAC guideline on complaint-handling procedures for banks</a>, reviewed December 6, 2026. Revised June 23, 2026. Effective June 23, 2027.</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/advisor-complaint-obsi-cipf-canada/">Complaints about an advisor, OBSI and CIPF</a></li>
        <li><a href="/blog/unclaimed-bank-balances-canada/">Unclaimed bank balances</a></li>
        <li><a href="/blog/cdic-coverage-explained-canada/">CDIC coverage, explained</a></li>
        <li><a href="/blog/best-no-fee-chequing-account-canada/">No-fee chequing accounts</a></li>
        <li><a href="/blog/eq-bank-review/">EQ Bank review</a></li>
        <li><a href="/blog/koho-review/">KOHO review</a></li>
        <li><a href="/blog/consumer-proposal-vs-bankruptcy-canada/">Consumer proposal versus bankruptcy</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A refund the bank pays you can still be income, and a fee you never get back is not a deduction just because you complained.</strong></p>
        <p>The 2026 tax guide is the return side of that outcome, not a complaint service.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <h2>More banking and debt guides</h2>
    <ul data-batch-links="2027-01-02">
        <li><a href="/blog/pre-authorized-debits-canada/">Pre-Authorized Debits in Canada: How to Set Up and Cancel Them</a></li>
        <li><a href="/blog/bank-overdraft-canada/">Bank Overdraft Protection in Canada: Costs, NSF Fees and Options</a></li>
    </ul>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const bankComplaintProcessCanadaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'banking',
  slug: 'bank-complaint-process-canada',
  title: 'How to Complain About a Bank in Canada: Steps, Deadlines and the Ombudsman',
  excerpt:
    'Banks have 56 days after they receive a complaint. Here is the internal path, when you can go to OBSI, what FCAC will not decide, and the records to keep.',
  content,
});
