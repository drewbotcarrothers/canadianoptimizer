import { batchFooter, batchPost } from './types';

const D = '2026-12-06';
const HUB = '/category/taxes/registered-accounts-tax/';
const T4084 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4084/pension-adjustment-guide.html';
const CALC = 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/pension-adjustement-calculation.html';
const LIMITS = 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html';
const DEDUCT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/contributions-affect-your-rrsp-prpp-deduction-limit.html';
const WHERE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/where-you-find-your-rrsp-prpp-deduction-limit.html';
const LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-20600-pension-adjustment.html';
const T4 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t4-slips/t4-statement-remuneration-paid.html';
const QA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-20600-pension-adjustment/questions-answers-about-line-206-pension-adjustment.html';

const disclaimer = `General education, not tax advice. Pension-credit formulas come from CRA Guide T4084 and the CRA pension-adjustment calculation sheets, read December 6, 2026. Dollar limits come from the CRA limits table and the RRSP deduction-limit page, read the same day. The 2026 tax year is the year named on the line 20600 page. Morgan, Quinn, the $72,000 earnings, the 2% and 4% plan rates, and the dollar results are a labelled illustration. The figure on your notice of assessment is the one that counts.`;

const content = `<div class="container">

    <div class="hook">
        A workplace pension does not sit beside your RRSP room. <span class="highlight">It uses some of that room, and the pension adjustment is the number that measures the use.</span> The tax rules for registered accounts are in our <a href="${HUB}">TFSA, RRSP and FHSA tax hub</a>.
    </div>

    <p>A pension adjustment is the total of your pension credits with one employer for the year. It is reported in box 52 of the T4, and it is not income and not a deduction. On the 2026 tax return it goes on line 20600. The CRA then reduces the following year's RRSP deduction limit by that amount.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>A pension adjustment is the sum of pension credits from the registered pension plans and deferred profit sharing plans that employer sponsors. <a href="${T4084}">Guide T4084</a> says it can be zero and cannot be negative.</li>
            <li>A defined-benefit credit is 9 times the benefit earned in the year, minus the $600 offset. If that result is negative, the credit is zero.</li>
            <li>A money-purchase credit is employer contributions, member contributions, forfeited amounts allocated to the member, and surplus allocated to the member. Transfers in from an RRSP or another registered plan are left out.</li>
            <li>The <a href="${LIMITS}">CRA limits table</a> prints a 2026 RRSP dollar limit of $33,810 and a 2027 RRSP dollar limit of $35,390. The 2026 money-purchase limit is also $35,390. The 2026 defined-benefit limit is $3,932.22.</li>
            <li>The amount you can deduct is the figure on the notice of assessment, on Form T1028, or in the CRA account. Rebuilding the pension adjustment tells you whether that figure makes sense. It does not replace it.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the adjustment is</a></li>
            <li><a href="#where">Where it shows up</a></li>
            <li><a href="#db">Defined benefit</a></li>
            <li><a href="#dc">Money purchase</a></li>
            <li><a href="#example">Two illustrations</a></li>
            <li><a href="#par">Reversals and past service</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a pension adjustment?</h2>
    <p>It is one employer's total of the pension credits you earned in the year, and it reduces next year's RRSP room. <a href="${T4084}">Guide T4084</a> describes the pension credit as a measure of the benefits earned during the calendar year under a registered pension plan or a deferred profit sharing plan. The pension adjustment is the total of those credits for one employer. Most people are in one plan, so the credit and the adjustment are the same number. The guide says an adjustment can be zero and is never negative, and that none is required for a person who died in the year.</p>
    <p>The point of the number is the overall cap on tax-assisted retirement saving. <a href="${T4084}">T4084</a> says that cap is 18% of earned income, up to a dollar limit, shared across registered pension plans, deferred profit sharing plans, RRSPs and pooled plans. Someone in a pension should not also receive a full 18% RRSP limit on top of the pension. The adjustment is how the CRA removes the pension's slice. The guide says the $600 offset inside the defined-benefit formula is there so that, in most cases, a defined-benefit member still has at least $600 of RRSP room for the following year. The illustration later in this article is built so you can see that $600 appear, and see a money-purchase member at the same earnings keep more.</p>
    <p>How the rest of the deduction limit is assembled, including room carried from earlier years, is <a href="/blog/rrsp-deduction-limit-explained/">the RRSP deduction limit</a>. This page stops at the pension adjustment itself: how the credit is built, which year it hits, and what two common plan designs do to the same earnings. The plan types, as a retirement choice rather than as a tax credit, are <a href="/blog/db-vs-dc-pensions-canada/">defined benefit versus defined contribution</a>.</p>

    <h2 id="where">Where does the pension adjustment appear?</h2>
    <p>In box 52 of the T4, in box 034 of a T4A if one is issued, and on line 20600 of the return. It is not taxed and it is not deducted. The <a href="${LINE}">line 20600 page</a>, headed as the 2026 tax year, says the pension adjustment is the value of the benefits you earned in 2026 under your employer's registered pension plans and deferred profit sharing plans, and possibly some unregistered arrangements. It says you enter the total of every box 52 and every box 034. It says the amount is not included as income and is not allowed as a deduction. It also says that, generally, the adjustment reduces the RRSP deduction limit for the following year, and that the limit is in the CRA account.</p>
    <p>The <a href="${T4}">T4 slip page</a> describes box 52 the same way: the value of benefits earned in the year under a registered pension plan or a deferred profit sharing plan, not income and not a deduction, entered on line 20600. That page says the CRA uses it to calculate the RRSP deduction limit for next year, shown on the latest notice of assessment or reassessment, or on Form T1028, and the form name printed there is "Your RRSP/PRPP Information for 2025." The <a href="${WHERE}">where-to-find page</a> names Form T1028, Your RRSP Information for 2026, and says the CRA may send it when the limit changed, when the statement was missing from the notice, or when you are in the Home Buyer's Plan or the Lifelong Learning Plan. Both form titles are what those two pages print. Use the notice, the T1028 you actually received, or the CRA account. Do not pick a year off a blog because two CRA pages name two form years.</p>
    <p><a href="${T4084}">T4084</a> tells the employer to report the adjustment on the T4 filed by February 28, in box 52. If the adjustment is zero, the box is left blank. The registration number of the plan goes in box 50, unless the adjustment is zero and the member contributed nothing. If the member is in more than one plan, the slip shows the number of the plan with the largest adjustment. Credits are rounded to the nearest dollar, and a halfway amount is rounded up to the next dollar. The <a href="${QA}">questions-and-answers page</a> for line 20600 says that forgetting the adjustment overstates the following year's RRSP deduction limit and can leave you over the limit. Fixing a filed return is a T1 adjustment. What the monthly tax looks like once you are over is <a href="/blog/rrsp-overcontribution-penalty-canada/">the RRSP over-contribution penalty</a>.</p>
    <p>The <a href="${DEDUCT}">deduction-limit page</a> is the arithmetic the notice is running. Unused room from the end of the prior year, plus the lesser of 18% of the previous year's earned income and the annual RRSP limit, after subtracting the pension adjustment (or a prescribed amount for a connected person), plus a pension adjustment reversal, minus a net past service pension adjustment. The page states the annual RRSP limit for 2026 as $33,810. It tells you to use Chart 3 of Guide T4040 if you want to rebuild the whole limit. This page uses that structure only to show what one year's pension adjustment does to the next year's new room. Earned-income additions and subtractions, union dues, and losses are left to the deduction-limit guide.</p>

    <h2 id="db">How does the CRA turn a defined-benefit accrual into a pension adjustment?</h2>
    <p>Multiply the pension earned for that one year by 9, then subtract $600. <a href="${T4084}">Section 5.2 of T4084</a> says the credit uses the benefit earned during the year, including a benefit that has not vested yet. If you leave before vesting, the employer still reports the adjustment, and a pension adjustment reversal is a separate calculation. The benefit earned is, in general, the annual pension that would be payable counting service through the end of the year, minus the annual pension that would have been payable without that year. When the formula is a percentage of earnings, multiply pensionable earnings for the year by the benefit rate. A flat-benefit plan uses the flat amount for the year.</p>
    <p>A few amounts are left out of the benefit earned, on the same section. Bridging benefits are out. Indexing of old earnings up to the year the pension is calculated is out. An early-retirement reduction is out, even if you retired during the year. A cost-of-living increase that stays inside the guide's own limit is out. Extra benefits that exist only because you contributed more than half the value of the pension, which some provincial statutes require, are out. The guide says to use the year's maximum pensionable earnings for the year of the credit, even if the plan text points at a different year's figure. For a final-average or best-average or career-average formula, use this year's earnings, not a prior year's earnings that the pension itself might use at retirement.</p>
    <p>The last step is the formula <a href="${T4084}">T4084</a> prints: 9 times the benefit earned, minus $600. The <a href="${CALC}">calculation sheet</a> shows the same three lines, and it calls the benefit the "benefit entitlement." One of its examples is a 2% final-average formula on earnings of $45,000, which it converts to a benefit entitlement of $900 before the 9 and the $600. Another is a flat $45 a month, converted to $540 for the year. This article does not reuse those CRA sample earnings. It uses its own illustration further down. If 9 times the benefit minus $600 is negative, the credit is zero.</p>
    <p>There is a published ceiling on how large a defined benefit accrual can be. The <a href="${LIMITS}">limits table</a> prints a 2026 defined-benefit limit of $3,932.22 and a 2027 defined-benefit limit of $4,043.33. The illustration below accrues $1,440, which is under the 2026 limit, so the ceiling does not change the arithmetic. The same table prints a 2026 year's maximum pensionable earnings of $74,600. A plan that accrues a lower rate up to that figure and a higher rate above it has to use the 2026 figure when it builds the 2026 credit, on the rule in T4084. The illustration uses a single rate on earnings below $74,600, so the split does not arise.</p>

    <h2 id="dc">How does a defined-contribution plan report a pension adjustment?</h2>
    <p>Add the dollars that went into the member's account for the year. There is no 9 and no $600. <a href="${T4084}">Section 5.1</a> includes all employer contributions made in the year and relating to the year, all member contributions made in the year and relating to the year, forfeited amounts and their earnings allocated to the member, and surplus allocated to the member. Contributions the employer makes by the end of February that relate to the prior year are treated as the prior year's contributions. Member contributions do not include amounts transferred from an RRSP, a registered pension plan, a pooled plan or a deferred profit sharing plan. The <a href="${CALC}">money-purchase sheet</a> uses four lines for the same idea: employer contributions, employee contributions (required and voluntary), forfeitures, and surplus.</p>
    <p>Forfeitures are nil when vesting is immediate, or when unvested money goes back to the employer. They are included when unvested employer money is allocated to the people who stayed. Surplus is nil when the plan has always been a money-purchase plan. It is included when a defined-benefit plan converted, surplus moved with it, and a slice of that surplus was allocated to the member in the year. A deferred profit sharing plan is a cousin, not a copy. <a href="${CALC}">Its sheet</a> is employer contributions plus forfeitures, minus certain amounts refunded. <a href="${T4084}">T4084</a> says members cannot contribute to a deferred profit sharing plan. If your only workplace plan is that kind of plan, box 52 can still be filled, and the same "following year" reduction applies. The illustrations below are pension plans, not deferred profit sharing plans.</p>
    <p>T4084's own money-purchase example measures the credit against the lesser of 18% of earnings and the money-purchase limit for that year. The <a href="${LIMITS}">limits table</a> prints a 2026 money-purchase limit of $35,390 and a 2027 money-purchase limit of $36,390. The 2027 RRSP dollar limit on that table is $35,390, the same dollars as the 2026 money-purchase limit. The 2026 RRSP dollar limit is $33,810, which the <a href="${DEDUCT}">deduction-limit page</a> also states. A credit built from ordinary contributions at the earnings in the illustration is far under both the 18% test and the $35,390 money-purchase limit. The page does not need a capped example to show the method.</p>

    <h2 id="example">How much RRSP room is left for one defined-benefit member and one money-purchase member?</h2>
    <p>At the same illustration earnings of $72,000, the defined-benefit member's new 2027 room is $600 and the money-purchase member's new 2027 room is $7,200. Both figures assume the 2026 pension adjustment is the only adjustment, that nothing is carried in from earlier years, and that there is no reversal and no past-service adjustment. Both treat $72,000 as earned income, with no dues, expenses or losses taken off. The <a href="${LIMITS}">2027 RRSP dollar limit</a> is $35,390. Eighteen percent of $72,000 is $12,960, which is under $35,390, so the dollar limit does not bind.</p>
    <div class="example-box">
        <div class="example-title">Illustration: Morgan, a defined-benefit member, 2026 credit and 2027 room</div>
        <p>Morgan's plan, for this illustration only, credits 2% of pensionable earnings for the year. Pensionable earnings equal the $72,000. T4084 says to use the year's earnings even when the pension at retirement will look at a final average.</p>
        <div class="example-calculation">
            <div class="line"><span>Benefit earned, 2% of $72,000</span><span>$1,440</span></div>
            <div class="line"><span>9 times $1,440</span><span>$12,960</span></div>
            <div class="line"><span>Minus the $600 offset</span><span>$12,360</span></div>
            <div class="line"><span>18% of $72,000</span><span>$12,960</span></div>
            <div class="line total"><span>New 2027 room, $12,960 minus $12,360</span><span>$600</span></div>
        </div>
    </div>
    <div class="example-box">
        <div class="example-title">Illustration: Quinn, a money-purchase member, same earnings</div>
        <p>Quinn's plan, for this illustration only, requires 4% from the member and 4% from the employer. Nothing is forfeited, no surplus is allocated, and nothing is transferred in from another registered account.</p>
        <div class="example-calculation">
            <div class="line"><span>Member contributions, 4% of $72,000</span><span>$2,880</span></div>
            <div class="line"><span>Employer contributions, 4% of $72,000</span><span>$2,880</span></div>
            <div class="line"><span>2026 pension credit, and the pension adjustment</span><span>$5,760</span></div>
            <div class="line"><span>18% of $72,000</span><span>$12,960</span></div>
            <div class="line total"><span>New 2027 room, $12,960 minus $5,760</span><span>$7,200</span></div>
        </div>
    </div>
    <p class="did-you-know" data-info-gain><strong>Same illustration earnings, two pension adjustments:</strong> Morgan accrues 2% of $72,000, so the 2026 defined-benefit credit is $12,360 and new 2027 RRSP room is $600. Quinn contributes 4% and the employer contributes 4%, so the 2026 money-purchase credit is $5,760 and new 2027 RRSP room is $7,200. The $600 Morgan has left is the offset in the defined-benefit formula, not a coincidence of the earnings chosen. Neither person has unused room, a reversal or a past-service adjustment in this illustration.</p>
    <p>Morgan's benefit is 2% of $72,000, which is $1,440. Nine times $1,440 is $12,960. Subtracting the $600 offset leaves a pension credit of $12,360. Eighteen percent of the same $72,000 is also $12,960. Subtracting the credit leaves $600 of new room. That is what the offset is for, on the words in <a href="${T4084}">T4084</a>: a defined-benefit member whose accrual is 2% of earnings, and whose 18% has not hit the dollar limit, is left with the offset. A lower accrual rate would leave more than $600. A higher rate would leave less, until the credit is zero rather than negative. The $1,440 benefit is under the 2026 defined-benefit limit of $3,932.22, so this illustration does not test that ceiling.</p>
    <p>Quinn's 4% plus 4% is $2,880 plus $2,880, which is $5,760. That credit is the pension adjustment, because the illustration has one provision and no forfeiture or surplus. New room is $12,960 minus $5,760, which is $7,200. Quinn keeps $6,600 more new room than Morgan. That gap is our subtraction of $600 from $7,200. It is not a statement that the defined-benefit pension is worth only $600. The pension may be the more valuable asset. The adjustment only records the tax room it consumes. What you do with room once you have it is the <a href="/blog/rrsp-playbook/">RRSP playbook</a>. The year's contribution deadline is <a href="/blog/rrsp-deadline-first-60-days/">the RRSP deadline</a>. The dollar limits for the accounts side by side are <a href="/blog/contribution-limits/">contribution limits</a>.</p>

    <h2 id="par">What do a pension adjustment reversal and a past service pension adjustment do?</h2>
    <p>A reversal gives room back when you leave with less than the adjustments that were reported. A past service adjustment takes room away when a defined-benefit plan improves benefits for years after 1989. <a href="${T4084}">T4084</a> says that if you end membership before the benefit vests, the employer still calculates the pension adjustment and also calculates a pension adjustment reversal. The reversal is the subject of Guide RC4137, which this page does not restate. The deduction-limit page adds the reversal when it builds the RRSP limit. In the illustrations above the reversal is zero because nobody has left the plan.</p>
    <p>A past service pension adjustment arises when a defined-benefit plan credits new or improved benefits for prior years after 1989. <a href="${T4084}">T4084</a> says it stands in for the extra pension credits that would have been in the old adjustments if the upgraded benefit had existed then, and that it reduces the RRSP and pooled-plan contribution limit in the way a pension adjustment does. The <a href="${DEDUCT}">deduction-limit page</a> subtracts the net past service pension adjustment. The illustrations set that amount at zero as well. Buying back a leave, or agreeing to a richer formula for old service, is the moment to ask the administrator whether a past service adjustment will be reported before you also contribute to an RRSP against the old room.</p>
    <p>One more reporting detail belongs with the slips rather than with the formula. <a href="${T4084}">T4084</a> says to round each pension credit to the nearest dollar, and to round a halfway amount up. Morgan's $12,360 and Quinn's $5,760 are already whole dollars, so the rounding rule does not move them. If your own credit lands on a fraction of a dollar, the box 52 figure can be a dollar away from a calculator that keeps the cents. The notice is still the figure to contribute against.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does the pension adjustment reduce this year's RRSP room or next year's?</h3>
    <p>Next year's. The <a href="${LINE}">line 20600 page</a> says the adjustment generally reduces the RRSP deduction limit for the following year. The <a href="${T4}">T4 page</a> says the CRA uses box 52 to calculate the limit for next year. A pension adjustment for benefits earned in 2026 therefore hits the 2027 limit. The 2026 limit was already affected by the 2025 adjustment. The <a href="${DEDUCT}">deduction-limit page</a> states that 2026 annual RRSP limit as $33,810.</p>
    <h3>Is the pension adjustment taxable?</h3>
    <p>No. The <a href="${LINE}">line 20600 page</a> says it is not included as income and is not allowed as a deduction. You still enter it on the return so the CRA can compute next year's room. Leaving it off does not save tax. The <a href="${QA}">questions page</a> says it can overstate next year's limit.</p>
    <h3>Why do two people with the same salary have different RRSP limits?</h3>
    <p>Because the pension credits are different. In the illustration, $72,000 of earnings and a 2% defined-benefit accrual produce a $12,360 adjustment and $600 of new 2027 room. The same earnings and 4% plus 4% money-purchase contributions produce a $5,760 adjustment and $7,200 of new 2027 room. Unused room from earlier years, which this illustration sets at zero, can make the notices differ by still more. That carry-forward is the <a href="/blog/rrsp-deduction-limit-explained/">deduction-limit guide</a>.</p>
    <h3>What if box 52 is blank?</h3>
    <p><a href="${T4084}">T4084</a> tells the employer to leave box 52 blank when the adjustment is zero. A blank box can mean there was no credit. It can also mean the slip is wrong. If you earned a pension and the box is empty, ask the employer before you contribute as though the credit were zero. A missing adjustment is the overstatement the <a href="${QA}">questions page</a> warns about.</p>
    <h3>Do my own pension contributions get a second deduction and also create the adjustment?</h3>
    <p>They are different lines. Required contributions you made can be a deduction on their own line of the return. The money-purchase pension adjustment still includes those member contributions, because they are part of the credit that reduces next year's RRSP room. The defined-benefit adjustment does not add your contributions on top of the 9-times formula. The plan's benefit rate already produced the benefit earned. Do not subtract your contributions a second time from the $12,360 in the illustration.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T4084}">CRA: Guide T4084, Pension Adjustment Guide</a>, reviewed December 6, 2026</li>
        <li><a href="${CALC}">CRA: pension adjustment calculation sheets</a>, reviewed December 6, 2026</li>
        <li><a href="${LIMITS}">CRA: MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE</a>, reviewed December 6, 2026</li>
        <li><a href="${DEDUCT}">CRA: how contributions affect your RRSP deduction limit</a>, reviewed December 6, 2026</li>
        <li><a href="${WHERE}">CRA: where you find your RRSP deduction limit</a>, reviewed December 6, 2026</li>
        <li><a href="${LINE}">CRA: line 20600, pension adjustment, 2026 tax year</a>, reviewed December 6, 2026</li>
        <li><a href="${T4}">CRA: T4 slip, box 52, pension adjustment</a>, reviewed December 6, 2026</li>
        <li><a href="${QA}">CRA: questions and answers about line 20600</a>, reviewed December 6, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/rrsp-deduction-limit-explained/">How the CRA calculates the RRSP deduction limit</a></li>
        <li><a href="/blog/db-vs-dc-pensions-canada/">Defined benefit versus defined contribution</a></li>
        <li><a href="/blog/rrsp-overcontribution-penalty-canada/">The RRSP over-contribution penalty</a></li>
        <li><a href="/blog/contribution-limits/">Contribution limits</a></li>
        <li><a href="/blog/rrsp-playbook/">The RRSP playbook</a></li>
        <li><a href="/blog/lif-withdrawal-limits-canada/">LIF withdrawal limits once locked-in money is paying out</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Line 20600 is one number. The rest of the return still has to be filed.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks through the T1, including the RRSP deduction and the credits people miss. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/individual-pension-plan-canada/">Individual pension plans for incorporated owners</a> &middot; <a href="/blog/rrsp-deduction-limit-explained/">RRSP deduction limit explained</a> &middot; <a href="/blog/db-vs-dc-pensions-canada/">Defined benefit versus defined contribution</a> &middot; <a href="/blog/rrsp-overcontribution-penalty-canada/">RRSP over-contribution penalty</a> &middot; <a href="/blog/contribution-limits/">Contribution limits</a> &middot; <a href="/blog/lif-withdrawal-limits-canada/">LIF withdrawal limits</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const pensionAdjustmentCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'registered-accounts-tax',
  slug: 'pension-adjustment-canada',
  title: 'Pension Adjustment in Canada: How Your Pension Cuts RRSP Room',
  excerpt:
    'A pension adjustment is the pension credit on your T4, box 52. A defined-benefit credit is 9 times the benefit minus $600. A money-purchase credit is the contributions. Both reduce RRSP room for the following year.',
  content,
});
