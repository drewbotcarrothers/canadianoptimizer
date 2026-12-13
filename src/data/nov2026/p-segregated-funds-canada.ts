import { batchFooter, batchPost } from './types';

const D = '2026-12-13';
const HUB = '/category/insurance/life-insurance/';
const AMF = 'https://lautorite.qc.ca/en/general-public/investments/funds/segregated-funds';
const ASSURIS = 'https://assuris.ca/how-am-i-protected/assuris-protection/investments-savings/individual/guarantees-on-segregated-funds/';
const CLHIA = 'https://www.clhia.ca/en-ca/Industry/material-for-advisors-and-mgas/ivic-suitability-ref-doc';
const G2 = 'https://www.ccir-ccrra.org/Documents/View/2782';
const ONREG = 'https://www.ontario.ca/laws/regulation/970132';
const ON = 'https://www.ontario.ca/laws/statute/90i08';
const BC = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12001_03';
const CCQ2449 = 'https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:2449&langCont=en';
const CCQ2457 = 'https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:2457&langCont=en';
const CCQ2458 = 'https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:2458&langCont=en';
const CIPF = 'https://www.cipf.ca/faq';
const OSC = 'https://www.osc.ca/en/industry/market-regulation/investor-protection-funds';
const T3 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4013/t3-trust-guide.html';

const disclaimer = `General education, not insurance, tax, estate or legal advice. Guarantee labels, maturity ranges, the reset case, the inflation cap, the early-redemption warning and the June 1, 2023 deferred-sales-charge ban are the Autorité des marchés financiers page read December 13, 2026. The 75% benefits and the probate-bypass description are CLHIA's IVIC suitability reference document. The contract-face warning is CLHIA Guideline G2. Assuris dollar limits and the 90% branch are the Assuris segregated-fund page. Ontario's filing and sales rules are O. Reg. 132/97 under the Insurance Act. Creditor and beneficiary rules are the Ontario and British Columbia Insurance Acts and articles 2449, 2457 and 2458 of the Civil Code of Québec, as those consolidations read December 13, 2026. Other provinces were not re-read. The $160,000 deposit, the $120,000 guarantee and the $108,000 Assuris result are an illustration using Assuris's published rule. They are not your contract, not a market forecast and not a promise that a failed insurer pays the account value above the guarantee. CIPF does not back an insurer, and Assuris does not back a mutual fund dealer. Have a life-licensed advisor and, where creditors or a will are the point, a lawyer in your province read the contract before you buy.`;

const content = `<div class="container">

    <div class="hook">
        A segregated fund can fall in value and still carry a contractual floor. <span class="highlight">The floor, the estate rule and the insolvency scheme are three different promises.</span> They belong with the other life-contract choices in the <a href="${HUB}">life insurance hub</a>, not with a mutual-fund fact sheet.
    </div>

    <p>A segregated fund is an individual variable insurance contract from a life insurer. Quebec's <a href="${AMF}">Autorité des marchés financiers</a> describes a maturity guarantee and a death-benefit guarantee, often labelled from 75/75 to 100/100, which apply if you hold to maturity or death. If the insurer fails, <a href="${ASSURIS}">Assuris</a> protects that guarantee at $100,000 or 90% of the benefit, whichever is higher. The fund's market value can still fall.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The product is an insurance contract. <a href="${CLHIA}">CLHIA's IVIC suitability document</a> calls the downside protection mandatory 75% death and maturity benefits, with many contracts offering 100 percent. Ontario's <a href="${ONREG}">variable-contract regulation</a> does not, in the consolidation current to its e-Laws date, print that percentage as a statutory minimum.</li>
            <li>You get the maturity guarantee only if you are still holding at the contract's maturity date. The AMF says an early redemption is paid at market price, and the guarantee does not apply.</li>
            <li>Assuris's published examples apply the $100,000 or 90% test to the guarantee, not to a market value above it. A guaranteed-withdrawal option is a separate phase test.</li>
            <li>A named beneficiary can keep the payout out of the estate once it is payable. Creditor protection while you are alive depends on who is named, and Quebec's class is not Ontario's class.</li>
            <li>Management fees are generally higher than mutual-fund fees because of the guarantee, on the AMF page. No national MER is printed there. Deferred sales charges are prohibited on contracts entered into on or after June 1, 2023.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the contract is</a></li>
            <li><a href="#guarantee">The 75% and 100% floors</a></li>
            <li><a href="#reset">Resets, maturity and sales charges</a></li>
            <li><a href="#assuris">If the insurer fails</a></li>
            <li><a href="#estate">Beneficiary, probate and creditors</a></li>
            <li><a href="#tax">How a non-registered contract is taxed</a></li>
            <li><a href="#compare">Segregated fund, mutual fund, ETF</a></li>
            <li><a href="#fit">When the contract earns its fee</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a segregated fund in Canada?</h2>
    <p>It is a pooled investment held inside an individual variable insurance contract issued by a life insurer. The <a href="${AMF}">AMF</a> says the money is managed to the fund's objectives, the contract is similar to a mutual fund, and the difference that matters is a death-benefit guarantee plus a guarantee at a maturity date the contract specifies. Only a life-insurance representative, called a financial security advisor in Quebec, is authorized by the AMF to offer it. A mutual-fund dealer who is not life-licensed is not that person.</p>
    <p>Ontario's <a href="${ON}">Insurance Act</a> defines a variable insurance contract, in section 110, as an annuity or life insurance contract whose reserves vary with the market value of a specified group of assets held in a separate fund. The insurer keeps that fund separate from its other assets. The <a href="${ONREG}">variable-contract regulation</a> uses that definition and requires an information folder before the insurer accepts the application. <a href="${G2}">CLHIA Guideline G2</a>, the guideline the Ontario regulation names, requires the contract face to warn, in substance, that any amount allocated to a segregated fund is invested at the risk of the contractholder and may increase or decrease in value. That sentence is the product. The guarantee sits beside it. It does not erase it.</p>
    <p>The same AMF page sets group segregated funds aside. Those are usually offered through a group pension plan. The page says they do not usually provide guarantees and they charge lower fees. Nothing below applies to that group arrangement. A workplace plan that happens to use the words "segregated fund" is a different contract, and the booklet is the document.</p>
    <p>An annuity is a different insurance promise again. It pays an income the contract states. This page does not price one. The income product, including the advanced life deferred annuity, is the <a href="/blog/annuities-canada-guide/">annuities guide</a>. Buying a segregated fund does not create that income, and buying an annuity does not create these maturity labels.</p>

    <h2 id="guarantee">What do the 75% and 100% guarantees actually pay?</h2>
    <p>They pay the contractual floor at maturity or at death, and only if you are still in the contract at that moment. The <a href="${AMF}">AMF</a> reads the labels this way: in 75/75, 75/100 or 100/100, the first figure is the minimum percentage guaranteed at maturity and the second is the minimum percentage guaranteed at death. An "i" on the label means inflation protection. <a href="${CLHIA}">CLHIA's suitability document</a> describes the same protection as mandatory 75% death and maturity benefits, and says many contracts let the buyer raise those benefits to 100 percent. <a href="${ASSURIS}">Assuris</a> says a typical individual guarantee is 75% or 100% of what the policyholder invested. None of those pages prints one percentage as the only legal product in every province.</p>
    <p>Ontario's current regulation shows why the percentage has to be read off the contract. <a href="${ONREG}">The variable-contract regulation</a>, whose consolidation header begins January 1, 2026, makes it an unfair or deceptive act to promise the future value of the fund, an interest in the fund, or a benefit supported by the fund, other than a guarantee in the contract that all or a portion of the premiums will be returned on death or at maturity. It does not itself state the portion. If a salesperson says the statute locks every contract at one percentage, ask them to point at the line. The line you can actually hold is the one in your information folder.</p>
    <p>The AMF's worked case makes the arithmetic ordinary. Eve invests $50,000 in a 75/100 contract. At maturity she receives the higher of market value or $37,500, which the page states as 75% of $50,000. At her death the beneficiaries receive the higher of $50,000 or market value. If she redeems before maturity, the guarantee does not apply. She will have paid the higher management fee and lost the floor. The page does not print a single national formula for a partial withdrawal. That formula, if the contract has one, is in the contract.</p>
    <p>A 75% maturity floor is not "you cannot lose money." The <a href="${AMF}">AMF</a> says that if markets are down 25% or more at maturity, you could still lose 25% of the investment. Redeeming early can lose more, because the guarantee is then off. A maturity date at age 100 or 105, which the page treats as equivalent to a death-benefit guarantee, means the maturity floor may not be something you will be alive to collect. Hold the contract for the date it actually has, or do not pay for that date.</p>

    <h2 id="reset">When does the maturity date arrive, and what does a reset change?</h2>
    <p>The date is whatever the contract prints, inside a wide range. The <a href="${AMF}">AMF</a> says a maturity date is generally between 10 and 20 years, or when you reach age 100 or 105. Each deposit can have its own date. A contract you might need to spend in three years is a poor fit for a floor that starts a decade out. The page says these contracts are for someone who will hold to maturity and who will pay a higher fee to limit risk, and not for someone who needs to redeem early.</p>
    <p>Some contracts let the guarantee be reset. The AMF defines a reset as adjusting the guarantee to the current market value, which locks in growth, and says the reset usually also pushes out the maturity date. The interval is not one national rule. Depending on the contract, the reset may be annual or every three years, automatic or something you must request, and some contracts stop resets after a stated age, for example 80. Some resets apply only to the death benefit. If the contract says you have to ask, a reset you never request does not happen.</p>
    <p>The AMF's reset case starts from the same $50,000. The investment is later worth $53,000 and is reset at that value. A 100% death guarantee then applies to $53,000 instead of the original deposit. The maturity guarantee becomes $39,750, which the page states as 75% of $53,000, and in that case it is available in fifteen years, the extended maturity date, only if she still holds. A reset that raises the death floor can also postpone the day you can demand the maturity floor. Read both dates before you treat a reset as a free improvement.</p>
    <p>Inflation protection, the "i" in a label, is also contractual. The AMF says the guaranteed amount may be the higher of the reset or the previous guarantee adjusted for inflation up to a maximum of 5%. That cap is the page's maximum. It is not a promise that your contract inflates, and it is not a published inflation index you can look up at the Bank of Canada and drop into every policy.</p>
    <p>Deferred sales charges are a fee story with a date. The <a href="${AMF}">AMF</a> says a DSC, where the contract still has one, is a percentage of the investment or of market value at redemption, declining the longer you hold. The practice of requiring DSCs on redemptions is prohibited for contracts entered into on or after June 1, 2023. A contract from before that date can still carry the charge on future deposits. The page tells that holder to ask the representative or the insurer what the options are. It does not print one schedule that every old contract uses. Do not borrow a declining percentage from a different company's folder.</p>

    <h2 id="assuris">What does Assuris cover if the life insurer fails?</h2>
    <p>Assuris protects the guarantee, up to a printed ceiling, when a member life and health insurer fails. It does not insure the market. On the <a href="${ASSURIS}">segregated-fund page</a>, the guarantee is protected for the guaranteed amount at death, at a stated maturity date, as a withdrawal amount, or as an income benefit. The protection line is $100,000 or 90% of the benefit amount, whichever is higher. The page's own cases show that "benefit amount" means the guarantee, not a market value sitting above it.</p>
    <div class="example-box">
        <p>Illustration, not an Assuris case and not a quote. Assume one deposit of $160,000, no withdrawal, and a contract guarantee of 75% of what was invested, which is the lower figure Assuris calls typical. The guarantee is $120,000. Assuris's rule keeps the higher of $100,000 or 90% of that guarantee. Ninety percent of $120,000 is $108,000, and $108,000 is the higher figure, so the protected guarantee in this illustration is $108,000. If the account were worth more than the guarantee on the failure date, this arithmetic does not insure that extra. Assuris's worked cases stop at the guarantee.</p>
    </div>
    <p>A guaranteed minimum withdrawal benefit is a second test, and the page separates it. If no withdrawal was made in the last 12 months, the policy is in the savings phase and Assuris says you retain up to $100,000 or 90% of the promised guaranteed withdrawal balance. If a withdrawal was made in those 12 months, the policy is in the payout phase and the protection is up to $5,000 a month or 90% of the promised guaranteed income benefit. The sentence "the value of your fund will not be impacted" appears in that withdrawal section. It is not a second copy of the maturity-guarantee examples above it. Read the section that matches the option you actually bought.</p>
    <p>Assuris is not the Canadian Investor Protection Fund. <a href="${CIPF}">CIPF's FAQ</a> says it returns cash and securities a member investment dealer or mutual fund dealer was holding, within the coverage policy's limits, and that it does not guarantee the value of a mutual fund or an ETF. The <a href="${OSC}">Ontario Securities Commission</a> says an investor protection fund may pay for a dealer's bankruptcy and does not cover losses from changing market values, unsuitable investments, or an issuer's default. A segregated-fund contract is not held as dealer property in that sense. If the life insurer fails, the page to read is Assuris. If the dealer holding your ETF fails, the page to read is CIPF. Mixing the two logos does not double the protection.</p>

    <h2 id="estate">Does a beneficiary designation skip probate and creditors?</h2>
    <p>Once the money is payable to a designated beneficiary, the statutes read for this article take it out of the estate. <a href="${ON}">Subsection 196(1) of Ontario's Insurance Act</a> says that where a beneficiary is designated, the insurance money, from the time of the event that makes it payable, is not part of the insured's estate and is not subject to the insured's creditors. <a href="${BC}">British Columbia's Insurance Act</a>, in section 65, says the same for a contract governed by that Part. <a href="${CLHIA}">CLHIA</a> calls this feature probate bypass, and it also calls creditor protection potential rather than automatic. Naming the estate, or naming no one so that the insurer's default is the estate, puts the payout back into the will. The <a href="/blog/estate-planning-wills-poa/">wills and powers of attorney guide</a> is the document a designation does not replace.</p>
    <p>Protection while you are still alive is narrower, and it is provincial. Ontario subsection 196(2), and British Columbia section 65, exempt the insured's rights in the contract from execution or seizure while a designation in favour of a spouse, child, grandchild or parent of the life insured is in effect. The relationship is to the person whose life is insured. A sibling, a friend, a business partner or a corporation is outside that list on the sections read here. An irrevocable designation is a different tool. Ontario section 191 says an irrevocable beneficiary, properly filed and not merely written into a will, must consent before the designation is changed, and that the insurance money is then not subject to the insured's control or to the insured's creditors and does not form part of the estate.</p>
    <p>Quebec writes a different class and a different anchor. <a href="${CCQ2457}">Article 2457 of the Civil Code of Québec</a> says that where the designated beneficiary is the married or civil union spouse, a descendant, or an ascendant of the policyholder or of the participant, the rights under the contract are exempt from seizure until the beneficiary receives the sum insured. That list is measured from the policyholder or the participant, not from the life insured, and it uses descendant and ascendant rather than Ontario's closed list of child, grandchild and parent. <a href="${CCQ2449}">Article 2449</a> makes a designation, in a writing other than a will, of the policyholder's or participant's married or civil union spouse irrevocable unless the document says otherwise. Any other person is revocable unless the policy or a separate writing other than a will says the designation is irrevocable. <a href="${CCQ2458}">Article 2458</a> says an irrevocable designation binds the policyholder even if the beneficiary does not know about it, and that the rights stay exempt from seizure while it remains irrevocable. The <a href="https://www.canada.ca/en/financial-consumer-agency/services/insurance/life.html">Financial Consumer Agency of Canada</a> tells a Quebec resident who names a spouse to check off the revocable box if they want the designation to stay changeable. The Code is the text that creates the presumption.</p>
    <p>Two limits sit beside those sections, and neither statute turned them into a slogan. The sections read here do not say the exemption survives a deposit made to defeat a creditor, and they do not decide a family-support claim. Alberta and the other provinces have their own Insurance Acts. They were not re-read for this article, so Ontario's class is not copied into them. A registered plan that holds a segregated fund can also meet a federal insolvency rule this page does not restate. If creditors are the reason you are buying, the person who should read the designation is a lawyer in the province where you live, before the deposit, not after a demand letter.</p>

    <h2 id="tax">How is a non-registered segregated fund taxed?</h2>
    <p>The fund is a trust for income-tax reporting, and the slip follows the allocation. The CRA's <a href="${T3}">2025 T3 Trust Guide</a> describes an insurance segregated fund trust as a related segregated fund trust of a life insurer, within the meaning the guide assigns to paragraph (a) of subsection 138.1(1), treated as an inter vivos trust. The fund's property and income are the trust's, and the life insurer is the trustee. A separate T3 return is required for each fund. If every beneficiary is a registered plan, the guide says the return is limited to the identification and certification sections plus the financial statements. If the beneficiaries are mixed, only the income that applies to the non-registered plans is reported and allocated. A non-registered holder reports what that allocation slip shows. This page does not invent a tax rate for a guarantee top-up. The guide does not print one. Use the slip.</p>
    <p>That trust reporting is not the same question as whether a life-insurance death benefit is a taxable disposition. The disposition rules for a life policy, including a policy loan and the exempt-policy test, are the subject of the <a href="/blog/universal-life-insurance-canada/">universal life guide</a>. A segregated-fund contract can be a life policy and a trust at the same time. Do not pick the friendlier label and ignore the slip.</p>

    <h2 id="compare">How does a segregated fund differ from a mutual fund and an ETF?</h2>
    <p class="did-you-know" data-info-gain>The comparison below lines the insurance contract up against a mutual fund and an ETF on the guarantee, the estate payout, creditor seizure, the regulator and the compensation scheme, using only the AMF, Assuris, CLHIA, the provincial statutes, CIPF and the Ontario Securities Commission.</p>
    <div class="table-wrapper">
        <table>
            <caption>Segregated fund contract beside a mutual fund and an ETF, from the pages linked in the rows</caption>
            <thead>
                <tr><th>Question</th><th>Segregated fund contract</th><th>Mutual fund</th><th>ETF</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Is there a maturity or death floor?</td>
                    <td>Yes, if the contract says so. The <a href="${AMF}">AMF</a> and <a href="${CLHIA}">CLHIA</a> describe 75% and 100% labels. Market value can still fall. An early redemption misses the floor.</td>
                    <td>No insurance maturity guarantee. <a href="${CIPF}">CIPF</a> does not guarantee the value of the units.</td>
                    <td>No insurance maturity guarantee. CIPF does not guarantee the value of the shares.</td>
                </tr>
                <tr>
                    <td>Can a beneficiary keep the payout out of the estate?</td>
                    <td>A designated beneficiary takes the insurance money outside the estate once it is payable, under the Ontario and British Columbia sections cited above. Naming the estate puts it back in the will.</td>
                    <td>Not under those insurance sections. Ownership of the account decides the estate path.</td>
                    <td>Same as a mutual fund. The insurance designation rules do not attach to the shares.</td>
                </tr>
                <tr>
                    <td>Can creditors seize it while you are alive?</td>
                    <td>Only inside the provincial class. Ontario and British Columbia name a spouse, child, grandchild or parent of the life insured. Quebec's article 2457 names a married or civil union spouse, descendant or ascendant of the policyholder or participant.</td>
                    <td>Those insurance exemptions do not apply. A creditor's remedies against investment property are a different file.</td>
                    <td>Same as a mutual fund.</td>
                </tr>
                <tr>
                    <td>Who regulates the contract?</td>
                    <td>It is insurance. Ontario files it under the Insurance Act and the <a href="${ONREG}">variable-contract regulation</a>. The AMF licenses who may sell it in Quebec. Guideline G2 sets disclosure, including fees.</td>
                    <td>Securities regulators and, for a dealer, the Canadian Investment Regulatory Organization through CIPF membership.</td>
                    <td>Same securities framework. The fund trades on an exchange.</td>
                </tr>
                <tr>
                    <td>Who pays if the firm fails?</td>
                    <td><a href="${ASSURIS}">Assuris</a>, on the guarantee, at $100,000 or 90% of that benefit, whichever is higher.</td>
                    <td><a href="${CIPF}">CIPF</a> if a member dealer fails and was holding the units. Not available, CIPF says, for a mutual-fund-dealer account located in Québec unless the firm is also registered as an investment dealer. CIPF does not back market losses. The <a href="${OSC}">OSC</a> says the same.</td>
                    <td>CIPF on the same terms if a member dealer was holding the shares. Not a guarantee of the price.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>Fees are the part the table cannot turn into one number. The <a href="${AMF}">AMF</a> says the management fee is generally higher than a mutual fund's because the guarantee costs money, and that segregated funds usually have higher management fees for that reason. <a href="${G2}">Guideline G2</a> requires the fees and the management expense ratio to be disclosed. Neither page prints a Canadian average MER, so none is stated here. A comparison that hides the fee behind the guarantee is the comparison <a href="${ONREG}">Ontario's regulation</a> already calls unfair if it misrepresents the other product. Put the information-folder MER next to the MER of the fund you would have bought instead, for the years you will actually hold.</p>

    <h2 id="fit">Who is the contract for, and what should you ask before you sign?</h2>
    <p>It earns a look when three things are true at once. You can leave the deposit until the maturity date the folder prints. You want a death benefit that is a percentage of what you invested, not merely the market value. And you have a beneficiary inside the provincial class, or another reason, written down, for using an insurance contract rather than a fund. It does not earn a look when the money might be redeemed early, when a registered account already holds the same market exposure more cheaply, or when the sales conversation is mostly about creditor protection for a person outside the class. The household death benefit, sized to an income need, is still the <a href="/blog/life-insurance-need-analysis-canada/">needs analysis</a>. Term versus a cash-value life policy is <a href="/blog/term-vs-whole-life-insurance-canada/">term versus whole life</a>. A segregated fund does not settle either question.</p>
    <div class="warning-box">
        <strong>The usual mix-ups:</strong>
        <p>Treating Assuris as deposit insurance on the whole account. Treating CIPF as a maturity guarantee. Assuming every province uses Ontario's family class. Assuming a reset is automatic. Assuming a contract from before June 1, 2023 has no deferred sales charge left. Assuming the group pension version carries the individual guarantees. Each of those is a different document from the one this page is about.</p>
    </div>
    <ol class="checklist">
        <li>Read the label. Write down the maturity percentage and the death percentage, and whether an inflation option is actually selected.</li>
        <li>Write down the maturity date for the deposit you are about to make, and what a reset would do to that date.</li>
        <li>Confirm whether a deferred sales charge can still apply. Ask specifically if the contract was entered into before the ban.</li>
        <li>Name a beneficiary on purpose. If creditor protection is a goal, check the name against your province's class before you rely on it.</li>
        <li>Put the information-folder MER beside the MER of the mutual fund or ETF you would buy instead. Keep the guarantee only if the difference is worth the floor you will still be holding for.</li>
        <li>Ask for the slip you will receive if the contract is non-registered. Do not guess the tax line.</li>
    </ol>
    <p>A life-licensed advisor can walk the folder. A lawyer is the right reader when the deposit is supposed to stay away from creditors or away from a will. A securities advisor who cannot sell the contract should not be the person describing its insurance features from memory. The shopping posture, buy a loss once, is <a href="/blog/insurance-shopping-without-over-insuring-canada/">shopping without over-insuring</a>. Corporate ownership of a life contract, which is a different tool, is <a href="/blog/corporate-owned-life-insurance-canada/">corporate-owned life insurance</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Are segregated funds safer than mutual funds?</h3>
    <p>They add a contractual floor the mutual fund does not have, and they charge more for it. The floor is a percentage of what you invested, at maturity or death, not a promise that the units cannot fall in the meantime. CIPF does not add a similar floor to a mutual fund. Assuris does not add CIPF's dealer protection to the insurance contract.</p>
    <h3>Is the guarantee always 75%?</h3>
    <p>No. CLHIA describes 75% death and maturity benefits as the mandatory protection in its suitability document, and 100 percent as something many contracts offer. The AMF lists 75/75, 75/100 and 100/100. Ontario's variable-contract regulation requires the guarantee to be in the contract if a return of premiums is promised, and it does not print one percentage. Read the folder.</p>
    <h3>Does cashing out early still pay the guarantee?</h3>
    <p>No. The AMF says the guarantees apply if you hold until maturity or death, whichever comes first. An early redemption is at market price, sometimes minus redemption and administrative fees. A deferred sales charge can still apply to a contract entered into before June 1, 2023.</p>
    <h3>Does Assuris insure my whole account?</h3>
    <p>It insures the guarantee, at $100,000 or 90% of that benefit, whichever is higher, on the <a href="${ASSURIS}">segregated-fund page</a>. The page's cases apply the test to the guaranteed amount. A withdrawal option uses the savings-phase or payout-phase test instead, including the $5,000 monthly branch after a withdrawal in the last 12 months.</p>
    <h3>Will a spouse always have creditor protection?</h3>
    <p>Not from these sections alone. Ontario and British Columbia protect a designation in favour of a spouse, child, grandchild or parent of the life insured. Quebec's <a href="${CCQ2457}">article 2457</a> protects a married or civil union spouse, descendant or ascendant of the policyholder or participant, and <a href="${CCQ2449}">article 2449</a> makes the married or civil union spouse's designation irrevocable unless the writing says otherwise. A transfer made to defeat creditors is outside the sentences those sections actually contain.</p>
    <h3>Is the income tax-free?</h3>
    <p>Not as a general rule. The CRA's T3 guide treats the fund as a trust and has the insurer allocate income to non-registered beneficiaries. Registered plans follow the shorter filing path the guide describes. The slip is the reporting. A guarantee top-up rate is not printed in that guide.</p>
    <h3>Can the same stocks cost less inside an ETF?</h3>
    <p>Often, yes, if you do not need the insurance floor, the beneficiary designation or the creditor class. The AMF says the management fee is generally higher because of the guarantee. The dollar gap is the two MERs in the documents you were given, not a national average. None is published on the pages read here.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${AMF}">Autorité des marchés financiers: Segregated funds</a>, reviewed December 13, 2026</li>
        <li><a href="${ASSURIS}">Assuris: Guarantees on segregated funds</a>, reviewed December 13, 2026</li>
        <li><a href="${CLHIA}">CLHIA: IVIC suitability, needs-based sales practices</a>, reviewed December 13, 2026</li>
        <li><a href="${G2}">CLHIA Guideline G2, individual variable insurance contracts relating to segregated funds (CCIR copy)</a>, reviewed December 13, 2026</li>
        <li><a href="${ONREG}">Ontario Regulation 132/97, Variable Insurance Contracts</a>, reviewed December 13, 2026</li>
        <li><a href="${ON}">Ontario Insurance Act, R.S.O. 1990, c. I.8, including sections 110, 191 and 196</a>, reviewed December 13, 2026</li>
        <li><a href="${BC}">British Columbia Insurance Act, RSBC 2012, c. 1, including section 65</a>, reviewed December 13, 2026</li>
        <li><a href="${CCQ2449}">Civil Code of Québec, article 2449</a>, reviewed December 13, 2026</li>
        <li><a href="${CCQ2457}">Civil Code of Québec, article 2457</a>, reviewed December 13, 2026</li>
        <li><a href="${CCQ2458}">Civil Code of Québec, article 2458</a>, reviewed December 13, 2026</li>
        <li><a href="${CIPF}">Canadian Investor Protection Fund: FAQ</a>, reviewed December 13, 2026</li>
        <li><a href="${OSC}">Ontario Securities Commission: Investor protection funds</a>, reviewed December 13, 2026</li>
        <li><a href="${T3}">CRA: T3 Trust Guide 2025, insurance segregated fund trust</a>, reviewed December 13, 2026</li>
        <li><a href="https://www.canada.ca/en/financial-consumer-agency/services/insurance/life.html">Financial Consumer Agency of Canada: Life insurance, beneficiary designations</a>, reviewed December 13, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/universal-life-insurance-canada/">Universal life insurance</a> — the exempt-policy test and a policy loan, which are not this contract's T3 slip.</li>
        <li><a href="/blog/annuities-canada-guide/">Annuities in Canada</a> — income for life, not a maturity percentage on a fund.</li>
        <li><a href="/blog/term-vs-whole-life-insurance-canada/">Term versus whole life</a> — when a death benefit needs to last, and when it does not.</li>
        <li><a href="/blog/life-insurance-need-analysis-canada/">How much life insurance you need</a> — the face amount this fund does not calculate.</li>
        <li><a href="/blog/estate-planning-wills-poa/">Wills and powers of attorney</a> — what a beneficiary designation does not draft for you.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The folder is the product. A blog cannot sign it.</strong></p>
        <p>The Canadian Insurance Guide walks the household stack, including life insurance and the coverage you should not buy twice. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const segregatedFundsCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'life-insurance',
  slug: 'segregated-funds-canada',
  title: 'Segregated Funds in Canada: Guarantees, Fees and Creditor Protection',
  excerpt:
    'Segregated funds are individual variable insurance contracts. What the 75% and 100% guarantees cover, what Assuris pays if the insurer fails, and when a beneficiary beats probate.',
  content,
});
