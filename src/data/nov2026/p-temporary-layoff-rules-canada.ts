import { batchFooter, batchPost } from './types';

const D = '2026-12-17';
const HUB = '/category/earning-more/career-employment-rights/';
const ON = 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/termination-employment';
const BC = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/termination/temporary-layoffs';
const BCI = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/termination/temporary-layoffs/employers/get-informed';
const AB = 'https://www.alberta.ca/employment-standards-termination-and-lay-off';
const SK = 'https://www.saskatchewan.ca/business/employment-standards/layoffs-and-termination/individual-layoff-or-termination';
const MB = 'https://www.gov.mb.ca/labour/standards/doc,terminate-employment-after-apr-30-07,factsheet.html';
const NS = 'https://novascotia.ca/lae/employmentrights/employernowork.asp';
const ONM = 'https://www.ontario.ca/document/employment-standard-act-policy-and-interpretation-manual/part-xv-termination-and-severance-employment';

const disclaimer = `General education, not legal or employment advice. The layoff limits, notice rules and exceptions come from the Ontario, British Columbia, Alberta, Saskatchewan, Manitoba and Nova Scotia government pages named beside each row, read on December 17, 2026. Federally regulated employers, Quebec, New Brunswick, Prince Edward Island, Newfoundland and Labrador and the territories were not read for this article and are not described. The layoff timeline table is this page's own labelled illustration of a continuous layoff with no collective agreement, no continued payments and no approved extension. A contract, a collective agreement or a court can give you more than the statute, and a layoff that is not allowed by your contract may be a constructive dismissal.`;

const content = `<div class="container">

    <div class="hook">
        A layoff notice can sound harmless, and the clock behind it is not. <span class="highlight">Each province decides how many weeks a "temporary" layoff can last before the law treats it as a firing, and the limits run from 8 weeks in Manitoba to 13 weeks in Ontario and British Columbia.</span> The rest of the pay rules are in our <a href="${HUB}">employment standards and rights hub</a>.
    </div>

    <p>A temporary layoff stays temporary only for a set number of weeks. Ontario and British Columbia allow up to 13 weeks of layoff in any 20 consecutive weeks, Manitoba allows 8 weeks in any 16, and Alberta allows 90 days in a 120-day period. Past that point the employer is treated as having terminated your employment, unless an exception applies, and termination notice or pay can be owed.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The base limits are 13 weeks in 20 (Ontario and British Columbia), 8 weeks in 16 (Manitoba) and 90 days in 120 (Alberta). Thirteen weeks is 91 days, so a 13-week layoff already passes Alberta's 90-day limit by one day.</li>
            <li>Each province lets the employer go past the limit in specific ways: paying wages, pensions or benefits during the layoff, a Director's approval in Ontario, a variance backed by at least 51% of affected employees in British Columbia, or a recall right in a collective agreement.</li>
            <li>Ontario changed its rules on November 27, 2025. A written agreement and the Director's approval can now stretch a temporary layoff to less than 52 weeks in any 78 consecutive weeks.</li>
            <li>When a layoff runs too long, Ontario and Manitoba treat the employment as terminated on the first day of the layoff, which affects how notice or pay is counted.</li>
            <li>Saskatchewan and Nova Scotia work differently: they require notice or pay in place of notice for layoffs, and the pages read here do not print a maximum number of weeks before a layoff becomes a termination.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What counts as a layoff</a></li>
            <li><a href="#limits">How long a temporary layoff can last</a></li>
            <li><a href="#timeline">A labelled layoff timeline</a></li>
            <li><a href="#extend">How an employer can go past the limit</a></li>
            <li><a href="#notice">Notice before and after a layoff</a></li>
            <li><a href="#after">What happens when the limit is passed</a></li>
            <li><a href="#do">What to do if you are laid off</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What counts as a layoff?</h2>
    <p>A pause in work that is expected to end with a return to work. The line between a layoff and a firing is whether recall is planned, and the pages measure it with earnings, not only with a complete stop.</p>
    <ul>
        <li><strong>Ontario:</strong> a temporary lay-off is when an employer cuts back or stops work without ending employment. A "week of lay-off" is a week in which the employee earned less than half of what they would ordinarily earn, or earn on average, in a week. The <a href="${ON}">guide</a> says a week in which the employee was unable or unavailable to work for one or more days, was on a disciplinary suspension, or was not given work because of a strike or lockout is not a week of lay-off.</li>
        <li><strong>British Columbia:</strong> an employee is laid off when given less work or no work with a plan to return to a regular schedule. If hours are reduced, the employee is laid off when they earn less than 50% of their weekly wages at the regular rate, averaged over the previous eight weeks worked. The <a href="${BC}">temporary layoffs page</a> says a laid-off employee is still employed and benefits and entitlements, including vacation and leaves, are protected.</li>
        <li><strong>Alberta:</strong> a temporary layoff is a pause in work, often because there is not enough work, with a plan to bring the employee back. <a href="${AB}">Alberta's page</a> says employees remain employed during a layoff.</li>
        <li><strong>Saskatchewan:</strong> a layoff is a temporary interruption of an employee's services for a period longer than six consecutive work days. <a href="${SK}">The page</a> defines a termination as a dismissal or a resignation.</li>
        <li><strong>Manitoba:</strong> a lay-off is a temporary break in employment where employees are likely to return to work, and the employer does not need to give notice of the layoff itself. <a href="${MB}">The fact sheet</a> adds that employers are only required to pay employees for hours worked, so there is no pay during the layoff.</li>
        <li><strong>Nova Scotia:</strong> a person laid off for 6 days or less can be laid off without notice. The <a href="${NS}">page</a> treats an employee's period of employment as unbroken unless it is broken by 12 months or more of layoff or suspension.</li>
    </ul>
    <p class="did-you-know" data-info-gain>The comparison on this page is its own grid. It puts the layoff limit, the exceptions and the notice rules of six jurisdictions side by side, and it runs one labelled continuous layoff through every limit so the weeks, the days and the outcome can be read in one table.</p>

    <h2 id="limits">How long can a temporary layoff last?</h2>
    <p>It depends on where you work, and the base limits are shorter than most people expect.</p>
    <table>
        <caption>Temporary layoff limits, from each government page</caption>
        <thead>
            <tr>
                <th>Jurisdiction</th>
                <th>Base limit</th>
                <th>What the page says happens at the limit</th>
                <th>Source</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Ontario</td>
                <td>Not more than 13 weeks of lay-off in any period of 20 consecutive weeks</td>
                <td>A lay-off longer than a temporary lay-off is a termination, and generally termination pay is owed. Employment is considered terminated on the first day of the lay-off.</td>
                <td><a href="${ON}">Ontario ESA guide: termination of employment</a></td>
            </tr>
            <tr>
                <td>British Columbia</td>
                <td>Not more than 13 weeks in any 20-week period. With a collective agreement, the period during which the employee has a right of recall.</td>
                <td>The Employment Standards Branch may decide that employment has ended, and compensation for length of service may be owed</td>
                <td><a href="${BC}">B.C. temporary layoffs</a></td>
            </tr>
            <tr>
                <td>Alberta</td>
                <td>90 days in a 120-day period</td>
                <td>The employee is terminated on the 91st day if they have not resumed work. Termination pay is paid if the employee is entitled.</td>
                <td><a href="${AB}">Alberta termination and lay-off</a></td>
            </tr>
            <tr>
                <td>Saskatchewan</td>
                <td>The page read does not print a maximum number of weeks. A layoff is an interruption longer than six consecutive work days.</td>
                <td>Notice of a clear layoff date, or pay instead of notice, is required for an employee with more than 13 consecutive weeks of employment</td>
                <td><a href="${SK}">Saskatchewan individual layoff or termination</a></td>
            </tr>
            <tr>
                <td>Manitoba</td>
                <td>Not longer than 8 weeks in a 16-week period</td>
                <td>The layoff becomes a termination and wages in lieu of notice are required. The employment is deemed terminated without notice on the first day of the layoff.</td>
                <td><a href="${MB}">Manitoba termination of employment</a></td>
            </tr>
            <tr>
                <td>Nova Scotia</td>
                <td>The page read does not print a maximum number of weeks. A layoff or suspension of 6 days or less needs no notice.</td>
                <td>Written notice or pay in lieu is required for a longer layoff. Employment is treated as unbroken unless 12 months or more of layoff or suspension breaks it.</td>
                <td><a href="${NS}">Nova Scotia: when the employer ends the employment</a></td>
            </tr>
        </tbody>
    </table>
    <p>The federal rule is not described here, and neither is Quebec, New Brunswick, Prince Edward Island, Newfoundland and Labrador or the territories, because those pages were not read for this article.</p>
    <p>Two details about the arithmetic matter. First, the Ontario and British Columbia windows are rolling. Ontario's <a href="${ONM}">policy and interpretation manual</a> says that neither party can pick and choose which 20 weeks to use, and the threshold is reached on the first occasion that the layoff exceeds 13 weeks in any 20 consecutive weeks. Second, the unit changes between jurisdictions. Thirteen weeks is 91 days, and Alberta's page counts days.</p>

    <h2 id="timeline">What happens to one continuous layoff under each limit?</h2>
    <p>The table below uses a labelled assumption: a worker is laid off, earns nothing, and stays laid off without a break. There is no collective agreement, no continued wages, pension or benefit payments, no approved extension and no variance. It reads the limits above and does nothing more.</p>
    <table>
        <caption>Labelled illustration: a continuous layoff with no exception applying</caption>
        <thead>
            <tr>
                <th>Layoff so far</th>
                <th>Ontario (13 of 20 weeks)</th>
                <th>British Columbia (13 of 20 weeks)</th>
                <th>Alberta (90 of 120 days)</th>
                <th>Manitoba (8 of 16 weeks)</th>
            </tr>
        </thead>
        <tbody>
            <tr><td>6 weeks (42 days)</td><td>Temporary</td><td>Temporary</td><td>Temporary</td><td>Temporary</td></tr>
            <tr><td>8 weeks (56 days)</td><td>Temporary</td><td>Temporary</td><td>Temporary</td><td>At the limit, not over it</td></tr>
            <tr><td>9 weeks (63 days)</td><td>Temporary</td><td>Temporary</td><td>Temporary</td><td>Over the limit: termination</td></tr>
            <tr><td>13 weeks (91 days)</td><td>At the limit, not over it</td><td>At the limit, not over it</td><td>Over the limit by one day: terminated on the 91st day</td><td>Terminated</td></tr>
            <tr><td>14 weeks (98 days)</td><td>Over the limit: termination</td><td>Over the limit: termination</td><td>Terminated</td><td>Terminated</td></tr>
        </tbody>
    </table>
    <p>For a worker with no exception, the result is that Manitoba's limit arrives at week 9, Alberta's on day 91, and Ontario's and British Columbia's after week 13. The table is the base rule only. The next section shows why many layoffs do not end this way.</p>

    <h2 id="extend">How can an employer go past the limit?</h2>
    <p>By meeting one of the exceptions each jurisdiction prints. The exceptions are the difference between a layoff that ends your job and one that does not, so they are worth reading before you decide what the notice means.</p>
    <ul>
        <li><strong>Ontario, 13 to under 35 weeks:</strong> a lay-off of more than 13 weeks in 20 is still temporary if it is less than 35 weeks in any 52 consecutive weeks and one of these applies: the employee continues to receive substantial payments from the employer, the employer continues payments for the employee's benefit under a legitimate group or employee insurance plan or a retirement or pension plan, the employee receives supplementary unemployment benefits, the employee would be entitled to supplementary unemployment benefits but is employed elsewhere, or the employer recalls the employee within the time approved by the Director of Employment Standards or, for a non-union employee, within the time set out in an agreement with the employee.</li>
        <li><strong>Ontario, 35 weeks or more:</strong> for a union employee, a lay-off of 35 or more weeks in 52 is temporary where the employer recalls the employee within the time set out in an agreement between the employer and the union. For a non-union employee, the extended temporary lay-off allowed since November 27, 2025 can last 35 or more weeks in 52 but less than 52 weeks in any 78 consecutive weeks, with a written agreement and the Director's approval.</li>
        <li><strong>British Columbia:</strong> the employer and the affected employees can apply together for a variance to extend the layoff beyond 13 weeks. The employer must show that at least 51% of affected employees support the application and must plan to recall employees by a specific date. The <a href="${BCI}">get-informed page</a> gives an example: with 30 staff, at least 16 people need to support the extension. The employees stay continuously employed, with no interruption to pay rate, vacation accrual, years of service, benefits or leaves.</li>
        <li><strong>Alberta:</strong> the period of temporary layoff can be extended if the employer makes regular payments to or on behalf of the employee, such as wages, employee pensions or benefits, and the employee agrees to accept those payments in place of a firm limit. Termination pay is payable when the payments stop. The 90-day rule also does not apply if a collective agreement has recall or termination rights following layoff, and it has an exception for some school employees and school bus drivers.</li>
        <li><strong>Manitoba:</strong> the layoff does not become a termination after 8 weeks in 16 when the employer continues to pay wages or payments instead of wages, or continues payments to pension or group insurance plans on the employee's behalf.</li>
    </ul>
    <p>The Ontario extension has conditions that deserve a second look before anyone signs. The page says an employer and employee must agree in writing, and the agreement is valid only if the employee was given, in writing and before agreeing, the latest date the employer intends to recall the employee and a statement that the agreement cannot be withdrawn once entered into. The employer must apply to the Director on the approved form at least 30 days before it needs the approval. An approval expires on the earlier of the latest intended recall date and the first day on which the layoff reaches 52 or more weeks in a period of 78 consecutive weeks. The 52 weeks do not need to be consecutive. After expiry the lay-off is no longer temporary and the employer is considered to have terminated the employment.</p>
    <p>The ministry's own Example 1 on that page shows the arithmetic: an approval issued on December 29, 2025 with a planned recall of March 29, 2027, and an employee laid off for 30 weeks, then recalled, then laid off for a further 22 weeks, reaches 52 weeks in a 78-week period on January 31, 2027, which is earlier than the planned recall date, so the approval expires on January 31, 2027.</p>

    <h2 id="notice">What notice does an employer owe before and after a layoff?</h2>
    <p>It depends on the province, and in several the answer is less than people assume.</p>
    <ul>
        <li><strong>Ontario:</strong> employers are not required under the ESA to give written notice of a temporary lay-off or a reason for it. The guide says a collective agreement or contract may require both, and that a lay-off, even if intended to be temporary, may be a constructive dismissal if the employment contract does not allow it.</li>
        <li><strong>British Columbia:</strong> an employer cannot temporarily lay off an employee unless the employee agrees in advance, and a layoff must be normal and expected in the industry, part of the employment contract, or agreed between the parties. If the employee does not agree, it may be a termination. The employer is responsible for reasonable notice of the return date, ideally a specific return date.</li>
        <li><strong>Alberta:</strong> a notice of temporary layoff must be given before the layoff starts, in writing, stating that it is a temporary layoff notice and its effective date, and including sections 62 to 64 of the Employment Standards Code. To recall an employee, the employer must serve a written recall notice saying the employee must return within 7 calendar days of service. An employee who does not return within 7 calendar days can be terminated and is not entitled to termination notice or pay.</li>
        <li><strong>Saskatchewan:</strong> an employee with more than 13 consecutive weeks of employment must be given written notice of a clear and specific date of layoff or termination, or pay instead of notice. The minimum is one week for more than 13 weeks up to one year, two weeks for more than one to three years, four weeks for more than three to five years, six weeks for more than five to ten years and eight weeks for more than ten years. Pay instead of notice is the normal weekly wage for the notice period, and where wages vary it is the average of the last 13 weeks worked, not including overtime.</li>
        <li><strong>Manitoba:</strong> no notice of the layoff itself is required, but when a layoff runs past 8 weeks in 16 and becomes a termination, wages in lieu of notice are required.</li>
        <li><strong>Nova Scotia:</strong> an employer must tell an employee in writing that they will be fired, suspended or laid off. The notice is 1 week for 3 months or more but less than 2 years, 2 weeks for 2 years or more but less than 5, 4 weeks for 5 years or more but less than 10, and 8 weeks for 10 years or more. A layoff or suspension of 6 days or less needs no notice. An employer that does not give notice must pay in lieu of notice as a lump sum at the time of termination.</li>
    </ul>
    <p>Alberta's recall rule is the sharpest of these. Seven calendar days to return, served in person, left with a person who appears to be 18 or older at the employee's address, or sent by mail or registered mail, is a short window for someone who took other work during the layoff.</p>

    <h2 id="after">What happens when a layoff passes the limit?</h2>
    <p>The employer is treated as having ended your employment, and the amount owed depends on the notice rules in your province. In Ontario and Manitoba the employment is deemed terminated on the first day of the layoff. Ontario's guide says that time after that day does not count toward the employee's period of employment, even though the person may still count as employed for the three-month qualification. Manitoba says the actual start date of the layoff does not change because a state of emergency is declared or ends.</p>
    <p>That start date matters. It fixes the length of service used to count weeks of notice or pay. How those weeks are counted for each statute, with a worked example for four years of service, is on <a href="/blog/termination-pay-notice-canada/">termination notice and pay</a>. If a package is offered when the layoff turns into an exit, <a href="/blog/how-to-negotiate-severance-canada/">how to negotiate severance</a> covers what to ask for, and <a href="/blog/severance-pay-tax-canada/">severance pay tax</a> covers how it is taxed.</p>
    <p>A layoff also affects other paperwork. The employer issues a record of employment for Employment Insurance when the pay stops, which is on <a href="/blog/record-of-employment-roe-canada/">the record of employment</a>, and the benefit itself is on <a href="/blog/employment-insurance-benefits-canada/">Employment Insurance benefits</a>. Alberta's page notes that the Government of Canada requires employers to submit a record of employment for employees to qualify for EI benefits and leave.</p>

    <h2 id="do">What should you do if you are laid off?</h2>
    <p>Get the terms in writing, check the clock for your province, and do not assume the notice means the job is over or safe. These steps are a checklist for reading the pages above, not legal advice.</p>
    <ol>
        <li><strong>Ask for the expected recall date in writing.</strong> British Columbia's variance needs a planned recall date, Ontario's extended layoff needs a latest intended recall date, and Alberta's recall notice sets a 7-day return window. Without a date you cannot tell which limit is running.</li>
        <li><strong>Mark the start date and count the weeks.</strong> Ontario counts weeks in which you earned less than half of your usual pay, and British Columbia uses the same 50% measure. Write down the first day.</li>
        <li><strong>Check whether payments continue.</strong> Continued wages, pension contributions or group insurance payments can keep a layoff temporary on the Ontario, Alberta and Manitoba pages above, and Ontario also lists supplementary unemployment benefits.</li>
        <li><strong>Think before you sign an extension.</strong> An Ontario extended-layoff agreement cannot be withdrawn once entered into, and a British Columbia variance needs your support. Read what the employer must have given you in writing first.</li>
        <li><strong>Keep your contact details current.</strong> British Columbia's page asks employees to make sure the employer has correct contact information, and Alberta's recall notice has to reach you.</li>
        <li><strong>Apply for Employment Insurance once the pay stops.</strong> The rules are on the <a href="/blog/employment-insurance-benefits-canada/">EI benefits</a> and <a href="/blog/record-of-employment-roe-canada/">record of employment</a> pages.</li>
    </ol>

    <h2 id="faq">FAQ</h2>
    <h3>Can my employer lay me off without notice?</h3>
    <p>Sometimes. Ontario and Manitoba do not require written notice of the layoff itself, while Alberta requires a written notice of temporary layoff before it starts, and Saskatchewan and Nova Scotia require notice or pay for layoffs past 6 days. A contract or collective agreement can add more.</p>
    <h3>Can my employer lay me off if my contract does not allow it?</h3>
    <p>Ontario's guide says a lay-off, even if intended to be temporary, may amount to constructive dismissal if the employment contract does not allow it. British Columbia says a temporary layoff needs your agreement in advance unless it is normal in the industry or part of the contract. Alberta's page says some courts have held that an employee can sue for constructive or wrongful dismissal if laid off without a contract or collective agreement allowing it.</p>
    <h3>Am I still employed while on layoff?</h3>
    <p>Yes, on the pages read. British Columbia and Alberta say an employee on temporary layoff is still employed, and Ontario counts a person as employed while the employment relationship still exists, including on lay-off.</p>
    <h3>Does my employer have to pay me during a layoff?</h3>
    <p>Not under Manitoba's fact sheet, which says employers are only required to pay employees for hours worked. Payments during a layoff are, however, one of the ways the Ontario, Alberta and Manitoba pages let a layoff run longer without becoming a termination.</p>
    <h3>What if I am recalled, then laid off again?</h3>
    <p>The windows are rolling, so a second layoff can add to the first. Ontario's policy manual says the threshold is reached on the first occasion that the layoff exceeds 13 weeks in any 20 consecutive weeks, and British Columbia counts weeks of layoff in any 20-week period. Count each layoff week inside the window, not only the latest stretch.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ON}">Ontario: Your guide to the Employment Standards Act, termination of employment</a>, reviewed December 17, 2026</li>
        <li><a href="${ONM}">Ontario: Employment Standards Act policy and interpretation manual, Part XV, termination and severance of employment</a>, reviewed December 17, 2026</li>
        <li><a href="${BC}">British Columbia: temporary layoffs</a>, reviewed December 17, 2026. The page says it was last updated on January 31, 2024.</li>
        <li><a href="${BCI}">British Columbia: get informed about extending a temporary layoff</a>, reviewed December 17, 2026. The page says it was last updated on September 3, 2025.</li>
        <li><a href="${AB}">Alberta: employment standards, termination and lay-off</a>, reviewed December 17, 2026</li>
        <li><a href="${SK}">Saskatchewan: individual layoff or termination</a>, reviewed December 17, 2026</li>
        <li><a href="${MB}">Manitoba: termination of employment fact sheet</a>, reviewed December 17, 2026</li>
        <li><a href="${NS}">Nova Scotia: when the employer ends the employment</a>, reviewed December 17, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/constructive-dismissal-canada/">Constructive dismissal: when a change ends the job</a></li>
        <li><a href="/blog/probation-period-rights-canada/">Probation and the first notice threshold</a></li>
        <li><a href="/blog/non-compete-clause-canada/">Ontario's non-compete ban</a></li>
        <li><a href="/blog/termination-pay-notice-canada/">Termination notice and pay in Canada: what your employer owes</a></li>
        <li><a href="/blog/record-of-employment-roe-canada/">Record of employment and EI</a></li>
        <li><a href="/blog/how-to-negotiate-severance-canada/">How to negotiate severance in Canada</a></li>
        <li><a href="/blog/severance-pay-tax-canada/">Severance pay and tax in Canada</a></li>
        <li><a href="/blog/vacation-pay-canada/">Vacation pay in Canada</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A layoff is a good moment to know what your next offer should include.</strong></p>
        <p>The Canadian Raise Guide covers how to negotiate pay, notice and the parts of a package the statute does not require.</p>
        <a href="/ebooks/raise-guide/" class="cta-button">Get the 2026 Raise Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/termination-pay-notice-canada/">Termination notice and pay</a> &middot; <a href="/blog/record-of-employment-roe-canada/">Record of employment</a> &middot; <a href="/blog/employment-insurance-benefits-canada/">Employment Insurance benefits</a> &middot; <a href="/blog/how-to-negotiate-severance-canada/">How to negotiate severance</a> &middot; <a href="/blog/statutory-holidays-canada-by-province/">Statutory holidays by province</a></p>

    ${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const temporaryLayoffRulesCanadaPost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'career-employment-rights',
  slug: 'temporary-layoff-rules-canada',
  title: 'Temporary Layoffs in Canada: How Long Before a Layoff Becomes a Termination',
  excerpt:
    'Ontario and British Columbia allow 13 weeks of layoff in 20, Manitoba 8 in 16 and Alberta 90 days in 120. See the limits, the exceptions, the 2025 Ontario change and a labelled timeline.',
  content,
});
