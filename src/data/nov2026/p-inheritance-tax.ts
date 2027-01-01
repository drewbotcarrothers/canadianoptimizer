import { batchFooter, batchPost } from './types';

const D = '2026-11-16';
const CRA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals';
const DIED = `${CRA}/life-events/doing-taxes-someone-died`;

const disclaimer = `General education, not tax or legal advice. Rules and the 2026 brackets were checked against the Canada Revenue Agency pages listed under Sources on December 30, 2026. The estate in the example is an illustration with round numbers, not a forecast and not your assessment; it ignores credits, deductions and the Ontario surtax. Estates differ a lot. Confirm the current CRA pages and talk to a tax professional or estate lawyer about your own file.`;

const content = `<div class="container">

    <div class="hook">
        Canada has no inheritance tax: heirs generally do not pay tax on what they receive. <span class="highlight">The Canada Revenue Agency (CRA) instead taxes certain assets on the final return of the person who died</span>, and the estate normally pays that bill before distributing the rest.
    </div>

    <p>An inheritance in Canada is the money or property a person leaves to others. The CRA lists most gifts and inheritances as amounts you do not report. The deceased person is treated as having sold their capital property just before death, and their registered retirement savings plan (RRSP) or registered retirement income fund (RRIF) is generally added to income on the final return. This guide, part of our <a href="/category/taxes/">taxes guides</a> and our <a href="/category/taxes/life-events-estates/">life events and estates hub</a>, explains the rules for a death in Canada.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Heirs do not pay tax on an inheritance itself. Income the inherited money earns afterwards is theirs to report.</li>
            <li>The final return carries a deemed sale of capital property at fair market value, and usually the full value of an RRSP or RRIF.</li>
            <li>A principal residence designation and a spouse or common-law partner rollover are the two biggest reasons an estate's bill is smaller than expected.</li>
            <li>A tax-free savings account (TFSA) adds nothing to the final return, but growth after death can be taxable to a beneficiary.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#is-there">Is there an inheritance tax in Canada?</a></li>
            <li><a href="#what-is-taxed">What the final return taxes</a></li>
            <li><a href="#compare">The same $200,000 in different assets</a></li>
            <li><a href="#example">A worked estate, start to finish</a></li>
            <li><a href="#after-death">What happens after death?</a></li>
            <li><a href="#deadlines">Final return deadlines</a></li>
            <li><a href="#spouse">What changes when a spouse inherits</a></li>
            <li><a href="#steps">How to reduce the bill: a checklist</a></li>
            <li><a href="#mistakes">Common mistakes</a></li>
        </ul>
    </nav>

    <h2 id="is-there">Is there an inheritance tax in Canada?</h2>
    <p>No. There is no federal or provincial inheritance tax, and the CRA's list of <a href="${CRA}/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/amounts-that-taxed.html">amounts that are not reported or taxed</a> includes "most gifts and inheritances". If your father leaves you a portfolio or a house, you do not put its value on your own return.</p>
    <p>What Canada has instead is a tax on the deceased person's last year. The CRA's guide to <a href="${DIED}/prepare-returns/report-income/capital-gains.html">capital gains at death</a> says a person who dies is considered to have sold all their capital property just before death, even though nothing was sold. This is called a deemed disposition. Every unrealized gain in a cottage, a rental or a non-registered account becomes a gain on the final return.</p>
    <p>Two other costs often get called "inheritance tax" but are not:</p>
    <ul>
        <li><strong>Probate fees.</strong> Provinces charge a fee or tax to confirm a will, based on the value of assets that pass through it. Rates and names differ by province; our <a href="/blog/probate-fees-by-province-canada/">probate fees by province</a> guide has each one.</li>
        <li><strong>Tax on income after death.</strong> Interest, dividends and gains the estate earns after the date of death go on an estate (trust) return, or on the beneficiary's return once assets are paid out.</li>
    </ul>

    <h2 id="what-is-taxed">What does the final return actually tax?</h2>
    <p>The final return taxes the deceased person's normal income up to the date of death, plus amounts that appear only because they died: a deemed sale of capital property and, usually, the value of registered retirement plans. Which assets create tax depends on the asset type and who receives it.</p>

    <div class="table-wrapper">
        <table>
            <caption>How each common asset is treated on the final return (CRA rules, checked December 30, 2026)</caption>
            <thead>
                <tr><th>Asset</th><th>What goes on the final return</th><th>Main exception</th></tr>
            </thead>
            <tbody>
                <tr><td>RRSP or RRIF</td><td>Generally the full fair market value at death, as income</td><td>Rollover to a surviving spouse or common-law partner; limited rollovers for a financially dependent child or grandchild</td></tr>
                <tr><td>Non-registered investments</td><td>Capital gain: value at death minus adjusted cost base; the taxable part is included</td><td>Property left to a spouse or spousal trust rolls over at cost</td></tr>
                <tr><td>Cottage, rental, land</td><td>Capital gain on the deemed sale; rentals can also trigger recaptured depreciation</td><td>Spouse rollover; a cottage may qualify for the principal residence exemption for years it was ordinarily inhabited</td></tr>
                <tr class="highlight-row"><td>Principal residence</td><td>Reported on Schedule 3, but the gain can be fully exempt</td><td>Designated on Form T1255; no designation needed for a tax-deferred transfer to a spouse</td></tr>
                <tr><td>TFSA</td><td>Nothing</td><td>Growth after death is taxable to the beneficiary unless a spouse is successor holder</td></tr>
                <tr><td>Cash and GICs</td><td>Only interest earned to the date of death</td><td>None</td></tr>
                <tr><td>Life insurance paid because of death</td><td>Nothing</td><td>None</td></tr>
            </tbody>
        </table>
    </div>

    <p>The registered plan line is the one that surprises people. The CRA's <a href="${DIED}/prepare-returns/report-income/rrif.html">RRIF page for deceased annuitants</a> says that, outside the spouse exceptions, the CRA considers the person to have received the fair market value of all property in the RRIF immediately before death. The <a href="${DIED}/prepare-returns/report-income/rrsp.html">RRSP page</a> says the same for an unmatured RRSP. A large RRIF can push the final return into the top bracket on its own.</p>
    <p>For capital gains, the taxable part is half the gain. The CRA's capital losses page states that the <a href="${CRA}/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/capital-losses-deductions.html">inclusion rate for 2025 is 50%</a>, and the <a href="https://www.pm.gc.ca/en/news/news-releases/2025/03/21/prime-minister-mark-carney-cancels-proposed-capital-gains-tax-increase">Prime Minister's March 21, 2025 release</a> cancelled the proposed increase, so one-half still applies. Our <a href="/blog/capital-gains-tax-canada/">capital gains tax guide</a> explains how gains are taxed.</p>
    <p>The TFSA line is why TFSAs are such good estate assets. The CRA's page on <a href="${DIED}/prepare-returns/report-income/tfsa.html">TFSAs at death</a> says no income should be reported by the deceased on the final return or any optional return. Our comparison of a <a href="/blog/tfsa-successor-holder-vs-beneficiary/">TFSA successor holder and a beneficiary</a> covers what happens to growth after death.</p>

    <h2 id="compare">How much tax does the same $200,000 create in different assets?</h2>
    <p>The same value left to an adult child in Canada can add anywhere from $0 to $200,000 of income to the final return. In the illustration below, a $200,000 RRIF adds $67,492 of federal and Ontario bracket tax in 2026, while a $200,000 TFSA adds nothing.</p>
    <div class="table-wrapper">
        <table>
            <caption>Example (illustration): each row is a separate Ontario resident who dies in 2026, leaves one $200,000 asset to an adult child, and received $30,000 of pension income that year</caption>
            <thead>
                <tr><th>Asset worth $200,000</th><th>Income added to the final return</th><th>Additional bracket tax</th></tr>
            </thead>
            <tbody>
                <tr><td>TFSA (date-of-death value)</td><td>$0</td><td>$0</td></tr>
                <tr><td>Fully exempt principal residence</td><td>$0</td><td>$0</td></tr>
                <tr><td>Non-registered investments with a $120,000 adjusted cost base</td><td>$40,000 (half of the $80,000 gain)</td><td>$9,026</td></tr>
                <tr><td>Cottage with a $100,000 adjusted cost base, not designated as a principal residence</td><td>$50,000 (half of the $100,000 gain)</td><td>$11,991</td></tr>
                <tr class="highlight-row"><td>RRSP or RRIF</td><td>$200,000</td><td>$67,492</td></tr>
            </tbody>
        </table>
    </div>
    <p>Each tax figure is the calculated federal plus Ontario bracket tax with the asset, minus the $5,715 calculated on $30,000 alone, before credits and the Ontario surtax. The rows are alternatives; do not add them together, because combining assets pushes income into higher brackets. The comparison also ignores lifetime taxes, probate fees and the 2027 brackets.</p>

    <h2 id="example">How much tax could one estate owe? A worked example</h2>
    <p>Take one widowed Ontario resident who dies in 2026 with a paid-off home, a RRIF, a taxable investment account and a TFSA. With no spouse to roll assets to, the RRIF and the investment gain land on the final return, and the bracket tax on them is in the six figures before credits.</p>

    <div class="example-box">
        <strong>Example (illustration): a widowed Ontario estate, death in 2026</strong>
        <div class="example-calculation">
            <div class="line"><span>Pension, CPP and OAS received before death</span><span>$30,000</span></div>
            <div class="line"><span>RRIF value at death (fully included)</span><span>$300,000</span></div>
            <div class="line"><span>Taxable account: value $200,000, cost $120,000, gain $80,000; taxable half</span><span>$40,000</span></div>
            <div class="line"><span>Home worth $750,000, principal residence every year</span><span>$0</span></div>
            <div class="line"><span>TFSA worth $95,000</span><span>$0</span></div>
            <div class="line total"><span>Income on the final return</span><span>$370,000</span></div>
        </div>
        <p>Applying the CRA's 2026 federal brackets to $370,000 gives $96,076 of federal tax before credits. Ontario's 2026 brackets add $40,616 before credits and the Ontario surtax. That is about $136,692 of estimated bracket tax, roughly a tenth of the $1,345,000 the person owned, even though the gain on the house, the biggest asset, was fully exempt.</p>
    </div>

    <p data-info-gain>Our worked estate shows where the bill comes from: the RRIF supplies $300,000 of the $370,000 of income, the investment gain only $40,000, and the home and TFSA nothing, so the registered plan, not the house, drives most of the final-return tax.</p>

    <div class="chart-container">
        <h3>Where the example's $370,000 of final-return income comes from (illustration, 2026 death)</h3>
        <div class="bar-chart">
            <div class="bar-item">
                <div class="bar-label">RRIF</div>
                <div class="bar-wrapper"><div class="bar" style="width: 81%;"><span>$300,000</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">Gain</div>
                <div class="bar-wrapper"><div class="bar" style="width: 11%;"><span>$40,000</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">Pens.</div>
                <div class="bar-wrapper"><div class="bar" style="width: 8%;"><span>$30,000</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">Home</div>
                <div class="bar-wrapper"><div class="bar" style="width: 1%;"><span>$0</span></div></div>
            </div>
        </div>
        <p>In this illustration the RRIF is about four-fifths of the income the final return taxes. The bracket figures come from the CRA's <a href="${CRA}/tax-rates-brackets/current-year.html">2026 tax rates and income brackets</a>; and the estate itself is an illustration.</p>
    </div>

    <p><strong>What changes for a death in 2027?</strong> The CRA's federal bracket thresholds rise 2.6% for 2027. The top federal rate of 33% will start above $265,203, up from $258,482 in 2026. The same $370,000 of taxable income would produce about $95,399 of federal tax under those thresholds, before credits. Because the 2026 final return is filed in 2027, use the brackets for the year of death, not the year you file. See the <a href="/2027-combined-marginal-tax-rates/">2027 combined marginal tax rates</a> for more provinces.</p>

    <p>The calculation leaves out several things that lower the real bill: the basic personal amount and other credits, the pension and age amounts, medical expenses, donations made by will, and any capital losses. It also leaves out the Ontario surtax, which raises it. Treat the shape, not the total, as the lesson.</p>

    <h2 id="after-death">What happens if inherited assets change value after death?</h2>
    <p>In Canada, the final return generally uses values at the date of death. Later changes usually go on the estate's return or the beneficiary's return, with a specific exception when an RRSP or RRIF falls in value.</p>
    <div class="table-wrapper">
        <table>
            <caption>Changes in value after a death in Canada (CRA rules, checked December 30, 2026)</caption>
            <thead><tr><th>Situation</th><th>General tax treatment</th></tr></thead>
            <tbody>
                <tr><td>RRSP or RRIF rises before final distribution</td><td>The increase is generally included in the income of the beneficiary or estate in the year received.</td></tr>
                <tr><td>RRIF or unmatured RRSP falls, and total distributions are less than the date-of-death value included on the final return</td><td>The legal representative can request a deduction on the final return. Generally, the final distribution must happen by the end of the year after the year of death. Form RC249 is used for this deduction.</td></tr>
                <tr><td>Estate or heir sells non-registered investments or property later</td><td>The later capital gain is generally the sale price minus the fair market value reported for the death and any selling costs.</td></tr>
                <tr><td>TFSA designated beneficiary receives later growth</td><td>Growth after death is generally taxable. A qualifying successor holder can keep the whole account tax-free.</td></tr>
            </tbody>
        </table>
    </div>
    <p><strong>Example (illustration):</strong> a parent dies in December 2026 with a $300,000 RRIF, and that amount is included on the final return. If the market falls and the only distribution, paid in 2027, is $280,000, the executor can generally ask to deduct the $20,000 difference on the final return, provided the RRIF is fully distributed by December 31, 2027.</p>
    <p><strong>Example (illustration):</strong> you inherit a cottage valued at $400,000 on the date of death and sell it later for $420,000, paying $20,000 in selling costs. Your capital gain is $0, assuming no other adjustments. Keep the date-of-death valuation and the closing statement as proof.</p>
    <p>Capital losses can also help the final return. Unlike in other years, net capital losses in the final return and in the return for the year before death can reduce other sources of taxable income, not only capital gains.</p>
    <p>Two more details affect the final return in Canada:</p>
    <ul>
        <li><strong>Additions to a property:</strong> adjusted cost base starts with what the property cost. Adding an improvement can raise it, but routine maintenance and repairs do not.</li>
        <li><strong>Home Buyers' Plan and Lifelong Learning Plan:</strong> any unpaid balance generally becomes income on the final return, unless the legal representative and a surviving spouse or common-law partner jointly elect for the survivor to continue repayments.</li>
    </ul>

    <h2 id="deadlines">When is the final tax return due in Canada?</h2>
    <p>For most people, the CRA requires the final return and any payment by April 30 of the following year if the death happened between January 1 and October 31. If the death happened in November or December, both are due six months after the date of death.</p>
    <div class="table-wrapper">
        <table>
            <caption>Example filing and payment dates for the final return in Canada (not self-employed)</caption>
            <thead><tr><th>Date of death</th><th>Final return due</th><th>Balance owing due</th></tr></thead>
            <tbody>
                <tr><td>June 10, 2026</td><td>April 30, 2027</td><td>April 30, 2027</td></tr>
                <tr><td>December 15, 2026</td><td>June 15, 2027</td><td>June 15, 2027</td></tr>
                <tr><td>December 30, 2026</td><td>June 30, 2027</td><td>June 30, 2027</td></tr>
            </tbody>
        </table>
    </div>
    <p>Different filing dates can apply if the deceased person or their spouse was self-employed, but the payment date does not change. Weekends and public holidays can also affect deadlines. Check the CRA's <a href="${DIED}/prepare-returns/filing-deadlines.html">filing and payment due dates</a> for the exact date.</p>

    <h2 id="spouse">What changes when a spouse or common-law partner inherits?</h2>
    <p>Almost everything is deferred. If the RRIF is paid to a surviving spouse and transferred to their own plan, the CRA's RRIF page explains the amount can be reported by the survivor, who claims an offsetting deduction, instead of the deceased. Capital property left to a Canadian-resident spouse moves at its cost with no gain on the final return, according to the CRA's capital gains page. The tax is postponed until the survivor sells the property or is deemed to sell it.</p>
    <p>In the example above, if the person had a surviving spouse who received the RRIF and the investments, the final return would show roughly the $30,000 of pension income and little else. The deferral is not forgiveness: the survivor takes on the future tax. To get the deferral on capital property, the property must be locked in for the spouse or partner no later than 36 months after the death. The executor can also elect, property by property, to report a transfer at fair market value instead. Our guide to <a href="/blog/tax-efficient-wealth-transfer/">tax-efficient wealth transfer</a> covers ways couples plan for that second return.</p>

    <h2 id="who-pays">Who actually pays the tax, the estate or the heirs?</h2>
    <p>The estate normally pays, through the executor, before assets are distributed. The executor files the final return, pays the balance from estate money, and should get a <a href="${DIED}/clearance-certificate.html">clearance certificate</a> before handing out the remaining assets. The CRA warns that a legal representative who distributes without one can be personally liable for unpaid amounts, up to the value of what they distributed.</p>
    <ol>
        <li>File the required returns and wait for the CRA's notices of assessment and any reassessments.</li>
        <li>Pay or secure the taxes and other amounts owing, and send the CRA documents showing you are the legal representative.</li>
        <li>Request the clearance certificate with Form TX19. Do not send it with the returns; the CRA says this delays their assessment.</li>
        <li>Distribute the remaining assets after you receive the certificate.</li>
    </ol>

    <p>This creates a fairness problem families often miss. Suppose a will leaves the RRIF to a daughter by beneficiary designation and the house to a son through the will. The RRIF goes straight to the daughter, but the tax on it is charged to the estate, which may mean the son's share pays for his sister's inheritance. For another illustration, suppose the estate has $300,000 of cash to leave to the son, and the daughter receives a separate $300,000 RRIF directly. If the estate cannot pay the RRIF's tax from anywhere else, the cash left for the son shrinks. Wills and designations need to be read together. Our <a href="/blog/estate-planning-wills-poa/">wills and powers of attorney guide</a> covers how the documents fit.</p>
    <p>The executor's deadlines are in our step-by-step guide to the <a href="/blog/final-tax-return-deceased-canada/">final tax return for a deceased person</a>.</p>

    <h2 id="steps">How can you reduce the tax your estate will owe?</h2>
    <p>You cannot avoid the deemed sale, but you can shrink what it catches and make sure the right person pays. Work through this list while you are alive and able to change things.</p>
    <ul class="checklist">
        <li>Name a spouse or common-law partner as successor annuitant on a RRIF, or beneficiary on an RRSP, where that suits your plan.</li>
        <li>Name a spouse as successor holder on your TFSA, outside Quebec, so the account keeps its tax-free status.</li>
        <li>Keep records of what you paid for every non-registered investment and property, so the executor can prove the cost.</li>
        <li>Decide which property is your principal residence for which years if you own a home and a cottage.</li>
        <li>Consider drawing down a RRIF faster in lower-income years so less is taxed at the top rate on the final return; our <a href="/blog/rrsp-meltdown-strategy/">RRSP meltdown guide</a> runs that maths.</li>
        <li>Fill unused TFSA room, since the date-of-death value of a TFSA adds nothing to the final return. Learn how room is calculated with our <a href="/calculators/tfsa-contribution-room-calculator/">TFSA contribution room calculator</a>.</li>
        <li>Plan charitable gifts by will. Under conditions set out on the CRA's donations page, gifts made through the estate can be claimed on the final return.</li>
        <li>Check that beneficiary designations and the will agree on who bears the tax.</li>
        <li>For a family cottage, get advice on funding the future tax, for example with life insurance.</li>
    </ul>

    <h2 id="mistakes">What are common mistakes about inheritance tax in Canada?</h2>
    <p>The most common mistakes are confusing the heir's tax with the estate's tax and overlooking a reporting step. These are the ones Canadian families and executors should check.</p>
    <div class="warning-box">
        <ul>
            <li><strong>Assuming no inheritance tax means no tax at all.</strong> The heir may owe nothing while the estate still owes tax on a RRIF or a deemed capital gain.</li>
            <li><strong>Forgetting the home must be reported.</strong> An exempt principal residence still goes on Schedule 3 and Form T1255.</li>
            <li><strong>Thinking a beneficiary designation avoids tax.</strong> It can avoid probate on that asset, but RRSP or RRIF tax is still charged to the estate unless a spouse rollover applies.</li>
            <li><strong>Distributing too early.</strong> Paying out before the CRA clears the estate can leave the executor personally on the hook.</li>
        </ul>
    </div>

    <h2 id="provinces">Does my province change any of this?</h2>
    <p>The federal income tax rules apply across Canada, the province of residence determines the provincial rate, and probate costs are entirely provincial. Quebec administers its own income tax, and the CRA notes that Quebec generally does not recognize TFSA successor holder designations, with an exception for annuity contracts. A surviving spouse or common-law partner in Quebec may still be able to move the money to their own TFSA as an exempt contribution. The example uses Ontario brackets; another province would produce a different total.</p>

    <h2 id="help">When should you get professional help?</h2>
    <p>Get help from a tax professional when the estate includes a business, a rental or a cottage with a large gain, US assets, a spouse rollover you might want to elect out of, or any family disagreement. An estate lawyer should draft or review the will and the beneficiary designations together.</p>

    <h2>Frequently asked questions</h2>
    <h3>Do I have to pay tax on money I inherit in Canada?</h3>
    <p>No. The CRA lists most inheritances as amounts you do not report. Tax owed because of the death is paid by the estate on the final return. Income the money earns after you receive it is yours to report.</p>
    <h3>Is an inherited house taxable in Canada?</h3>
    <p>Not to you. On the final return, the gain on the person's principal residence can be fully exempt if it qualified every year. A second property like a cottage or rental usually has a taxable gain. When you later sell, your cost is generally the value at death.</p>
    <h3>How much tax is paid on an RRSP or RRIF at death?</h3>
    <p>Without a spouse rollover, the full value is generally added to income on the final return and taxed at the person's marginal rate, which a large plan pushes into the top bracket. The rate depends on the province and the rest of their income.</p>
    <h3>Is a TFSA taxed when the holder dies?</h3>
    <p>No. Nothing goes on the final return. Growth after death is taxable to a beneficiary, unless a spouse or common-law partner takes over as successor holder.</p>
    <h3>Do heirs pay the deceased person's tax bill?</h3>
    <p>Not personally, as a rule. The estate pays from its assets before distribution. The CRA's clearance certificate page notes that liability for unpaid tax can pass to beneficiaries who received distributed assets, which is why executors wait for clearance.</p>
    <h3>Is life insurance taxable when paid to my family?</h3>
    <p>Generally no. The CRA lists most amounts received from a life insurance policy after someone's death as not taxed. Our <a href="/blog/life-events-tax-implications/">life events and taxes guide</a> covers related changes.</p>
    <h3>Is gifting money before death a way to avoid this?</h3>
    <p>Gifts of cash are not taxed to the recipient, but gifting investments counts as a sale at fair market value when you give them. Our guide to <a href="/blog/gifting-money-to-children-canada/">gifting money to children</a> covers the rules.</p>

    <h3>What if a RRIF loses value after the owner dies?</h3>
    <p>In Canada, the legal representative can request a deduction on the final return if the total distributed from the RRIF is less than the value at death that was included in income. Generally, the final distribution must occur by the end of the year following the year of death.</p>
    <h3>How long does an executor have to file the final return?</h3>
    <p>In Canada, the final return is generally due on April 30 of the next year for a death from January to October, and six months after death for a death in November or December. Self-employment can change the filing deadline.</p>
    <h3>When should an executor ask for a CRA clearance certificate?</h3>
    <p>After filing the required Canadian returns, receiving the assessments and paying or securing the amounts owing. The executor uses Form TX19 and should receive the certificate before distributing the remaining assets.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CRA}/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/amounts-that-taxed.html">CRA: Amounts that are not reported or taxed</a>, reviewed December 30, 2026</li>
        <li><a href="${DIED}/prepare-returns/report-income/capital-gains.html">CRA: Taxable capital gains on property, investments, and belongings (deceased persons)</a>, reviewed December 30, 2026</li>
        <li><a href="${DIED}/prepare-returns/report-income/rrif.html">CRA: RRIF (deceased persons)</a>, reviewed December 30, 2026</li>
        <li><a href="${DIED}/prepare-returns/report-income/rrsp.html">CRA: RRSP (deceased persons)</a>, reviewed December 30, 2026</li>
        <li><a href="${DIED}/prepare-returns/report-income/tfsa.html">CRA: TFSA (deceased persons)</a>, reviewed December 30, 2026</li>
        <li><a href="${DIED}/clearance-certificate.html">CRA: Apply for a clearance certificate</a>, reviewed December 30, 2026</li>
        <li><a href="${CRA}/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/capital-losses-deductions.html">CRA: Capital losses (inclusion rate)</a>, reviewed December 30, 2026</li>
        <li><a href="https://www.pm.gc.ca/en/news/news-releases/2025/03/21/prime-minister-mark-carney-cancels-proposed-capital-gains-tax-increase">Prime Minister of Canada: proposed capital gains tax increase cancelled (March 21, 2025)</a>, reviewed December 30, 2026</li>
        <li><a href="${CRA}/tax-rates-brackets/current-year.html">CRA: Current year tax rates and income brackets (2026)</a>, reviewed December 30, 2026</li>
        <li><a href="${DIED}/prepare-returns/credits-deductions/donations-gifts.html">CRA: Donations and gifts (deceased persons)</a>, reviewed December 30, 2026</li>
        <li><a href="${DIED}/prepare-returns/filing-deadlines.html">CRA: Filing and payment due dates (deceased persons)</a>, reviewed December 30, 2026</li>
        <li><a href="${CRA}/topics/tax-free-savings-account/death-of-holder/what-happens.html">CRA: What happens when a TFSA holder dies</a>, reviewed December 30, 2026</li>
        <li><a href="${CRA}/topics/tax-free-savings-account/death-of-holder/successor-holder.html">CRA: If you are a successor holder of a TFSA</a>, reviewed December 30, 2026</li>
        <li><a href="${CRA}/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html">CRA: Indexation adjustment for personal income tax and benefit amounts (2027)</a>, reviewed December 30, 2026</li>
        <li><a href="${CRA}/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/calculating-reporting-your-capital-gains-losses.html">CRA: Calculating and reporting capital gains and losses</a>, reviewed December 30, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/final-tax-return-deceased-canada/">Final tax return for a deceased person: deadlines and steps</a></li>
        <li><a href="/blog/tfsa-successor-holder-vs-beneficiary/">TFSA successor holder vs beneficiary</a></li>
        <li><a href="/blog/gifting-money-to-children-canada/">Gifting money to children: the tax rules</a></li>
        <li><a href="/blog/probate-fees-by-province-canada/">Probate fees by province</a></li>
        <li><a href="/blog/tax-efficient-wealth-transfer/">Tax-efficient wealth transfer</a></li>
        <li><a href="/blog/rrsp-at-death-canada/">RRSP at death in Canada</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The final return is still a T1, and the rest of it follows the normal rules.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks through the return line by line, including capital gains and registered plans.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/executor-duties-canada/">Executor duties in Canada</a> &middot; <a href="/blog/final-tax-return-deceased-canada/">Final tax return for a deceased person</a> &middot; <a href="/blog/probate-fees-by-province-canada/">Probate fees by province</a></p>

    ${batchFooter(D, 'Taxes', disclaimer, '2026-12-30')}

</div>`;

export const inheritanceTaxPost = {
  ...batchPost({
  date: D,
  updated: '2026-12-30',
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'life-events-estates',
  slug: 'inheritance-tax-canada',
  title: 'Inheritance Tax in Canada: Who Pays and What the Estate Owes',
  excerpt:
    'Canada has no inheritance tax, but the CRA can tax RRSPs, RRIFs and capital gains on the final return. See 2026 examples, deadlines and exceptions.',
  content,
  }),
  youtubeId: 'ctTV8iwQnP4',
  youtubeTitle: '6 Mistakes Families Make When Someone Dies',
  youtubeUploadDate: '2026-12-31T06:00:00-05:00',
  youtubeDuration: 'PT13M9S',
};
