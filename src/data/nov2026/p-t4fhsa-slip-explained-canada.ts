import { batchFooter, batchPost } from './types';

const D = '2026-12-19';
const HUB = '/category/taxes/forms-slips/';
const REP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/reporting-fhsa-activities-income-benefit-return.html';
const FILL = 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/first-home-savings-account/filling-out-t4fhsa-slip.html';
const SLIP = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t4fhsa/t4fhsa-fill-25e.pdf';
const L129 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12905.html';
const WD = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/withdrawals-transfers-out-your-fhsas.html';

const disclaimer = `General education, not tax advice. Box meanings are from the 2025 T4FHSA slip, the CRA page on filling out the slip, the reporting page for the 2025 tax year, line 12905, and the withdrawals page, all read December 19, 2026. The reporting page says its Schedule 15 instructions are for the 2025 tax year. The illustration contributions and withdrawals are not a real slip. Annual and lifetime FHSA limits are not restated here. Talk to a tax professional about your own FHSA.`;

const content = `<div class="container">

    <div class="hook">
        A T4FHSA is a list of account events, not a single income box. <span class="highlight">Box 18 is contributions, box 20 is a qualifying withdrawal, and box 22 is the withdrawal that becomes income.</span> The slip sits in the <a href="${HUB}">CRA forms, lines and slips</a> hub.
    </div>

    <p>A T4FHSA, First Home Savings Account Statement, reports FHSA activity for the year. For a 2025 slip, the <a href="${SLIP}">slip instructions</a> say box 18 goes on line 68935 of Schedule 15, box 20 goes on line 68960 of Schedule 15, and box 22 goes on line 12905 of the return. A qualifying withdrawal is not taxable. A taxable withdrawal is.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Schedule 15 is required if you opened an FHSA, contributed, transferred, withdrew, or claimed the FHSA deduction. Box 18 is reported even if you do not deduct the contribution this year.</li>
            <li>Box 20 is a qualifying withdrawal to buy or build a qualifying home. It is reported on Schedule 15 and is not entered as taxable FHSA income.</li>
            <li>Box 22 is a taxable withdrawal. Line 12905 also includes box 26 when the amount deemed received on cessation relates to your own FHSA.</li>
            <li>Designated withdrawals and designated transfers, boxes 38 and 36, are the excess-contribution cleanup. They are not the same as a taxable withdrawal.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the slip reports</a></li>
            <li><a href="#table">Boxes and lines</a></li>
            <li><a href="#sch">Schedule 15</a></li>
            <li><a href="#qual">Qualifying versus taxable</a></li>
            <li><a href="#designated">Designated amounts and transfers</a></li>
            <li><a href="#errors">Common errors</a></li>
            <li><a href="#example">A labelled slip</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What does a T4FHSA report?</h2>
    <p>The issuer reports totals for each FHSA. The <a href="${REP}">reporting page</a> says the holder is responsible for tracking all FHSA activity, and that an incorrect slip has to be fixed with the issuer, who then sends an amended slip to the CRA. The slip covers contributions, qualifying withdrawals, taxable withdrawals, beneficiary distributions, cessation amounts, property used as security, tax deducted, RRSP transfers in, and designated transfers or withdrawals out.</p>
    <p>The FHSA itself, including opening rules and the transfer of an unused account to an RRSP, is on <a href="/blog/fhsa-transfer-to-rrsp-canada/">moving an unused FHSA to an RRSP</a> and the <a href="/blog/fhsa-guide/">FHSA guide</a>. A later home purchase can also involve the <a href="/blog/first-time-home-buyers-tax-credit-canada/">first-time home buyers' tax credit</a>, which is a credit rather than a slip box. Employment income still arrives on a <a href="/blog/t4-slip-explained-canada/">T4</a>. This page is the FHSA slip and the return lines. Contribution limits are not restated, because this draft did not re-open the participation-room page.</p>
    <div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 19, 2026 box-to-line table from the 2025 T4FHSA slip and the CRA reporting page, plus a labelled slip with $8,000 in box 18, $0 in box 20 and $1,500 in box 22, of which only the $1,500 is income on line 12905.</div>

    <h2 id="table">Which T4FHSA box goes where?</h2>
    <p>Box 18 goes on Schedule 15, box 20 is a qualifying withdrawal reported on Schedule 15, and box 22 is taxable income on line 12905. The table routes the other boxes.</p>
    <div class="table-wrapper">
        <table>
            <caption>T4FHSA boxes from the 2025 slip and the CRA reporting page, read December 19, 2026. Schedule 15 line numbers are the 2025 instructions on that page.</caption>
            <thead>
                <tr><th>Box</th><th>What it is</th><th>Where it goes</th></tr>
            </thead>
            <tbody>
                <tr><td>18</td><td>Contributions</td><td>Schedule 15, line 68935, and line 1 of the schedule</td></tr>
                <tr class="highlight-row"><td>20</td><td>Qualifying withdrawals</td><td>Schedule 15, line 68960. Not taxable</td></tr>
                <tr><td>22</td><td>Taxable withdrawals</td><td>Line 12905</td></tr>
                <tr><td>24</td><td>Beneficiary distributions</td><td>Line 12906</td></tr>
                <tr><td>26</td><td>Amount deemed received on cessation</td><td>Line 12905 for your own FHSA; line 12906 for a beneficiary at the end of the exempt period</td></tr>
                <tr><td>28</td><td>Security for a loan</td><td>Line 12906</td></tr>
                <tr><td>30</td><td>Income tax deducted</td><td>Line 43700</td></tr>
                <tr><td>32 and 34</td><td>RRSP and spousal RRSP transfers in</td><td>Schedule 15, line 18 of the 2025 instructions</td></tr>
                <tr><td>36</td><td>Designated RRSP or RRIF transfers out</td><td>Schedule 15</td></tr>
                <tr><td>38</td><td>Designated withdrawals</td><td>Schedule 15, line 6 of the 2025 instructions</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="sch">When do you file Schedule 15?</h2>
    <p>The reporting page says to fill out Schedule 15 if you opened your first FHSA in the year, contributed, transferred property from an RRSP to an FHSA, made a designated withdrawal or transfer, made a qualifying withdrawal, claimed the FHSA deduction on line 20805, or became a successor holder and kept the FHSA as your first FHSA. Opening the account and doing nothing else still requires the box for opening the first FHSA, even if the rest of the schedule is blank.</p>
    <p>Line 1 of the 2025 schedule is total contributions, from box 18 of all T4FHSA slips, including contributions you are not deducting this year. The page warns that omitting them can cause the CRA to reduce or disallow a later deduction. The deduction claimed for the year goes on line 20805. You do not have to deduct every contribution in the year of contribution. Unused deductible amounts can be carried forward. That carry-forward is a Schedule 15 calculation, not a second slip.</p>

    <h2 id="qual">What is the difference between box 20 and box 22?</h2>
    <p>Box 20 is a qualifying withdrawal: money taken out to buy or build a qualifying home when the conditions are met. The <a href="${WD}">withdrawals page</a> says a qualifying withdrawal is not included in income. The conditions include the first-time home buyer test used for withdrawals, which is different from the test used to open an FHSA, and a written agreement to buy or build a qualifying home with acquisition or completion before October 1 of the following year. A qualifying home is a housing unit in Canada.</p>
    <p>Box 22 is a taxable withdrawal: an amount withdrawn for any purpose other than a qualifying withdrawal, a designated amount, or an amount otherwise included in income. The <a href="${FILL}">issuer instructions</a> say not to put non-resident taxable withdrawals in box 22. Those go on an NR4. For a resident, box 22 is income on line 12905. The <a href="${L129}">line 12905 page</a> says to enter the total of box 22 from all T4FHSA slips, plus box 26 when the cessation amount relates to your own FHSA. Qualifying withdrawals used to buy a qualifying first home are not included.</p>

    <h2 id="designated">What are designated amounts and transfers?</h2>
    <p>A designated withdrawal or designated transfer is the route for an excess FHSA amount. The withdrawals page says a designated withdrawal and a designated transfer can come out without the tax that applies to an ordinary taxable withdrawal, when the excess rules are met. Box 38 reports designated withdrawals. Box 36 reports designated transfers to an RRSP or RRIF. Those amounts are reported on Schedule 15. They are not entered on line 12905 as if they were box 22.</p>
    <p>A transfer from an RRSP to an FHSA is reported in boxes 32 and 34. That transfer is not a contribution in the ordinary sense, and it is not income. It uses FHSA participation room under the FHSA rules. This page does not restate the room calculation. If the slip shows a transfer and Schedule 15 is omitted, the participation-room notice can be wrong.</p>

    <h2 id="errors">Which filing errors show up most often?</h2>
    <p>The usual errors are treating a qualifying withdrawal as income, omitting box 22 because tax was withheld, and skipping Schedule 15 when no deduction is claimed this year. The list below is the check.</p>
    <ul>
        <li>Treating box 20 as taxable income because cash left the account.</li>
        <li>Leaving box 22 off line 12905 because tax was already withheld in box 30.</li>
        <li>Reporting only the deducted contribution, and omitting box 18 amounts carried forward.</li>
        <li>Skipping Schedule 15 because no deduction is claimed this year.</li>
        <li>Putting a designated withdrawal on line 12905.</li>
        <li>Ignoring box 26 after the account ceased to be an FHSA.</li>
        <li>Assuming the first-time buyer test for opening the account is the same test for a qualifying withdrawal.</li>
    </ul>
    <ol>
        <li>Collect every T4FHSA for the year.</li>
        <li>Add box 18 amounts and enter them on Schedule 15 even if the deduction is deferred.</li>
        <li>Enter box 20 on Schedule 15 and do not add it to income.</li>
        <li>Enter box 22, and any applicable box 26, on line 12905.</li>
        <li>Claim box 30 on line 43700.</li>
        <li>Ask the issuer for an amended slip if a box is wrong.</li>
    </ol>
    <ul class="checklist">
        <li>Schedule 15 attached if any listed FHSA event happened.</li>
        <li>Qualifying withdrawal documents kept: agreement, dates, and the slip.</li>
        <li>Taxable withdrawal included in income even though tax was withheld.</li>
        <li>Contribution room checked against the notice of assessment, not against memory.</li>
    </ul>

    <h2 id="example">How does a labelled slip land on the return?</h2>
    <p>In this illustration, box 18 is reported on Schedule 15 and is not income, while box 22 is the amount that lands on line 12905. The withheld tax is a credit, not a reduction of that income.</p>
    <div class="example-box">
        <strong>Example: illustration T4FHSA for the 2025 tax year</strong>
        <div class="example-calculation">
            <div class="line"><span>Box 18 contributions</span><span>$8,000</span></div>
            <div class="line"><span>Box 20 qualifying withdrawals</span><span>$0</span></div>
            <div class="line"><span>Box 22 taxable withdrawals</span><span>$1,500</span></div>
            <div class="line"><span>Box 30 tax deducted</span><span>$150</span></div>
            <div class="line total"><span>Income on line 12905</span><span>$1,500</span></div>
        </div>
        <p>The $8,000 is reported on Schedule 15. It is not income. The $1,500 is income because it is a taxable withdrawal. The $150 is a credit against tax owing, not a reduction of the $1,500. The $150 is 10 percent of $1,500 only as an illustration label. The actual withholding depends on the payment and the issuer. This illustration does not calculate the FHSA deduction.</p>
    </div>
    <div class="warning-box">
        <strong>Watch out:</strong> A withdrawal that fails the qualifying-withdrawal conditions can become a taxable withdrawal even if the money was used for a home. The slip box is the issuer's classification. If the classification is wrong, fix the slip. Do not silently move box 22 to box 20 on the return.
    </div>

    <h2>How do transfers and account closure show up?</h2>
    <p>An FHSA can receive a transfer from an RRSP, and it can send a designated transfer to an RRSP or RRIF. Those movements are not ordinary contributions and not ordinary taxable withdrawals. The slip separates them so Schedule 15 can track participation room. If the slip shows a transfer in and the return treats it as a new cash contribution, the deduction and the room can both be wrong. Match the box before choosing the schedule line.</p>
    <p>Closing the account, or letting it cease to be an FHSA, can create an amount deemed received. The reporting page puts that amount on line 12905 when it relates to your own FHSA, and on line 12906 when a beneficiary is entitled to property left at the end of the exempt period. A closure is therefore a filing event even if no cash withdrawal was requested. Ask the issuer for the T4FHSA for the year of closure, not only for years with contributions.</p>
    <p>Beneficiary distributions are also separate from the holder's own withdrawals. Box 24 is reported on line 12906. A surviving spouse or common-law partner may have options that change the tax result, but those options are not chosen by leaving the slip off the return. Report the slip, then apply the death rules on the CRA FHSA pages if they apply.</p>
    <p>More than one FHSA can produce more than one slip. Schedule 15 uses totals. Add box 18 across slips, add box 20 across slips, and add box 22 across slips. A qualifying withdrawal from one account does not make a withdrawal from another account qualifying. Each withdrawal keeps its own box.</p>
    <div class="tip-box">
        <strong>Pro tip:</strong> Save the purchase agreement and the closing date with the T4FHSA for the year of a qualifying withdrawal. The slip shows the box. The documents show why the withdrawal met the conditions if the CRA asks later.
    </div>
    <p>Tax withheld on a taxable withdrawal does not settle the tax. The withdrawal is added to other income, and the withheld amount is a credit. A person with employment income can owe more than the amount withheld, especially if the withdrawal pushed income into a higher bracket. Instalments are a separate question for a later year. The slip year is the year the withdrawal happened.</p>
    <p>If no slip arrives and the account had activity, ask the issuer before filing. The CRA cannot provide the slip until the issuer has sent it. An estimate from the annual statement is allowed if filing cannot wait, with a note naming the issuer. When the slip arrives, correct any difference. Do not leave FHSA activity off the return because the PDF was late.</p>

    <h2>Frequently asked questions</h2>
    <h3>Where does T4FHSA box 18 go?</h3>
    <p>On Schedule 15. The 2025 slip says to enter box 18 on line 68935. The reporting page says line 1 of Schedule 15 is total contributions, including amounts not deducted this year.</p>
    <h3>Is a qualifying withdrawal taxable?</h3>
    <p>No. Box 20 is reported on Schedule 15. Line 12905 says not to include qualifying withdrawals used to purchase a qualifying first home.</p>
    <h3>Where does box 22 go?</h3>
    <p>On line 12905. Tax deducted in box 30 goes on line 43700. Withholding does not remove the income.</p>
    <h3>Do I file Schedule 15 if I only opened an FHSA?</h3>
    <p>Yes, if you opened your first FHSA in the year. The reporting page says to tick the opening box and attach the schedule even if there were no contributions, transfers or qualifying withdrawals.</p>
    <h3>What is a designated withdrawal?</h3>
    <p>It is a withdrawal of an excess FHSA amount. It is reported in box 38 and on Schedule 15. It is not the same as a taxable withdrawal in box 22.</p>
    <h3>What if the slip is wrong?</h3>
    <p>Work with the issuer. The issuer must send an amended T4FHSA to the CRA. Do not file a homemade correction of the box without that amendment if the slip is the document the CRA has.</p>
    <h3>Does this page state the FHSA contribution limit?</h3>
    <p>No. The annual and lifetime limits were not re-read for this slip guide. Use the CRA FHSA participation pages and your notice of assessment for the room that applies to your year.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${REP}">CRA: reporting FHSA activities on your return</a>, reviewed December 19, 2026</li>
        <li><a href="${FILL}">CRA: filling out the T4FHSA slip</a>, reviewed December 19, 2026</li>
        <li><a href="${SLIP}">CRA: T4FHSA slip, 2025</a>, reviewed December 19, 2026</li>
        <li><a href="${L129}">CRA: line 12905 taxable FHSA income</a>, reviewed December 19, 2026</li>
        <li><a href="${WD}">CRA: withdrawals and transfers out of FHSAs</a>, reviewed December 19, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/fhsa-transfer-to-rrsp-canada/">Moving an unused FHSA to an RRSP</a></li>
        <li><a href="/blog/fhsa-guide/">FHSA guide</a></li>
        <li><a href="/blog/t4-slip-explained-canada/">T4 slip explained</a></li>
        <li><a href="/blog/t3-slip-explained-canada/">T3 slip explained</a></li>
        <li><a href="/blog/first-time-home-buyers-tax-credit-canada/">First-time home buyers' tax credit</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The FHSA slip is one schedule on a return that has other slips too.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks through the deductions and slips that change a refund, including registered-account reporting. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/fhsa-guide/">FHSA guide</a> &middot; <a href="/blog/fhsa-transfer-to-rrsp-canada/">FHSA transfer to an RRSP</a> &middot; <a href="/blog/t4rsp-t4rif-slip-explained-canada/">T4RSP and T4RIF slips</a> &middot; <a href="/blog/t4-slip-explained-canada/">T4 slip explained</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const t4fhsaSlipExplainedCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 't4fhsa-slip-explained-canada',
  title: 'T4FHSA Slip Explained: Contributions, Withdrawals and Schedule 15',
  excerpt:
    'A T4FHSA reports FHSA activity. Box 18 contributions go on Schedule 15, box 20 qualifying withdrawals are not taxable, and box 22 taxable withdrawals go on line 12905. File Schedule 15 when the account was used.',
  content,
});
