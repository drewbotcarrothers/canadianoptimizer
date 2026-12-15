import { batchFooter, batchPost } from './types';

const D = '2026-12-09';
const HUB = '/category/insurance/income-protection/';
const OFFER = 'https://www.canada.ca/en/services/benefits/ei/ei-sickness.html';
const QUAL = 'https://www.canada.ca/en/services/benefits/ei/ei-sickness/qualify.html';
const AMT = 'https://www.canada.ca/en/services/benefits/ei/ei-sickness/benefit-amount.html';
const ACT = 'https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-12.html';
const TEMP = 'https://www.canada.ca/en/services/benefits/ei/temporary-measures-for-major-economic-conditions.html';
const PRP = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers/premium-reduction-program.html';
const RATES = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers/premium-reduction-program/2026-rates-multiples.html';
const EXC = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim-exception.html';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/disability.html';

const disclaimer = `General education, not insurance, employment or benefits advice. EI sickness weeks, the 55% rate, the 2026 weekly maximum, the hours test and the earnings drop come from Service Canada and subsection 12(3) of the Employment Insurance Act, read December 9, 2026. The Premium Reduction Program requirements and the 2026 full-year rates and multiples come from Employment and Social Development Canada. The first-payer rule and the 50-cent deduction come from the Premium Reduction Program exception page, which still shows a modified date of January 22, 2019. The "up to 6 months" description of short-term coverage is the Financial Consumer Agency of Canada. The $1,040 weekly earnings, the $700 booklet payment and the eight-week length are illustrations. They are not a typical Canadian plan. Your booklet's percentage, waiting period and duration are the ones that apply. A real EI week uses your best weeks, not this flat average.`;

const content = `<div class="container">

    <div class="hook">
        The first weeks away from work are often paid by a workplace plan, by Employment Insurance, or by one and then the other. <span class="highlight">The booklet sets the workplace cheque. Service Canada publishes the EI cheque.</span> Both belong in our <a href="${HUB}">disability and critical illness hub</a>, next to the long-term contract that may start only after these weeks end.
    </div>

    <p>An employer short-term disability plan pays only what its booklet says. The percentage, the wait and the weeks are not a national figure. EI sickness pays 55% of insurable earnings, up to $729 a week in 2026, for at most 26 weeks, after 600 insured hours and a drop of more than 40% in weekly earnings. A registered wage-loss plan pays before EI.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${FCAC}">Financial Consumer Agency of Canada</a> says short-term coverage typically runs up to 6 months, and that a claim goes through the employer plan when one exists. The percentage and the waiting period are still the booklet's.</li>
            <li>The <a href="${AMT}">EI amount page</a> caps 2026 sickness benefits at $729 a week. The rate is 55% of average insurable weekly earnings. <a href="${ACT}">Subsection 12(3)</a> of the Employment Insurance Act sets 26 weeks for a prescribed illness, injury or quarantine.</li>
            <li>The <a href="${QUAL}">qualify page</a> asks for a drop of more than 40% in regular weekly earnings for at least one week, and for 600 insured hours.</li>
            <li>The <a href="${EXC}">Premium Reduction Program exception page</a> tells employees to use the employer's sick plan before EI. Same-week payments are deducted in full if the employer is in the program, and at 50 cents per dollar of those earnings if it is not.</li>
            <li>A plan that qualifies the employer for a premium reduction must, on the <a href="${PRP}">program page</a>, provide at least 15 weeks of short-term disability benefits. That floor did not rise when EI sickness moved from 15 weeks to 26.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#plan">The employer plan</a></li>
            <li><a href="#ei">EI sickness in 2026</a></li>
            <li><a href="#order">Who pays first</a></li>
            <li><a href="#prp">The premium reduction</a></li>
            <li><a href="#timeline">Twenty weeks, with and without a plan</a></li>
            <li><a href="#after">What starts after these weeks</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="plan">What does an employer short-term disability plan promise?</h2>
    <p>Only the promises in that employer's booklet. This page does not fill in a typical percentage of salary or a typical number of unpaid days, because those figures are plan design, not a statute. Ask human resources for the certificate or the booklet section that states the weekly or monthly amount, the day benefits start, the maximum number of weeks, and whether the payment is reduced by Employment Insurance or by other income. If the document is silent, the plan has not answered the question. Do not borrow a percentage from a different employer or from a long-term contract.</p>
    <p>What a federal page will say is structural. The <a href="${FCAC}">FCAC disability page</a> says short-term disability coverage typically provides benefits for up to 6 months while you are sick or injured. It also says that if the employer has a short-term disability plan, you make the claim through that plan, and that some employers offer paid sick leave as well. EI sickness is the example the page gives for someone who does not have short-term coverage or employer sick leave. "Typically up to 6 months" is FCAC's description of the product, not a guarantee that your plan lasts that long or stops at that point. A plan can be shorter. A plan registered for a premium reduction, described below, has to meet a week-count of its own.</p>
    <p>The same FCAC page says long-term disability generally begins when short-term disability, employer sick leave or EI sickness benefits end. That sequence is the useful map. The long-term payment's tax treatment, which turns on who paid the premiums, is <a href="/blog/long-term-disability-benefits-taxable-canada/">whether long-term disability benefits are taxable</a>. The definition of disability in a long-term contract, including an any-occupation switch, is the <a href="/blog/disability-insurance-canada-guide/">disability insurance guide</a>. Neither of those pages replaces the short-term booklet.</p>

    <h2 id="ei">What does EI sickness pay in 2026, and who qualifies?</h2>
    <p>For 2026 the <a href="${AMT}">amount page</a> caps one week at $729. The fraction under that cap is 55%. The same page also says as many as 26 weeks can be paid. The <a href="${OFFER}">overview</a> states the week limit, then the 55% fraction and the $729 cap in the following sentence. The week is not a flat slice of a yearly salary. That amount page adds up insurable pay in the highest weeks, splits the sum by how many of those weeks are used, and then applies 55%. How many highest weeks are used follows the unemployment rate where you live. The page's range is 14 at the low end and 22 at the high end. A level salary will not always equal that result. Tips, a bonus or a thin week changes it. The page says the exact amount is known only once the application has been processed.</p>
    <p><a href="${ACT}">Subsection 12(3) of the Employment Insurance Act</a>, in the consolidation current to November 12, 2026, writes the week limit into the statute: where the reason is a prescribed illness, injury or quarantine, the maximum is 26 weeks. On the overview, medical reasons are illness, injury, quarantine, or another medical condition that stops you working. How to apply and the medical certificate are the <a href="/blog/ei-sickness-benefits-canada/">EI sickness guide</a>. This comparison leaves that procedure there.</p>
    <p>The <a href="${QUAL}">qualify page</a> lists three tests and calls them a guideline, not a guarantee. A medical reason is why you cannot work. Regular weekly pay from the job has fallen by more than 40% for a minimum of one week. Insured hours reach 600 across the 52 weeks that lead up to the claim, or across the shorter period since an earlier claim. While benefits are being paid you still have to be otherwise available for work if it were not for that medical condition. An earlier claim inside the lookback can leave fewer than the full 26 weeks. The page says a new claim may open if the hours earned since the previous one are sufficient, and that Service Canada should be asked which file is the better one. No hours formula for that reset is printed, so none is supplied here.</p>
    <p>Claims opening from March 30, 2025 through October 9, 2027 skip the ordinary unpaid week, unless a Supplemental Unemployment Benefit top-up makes it useful to serve that week. The <a href="${TEMP}">temporary-measures page</a> likens the ordinary unpaid week to a deductible and then removes it inside the window. A claim opened on the date of this article falls inside the window. The removal is not a repeal. The closing date printed there is October 9, 2027.</p>

    <h2 id="order">Who pays first when a workplace plan and EI both exist?</h2>
    <p>The workplace plan comes ahead of EI when the employer is registered in the Premium Reduction Program, and EI starts only after that plan has finished. A week that contains both payments is cut more sharply for those employers. The <a href="${EXC}">exception page</a> tells someone who is ill or hurt to draw the workplace sick plan first. After the wage-loss indemnity or the paid sick days stop, EI can begin. If a sickness payment and those workplace dollars land in one week, and the employer is registered, every dollar of the workplace payment comes off the EI payment. Employers that are not registered stay on the page's ordinary rule, which it states as 50 cents of EI for each dollar of those earnings. The page's modified date is still January 22, 2019. That is the text it still shows. The dollar examples printed on it are not repeated here.</p>
    <p>That 50-cent sentence is a reduction of the EI week by half the sick pay, which is how the page's arithmetic works. It is not a promise that every other earnings rule on a claim collapses into the same half. Hours worked, a full week back at the job, and the separate cap described on the working-while-on-claim pages are the <a href="/blog/ei-working-while-on-claim-canada/">guide to working while on EI</a>. This comparison stays with the sick-pay exception. The record that tells Service Canada the last day paid, and the reason code, is the <a href="/blog/record-of-employment-roe-canada/">record of employment guide</a>.</p>
    <div class="table-wrapper">
        <table>
            <caption>Employer short-term disability beside EI sickness, from the pages linked in the cells</caption>
            <thead>
                <tr><th>Question</th><th>Employer short-term plan</th><th>EI sickness</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Who sets the amount?</td>
                    <td>The booklet. No national percentage is stated on the pages read for this article.</td>
                    <td>The <a href="${AMT}">amount page</a>: 55% of average insurable weekly earnings, 2026 maximum $729 a week.</td>
                </tr>
                <tr>
                    <td>How long can it last?</td>
                    <td><a href="${FCAC}">FCAC</a> says short-term coverage typically provides benefits for up to 6 months. A plan in the premium-reduction program must provide at least <a href="${PRP}">15 weeks</a>. The booklet can differ from both.</td>
                    <td>Up to 26 weeks on the <a href="${OFFER}">overview</a> and in <a href="${ACT}">subsection 12(3)</a> for a prescribed illness, injury or quarantine.</td>
                </tr>
                <tr>
                    <td>What do you have to show?</td>
                    <td>Whatever the booklet requires, which this article will not guess.</td>
                    <td>The <a href="${QUAL}">qualify page</a>: a medical reason, a drop of more than 40% in regular weekly earnings for at least one week, and 600 insured hours.</td>
                </tr>
                <tr>
                    <td>If both pay in one week?</td>
                    <td>The payment is earnings against the EI week. The size of the deduction depends on the program flag below, not on the booklet's generosity.</td>
                    <td>The <a href="${EXC}">exception page</a>: deduct all of the wage-loss or sick pay if the employer is in the Premium Reduction Program. Otherwise deduct at 50 cents per dollar of those earnings.</td>
                </tr>
                <tr>
                    <td>Who is first in line?</td>
                    <td>The employer plan, when one exists. FCAC says the claim goes through that plan. The exception page says to use the sick plan before EI.</td>
                    <td>After the wage-loss or paid sick leave ends, if you still qualify. It is not a second full salary on top of a registered plan.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> the table above is the official side-by-side for a claim dated against the pages read for this article, including the 15-week premium-reduction floor that did not move when EI sickness became 26 weeks on December 18, 2022. The timeline further down follows an illustration worker off for 20 weeks at $1,040 of average insurable weekly earnings. Applying 55% gives $572. Twenty such weeks are $11,440 with no employer plan. A labelled booklet that pays $700 for eight weeks and then stops leaves twelve EI weeks at $572. Those weeks are $6,864 after $5,600 from the plan.</p>

    <h2 id="prp">What is the Premium Reduction Program, and what are the 2026 rates?</h2>
    <p>It is an employer premium cut, not a larger benefit for the employee. The <a href="${PRP}">program page</a> says an employer that provides a short-term disability plan meeting stated requirements may pay EI premiums at a rate lower than the standard employer rate of 1.4 times the employees' premiums. The employer has to return five-twelfths of the savings to the employees covered by the plan. Employees cannot assume a reduced rate is in force. The page says an employer uses a reduced rate only after Service Canada sends an entitlement decision with that employer's assigned rate.</p>
    <p>The qualifying plan, on that page, must provide at least 15 weeks of short-term disability benefits, match or exceed the level of benefits provided under EI, pay benefits within 8 days of illness or injury so the elimination period cannot exceed 7 consecutive days, be accessible within 3 months of hiring, and cover employees on a 24-hour-a-day basis. An alert on the page says that since December 18, 2022, the maximum number of weeks of EI sickness benefits has increased from 15 to 26, and that the basic requirements for a premium reduction remain unchanged for the time being. A plan can therefore satisfy the premium-reduction floor at 15 weeks while EI sickness itself runs to 26. The employee's own booklet can be longer than 15 weeks. The floor is the program's minimum, not a description of every workplace.</p>
    <p>The page sorts qualified plans into four categories. Category 1 is a cumulative paid sick leave plan with a minimum monthly accumulation of 1 day and a total accumulation of at least 75 days. Category 2 is an enhanced cumulative plan with a minimum monthly accumulation of one and two-third days and a total of at least 125 days. Category 3 is a weekly indemnity plan with a benefit period of at least 15 weeks. Category 4 is a weekly indemnity plan with a benefit period of at least 52 weeks, and the page limits that reduction to public and para-public employers of a province. The 2026 rates page says pro-rated rates are rarely used for category 4, and that only employers in the public or para-public sectors of Quebec are registered.</p>
    <p>The <a href="${RATES}">2026 rates and multiples page</a> states an employee premium rate of 1.63% and these full-year figures, which are the rows marked 12 months: category 1, a rate of 0.2056% and a multiple of 1.274; category 2, 0.3804% and 1.167; category 3, 0.3798% and 1.167; category 4, 0.4182% and 1.143. The rate column is a percentage of employee insurable earnings. The multiple replaces 1.4 when the employer calculates its own premium from the employee premium. Pro-rated rows for employers whose reduction starts later in the year are on that page and are not copied here. Quebec Parental Insurance Plan contributors have a separate 2026 table, which this article does not reproduce.</p>

    <h2 id="timeline">What does 20 weeks off work look like with and without an employer plan?</h2>
    <p>The pictures below use one illustration worker and one flat average. They are not a Service Canada calculation. Best weeks can be 14 to 22 of them, so a real average will differ. The $1,040 figure was chosen because 55% of it is a round number under the published ceiling.</p>
    <div class="example-box">
        <strong>Illustration, not a claimant. Average insurable weekly earnings of $1,040. The 55% rate and the $729 ceiling are the 2026 figures on the amount page. The booklet terms are assumed for the example only.</strong>
        <ul>
            <li>No employer plan, and the worker qualifies. Fifty-five percent of $1,040 is $572. That week is under the $729 ceiling. Twenty weeks at $572 total $11,440 when the waiting week is waived because the claim sits inside March 30, 2025 to October 9, 2027. Nothing else is earned in those weeks.</li>
            <li>With a booklet this illustration assumes, and no overlap. The assumed plan pays $700 a week for eight weeks and then stops. That length and that dollar are not a Canadian average. Eight times $700 is $5,600 from the plan. EI, if the worker qualifies, can cover the later twelve weeks at $572. That stretch is $6,864. The two stretches together are $12,464. The plan paid first. EI did not stack on the same weeks.</li>
            <li>Same week, employer in the Premium Reduction Program. The exception page deducts the wage-loss pay in full. Because the assumed $700 is larger than the $572 EI week, that deduction uses up the EI payment for the week. The usual path on the exception page is to finish the plan, then start EI, which is the previous bullet.</li>
            <li>Same week, employer not in the program. The exception page's 50-cent rule takes half of the $700 off the EI week. That half is $350. $572 minus $350 leaves $222 of EI. The week then holds the $700 of plan pay plus $222 of EI, which is $922. This bullet does not apply the separate earnings cap on the working-while-on-claim page.</li>
        </ul>
    </div>
    <p>Twenty weeks is inside the 26-week EI cap, so the no-plan picture does not run out of EI weeks. A longer absence would. FCAC's "up to 6 months" is longer than 20 weeks, and a booklet could be shorter than eight. Replace the assumed $700 and the assumed eight weeks with the certificate before you budget. If the plan is taxable because the employer paid the premiums, the $700 is not the spending money. That tax fork is the long-term disability tax page, and it can apply to a short-term wage-loss plan under the same paragraph of the Act.</p>

    <h2 id="after">What happens when the short-term weeks run out?</h2>
    <p>EI can continue until the 26-week sickness maximum, the medical condition ends, or a combined-week rule on another benefit stops the claim. The wider map of regular and special benefits, without this side-by-side, is the <a href="/blog/employment-insurance-benefits-canada/">employment insurance guide</a>. A condition that outlasts both the booklet and the 26 weeks is no longer a short-term question. FCAC points long-term disability at the period after short-term coverage, sick leave and EI sickness. CPP disability is a separate severe-and-prolonged test. A self-employed person with no booklet does not get this employer layer at all. The private contract, and the EI special-benefits opt-in with its own waiting rules, are <a href="/blog/disability-insurance-self-employed-canada/">disability insurance for the self-employed</a> and the EI sickness guide. This page does not restate the opt-in dollar tests.</p>
    <p>A critical-illness lump sum does not fill these weeks unless you already own that contract and the diagnosis qualifies. The <a href="/blog/critical-illness-vs-disability-insurance-canada/">comparison of critical illness and disability insurance</a> is about which gap is larger over a longer stoppage. It is not a substitute for reading the short-term booklet before the illustration's 20-week absence.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does short-term disability replace EI sickness?</h3>
    <p>It comes first when the employer has a plan, and EI may pay after the plan stops if you still qualify. FCAC says to claim through the employer plan when one exists. The exception page says to use that sick plan before EI if the employer is in the Premium Reduction Program. Without a plan, EI sickness is the federal payment, subject to the 26-week cap and the 2026 ceiling of $729 a week.</p>
    <h3>What is the 2026 maximum EI sickness benefit?</h3>
    <p>The 2026 cap on the <a href="${AMT}">amount page</a> is $729 for one week. Under that cap the fraction is 55% of average insurable weekly earnings. Earnings that sit lower produce a smaller week. At the illustration average of $1,040 the week is $572 rather than $729.</p>
    <h3>How many insured hours does EI sickness require?</h3>
    <p>The <a href="${QUAL}">qualify page</a> asks for 600 insured hours in the 52 weeks leading up to the claim, or since the previous claim when that gap is shorter. Regular weekly pay must also have dropped by more than 40% for at least one week, and a medical reason has to be why you cannot work. The page calls the tests a guideline and says to apply so Service Canada can decide.</p>
    <h3>Will my employer plan and EI pay the same week in full?</h3>
    <p>No. If the employer is in the Premium Reduction Program, wage-loss or paid sick leave in an EI week is deducted in full. If the employer is not in the program, the exception page deducts 50 cents per dollar of those earnings. A registered plan is meant to be used before EI, not stacked on top of a full EI week.</p>
    <h3>Does a premium reduction mean my benefit is larger?</h3>
    <p>No. It lowers the employer's EI premium rate when the plan meets the program tests, including at least 15 weeks of short-term benefits. For 2026, a full-year category 3 weekly indemnity plan uses a multiple of 1.167 instead of 1.4, at a reduction rate of 0.3798% of insurable earnings. Your weekly amount is still the booklet, and EI is still the Service Canada calculation.</p>
    <h3>Is there an unpaid week before EI starts?</h3>
    <p>A claim that opens inside the window from March 30, 2025 to October 9, 2027 skips that unpaid week, unless a Supplemental Unemployment Benefit top-up makes it useful to serve the week. Outside the window the <a href="${TEMP}">temporary-measures page</a> still describes one unpaid week. The closing date it prints is October 9, 2027.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OFFER}">Service Canada: EI sickness benefits, what these benefits offer</a>, reviewed December 9, 2026</li>
        <li><a href="${QUAL}">Service Canada: EI sickness benefits, do you qualify</a>, reviewed December 9, 2026</li>
        <li><a href="${AMT}">Service Canada: EI sickness benefits, how much you could receive</a>, reviewed December 9, 2026</li>
        <li><a href="${ACT}">Justice Laws: Employment Insurance Act, section 12</a>, consolidation current to November 12, 2026, reviewed December 9, 2026</li>
        <li><a href="${TEMP}">Service Canada: temporary EI measures, including the waiting-period waiver</a>, reviewed December 9, 2026</li>
        <li><a href="${PRP}">Employment and Social Development Canada: EI Premium Reduction Program for employers</a>, reviewed December 9, 2026</li>
        <li><a href="${RATES}">Employment and Social Development Canada: 2026 premium-reduction rates and multiples</a>, reviewed December 9, 2026</li>
        <li><a href="${EXC}">Employment and Social Development Canada: Premium Reduction Program exception for sick leave</a>, reviewed December 9, 2026</li>
        <li><a href="${FCAC}">Financial Consumer Agency of Canada: disability insurance, including short-term coverage</a>, reviewed December 9, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a> — eligibility, the medical certificate and how to apply.</li>
        <li><a href="/blog/disability-insurance-canada-guide/">Disability insurance</a> — the long-term contract these weeks do not replace.</li>
        <li><a href="/blog/long-term-disability-benefits-taxable-canada/">Are long-term disability benefits taxable?</a> — who paid the premium.</li>
        <li><a href="/blog/employment-insurance-benefits-canada/">Employment insurance</a> — regular benefits and the other special benefits.</li>
        <li><a href="/blog/ei-working-while-on-claim-canada/">Working while on EI</a> — earnings that are not sick pay from a wage-loss plan.</li>
        <li><a href="/blog/record-of-employment-roe-canada/">Record of employment</a> — the form Service Canada uses for the last day paid.</li>
        <li><a href="/blog/disability-insurance-self-employed-canada/">Disability insurance for the self-employed</a> — when there is no employer booklet.</li>
        <li><a href="/blog/critical-illness-vs-disability-insurance-canada/">Critical illness versus disability insurance</a> — a longer gap than these weeks.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The booklet and the EI week answer different questions.</strong></p>
        <p>The Canadian Insurance Guide covers disability, critical illness, life insurance and group benefits, so a short-term plan is sized against the long-term contract instead of treated as the whole safety net.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">See the Insurance Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/cpp-disability-vs-dtc-vs-ltd/">CPP disability vs the disability tax credit vs long-term disability</a> &middot; <a href="/blog/ei-caregiving-benefits-canada/">EI caregiving benefits: compassionate care versus family caregiver</a> &middot; <a href="/blog/maternity-parental-benefits-standard-vs-extended/">EI maternity and parental benefits: standard versus extended</a> &middot; <a href="/blog/paid-sick-days-canada/">Paid sick days in Canada: federal and provincial employment-standards rules</a></p>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const shortTermDisabilityVsEiSicknessCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'income-protection',
  slug: 'short-term-disability-vs-ei-sickness-canada',
  title: 'Short-Term Disability vs EI Sickness Benefits: Which Pays and When',
  excerpt:
    'Short-term disability pays what the booklet says. EI sickness in 2026 pays 55% of insurable earnings, up to $729 a week, for at most 26 weeks, and it pays after a registered wage-loss plan.',
  content,
});
