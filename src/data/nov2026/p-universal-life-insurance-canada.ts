import { batchFooter, batchPost } from './types';

const D = '2026-12-13';
const HUB = '/category/insurance/life-insurance/';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/life.html';
const ASSURIS = 'https://assuris.ca/how-am-i-protected/';
const ITA = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-148.html';
const REG = 'https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-306.html';

const disclaimer = `General education, not insurance, tax or legal advice. The description of universal life, term life and whole life is the Financial Consumer Agency of Canada life-insurance page read December 13, 2026. Assuris limits are that organization's protection-by-benefit page, read the same day. The exempt-policy test is section 306 of the Income Tax Regulations, from the Justice Laws text retrieved December 13, 2026 (regulations current to 2026-11-12 on that text). Policy gains, policy loans, the death-payment exclusion and the deemed disposition when exempt status ends are section 148 of the Income Tax Act, consolidation current to 2026-11-29. A yearly-renewable versus level insurance-charge schedule is not published on those pages. The $2,400,000 death benefit, the $2,160,000 figure and the $70,000 cash value are an illustration of Assuris's published test. They are not a premium, not a cash value you will have, and not a projection. Have a life-licensed advisor show the guaranteed column, and a tax professional confirm exempt status and the adjusted cost basis, before you buy, borrow or cancel.`;

const content = `<div class="container">

    <div class="hook">
        Universal life is sold as insurance and as an investment account in the same contract. <span class="highlight">The insurance charge, the tax test and the insolvency limit are not the illustration's middle column.</span> The choice sits in the <a href="${HUB}">life insurance hub</a>, next to term and whole life, not in place of them.
    </div>

    <p>Universal life is permanent coverage with an investment account, as the <a href="${FCAC}">Financial Consumer Agency of Canada</a> describes it. The death benefit and cash value can rise or fall with the investments, and the premium can move within the policy or rise if returns fall. A death payment under an exempt policy is outside the <a href="${ITA}">Income Tax Act</a> disposition rule. If the insurer fails, <a href="${ASSURIS}">Assuris</a> protects the death benefit at $1,000,000 or 90%, whichever is higher.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The agency's page puts universal life with permanent insurance. Premiums are not fixed the way whole-life premiums are. They can be raised or lowered within the policy, and they can rise if investment returns fall.</li>
            <li>A yearly-renewable insurance charge versus a level insurance charge is not a schedule that page publishes. The contract names the charge. One insurer's rate card is not the Canadian rule.</li>
            <li><a href="${REG}">Section 306 of the Income Tax Regulations</a> defines an exempt policy by comparing the policy's accumulating fund with exemption-test policies. While that test is met, the death-payment exclusion in section 148 applies. If the policy stops being exempt, the Act deems a disposition.</li>
            <li>A policy loan, a surrender and a partial withdrawal can create income. The inclusion is proceeds of disposition minus the adjusted cost basis. The insurer calculates the basis. This page does not.</li>
            <li>Assuris covers a universal life death benefit and a universal life cash value on two different lines. An overflow account is a third line, accumulated value, with its own copy of the cash-value dollar test. None of the three insures an investment return.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the contract is</a></li>
            <li><a href="#charge">The insurance charge and the account</a></li>
            <li><a href="#exempt">The exempt-policy test</a></li>
            <li><a href="#disposition">Loans, withdrawals and surrenders</a></li>
            <li><a href="#assuris">If the insurer fails</a></li>
            <li><a href="#who">Who it suits</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is universal life insurance in Canada?</h2>
    <p>It is permanent life insurance that combines a death benefit with an investment account. The <a href="${FCAC}">Financial Consumer Agency of Canada</a> says the account is a way to build wealth for the beneficiaries, that it has a cash value, and that it allows withdrawals and loans. The death benefit and the cash value of the investment account may increase or decrease with the types of investments you hold and with the returns on those investments. You may choose how premiums are invested. You may increase or decrease premiums within the limits the policy specifies. Premiums could increase if returns on the investments you chose fall.</p>
    <p>That is a different contract from whole life, and the same page says so. Whole life is permanent coverage whose premiums will not change as you get older, often with a guaranteed minimum cash value, and with a way to reach additional funds during your lifetime. Term insurance pays only if you die inside a stated period, a fixed term or up to a stated age. Term has no cash value, so you cannot borrow against it and you receive nothing back if you cancel. Term premiums are generally less expensive than permanent premiums when you first buy, and they may increase if you renew. If you do not pay, the insurer may cancel the policy. The household question of which death benefit you need, and for how long, is the <a href="/blog/life-insurance-need-analysis-canada/">needs analysis</a>. Which of term or permanent matches that length is <a href="/blog/term-vs-whole-life-insurance-canada/">term versus whole life</a>. This page starts after those two answers, when the permanent choice on the table is the flexible one.</p>
    <p>A policy loan has a consumer warning on the same FCAC page, and it applies to permanent insurance generally. If you borrow against the cash value you must repay the loan. If you do not, the unpaid loan may reduce what the beneficiary receives and what you get back if you cancel. That is the contract arithmetic. The tax arithmetic is separate and is below. Collateral use of the policy, handing it to a lender as security, is also something the page says you may be able to do. Security for a bank loan is not the same event as a policy loan from the insurer.</p>
    <p>The investment account inside this contract is not a segregated fund unless the policy says it is. A segregated fund is its own insurance contract, with maturity and death percentages, a T3 slip when it is non-registered, and Assuris protection aimed at the guarantee. That product is <a href="/blog/segregated-funds-canada/">segregated funds</a>. Do not use this page's exempt-policy test to explain a fund's allocated income, and do not use a fund's guarantee label to explain this policy's cash value.</p>

    <h2 id="charge">How does the insurance charge differ from the investment account?</h2>
    <p>The agency does not publish a national price for either piece. It says the premium can move within the policy's limits, and that the premium could increase if investment returns fall. It does not split the insurance charge into a yearly renewable schedule and a level schedule, and it does not print a rate per thousand of coverage. A yearly-renewable charge versus a level charge is therefore not published on the page read for this article. The structure you were offered is the one in that policy's guaranteed column. Copying an age or a rate from another company's brochure would invent a figure this page will not carry.</p>
    <p>What you can still decide, without a borrowed rate card, is which risk the structure shifts onto you. If the insurance charge inside the policy rises as the insured gets older, a level deposit buys less net account value in later years, and a thin account can fail to cover the charge. If the charge is level for life, more of the early deposit is consumed by insurance and less is left to invest, which is the mirror image. Neither pattern is a fact the federal consumer page states as a dollar. Both are questions to put to the illustration: what is guaranteed, what happens to the account if the credited return is zero, and in what year the policy lapses if deposits stop. The illustration's middle column, the one that assumes a return, is not the answer to those questions.</p>
    <p>Whole life's version of the same problem is a premium that does not rise with age and a cash value the agency says will often have a guaranteed minimum. You give up the right to cut the deposit in a bad year. Term's version is cheaper at the start, on that page, and it ends. The permanent premium you did not spend can go to a TFSA or an RRSP, which do not lapse because an insurance charge was missed. That trade is the decision table below. It is not a contest this page can score with a sample premium, because no sample premium was published on the pages read today.</p>

    <h2 id="exempt">When does the investment growth stay inside an exempt policy?</h2>
    <p>Only while the policy meets the statutory test, and the test is an annual comparison, not a marketing label. <a href="${REG}">Section 306 of the Income Tax Regulations</a> defines an exempt policy, for that Part, as a life insurance policy other than an annuity contract, an LIA policy or a deposit administration fund policy, if four conditions hold. On a policy anniversary, the policy's accumulating fund, determined without regard to any policy loan, must not exceed the total of the accumulating funds of the exemption-test policies issued for it. The regulation also requires that this comparison be one a person could reasonably expect to keep meeting, and for a policy issued after 2016 that expectation is judged without counting later automatic adjustments whose job is to force the policy to stay exempt. The anniversary test and the expectation test must already have been met on the earlier anniversaries. A policy that passes on its first anniversary is deemed to have been exempt back to the day it was issued.</p>
    <p>The insurer is the party with the values that comparison needs. The regulation does not invite the policyholder to rebuild the exemption-test policy at the kitchen table, and this page does not supply the missing factors. Ask the insurer, in writing, whether the policy is exempt on the last anniversary and what happens if a large deposit would fail the next one. A sentence in a sales illustration that says "exempt" is not a substitute for that anniversary test. If the insurer cannot say which anniversary was last tested, you do not yet have an answer.</p>
    <p>Failing the test has a tax consequence the Act states directly. <a href="${ITA}">Subsection 148(2)</a> says that where a life insurance policy last acquired after December 1, 1982 ceases to be an exempt policy, otherwise than because the life insured has died or is totally and permanently disabled, the policyholder is deemed to dispose of the interest for proceeds equal to the accumulating fund and to reacquire the interest immediately after at that same cost. The gain, if the proceeds exceed the adjusted cost basis, is income. The reacquisition resets the cost. It does not erase the income inclusion. A policy that was never exempt does not "cease" to be one. Its annual reporting is a different subsection, and the Justice Laws page for that accrual rule was not retrieved as clean text on the day this article was written, so the accrual formula is not quoted here. The status to confirm is whether the contract is exempt. The event to fear is the anniversary on which it stops being so.</p>

    <h2 id="disposition">What tax applies to a policy loan, a withdrawal or a surrender?</h2>
    <p>The inclusion is the amount by which proceeds of disposition exceed the adjusted cost basis immediately before the disposition. <a href="${ITA}">Subsection 148(1)</a> puts that excess in the policyholder's income. There is no matching deduction when the proceeds fall short of the basis. The basis is a defined running total in the Act. The insurer keeps it. Do not reconstruct it from premiums you remember or from the cash value on a screen.</p>
    <p>A policy loan is inside that system. The <a href="${ITA}">Act's definition of disposition</a> includes a policy loan made after March 31, 1978. Proceeds of that loan are the lesser of two amounts: the loan itself, ignoring the part applied right away to pay a premium under the policy, and the amount by which the cash surrender value just before the loan exceeds policy loans already outstanding. A loan that stays inside the adjusted cost basis does not, by that comparison, produce an inclusion. A loan that does not stay inside it does. Repaying the loan can matter later, because the basis moves when you repay. Interest the insurer adds to a loan you do not pay is how a quiet balance becomes a disposition at surrender. The <a href="/blog/infinite-banking-canada/">infinite-banking critique</a> is about that pattern sold as a banking system. The tax rule does not change because the slide has a different name.</p>
    <p>A surrender, and the maturity of the policy, are dispositions too. A partial withdrawal is a disposition of part of the interest, and the Act prorates the adjusted cost basis across the part you disposed of. Cancelling the contract is the full version of the same idea. The FCAC warning that an unpaid loan reduces what you receive on cancellation is the cash result. The income inclusion is whatever of that cheque exceeds the basis that remained.</p>
    <p>Some events that feel like a disposition are defined not to be one. An assignment of the policy as security for a debt or a loan, other than a policy loan, is excluded. Pledging the contract to a bank is not, by itself, the taxable event. A lapse for unpaid premiums is also excluded, under the <a href="${ITA}">definition of disposition</a>, if the policy is reinstated not later than 60 days after the end of the calendar year of the lapse. Miss that window and the lapse is not given that exclusion. A payment because the life insured died, under an exempt policy that is not an annuity, is excluded from that definition. The <a href="${FCAC}">agency's consumer page</a> calls the death benefit a one-time tax-free payment. The statute's exclusion is the exempt-policy branch, not a blanket rule for every contract that has a death benefit. A policy that is not exempt can be deemed disposed of on death under the <a href="${ITA}">same section</a>, for a policy last acquired after December 1, 1982.</p>
    <p>Corporate ownership adds a capital-dividend file this page does not recalculate. The death benefit, the adjusted cost basis and the capital dividend account are <a href="/blog/corporate-owned-life-insurance-canada/">corporate-owned life insurance</a>. A personal universal-life policy does not become that tool because a holding company exists, and a corporate policy does not become a personal savings plan because the shareholder wants to borrow the cash value.</p>

    <h2 id="assuris">What does Assuris cover on a universal life policy?</h2>
    <p>Two benefits, and sometimes a third, each with its own ceiling. <a href="${ASSURIS}">Assuris</a> says the products that commonly pay a death benefit include term life, universal life and whole life, and that the policyholder retains up to $1,000,000 or 90% of the death benefit, whichever is higher. It says a cash value benefit, the amount you receive from the savings built into the policy or if you surrender, is offered by universal life and whole life, and that the policyholder retains up to $100,000 or 90% of that benefit, whichever is higher. An accumulated-value benefit, which the page says includes universal life overflow accounts, uses the same $100,000 or 90% test and is not the death benefit. The death-benefit line is in addition to cash value. It is not a second name for the investment account.</p>
    <div class="example-box">
        <p>Illustration of those two tests, with no policy loan and with numbers Assuris did not use. A death benefit of $2,400,000 is above the $1,000,000 branch, so the higher figure is 90% of the benefit. That is $2,160,000, and $2,160,000 is the protected death benefit in this illustration. A cash value of $70,000 is below $100,000, so the floor covers the full $70,000 cash value in this illustration. If the policy also has an overflow account, that balance is tested again under the accumulated-value line. It is not added to the $70,000 and then run through the death-benefit percentage. Assuris does not insure the return the illustration assumed.</p>
    </div>
    <p>Assuris pays when a member insurer fails. It is not a performance guarantee, and it is not the Canadian Investor Protection Fund that stands behind a dealer holding an ETF. The shopping error is buying a large universal-life account because it "is protected like a bank deposit." The protection is the benefit lines above, at an insolvency, for a member company. Confirm the insurer is a member before you treat the ceiling as relevant. A policy loan outstanding on the failure date changes the net benefit. This illustration assumed none, because the consumer page's dollar lines were applied here without a loan.</p>

    <h2 id="who">Who is universal life for, and who should buy term instead?</h2>
    <p class="did-you-know" data-info-gain>The decision table uses the agency's descriptions of term, whole life and universal life, plus the exempt-policy test and Assuris's separate death-benefit and cash-value lines, to sort a temporary income need from a lifelong need someone will actually fund.</p>
    <div class="table-wrapper">
        <table>
            <caption>When universal life matches the need, and when term plus a separate investment account does</caption>
            <thead>
                <tr><th>Situation</th><th>Universal life</th><th>Term, and invest the difference</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>The income need has an end date</td>
                    <td>A poor fit. The investment account does not change the length of the need. You can also cut or skip deposits only inside the policy's limits, and a missed insurance charge can put the contract at risk.</td>
                    <td>The agency says term pays if death falls inside the period, costs less at the start, and has no cash value to manage. The unspent premium can go to a TFSA or an RRSP, which do not lapse.</td>
                </tr>
                <tr>
                    <td>The need is lifelong and you will fund above the insurance charge</td>
                    <td>This is the case the contract is built for, if the insurer keeps it exempt and you can pay in a year when returns are poor. Whole life is the other permanent contract, with a premium that does not rise with age.</td>
                    <td>Term ends. Money invested beside it does not buy a death benefit after the term. A lifelong dependant or a permanent estate need is the <a href="/blog/term-vs-whole-life-insurance-canada/">permanent-insurance question</a>.</td>
                </tr>
                <tr>
                    <td>You want flexible deposits</td>
                    <td>The agency says premiums may move within the policy, and may have to rise if returns fall. Flexibility includes the risk that the minimum rises.</td>
                    <td>You choose the investment deposit directly. Skipping a year does not cancel a death benefit you bought separately, as long as the term premium itself is paid.</td>
                </tr>
                <tr>
                    <td>You expect to borrow</td>
                    <td>A policy loan is a disposition. The inclusion is the excess of the proceeds over the adjusted cost basis. An unpaid loan can also shrink the death benefit.</td>
                    <td>A bank loan against a portfolio is not a policy loan. Interest deductibility depends on the use of the money, which is a tax question of its own.</td>
                </tr>
                <tr>
                    <td>The insurer or the dealer fails</td>
                    <td>Assuris, on the death benefit and on the cash value, at the ceilings above. An overflow account is the accumulated-value line.</td>
                    <td>Term's death benefit is the same Assuris death-benefit line. The separate investment account is not an insurance benefit. Dealer failure is a different compensation scheme.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>Name a beneficiary on purpose. The agency says a revocable beneficiary can be changed without notice, and an irrevocable beneficiary must consent in writing. In Quebec, naming a spouse is presumed irrevocable unless you specify otherwise. The Code article behind that presumption, and the creditor class that is not the same as Ontario's, are quoted in the <a href="/blog/segregated-funds-canada/">segregated-fund article</a> because they are insurance-contract rules, not a special feature of universal life. Naming the estate puts the death benefit into the will, where creditors of the estate can claim it. The agency says that directly. If you name no one, the insurer's default is the estate.</p>
    <div class="warning-box">
        <strong>What the illustration is allowed to hide:</strong>
        <p>A return that was assumed, not guaranteed. An insurance charge that is yearly renewable while the picture shows a level deposit. A policy that is called exempt without an anniversary test. A loan described as tax-free without the adjusted cost basis. A death benefit drawn as if Assuris insured every dollar above its ceiling. A comparison that never shows term plus the TFSA the premium difference could have funded. Any one of those is a reason to stop and ask for the page that was left out.</p>
    </div>
    <ol class="checklist">
        <li>Write down the death benefit you need, and the year the need ends. If it ends, price term before you price this contract.</li>
        <li>Ask whether the insurance charge is level or rises with age, and for the guaranteed column if deposits stay at the minimum and the credited return is zero.</li>
        <li>Ask the insurer whether the policy is exempt on the last anniversary, and what deposit would fail the next one.</li>
        <li>Before any loan or withdrawal, ask for the adjusted cost basis and the proceeds the Act would use. Do not estimate either from the cash value.</li>
        <li>Confirm the insurer's Assuris membership, and which of the death benefit, the cash value and any overflow account you are actually counting.</li>
        <li>Name the beneficiary, and say whether the designation is revocable. In Quebec, read the spouse presumption before you assume you can change it later.</li>
    </ol>
    <p>A life-licensed advisor should walk the guaranteed column. A tax professional should confirm the basis before a loan or a cancellation. The corporate version is a different owner and a different tax file. Buying coverage you do not need, in any of these forms, is <a href="/blog/insurance-shopping-without-over-insuring-canada/">shopping without over-insuring</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is universal life the same as whole life?</h3>
    <p>No. The federal consumer page treats both as permanent insurance with cash value. Whole life's premiums will not change as you get older, and the policy will often have a guaranteed minimum cash value. Universal life's death benefit and cash value move with the investments, and the premium can change within the policy, including upward if returns fall.</p>
    <h3>Is the growth tax-free?</h3>
    <p>Not as a blanket rule. <a href="${REG}">Section 306</a> defines an exempt policy by an anniversary test against exemption-test policies. A death payment under an exempt policy that is not an annuity is excluded from the definition of disposition. If a policy last acquired after December 1, 1982 stops being exempt, <a href="${ITA}">the Act</a> deems a disposition at the accumulating fund. The insurer, not a blog, knows whether the last anniversary passed.</p>
    <h3>Are policy loans tax-free?</h3>
    <p>A policy loan made after March 31, 1978 is a disposition under <a href="${ITA}">section 148</a>. It is included in income to the extent the proceeds exceed the adjusted cost basis. Proceeds are the lesser of the loan, ignoring any part paid straight back as a premium, and the room between the cash surrender value and loans already outstanding. "Tax-free" without the basis is a guess.</p>
    <h3>What if only part of the cash value is withdrawn?</h3>
    <p>A partial surrender is still a disposition. The Act prorates the adjusted cost basis to the part you gave up, and subsection 148(1) includes the excess of the proceeds over that prorated basis. The insurer's slip is the figure. Cancelling later is a second disposition of whatever basis remains.</p>
    <h3>Does Assuris cover the whole death benefit?</h3>
    <p><a href="${ASSURIS}">Assuris</a> covers up to $1,000,000 or 90% of the death benefit, whichever is higher, and on that page a cash value is a separate line at $100,000 or 90%. An overflow account is accumulated value, tested on that second pattern rather than piled onto the death benefit. The illustration on this page is an example of those tests, not a quote.</p>
    <h3>Should universal life replace term?</h3>
    <p>Buy it when the death benefit has to exist for life and you will fund the account after the insurance charge, including in a year the investments do not cooperate. Buy term when the need ends. The agency says term is generally less expensive at the start and has no cash value. The premium you do not spend on a permanent contract can be invested in your own name.</p>
    <h3>Is a yearly renewable charge worse than a level charge?</h3>
    <p>No national ranking is published on the pages read here. A rising charge pushes more of the cost into later years. A level charge takes more at the beginning. The guaranteed column of the policy you were offered is the comparison. Another insurer's ages and rates are not.</p>
    <h3>What happens if the policy is pledged to a lender?</h3>
    <p>An assignment that only secures a debt or a loan, other than a policy loan, is excluded from the definition of disposition. The pledge itself is not the taxable event. A later policy loan, surrender or lapse still can be. The lender's claim also reduces what the beneficiary receives if the debt is unpaid at death. Read the assignment before you treat the death benefit as intact.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC}">Financial Consumer Agency of Canada: Life insurance</a>, reviewed December 13, 2026</li>
        <li><a href="${ASSURIS}">Assuris: How am I protected, protection by benefit</a>, reviewed December 13, 2026</li>
        <li><a href="${REG}">Justice Laws: Income Tax Regulations, section 306, exempt policy</a>, reviewed December 13, 2026</li>
        <li><a href="${ITA}">Justice Laws: Income Tax Act, section 148</a>, reviewed December 13, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/term-vs-whole-life-insurance-canada/">Term versus whole life</a> — which needs expire, and which permanent contracts are left when they do not.</li>
        <li><a href="/blog/life-insurance-need-analysis-canada/">How much life insurance you need</a> — the face amount, before the contract type.</li>
        <li><a href="/blog/corporate-owned-life-insurance-canada/">Corporate-owned life insurance</a> — the capital dividend account, when the company is the owner.</li>
        <li><a href="/blog/infinite-banking-canada/">Infinite banking</a> — policy loans sold as a system, and the basis the diagram skips.</li>
        <li><a href="/blog/segregated-funds-canada/">Segregated funds</a> — a different insurance contract, with a maturity guarantee and a T3 slip.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The guaranteed column is the policy. The illustration's middle column is a story.</strong></p>
        <p>The Canadian Insurance Guide covers the household stack, including when permanent insurance has a job and when term is the contract. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/joint-vs-individual-life-insurance-canada/">Joint vs individual life insurance: first-to-die, last-to-die, or two policies</a> &middot; <a href="/blog/term-vs-whole-life-insurance-canada/">Term versus whole life</a> &middot; <a href="/blog/life-insurance-need-analysis-canada/">How much life insurance you need</a></p>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const universalLifeInsuranceCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'life-insurance',
  slug: 'universal-life-insurance-canada',
  title: 'Universal Life Insurance in Canada: How It Works and When It Makes Sense',
  excerpt:
    'Universal life joins a death benefit to an investment account. How the exempt-policy test, policy loans and Assuris limits actually work, and when term is the clearer contract.',
  content,
});
