import { batchFooter, batchPost } from './types';

const D = '2026-12-02';
const HUB = '/category/taxes/registered-accounts-tax/';
const HOME = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/lifelong-learning-plan.html';
const WHO = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/lifelong-learning-plan/who-participate.html';
const WD = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/lifelong-learning-plan/participate.html';
const CANCEL = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/lifelong-learning-plan/cancelling-your-withdrawal.html';
const REPAY = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/lifelong-learning-plan/repayments-your-rrsp-under.html';
const DEFS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/lifelong-learning-plan/definition-for-llp.html';
const RC96 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc96.html';
const ITA = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-146.02.html';
const TFSA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/withdraw.html';
const LOAN = 'https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/repay/start.html';
const LOANTAX = 'https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/repay/information.html';
const ITA118 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.62.html';
const ITA248 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html';
const R26 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const R25 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html';

const disclaimer = `General education, not tax advice. Lifelong Learning Plan limits, repayment timing, and the income-inclusion rule are from the Canada Revenue Agency's Lifelong Learning Plan pages and Form RC96, read on December 2, 2026, and from section 146.02 of the Income Tax Act, current to November 12, 2026 and read the same day. The TFSA withdrawal rule is from the CRA's withdrawing page, and the student-loan repayment period is from Canada.ca's student-loan start page, also read on December 2, 2026. That site's tax-information page says the interest credit is 15% and does not name a tax year. Sections 118.62 and 248, read the same day and current to November 12, 2026, compute the federal credit at the year's appropriate percentage, defined as the lowest percentage in subsection 117(2). The CRA rate table for the 2026 return puts that rate at 14%, and the 2025 table is 14.5%. Dollar amounts in the repayment schedule are an illustration that applies the LLP rules to an example withdrawal. They are not your LLP statement. A Quebec return may use different line numbers; this page does not restate Revenu Québec. Confirm your file with the CRA or a tax professional.`;

const content = `<div class="container">

    <div class="hook">
        School tuition does not have to be a taxable RRSP cash-out, but only if the withdrawal stays inside a plan the CRA already wrote down. <span class="highlight">The Lifelong Learning Plan is a repayment contract, not a scholarship.</span> This page, in our <a href="${HUB}">TFSA, RRSP and FHSA tax hub</a>, is who can use it, the dollar caps, Form RC96, and the year the repayments start.
    </div>

    <p>You can take up to $10,000 out of your RRSPs in a calendar year under the Lifelong Learning Plan, and no more than $20,000 over one participation, to pay for full-time training for you or your spouse or common-law partner. The Canada Revenue Agency generally requires repayment of one-tenth a year across 10 years. Any shortfall is income on line 12900 of that year's return.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The student is you or your spouse or common-law partner. A child does not qualify. The program is full-time unless a disability condition on the CRA's participation page is met.</li>
            <li>The annual cap is $10,000 and the participation cap is $20,000. Amounts above either cap are income in the year you go over. A spouse can run a separate participation with the same caps.</li>
            <li>Form RC96 goes to the RRSP issuer before the money moves. There is no withholding when the conditions are met. You still file a return every year until the balance is gone or included.</li>
            <li>If the student keeps qualifying, the first repayment year is the fifth year after the year of the first withdrawal. The usual annual amount is one-tenth of what you took out.</li>
            <li>A missed repayment is not a penalty percentage. The unpaid slice is added on line 12900, and the LLP balance falls by that inclusion as well as by any amount you actually repay.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who can use it</a></li>
            <li><a href="#program">The program test</a></li>
            <li><a href="#limits">Annual and total caps</a></li>
            <li><a href="#form">Form RC96</a></li>
            <li><a href="#when">When repayment starts</a></li>
            <li><a href="#schedule">Illustration schedule</a></li>
            <li><a href="#miss">Missed or extra repayments</a></li>
            <li><a href="#compare">LLP, TFSA, and a student loan</a></li>
            <li><a href="#edges">Cancellation, age 71, death, non-resident</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who can withdraw RRSP money for school?</h2>
    <p>An RRSP annuitant who is resident in Canada, withdrawing for their own full-time training or for a spouse or common-law partner, and not past the end of the year they turn 71. The CRA's <a href="${WHO}">participation page</a> says you cannot use the plan for a child, or for a child of your spouse or common-law partner.</p>
    <p>Residency has to hold when the money is paid and through the rest of that calendar year. The same page says you cannot participate after the end of the year you turn 71, because the year after that you cannot contribute to an RRSP, a pooled registered pension plan, or a specified pension plan, and those are the only places a repayment can go. The <a href="${DEFS}">definitions page</a> sets common-law partner as a person who is not your spouse and who lives with you in a conjugal relationship that has lasted at least 12 continuous months, or who is a parent of your child, or who has custody of your child in the way that page describes. A break of less than 90 days does not restart the 12 months.</p>
    <p>You and your spouse can each participate at the same time. Each of you can withdraw up to the $10,000 annual cap in the same year, and each of you has a separate $20,000 total, from your own RRSPs. You can both name the same student, or each name the other. Once a participation has a student, later withdrawals in that participation have to name the same student. A new participation, with a new student, waits until the year after the old LLP balance is zero.</p>
    <p>There is no lifetime cap on how many participations you can have. The participation page says you can start again in the year after the balance reaches zero, with a fresh $20,000. You can also be in the Lifelong Learning Plan while a <a href="/blog/home-buyers-plan-hbp-guide/">Home Buyers' Plan</a> balance is still open. The CRA says so on the participation page. The two repayments are designated separately. A dollar you mark as a Home Buyers' Plan repayment cannot also be marked as an LLP repayment.</p>

    <h2 id="program">What kind of schooling qualifies, including part-time study?</h2>
    <p>Full-time enrolment in a qualifying educational program at a designated educational institution, unless the student meets a disability condition, in which case part-time enrolment in that same kind of program is enough. The institution, not you, decides who is full-time.</p>
    <p>The <a href="${DEFS}">definitions page</a> says a qualifying educational program lasts three consecutive months or more and requires 10 hours or more a week on courses or work in the program. Lectures, labs, practical training, and research time on a thesis count. Study time does not. A technical or vocational program at an institution certified by Employment and Social Development Canada qualifies when it builds occupational skills. Other programs have to be at a post-secondary level. Correspondence and distance programs can meet the hours test and still be treated as part-time by the school. If the school calls the student part-time, the LLP full-time test fails unless a disability condition applies.</p>
    <p>Designated institutions, on that definitions page, are Canadian universities, colleges, and certain other schools; Canadian schools certified by Employment and Social Development Canada for occupational courses that are not university-credit courses; universities outside Canada when the course lasts at least three consecutive weeks and leads to a bachelor's degree or higher; and a US college or university at the post-secondary level when the student lives in Canada near the border and commutes. If you are unsure the school qualifies, the participation page points you to Guide P105 or to the CRA's individual enquiries line.</p>
    <p>Two disability routes are on the participation page. One is a signed letter from a medical doctor, a nurse practitioner, an optometrist, a speech-language pathologist, an audiologist, an occupational therapist, a physiotherapist, or a psychologist, saying the student cannot reasonably be expected to study full-time because of a mental or physical impairment. The other is entitlement to the disability amount on line 31600 for the year of the withdrawal. If the student, or someone else, was allowed that amount for the prior year and the student still meets the eligibility requirements, the LLP disability condition is met. The program still has to be one that usually demands 10 hours a week. The student who meets the disability condition may spend less than that.</p>
    <p>If the student is not already on the program, a written offer to enrol before March of the year after the withdrawal is enough to take the money. A conditional offer counts. The student then has to enrol before that March. Leaving before April of the year after the withdrawal does not by itself end the 10-year repayment, if the student finishes the program, is still registered at the end of March, or gets back less than 75% of the tuition. If 75% or more of the tuition is refundable and the student leaves before that April, the withdrawal has to be cancelled. The CRA checks T2202 slips and lines 32010 and 32020.</p>
    <p>You also cannot take a new LLP withdrawal once your repayment period has started, and you cannot use the plan for a program the student has already finished.</p>

    <h2 id="limits">What are the annual and total withdrawal limits?</h2>
    <p>$10,000 in a calendar year, and $20,000 in total for one participation. The CRA's <a href="${WD}">withdrawals page</a> calls those the annual LLP limit and the total LLP limit. The withdrawal does not have to match the tuition bill. You can take more than the invoice, up to those caps, or less.</p>
    <p>Anything over $10,000 in the calendar year is income for that year. The excess does not eat into the $20,000 total. Anything that pushes the participation over $20,000 is income in the year you cross the total. The issuer does not withhold tax on amounts that meet the conditions. You do not include those amounts in income. You do repay them, generally within 10 years, to an RRSP, a PRPP, or an SPP. A shortfall is income in the year it was due.</p>
    <div class="table-wrapper">
        <table>
            <caption>LLP withdrawal caps on the CRA withdrawals page</caption>
            <thead><tr><th>Cap</th><th>Amount</th><th>What happens above it</th></tr></thead>
            <tbody>
                <tr><td>One calendar year, per annuitant</td><td>$10,000</td><td>The excess is income in the year of the withdrawal. It does not reduce the $20,000 total.</td></tr>
                <tr><td>One participation, per annuitant</td><td>$20,000</td><td>The excess is income in the year the total is passed. A later participation, after the balance is zero, gets a new $20,000.</td></tr>
                <tr><td>A spouse participating at the same time</td><td>A separate $10,000 and $20,000 from their own RRSPs</td><td>Your cap is not a household cap. Their withdrawal is their income problem if they go over.</td></tr>
            </tbody>
        </table>
    </div>
    <p>Section 146.02 of the <a href="${ITA}">Income Tax Act</a>, current to November 12, 2026, states the same two ceilings: eligible amounts in the calendar year cannot exceed $10,000, and eligible amounts in the participation, ignoring participations that already ended, cannot exceed $20,000. The Act also stops a new eligible amount during a repayment period, and after January of the fifth calendar year of the participation unless the Minister allows a later month.</p>
    <p>The CRA states the withdrawal window in calendar language. While the student still meets the conditions, you can keep withdrawing until the earlier of the day your repayment period starts and January of the fourth calendar year after the year of the first withdrawal. A first withdrawal in 2026 can still be followed by withdrawals through January 2030, if repayment has not started. You cannot use a locked-in RRSP. The withdrawals page says locked-in money, usually from a pension, is not available for this plan. You also cannot withdraw from a PRPP or an SPP. You can repay into either of those.</p>
    <p>A contribution made in the 89 days before the withdrawal can lose its deduction. For each RRSP you withdraw from, the non-deductible part is the contributions to that plan in those 89 days, minus the value of that plan immediately after the withdrawal. If you open a plan only to withdraw, the contribution has to sit for 90 days before it is deductible. Ordinary contributions you make after the withdrawal can still be deducted, subject to your <a href="/blog/rrsp-deduction-limit-explained/">RRSP deduction limit</a>. The LLP itself is not a contribution and does not create or use deduction room.</p>

    <h2 id="form">How do you take the money out with Form RC96?</h2>
    <p>Fill out Form RC96 for every withdrawal and give it to the RRSP issuer, who completes the issuer section. The CRA's <a href="${RC96}">RC96 page</a> describes the form as the request to withdraw RRSP funds under the plan. The PDFs linked on that page are named rc96-25e and rc96-fill-25e.</p>
    <div class="example-box">
        <strong>Script for the issuer, not a filled form:</strong>
        <p>Ask the issuer to process an LLP withdrawal only after they have Part 1 of Form RC96, with you or your spouse or common-law partner named as the student. Ask them to confirm they will not withhold tax because the LLP conditions are met, and that the T4RSP will show the amount in the LLP box. If the plan is locked-in, stop. That money is not available for this withdrawal.</p>
    </div>
    <p>Starting in the year of the first withdrawal, you file a return every year until every dollar is repaid or included in income, even if you owe nothing and even if you made no repayment. Schedule 7 reports the withdrawal or the repayment. If your spouse or common-law partner is the student, tick box 26400. If you skip that box, the CRA assumes you are the student. The student has to stay the same across years of the same participation.</p>
    <p>You can withdraw from more than one RRSP. Each withdrawal needs its own RC96. The purpose has to be the plan. A withdrawal you take for something else is an ordinary RRSP withdrawal, with withholding, and it is income. The ordinary withholding rules are the <a href="/blog/rrsp-withdrawal-tax-by-province/">withdrawal-tax guide</a>, not this page.</p>

    <h2 id="when">When does the repayment period start?</h2>
    <p>The latest start is the fifth year after the year of your first LLP withdrawal. If the student keeps being a qualifying student for at least three months every year, that latest year is the year you start. If the student misses that three-month test two years in a row, the repayment period usually starts in the second of those two years. The CRA's <a href="${REPAY}">repayment page</a> prints a four-step chart, and it says that in most cases you start before the fifth year.</p>
    <p>The chart, in short: you do not repay in the year of the first withdrawal. In the fifth year after that withdrawal, you must start. In an earlier year, you do not start if the student is a qualifying student for at least three months this year, or was one for at least three months last year. If neither year has those three months, you start this year. A short program that never produces three consecutive months in any calendar year makes the first repayment year the second year after the withdrawal year. Leaving the program is a different path: it can force a cancellation instead of an early repayment schedule, which is the 75% tuition test above.</p>
    <p>A qualifying student, for months after 2016, is defined on the definitions page as someone registered in a qualifying educational program as a full-time student at a designated institution, with a certificate from the school if the Minister asks. The disability routes above are what let a part-time student into the plan. They do not rewrite this three-month test unless the student still meets the qualifying-student definition the CRA is applying. If you are unsure a part-time year counts as three months, ask the CRA before you skip a repayment year. This page does not invent a part-time exception the repayment chart does not print.</p>
    <p>The Act's repayment-period definition in section 146.02 is the same idea in statute language. Repayment begins at the start of the sixth calendar year of the participation, unless the student failed the qualifying-student test for at least three months in two consecutive years inside the participation, in which case it can begin in the third, fourth, or fifth calendar year of the participation. A participation starts on January 1 of the year of the first eligible withdrawal, when the balance was nil at the start of that year, and it ends when a later January 1 arrives with a nil balance.</p>

    <h2 id="schedule">What does a 10-year repayment look like on an example withdrawal?</h2>
    <p>One-tenth of the total you withdrew, each year of the repayment period, if you repay exactly the minimum and nothing early. The repayment page says that directly: for each year of the repayment period you must repay one-tenth of the total withdrawn until the balance is zero. The illustration below uses that fraction on a single $10,000 withdrawal, which is the annual cap, taken in 2026 and not followed by any other LLP withdrawal.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration repayment schedule for a $10,000 LLP withdrawal in 2026, with the student still qualifying every year, so the first repayment year is 2031 and the minimum is $1,000 a year, plus the balance math if that first year is $2,800 instead, or is missed.</p>
    <div class="example-box">
        <strong>Illustration, not an LLP statement:</strong> one annuitant, one withdrawal of $10,000 in 2026, no later LLP withdrawal, and a student who is a qualifying student for at least three months in every year through the fourth year after 2026. On the CRA chart, 2031 is the fifth year after 2026, so 2031 is the first repayment year. One-tenth of $10,000 is $1,000.
        <div class="table-wrapper">
            <table>
                <caption>Illustration: minimum LLP repayments on a $10,000 withdrawal made in 2026</caption>
                <thead><tr><th>Path</th><th>2031</th><th>Each later year</th><th>Where the $10,000 goes</th></tr></thead>
                <tbody>
                    <tr><td>Pay the minimum</td><td>Designate $1,000</td><td>$1,000 a year from 2032 through 2040</td><td>Ten payments of $1,000. Nothing is added on line 12900 if each designation is made.</td></tr>
                    <tr><td>Pay more in 2031</td><td>Designate $2,800</td><td>$800 a year for the nine years 2032 through 2040</td><td>Balance after 2031 is $7,200. The repayment page says to divide the balance by the years left. $7,200 divided by 9 is $800. $2,800 plus nine times $800 is $10,000.</td></tr>
                    <tr><td>Miss 2031</td><td>Designate nothing. Include $1,000 on line 12900 for the 2031 tax year.</td><td>$1,000 a year for 2032 through 2040</td><td>The balance falls by the inclusion, to $9,000. $9,000 divided by 9 is $1,000. The inclusion plus the later payments still account for $10,000.</td></tr>
                </tbody>
            </table>
        </div>
        <p>The $10,000, the $2,800, and the year 2026 are example choices. The $1,000, the $7,200, the $800, and the $9,000 are arithmetic on the CRA's one-tenth rule and on its instruction to divide the remaining balance by the years left. Your LLP statement of account, sent with the notice of assessment or on Form T1028, is the number you actually designate.</p>
    </div>
    <p>An early repayment reduces the first required amount rather than creating a deduction. The CRA's own example on the repayment page uses a first repayment year of 2026, a required amount of $1,000, and an early repayment of $600 in 2025, which leaves $400 to repay in 2026. That is their example, not the schedule above. Contributions you make before the first repayment year and designate on Schedule 7 are what produce that reduction.</p>

    <h2 id="miss">What happens if you repay less, or more, than the statement asks?</h2>
    <p>Repay less and the difference is income on line 12900. Repay more and later years get smaller, because you divide the new balance by the years still left in the 10-year period. The repayment page says the amount you include cannot be more than the required repayment minus the amount you designate.</p>
    <p>The balance falls by both the repayment and the income inclusion. That is why a missed year does not leave the original balance sitting there with a shorter clock and a larger annual bill. In the illustration, missing the $1,000 and including it drops the balance from $10,000 to $9,000, and the next nine years stay at $1,000. Paying $2,800 in the first year drops the balance to $7,200 and cuts the later years to $800.</p>
    <p>A repayment is a contribution you designate on Schedule 7, made in the repayment year or in the first 60 days of the next year, to your own RRSP, PRPP, or SPP. You can open a new RRSP to receive it. You can designate a repayment even when your deduction limit is zero or negative. The CRA does not treat the designated amount as an RRSP contribution, so you cannot deduct it. The <a href="/blog/rrsp-deadline-first-60-days/">first-60-days page</a> is the contribution deadline. An LLP designation uses that same window and then refuses the deduction.</p>
    <p>You cannot designate a contribution to a spouse's RRSP, a direct transfer from a pension, an FHSA, a RRIF, or another RRSP, a retiring allowance you transfer and deduct, an amount you already deducted for the prior year, an amount you already designated under either plan, or an amount you are using as a Home Buyers' Plan repayment. Those exclusions are a list on the repayment page. Read it before you move a transfer and call it a repayment.</p>

    <h2 id="compare">How does the LLP compare with a TFSA withdrawal and a student loan?</h2>
    <p>The LLP keeps the withdrawal out of income only if you repay it, or if you include the part you do not repay. The TFSA withdrawal page does not put that withdrawal on a line of the return, and the room comes back on January 1 of the next calendar year. A government student loan does not touch the RRSP, and Canada.ca starts repayment after a six-month non-repayment period once studies end.</p>
    <div class="table-wrapper">
        <table>
            <caption>Three ways to fund school, using the rules cited in this section. Not a recommendation for a household.</caption>
            <thead><tr><th>Source</th><th>Tax on the way out</th><th>What you owe later</th><th>What you give up</th></tr></thead>
            <tbody>
                <tr><td>Lifelong Learning Plan</td><td>Not included if the conditions hold and you repay on the schedule. A shortfall is income on line 12900.</td><td>Generally one-tenth a year for 10 years, back into your own RRSP, PRPP, or SPP. The repayment is not deductible.</td><td>The money is out of the RRSP until you put it back, so it is not growing inside the plan in the meantime. Caps are $10,000 a year and $20,000 in total.</td></tr>
                <tr><td>TFSA</td><td>The CRA's <a href="${TFSA}">withdrawal page</a> does not put the withdrawal on a line of the return. It says a non-resident may withdraw tax-free. Room is not restored in the same year.</td><td>No repayment contract. The amount withdrawn is added back as room on January 1 of the next calendar year. Putting it back sooner, without other room, is an over-contribution taxed at 1% a month.</td><td>You use TFSA room you already had. There is no school test and no Form RC96. There is also no $10,000 LLP-style cap, other than whatever is in the account.</td></tr>
                <tr><td>Government student loan</td><td>The loan proceeds are not a line on this comparison as income. Interest you pay can be a credit.</td><td>Canada.ca's <a href="${LOAN}">repayment start page</a> says there is a six-month non-repayment period after you finish your final term, drop from full-time to part-time, or leave school. The <a href="${LOANTAX}">tax-information page</a> says the credit is 15% of interest paid on federal and provincial or territorial government student loans, and it does not name a tax year. <a href="${ITA118}">Section 118.62</a> computes that federal credit as the appropriate percentage for the year times the interest. <a href="${ITA248}">Section 248</a> defines the appropriate percentage as the lowest percentage in subsection 117(2) for the year. The CRA <a href="${R26}">rate table for the 2026 return</a> puts that lowest federal rate at 14%. The <a href="${R25}">2025 table</a> is 14.5%, and that page says the federal rate decreased from 15% to 14% on July 1, 2025.</td><td>It is a debt, with the lender's terms. This page does not restate a loan interest rate, because the student-aid pages do not print one. Quebec, Nunavut, and the Northwest Territories are repaid to the province or territory, not through the National Student Loans Service Centre.</td></tr>
            </tbody>
        </table>
    </div>
    <p>Use the LLP when the RRSP is the cash you have, the program qualifies, and you can live with a 10-year designation that is not a deduction. Use the TFSA when you may need the money back in the same calendar year inside the account, or when you do not want a repayment on line 12900 if a term gets interrupted. Use a student loan when you would rather keep both registered accounts intact and you have read the actual loan agreement. The <a href="/blog/tuition-tax-credit-canada/">tuition credit</a> and the <a href="/blog/canada-training-credit-canada/">Canada training credit</a> are separate claims. They do not replace a repayment.</p>
    <div class="flowchart">
        <div class="flow-node decision">Is the student you or your spouse, on a qualifying program, and is the cash in your RRSP rather than a locked-in plan?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes, and you can repay one-tenth a year: Form RC96 and the LLP.</div>
            <div class="flow-node result">The cash is in a TFSA and you want no repayment contract: withdraw, and do not recontribute the same year unless room remains.</div>
            <div class="flow-node result">You would rather borrow: read the six-month non-repayment period. The student-aid page prints a 15% interest credit and does not name a year. The lowest federal rate on the 2026 return is 14%.</div>
        </div>
    </div>

    <h2 id="edges">What cancels a withdrawal, and what changes at 71, on death, or if you leave Canada?</h2>
    <p>Cancel when the student had only an offer and did not enrol before March of the next year, when the student left before April of the year after the withdrawal and 75% or more of the tuition is refundable, or when you became a non-resident before the end of the withdrawal year. Repay the RRSP, then send Form RC97 or a letter.</p>
    <p>The <a href="${CANCEL}">cancellation page</a> says a resident who files the return for the withdrawal year has until December 31 of the following year to make the cancellation payment. A non-resident filer has until the earlier of the day they file that return and December 31 of the year after the withdrawal. Unpaid amounts are included in income for the year of the withdrawal, by reassessment if the return was already assessed. A cancellation payment is not an RRSP contribution and does not go in Part A of Schedule 7. It cannot go to a PRPP, an SPP, or a spouse's plan. The form and the contribution receipt go to the Pension Workflow Team in Sudbury or Winnipeg, depending on the province of your home address, or through CRA My Account. The <a href="/blog/cra-my-account-guide/">CRA My Account guide</a> is how that sign-in works. The LLP balance itself is also visible there. The hub page says to use a CRA online service for the balance.</p>
    <p>In the year you turn 71 you can repay the rest, repay part of it, or repay nothing. The year after, you cannot contribute. Whatever balance remains at the start of the year you turn 72, or at the start of the year you turn 71 if you repay nothing that year, is divided by the years still left, and that amount is included on line 12900 each of those years. The repayment page states both splits.</p>
    <p>Death usually puts the LLP balance on the final return. A spouse or common-law partner who was resident in Canada immediately before the death can elect, with the legal representative, on Form RC98 or in a signed letter, to take over the repayments and keep the balance off the final return. The survivor then repays into their own RRSP, PRPP, or SPP. If the survivor had no LLP balance of their own, the repayment page treats the year of death as the year of their first withdrawal for timing purposes, and treats them as the student. Their remaining total room is $20,000 minus the balance they took over. In the year of death their annual room is $10,000 minus that balance. If they already had a balance, the two balances add together, and the CRA will not include the excess over $10,000 or $20,000 in either person's income. If the student dies and the student was not the annuitant, the annuitant keeps the ordinary 10-year schedule.</p>
    <p>Becoming a non-resident after the withdrawal year means you repay the balance or include it. The due date is the earlier of the day you file the return for the year you become a non-resident and 60 days after you become a non-resident. The unpaid amount is income for the resident portion of that year. Becoming a non-resident before the withdrawal year ends is a cancellation, not this inclusion.</p>
    <div class="warning-box">
        <strong>Mix-ups that turn the plan into ordinary income:</strong>
        <ul>
            <li>Naming a child, or switching the student halfway through a participation.</li>
            <li>Using a locked-in RRSP, or withdrawing from a PRPP or SPP.</li>
            <li>Missing the March enrolment deadline and not cancelling by December 31 of the next year.</li>
            <li>Deducting the repayment, or parking it in a spousal RRSP.</li>
            <li>Borrowing the Home Buyers' Plan's dollar cap or its repayment clock. Those are a different plan. The <a href="/blog/rrsp-playbook/">RRSP playbook</a> is the account. This page is the school withdrawal.</li>
        </ul>
    </div>
    <ul class="checklist">
        <li>Confirm the student, the school, and full-time status, or a disability condition if the student is part-time.</li>
        <li>Confirm the plan is not locked-in, and that this year's withdrawals plus this one stay within $10,000 and within $20,000 for the participation.</li>
        <li>Give the issuer Form RC96. File Schedule 7, including box 26400 if your spouse is the student.</li>
        <li>Watch the March deadline if the student had only an offer. Diary the first repayment year from the CRA chart, not from a guess.</li>
        <li>Designate repayments on Schedule 7 in the year or the first 60 days after it. Do not claim them as a deduction.</li>
    </ul>
    <p>A participation that spans a separation, a bankruptcy, or a move to Quebec's lines on the provincial return is a file for a tax professional. So is a withdrawal from a spousal RRSP where attribution might still matter outside this plan. This page does not give you that answer.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can the Lifelong Learning Plan pay a child's tuition?</h3>
    <p>No. The CRA's participation page says the student is you or your spouse or common-law partner. A child is not an LLP student. A registered education savings plan is a different account.</p>
    <h3>Do both spouses get $20,000?</h3>
    <p>Yes, if each of you withdraws from your own RRSPs and each participation stays inside the rules. Each annuitant has an annual cap of $10,000 and a total cap of $20,000. One person's withdrawal does not fill the other's cap.</p>
    <h3>Is the repayment an RRSP deduction?</h3>
    <p>No. The repayment page says a designated LLP repayment is not treated as an RRSP contribution, so you cannot deduct it, even when your deduction limit is zero. You still have to make the contribution to your own RRSP, PRPP, or SPP.</p>
    <h3>Can someone be in the Home Buyers' Plan at the same time?</h3>
    <p>Yes. The participation page says you can use the LLP even if a Home Buyers' Plan balance is not yet repaid. The designations are separate. One contribution cannot be designated under both plans for the same year.</p>
    <h3>What if the school calls the program part-time?</h3>
    <p>Part-time status fails the LLP unless a disability condition on the participation page is met. The hours test for a qualifying program and the school's full-time label are separate. Distance courses can meet the hours test and still be part-time in the school's records.</p>
    <h3>When is the money due back if the program never starts?</h3>
    <p>Cancel the withdrawal. If you are a resident when you file the return for the withdrawal year, the cancellation payment is due December 31 of the next year. Amounts you do not repay are included in income for the year you took the money.</p>
    <h3>Does a TFSA withdrawal follow this 10-year clock?</h3>
    <p>No. The CRA's TFSA withdrawal page adds the amount back as contribution room on January 1 of the next calendar year. There is no school test and no line 12900 inclusion. Recontributing in the same year without other room is taxed at 1% a month.</p>
    <h3>Where is the balance the CRA expects repaid?</h3>
    <p>On the LLP statement of account with your notice of assessment, notice of reassessment, or Form T1028, and in a CRA online account. That statement is the required amount. The illustration on this page is not.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${HOME}">Canada Revenue Agency: Lifelong Learning Plan</a>, reviewed December 2, 2026</li>
        <li><a href="${WHO}">Canada Revenue Agency: Participating in the Lifelong Learning Plan</a>, reviewed December 2, 2026</li>
        <li><a href="${WD}">Canada Revenue Agency: Lifelong Learning Plan withdrawals</a>, reviewed December 2, 2026</li>
        <li><a href="${CANCEL}">Canada Revenue Agency: Cancelling a Lifelong Learning Plan withdrawal</a>, reviewed December 2, 2026</li>
        <li><a href="${REPAY}">Canada Revenue Agency: Repayments to your RRSP under the Lifelong Learning Plan</a>, reviewed December 2, 2026</li>
        <li><a href="${DEFS}">Canada Revenue Agency: Definitions for the Lifelong Learning Plan</a>, reviewed December 2, 2026</li>
        <li><a href="${RC96}">Canada Revenue Agency: Form RC96, Lifelong Learning Plan request to withdraw funds from an RRSP</a>, reviewed December 2, 2026</li>
        <li><a href="${ITA}">Justice Laws: Income Tax Act, section 146.02</a>, current to 2026-11-12, reviewed December 2, 2026</li>
        <li><a href="${TFSA}">Canada Revenue Agency: Withdrawing from a TFSA</a>, reviewed December 2, 2026</li>
        <li><a href="${LOAN}">Canada.ca: Repay a student loan, how to start</a>, reviewed December 2, 2026</li>
        <li><a href="${LOANTAX}">Canada.ca: Repay a student loan, tax information</a>, reviewed December 2, 2026</li>
        <li><a href="${ITA118}">Justice Laws: Income Tax Act, section 118.62, credit for interest on a student loan</a>, current to 2026-11-12, reviewed December 2, 2026</li>
        <li><a href="${ITA248}">Justice Laws: Income Tax Act, section 248, definition of appropriate percentage</a>, current to 2026-11-12, reviewed December 2, 2026</li>
        <li><a href="${R26}">Canada Revenue Agency: Current year tax rates and income brackets (2026)</a>, reviewed December 2, 2026</li>
        <li><a href="${R25}">Canada Revenue Agency: Last year tax rates and income brackets (2025)</a>, reviewed December 2, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/rrsp-playbook/">RRSP playbook: the account this withdrawal comes from</a></li>
        <li><a href="/blog/rrsp-deduction-limit-explained/">How the RRSP deduction limit is built, and why a repayment is not one</a></li>
        <li><a href="/blog/home-buyers-plan-hbp-guide/">Home Buyers' Plan: the other RRSP withdrawal, with a different clock</a></li>
        <li><a href="/blog/tuition-tax-credit-canada/">Tuition tax credit</a></li>
        <li><a href="/blog/canada-training-credit-canada/">Canada training credit</a></li>
        <li><a href="/blog/tfsa-strategies/">TFSA strategies, if the cash is not inside an RRSP</a></li>
        <li><a href="/blog/contribution-limits/">Contribution limits for the registered accounts</a></li>
        <li><a href="/blog/rrsp-vs-tfsa-vs-fhsa/">RRSP, TFSA, and FHSA compared</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The repayment is a line on a return, every year it is due.</strong></p>
        <p>The 2026 tax guide is the filing companion for Schedule 7, the tuition credit, and the rest of the return. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/canada-student-loan-repayment/">Canada Student Loan repayment: interest, RAP and payoff</a> &middot; <a href="/blog/tuition-tax-credit-canada/">Tuition tax credit</a> &middot; <a href="/blog/resp-withdrawals-eap-canada/">RESP withdrawals: how EAPs and PSE payments work</a> &middot; <a href="/blog/resp-accumulated-income-payment-canada/">RESP accumulated income payments: tax, rules and the RRSP rollover</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const lifelongLearningPlanLlpCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'registered-accounts-tax',
  slug: 'lifelong-learning-plan-llp-canada',
  title: 'RRSP Lifelong Learning Plan: Withdraw for School and Repay It',
  excerpt:
    'Who can use the RRSP Lifelong Learning Plan, the $10,000 and $20,000 caps, Form RC96, and when the 10-year repayment starts if you miss a year.',
  content,
});
