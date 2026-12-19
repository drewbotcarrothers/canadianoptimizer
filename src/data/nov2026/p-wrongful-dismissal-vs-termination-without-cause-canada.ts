import { batchFooter, batchPost } from './types';

const D = '2026-12-19';
const HUB = '/category/earning-more/career-employment-rights/';
const ONT = 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/termination-employment';
const BC = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/termination/quit-fired';
const FED = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/termination.html';
const KEAYS = 'https://decisions.scc-csc.ca/scc-csc/scc-csc/en/item/5667/index.do';
const LIM = 'https://www.ontario.ca/laws/statute/02l24';

const disclaimer = `General education, not legal advice. Ontario notice rules are from the ESA termination guide read December 19, 2026. British Columbia's statement that an employee may sue for wrongful dismissal, and that the Employment Standards Branch cannot give legal advice, is from the quitting-or-getting-fired page read the same day. Federal termination and severance descriptions are from the Labour Program termination page read the same day. The Bardal factors are quoted from the Supreme Court of Canada's reasons in Honda Canada Inc. v. Keays, 2008 SCC 39, as published on the Court's decisions site and read December 19, 2026. Ontario's basic two-year limitation period is section 4 of the Limitations Act, 2002, cited from the statute page. Other provinces have their own limitation statutes, which were not opened. No notice period in months is stated as an entitlement. The illustration weeks are not a package. Speak with an employment lawyer before signing a release.`;

const content = `<div class="container">

    <div class="hook">
        A termination letter can be lawful under the statute and still be short of what a court can award. <span class="highlight">Without-cause termination is the label. Wrongful dismissal is the claim that the notice or pay was not enough.</span> The floor is in the <a href="${HUB}">employment standards and rights hub</a>.
    </div>

    <p>Termination without cause means the job ended for a business reason, with statutory notice or pay where required. Wrongful dismissal is the claim that notice was not reasonable. Ontario's <a href="${ONT}">termination guide</a> sets the statutory floor, not the common-law period. Courts can award more. This page does not invent a month count.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Statutory notice or termination pay is the employment-standards floor. In Ontario it depends on length of service and is separate from statutory severance pay. Federal notice and federal severance are different amounts again.</li>
            <li>Common-law reasonable notice is decided case by case. The Supreme Court in Honda v. Keays restated the Bardal factors: character of the employment, length of service, age, and availability of similar employment.</li>
            <li>The employee generally has a duty to mitigate by looking for comparable work. A release signed quickly can give up the common-law claim while leaving only the statutory floor.</li>
            <li>Ontario's Limitations Act, 2002 sets a basic two-year period from discovery. Other provinces were not opened. Do not assume the same clock.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#words">Three different endings</a></li>
            <li><a href="#statute">The statutory floor</a></li>
            <li><a href="#common">Common-law reasonable notice</a></li>
            <li><a href="#bardal">Bardal factors</a></li>
            <li><a href="#mitigate">Mitigation</a></li>
            <li><a href="#sign">Before signing</a></li>
            <li><a href="#example">A labelled comparison</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="words">What is the difference between these endings?</h2>
    <p>Just cause is an allegation that the employee committed serious misconduct and that notice is not owed. Without cause means the employer is ending the job without that allegation, usually for restructuring, shortage of work, or a stated lack of fit. Wrongful dismissal is not a third way of firing someone. It is the claim that the ending breached the employment contract because reasonable notice, or pay in lieu, was not given.</p>
    <p>British Columbia's <a href="${BC}">quitting page</a> says employees who feel they have been fired without just cause can sue for wrongful dismissal, that this is different from an Employment Standards complaint for compensation for length of service, and that the Branch cannot provide legal advice. That split is the practical map: the standards office enforces the floor; a court claim is about the contract.</p>
    <div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 19, 2026 separation of statutory termination pay from common-law reasonable notice, using the Bardal factors as restated by the Supreme Court in Honda v. Keays, without publishing a month award.</div>

    <h2 id="statute">What does the statute guarantee?</h2>
    <p>The statute is the minimum an employment-standards officer can order. Ontario requires written notice, termination pay, or a combination, once the employee has been continuously employed for three months, unless an exception such as wilful misconduct applies. The week count rises with service and is set out on the termination guide. Ontario severance pay is a separate amount with its own payroll and service tests. Those details are on <a href="/blog/termination-pay-notice-canada/">termination notice and pay</a>.</p>
    <p>Federally, the <a href="${FED}">termination page</a> requires at least 2 weeks' written notice, or wages in lieu, and more notice after longer service, up to 8 weeks. After 12 consecutive months, severance pay is the greater of 2 days' wages per completed year and 5 days' wages, except for just cause and a few other exceptions. The Code also has an unjust-dismissal complaint for many non-managerial employees with enough service. That complaint is not the same as a court action, and this page does not restate the complaint deadline beyond pointing to the Labour Program page.</p>
    <p>A contract can set a notice period. Whether that clause replaces common-law notice is a legal question about the wording and about whether the clause meets the statute. Do not treat a sentence in an offer letter as automatically valid. That is a reason to have the letter read before signing a release.</p>

    <h2 id="common">What is common-law reasonable notice?</h2>
    <p>Unless the contract validly limits notice, an employee dismissed without cause is generally entitled to reasonable notice or pay in lieu. Reasonable notice is not a formula printed in the Employment Standards Act. It is an assessment of how long it should reasonably take to find comparable work, in the circumstances of that employee. The statutory weeks are a floor. They are not a ceiling, unless a valid contract says otherwise and the clause is enforceable.</p>
    <p>Pay in lieu is meant to cover the notice period. It can include salary and, depending on the contract and the case, some benefits. This page does not price benefits. A court award is not calculated on this page because no judgment was used as a calculator. The Supreme Court discussion in Keays is used only for the factors, not for a typical number of months.</p>

    <h2 id="bardal">What are the Bardal factors?</h2>
    <p>In <a href="${KEAYS}">Honda Canada Inc. v. Keays</a>, the Supreme Court quoted the Bardal statement: there can be no catalogue of reasonable notice for classes of cases. Reasonableness is decided in each case, having regard to the character of the employment, the length of service, the age of the employee, and the availability of similar employment, having regard to experience, training and qualifications. The Court said those factors are determined case by case, and that no one factor should be given disproportionate weight.</p>
    <div class="table-wrapper">
        <table>
            <caption>Bardal factors as restated in Honda Canada Inc. v. Keays, 2008 SCC 39, read on the Supreme Court of Canada decisions site December 19, 2026. This is not a scoring sheet and not a prediction.</caption>
            <thead>
                <tr><th>Factor</th><th>What it looks at</th><th>What it does not do</th></tr>
            </thead>
            <tbody>
                <tr><td>Character of the employment</td><td>The actual work, skills and responsibilities</td><td>A job title alone does not decide notice</td></tr>
                <tr><td>Length of service</td><td>How long the employment lasted</td><td>It is not converted here into a month per year</td></tr>
                <tr><td>Age</td><td>The employee's age at termination</td><td>Age is one factor, not a separate award</td></tr>
                <tr class="highlight-row"><td>Availability of similar employment</td><td>Comparable work, given experience, training and qualifications</td><td>A weak job market is evidence, not an automatic result</td></tr>
            </tbody>
        </table>
    </div>
    <p>Keays also dealt with damages for the manner of dismissal. That is a separate head from reasonable notice. This page does not state when those damages are available. A lawyer reading the termination letter is the person who can say whether the manner of dismissal is part of the claim.</p>

    <h2 id="mitigate">What is the duty to mitigate?</h2>
    <p>Mitigation means the dismissed employee is generally expected to take reasonable steps to find comparable work. Earnings from a new job can reduce the damages for the notice period. Refusing a reasonable comparable offer can also reduce damages. What counts as comparable depends on pay, duties, location and status. This page does not set a deadline for starting the search. Keep a written record of applications, interviews and offers. That record is evidence if the employer later says the employee did not look.</p>
    <p>Mitigation does not require accepting a job that is not comparable, and it does not require abandoning a claim. It also does not replace the statutory payment. An employee can receive the statutory amount and still pursue common-law notice, subject to the release and the limitation period.</p>

    <h2 id="sign">What should happen before a release is signed?</h2>
    <p>A release usually asks the employee to accept a payment and give up further claims. The statutory amounts may be owed even if the release is refused. The common-law amount is the part most often negotiated. Deadlines printed on the letter are the employer's request, not necessarily the legal limitation period. Ontario's <a href="${LIM}">Limitations Act, 2002</a> says a proceeding shall not be commenced after the second anniversary of the day the claim was discovered, unless the Act provides otherwise. That is Ontario's basic period. It is not a national rule, and discovery can be a legal question.</p>
    <ol>
        <li>Do not sign at the meeting where the letter is handed over.</li>
        <li>Ask for the statutory calculation in writing: notice or termination pay, severance if any, vacation pay, and the final wages.</li>
        <li>Compare that floor with the offer. The gap is the common-law conversation.</li>
        <li>Check the contract for a termination clause before assuming common-law notice is available.</li>
        <li>Have an employment lawyer read the release, the clause, and the limitation period for that province.</li>
        <li>Keep looking for work, and keep the record, while the review happens.</li>
    </ol>
    <div class="example-box">
        <strong>Example: script when a release is presented</strong>
        <p>"I am not signing today. Please send the statutory calculation for termination pay, severance if it applies, vacation pay and wages, and the deadline you are asking me to meet. I will have the release reviewed."</p>
    </div>
    <ul class="checklist">
        <li>Statutory floor calculated from the government page, not from the offer letter alone.</li>
        <li>Contract termination clause located and not assumed to be valid.</li>
        <li>Release not signed before advice.</li>
        <li>Job-search record started.</li>
        <li>Limitation period checked for the province, not borrowed from Ontario.</li>
    </ul>

    <h2 id="example">How do the two amounts differ in an illustration?</h2>
    <p>The weeks below are an illustration of the gap, not a calculation of anyone's notice. Assume an Ontario employee with a labelled weekly wage of $1,200. The statutory weeks are not restated as a finding for a real tenure. The illustration simply shows why two numbers can both be "notice."</p>
    <div class="example-box">
        <strong>Example: illustration only, weekly wage $1,200</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration statutory termination pay, 4 weeks</span><span>$4,800</span></div>
            <div class="line"><span>Illustration common-law notice used only as a comparison, 16 weeks</span><span>$19,200</span></div>
            <div class="line total"><span>Illustration gap</span><span>$14,400</span></div>
        </div>
        <p>$4,800 is 4 times $1,200. $19,200 is 16 times $1,200. $14,400 is the difference. The 4 weeks and 16 weeks are labels for the illustration. They are not Ontario's chart and not a Bardal result. A real file can be higher or lower, and a valid contract clause can change the common-law figure.</p>
    </div>
    <div class="warning-box">
        <strong>Watch out:</strong> "Without cause" on a letter does not mean the statutory weeks are the whole entitlement. "Wrongful dismissal" does not mean the dismissal was for cause. The first phrase describes the employer's stated reason. The second describes a claim about notice.
    </div>
    <p>Constructive dismissal is a related claim: the employee resigns because the employer changed the job in a fundamental way. That path is <a href="/blog/constructive-dismissal-canada/">constructive dismissal</a>. A temporary layoff that runs too long can become a termination. That clock is <a href="/blog/temporary-layoff-rules-canada/">temporary layoff rules</a>.</p>

    <h2>When should an employment lawyer be consulted?</h2>
    <p>Consult a lawyer before signing a release, when the offer equals only the statutory weeks, when the contract has a termination clause, when cause is alleged, or when the dismissal followed a complaint, a leave, or a human-rights issue. Employment standards can recover the floor. They do not award common-law notice. This page is not a substitute for that advice, and it is not a review of any file.</p>

    <h2>Frequently asked questions</h2>
    <h3>Is termination without cause the same as wrongful dismissal?</h3>
    <p>No. Without cause describes an ending that is not based on alleged misconduct. Wrongful dismissal is the claim that reasonable notice or pay in lieu was not provided. A without-cause termination can still be wrongful if the notice was not reasonable.</p>
    <h3>Does the Employment Standards Act set common-law notice?</h3>
    <p>No. The Ontario guide sets statutory notice and termination pay. Common-law notice is a court assessment. British Columbia's page says a wrongful-dismissal suit is different from a standards complaint.</p>
    <h3>What are the Bardal factors?</h3>
    <p>As restated by the Supreme Court in Honda v. Keays, they are the character of the employment, the length of service, the age of the employee, and the availability of similar employment having regard to experience, training and qualifications.</p>
    <h3>Do I have to look for another job?</h3>
    <p>Generally yes. Mitigation means reasonable steps to find comparable work. Income from a new job can reduce damages. Keep records of the search. A lawyer can say what is reasonable on the facts.</p>
    <h3>How long do I have to sue in Ontario?</h3>
    <p>The Limitations Act, 2002 sets a basic period of two years from the day the claim was discovered, unless the Act provides otherwise. Other provinces have their own statutes. A letter's signing deadline is not the limitation period.</p>
    <h3>Can a contract limit me to the statutory minimum?</h3>
    <p>Sometimes a termination clause does that, and sometimes it does not, depending on the wording and whether it meets the statute. Have the clause read before treating the statutory weeks as the maximum.</p>
    <h3>Should I sign a release on the day I am dismissed?</h3>
    <p>No. Ask for the statutory calculation, take the release away, and have an employment lawyer review it. Statutory wages and vacation pay are not a favour attached to the release.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ONT}">Ontario: termination of employment</a>, reviewed December 19, 2026</li>
        <li><a href="${BC}">British Columbia: quitting or getting fired</a>, reviewed December 19, 2026</li>
        <li><a href="${FED}">Labour Program: termination, layoff or dismissal</a>, reviewed December 19, 2026</li>
        <li><a href="${KEAYS}">Honda Canada Inc. v. Keays, 2008 SCC 39</a>, reviewed December 19, 2026</li>
        <li><a href="${LIM}">Ontario Limitations Act, 2002</a>, reviewed December 19, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/termination-pay-notice-canada/">Statutory notice and termination pay</a></li>
        <li><a href="/blog/constructive-dismissal-canada/">Constructive dismissal</a></li>
        <li><a href="/blog/how-to-negotiate-severance-canada/">Negotiating above the statutory floor</a></li>
        <li><a href="/blog/final-paycheque-rules-canada/">When the final paycheque is due</a></li>
        <li><a href="/blog/probation-period-rights-canada/">Probation and when notice starts</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The statutory weeks are the floor. The next job is a separate negotiation.</strong></p>
        <p>The Canadian Raise Guide covers how to price the next role after the notice question is settled.</p>
        <a href="/ebooks/raise-guide/" class="cta-button">Get the 2026 Raise Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/termination-pay-notice-canada/">Termination notice and pay</a> &middot; <a href="/blog/constructive-dismissal-canada/">Constructive dismissal</a> &middot; <a href="/blog/how-to-negotiate-severance-canada/">How to negotiate severance</a> &middot; <a href="/blog/probation-period-rights-canada/">Probation period rights</a></p>

    ${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const wrongfulDismissalVsTerminationWithoutCauseCanadaPost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'career-employment-rights',
  slug: 'wrongful-dismissal-vs-termination-without-cause-canada',
  title: 'Wrongful Dismissal vs Termination Without Cause in Canada',
  excerpt:
    'Termination without cause can still be wrongful if notice is short of the common law. Statutory weeks are the floor. Courts use the Bardal factors. Have a release reviewed before you sign.',
  content,
});
