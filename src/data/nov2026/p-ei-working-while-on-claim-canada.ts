import { batchFooter, batchPost } from './types';

const D = '2026-12-03';
const HUB = '/category/government-benefits/employment-insurance/';
const WWC = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim.html';
const WHILE = 'https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/while-receiving.html';
const REP = 'https://www.canada.ca/en/services/benefits/ei/employment-insurance-reporting.html';
const EARN = 'https://www.canada.ca/en/services/benefits/ei/various-types-earnings.html';
const EXC = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim-exception.html';

const disclaimer = `General education, not tax, employment or benefits advice. The 50-cent rule, the 90% cap, the full-week stop, the reporting calendar and the Premium Reduction Program exception are from Service Canada and Employment and Social Development Canada pages read on December 3, 2026. The $800 previous weekly earnings, the $400 weekly benefit and every dollar built from them are a labelled illustration, not a claimant and not Service Canada's own examples. A real week uses the benefit rate on your claim. Confirm the week with Service Canada before you count on a payment.`;

const content = `<div class="container">

    <div class="hook">
        A part-time shift does not, by itself, wipe an Employment Insurance week. <span class="highlight">The payment shrinks with the dollars you earn, and it stops for a full week of work.</span> The rule and a worked week are in our <a href="${HUB}">employment insurance hub</a>.
    </div>

    <p>Service Canada does not publish a flat dollar you can earn before the EI payment changes. You keep 50 cents of EI for every dollar you earn, up to 90% of previous weekly earnings. Above that cap, EI is reduced dollar for dollar. A full week of work pays no EI that week, and that week is not removed from the weeks left on the claim.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>There is no published flat exemption before the reduction starts. The <a href="${WWC}">working-while-on-claim page</a> applies 50 cents on the dollar from the earnings you declare, up to the 90% cap.</li>
            <li>The cap on that page is 90% of previous weekly earnings, described as roughly four and a half days of work. The <a href="${WHILE}">regular-benefits page</a> states the same 50-cent rule up to 90% of the weekly insurable earnings used to calculate the benefit, after the waiting period, for regular benefits.</li>
            <li>A full week of work pays no EI that week. The working-while page says that does not reduce the total number of weeks payable. It does not print an hour count that equals a full week.</li>
            <li>Declare hours and gross earnings on the report for the week the work was done, including self-employment. Hours are rounded down. The week's earnings are rounded to the nearest dollar.</li>
            <li>Paid sick leave from an employer in the Premium Reduction Program is deducted in full from an EI sickness week, not at 50 cents. That exception is not the rule for ordinary wages.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#rule">The 50-cent rule</a></li>
            <li><a href="#cap">What the 90% cap uses</a></li>
            <li><a href="#table">A worked week at example earnings</a></li>
            <li><a href="#full">A full week of work</a></li>
            <li><a href="#report">The biweekly report</a></li>
            <li><a href="#self">Self-employment</a></li>
            <li><a href="#sick">Sick pay and the premium-reduction exception</a></li>
            <li><a href="#wrong">If the report is wrong</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="rule">How do earnings reduce EI while you are on a claim?</h2>
    <p>You keep 50 cents of the EI payment for every dollar you earn, until earnings hit the cap, and then the rest of the payment comes off dollar for dollar. <a href="${WWC}">Employment and Social Development Canada's working-while-on-claim page</a> states that rule for any type of EI benefits. You do not file a second application to use it. If you are already receiving EI, you declare the earnings on the reports you are already filing.</p>
    <p>The page does not print a dollar amount you may earn with the EI payment left untouched. Older forum posts sometimes describe a small allowance that is ignored. That allowance is not on the page read for this article. Treat earnings as entering the 50-cent rule immediately, up to the cap, unless a different published exception applies. The exception that does exist is the Premium Reduction Program, and it makes the deduction larger, not smaller. It is covered below.</p>
    <p>The page's own first example starts from weekly earnings of $500 and a benefit of $275, which it describes as 55% of $500, then reduces that benefit for restaurant earnings. This article does not reuse that example. The 55% figure appears there as the arithmetic of that example. The weekly maximum for a benefit year is not printed on the working-while page, so it is not stated here. The rate on a sickness claim, including the 2026 ceiling, is the <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a> guide. Maternity and parental rates are the <a href="/blog/maternity-parental-benefits-standard-vs-extended/">standard versus extended comparison</a>. The map of benefit types, without this week's arithmetic, is the <a href="/blog/employment-insurance-benefits-canada/">employment insurance guide</a>.</p>

    <h2 id="cap">What earnings figure is the 90% cap measured against?</h2>
    <p>The working-while page says the 50-cent treatment lasts until you reach 90% of your previous weekly earnings, which it calls roughly four and a half days of work. Above that, benefits are deducted dollar for dollar. <a href="${WHILE}">The regular-benefits page for people already on EI</a> uses a tighter phrase for the same structure: 90% of the weekly insurable earnings used to calculate your EI benefit amount, and it adds two conditions that the working-while page does not put in the same sentence. The 50-cent sentence there is for work while receiving regular benefits, and it applies if you have served your waiting period. Earnings above that 90% are deducted dollar for dollar. The page then points back to Working While on Claim.</p>
    <p>Those are two published descriptions, not two rules this article is merging. One page says "previous weekly earnings" and "any type of EI benefits." The other says "weekly insurable earnings used to calculate your EI benefit amount," names regular benefits, and mentions the waiting period. If those two earnings figures are the same on your file, the cap is the same either way. If they are not, this page does not pick a winner. The claim statement is the figure Service Canada used. A temporary-measures link sits on the regular-benefits page for economic-condition changes. The waiver dates are not restated here.</p>
    <p>The working-while page also says you are not eligible for EI in a week you work a full week, regardless of the amount you earn, and that this does not reduce the total number of weeks payable on the claim. That stop is separate from the 90% cap. A week can be under the cap and still be a full week of work. The page does not define the full week as a number of hours, so no hour count is supplied here.</p>

    <h2 id="table">What does one week look like at example earnings?</h2>
    <p>The table uses an illustration, not a file. Previous weekly earnings are $800, so 90% of that figure is $720. The weekly EI payment before any earnings is $400, chosen so the cap arithmetic is easy to see. It is not the $275 in Service Canada's example, and it is not a promise that your rate is $400. Where the two official phrases for the cap differ, this illustration sets them equal at $800 so either phrase produces the same $720.</p>
    <p class="did-you-know" data-info-gain>Illustration, not a claimant: previous weekly earnings of $800 make a 90% cap of $720. A $400 EI week and $200 of earnings leaves $300 of EI, because half of $200 is $100, and the week totals $500. The same $400 benefit is down to $40 at $720 of earnings. At $760 of earnings the last $40 comes off dollar for dollar and the EI payment is gone, while the week's total stays $760.</p>
    <div class="example-box">
        <strong>Illustration only. Inputs we chose: $800 of previous weekly earnings and a $400 EI week before earnings. The $720 cap is 90% of $800.</strong>
        <div class="table-wrapper">
            <table>
                <caption>How the published 50-cent rule treats one illustration week</caption>
                <thead>
                    <tr><th>Earnings in the week</th><th>What the rule does</th><th>EI left from $400</th><th>EI plus earnings</th></tr>
                </thead>
                <tbody>
                    <tr><td>No work</td><td>Nothing to deduct</td><td>$400</td><td>$400</td></tr>
                    <tr><td>$200</td><td>Under the $720 cap. Half of $200 is $100.</td><td>$300</td><td>$500</td></tr>
                    <tr><td>$720</td><td>At the cap. Half of $720 is $360.</td><td>$40</td><td>$760</td></tr>
                    <tr><td>$760</td><td>$40 above the cap, after the $360 already taken at the cap.</td><td>None</td><td>$760</td></tr>
                </tbody>
            </table>
        </div>
    </div>
    <p>Read the last two rows together. Moving from $720 of earnings to $760 does not raise the week's total. The extra $40 of earnings replaces the last $40 of EI, one for one. That is what "dollar for dollar" means once you are past 90%. Below the cap, the $200 row is the other shape: half the earnings stay inside the EI payment, so the week totals $500, which is $100 more than the $400 you would have had with no work. The working-while page's point, that you can keep part of the EI payment and all of the job earnings, is this gap. It is not a second wage on top of a full EI week.</p>
    <p>The $760 row is the earnings level that uses up this illustration's $400 benefit. Half of the $720 cap is $360, which leaves $40 of EI, and the next $40 of earnings removes that $40. The working-while page does not print a negative payment, and this table does not invent one. Earnings higher than $760 are not given an EI result here. A full week of work is a different stop, in the next section, and it does not depend on clearing $760.</p>

    <h2 id="full">When does a week of work pay no EI at all?</h2>
    <p>When you work a full week, regardless of the amount earned. <a href="${WWC}">The working-while page</a> says you are not eligible for EI benefits in that week, and that this does not reduce the total number of weeks payable on the claim. A partial week can still pay a reduced benefit. A full week pays none, and the entitlement weeks are not consumed by that silence.</p>
    <p>The page does not say how many hours, or which days, make a week "full." The parenthetical "roughly four and a half days" is attached to the 90% cap, not offered as the definition of a full week. Do not treat four and a half days, or any other hour count, as a published threshold. If the report asks whether you worked a full week, answer the question it asks. The <a href="${WHILE}">regular-benefits page</a> says that if you start working before the claim is finished, you tell Service Canada on the report so the claim can be adjusted or stopped depending on whether the work is full-time, part-time or by contract. Short-term or contract work can be followed by a return to the same claim when that work ends.</p>

    <h2 id="report">How do you report the hours and the dollars?</h2>
    <p>Every two weeks, for the week the work happened, not the week the deposit arrived. <a href="${REP}">Service Canada's reporting page</a> says you complete a report every two weeks while receiving EI, and that each week of the report needs the dates and hours worked and the earnings before deductions, even if you will be paid later. You also give the employer's contact information, hours in school or training and any training allowance, whether you were available for work, and other money even if it arrives later. <a href="${WHILE}">The regular-benefits page</a> says the same timing in its own words: report work earnings and hours for each week you work, in the week the work occurred, and report employment earnings before deductions in the weeks they were earned.</p>
    <p>The reporting week on the calendar runs from Sunday to Saturday. Add the hours, then report only full hours by rounding down. The page's own example is 38.5 hours entered as 38. Add the earnings, then round the week's total to the nearest dollar. The page's own examples are $125.49 entered as $125, and $125.50 entered as $126. The 50-cent rule then runs on the dollars you actually report. A week you round down is a slightly different input from the pay stub's cents. Keep the stub. The common mistakes listed on the regular-benefits page are estimating instead of using the actual amount, declaring net instead of gross, forgetting earnings, entering the wrong number, and adding hours or earnings incorrectly.</p>
    <p>You need your social insurance number and the four-digit access code from the benefit statement Service Canada mails. Reports go by internet or by telephone. The telephone service number on the reporting page is 1-800-531-7555. If you stay on an internet page for more than 10 minutes, the page says you will be disconnected. You cannot file the next report before the date you are given, and you have three weeks from that date to file it. After a report is filed, direct deposit follows in two to three business days, on the reporting page. Paper reports exist only if you cannot use internet or telephone. Change a report before you submit it. If you already submitted it, call. My Service Canada Account shows claim and payment details. The working-while page says the same thing in shorter form: declare earnings on your reports, and view the claim there.</p>
    <p>Some claims can be exempted from the every-two-weeks report. The reporting page allows that request for maternity, parental or caregiving benefits, for an apprenticeship, and for a Work-Sharing agreement. An exemption is not permission to stay silent when you work. On maternity, parental, caregiving or an apprenticeship, you must contact Service Canada if you work, if you receive money, or if something else affects the benefits. On Work-Sharing, you must contact them if you work or receive money from an employer who is not in the agreement, or if you receive any money from self-employment, including farming. The caregiving and parental articles cover who those benefits are for. This one is the week you also earn.</p>

    <h2 id="self">How is self-employment treated on a week you are on EI?</h2>
    <p>You report it. The reporting page says hours and earnings from each job, including self-employment. <a href="${EARN}">The earnings page</a> lists self-employment income among earnings that come from employment, beside wages, commissions, vacation pay, severance, wages in lieu of notice, bonuses and other employment benefits. It also says you are responsible for reporting income from any self-employment activities, and that the earnings considered are the amount before deductions. It does not print a separate line that turns a business's revenue and its expenses into the weekly dollar. That formula is not estimated here. If the nature of a payment is unclear, the same page says Service Canada may ask the amount, who paid, the reason and the terms, and where the money came from.</p>
    <p>A week of self-employment is still a week on the report, in the week the work was done. The working-while page does not carve self-employment out of the 50-cent rule. It says the rule applies if you earn money while receiving EI benefits. Hours still round down, and the week's reported earnings still round to the nearest dollar, because those instructions sit on the reporting calendar for the hours and earnings you enter. A business that is really a return to full-time work is the full-week stop, not a string of untouched EI payments. The regular-benefits page says to report all employment, whether you work for someone else or for yourself.</p>
    <p>Self-employment on a claim is not the same decision as opting in to EI special benefits as a self-employed person. The opt-in is a registration, a wait, and a premium. It is not a way to make a contract week invisible. The employment insurance guide covers that agreement. This page only covers money earned while a claim is already paying.</p>

    <h2 id="sick">Does paid sick leave follow the same 50 cents?</h2>
    <p>Not when the employer is in the Premium Reduction Program and the payment is wage-loss indemnity or paid sick leave in a week that also pays EI sickness. <a href="${EXC}">The exception page</a> says employees who become ill or injured use the employer's sick-leave plan before EI. If EI sickness and those payments land in the same week, and the employer is in the program, all of those earnings are deducted from the EI payment, rather than at 50 cents per dollar. If the employer is not in the program, the page says the default 50-cents-for-every-dollar rule applies. The program exists because a short-term disability plan that meets or exceeds EI sickness can let the employer pay a reduced premium.</p>
    <p>That exception is about sick pay and EI sickness. It is not a new rule for a restaurant shift on a regular claim. Ordinary wages stay on the 50-cent rule up to the cap. The order of sick days, a short-term plan and EI sickness, including who pays first, is written on the <a href="/blog/ei-sickness-benefits-canada/">sickness benefits</a> page. This page does not repeat that order or reuse the exception page's own dollar examples. Caregiving weeks have their own benefit rules on the <a href="/blog/ei-caregiving-benefits-canada/">caregiving benefits</a> page. A reporting exemption on those claims still requires a call if you work or receive money.</p>

    <h2 id="wrong">What happens if the report is late, estimated or false?</h2>
    <p>A missed disclosure can become an overpayment you have to repay. <a href="${WHILE}">The regular-benefits page</a> says that if you work or earn money and do not say so, you risk being overpaid. An estimate that was too low means you repay the excess. An estimate that was too high means the benefit was too small, and you can ask for the file to be adjusted. Tell Service Canada as soon as you see the mistake. The reporting page says the same for a report you already submitted: call, or you risk an overpayment.</p>
    <p>A knowing false statement is different from a mistake. The regular-benefits page describes a misrepresentation as knowingly leaving something out, or making a false or misleading statement, to get benefits. Penalties can be severe, and the page says a penalty can reach three times the overpayment, three times the weekly benefit rate for each incident, or three times the maximum benefit rate. Interest is charged on a debt that comes from knowingly withholding information or making false statements. The page sets that interest at the Bank of Canada average rate plus 3%. It does not charge interest on a debt that comes from Service Canada's own payment error. Disclosing the problem before an investigation starts can lead to penalties and prosecutions being waived. A violation can also raise the hours or earnings needed on a later claim. The hours table that rises after a violation is on the <a href="/blog/record-of-employment-roe-canada/">record of employment</a> page, because that is where insurable hours are read. None of those consequences is a reason to skip a week you actually worked. It is a reason to report the week you worked.</p>
    <p>Stopping the reports stops the payments. The regular-benefits page lists that among the reasons payments end, along with using the weeks you were entitled to, reaching the end of the payment window, or asking to end the claim so you can file a new one. The cash gap before the first deposit is a different problem, sized in the <a href="/blog/emergency-fund-calculator-canada/">emergency fund calculator</a>. That calculator is not this reduction formula.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is there an amount you can earn on EI before the payment drops?</h3>
    <p>Not a flat dollar amount, on the pages read for this article. The working-while page keeps 50 cents of EI for every dollar earned, up to 90% of previous weekly earnings, and then deducts dollar for dollar. It does not print an earnings allowance that is ignored.</p>
    <h3>Does the rule apply only to regular benefits?</h3>
    <p>The working-while page says you can qualify if you receive any type of EI benefits. The regular-benefits page states the 50-cent rule for regular benefits after the waiting period, measured against the weekly insurable earnings used to calculate the benefit. Read both sentences. A sickness week that also includes paid sick leave from a Premium Reduction Program employer is the exception, deducted in full.</p>
    <h3>Do you report pay when it hits the bank, or when you worked?</h3>
    <p>When you worked. The reporting page asks for earnings before deductions even if you will be paid later. The regular-benefits page says to report them in the week they were earned. Hours round down to a whole hour. The week's earnings round to the nearest dollar.</p>
    <h3>Does a full week of part-time wages erase the rest of the claim?</h3>
    <p>No. A full week of work pays no EI that week, and the working-while page says this does not reduce the total number of weeks payable. The page does not define a full week as a number of hours. A later layoff from short-term work can put the same claim back into pay, if the regular-benefits page's conditions for that return are met.</p>
    <h3>How are self-employment dollars reported?</h3>
    <p>As hours and earnings on the report, in the week the work was done. The earnings page lists self-employment income as earnings and says the amounts considered are before deductions. It does not print a business-expense formula, so none is calculated here.</p>
    <h3>What if you already filed the report with the wrong earnings?</h3>
    <p>Call Service Canada. The reporting page says a submitted mistake can become an overpayment if you leave it. An honest estimate that was too low is repaid. A knowing false statement can draw a penalty, which the regular-benefits page describes as up to three times the overpayment or the weekly rate, and interest at the Bank of Canada average rate plus 3% when the debt comes from that kind of statement.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${WWC}">Employment and Social Development Canada: Employment Insurance, working while on claim</a>, reviewed December 3, 2026</li>
        <li><a href="${WHILE}">Service Canada: EI regular benefits, while on EI, including earnings, reports and overpayments</a>, reviewed December 3, 2026</li>
        <li><a href="${REP}">Service Canada: Employment Insurance reporting</a>, reviewed December 3, 2026</li>
        <li><a href="${EARN}">Service Canada: Employment Insurance and the various types of earnings</a>, reviewed December 3, 2026</li>
        <li><a href="${EXC}">Employment and Social Development Canada: Premium Reduction Program exception for sick leave</a>, reviewed December 3, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/employment-insurance-benefits-canada/">Employment insurance</a> — regular and special benefits, without this week's arithmetic.</li>
        <li><a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a> — the 2026 sickness ceiling, and who pays first when a sick plan exists.</li>
        <li><a href="/blog/maternity-parental-benefits-standard-vs-extended/">Maternity and parental benefits</a> — standard and extended rates, which are a different choice from a working week.</li>
        <li><a href="/blog/ei-caregiving-benefits-canada/">EI caregiving benefits</a> — compassionate care and family caregiver weeks.</li>
        <li><a href="/blog/record-of-employment-roe-canada/">Record of employment</a> — the form that supplies the hours and earnings behind the benefit rate.</li>
        <li><a href="/blog/emergency-fund-calculator-canada/">Emergency fund calculator</a> — cash for the gap before the first deposit, not the earnings formula.</li>
    </ul>

    <div class="cta-section">
        <p><strong>A working week changes one payment, and the year still has the others.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, so a claim week is not the only number in the year.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/employment-insurance-benefits-canada/">Employment insurance: regular benefits, special benefits and what else is paying</a> &middot; <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits: eligibility, weeks and how to apply</a> &middot; <a href="/blog/ei-caregiving-benefits-canada/">EI caregiving benefits: compassionate care vs family caregiver</a> &middot; <a href="/blog/maternity-parental-benefits-standard-vs-extended/">EI maternity and parental benefits: standard vs extended</a> &middot; <a href="/blog/record-of-employment-roe-canada/">Record of employment: what it is and what to do if it is wrong</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/ei-biweekly-reports-canada/">EI biweekly reports</a></li>
        <li><a href="/blog/ei-while-taking-training-canada/">EI while taking training</a></li>
        <li><a href="/blog/ei-for-apprentices-canada/">EI for apprentices</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const eiWorkingWhileOnClaimCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'employment-insurance',
  slug: 'ei-working-while-on-claim-canada',
  title: 'Working While on EI: How Earnings Reduce Your Benefits',
  excerpt:
    'Working while on EI does not start with a flat earnings allowance. You keep 50 cents of EI per dollar earned, up to 90% of previous weekly earnings, then dollar for dollar. A full week of work pays no EI that week.',
  content,
});
