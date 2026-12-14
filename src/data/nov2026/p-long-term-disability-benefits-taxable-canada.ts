import { batchFooter, batchPost } from './types';

const D = '2026-12-09';
const HUB = '/category/insurance/income-protection/';
const S6 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-6.html';
const S110 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-110.2.html';
const S120 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-120.31.html';
const L104 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-10400-other-employment-income.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const QRLSP = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/special-payments/lump-payments.html';
const T1198 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1198.html';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/disability.html';
const L114 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11400-cpp-qpp-benefits.html';
const IT428 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it428.html';

const disclaimer = `General education, not tax, insurance or benefits advice. The inclusion rule is paragraph 6(1)(f) of the Income Tax Act, current to November 12, 2026 on the Justice Laws consolidation read December 9, 2026. Reporting instructions are the Canada Revenue Agency's line 10400 page. The lump-sum rules are section 110.2, section 120.31, the CRA's qualifying retroactive lump-sum page and Form T1198. Federal brackets are the CRA's 2026 rates page for income earned in 2026. The plain-language tax split and the offset warning are the Financial Consumer Agency of Canada's disability insurance page. The CPP slip boxes are the CRA's line 11400 page, which is written for benefits received in 2025. The $2,000 monthly payment, the $7,200 of contributions and the names of the three cases are illustrations, not a claim file and not a tax assessment. Provincial and territorial tax is not calculated. Read the plan booklet and the slips, and have a tax professional apply the cumulative formula to a multi-year claim.`;

const content = `<div class="container">

    <div class="hook">
        A long-term disability payment can arrive as spendable income or as a pre-tax cheque. <span class="highlight">The split is who paid the premiums, not the diagnosis.</span> The measurement rules sit in our <a href="${HUB}">disability and critical illness hub</a>, beside the contract guide that explains definitions and waiting periods.
    </div>

    <p>For the 2026 tax year, a periodic disability payment is pulled into income when the employer contributed to the plan. If you paid the entire cost, the Canada Revenue Agency says the payments are not taxable. Contributions you made after 1967 and never reported reduce what you include. The wage-loss amount is on a T4A, box 107, and it goes on line 10400.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${S6}">Paragraph 6(1)(f)</a> taxes periodic payments for lost employment income from a sickness, accident, disability or income-maintenance plan only when the employer has contributed.</li>
            <li>The year's inclusion cannot exceed cumulative payments of that kind, minus your own contributions after the last year an amount was included, or after 1967 if none was.</li>
            <li>The <a href="${L104}">line 10400 page</a> tells you to enter box 107, and to subtract contributions after 1967 that you did not report on an earlier return.</li>
            <li>A retroactive lump sum is still reported in the year you receive it. A special calculation is available when the portions for years after 1977 total $3,000 or more, using <a href="${T1198}">Form T1198</a>.</li>
            <li>A CPP disability pension is a separate slip. Many long-term contracts reduce the insurer's payment when that pension starts. The taxable wage-loss amount is what the insurer actually paid.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#act">The Act's test</a></li>
            <li><a href="#premiums">Employee premiums</a></li>
            <li><a href="#slip">The T4A and line 10400</a></li>
            <li><a href="#lump">A retroactive lump sum</a></li>
            <li><a href="#cpp">CPP disability</a></li>
            <li><a href="#other">Critical illness and a personal policy</a></li>
            <li><a href="#example">An illustration in the 2026 brackets</a></li>
            <li><a href="#booklet">What to read in the booklet</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="act">When does the Income Tax Act tax a long-term disability payment?</h2>
    <p>When the payment is periodic, it replaces income from an office or employment, it comes from a listed plan, and the employer has contributed to that plan. <a href="${S6}">Paragraph 6(1)(f)</a> lists four vehicles: a sickness or accident insurance plan, a disability insurance plan, an income-maintenance insurance plan, and the same kind of plan when an employee life and health trust administers or provides it. A single lump that is not payable on a periodic basis is outside that paragraph's opening words. A payment that does not replace employment income is outside it too.</p>
    <p>The employer-contribution condition is the gate. If the employer never contributed, paragraph (f) does not include the payments. That is the statute behind the shorter sentences on the <a href="${FCAC}">Financial Consumer Agency of Canada disability page</a>. Generally, when you pay the entire premium yourself, that page says the benefits are tax-free. When the employer pays all or part of the premium, that page says the benefits are subject to income tax. The Act is stricter than the second sentence, because a shared plan still has to run the contribution subtraction below before you know how much is included.</p>
    <p>There is a mirror rule for some premiums. Paragraph 6(1)(e.1) includes, in the year, employer contributions to a group sickness or accident insurance plan, except the portion attributable to benefits that would be included under paragraph (f) if that paragraph were read without its subparagraph (v). Read in ordinary language: the Act tries not to tax both the premium and the benefit. The exception is tested as if the contribution subtraction were ignored, so an employer contribution that funds a benefit paragraph (f) would otherwise include is left out of paragraph (e.1) even when employee contributions later reduce this year's inclusion. When you pay the premium yourself with dollars that have already been taxed, paragraph (f) does not apply, and the payment can arrive without a second tax. The <a href="/blog/disability-insurance-canada-guide/">disability insurance guide</a> flags that fork. This page is the measurement.</p>

    <h2 id="premiums">How do premiums you paid change the taxable amount?</h2>
    <p>They cap the inclusion. They are not a second, unlimited write-off on top of a full inclusion. Paragraph 6(1)(f) includes the periodic amounts you received in the year, but not beyond the excess of two running totals. The first total is payments of that kind received before the end of the year and after the last year in which this paragraph already included an amount, or after 1971 if it never has. The second total is contributions you made under the plan after that same inclusion year, or after 1967 if there was no earlier inclusion year. The inclusion this year cannot exceed the first total minus the second. If the contributions are larger, the paragraph's "if any" leaves the cap at nil.</p>
    <p>The <a href="${L104}">line 10400 page</a> states the same idea for a reader who is not looking at the statute. Amounts from a sickness, accident, disability or income-maintenance plan, which the page also calls a wage-loss replacement plan, must be reported. A note then says that if you pay the entire cost of the plan, the amounts are not taxable. A further note says you may not have to report the full amount: if you made contributions after 1967 that you did not report on a previous return, report what you received minus those contributions. The page sends the detailed history to archived Interpretation Bulletin <a href="${IT428}">IT-428</a>. The landing page says the bulletin is archived, shows a last update of 1995, and links to a separate archived HTML file instead of printing the bulletin there. This article uses the current line 10400 instructions and the Act. It does not rely on that archived bulletin.</p>
    <p>In the first year the paragraph includes anything, the CRA page can say "minus the contributions" because that is the line 10400 instruction. Under the Act the cap is still the running total of such payments received after 1971, minus contributions made after 1967, and the amount included this year cannot exceed the payments received this year. If payments of that kind were received in earlier years that were not inclusion years, those earlier payments remain inside the first total. A later year is different. Once a prior year has already included an amount, the Act restarts both running totals after that year. Do not subtract the same contributions again. The line 10400 page's phrase "that you did not report on a previous return" is the warning. A multi-year claim needs the plan administrator's record of contributions already applied, not a fresh subtraction of every premium you ever paid.</p>
    <p>The line 10400 page does not name a separate line for deducting the premiums in the year you pay them. The relief it describes is a smaller amount on line 10400. This article does not invent a line number for a current-year premium deduction. If a booklet or a payroll letter tells you the employer contribution was included in your income as a taxable benefit so that paragraph (f) would not apply, keep that letter with the return. The tax result follows the structure that actually happened, not the structure someone meant to set up.</p>

    <h2 id="slip">Which slip reports the benefit, and where does it go on the return?</h2>
    <p>On a T4A, in box 107, and then on line 10400. The <a href="${L104}">line 10400 page</a> has a table of "other employment income" that lists wage-loss replacement plans as a T4A amount in box 107. The completing-your-return paragraph under the wage-loss heading says to enter on line 10400 the total wage-loss replacement plan amount shown in box 107 of your T4A slips. That is the number the payer has decided to put on the slip. If you are subtracting contributions the payer did not net out, the return can show a smaller figure than the box, with the contributions documented in your files. Do not also add the same dollars to employment income on line 10100 unless a T4 actually reports them as salary. A salary continuance the employer pays as wages is ordinary employment income. This page does not re-label that pay as box 107.</p>
    <p>Box 107 is not every disability-related box on every slip. The same line 10400 table lists other codes, including medical premium benefits in box 118 and supplementary unemployment benefits in box 152. Those are different payments. A CPP disability pension does not arrive on the T4A box 107 line at all. It arrives on a T4A(P), covered below. Mixing the boxes is how the same month gets taxed twice or not at all.</p>
    <div class="table-wrapper">
        <table>
            <caption>Who paid the premiums, whether paragraph 6(1)(f) includes the periodic payment, which slip the CRA page names, and what you can subtract</caption>
            <thead>
                <tr><th>Who paid</th><th>Included under paragraph 6(1)(f)?</th><th>Slip the CRA page names</th><th>What you subtract</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>You paid the entire cost. The employer contributed nothing.</td>
                    <td>No. The paragraph applies only when the employer has contributed. The <a href="${L104}">line 10400 page</a> says the amounts are not taxable.</td>
                    <td>No wage-loss inclusion. Do not invent a taxable box 107.</td>
                    <td>Nothing. There is no inclusion to reduce.</td>
                </tr>
                <tr>
                    <td>The employer paid every premium.</td>
                    <td>Yes, for periodic payments that replace employment income. The <a href="${FCAC}">FCAC page</a> says employer-paid premiums make the benefits taxable.</td>
                    <td>T4A box 107, entered on line 10400.</td>
                    <td>No employee contributions to subtract.</td>
                </tr>
                <tr>
                    <td>You and the employer both paid, and no prior year included an amount under paragraph (f).</td>
                    <td>Yes, but not above payments received minus your contributions after 1967 that were never reported.</td>
                    <td>T4A box 107. If the box is the gross payment, the subtraction still belongs on the return.</td>
                    <td>Those unreported contributions, once. Later years restart after the last inclusion year.</td>
                </tr>
                <tr>
                    <td>A critical-illness contract pays a lump sum you bought yourself.</td>
                    <td>Not this paragraph. Paragraph (f) is a periodic wage-loss rule. A diagnosis lump sum is a different contract, described on the <a href="/blog/critical-illness-insurance-canada/">critical illness page</a>.</td>
                    <td>Not box 107 unless a slip actually reports a wage-loss plan.</td>
                    <td>Not the wage-loss contribution pool.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> the table above maps who paid the premiums to the Act's inclusion test, to T4A box 107 and line 10400, and to the contribution subtraction. The illustration further down takes a $2,000 monthly payment for a full year, subtracts an illustration $7,200 of never-reported contributions in the shared case, and applies the 14% federal rate for 2026 only to dollars that sit at or under the $58,523 bracket.</p>

    <h2 id="lump">What if a back-payment arrives as one lump sum?</h2>
    <p>You report the lump in the year you receive it, and you may ask for a special calculation when enough of it belongs to earlier years. The <a href="${L104}">line 10400 page</a> says that if parts of a wage-loss lump were for previous years after 1977, you report the total in the year of receipt, and it points to the qualifying retroactive lump-sum pages. <a href="${S110}">Section 110.2</a> is the deduction that makes the special calculation possible. A qualifying amount includes an amount described in paragraph 6(1)(f), ignoring interest. The specified portion is the part that relates to an eligible earlier year, and only to the extent you were already eligible for that part in that year. An eligible year ended after 1977, before the year of receipt, and you were resident in Canada throughout it. It also cannot be a year that ended in a calendar year in which you became bankrupt, or a year that was included in an old averaging period.</p>
    <p>Subsection 110.2(2) lets an individual who is not a trust deduct those specified portions in the year of receipt when the portions add to $3,000 or more. The deduction takes the old-year portions out of the current year's taxable income so they are not all stacked on this year's bracket. <a href="${S120}">Section 120.31</a> then adds an amount to tax payable. The addition is the excess of notional tax for each earlier eligible year, with the specified portions for that year folded back into that year's taxable income, over the tax you actually paid for that year. For an eligible year that ended before the year immediately before the year of receipt, the section also adds an interest-style amount for the period that begins on May 1 of the year after the eligible year and ends immediately before the year of receipt, using the prescribed rate that applies for refund interest. This article does not print that prescribed rate, because the rate table was not the page used for the brackets below. The interest piece is why a special calculation is not automatically kinder than paying tax in the year of receipt.</p>
    <p>The CRA's <a href="${QRLSP}">lump-sum payments page</a> tells payers and recipients how to ask. Benefits from a wage-loss replacement plan are on the list of payments that can be a qualifying retroactive lump-sum payment. The page says the parts for eligible years must total at least $3,000 excluding interest, and that the $3,000 test applies to all such payments in the year combined rather than to each one separately. The payer gives the recipient either a completed Form T1198 or a letter with the same breakdown. The <a href="${T1198}">T1198 page</a> describes the form as the statement of a qualifying retroactive lump-sum payment, for a payer who paid one to an individual other than a trust in 1995 or a later year. Wage-loss replacement benefits stay on the lump-sum page's list. If you file electronically, the lump-sum page says you keep Form T1198 in case the CRA asks for it. If you file on paper, you send the form or the payer's letter to your tax centre. The CRA page says a lump taxed entirely in the year of receipt can produce a larger tax liability than if it had been taxed in the years it relates to, and that the special calculation lets the CRA see whether the alternative helps. This article does not run that notional tax. The $3,000 floor and the interest addition are the parts a reader can check before assuming a back-payment is taxed as twelve ordinary months.</p>

    <h2 id="cpp">How does a CPP disability pension change the taxable amount?</h2>
    <p>Many long-term plans reduce the insurer's cheque when other disability income starts, and the pension is taxed on its own slip. The <a href="${FCAC}">FCAC disability page</a> says many long-term disability plans reduce the benefit as soon as you receive other disability income, and that you should ask the insurer how the contract handles that offset. The page does not print a percentage for that reduction. Neither does this one. Whatever the insurer actually pays after the offset is the periodic amount paragraph 6(1)(f) looks at. A contract that subtracts a CPP disability pension from the monthly payment leaves a smaller T4A box 107, not a box 107 equal to the pre-offset schedule.</p>
    <p>The CPP amount is not folded into that box. The CRA's <a href="${L114}">line 11400 page</a>, which is written for Canada Pension Plan and Quebec Pension Plan benefits received in 2025, says a disability benefit is in box 16 of the T4A(P). Box 16 is entered on line 11410. Box 20, which already includes the disability benefit, is entered on line 11400. The page says not to add box 16 on top of line 11400, because it is already inside box 20. The same page says the disability benefit is earned income for RRSP and PRPP purposes. Use the slip for the return year you are filing. This article does not assume the 2026 slip renames those boxes, and it does not restate the monthly CPP maximum. The amount, the severe-and-prolonged test and the application steps are the <a href="/blog/cpp-disability-benefit-canada/">CPP disability guide</a>.</p>
    <p>Two practical results follow. First, approving CPP disability can shrink the insurer's payment and still add a taxable pension. The household can feel poorer even though two programs said yes. Second, the contribution subtraction under paragraph 6(1)(f) applies to the wage-loss plan, not to the CPP contributions you paid as an employee over your career. CPP contributions are not "contributions under the plan" in that paragraph. Do not subtract them from box 107.</p>

    <h2 id="other">How is this different from critical illness insurance and from a policy you bought yourself?</h2>
    <p>A personal disability policy you pay for in full is the tax-free side of the same rule. Paragraph 6(1)(f) does not apply if the employer contributed nothing, and the line 10400 page says a plan you pay for entirely is not taxable. That is a reason some employees take over the group premium when the booklet allows it, and a reason a self-employed person pays a personal contract with after-tax dollars. The contract differences for a proprietor are in <a href="/blog/disability-insurance-self-employed-canada/">disability insurance for the self-employed</a>. The tax fork is the same one: who paid.</p>
    <p>Critical illness insurance is not a wage-loss replacement plan. It pays a lump sum if a listed diagnosis meets the contract, not a monthly amount because you cannot work. The <a href="/blog/critical-illness-vs-disability-insurance-canada/">comparison of the two products</a> is about which gap is larger. It is not the inclusion formula. Do not report a critical-illness payment on line 10400 merely because both products use the word disability. Read the slip. If there is no T4A box 107, paragraph (f)'s reporting instruction has nothing to attach to. Group long-term disability that continues after a short-term plan ends is still the wage-loss rule. The short-term plan's own weeks, and Employment Insurance sickness beside it, are a different article.</p>

    <h2 id="example">What does one illustration payment look like under the 2026 federal brackets?</h2>
    <p>On the <a href="${RATES}">CRA rates page</a> for income earned in 2026, the first federal bracket taxes the portion of taxable income from $0 to $58,523 at 14%, and the next bracket runs from $58,523.01 to $117,045 at 20.5%, with each rate applying only to its own slice. Provincial and territorial rates sit on top of those federal slices and are not in the arithmetic below.</p>
    <div class="example-box">
        <strong>Illustration, not a claimant and not an assessment. First year of payments, no amount included under paragraph 6(1)(f) in a prior year. The monthly figure and the contribution total were chosen so the products are round. They are not a median Canadian benefit.</strong>
        <ul>
            <li>The insurer pays an illustration $2,000 a month for the whole year. Twelve times $2,000 is $24,000 received.</li>
            <li>Case employer-paid: you contributed nothing. The included amount is $24,000. If those dollars sit in the 14% bracket because 2026 taxable income is not above $58,523 then federal tax on that slice is 14% of $24,000. That product is $3,360. A taxable income above $58,523 pulls the top of the slice into the 20.5% bracket. This illustration does not compute that mix, and it does not subtract the basic personal amount.</li>
            <li>Case you-paid-all: the line 10400 page says the payments are not taxable. Included amount $0. Federal tax on the benefit $0.</li>
            <li>Case shared: illustration contributions after 1967 that were never reported total $7,200. Report $24,000 minus $7,200. The difference is $16,800. At 14%, if the slice stays at or under $58,523 then federal tax on the included amount is $2,352.</li>
        </ul>
    </div>
    <p>The $3,360 and the $2,352 are federal bracket arithmetic on the included slice under a stated assumption. They are not a refund, not a balance owing, and not a Quebec or provincial bill. A real file also has the basic personal amount, other credits, and any other income. If the insurer later cuts the $2,000 because a CPP disability pension starts, box 107 falls with the payment, and the CPP amount is taxed on the T4A(P) instead. Re-run the subtraction with the dollars actually received. Do not keep the pre-offset $24,000.</p>

    <h2 id="booklet">What should you confirm in the plan booklet before you file?</h2>
    <p>Four facts, in writing. Who paid the premiums in the years you are using for the contribution pool. Whether any employer share was already included in your income as a taxable benefit. Whether the insurer reduces the payment by CPP disability, workers' compensation or another plan, and the dollar it actually paid. And whether a back-payment covers years after 1977 in a total of $3,000 or more, so you know to ask the payer for Form T1198. Workers' compensation is a different statute. This article does not state its tax result.</p>
    <p>The booklet's percentage of salary is not the tax rule. A contract can replace a large share of pay and still be fully included, or a smaller share and be tax-free, depending only on the premium history. Comparing two quotes by the gross monthly amount, without asking who pays the premium, compares different after-tax results. The <a href="/blog/insurance-shopping-without-over-insuring-canada/">guide to shopping without over-insuring</a> is the place for how much coverage belongs in the stack. The short-term plan that may pay before a long-term claim, and Employment Insurance sickness beside it, is <a href="/blog/short-term-disability-vs-ei-sickness-canada/">short-term disability versus EI sickness</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Are long-term disability benefits taxable in Canada?</h3>
    <p>It depends who paid the premiums. Periodic payments are included under paragraph 6(1)(f) when the employer contributed. If you paid the entire cost, the CRA's line 10400 page says they are not taxable. Shared premiums are included only above your unreported contributions.</p>
    <h3>Can premiums paid this year be deducted?</h3>
    <p>The relief the CRA page describes is a smaller line 10400 inclusion, equal to payments received minus contributions after 1967 that you did not report before. The page does not give those premiums their own deduction line. Do not subtract contributions that a prior return already used.</p>
    <h3>Why is the T4A smaller than the booklet's gross benefit?</h3>
    <p>The taxable amount follows the dollars you received. An offset for CPP disability or another income source reduces the insurer's payment before box 107 is filled in. The CPP pension, if any, is on the T4A(P), not added again to box 107.</p>
    <h3>Does a retroactive lump sum get taxed as if it had arrived each month?</h3>
    <p>Only if you ask for the special calculation and the portions for years after 1977 total at least $3,000. Otherwise the line 10400 page says to report the total in the year you receive it. Section 120.31 can add notional tax and an interest amount, so the special calculation is not automatically lower.</p>
    <h3>Does a critical-illness payout follow this rule?</h3>
    <p>No. Paragraph 6(1)(f) is about periodic wage-loss payments. A critical-illness lump sum is a different contract. Report it only if a slip puts it in a box the return actually asks for.</p>
    <h3>Which tax year is this written for?</h3>
    <p>The inclusion rules are <a href="${S6}">section 6</a> as consolidated to November 12, 2026, and the CRA pages read for this article. The bracket arithmetic uses the rates for income earned in 2026, filed on the 2026 return. A payment you received in an earlier year uses that year's return, not this illustration.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${S6}">Justice Laws: Income Tax Act, section 6, including paragraphs 6(1)(e.1) and 6(1)(f)</a>, consolidation current to November 12, 2026, reviewed December 9, 2026</li>
        <li><a href="${S110}">Justice Laws: Income Tax Act, section 110.2, qualifying retroactive lump-sum payments</a>, consolidation current to November 12, 2026, reviewed December 9, 2026</li>
        <li><a href="${S120}">Justice Laws: Income Tax Act, section 120.31, addition to tax on lump-sum payments</a>, consolidation current to November 12, 2026, reviewed December 9, 2026</li>
        <li><a href="${L104}">Canada Revenue Agency: line 10400, other employment income, including wage-loss replacement plans and T4A box 107</a>, reviewed December 9, 2026</li>
        <li><a href="${IT428}">Canada Revenue Agency: archived Interpretation Bulletin IT-428, Wage Loss Replacement Plans</a>, landing page last updated in 1995, with the bulletin text on a separate archived file that this article does not use, reviewed December 9, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: federal and provincial or territorial tax rates for the 2026 return</a>, reviewed December 9, 2026</li>
        <li><a href="${QRLSP}">Canada Revenue Agency: lump-sum payments, including qualifying retroactive lump-sum payments and Form T1198</a>, reviewed December 9, 2026</li>
        <li><a href="${T1198}">Canada Revenue Agency: Form T1198, Statement of Qualifying Retroactive Lump-Sum Payment</a>, reviewed December 9, 2026</li>
        <li><a href="${FCAC}">Financial Consumer Agency of Canada: disability insurance, tax treatment and offsets</a>, reviewed December 9, 2026</li>
        <li><a href="${L114}">Canada Revenue Agency: line 11400, CPP or QPP benefits, including T4A(P) box 16 and box 20</a>, reviewed December 9, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/disability-insurance-canada-guide/">Disability insurance</a> — definitions, waiting periods and the group-plan traps.</li>
        <li><a href="/blog/critical-illness-vs-disability-insurance-canada/">Critical illness versus disability insurance</a> — which gap is larger.</li>
        <li><a href="/blog/cpp-disability-benefit-canada/">CPP disability</a> — the pension that often offsets a group contract.</li>
        <li><a href="/blog/disability-insurance-self-employed-canada/">Disability insurance for the self-employed</a> — paying the premium yourself.</li>
        <li><a href="/blog/short-term-disability-vs-ei-sickness-canada/">Short-term disability versus EI sickness</a> — which payment comes first.</li>
        <li><a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a> — the federal sickness claim, which is not box 107.</li>
        <li><a href="/blog/critical-illness-insurance-canada/">Critical illness insurance</a> — a diagnosis lump sum, not this monthly rule.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The tax result is set when the premium is paid.</strong></p>
        <p>The Canadian Insurance Guide covers disability, critical illness, life insurance and group benefits, including the questions to ask before a group plan is the only income protection on the file.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">See the Insurance Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/cpp-disability-vs-dtc-vs-ltd/">CPP disability vs the disability tax credit vs long-term disability</a> &middot; <a href="/blog/insurance-shopping-without-over-insuring-canada/">Shopping for insurance without over-insuring</a> &middot; <a href="/blog/corporate-owned-life-insurance-canada/">Corporate-owned life insurance, and the disability premium fork for owners</a></p>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const longTermDisabilityBenefitsTaxableCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'income-protection',
  slug: 'long-term-disability-benefits-taxable-canada',
  title: 'Are Long-Term Disability Benefits Taxable in Canada?',
  excerpt:
    'Long-term disability benefits are taxable in Canada when the employer paid the premiums. Employee contributions reduce the inclusion. The slip is T4A box 107, on line 10400, for the 2026 tax year.',
  content,
});
