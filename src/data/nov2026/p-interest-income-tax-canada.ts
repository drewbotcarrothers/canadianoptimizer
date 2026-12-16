import { batchFooter, batchPost } from './types';

const D = '2026-12-04';
const HUB = '/category/taxes/investment-tax/';
const L121 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12100-interest-other-investment-income.html';
const L221 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22100-carrying-charges-interest-expenses.html';
const R26 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const T5G = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4015/t5-guide-return-investment-income.html';
const S12 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-12.html';
const TFSA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/what.html';
const RRSP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/registered-retirement-savings-plan-rrsp.html';
const FHSA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html';
const FHSAREP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/reporting-fhsa-activities-income-benefit-return.html';

const disclaimer = `General education, not tax advice. The 2025 reporting instructions for bank interest, compound GICs, treasury bills, joint accounts, and amounts under $50 come from the Canada Revenue Agency's line 12100 page, read on December 4, 2026. The issuer's less-than-$50 rule and the annual accrual rule for contracts acquired after 1989 come from the CRA's T5 guide, read the same day. Carrying charges come from the line 22100 page. Federal brackets are the 2026 rates on the CRA current-year page. The anniversary-day definition is subsection 12(11) of the Income Tax Act, current to November 12, 2026. The 4 percent rate, the $10,000 GIC, and the after-tax yields are illustrations. Provincial tax is not calculated. This page did not open a Revenu Québec return. Confirm the slip with the CRA or a tax professional.`;

const content = `<div class="container">

    <div class="hook">
        A GIC that pays nothing until maturity can still be income this year. <span class="highlight">Interest is fully taxed, and a compound contract is reported as each investment year ends.</span> This page, in the <a href="${HUB}">investment and capital gains tax</a> hub, is how that interest hits line 12100, when a T5 is missing, and what a TFSA, an RRSP, and an FHSA change.
    </div>

    <p>Interest is fully included in your income and taxed at your marginal rate. For the 2025 tax year, the CRA's line 12100 page says you report interest paid or credited in 2025, including amounts under $50 with no T5 slip, and you report a compound GIC as each investment year ends even when the cash is paid at maturity.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>There is no inclusion rate and no dividend tax credit for interest. The full amount is income. The 2026 federal brackets start at 14 percent on taxable income up to $58,523. Your province adds its own tax.</li>
            <li>Issuers do not have to prepare a T5 slip when the total paid to one recipient for the year is less than $50. You still report the interest.</li>
            <li>For a compound GIC bought on July 1, 2024, the line 12100 page says to report interest earned up to June 30, 2025 on the 2025 return, and interest from July 2025 to June 2026 on the 2026 return.</li>
            <li>Interest you paid to earn investment income can be a carrying charge on line 22100. Interest you paid to contribute to an RRSP, a TFSA, or an FHSA cannot.</li>
            <li>Interest inside a TFSA is generally tax-free. Income inside an RRSP is usually exempt while it stays in the plan. An FHSA reporting page lists taxable withdrawals, not the interest earned inside the account, as amounts to put on the return.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#full">Fully taxed</a></li>
            <li><a href="#slip">Line 12100 and the T5</a></li>
            <li><a href="#gic">Compound GICs</a></li>
            <li><a href="#charges">Carrying charges</a></li>
            <li><a href="#joint">Joint accounts</a></li>
            <li><a href="#registered">TFSA, RRSP, FHSA</a></li>
            <li><a href="#yield">After-tax yield</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="full">Is interest taxed the way a capital gain or an eligible dividend is taxed?</h2>
    <p>No. Interest is included in full. A capital gain has an inclusion rate, and an eligible Canadian dividend has a gross-up and a credit. Neither of those mechanisms applies to interest from a bank account, a GIC, or a bond. The rate that matters is your marginal rate: the federal rate on the next dollar of taxable income, plus your province's rate on that same dollar. This page calculates the federal piece only.</p>
    <p>The CRA's <a href="${R26}">current-year rates page</a> prints the 2026 federal brackets. The portion of taxable income from $0 to $58,523 is taxed at 14 percent. From $58,523.01 to $117,045 the rate is 20.5 percent. From $117,045.01 to $181,440 the rate is 26 percent. From $181,440.01 to $258,482 the rate is 29 percent. Above $258,482 the rate is 33 percent. Each rate applies only to the slice inside that bracket. The same page says your provincial or territorial rate is set by where you live on December 31, 2026, and it prints a separate table for each province and territory. Those provincial rates are not in the worked table later on this page. The published page prints the 2026 brackets and does not publish 2027 federal brackets. This page does not estimate them.</p>
    <p>Where you hold the GIC changes whether this section applies at all. In a non-registered account it does. The comparison of a cashable GIC with a savings account, including which institution pays what, is <a href="/blog/gic-vs-hisa-canada/">GIC versus HISA</a>. How to stagger maturity dates is <a href="/blog/gic-ladder-canada/">building a GIC ladder</a>. A bond ETF is not a GIC: the price can fall, and the distribution can include more than one kind of income. That product difference is <a href="/blog/bond-etfs-vs-gics-canada/">bond ETFs versus GICs</a>. The character of dividends and capital gains, which this page does not recompute, is <a href="/blog/tax-efficient-investing/">tax-efficient investing</a> and <a href="/blog/dividend-vs-growth-taxable-accounts-canada/">dividends versus growth in a taxable account</a>.</p>

    <h2 id="slip">Where do you report interest, and what if no T5 arrives?</h2>
    <p>On line 12100 of the return, after you complete the chart on the federal worksheet. The CRA's <a href="${L121}">line 12100 page</a>, which uses 2025 dates in its examples, says to report interest paid or credited to you in 2025 from a bank account even if you did not receive an information slip. It says you may not receive a T5 slip for amounts under $50. A later note on the same page is sharper: you may not receive a T5 slip for amounts under $50, but you must still report this income. The missing slip is not an exemption.</p>
    <p>The issuer's rule is in the <a href="${T5G}">T5 guide</a>. You do not have to prepare a T5 slip to report amounts paid to one recipient when the total amount for the year is less than $50. That sentence is addressed to the payer, not to you. The same guide says that for investment contracts acquired after 1989, the payer has to report accrued interest every year, based on the date the contract was issued. A payer's choice not to issue a slip, because the total was under $50, does not delete the amount from your return. Add the bank statement or the GIC confirmation to the worksheet and enter the total on line 12100.</p>
    <p>Foreign interest is reported in Canadian dollars. The line 12100 page says the foreign-currency amount should, in general, be converted with the Bank of Canada rate in effect on the day the amount arises. Do not subtract foreign tax from the income. If you paid foreign tax on the interest, the page says you may be able to claim a foreign tax credit on the federal return and on the provincial or territorial form. The credit is a separate line. It is not a reduction of line 12100. A return of capital on a T3 or a T5 is not this kind of income. That adjustment to your cost base is <a href="/blog/return-of-capital-t3-t5-slips-canada/">return of capital on T3 and T5 slips</a>.</p>
    <p>A treasury bill has its own sentence on the same page, and it is still interest. If a treasury bill matured in 2025, you report as interest the difference between the price you paid and the proceeds of disposition shown on your T5008 slip or account statement. If you sold it before maturity in 2025, you may also have a capital gain or a capital loss. The page points that second piece to Guide T4037. This page does not restate the capital-gain calculation.</p>

    <h2 id="gic">When do you report a compound GIC that pays nothing until it matures?</h2>
    <p>Each complete investment year, not in a lump at maturity. The line 12100 page says interest on term deposits, guaranteed investment certificates, and similar investments usually accumulates over a period longer than one year, and that in most cases you do not receive the interest until the investment matures or you cash it in. It then says interest on a compound GIC is earned monthly and automatically reinvested, and is paid only when the investment is cashed or matures, not annually. You must still report the interest earned during each complete investment year, even if you did not receive a T5 slip.</p>
    <p>The page's own dates are the worked case. If you made a long-term investment on July 1, 2024, report the interest earned up to June 30, 2025 on your 2025 return. Report the interest earned from July 2025 to June 2026 on your 2026 return. If the contract specifies a different interest rate each year, report the amount on the T5 slips even when it differs from the agreement or from the cash you received. The issuer can explain the calculation. For most investments made in 1990 or later, the page says you report the interest each year as it is earned. Investments made before 1990 are sent to an archived bulletin, which this page does not restate.</p>
    <p>The statute is the anniversary day. <a href="${S12}">Subsection 12(4) of the Income Tax Act</a>, current to November 12, 2026, includes in income, for a taxpayer who holds an investment contract on an anniversary day, the interest that accrued to the end of that day and was not already included. Subsection 12(11) defines the anniversary day as the day that is one year after the day immediately preceding the date of issue, each later day at a one-year interval from that first day, and the day the contract is disposed of. A contract issued on July 1 has June 30 as the day immediately before issue, so the first anniversary day is June 30 of the following year. That is the same cut the line 12100 example uses. An investment contract, in that definition, is a debt obligation other than a list of plans and obligations. The list excludes a TFSA and an FHSA. It also excludes an obligation on which you have already included the accrued income at periodic intervals of not more than one year. A bond that pays a coupon at least that often can fall outside subsection 12(4) for that reason. A compound GIC that pays nothing until maturity is the contract the line 12100 page is describing. This page does not decide a particular bond indenture.</p>
    <div class="example-calculation">
        <p>Illustration only. Principal of $10,000. Rate of 4 percent, compounded once a year. Not a rate posted by a bank. The dates are the July 1, 2024 and June 30, 2025 cut on the line 12100 page, and the following investment year that page places on the 2026 return. Provincial tax is ignored here. This block is only the interest that is included.</p>
        <ul>
            <li>From July 1, 2024 to the June 30, 2025 anniversary, accrued interest is $400. That $400 is reported on the 2025 return. The illustration balance becomes $10,400.</li>
            <li>For the investment year the line 12100 page places on the 2026 return, July 2025 to June 2026, accrued interest is $416.</li>
            <li>Cash paid at maturity is not a second inclusion of those amounts. Subsection 12(4) includes interest only to the extent it was not already included.</li>
        </ul>
    </div>
    <p>A HISA is the simpler case on the same page. Interest paid or credited to the account in 2025 is 2025 income, whether or not a slip arrives. There is no anniversary-day delay, because the interest was paid or credited. Choosing the account is a rate and liquidity question. The tax character, once the interest is credited in a non-registered account, is this page.</p>

    <h2 id="charges">Which costs can you deduct against interest income?</h2>
    <p>The carrying charges and interest the CRA lists on <a href="${L221}">line 22100</a>, and not the list of amounts that page says you cannot deduct. You can claim fees to manage or take care of investments, other than fees for a PRPP, a RRIF, an RRSP, an SPP, a TFSA, or an FHSA. You can claim fees for certain investment advice or for recording investment income. You can claim most interest you paid on money you borrowed and used to try to earn investment income, such as interest and dividends. The page's note is the limit: if the only earnings the investment can produce are capital gains, you cannot claim the interest you paid.</p>
    <p>The same page says you cannot deduct interest you paid on money borrowed to contribute to an RRSP, a TFSA, an FHSA, an RESP, an RDSP, or the other registered plans it names. You cannot deduct safety deposit box charges. You cannot deduct brokerage fees or commissions on a purchase or a sale on line 22100. Those costs belong in the capital gain or capital loss calculation. Interest the CRA paid you on a tax refund is not a deduction. It is income, and the page says to report it on line 12100 in the year you received it. Keep the statements. The page says the CRA may ask to see them.</p>

    <h2 id="joint">How does a joint account decide who reports the interest?</h2>
    <p>By how much each person contributed, not by whose name is printed first. The line 12100 page says that if you hold a joint bank account, you generally report your share of the interest based on how much you contributed to the account. It says the same thing for a joint investment: you generally report your share based on how much you contributed. Equal contributions support an equal report. The page does not impose an equal split when one person contributed all of the money.</p>
    <p>A gift or a loan to a spouse or a related minor is a different rule, and this page does not restate it. The line 12100 page points to archived Interpretation Bulletin IT-511R for interspousal transfers and loans, and to archived Interpretation Bulletin IT-510 for transfers and loans to a related minor. Those bulletins are the CRA's pointer. They are archived. This page did not treat them as a current folio and did not copy their examples. If you moved money to a spouse's name so the interest would be taxed at their rate, read the bulletin the CRA linked, or ask a tax professional, before you report the slip in the lower-income person's column only.</p>

    <h2 id="registered">Is interest inside a TFSA, an RRSP, or an FHSA reported on line 12100?</h2>
    <p>Not in the ordinary case, and the reason is different for each plan. The CRA's <a href="${TFSA}">What is a TFSA</a> page says any income you earn through interest, dividends, or capital gains is generally tax-free, even when you withdraw it. Contributions are not deductible. In that ordinary case, that interest is not entered on line 12100. When a withdrawal creates new room, and when it does not, is <a href="/blog/tfsa-withdrawal-rules/">TFSA withdrawal rules</a>.</p>
    <p>An RRSP is deferral, not a permanent exemption. The CRA's <a href="${RRSP}">RRSP page</a> says any income you earn in the RRSP is usually exempt from tax as long as the funds remain in the plan, and you generally have to pay tax when you receive payments from the plan. While the funds remain in the plan, that interest is not reported each year on line 12100. The deduction for what you contribute is a different limit. That limit is <a href="/blog/rrsp-deduction-limit-explained/">how the RRSP deduction limit is worked out</a>.</p>
    <p>An FHSA is the third case, and the pages read for this guide do not use the RRSP sentence. The <a href="${FHSA}">FHSA page</a> says the account lets a first-time home buyer save to buy or build a qualifying first home tax-free, up to certain limits, and that contributions are generally deductible. The <a href="${FHSAREP}">reporting page</a> tells you to report taxable withdrawals, a beneficiary distribution, an amount deemed received when the account ceases, and the fair market value of property used as security for a loan. It does not tell you to report interest earned inside the FHSA on line 12100. Fees to manage the FHSA, like fees for the TFSA and the RRSP, are on the line 22100 list of amounts you cannot deduct.</p>

    <h2 id="yield">What does one illustration rate keep after federal tax in 2026?</h2>
    <p>It depends on which 2026 federal bracket the interest sits in, and the provincial tax is extra. The rate in this section is an illustration of 4 percent. It is not a posted GIC or savings rate. The brackets are the federal rates quoted above from the current-year page. The after-tax yields are this page's arithmetic: the illustration rate multiplied by one minus the federal rate. They assume the entire illustration amount of interest falls inside one bracket, and that no credit or deduction changes the rate.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration 4 percent yield keeps 3.44 percent after the 2026 federal rate of 14 percent, 3.18 percent at 20.5 percent, 2.96 percent at 26 percent, 2.84 percent at 29 percent, and 2.68 percent at 33 percent. On an illustration $10,000 compound GIC at that same 4 percent, the first anniversary is $400 and the next is $416.</p>
    <div class="example-calculation">
        <div class="table-wrapper">
            <table>
                <caption>Illustration: federal tax only on a 4 percent yield, using 2026 federal bracket rates. Not a bank rate. Provincial and territorial tax is not subtracted.</caption>
                <thead><tr><th>2026 federal bracket the interest sits in</th><th>Federal tax on $100 of interest</th><th>Kept after federal tax</th><th>Illustration yield after federal tax</th></tr></thead>
                <tbody>
                    <tr><td>14 percent, taxable income up to $58,523</td><td>$14</td><td>$86</td><td>3.44 percent</td></tr>
                    <tr><td>20.5 percent, up to $117,045</td><td>$20.50</td><td>$79.50</td><td>3.18 percent</td></tr>
                    <tr><td>26 percent, up to $181,440</td><td>$26</td><td>$74</td><td>2.96 percent</td></tr>
                    <tr><td>29 percent, up to $258,482</td><td>$29</td><td>$71</td><td>2.84 percent</td></tr>
                    <tr><td>33 percent, above $258,482</td><td>$33</td><td>$67</td><td>2.68 percent</td></tr>
                </tbody>
            </table>
        </div>
    </div>
    <p>A reader in the first federal bracket does not keep 3.44 percent. They keep 3.44 percent minus provincial tax on the same interest. The current-year page is where that provincial rate is printed, for the province of residence on December 31, 2026. Using a registered account, when the interest is the kind of income the earlier section says is not reported annually, removes the row entirely. That is an account decision, not a higher GIC rate. The ladder and the savings-account comparison linked above are where the pre-tax rate is chosen. This table is what the federal brackets do to a rate you already have.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Do you report interest under $50 if the bank did not issue a T5?</h3>
    <p>Yes. The line 12100 page says you may not receive a T5 for amounts under $50, and that you must still report the income. The T5 guide tells the issuer they do not have to prepare a slip when the total for one recipient for the year is less than $50. Those are different duties.</p>
    <h3>Does a compound GIC wait until maturity to become income?</h3>
    <p>No. The line 12100 page says you report the interest earned during each complete investment year. Its example is a July 1, 2024 investment: interest to June 30, 2025 on the 2025 return, and interest from July 2025 to June 2026 on the 2026 return.</p>
    <h3>Is a joint GIC always split in half?</h3>
    <p>No. The line 12100 page says you generally report your share based on how much you contributed. Equal contributions support an equal split. The page does not impose one when the contributions were unequal.</p>
    <h3>Can you deduct interest on money borrowed to buy a GIC inside a TFSA?</h3>
    <p>No. The line 22100 page says you cannot deduct interest on money borrowed to contribute to a TFSA, an RRSP, or an FHSA. Interest borrowed to earn investment income in a non-registered account is the amount that page says you can usually claim, unless the investment can produce only capital gains.</p>
    <h3>Are the 2027 federal brackets on the current-year page?</h3>
    <p>No. That page prints the 2026 brackets in full. It does not publish 2027 federal brackets. This page does not estimate them.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${L121}">Canada Revenue Agency: Line 12100, Interest and other investment income</a>, reviewed December 4, 2026</li>
        <li><a href="${L221}">Canada Revenue Agency: Line 22100, Carrying charges, interest expenses and other expenses</a>, reviewed December 4, 2026</li>
        <li><a href="${R26}">Canada Revenue Agency: Current year tax rates and income brackets (2026)</a>, reviewed December 4, 2026</li>
        <li><a href="${T5G}">Canada Revenue Agency: T5 Guide, Return of Investment Income</a>, reviewed December 4, 2026</li>
        <li><a href="${S12}">Justice Laws: Income Tax Act, section 12</a>, current to 2026-11-12, reviewed December 4, 2026</li>
        <li><a href="${TFSA}">Canada Revenue Agency: What is a TFSA</a>, reviewed December 4, 2026</li>
        <li><a href="${RRSP}">Canada Revenue Agency: Registered Retirement Savings Plan (RRSP)</a>, reviewed December 4, 2026</li>
        <li><a href="${FHSA}">Canada Revenue Agency: First Home Savings Account (FHSA)</a>, reviewed December 4, 2026</li>
        <li><a href="${FHSAREP}">Canada Revenue Agency: Reporting FHSA activities on your income tax and benefit return</a>, reviewed December 4, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/gic-vs-hisa-canada/">GIC versus HISA</a></li>
        <li><a href="/blog/gic-ladder-canada/">How to build a GIC ladder</a></li>
        <li><a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs versus GICs</a></li>
        <li><a href="/blog/tax-efficient-investing/">Tax-efficient investing</a></li>
        <li><a href="/blog/return-of-capital-t3-t5-slips-canada/">Return of capital on T3 and T5 slips</a></li>
        <li><a href="/blog/tfsa-withdrawal-rules/">TFSA withdrawal rules</a></li>
        <li><a href="/blog/rrsp-deduction-limit-explained/">RRSP deduction limit</a></li>
        <li><a href="/blog/dividend-vs-growth-taxable-accounts-canada/">Dividends versus growth in a taxable account</a></li>
        <li><a href="/blog/foreign-property-t1135-canada/">Form T1135: reporting foreign property over $100,000</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The slip is one line. The bracket around it is the bill.</strong></p>
        <p>Deductions, credits, and where a GIC should sit are the rest of the return. The 2026 tax guide is that companion, $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/t5-slip-explained-canada/">T5 slip: every box and where it goes</a> &middot; <a href="/blog/how-bonds-work-canada/">How bonds work in Canada</a> &middot; <a href="/blog/strip-bonds-canada/">Strip bonds in Canada</a> &middot; <a href="/blog/treasury-bills-canada/">Treasury bills in Canada</a> &middot; <a href="/blog/real-return-bonds-canada/">Real return bonds in Canada</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const interestIncomeTaxCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'investment-tax',
  slug: 'interest-income-tax-canada',
  title: 'How Interest Income Is Taxed in Canada: GICs, HISAs, Bonds and T5s',
  excerpt:
    'Interest is fully taxed at your marginal rate. How line 12100, a missing T5 under $50, compound GIC anniversary reporting, and a TFSA, RRSP, or FHSA change the 2025 and 2026 picture.',
  content,
});
