import { batchFooter, batchPost } from './types';

const D = '2026-12-01';
const HUB = '/category/government-benefits/employment-insurance/';
const OFFER = 'https://www.canada.ca/en/services/benefits/ei/ei-sickness.html';
const QUAL = 'https://www.canada.ca/en/services/benefits/ei/ei-sickness/qualify.html';
const AMT = 'https://www.canada.ca/en/services/benefits/ei/ei-sickness/benefit-amount.html';
const APPLY = 'https://www.canada.ca/en/services/benefits/ei/ei-sickness/apply.html';
const AFTER = 'https://www.canada.ca/en/services/benefits/ei/ei-sickness/after-applying.html';
const TEMP = 'https://www.canada.ca/en/services/benefits/ei/temporary-measures-for-major-economic-conditions.html';
const WWC = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim.html';
const EXC = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim-exception.html';
const SUB = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers-supplemental-unemployment-benefit.html';
const MIE = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html';
const SELF = 'https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers.html';
const SELFEL = 'https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers/eligibility.html';
const CLC = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html';
const ACT = 'https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-12.html';
const REG = 'https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/while-receiving.html';

const disclaimer = `General education, not tax, employment or benefits advice. Week limits, the 55% rate, the 2026 weekly maximum, the hours test, the waiting-period waiver and the sick-pay rules come from Service Canada, Employment and Social Development Canada, the Canada Revenue Agency, the Canada Labour Code page and the Employment Insurance Act, read on December 1, 2026. The $900 earnings, the $200 sick-pay week and the dollar totals built from them are labelled illustrations. A real claim uses your record of employment and your best weeks. The 2027 weekly sickness maximum is not printed on the sickness pages read for this article. Confirm a claim with Service Canada before you count a week.`;

const content = `<div class="container">

    <div class="hook">
        A sick leave that outlasts the employer's paid days is an Employment Insurance claim, with a week cap and a rate, not a second salary. <span class="highlight">In 2026 the ceiling is $729 a week, for at most 26 weeks, and only after a medical certificate.</span> The rules below sit in our <a href="${HUB}">employment insurance hub</a>.
    </div>

    <p>Service Canada can pay EI sickness benefits for up to 26 weeks at 55% of insurable earnings, and in 2026 that rate stops at $729 a week. Qualifying takes 600 insured hours and a drop of more than 40% in regular weekly earnings for at least one week, plus a medical certificate. On a new claim that starts from March 30, 2025 through October 9, 2027, the usual unpaid waiting week is waived.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${OFFER}">sickness overview</a> states up to 26 weeks at 55%, to a maximum of $729 a week. The <a href="${AMT}">amount page</a> dates that maximum to 2026.</li>
            <li>The <a href="${QUAL}">qualify page</a> requires 600 insured hours, a drop of more than 40% in regular weekly earnings for at least one week, and that you would otherwise be available for work.</li>
            <li>A medical certificate is required. Keep it for six years if Service Canada does not ask for it with the application.</li>
            <li>Apply within four weeks of the last day of work. Waiting longer can cost weeks. Do not hold the application for the record of employment.</li>
            <li>Paid sick leave is not automatically stacked on top of the full EI week. A Premium Reduction Program employer is a different deduction from an employer that is not in that program.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#weeks">The 26-week cap</a></li>
            <li><a href="#qualify">Hours and the 40% test</a></li>
            <li><a href="#certificate">The medical certificate</a></li>
            <li><a href="#amount">The 2026 weekly amount</a></li>
            <li><a href="#waiting">The waiting week in 2026</a></li>
            <li><a href="#work">Working or earning while on claim</a></li>
            <li><a href="#order">Who pays first</a></li>
            <li><a href="#timeline">An example timeline</a></li>
            <li><a href="#self">Self-employed opt-in</a></li>
            <li><a href="#apply">How to apply</a></li>
            <li><a href="#longer">When 26 weeks is not the whole story</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="weeks">How many weeks of EI sickness benefits are available?</h2>
    <p>Up to 26 weeks. <a href="${OFFER}">Service Canada's overview</a> says EI sickness benefits can provide up to 26 weeks of financial assistance if you cannot work for medical reasons. The <a href="${AMT}">amount page</a> repeats the cap and adds that the number of weeks you actually get depends on how long you are unable to work. The <a href="${ACT}">Employment Insurance Act, subsection 12(3)</a>, sets the same maximum: benefits because of a prescribed illness, injury or quarantine may be paid for 26 weeks in a benefit period.</p>
    <p>Medical reasons, on the overview, include illness, injury, quarantine, or any medical condition that prevents you from working. A pregnancy complication can be this benefit or maternity benefits, and you have to meet the conditions of the one you claim. Birth weeks and the standard-versus-extended choice are the <a href="/blog/maternity-parental-benefits-standard-vs-extended/">maternity and parental comparison</a>.</p>
    <p>The <a href="${AFTER}">after-you-apply page</a> says a claim is usually open for 52 weeks, and may be extended up to a maximum of two years. Payments also stop on recovery, or when a combined-week maximum is hit.</p>

    <h2 id="qualify">Who qualifies for EI sickness benefits?</h2>
    <p>You qualify when you cannot work for medical reasons, your regular weekly earnings from work have fallen by more than 40% for at least one week, and you have 600 insured hours in the 52 weeks before the claim starts, or since your last claim if that stretch is shorter. The <a href="${QUAL}">qualify page</a> lists those three tests and says to treat them as a guideline: apply and let Service Canada decide.</p>
    <p>While the claim is in pay, you must remain otherwise available for work, if it were not for the medical condition. That line is easy to skip. Sickness benefits are not a finding that you have left the labour market. They are a finding that the medical condition is what stands between you and work.</p>
    <p>A claim in the past 52 weeks can mean you do not receive the full 26 weeks on the new file. The same page says that enough hours since the last claim can open a fresh claim, and it tells you to contact Service Canada rather than guess which file is better. This article does not invent an hours formula for that reset. The page does not print one.</p>

    <h2 id="certificate">What has to be on the medical certificate?</h2>
    <p>A treating medical professional has to sign a certificate that shows you are unable to work for medical reasons and, approximately, for how long. <a href="${QUAL}">Service Canada</a> accepts its own Medical certificate for Employment Insurance sickness benefits, or the practitioner's own form. A practitioner's own form has to be readable, on letterhead or with an official stamp, name you, give the start date and the expected duration of the incapacity if known, and carry a handwritten, electronic or stamped signature. The cause on that form is illness, injury or quarantine.</p>
    <p>The people who may sign are a medical doctor, a chiropractor, a podiatrist, an optometrist, a psychologist, a dentist, a midwife, a nurse practitioner, a registered nurse in an isolated area when a doctor is unavailable, or a representative of the Public Health Agency of Canada or a provincial or territorial health authority when the event is quarantine. They should be practising in Canada or the United States, and the illness or injury they are treating has to be inside their field. The <a href="${APPLY}">apply page</a> says the practitioner may charge a fee. Service Canada does not reimburse it.</p>
    <p>You may be asked to submit the certificate with the application. If you are not asked, keep it for six years. Upload is through My Service Canada Account, or you can mail it or take it to an office. Do not wait for the certificate before you submit the application. The apply page says to send documents after you apply.</p>

    <h2 id="amount">How much is the weekly payment in 2026?</h2>
    <p>55% of average insurable weekly earnings, up to $729 a week in 2026. The <a href="${AMT}">amount page</a> states both the rate and the year on the maximum: "In 2026, the maximum amount is $729 a week." The basic-rate steps are on that page. Service Canada adds the insurable earnings from your best weeks, divides by the number of best weeks, and multiplies by 55%.</p>
    <p>Best weeks are your highest-paid weeks. How many of them enter the average depends on the unemployment rate where you live, and the count is from 14 weeks to 22 weeks. Uneven pay will not match a flat annual salary. The ceiling those earnings can reach in 2026 is the maximum insurable earnings of $68,900 on the <a href="${MIE}">CRA's EI premium rates and maximums page</a>. The same CRA table prints maximum insurable earnings of $70,800 for 2027. The sickness pages read for this article state a weekly maximum for 2026 and do not print a 2027 weekly amount, so none is calculated here.</p>
    <p>Insurable earnings, the amount page says, include most kinds of pay from employment, such as wages, tips, bonuses and commissions. The CRA decides what is insurable. A family supplement can be added when annual net family income is $25,921 or less, there is at least one child under 18, and you or your spouse receive the Canada child benefit. Service Canada adds it. You do not file a separate request. The week's total still cannot pass $729. The supplement's own dollar steps are not on the page, so they are not estimated.</p>
    <p>An employer top-up is extra money from the employer. The amount page says to ask whether one exists. It does not publish a top-up percentage, and this page does not invent one. Whether that money is deducted from the EI week depends on the kind of plan, which is the next two sections.</p>

    <h2 id="waiting">Is there a waiting period on a claim that starts now?</h2>
    <p>For a new claim that starts from March 30, 2025 through October 9, 2027, the waiting period is waived. <a href="${TEMP}">Service Canada's temporary-measures page</a> says there is usually one unpaid week, like a deductible, and then waives that week for all new EI claims in the window. You may still serve it if a Supplemental Unemployment Benefit top-up works out better. The <a href="${AFTER}">sickness after-you-apply page</a> still describes the ordinary unpaid week. Read it beside the temporary-measures page. A claim opened now is inside the window. The waiver is not a permanent repeal, and the end date on the temporary-measures page is October 9, 2027.</p>
    <p>The same temporary-measures page says separation earnings are not deducted when the claim, or the allocation, starts inside March 30, 2025 to October 9, 2027. The list includes vacation pay, pay in lieu of notice, severance pay, closure bonuses and sick leave credits. That is a payout because the job ended or paused. It is not the same thing as a paid sick day while you are still employed, which is handled under working while on claim.</p>
    <p>The first payment arrives about 28 days after you apply, if you are eligible and the file is complete. If you are turned down, the page says you have 30 days after the decision is communicated to ask for a reconsideration.</p>

    <h2 id="work">What happens if you work or receive sick pay during the claim?</h2>
    <p>You can keep part of the EI payment and the earnings, unless the week is a full week of work. <a href="${WWC}">Employment and Social Development Canada's working-while-on-claim page</a> says the rule covers any type of EI benefits. You keep 50 cents of benefits for every dollar you earn, up to 90% of your previous weekly earnings. Above that cap, benefits are deducted dollar for dollar. A full week of work pays no EI that week, and the page says that does not reduce the total number of weeks payable on the claim.</p>
    <p>Declare any hours and any earnings on the report. The <a href="${AFTER}">after-you-apply page</a> says a missed disclosure can become an overpayment you have to repay. Reports are due every two weeks. Once you submit a report, you are given the date for the next one, and you have three weeks from that date to complete it. You need your social insurance number and the four-digit access code that arrives by mail. The access code is not a decision. Receiving the statement does not mean the claim is allowed.</p>
    <p>Travel is a separate stop. You are not usually eligible outside Canada. The after-you-apply page allows an exception when the treatment is not readily or immediately available where you live. Say so on the biweekly report or with the Absence from Canada form. The page encourages you to contact Service Canada about your own circumstances. It does not list which treatments qualify.</p>

    <h2 id="order">Who pays first: sick leave, short-term disability, or EI?</h2>
    <p>Paid sick leave from the employer comes before EI when the employer is in the Premium Reduction Program, and it is an earnings deduction either way. The <a href="${EXC}">Premium Reduction Program exception</a> says employees who become ill or injured need to use the employer's sick leave plan before EI. Once wage-loss indemnity or paid sick leave ends, EI may start. If EI sickness and those payments land in the same week, and the employer is in the program, all of those earnings are deducted from EI, not at 50 cents per dollar. If the employer is not in the program, the page says the default 50-cents rule applies.</p>
    <p>A registered Supplemental Unemployment Benefit plan is a third path. The <a href="${SUB}">SUB program page</a> says a registered plan that meets the rules can top up employees during illness, injury or quarantine, and those payments are not treated as earnings and are not deducted from EI. The plan has to be registered before it takes effect. One of the conditions is that the combined weekly payments from the plan and the portion of the EI weekly benefit rate do not exceed 95% of the employee's normal weekly earnings. The page also allows the plan to pay during the waiting week, when the employee has not qualified, or after EI weeks are used up. Caregiving and parental top-ups are a different employer page, covered on the <a href="/blog/ei-caregiving-benefits-canada/">caregiving benefits</a> article. They are not this illness SUB.</p>
    <div class="table-wrapper">
        <table>
            <caption>Sick leave, short-term disability and EI sickness: who pays first</caption>
            <thead>
                <tr><th>Payer</th><th>What it is</th><th>Order, and what happens to the EI week</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Federal paid medical leave</td>
                    <td>Up to 10 days a year at regular wages, for employees the <a href="${CLC}">Canada Labour Code leave page</a> covers. Unpaid medical leave on that page runs to 27 weeks.</td>
                    <td>Wages. They are earnings on an EI week. Provincial paid-sick-day counts are not on that federal page, so they are not stated here.</td>
                </tr>
                <tr>
                    <td>Paid sick leave, employer not in the Premium Reduction Program</td>
                    <td>The employer's own paid days or wage-loss payment.</td>
                    <td>The <a href="${EXC}">exception page</a> says the default 50-cents-per-dollar rule applies. On the <a href="${WWC}">working-while-on-claim page</a> that rule keeps 50 cents of EI per dollar earned, up to 90% of previous weekly earnings, then dollar for dollar. A full week of work pays no EI that week.</td>
                </tr>
                <tr>
                    <td>Wage-loss or paid sick leave, employer in the Premium Reduction Program</td>
                    <td>A short-term disability plan that meets or exceeds what EI sickness provides, which is why the employer premium can be reduced.</td>
                    <td>Use the plan first. If both are paid in the same week, all of those earnings are deducted from the EI payment.</td>
                </tr>
                <tr>
                    <td>Registered SUB plan for illness, injury or quarantine</td>
                    <td>An employer plan registered with Service Canada before its effective date.</td>
                    <td>Not earnings, and not deducted, when the plan meets the rules. Combined with the portion of the EI weekly rate, the payment cannot pass 95% of normal weekly earnings.</td>
                </tr>
                <tr>
                    <td>EI sickness</td>
                    <td>Up to 26 weeks at 55%, 2026 maximum <a href="${AMT}">$729 a week</a>.</td>
                    <td>Pays when the qualifying tests are met and the week's other earnings have been reported. It does not replace a long-term disability contract. The sickness pages do not print a group long-term disability offset.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>One dollar example on the exception page assumes a waiting week was served. The other pays a partial EI week in the first week of the claim. Neither example's dollars are reused here. A claim opened now is under the waiver unless a SUB top-up makes serving the week better. The table uses the exception page's deduction rule: 50 cents on the dollar, or the full dollar, depending on the Premium Reduction Program.</p>
    <p>The Canada Labour Code leave page covers federally regulated employees only. It gives them up to 27 weeks of unpaid medical leave, and up to 10 paid days a year, for illness, injury, organ or tissue donation, medical appointments or quarantine. Paid days are wages at the regular rate. After 30 days of continuous employment the employee earns the first 3 paid days, then 1 further day at the start of each later month, up to 10 days a year. Provincial sick-day statutes are not on that page, and they are not restated here.</p>

    <h2 id="timeline">What does one claim look like at example earnings?</h2>
    <p>At an illustration of $900 of average insurable weekly earnings, 55% is $495 a week, which is under the 2026 cap of $729. Twenty-six weeks at $495, with nothing else earned, total $12,870. Twenty-six weeks at the published cap of $729 total $18,954. Both products are our multiplication. Service Canada prints the weekly figures, not those totals. The $900 is an example we chose because 55% of it is a round number. It is not a salary from a file.</p>
    <p class="did-you-know" data-info-gain>Illustration, not a claimant: at $900 of average insurable weekly earnings the week is $495, and 26 such weeks total $12,870. A $200 sick-pay week from an employer outside the Premium Reduction Program cuts that EI week by $100, to $395. The same $200 from an employer inside the program, if both are paid in one week, cuts the EI week by the full $200, to $295. A claim starting now has the waiting week waived through October 9, 2027.</p>
    <div class="example-box">
        <strong>Illustration timeline, assuming the $900 average and a claim start inside the waiver window</strong>
        <ul>
            <li>Apply in the week earnings stop. Do not wait for a paper record of employment. More than four weeks after the last day of work can cost benefits.</li>
            <li>The waiting week is waived on a new claim inside the March 30, 2025 to October 9, 2027 window, unless a registered SUB top-up makes serving it better.</li>
            <li>The first deposit is about 28 days after you apply, if the file is complete. The <a href="/blog/emergency-fund-calculator-canada/">emergency fund calculator</a> sizes cash for that gap. It is not this benefit's formula.</li>
            <li>Up to 26 weeks can be paid. At the illustration rate that is $12,870. At the published cap it is $18,954.</li>
            <li>A $200 sick-pay week from an employer outside the Premium Reduction Program: 90% of $900 is $810, so the 50-cent rule applies. EI falls from $495 to $395. With the sick pay, the week is $595.</li>
            <li>The same $200 from an employer inside the program, paid in the same week as EI, comes off in full, so EI is $295. The usual path is to finish the employer's plan, then start EI.</li>
        </ul>
    </div>
    <p>A real average will not be $900 unless your best weeks produce that figure. Tips, a bonus, or a thin week change the best-weeks math. The amount page says Service Canada cannot tell you the exact payment until the application is processed. The estimator linked from that page is theirs. The totals above are not a second estimator.</p>

    <h2 id="self">Can a self-employed person get EI sickness benefits?</h2>
    <p>Only after opting in, and not in the week you are diagnosed. <a href="${SELF}">Service Canada's page for self-employed people</a> says the special-benefits agreement can pay up to 55% of earnings, to a maximum of $729 a week in 2026, and it lists sickness benefits at up to 26 weeks. You are treated as self-employed if you run your own business or control more than 40% of a corporation's voting shares. Regular layoff benefits are not in the list of six special benefits on that page.</p>
    <p>The <a href="${SELFEL}">self-employed eligibility page</a> requires an agreement with the Canada Employment Insurance Commission that has been active for at least 12 months before you can be paid, net self-employed earnings of at least $9,254 between January 1 and December 31, 2025, and a drop of more than 40% in the time spent on the business for at least one week. You also have to meet the conditions of the benefit you are claiming, including the medical certificate for sickness. Premiums are paid through the yearly return for as long as you stay self-employed. Registering the week the illness starts misses the 12-month wait. The private-contract side of that gap is <a href="/blog/disability-insurance-self-employed-canada/">disability insurance for the self-employed</a>.</p>
    <p>If you also have insurable earnings from an employer, the self-employed overview says the two can be combined to increase the benefit rate. Quebec residents are pointed to the Québec Parental Insurance Plan for maternity, paternity, parental and adoption benefits. That sentence is about those benefits. The sickness section of the same page does not send a Quebec claimant to a provincial sickness plan.</p>

    <h2 id="apply">How soon do you have to apply?</h2>
    <p>As soon as you stop working, and not more than four weeks after your last day if you want to avoid losing benefits. That four-week warning is on the <a href="${APPLY}">apply page</a>. Submit before every document is in hand. Electronic records of employment go straight to Service Canada. Paper records, if that is what the employer issues, have to be requested for the past 52 weeks or since the last claim, whichever is shorter, and sent in after you apply.</p>
    <p>The online application takes about an hour. A draft lasts 72 hours, then it is deleted. You will need employers for the past 52 weeks, why each job ended, your social insurance number, one parent's last name at birth, and banking details for direct deposit. Service Canada says it will not ask you to send information by email.</p>
    <p>If you recover sooner, or you need longer, contact Service Canada. Another benefit type is available only if you meet its own conditions. <a href="${ACT}">Subsection 12(5) of the Act</a> caps combined special-benefit weeks at 50 in a benefit period, unless the benefit period is extended. <a href="${REG}">The page on weeks in pay</a> says you can normally receive up to 50 weeks when regular benefits are combined with maternity, parental, sickness or caregiving benefits inside a 52-week benefit period. The same page says you cannot receive more than one type of benefit at the same time. The wider map, without these week counts, is the <a href="/blog/employment-insurance-benefits-canada/">employment insurance guide</a>.</p>

    <h2 id="longer">What if the condition is long-term?</h2>
    <p>The sickness overview points a long-term or permanent condition to Canada Pension Plan disability benefits and to disability benefits under the Québec Pension Plan. Those are different tests. This page does not state whether a CPP disability pension reduces an EI sickness week, because the sickness pages read today do not print that offset. The group long-term contract is the <a href="/blog/disability-insurance-canada-guide/">disability insurance guide</a>. A lump sum on a diagnosis is <a href="/blog/critical-illness-insurance-canada/">critical illness insurance</a>, and it is not a weekly EI payment. Where a sickness year sits among other federal tests is the <a href="/blog/government-benefits-stacking-map-canada/">benefits stacking map</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>What is the maximum EI sickness payment in 2026?</h3>
    <p>$729 a week, which is 55% of insurable earnings at the top of the range Service Canada publishes for 2026. The CRA's maximum insurable earnings for 2026 are $68,900. The CRA table also prints $70,800 for 2027. A 2027 weekly sickness maximum is not on the sickness pages, so it is not stated here.</p>
    <h3>Does a new claim serve an unpaid week before sickness benefits start?</h3>
    <p>Not on a new claim that starts from March 30, 2025 through October 9, 2027, unless serving the week is better for you because of a Supplemental Unemployment Benefit top-up. Outside that window, the sickness page describes one unpaid week. The waiver's end date is October 9, 2027.</p>
    <h3>Can EI sickness and employer sick pay land in the same week?</h3>
    <p>Often yes, and the EI week is reduced. If the employer is not in the Premium Reduction Program, you keep 50 cents of EI per dollar of earnings, up to 90% of previous weekly earnings. If the employer is in the program, you are expected to use the sick plan first, and earnings paid in the same week as EI are deducted in full.</p>
    <h3>Does a registered top-up get deducted?</h3>
    <p>Not when the plan is a registered Supplemental Unemployment Benefit plan that meets the rules. Those payments are not earnings. The combined plan payment and the portion of the EI weekly rate cannot exceed 95% of normal weekly earnings. An unregistered extra wage is outside that rule.</p>
    <h3>How long can an application wait?</h3>
    <p>Apply as soon as you stop working. The apply page says that applying more than four weeks after your last day of work may cost you benefits. You do not need the medical certificate or the record of employment in hand to submit.</p>
    <h3>Are the 26 weeks guaranteed?</h3>
    <p>No. The cap is 26 weeks, and the weeks you are paid follow how long you are unable to work. A recent claim can shorten what is left. Enough new hours can open another claim. Service Canada decides that on the file.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OFFER}">Service Canada: EI sickness benefits, what these benefits offer</a>, reviewed December 1, 2026</li>
        <li><a href="${QUAL}">Service Canada: EI sickness benefits, do you qualify</a>, reviewed December 1, 2026</li>
        <li><a href="${AMT}">Service Canada: EI sickness benefits, how much you could receive</a>, reviewed December 1, 2026</li>
        <li><a href="${APPLY}">Service Canada: EI sickness benefits, apply</a>, reviewed December 1, 2026</li>
        <li><a href="${AFTER}">Service Canada: EI sickness benefits, after you apply</a>, reviewed December 1, 2026</li>
        <li><a href="${TEMP}">Service Canada: temporary EI measures, including the waiting-period waiver to October 9, 2027</a>, reviewed December 1, 2026</li>
        <li><a href="${WWC}">Employment and Social Development Canada: working while on claim</a>, reviewed December 1, 2026</li>
        <li><a href="${EXC}">Employment and Social Development Canada: Premium Reduction Program exception for sick leave</a>, reviewed December 1, 2026</li>
        <li><a href="${SUB}">Employment and Social Development Canada: Supplemental Unemployment Benefit program</a>, reviewed December 1, 2026</li>
        <li><a href="${MIE}">Canada Revenue Agency: EI premium rates and maximums, 2026 and 2027 maximum insurable earnings</a>, reviewed December 1, 2026</li>
        <li><a href="${SELF}">Service Canada: EI special benefits for self-employed people</a>, reviewed December 1, 2026</li>
        <li><a href="${SELFEL}">Service Canada: who can qualify for self-employed special benefits</a>, reviewed December 1, 2026</li>
        <li><a href="${CLC}">Canada.ca: Canada Labour Code leaves, including medical leave</a>, reviewed December 1, 2026</li>
        <li><a href="${ACT}">Justice Laws: Employment Insurance Act, section 12</a>, reviewed December 1, 2026</li>
        <li><a href="${REG}">Service Canada: EI regular benefits, while receiving benefits, combined weeks</a>, reviewed December 1, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/employment-insurance-benefits-canada/">Employment insurance</a> — regular benefits, other special benefits, and why the weekly maximum is not printed there.</li>
        <li><a href="/blog/ei-caregiving-benefits-canada/">EI caregiving benefits</a> — compassionate care and the two family caregiver benefits.</li>
        <li><a href="/blog/maternity-parental-benefits-standard-vs-extended/">Maternity and parental benefits</a> — the other special benefits, including the standard and extended rates.</li>
        <li><a href="/blog/disability-insurance-canada-guide/">Disability insurance</a> — the contract EI sickness does not replace.</li>
        <li><a href="/blog/disability-insurance-self-employed-canada/">Disability insurance for the self-employed</a> — why the opt-in is not an own-occupation plan.</li>
        <li><a href="/blog/critical-illness-insurance-canada/">Critical illness insurance</a> — a lump sum, not a weekly benefit.</li>
        <li><a href="/blog/emergency-fund-calculator-canada/">Emergency fund calculator</a> — cash for the weeks before the first deposit.</li>
        <li><a href="/blog/government-benefits-stacking-map-canada/">Benefits stacking map</a> — where a sickness year meets other federal tests.</li>
    </ul>

    <div class="cta-section">
        <p><strong>Sickness benefits are one payment in a year that also changes the return.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, so none of them is left unclaimed.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/ei-working-while-on-claim-canada/">Working while on EI: how earnings reduce your benefits</a> &middot; <a href="/blog/record-of-employment-roe-canada/">Record of employment: what it is and what to do if it is wrong</a> &middot; <a href="/blog/ei-overpayment-benefit-repayment-canada/">EI overpayments and the benefit repayment: what you may owe</a> &middot; <a href="/blog/ei-quit-job-just-cause-canada/">Quitting your job and EI: what counts as just cause</a> &middot; <a href="/blog/short-term-disability-vs-ei-sickness-canada/">Short-term disability vs EI sickness: which pays and when</a> &middot; <a href="/blog/paid-sick-days-canada/">Paid and unpaid sick leave by province</a> &middot; <a href="/blog/maternity-parental-job-protected-leave-canada/">Maternity and parental job-protected leave</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/ei-biweekly-reports-canada/">EI biweekly reports</a></li>
        <li><a href="/blog/ei-outside-canada-travel/">EI while travelling outside Canada</a></li>
        <li><a href="/blog/combining-ei-benefits-canada/">Combining EI benefits</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const eiSicknessBenefitsCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'employment-insurance',
  slug: 'ei-sickness-benefits-canada',
  title: 'EI Sickness Benefits: Eligibility, Weeks and How to Apply',
  excerpt:
    'EI sickness benefits pay 55% of insurable earnings, up to $729 a week in 2026, for at most 26 weeks. You need 600 hours, a medical certificate, and a drop of more than 40% in weekly earnings.',
  content,
});
