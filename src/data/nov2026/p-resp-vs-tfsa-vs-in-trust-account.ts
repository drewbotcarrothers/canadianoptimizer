import { batchFooter, batchPost } from './types';

const D = '2026-12-05';
const HUB = '/category/budgeting-saving/saving-goals/';
const AMOUNTS = 'https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html';
const PAY = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/payments-resp.html';
const LIMIT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/resp-contributions.html';
const OPEN = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/opening.html';
const ROOM = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html';
const ITA = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.1.html';
const IT510 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it510/archived-transfers-loans-property-made-after-may-22-1985-a-related-minor.html';
const CRA = 'https://www.canada.ca/en/services/taxes/income-tax.html';

const disclaimer = `General education, not tax, legal, or financial advice. Grant rates, the 2026 summary chart, the Canada Learning Bond amounts, withdrawal labels, and the $50,000 lifetime contribution limit were read on December 5, 2026 from the Government of Canada's estimating-amounts page and the Canada Revenue Agency pages on RESP payments and contributions. TFSA age and the 2026 dollar limit were read the same day from the CRA opening and contribution-room pages. Attribution was read from Income Tax Act section 74.1 and from archived Interpretation Bulletin IT-510, which the CRA says it will not update and which does not have the force of law. The ten-year family, the $2,500 deposits, and the totals built from them are a labelled example, not a plan and not a quote of investment growth. No investment return is estimated. Confirm the promoter's statement and the current pages before you contribute.`;

const content = `<div class="container">

    <div class="hook">
        Money set aside for a child can collect a grant, sit tax-free in a parent's name, or be held for the child and taxed under the attribution rules. <span class="highlight">Those are three different owners, and only one of them is paid a matching grant.</span> This page, in our <a href="${HUB}">saving goals hub</a>, compares the Registered Education Savings Plan, the Tax-Free Savings Account, and an informal trust for the same annual deposit.
    </div>

    <p>If the child still qualifies, the education savings grant is 20% of the first $2,500 contributed in a year, $500 on the 2026 chart, and the lifetime maximum is $7,200. A TFSA pays no grant, and a child cannot open one until 18. An informal trust pays no grant. Income from property given to a related minor is attributed to the giver. An archived CRA bulletin says a later capital gain is not.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The 2026 chart prints basic grant as 20% = $500 on the first $2,500 in every income column. Lower-income columns add more on the first $500. Lifetime basic grant stops at $7,200.</li>
            <li>An example family depositing $2,500 a year for 10 years, in the chart column with no extra grant, collects $5,000 of basic grant. The same deposits in a TFSA or an informal trust collect $0 of that grant.</li>
            <li>Educational assistance payments, which are the grants, the bond, and the earnings, are the student's income. A refund of contributions is not.</li>
            <li>The 2026 TFSA dollar limit is $7,000, added on January 1, 2026. The holder must be 18, and in some provinces the contract itself waits until 19 even though room from age 18 carries.</li>
            <li>Section 74.1(2) attributes income from property transferred to a related minor unless the child has turned 18 before the end of the year. Archived bulletin IT-510 says that rule does not attribute a taxable capital gain, and that income earned on the attributed income is the child's.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#three">What is each account actually for?</a></li>
            <li><a href="#grant">How much grant does $2,500 attract?</a></li>
            <li><a href="#example">What does ten years of $2,500 collect?</a></li>
            <li><a href="#out">How is an RESP withdrawal taxed?</a></li>
            <li><a href="#tfsa">Whose TFSA is it, and at what age?</a></li>
            <li><a href="#trust">Who reports income in an informal trust?</a></li>
            <li><a href="#eighteen">What changes at 18?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="three">What is each account actually for?</h2>
    <p>An RESP is a plan a subscriber opens with a promoter, naming a beneficiary, so that grants and earnings can later be paid for post-secondary study. <a href="${AMOUNTS}">The estimating-amounts page</a> says contributions are what draw the Canada Education Savings Grant, and that the Canada Learning Bond does not need a deposit. Contributions themselves are not deductible. <a href="${LIMIT}">The contributions page</a> says that for 2007 and later years there is no annual contribution cap, and that the lifetime cap on amounts contributed for one beneficiary, across every plan, is $50,000. Payments under the Canada Education Savings Act, and designated provincial payments, are not counted in that test. Interest on money borrowed to contribute is not deductible either.</p>
    <p>A TFSA is the holder's own arrangement. <a href="${OPEN}">The opening page</a> says the holder must be a resident of Canada, 18 or older, with a social insurance number. There is no earned-income test. Money inside it is the holder's. A parent who contributes to a TFSA in the parent's name has not given the child the asset. The child cannot hold the account until the age test is met. The grant does not exist inside a TFSA. The account design, separate from this age comparison, is <a href="/blog/tfsa-strategies/">TFSA strategies</a>.</p>
    <p>An informal trust, including money a parent sets aside for a child by means of a trust, is not a registered plan and pays no grant. <a href="${ITA}">Section 74.1(2) of the Income Tax Act</a> is the rule that decides who reports income from property transferred to a person under 18 who does not deal at arm's length with the giver, or who is the giver's niece or nephew. The transfer can be direct, indirect, or by means of a trust. This page uses "informal trust" for that kind of holding. It does not describe a formal trust deed, and it does not say that every bank account labelled for a child meets the test. A gift that is simply handed to an adult child is a different case, covered in <a href="/blog/gifting-money-to-children-canada/">gifting money to children</a>.</p>

    <h2 id="grant">How much grant does a $2,500 contribution attract in 2026?</h2>
    <p>On the basic grant, $500, if the child qualifies and the $2,500 is contributed in that calendar year. <a href="${AMOUNTS}">The 2026 summary chart</a> prints "20% = $500" as the basic amount on the first $2,500 of annual contributions in every income column, and it prints a lifetime maximum of $7,200 in every column. The grant is available until the end of the calendar year the beneficiary turns 17. A contribution has to be made. The child must be a resident of Canada when the contribution is made, have a social insurance number, be named as a beneficiary, and be 17 or younger.</p>
    <p>The same chart prints an extra amount on the first $500 of contributions when adjusted family net income is lower. Less than $58,523 is shown as 20% = $100 on that first $500, and a yearly total of $600. Between $58,523 and $117,045 is shown as 10% = $50, and a yearly total of $550. More than $117,045 is not eligible for the extra amount, so the yearly total stays $500. Adjusted family income on that page is the primary caregiver's line 23600 plus a spouse's or common-law partner's line 23600, minus certain Universal Child Care Benefit and RDSP amounts, plus repayments of those amounts. The income brackets, the age-16 and age-17 tests, and the one-year catch-up ceiling are worked in <a href="/blog/resp-grants-cesg-clb-canada/">the RESP grants guide</a>. This page does not rebuild those patterns. What the plan holds after the grant arrives is <a href="/blog/resp-investing-age-glide-path-canada/">RESP investing by age</a>.</p>
    <p>The Canada Learning Bond is a separate payment, and it does not require a deposit. The estimating-amounts page says an eligible child can receive $500 in the first year and $100 for each later year of eligibility through age 15, up to $2,000. Amounts accumulate through December 31 of the year the beneficiary turns 15. A primary caregiver can request the bond until the day before the child turns 18. From 18, the young person has until the day before age 21. For July 1, 2026 to June 30, 2027, the page's income table puts 1 to 3 children at adjusted income of $58,523 or less. It prints a higher cut-off for 4 children and another for 5. A family over those lines does not get the bond for that year. The bond can still be worth opening a plan when a grant contribution is not possible. It is not a feature of a TFSA or of an informal trust.</p>

    <h2 id="example">What does ten years of $2,500 actually collect in each account?</h2>
    <p>In the chart column with no extra grant, ten deposits of $2,500 collect $5,000 of basic grant and nothing from the other two accounts. The household below is an example. No investment growth is included, because this page does not estimate a return. The grant dollars are 20% of each $2,500, which is the $500 the chart prints, multiplied by the ten years.</p>
    <p class="did-you-know example-box" data-info-gain><strong>What this page adds:</strong> a labelled ten-year comparison of the same $2,500 deposit. In the 2026 chart's no-extra-grant column, ten years collect $5,000 of basic grant on $25,000 of contributions, for $30,000 in the plan before any growth, and $2,200 of the $7,200 lifetime grant ceiling would remain. The same deposits in a parent's TFSA or an informal trust collect no grant. A 2026 TFSA deposit of $2,500 uses part of the $7,000 limit and leaves $4,500 of that year's room.</p>
    <div class="table-wrapper">
        <table>
            <caption>Example household: $2,500 a year for 10 years, no investment growth, 2026 chart column with no extra grant (our arithmetic)</caption>
            <thead>
                <tr><th>Account</th><th>Deposits</th><th>Grant or bond in this example</th><th>Who owns the balance</th></tr>
            </thead>
            <tbody>
                <tr class="example-box"><td>RESP, basic grant only</td><td>$25,000</td><td>$5,000 of basic grant. Lifetime room left on the $7,200 ceiling is $2,200. The bond is $0 in this column because income is over the bond table.</td><td>Subscriber's contributions can come back to the subscriber. Grant and earnings are paid out under the withdrawal rules below.</td></tr>
                <tr class="example-box"><td>Parent's TFSA</td><td>$25,000</td><td>$0</td><td>The parent. In 2026 the deposit uses $2,500 of the $7,000 dollar limit, leaving $4,500 of that year's room. Later years' limits are not stated here.</td></tr>
                <tr class="example-box"><td>Informal trust for the child</td><td>$25,000</td><td>$0</td><td>The child, if the property was transferred to or for the child. Income from the property can still be the parent's until the year the child turns 18.</td></tr>
            </tbody>
        </table>
    </div>
    <p class="example-box">The $5,000 is 10 times the chart's $500. The $25,000 is 10 times the example deposit. The $30,000 is those two amounts added, before growth. The $2,200 is the $7,200 lifetime ceiling minus the $5,000 already counted. The $4,500 is the 2026 TFSA dollar limit of $7,000 minus the example $2,500. None of those totals is a balance a promoter will quote, and none of them includes the extra $100 or $50 the chart pays on the first $500 when income is lower. A family in the $600 column would collect more grant on the same deposit. That path is the grants guide, not this table. Ten years of $2,500 is also $25,000 toward the $50,000 lifetime contribution cap, so the example has not used the cap. The grant itself does not consume the cap.</p>
    <p>Stopping at ten years leaves grant on the table if the child is still young enough. The chart's lifetime cell is $7,200, and this example has only reached $5,000 of it. The point of the table is the comparison at a fixed deposit, not a claim that ten years is the right horizon. Where the household's other saving should sit, including an emergency fund that is not this goal, is the <a href="/blog/saving-rate-targets-canada/">saving-rate guide</a>.</p>

    <h2 id="out">How is money taxed when it comes out of an RESP?</h2>
    <p>A refund of contributions is not taxed. An educational assistance payment is taxed to the student. <a href="${PAY}">The CRA payments page</a> says the promoter can return contributions to the subscriber, or pay them to the beneficiary, without including them in income, and that no T4A is issued for that refund. An educational assistance payment is the Canada Education Savings Grant, the Canada Learning Bond, designated provincial amounts, and the earnings. The promoter reports it in box 042 of a T4A, and the student includes it for the year it is received. The student has to be in a qualifying educational program, or be 16 and in a specified educational program. A beneficiary can still receive these payments for up to six months after leaving the program, if they would have qualified immediately before leaving.</p>
    <p>The same page caps the educational assistance payment at the start of school. For a qualifying program, the cap is $8,000 for the first 13 consecutive weeks. After those 13 weeks, there is no limit while the student still qualifies. If 12 months pass without 13 consecutive weeks of enrolment, the $8,000 cap applies again. For a specified program, the cap is $4,000 for the 13-week period ending when the payment is made. A qualifying program lasts at least three consecutive weeks and requires at least 10 hours a week. A specified program lasts at least three consecutive weeks and requires at least 12 hours a month. The promoter can pay contributions on top of that cap, and those contribution dollars stay outside income. Calling the contribution piece a "PSE" withdrawal is promoter language. The CRA page's term for the untaxed piece is a refund of contributions.</p>
    <p>If the child does not enrol, the earnings can come out as an accumulated income payment to a Canadian-resident subscriber, under conditions the page sets out, including a payment after the year of the plan's 9th anniversary once beneficiaries have reached 21 and are not eligible for an educational assistance payment, a payment in the year of the 35th anniversary (the 40th for a specified plan), or a payment after every beneficiary has died. The page taxes that payment as ordinary income plus an additional 20%, or 12% for a Quebec resident, on Form T1172. Up to a lifetime maximum of $50,000 of that payment can be kept out of the additional tax by contributing it to an RRSP, PRPP, or SPP, or a spouse's RRSP or SPP, in the year received or the first 60 days of the next year, if deduction room allows and the deduction is claimed for the year the payment was received. The page allows that reduction for the original subscriber, for a person who took over the subscriber's rights because of a marriage breakdown, and, when the plan has no subscriber, for the spouse or common-law partner of a deceased subscriber. It does not allow the reduction for someone who became a subscriber only after the original subscriber died. A TFSA has no parallel penalty if the child does not enrol, because the TFSA was never tied to school. The cost of the TFSA path is the missing grant, not a penalty tax.</p>

    <h2 id="tfsa">Whose TFSA is it, and when can the child open one?</h2>
    <p>It is the holder's, and the holder must be 18. <a href="${OPEN}">The opening page</a> says a person opens a TFSA only if they are a Canadian resident for tax purposes, 18 or older, and have a social insurance number. In some provinces and territories the age to enter a contract is 19. The page says that after the person turns 19 they may open the account and carry the contribution room from the year they turned 18. A minor cannot open a TFSA in their own name. A parent who wants tax-free growth before that birthday uses the parent's own room.</p>
    <p><a href="${ROOM}">The contribution-room page</a> says the TFSA dollar limit for 2026 is $7,000, added to room on January 1, 2026. A contribution uses room immediately. A withdrawal does not restore room until January 1 of the following year. The page also says TFSA records from 2025 are processed by April 2026, and that the figure in CRA's account can lag the issuer's records. The example deposit of $2,500 in 2026 fits inside that $7,000 limit and leaves $4,500 of 2026 room for the holder's other goals. This page does not print a dollar limit for any later year. How a withdrawal comes back is the <a href="/blog/tfsa-withdrawal-rules/">TFSA withdrawal guide</a>, and opening the account is <a href="/blog/how-to-open-tfsa/">how to open a TFSA</a>.</p>
    <p>Because the account is the parent's until the child can open one, the parent can withdraw it. An RESP does not give the parent that same withdrawal. Giving the adult child cash to contribute to the child's own TFSA, once the child is old enough to open it, is a gift. Section 74.1(2) stops attributing once the child has turned 18 before the end of the year, so the income question for a minor does not keep running inside the new TFSA. Income inside a TFSA is not taxed in any case. The room that gets used is the child's, not the parent's.</p>

    <h2 id="trust">Who reports interest, dividends, and capital gains in an informal trust?</h2>
    <p>Income from the transferred property is the giver's, until the year the child turns 18. A capital gain on a later sale is not attributed, on the wording of an archived bulletin. <a href="${ITA}">Section 74.1(2)</a> says that if an individual transfers or lends property to or for a person who was under 18, and who either does not deal at arm's length with the individual or is their niece or nephew, any income or loss of that person from the property, or from property substituted for it, is deemed to be the individual's income or loss for the period the individual is resident in Canada. The deeming does not apply if the person has turned 18 before the end of the taxation year. The Act's phrase is "income or loss ... from the property." It does not use the words "interest" and "dividends" in that subsection, and it does not mention a capital gain.</p>
    <p><a href="${IT510}">Interpretation Bulletin IT-510</a>, dated December 30, 1987, is archived. The CRA page says the bulletin will not be updated and that bulletins do not have the force of law. Paragraph 2 restates the attribution of income from property transferred to a related minor or to a trust in which the minor is beneficially interested. Paragraph 4 says income derived from reinvesting that income is not attributed, and gives accumulated interest on interest as the example: that second layer is the child's. Paragraph 19 says subsection 74.1(2) does not attribute a taxable capital gain or an allowable capital loss when the minor or the trust later sells the transferred property. The bulletin carves out certain farm property under section 75.1, which this page does not apply to a normal savings account. A parent who buys shares for a child and later sells them is in the paragraph 19 case only if the transfer was real. A parent who keeps the shares and merely earmarks them has not transferred the property.</p>
    <p>That split is why an informal trust is sometimes used for equities and not for a savings account. Interest is income from property, so the archived bulletin and the Act both point that return back to the parent while the child is under the age test. A capital gain, on the bulletin's paragraph 19, stays with the child. A dividend is income from property as well. The bulletin's paragraph 22 says that when the attributed amount is a dividend from a taxable Canadian corporation, the giver grosses up the dividend and claims the dividend tax credit. None of this creates a grant. None of it shelters the gain the way a TFSA would. And the bulletin's age is a reason to read the Act first: section 74.1(2) is the current text, and the bulletin is a 1987 explanation the CRA has archived.</p>

    <h2 id="eighteen">What changes in the year the child turns 18?</h2>
    <p>Three clocks move, and they are not the same clock. The TFSA can be opened at 18, or at 19 where a contract requires it, with room from the year of the 18th birthday carried into the later opening. Section 74.1(2) stops deeming the minor's income to be the giver's income for a year in which the child has turned 18 before the end of that taxation year. The whole year's property income is outside the deeming once that birthday has landed before year-end, not only the months after the birthday. The Canada Learning Bond request moves from the caregiver to the young person at 18, and the young person has until the day before 21. The education savings grant, separately, has already been closing on its own calendar: it lasts only through the year the beneficiary turns 17, and the 16 and 17 tests are on the estimating-amounts page.</p>
    <p>A family that waited for the TFSA birthday has missed grant years that do not come back in the TFSA. A family that used the RESP has the grant, and at 18 the withdrawal question is whether the student is in school, not whether a new account type has appeared. A family that used an informal trust and held equities has, on the archived bulletin, been able to keep capital gains in the child's return the whole time, and from the year of the 18th birthday the interest and dividends stop being attributed as well. That is a tax result. It is still $0 of grant on the example deposits.</p>

    <h2 id="faq">FAQ</h2>
    <h3>Does a TFSA in the parent's name collect the education savings grant?</h3>
    <p>No. The grant is paid into an RESP when a contribution is made for an eligible beneficiary. A TFSA has no grant. The 2026 chart's basic amount is 20% = $500 on the first $2,500 contributed to the RESP that year.</p>
    <h3>Can the child open the TFSA at 16?</h3>
    <p>No. The opening page requires the holder to be 18, resident, and holding a social insurance number. Where the age of contract is 19, the account opens at 19 and the room from the year the person turned 18 carries over.</p>
    <h3>Are capital gains in an informal trust taxed to the child?</h3>
    <p>Archived bulletin IT-510, paragraph 19, says subsection 74.1(2) does not attribute a taxable capital gain when the minor or the trust sells the transferred property. The Act itself attributes income from the property. The bulletin is from December 30, 1987, and the CRA says it has no force of law. Interest and dividends are the income-from-property case, not the capital-gain case.</p>
    <h3>Is the grant part of the $50,000 contribution limit?</h3>
    <p>No. The contributions page says payments under the Canada Education Savings Act, and designated provincial payments, are not included in the lifetime limit. The limit on contributions for one beneficiary, for 2007 and later years, is $50,000. There is no annual contribution cap in those years. The example's $25,000 of deposits sits inside that lifetime cap. The $5,000 of grant does not use it up.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${AMOUNTS}">Government of Canada: How much money can be added to a Registered Education Savings Plan</a>, reviewed December 5, 2026</li>
        <li><a href="${PAY}">Canada Revenue Agency: RESP payments, transfers, and rollovers</a>, reviewed December 5, 2026</li>
        <li><a href="${LIMIT}">Canada Revenue Agency: RESP contributions</a>, reviewed December 5, 2026</li>
        <li><a href="${OPEN}">Canada Revenue Agency: Opening a TFSA</a>, reviewed December 5, 2026</li>
        <li><a href="${ROOM}">Canada Revenue Agency: Calculate your TFSA contribution room, including the 2026 dollar limit</a>, reviewed December 5, 2026</li>
        <li><a href="${ITA}">Justice Laws: Income Tax Act, section 74.1, transfers and loans to a spouse or a minor</a>, reviewed December 5, 2026</li>
        <li><a href="${IT510}">Canada Revenue Agency: archived Interpretation Bulletin IT-510, transfers and loans to a related minor</a>, reviewed December 5, 2026</li>
        <li><a href="${CRA}">Canada Revenue Agency: Income tax, including personal income tax</a>, reviewed December 5, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/resp-grants-cesg-clb-canada/">RESP grants</a> — the income brackets, the age-16 test, and the lifetime patterns.</li>
        <li><a href="/blog/resp-investing-age-glide-path-canada/">RESP investing by age</a> — what the account holds after the grant arrives.</li>
        <li><a href="/blog/gifting-money-to-children-canada/">Gifting money to children</a> — a cash gift that is not inside one of these accounts.</li>
        <li><a href="/blog/tfsa-strategies/">TFSA strategies</a> — the account, beyond the age test.</li>
        <li><a href="/blog/tfsa-withdrawal-rules/">TFSA withdrawal rules</a> — when room from a withdrawal comes back.</li>
        <li><a href="/blog/how-to-open-tfsa/">How to open a TFSA</a> — the issuer steps once the holder is old enough.</li>
        <li><a href="/blog/saving-rate-targets-canada/">Saving-rate targets</a> — the household rate this goal has to fit inside.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The grant is public. The attribution is a line on a return.</strong></p>
        <p>The 2026 tax guide covers the registered accounts and the income rules that decide whose return shows a child's investment. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/resp-grants-cesg-clb-canada/">RESP grants explained: CESG, the Canada Learning Bond and provincial grants</a> &middot; <a href="/blog/resp-withdrawals-eap-canada/">RESP withdrawals: how EAPs and PSE payments work</a> &middot; <a href="/blog/resp-accumulated-income-payment-canada/">RESP accumulated income payments: tax, rules and the RRSP rollover</a></p>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const respVsTfsaVsInTrustAccountPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'saving-goals',
  slug: 'resp-vs-tfsa-vs-in-trust-account',
  title: 'Saving for Kids in Canada: RESP vs TFSA vs In-Trust Account',
  excerpt:
    'The RESP grant is 20% on the first $2,500 a year, up to $7,200 for life. A TFSA pays no grant and waits until 18. An informal trust attributes income, not a capital gain, and pays no grant.',
  content,
});
