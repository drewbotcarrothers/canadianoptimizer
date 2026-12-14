import { batchFooter, batchPost } from './types';

const D = '2026-12-14';
const HUB = '/category/insurance/life-insurance/';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/life.html';
const AMF = 'https://lautorite.qc.ca/grand-public/glossaire-financier';
const F301 = 'https://manuels.lautorite.qc.ca/DATA/MANUEL/Addenda-F-301.pdf';
const CRA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/amounts-that-taxed.html';
const IT87 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it87r2/archived-policyholders-income-life-insurance-policies.html';
const DEEM = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died/prepare-returns/report-income/capital-gains.html';
const ASSURIS = 'https://assuris.ca/how-am-i-protected/';
const TERM = 'https://assuris.ca/how-am-i-protected/assuris-protection/life-insurance/individual/term-life/';

const disclaimer = `General education, not insurance, tax or legal advice. Joint first-to-die and single term insurance are described from the Financial Consumer Agency of Canada life-insurance page read December 14, 2026. First-death and last-death definitions are the Autorité des marchés financiers financial glossary, read the same day. The two premium patterns after a first death on a last-to-die contract are the AMF life-licence manual addendum, first edition 2007, update December 2012, also retrieved December 14, 2026. That manual is not a 2026 product list. The filing treatment of a death payment is the CRA page on amounts that are not reported, plus archived Interpretation Bulletin IT-87R2. The Justice Laws consolidation of section 148 of the Income Tax Act returned HTTP 403 on December 14, 2026, so this page does not quote the current Act. Deemed disposition and the spousal deferral are the CRA page on capital gains when someone has died. Assuris limits and the two term-life examples are Assuris's own pages, read December 14, 2026. No premium is printed here because none of those pages printed one. Have a life-licensed advisor show the contract, and a tax professional confirm the rollover, before you buy, cancel, or name an estate.`;

const content = `<div class="container">

    <div class="hook">
        A couple is often handed one life policy with two lives on it. <span class="highlight">That contract pays on a schedule two separate policies do not.</span> The comparison belongs in the <a href="${HUB}">life insurance hub</a>, after the face amount and after you know whether the need expires.
    </div>

    <p>A joint first-to-die policy pays when the first of at least two people dies. The <a href="${FCAC}">federal term version</a> gives both partners the same coverage, and the survivor must apply again. The <a href="${AMF}">Quebec glossary's</a> last-to-die form pays only at the last death. Two individual policies can differ in amount and each continues. The <a href="${CRA}">CRA</a> says most life-insurance amounts received after a death are not reported as income.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The AMF glossary defines both shapes: cover on at least two people, payment at the first death, or payment at the last death. The federal consumer page works the first-death idea only as term insurance for a couple, with the same coverage on both partners.</li>
            <li>After a first-to-die term claim, the survivor needs a new policy to stay insured. A right to split the joint contract, or to convert it without new underwriting, is not printed on that page or in the glossary.</li>
            <li>The 2012 AMF course addendum says some last-to-die contracts stop the premium at the first death and some keep charging until the last death. The benefit still waits for the second death. That split is a contract term, not a national rule the glossary repeats.</li>
            <li>Capital property is deemed sold just before death. A transfer to a spouse or common-law partner can defer the gain until that person sells or is deemed to sell. A last-to-die payment is timed to the second death. The CRA page does not mention the insurance product.</li>
            <li>If a member insurer fails, <a href="${ASSURIS}">Assuris</a> protects a death benefit at $1,000,000 or 90 percent, whichever is higher. The protection page does not print a joint-life example.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#first">First-to-die</a></li>
            <li><a href="#last">Last-to-die</a></li>
            <li><a href="#two">Two individual policies</a></li>
            <li><a href="#after">After the first death or a separation</a></li>
            <li><a href="#tax">Tax on the death benefit</a></li>
            <li><a href="#assuris">If the insurer fails</a></li>
            <li><a href="#table">Which contract fits</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="first">What is joint first-to-die life insurance in Canada?</h2>
    <p>It is one life insurance contract on at least two people that pays the insured amount when the first of them dies. That is the <a href="${AMF}">Autorité des marchés financiers</a> glossary entry for insurance payable on the first death. The glossary does not limit the definition to married couples, to term insurance, or to a particular face amount. It also does not say the premium is shared, that both insured people must sign the cheque, or who is billed. Those pages do not print a further rule.</p>
    <p>The <a href="${FCAC}">federal consumer page</a> describes a narrower product, and it places the description under term insurance for couples. Joint first-to-die term insurance pays a death benefit when the first partner dies. Both are insured under the same policy and receive the same coverage. If your partner dies, you need to apply for a new policy to continue coverage. The page says this type is usually less expensive than two identical single policies, and that it is less flexible if you separate or divorce. "Usually less expensive" is the agency's comparison. It is not a premium, and it is not a promise that every quote will come out that way. No dollar premium for any age appears on the page.</p>
    <p>Same coverage is the part people skip. The term version the agency describes does not let one partner buy a larger amount than the other inside that one contract. If the incomes differ, or if only one of you has a dependant from an earlier relationship, equal cover is a design choice, not a requirement of the glossary's wider definition. The agency's sentence is about the term product it is describing. The glossary's "at least two people" sentence does not repeat "the same coverage." Read the specimen. Do not treat the federal sentence as a rule for every contract a carrier calls joint.</p>
    <p>Term itself, on that same page, pays only if death falls inside the period. The period is a fixed term or coverage to a stated age. When the period ends, the beneficiaries receive nothing. Term has no cash value, so there is nothing to borrow and nothing returned on cancellation. Premiums are generally lower than permanent premiums at the start, and they may rise on renewal. If the premium is not paid, the insurer may cancel. Permanent coverage lasts for life while the policy stays in effect, and it usually builds a cash value you can receive if you cancel, for less than the premiums paid toward the insurance cost. Whole life's premiums do not change as you get older. Universal life adds an investment account whose value can rise or fall. None of those permanent paragraphs is where the agency puts the joint-versus-single comparison. A carrier may still offer a permanent contract on two lives. That offer is the carrier's form. It is not a product list the consumer page printed.</p>
    <p>Before either shape, the agency says to look at coverage you may already have through an employer, and at any policy you bought on your own. The page does not say whether that employer cover ends when the job ends. The comparison of a booklet to a personal contract is <a href="/blog/group-life-insurance-vs-personal-canada/">group versus personal life insurance</a>. The dollar amount, and the year the need ends, are the <a href="/blog/life-insurance-need-analysis-canada/">needs analysis</a>. Joint versus two policies is the question you ask after those two answers, not instead of them.</p>

    <h2 id="last">What is joint last-to-die life insurance, and why do estate plans use it?</h2>
    <p>It pays when the last insured person dies, not when the first one does. The <a href="${AMF}">same glossary</a> calls it insurance payable on the last death: life insurance that covers at least two people and under which the insured amount is paid on the death of the last insured person. The federal consumer page read the same day does not define this contract and does not use the words last-to-die. Treat the glossary as the regulator's definition. Do not fill the silence on the federal page with a carrier's brochure.</p>
    <p>What happens to the premium after the first death is not in the glossary. It is in the AMF life-licence manual addendum, first edition 2007, updated December 2012, retrieved as <a href="${F301}">Addenda du manuel F-301</a>. The addendum also calls the form a two-head, second-death policy. It describes two patterns. On some last-death coverages, once the first insured person has died, life insurance premiums no longer have to be paid. The cost ends at the first death even though the benefit is paid only later. On others, premiums continue after the first death. The cost does not end. The addendum presents the form as worth considering for a couple who want to leave an amount for their descendants. It does not say every estate should buy it, and it does not print a premium. A course text updated in 2012 is not a 2026 rate card. Ask the illustration which of the two premium patterns is the one in front of you. If the illustration will not say, you do not yet know what the survivor has to keep paying.</p>
    <p>The tax timing that makes the second death matter is a different statute, and it is not an insurance rule. The <a href="${DEEM}">CRA page on capital gains when someone has died</a> says that on death a person is considered to have sold all their property just before death, even though there is no actual sale. That deemed disposition can produce a capital gain or a capital loss, unless the property is transferred to a spouse or common-law partner or a specific exception applies. Property transferred to a surviving spouse or common-law partner who is resident in Canada at the death, or to a certain trust, may produce no gain or loss on the final return. For that deferral, the property must be locked in for the spouse or partner no later than 36 months after the date of death. The gain or loss is postponed until the spouse or partner sells the property or is deemed to sell it. A transfer to other beneficiaries is a disposition immediately before death at fair market value, reported on Schedule 3 of the final return.</p>
    <p>Put the two pages side by side and the planning use is visible, without pretending either page mentions the other. If the rollover applies at the first death, the capital gain on that property waits. The last-to-die benefit also waits. The cheque, if the contract pays it, arrives in the same chapter of the family's life as the deferred gain. The CRA page never says to buy insurance, and the glossary never mentions capital gains. Cash for a tax bill is one reason people look at the product the course text describes. It is not a deduction, and it is not a ruling that the benefit must be used for the tax. Registered accounts are a separate death file. What happens to an RRSP or a RRIF, including a rollover to a spouse, is <a href="/blog/rrsp-at-death-canada/">the RRSP-at-death guide</a>. A last-to-die policy does not change that guide. The will, the powers of attorney, and the fact that a beneficiary designation is not a will, are <a href="/blog/estate-planning-wills-poa/">estate planning</a>.</p>
    <p>A cottage, a rental, or shares that will not be sold earlier are the assets the deemed-disposition page is about. Whether any of that capital has to be insured for life, rather than for a term that ends, is <a href="/blog/term-vs-whole-life-insurance-canada/">term versus whole life</a>. A corporation that owns the policy, and the capital dividend account that can turn a death benefit into a tax-free capital dividend, are <a href="/blog/corporate-owned-life-insurance-canada/">corporate-owned life insurance</a>. A personal joint contract does not become that tool because a holding company exists. This page does not recalculate a capital dividend.</p>

    <h2 id="two">When do two individual policies beat one joint policy?</h2>
    <p>They win when the two people need different amounts, or when each survivor should keep cover without a new application. The <a href="${FCAC}">consumer page</a> calls the alternative single term insurance. Each partner has their own policy and their own coverage amount. It is usually more expensive than a joint first-to-die policy. Because each person has their own policy, it is relatively easy to change the beneficiary if you separate or divorce. That is the whole of the agency's comparison. It does not rank insurers, and it does not say a joint policy is the wrong product for a couple with equal incomes and a debt that dies with the first death.</p>
    <p>Write the need twice, once for each person, before you compare the quotes. The <a href="/blog/life-insurance-need-analysis-canada/">needs analysis</a> is an expense gap, not a multiple of salary, and it already says to insure both adults when either absence breaks the household. A stay-at-home parent's childcare cost is a real gap. A joint first-to-die term contract that forces the same face amount on both lives will either over-insure the smaller gap or under-insure the larger one. Two policies can match the two gaps. The agency's "same coverage" sentence is why.</p>
    <p>Two policies also survive a first death as contracts, not as a task. The survivor's own policy is still in force if the premium is paid. The person who died had a policy that pays its own beneficiary. Nothing on the federal page says the survivor must reapply to keep the policy that was always theirs. The joint term version says the opposite: apply again if you want coverage to continue. Insurability at that later age is not a figure this page has. The agency does not print the chance of being declined. The point of owning the second contract now is that you do not have to ask.</p>
    <p>Price is the honest argument the other way, and it is only the argument the agency stated. Joint first-to-die term is usually less expensive than two identical single policies. Identical is the word that matters. If the two single policies are not the same amount, the same term, and the same health class, you are not testing the sentence. Ask for both structures in writing, on those matched terms, and then ask again with the amounts the needs analysis actually produced. A cheaper joint quote on a smaller combined promise is not the comparison. No sample premium is printed on the pages read for this article, so this page will not invent one. <a href="/blog/term-life-insurance-cost-by-age-canada/">What age does to a term premium</a> is a separate guide, and it does not publish a national rate card either.</p>
    <p>Permanent insurance on one life, or on two, is still the question of whether the need ends. Universal life's investment account, the exempt test, and a policy loan are <a href="/blog/universal-life-insurance-canada/">universal life</a>. Do not buy that contract in joint form to settle a temporary income gap. Buying a face amount you do not need, in any of these shapes, is <a href="/blog/insurance-shopping-without-over-insuring-canada/">shopping without over-insuring</a>.</p>

    <h2 id="after">What happens after the first death, a separation, or a divorce?</h2>
    <p>On the term product the federal page describes, the joint contract has done its job when the first partner dies, and the survivor applies for a new policy if coverage should continue. The page does not describe a guaranteed right to convert that joint term policy, a right to split it into two policies, or a period of automatic cover while the survivor applies. A conversion privilege, a survivor purchase option, or a separation option may sit in a specimen. Those are contract terms. Stating one insurer's option as the Canadian rule would invent a term the consumer page did not print. If the contract is silent, the published description is the one above: apply again.</p>
    <p>On a last-to-die contract the glossary still pays only at the last death, so the first death is not the claim that ends the cover. The 2012 addendum is the only page among those read today that says what can happen to the premium. Some contracts stop the premium. Some keep charging the survivor, or whoever the owner is, until the second death. Which one you hold is a line in the contract, not a fact you can look up by the product's nickname. A survivor who planned on a paid-up policy and instead receives a premium notice has a contract that followed the second pattern. Read it before the first death, when both people can still change the design.</p>
    <p>Separation is where the federal page says the joint term contract is less flexible, and where single policies make a beneficiary change relatively easy. The page does not say a divorce judgment rewrites the owner, the beneficiary, or the premium. It does not say the insurer must split the policy because a court file exists. Beneficiary rules that do appear on the page apply to life insurance generally, not only to joint cover. A revocable beneficiary can be changed without notice. An irrevocable beneficiary must consent in writing. In Quebec, a spouse named as beneficiary is presumed irrevocable unless you specify otherwise. Naming the estate puts the death benefit into the estate, where it follows the will and where creditors may claim it. If you name no one, the insurer's default is the estate. Those sentences are the agency's. The longer walk-through of revocable versus irrevocable designations, and of a minor beneficiary, is already on the <a href="/blog/universal-life-insurance-canada/">universal life page</a>, because the rules are not special to that product. This page does not paste them again.</p>
    <p>Who may change the beneficiary on a joint contract when the two owners disagree is not settled by the glossary or by the federal couple section. Ownership can be joint, or one person can own a contract that insures two lives. The pages read today do not print a tie-break. Ask the application, before anyone is ill or anyone has moved out, who can change the beneficiary, who can cancel, and who receives the cash value if the contract has one. A last-to-die policy with cash value is a permanent contract. The federal page says permanent insurance usually builds cash value, and that an unpaid loan can reduce what the beneficiary receives. It does not say a joint last-to-die policy always has cash value. Term, including joint term, has none.</p>

    <h2 id="tax">Are life insurance death benefits taxable in Canada?</h2>
    <p>Most amounts received from a life insurance policy after someone has died are not reported as income. That is the <a href="${CRA}">CRA list of amounts that are not reported or taxed</a>. The same page says income later earned on that money is taxable. Interest on the proceeds, once you invest them, goes on the return. The <a href="${FCAC}">federal consumer page</a> calls the death benefit a one-time tax-free payment. The two sentences are the same idea at two levels of precision. "Most" is the CRA's word. It is not "every payment a life insurance company ever makes."</p>
    <p>The older detailed condition is archived, and it should be read as archived. <a href="${IT87}">Interpretation Bulletin IT-87R2</a> says a payment resulting from the death of the person insured, under a life insurance policy other than an annuity, is not a disposition if the policy was last acquired before December 2, 1982, or if it is an exempt policy. Because it is not a disposition, the bulletin says the payment is received tax-free. The bulletin is an archived CRA publication. The Justice Laws page for section 148 of the Income Tax Act refused a direct request on the day this article was written, so the current subsection is not quoted here. A surrender, a policy loan, or a policy that is not exempt can still create income. How the exempt test and a policy loan work is the <a href="/blog/universal-life-insurance-canada/">universal life guide</a>, which cites the Act. Do not use this page's death-benefit sentence to call a loan tax-free.</p>
    <p>A death benefit paid to a named beneficiary is still the insurance payment the CRA is describing. A death benefit paid to the estate is the same payment, and it can then be used to pay the estate's debts, which is the consumer warning about creditors. Neither sentence turns the proceeds into a capital gain. The capital gain, if there is one, comes from the deemed sale of the property, on the page cited above, not from the insurance cheque. Keeping those two amounts apart is the whole of the tax section. A corporate beneficiary and a capital dividend are the other file, linked above, and they are not a second personal exemption you can claim because the policy was joint.</p>

    <h2 id="assuris">What does Assuris cover on a joint life policy?</h2>
    <p><a href="${ASSURIS}">Assuris</a> protects you automatically if you are a Canadian citizen or resident and you bought the policy from a member life and health insurer. Protection applies to individual and group products the member issued. For a death benefit, the policyholder retains up to $1,000,000 or 90 percent of the benefit, whichever is higher. The page names term life, universal life, and whole life as the common products that pay a death benefit. It does not name joint life, first-to-die, or last-to-die, and it does not print a second ceiling because two lives are insured. This page will not invent one. Confirm the insurer is a member, and ask Assuris or the liquidator, if it ever mattered, how a two-life contract is counted. The consumer page's guarantee is the death benefit you were promised, up to that test, at an insolvency. It is not a guarantee that the premium stays cheap, and it is not deposit insurance.</p>
    <p>The <a href="${TERM}">term-life protection page</a> applies that test to two published examples, and it calls a term policy a death benefit for this purpose. A death benefit of $750,000 is under $1,000,000, so the protected amount in the example is the full $750,000. A death benefit of $1,500,000 is over $1,000,000, so the protected amount is 90 percent of the benefit. The page prints that result as $1,350,000. Those are Assuris's examples of one death benefit each. They are not a quote, not a joint-policy ruling, and not a suggestion that a household should buy either face amount. A cash value, on the main protection page, is a separate line at $100,000 or 90 percent, whichever is higher, for products that have one. Term does not. A last-to-die whole life or universal life contract might. The cash-value line is not added on top of the death benefit and then run through the death-benefit percentage again.</p>

    <h2 id="table">Which contract matches the need: one policy, two policies, first-to-die, or last-to-die?</h2>
    <p class="did-you-know" data-info-gain>The decision table lines up one individual policy, two individual policies, joint first-to-die, and joint last-to-die on when the benefit is paid, what continues after the first death, and the use the federal consumer page, the AMF glossary, and the 2012 course addendum actually describe. Cells the pages do not settle say so.</p>
    <div class="table-wrapper">
        <table>
            <caption>One policy, two policies, first-to-die, and last-to-die, from the pages read for this article</caption>
            <thead>
                <tr>
                    <th>Contract</th>
                    <th>When it pays</th>
                    <th>After the first death</th>
                    <th>If you separate</th>
                    <th>The use those pages support</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>One individual policy</td>
                    <td>On that person's death, if the policy is in force. Term pays only inside the period. Permanent pays whenever death occurs while the policy is in effect.</td>
                    <td>There is no second life on the contract. The other person is uninsured unless they have their own policy.</td>
                    <td>A revocable beneficiary can be changed without notice. An irrevocable beneficiary must consent. The federal page does not say a divorce order does this for you.</td>
                    <td>The death benefit the agency lists: replace income, provide for children or dependants, funeral costs, debts, a charitable gift, or a payment to the estate or a trust.</td>
                </tr>
                <tr>
                    <td>Two individual policies</td>
                    <td>Each policy pays on its own life. The amounts can differ. The agency calls this single term insurance when the product is term.</td>
                    <td>The survivor's own policy continues if its premium is paid. No new application is required by the page's description.</td>
                    <td>Relatively easy to change the beneficiary, because each person has their own policy. That is the agency's sentence.</td>
                    <td>Two different gaps, or a survivor who should not have to reapply. Usually more expensive than joint first-to-die term when the two single policies are identical.</td>
                </tr>
                <tr>
                    <td>Joint first-to-die</td>
                    <td>The glossary: the insured amount is paid at the first death, on a contract that covers at least two people. The federal term version: both partners, same coverage, payment when the first partner dies.</td>
                    <td>On that term version, coverage for the survivor does not continue. The survivor applies for a new policy. A conversion or split right is not published on the page.</td>
                    <td>Less flexible than two policies if you separate or divorce. The page does not describe a statutory split.</td>
                    <td>A shared need that ends at the first death, at a price the agency says is usually lower than two identical single term policies. Not a way to give two people two different amounts inside the term product the agency describes.</td>
                </tr>
                <tr>
                    <td>Joint last-to-die</td>
                    <td>The glossary: the insured amount is paid at the death of the last insured person. Nothing is paid at the first death.</td>
                    <td>Cover continues until the last death. The 2012 addendum: some contracts stop the premium at the first death, and some keep charging. The glossary does not repeat that split.</td>
                    <td>Not described on the glossary or the federal page. Ownership and the beneficiary designation control what can be changed. Not published as a general right to unwind the contract.</td>
                    <td>The addendum's example of leaving an amount for descendants. The CRA rollover explains why a capital gain can be deferred until the second death. The CRA page does not instruct you to buy the policy.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>Use the table as a filter, then get two written quotes only for the row you did not eliminate. If the need ends when a debt ends, price term, joint or single, and do not price a last-to-die permanent contract for that debt. If the need is cash at the second death, a first-to-die term policy pays too soon and then ends. If the two gaps differ, the federal "same coverage" sentence is a reason to look at two policies even when the joint quote is lower. <a href="/blog/online-vs-broker-life-insurance-canada/">Buying online or through a broker</a> does not change which row you are in. Both channels still have to show you the same contract.</p>
    <ol class="checklist">
        <li>Write each person's gap, and the year it ends, before you ask for a joint quote.</li>
        <li>If you price joint first-to-die term, ask for two identical single policies on the same term and the same amounts, because that is the comparison the agency described.</li>
        <li>Ask what the survivor must do, and pay, after the first death. "Apply again" and "premiums stop" are different answers.</li>
        <li>Ask who can change the beneficiary and who can cancel, in writing, before a separation makes that question urgent.</li>
        <li>If the purpose is a tax bill at the second death, have the rollover confirmed. The insurance glossary does not confirm it.</li>
        <li>Confirm the insurer's Assuris membership. Do not add a second protection ceiling the protection page did not print.</li>
    </ol>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is joint life insurance always cheaper than two policies?</h3>
    <p>No. The federal consumer page says joint first-to-die term is usually less expensive than two identical single policies, and that single policies are usually more expensive than that joint form. Identical is part of the sentence. Different amounts, a last-to-die permanent contract, or a quote that is not the same term are not the comparison the page made. No premium was printed on the pages read for this article.</p>
    <h3>Does one joint policy pay both people?</h3>
    <p>No. First-to-die pays once, at the first death. Last-to-die pays once, at the last death. The glossary's insured amount is a single payment on that schedule, not two cheques. Two individual policies can pay on two deaths because they are two contracts.</p>
    <h3>Does the survivor stay insured after a first-to-die claim?</h3>
    <p>Not on the term product the federal page describes. That page says you need to apply for a new policy to continue coverage. A last-to-die contract is still in force until the last death, subject to the premium pattern in the contract. A survivor option that skips underwriting is not published as a general rule.</p>
    <h3>Can we divide a joint policy if we divorce?</h3>
    <p>No general right is printed on the federal couple section or in the AMF glossary. The federal page says the joint term form is less flexible if you separate or divorce, and that separate policies make a beneficiary change relatively easy. Any split, conversion, or settlement option is a term of that contract or of a court order. It is not a feature this page can promise.</p>
    <h3>Is the death benefit taxable?</h3>
    <p>The CRA says most amounts received from a life insurance policy after a death are not reported as income, and that later interest on that money is taxable. The federal consumer page calls the death benefit a one-time tax-free payment. Archived Interpretation Bulletin IT-87R2 ties the tax-free result to a death payment that is not a disposition, for an exempt policy or a policy last acquired before December 2, 1982. The current Act was not re-quoted here.</p>
    <h3>Does Assuris cover the whole death benefit on a joint policy?</h3>
    <p>Assuris says the policyholder retains up to $1,000,000 or 90 percent of the death benefit, whichever is higher. Its term-life page shows a $750,000 benefit kept in full and a $1,500,000 benefit kept at $1,350,000. The protection page does not print a joint-life example, so a second ceiling for the second life is not stated here.</p>
    <h3>Does last-to-die pay the tax on an RRSP?</h3>
    <p>No. An RRSP or RRIF at death follows its own rules, which are the RRSP-at-death guide. Last-to-die pays the insurance amount when the last insured person dies. A spousal rollover of capital property can defer a capital gain until the survivor's death. Those are three different systems. None of them says the insurance cheque is tax-free because it was used to pay a tax bill. The cheque's own tax treatment is the death-benefit rule above.</p>
    <h3>Should business partners use the same contract as spouses?</h3>
    <p>The glossary covers at least two people, so it is not limited to spouses. The federal couple section is about partners in a household, and it tells you to look at employer coverage first. A buy-sell funded by insurance is a corporate and a legal document, not a glossary entry. Who owns the policy has to match the agreement. That design is the corporate-owned life insurance guide, not this comparison.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC}">Financial Consumer Agency of Canada: Life insurance</a>, reviewed December 14, 2026</li>
        <li><a href="${AMF}">Autorité des marchés financiers: Glossaire financier, assurance payable au premier décès and assurance payable au dernier décès</a>, reviewed December 14, 2026</li>
        <li><a href="${F301}">Autorité des marchés financiers: Addenda du manuel F-301 (first edition 2007, update December 2012), last-death premium patterns</a>, reviewed December 14, 2026</li>
        <li><a href="${CRA}">Canada Revenue Agency: Amounts that are not reported or taxed</a>, reviewed December 14, 2026</li>
        <li><a href="${IT87}">Canada Revenue Agency: archived Interpretation Bulletin IT-87R2, Policyholders' Income from Life Insurance Policies</a>, reviewed December 14, 2026</li>
        <li><a href="${DEEM}">Canada Revenue Agency: Taxable capital gains on property, investments, and belongings</a>, reviewed December 14, 2026. The earlier URL, deemed-disposition-property.html, redirected here the same day.</li>
        <li><a href="${ASSURIS}">Assuris: How am I protected</a>, reviewed December 14, 2026</li>
        <li><a href="${TERM}">Assuris: Term life protection, including the published $750,000 and $1,500,000 examples</a>, reviewed December 14, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/life-insurance-need-analysis-canada/">How much life insurance you need</a> — the two gaps, before joint or single is even a question.</li>
        <li><a href="/blog/term-vs-whole-life-insurance-canada/">Term versus whole life</a> — whether the need ends, which a joint label does not decide.</li>
        <li><a href="/blog/universal-life-insurance-canada/">Universal life</a> — the exempt test, policy loans, and the beneficiary rules this page does not repeat.</li>
        <li><a href="/blog/estate-planning-wills-poa/">Wills and powers of attorney</a> — the documents a beneficiary designation does not replace.</li>
        <li><a href="/blog/rrsp-at-death-canada/">What happens to an RRSP at death</a> — a rollover that is not a last-to-die policy.</li>
        <li><a href="/blog/corporate-owned-life-insurance-canada/">Corporate-owned life insurance</a> — when the company, not the couple, should own the contract.</li>
    </ul>

    <div class="cta-section">
        <p><strong>One contract with two names is still one promise. Read which death it uses.</strong></p>
        <p>The Canadian Insurance Guide covers the household stack, including when two policies fit better than one. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const jointVsIndividualLifeInsuranceCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'life-insurance',
  slug: 'joint-vs-individual-life-insurance-canada',
  title: 'Joint vs Individual Life Insurance: First-to-Die or Last-to-Die',
  excerpt:
    'Joint first-to-die pays at the first death and then the survivor reapplies. Last-to-die pays at the second death. Two individual policies can keep different amounts. What the federal page, the AMF glossary, and Assuris actually say.',
  content,
});
