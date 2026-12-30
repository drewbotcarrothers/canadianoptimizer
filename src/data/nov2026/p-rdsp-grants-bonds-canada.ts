import { batchFooter, batchPost } from './types';

const D = '2026-11-30';
const HUB = '/category/government-benefits/disability/';
const ESDC = 'https://www.canada.ca/en/employment-social-development/programs/disability/savings/how-much.html';
const CRA_GB = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/canada-disability-savings-grant-canada-disability-savings-bond.html';
const CRA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html';
const ELIG = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/eligibility-contributions.html';
const LIMITS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/rdsp-limits-transfers-rollovers.html';
const STOP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/cessation-disability-death-a-beneficiary.html';
const WD = 'https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html';
const DTCLOSS = 'https://www.canada.ca/en/employment-social-development/programs/disability/savings/dtc-approval.html';
const APPLY = 'https://www.canada.ca/en/employment-social-development/programs/disability/savings/apply.html';
const ACT = 'https://laws-lois.justice.gc.ca/eng/acts/C-3.5/FullText.html';
const INDEX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html';

const disclaimer = `General education, not tax, benefits or legal advice. Grant rates, bond rules, age limits and repayment rules come from Employment and Social Development Canada, the Canada Revenue Agency and the Canada Disability Savings Act, read on November 30, 2026. The worked table uses labelled example family incomes and contribution amounts. It is our arithmetic from the published 2026 tiers and from the bond formula in the Act, using ESDC's published 2026 cutoffs as the formula's two endpoints. Your issuer's statement, and the Statement of Entitlement ESDC mails, are the authority for a real plan. Talk to the issuer before you contribute or withdraw, and to a tax professional about your own return.`;

const content = `<div class="container">

    <div class="hook">
        An RDSP is worth opening when the government money shows up, and that money has a ceiling most families never map. <span class="highlight">In 2026, $1,500 put in at a lower family income draws $3,500 of grant, and the bond can add $1,000 with nothing contributed.</span> This page, in our <a href="${HUB}">disability benefits hub</a>, uses the <a href="${ESDC}">2026 grant and bond thresholds</a> to show which contribution hits those ceilings.
    </div>

    <p>In 2026 the Canada Disability Savings Grant matches an RDSP contribution at $3, $2 or $1 per dollar, up to $3,500 a year and $70,000 over a lifetime. The bond pays up to $1,000 a year, to a $20,000 lifetime limit, with no contribution required. Both need a disability tax credit and stop at the end of the year the beneficiary turns 49 (Employment and Social Development Canada).</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>For 2026, family income at or below $117,045 gets $3 per $1 on the first $500 and $2 per $1 on the next $1,000. Income above $117,045 gets $1 per $1 on the first $1,000.</li>
            <li>The bond is $1,000 when that income is at or below $38,237, a declining portion between $38,237 and $58,523, and nothing at $58,523 or more. No deposit is required.</li>
            <li>The income ESDC uses for a 2026 payment is the income on the 2024 return. A child is tested on the parents' income through the year they turn 18.</li>
            <li>Unused grant and bond room carries forward for 10 years, but a single year can pay at most $10,500 of grant and $11,000 of bond.</li>
            <li>A withdrawal while grants or bonds from the last 10 years are still in the plan repays $3 of that assistance for every $1 taken out, up to the assistance in the window. Closing the plan, or a death, can repay the whole window.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who can receive them</a></li>
            <li><a href="#grant">The 2026 grant</a></li>
            <li><a href="#bond">The 2026 bond</a></li>
            <li><a href="#table">Example incomes</a></li>
            <li><a href="#carry">Ten-year carry-forward</a></li>
            <li><a href="#repay">Repayment</a></li>
            <li><a href="#dtc">If the credit stops</a></li>
            <li><a href="#limits">Ages and the $200,000 cap</a></li>
            <li><a href="#tax">Tax and provincial benefits</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who can receive the grant and the bond?</h2>
    <p>A beneficiary who is approved for the disability tax credit, is a resident of Canada, and has a registered disability savings plan at a participating issuer. The <a href="${ELIG}">CRA eligibility page</a> says the person must be approved for the credit, must be resident when the plan is opened and when each contribution is made, and must be under 60, because a plan can be opened until the end of the year the person turns 59. A transfer from an existing plan of the same beneficiary is the exception to the credit and age limits on opening.</p>
    <p>The credit is Form T2201, certified by a medical practitioner and approved by the CRA. A diagnosis letter is not the approval. How that form is completed, and why files are refused, is the <a href="/blog/disability-tax-credit-canada-guide/">disability tax credit guide</a>. The Canada Disability Benefit is a separate monthly payment that uses the same credit as its gate. It is not the grant and it is not the bond. The amounts and the age window are in the <a href="/blog/canada-disability-benefit-guide/">Canada Disability Benefit guide</a>.</p>
    <p><a href="${APPLY}">ESDC's application page</a> separates the holder from the beneficiary. The beneficiary is the person with the credit, and the person who will receive the money later. The holder opens and manages the plan. They can be the same person. Both need a valid social insurance number. For a child, the holder is a parent, a legal representative, or a public department. The age of majority for that step is 18 or 19, depending on the province or territory. An adult who can enter a contract is the holder of their own plan.</p>
    <p>Whose income is tested also changes with age. <a href="${ESDC}">ESDC</a> says that until the end of the year the beneficiary turns 18, the grant and the bond use the combined income of the parents or guardians, taken from their returns. Starting in the year the beneficiary turns 19, the test uses the beneficiary's income plus a spouse's or common-law partner's income. To keep the right amount from that year onward, the beneficiary files a return every year beginning in the year they turn 17, and signs the grant and bond application at the financial institution.</p>
    <p>The year of income is not the year of the payment. ESDC uses the family income from two years earlier. Grant and bond amounts for 2026 are based on the family income reported on the 2024 return. The <a href="${CRA_GB}">CRA grant and bond page</a> says the beneficiary must file returns for the past two years, and for later years while the plan is open, to earn a grant or qualify for the bond. For a child, the CRA calculates the amounts from the income used for the Canada child benefit. That is why a missed parental return can shrink a child's grant even when the child's own income is nothing. How that benefit reads family income is the <a href="/blog/canada-child-benefit-optimization-canada/">Canada Child Benefit guide</a>.</p>

    <h2 id="grant">How is the 2026 grant calculated?</h2>
    <p>It is a match on contributions, at a rate that depends on family income, and it stops at $3,500 in the year and $70,000 over the beneficiary's lifetime. <a href="${ESDC}">ESDC's 2026 thresholds</a>, which use 2024 family income, work like this.</p>
    <div class="table-wrapper">
        <table>
            <caption>Canada Disability Savings Grant for the 2026 calendar year (ESDC)</caption>
            <thead>
                <tr><th>2024 family income, used for 2026</th><th>Match</th><th>Most you can receive this year</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>$117,045 or less</td>
                    <td>$3 for every $1 on the first $500, then $2 for every $1 on the next $1,000</td>
                    <td>$3,500, which takes a $1,500 contribution</td>
                </tr>
                <tr>
                    <td>More than $117,045</td>
                    <td>$1 for every $1 on the first $1,000</td>
                    <td>$1,000, which takes a $1,000 contribution</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>On the lower tier, the first $500 produces $1,500 of grant. The next $1,000 produces $2,000 of grant. Together that is the $3,500 annual maximum, so a contribution past $1,500 in a year with no carry-forward does not attract more grant. ESDC calls the extra an unassisted contribution. It still counts toward the lifetime contribution room, and taking it out later can still trigger a repayment of grant or bond that is sitting in the plan. On the higher tier, anything past $1,000 is unassisted in the same way.</p>
    <p>The lifetime grant limit is $70,000. Twenty years at the $3,500 annual maximum is that lifetime limit, which is our division of the two figures ESDC publishes. A year above the income line earns at most $1,000, so the lifetime cap takes longer if many years are matched at the dollar-for-dollar rate. Grants are paid on contributions made until the end of the year the beneficiary turns 49. ESDC says the matching grant for an eligible contribution shows up in the plan within six to eight weeks.</p>
    <p>The CRA page read the same day still prints an older set of cutoffs and labels them as 2025: $114,750 or less for the $3 and $2 rates, and more than $114,750 for the $1 rate, with the same $500, $1,000, $1,500, $2,000, $3,500 and $70,000 building blocks. Use the ESDC figures for a 2026 contribution. The CRA page is the right place for the repayment rules discussed later. It is the wrong place for this year's income line.</p>

    <h2 id="bond">How is the 2026 bond calculated?</h2>
    <p>The bond depends only on family income. No contribution is required, the annual maximum is $1,000, and the lifetime maximum is $20,000. <a href="${ESDC}">ESDC</a> sets three bands for 2026, again from 2024 family income. A public institution that is the holder also receives the full bond, which the CRA states on its grant and bond page.</p>
    <div class="table-wrapper">
        <table>
            <caption>Canada Disability Savings Bond for the 2026 calendar year (ESDC)</caption>
            <thead>
                <tr><th>2024 family income, used for 2026</th><th>Bond</th></tr>
            </thead>
            <tbody>
                <tr><td>$38,237 or less</td><td>$1,000</td></tr>
                <tr><td>Between $38,237 and $58,523</td><td>A portion of $1,000. The portion falls as income rises.</td></tr>
                <tr><td>$58,523 or more</td><td>No bond</td></tr>
            </tbody>
        </table>
    </div>
    <p>ESDC does not print the dollar amount of that middle portion. The <a href="${ACT}">Canada Disability Savings Act</a> does print the formula. Where family income is above the phase-out income and below the first threshold, the bond is $1,000 minus $1,000 times (income minus the phase-out income) divided by (the first threshold minus the phase-out income). A fraction of a cent rounds to the nearest cent, and a tie rounds up. The Act defines the phase-out income by pointing at the child-benefit phase-out amount in the Income Tax Act, and the first threshold by pointing at the first federal tax-bracket amount, each as adjusted for the year. It does not print this year's dollars. The <a href="${INDEX}">CRA indexation table</a> prints the 2026 child-benefit phase-out start as $38,237 and the 2026 amount above which the next federal bracket begins as $58,523. ESDC prints the same two dollars as the 2026 bond cutoffs: full bond at or below the lower figure, a declining portion between them, and no bond at or above the higher figure. The worked row uses those published figures as the formula's endpoints.</p>
    <p>The CRA's 2025 bond bands, labelled as 2025 on the page read today, are $37,487 or less for the full $1,000, a partial bond between $37,487 and $57,375, and no bond above $57,375. They are last year's lines. A 2026 payment uses the ESDC lines.</p>
    <p>Twenty years of the $1,000 maximum is the $20,000 lifetime bond, which is our division of the two limits ESDC publishes. Like the grant, a bond can be paid until the end of the year the beneficiary turns 49. If the family qualifies, ESDC says the bond is deposited automatically each year once the plan is open and the application is in. There is still a form. "Automatic" means you do not have to contribute, not that a closed plan receives a cheque.</p>

    <h2 id="table">What do example incomes and contributions produce?</h2>
    <p>At an example 2024 family income of $30,000, a $1,500 contribution draws $3,500 of grant and the $1,000 bond, which is $4,500 from the government. The same $1,500 at an example income of $150,000 draws $1,000 of grant and no bond. The incomes and the contribution amounts in this table are examples we chose. The grant and bond results are our arithmetic from the 2026 tiers above.</p>
    <p class="did-you-know" data-info-gain>At an example family income of $30,000, $1,500 of contributions in 2026 draws $4,500 from the government: the $3,500 grant maximum plus the $1,000 bond. At an example income of $150,000 the same $1,500 draws $1,000 of grant and no bond. Halfway between the two bond cutoffs, at an example income of $48,380, the Act formula pays a $500 bond.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration: 2026 grant and bond at example family incomes and contributions (our calculation)</caption>
            <thead>
                <tr><th>Example 2024 family income</th><th>Example contribution</th><th>Grant</th><th>Bond</th><th>Government money</th></tr>
            </thead>
            <tbody>
                <tr><td>$30,000</td><td>$0</td><td>$0</td><td>$1,000</td><td>$1,000</td></tr>
                <tr><td>$30,000</td><td>$500</td><td>$1,500</td><td>$1,000</td><td>$2,500</td></tr>
                <tr><td>$30,000</td><td>$1,000</td><td>$2,500</td><td>$1,000</td><td>$3,500</td></tr>
                <tr class="highlight-row"><td>$30,000</td><td>$1,500</td><td>$3,500</td><td>$1,000</td><td>$4,500</td></tr>
                <tr><td>$48,380</td><td>$1,500</td><td>$3,500</td><td>$500</td><td>$4,000</td></tr>
                <tr><td>$80,000</td><td>$1,500</td><td>$3,500</td><td>$0</td><td>$3,500</td></tr>
                <tr><td>$150,000</td><td>$1,000</td><td>$1,000</td><td>$0</td><td>$1,000</td></tr>
                <tr><td>$150,000</td><td>$1,500</td><td>$1,000</td><td>$0</td><td>$1,000</td></tr>
            </tbody>
        </table>
    </div>
    <p>The $30,000 rows are under both the $117,045 grant line and the $38,237 full-bond line, so the bond is $1,000 even at a $0 contribution, and $1,500 of contributions fills the $3,500 grant. The $48,380 row is the midpoint of $38,237 and $58,523, our addition of those two ESDC cutoffs divided by two, and the Act's straight-line formula pays $500 there. The $80,000 row is above $58,523, so the bond is zero, and still low enough for the full $3,500 grant. The $150,000 rows are above $117,045, so an extra $500 past $1,000 of contributions adds no grant. The dollar matched at $3, inside the first $500, buys the most government money per dollar contributed. Private disability insurance does not use this table. It is covered in the <a href="/blog/disability-insurance-canada-guide/">disability insurance guide</a>.</p>

    <h2 id="carry">How does the 10-year carry-forward work?</h2>
    <p>Unused grant and bond entitlements from years the beneficiary was eligible can be claimed for up to 10 years, and a single calendar year will not pay more than $10,500 of grant or $11,000 of bond. <a href="${ESDC}">ESDC</a> says you can catch up if the disability tax credit was approved for any of the past 10 years and the plan is only now being opened, or if the plan existed but the credit was approved retroactively. The <a href="${CRA_GB}">CRA</a> states the same annual catch-up caps, and it uses an opening year as the illustration: a plan opened in 2025 looks back to 2015, and a plan opened in 2029 would look back to 2019.</p>
    <p>Carry-forward grant still needs a contribution. Carry-forward bond does not. ESDC says that when a plan opens, the bond catch-up can be as much as $11,000: up to $1,000 for each eligible year in the last 10 years, plus up to $1,000 for the current year. The grant catch-up is capped at $10,500 in that year, including the current year's grant, so several missed years at the $3,500 rate cannot all land at once. The 10-year window also moves. A credit that was approved for all 10 prior years can still lose the oldest year if contributions in later years have not yet claimed it. ESDC applies catch-up grant to the oldest available year first, at that year's rate, and mails a Statement of Entitlement each February through the year the beneficiary turns 49. That statement, not a flat $1,500, is the contribution that collects this year's grant when old years are still open.</p>
    <p>Only contributions made until the end of the year the beneficiary turns 49 attract a matching grant, including catch-up grant. A contribution can be matched against entitlements as far as 10 years back. Transfers and rollovers from another retirement or education plan are not matched. ESDC says the government will not pay a grant on money moved in from those plans.</p>

    <h2 id="repay">When do grants and bonds have to be repaid?</h2>
    <p>On an ordinary withdrawal, the issuer repays $3 of grant and bond for every $1 withdrawn, up to the assistance paid in the relevant 10-year window. <a href="${WD}">ESDC's withdrawal page</a> states that $3-for-$1 rule when grant or bond was paid in the last 10 years. The same page says repayment is not required on a withdrawal, a closure, or a death once the beneficiary has turned 60 by the end of the year, and that a withdrawal is generally free of repayment when the last grant or bond arrived more than 10 years ago. Recurring lifetime disability assistance payments must start by the end of the year the beneficiary turns 60.</p>
    <p>The <a href="${CRA_GB}">CRA</a> describes the same proportional rule and dates the change: for withdrawals after 2013, the proportional repayment replaced the old rule that required every grant and bond from the preceding 10 years to be repaid as soon as any money came out. The CRA calls the amount set aside for that obligation the assistance holdback amount: grants and bonds paid in the preceding 10 years, minus amounts already repaid for that period. The old full repayment of that holdback still applies, the CRA says, when the plan is terminated, when it stops being an RDSP, or when the beneficiary dies. ESDC's wording for a death is that grant and bond deposited in the last 10 years before death must be repaid, and that after age 60 they are not repaid. The issuer, not this page, applies the version that fits the beneficiary's age and the event. Ask for the holdback figure before any withdrawal.</p>
    <div class="example-calculation">
        <p><strong>Illustration of the $3 rule.</strong> Suppose the grants and bonds paid in the last 10 years total $21,000, an example holdback, and the holder withdraws $1,000. Three dollars of assistance per dollar withdrawn is $3,000. The example holdback falls to $18,000. The $21,000 is not a published balance. It is a labelled example so the $3 rate has a dollar result. A real holdback is the figure on the issuer's record.</p>
    </div>
    <p>A shortened life expectancy is a separate track. The CRA says a beneficiary with a life expectancy of five years or less may take annual withdrawals of up to $10,000 of taxable plan savings, plus a prorated amount of contributions, without repaying grants and bonds paid in the preceding 10 years, if the holder elects a specified disability savings plan and the issuer notifies ESDC. ESDC describes the same situation as a withdrawal of up to $10,000 a year that includes grants, bonds, contributions and investment earnings, with a medical attestation to the issuer, and it says the withdrawal is subject to conditions. The two pages do not use the same sentence. Treat the issuer's reading of the election as the one that will be processed.</p>
    <p>There is a second age pattern when the credit has already been lost. ESDC says that for a beneficiary who is 49 or younger at the end of the year and has not been approved for a single year, the grants and bonds paid in the 10 years before January of the withdrawal year are the ones subject to repayment. If the credit has been absent for consecutive years, the window is the 10 years before January of the first year approval was lost. Between 50 and 59, if approval was lost before the year the beneficiary turned 50, that 10-year period shrinks by one year for each year of age past 50. ESDC's own example: in the year the beneficiary turns 51, the grants and bonds from the 9 years before approval was lost are the ones subject to repayment. If approval was lost in or after the year the beneficiary turned 50, the window is again the 10 years before January of the withdrawal year. In each of those cases the amount repaid on a withdrawal is still $3 per $1, up to the assistance in that window. On a closure or a death while the beneficiary is not approved, ESDC says the whole of that window is repaid.</p>

    <h2 id="dtc">What happens if disability tax credit approval stops?</h2>
    <p>Since 2021 the holder can keep the plan open, and the grants and bonds already in it do not have to be repaid just because the credit stopped. <a href="${DTCLOSS}">ESDC</a> and the <a href="${STOP}">CRA cessation page</a> both say that. If the plan stays open, new contributions are not allowed and new grants and bonds are not paid. Withdrawals before the year the beneficiary turns 60 can still repay grants and bonds that were paid in the 10 years before approval was lost. If the credit is approved again, both pages say the plan operates as usual and contributions can resume.</p>
    <p>A rollover from a deceased parent's or grandparent's registered retirement savings is still possible for a limited time after the credit stops, if the beneficiary was financially dependent on that person. The CRA says the rollover must be completed before the end of the fifth taxation year throughout which the beneficiary is no longer approved. ESDC describes the same rollover as available within 4 years after the year approval is lost. Those are the two pages' own phrases, read on the same day. Confirm the deadline with the issuer rather than treating one sentence as a translation of the other.</p>
    <p>If the beneficiary dies, the CRA says the plan must be closed and the amounts remaining, after any required repayment of grants and bonds, must be paid to the estate by the end of the year following the year of death. The taxable portion of a payment made after death is included in the estate's income for the year the payment is made.</p>

    <h2 id="limits">What are the age and contribution limits?</h2>
    <p>Contributions are allowed until the end of the year the beneficiary turns 59, there is no annual contribution cap, and the lifetime contribution limit is $200,000. The <a href="${LIMITS}">CRA limits page</a> states all three. Rollovers into the plan count toward the $200,000. A direct transfer from one RDSP of the beneficiary to another RDSP of the same beneficiary does not. The <a href="${CRA}">CRA's RDSP overview</a> adds the tax character: contributions are not deductible, and a withdrawal of those contributions is not included in the beneficiary's income. Grants, bonds, investment income and rollover proceeds are included in income when they are paid out.</p>
    <p>The grant and the bond stop earlier than contributions do. Both ESDC and the CRA put that stop at the end of the year the beneficiary turns 49. Money contributed after that year is unassisted. It can still grow inside the plan, and it still uses lifetime room. It does not draw a match.</p>
    <p>The holder does not have to live in Canada. The beneficiary does, at opening and at each contribution. Payments from the plan go to the beneficiary, or to the estate after death. Contributors do not get their deposits back as a refund of their own. The CRA eligibility page is direct on that point: a parent who funded the plan cannot withdraw the contributions for themselves.</p>

    <h2 id="tax">What is taxable, and what can a withdrawal do to provincial benefits?</h2>
    <p>Grants, bonds and investment earnings are taxed when they come out. The original contributions are not. <a href="${WD}">ESDC</a> says each payment contains a proportion of contributions, grants, bonds and investment earnings, and that only the grants, bonds and investment earnings are taxed. You do not get to withdraw "just the contributions" and leave the taxable portion for later. The issuer calculates the split. Repayments of assistance that was previously included in income are deductible, and the CRA says they are reported on line 23200.</p>
    <p>ESDC says that opening a plan and contributing to it does not affect other federal benefits or provincial and territorial benefits, including monthly disability income support and monthly pension payments. Withdrawals are different in three provinces. ESDC names Quebec, New Brunswick and Prince Edward Island as places where a withdrawal may change the amount of provincial benefits. The page tells the holder to ask the provincial government. There is no national exemption. The questions to put to a caseworker, before a withdrawal rather than after one, are in the <a href="/blog/provincial-benefits-programs-canada/">provincial benefits map</a>. Where an RDSP sits among the other federal tests is the <a href="/blog/government-benefits-stacking-map-canada/">benefits stacking map</a>, and the wider set of federal programs is the <a href="/blog/canada-government-benefits-guide/">government benefits guide</a>.</p>
    <h3>What should a holder do this year?</h3>
    <p>File the returns the income test needs, confirm the credit is actually approved, open the plan at an issuer that handles the grant and the bond, and contribute the amount on the Statement of Entitlement if the goal is the match. For a 2026 payment with 2024 income at or below $117,045 and no carry-forward, that amount is $1,500 for the grant maximum. For income above $117,045, it is $1,000. If income is at or below $38,237, file for the bond even when the contribution is zero. Leave the money in if a withdrawal this decade would repay $3 of assistance per $1 taken out. None of those steps is a substitute for the issuer's calculation of a real holdback.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does the beneficiary have to contribute to get government money?</h3>
    <p>The bond does not require a contribution. The grant does. In 2026, income at or below $38,237 can bring a $1,000 bond into an open plan with nothing deposited. The $3,500 grant maximum, on income at or below $117,045, requires a $1,500 contribution unless carry-forward room changes the amount on the Statement of Entitlement.</p>
    <h3>Which year's income decides the 2026 grant and bond?</h3>
    <p>The 2024 return. ESDC says the 2026 amounts use family income from two years earlier. For a beneficiary 18 or under at the end of the year, that income is the parents' or guardians'. From the year the beneficiary turns 19, it is the beneficiary's income plus a spouse's.</p>
    <h3>Can unused years be claimed all at once?</h3>
    <p>No. Entitlements carry forward for 10 years, and the most grant that can be paid in one year is $10,500, including the current year. The most bond is $11,000. Older years can fall out of the 10-year window before the annual cap lets you claim them.</p>
    <h3>Does a withdrawal repay every grant from the last 10 years?</h3>
    <p>Not under the rule ESDC prints for an ordinary withdrawal. The repayment is $3 of grant and bond for every $1 withdrawn, and it stops at the assistance in the 10-year window. The CRA says the full holdback is still repaid if the plan is terminated, stops being an RDSP, or the beneficiary dies. ESDC says that once the beneficiary has turned 60, grants and bonds are not repaid on a withdrawal, a closure or a death.</p>
    <h3>What if the disability tax credit is refused later?</h3>
    <p>Since 2021 the holder may keep the plan open. Grants and bonds already inside are not repaid solely because approval stopped. New contributions and new grants and bonds stop. A withdrawal before the year the beneficiary turns 60 can still cause repayment of assistance from the years before approval was lost.</p>
    <h3>Are the example dollars in the table a real family's result?</h3>
    <p>No. The incomes of $30,000, $48,380, $80,000 and $150,000, and the contribution amounts beside them, are examples. The grant and bond figures are this page's arithmetic from ESDC's 2026 tiers and, for the middle bond, from the formula in the Canada Disability Savings Act. The Statement of Entitlement is the figure for a real plan.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ESDC}">Employment and Social Development Canada: how much you could get in RDSP grants and bonds, 2026 income thresholds</a>, reviewed November 30, 2026</li>
        <li><a href="${CRA_GB}">Canada Revenue Agency: Canada disability savings grant and Canada disability savings bond, including the 2025 thresholds and the repayment rules</a>, reviewed November 30, 2026</li>
        <li><a href="${CRA}">Canada Revenue Agency: registered disability savings plan rules</a>, reviewed November 30, 2026</li>
        <li><a href="${ELIG}">Canada Revenue Agency: RDSP eligibility and contributions</a>, reviewed November 30, 2026</li>
        <li><a href="${LIMITS}">Canada Revenue Agency: RDSP limits, transfers and rollovers</a>, reviewed November 30, 2026</li>
        <li><a href="${STOP}">Canada Revenue Agency: cessation of disability or death of a beneficiary</a>, reviewed November 30, 2026</li>
        <li><a href="${WD}">Employment and Social Development Canada: withdraw money from an RDSP</a>, reviewed November 30, 2026</li>
        <li><a href="${DTCLOSS}">Employment and Social Development Canada: if you lose disability tax credit approval</a>, reviewed November 30, 2026</li>
        <li><a href="${APPLY}">Employment and Social Development Canada: who can open a plan and apply for grants and bonds</a>, reviewed November 30, 2026</li>
        <li><a href="${ACT}">Justice Laws: Canada Disability Savings Act, bond amount and formula</a>, reviewed November 30, 2026</li>
        <li><a href="${INDEX}">Canada Revenue Agency: indexation adjustment for personal income tax and benefit amounts, 2026 child-benefit phase-out and federal bracket thresholds</a>, reviewed November 30, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/disability-tax-credit-canada-guide/">Disability tax credit</a> — the approval the grant and the bond both require.</li>
        <li><a href="/blog/canada-disability-benefit-guide/">Canada Disability Benefit</a> — the monthly payment that uses the same credit and is not this match.</li>
        <li><a href="/blog/provincial-benefits-programs-canada/">Provincial benefits</a> — why a withdrawal can matter to a provincial file even when the contribution did not.</li>
        <li><a href="/blog/government-benefits-stacking-map-canada/">Benefits stacking map</a> — which federal test is the one to check before moving money.</li>
        <li><a href="/blog/canada-government-benefits-guide/">Government benefits guide</a> — where the RDSP sits among the other federal programs.</li>
        <li><a href="/blog/disability-insurance-canada-guide/">Disability insurance</a> — income replacement that does not depend on the credit.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The grant and the bond are two of the payments that start with the same credit.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, so none of them is left unclaimed.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/child-disability-benefit-canada/">Child disability benefit: who gets it and how much it pays</a> &middot; <a href="/blog/disability-tax-credit-canada-guide/">Disability tax credit: the T2201 approval, refusals and what it opens</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/rdsp-withdrawals-10-year-rule-canada/">RDSP withdrawals and the 10-year rule</a></li>
        <li><a href="/blog/dtc-retroactive-adjustment-canada/">Claiming the Disability Tax Credit retroactively</a></li>
        <li><a href="/blog/odsp-ontario-disability-support-program-canada/">Ontario Disability Support Program (ODSP)</a></li>
        <li><a href="/blog/bc-disability-assistance-pwd-guide/">BC Disability Assistance (PWD)</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const rdspGrantsBondsCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'disability',
  slug: 'rdsp-grants-bonds-canada',
  title: 'RDSP Grants and Bonds: How to Get the Most Government Money',
  excerpt:
    'The 2026 Canada Disability Savings Grant match, the bond income bands, a worked table at example incomes, the 10-year carry-forward, and when a withdrawal repays assistance.',
  content,
});
