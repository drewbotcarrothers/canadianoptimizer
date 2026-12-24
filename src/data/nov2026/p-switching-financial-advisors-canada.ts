import { batchFooter, batchPost } from './types';

const D = '2026-12-24';
const HUB = '/category/investing/hands-off/';
const CIRO = 'https://www.ciro.ca/office-investor/investing-basics/transferring-accounts-between-firms';
const TFSA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/transfer.html';
const RRSP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/transferring/property-unmatured-rrsp.html';
const T2033 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2033.html';
const OSC_DSC = 'https://www.osc.ca/en/news-events/news/osc-implement-ban-deferred-sales-charge-option-harmonizing-rule-across-canada';
const NRS = 'https://www.aretheyregistered.ca/';

const disclaimer = `General education, not tax or investment advice. Transfer mechanics, the 10-day timing, the $35 to $150 fee range, and non-transferable securities are from CIRO's transfer page. TFSA and RRSP direct-transfer rules are from CRA pages, including Form T2033. The DSC ban date is from the OSC. Dollar results in the labelled examples are illustrations, including CRA's own TFSA over-contribution example, which is the agency's illustration. Confirm the current CIRO and CRA pages, and the receiving firm's transfer form, before you move an account.`;

const content = `<div class="container">

    <div class="hook">
        Cashing out an RRSP to "move it yourself" is how a transfer becomes a taxable withdrawal. <span class="highlight">The receiving firm starts the transfer. An in-kind move keeps the holdings, and a do-it-yourself TFSA shuffle can create a 1% monthly tax.</span> The advice map sits in the <a href="${HUB}">hands-off investing hub</a>.
    </div>

    <p>Switching financial advisors in Canada is an account transfer, not a withdrawal. CIRO says the process usually takes about 10 days and that transfer-out fees range from $35 to $150 at most Canadian institutions. The CRA says a direct TFSA transfer does not affect contribution room. An RRSP amount received in cash is income, and a direct transfer is how the tax is deferred.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>CIRO: you do not have to call the old advisor to start the move. Open the same account type at the new firm and let the receiving firm request the transfer.</li>
            <li>In-kind transfers move securities without selling them. Cash transfers sell first. Partial transfers move only named cash or holdings.</li>
            <li>Proprietary funds, private placements, annuities and bankrupt securities may not transfer. The old firm must transfer what it can and ask what you want to do with the rest.</li>
            <li>CRA: do not withdraw from a TFSA and recontribute it yourself. That is a new contribution and can create a 1% monthly tax on an excess amount.</li>
            <li>CRA: if you receive an unmatured RRSP payment in cash or by cheque, you include it in income and cannot transfer it later on a tax-deferred basis.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: CIRO's in-kind, cash and partial transfer paths across TFSA, RRSP, RRIF, FHSA and non-registered accounts, plus CRA's direct-transfer rules and a labelled checklist that keeps proprietary bank funds from being sold by accident.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#start">How does an account transfer start?</a></li>
            <li><a href="#kinds">In-kind, cash or partial?</a></li>
            <li><a href="#accounts">TFSA, RRSP, RRIF, FHSA and non-registered accounts</a></li>
            <li><a href="#proprietary">What if the bank fund cannot move in kind?</a></li>
            <li><a href="#fees">Transfer-out fees and reimbursement</a></li>
            <li><a href="#examples">Worked tax examples</a></li>
            <li><a href="#steps">Step-by-step checklist</a></li>
            <li><a href="#mistakes">Common mistakes</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="start">How does an account transfer start?</h2>
    <p>The receiving firm starts it. <a href="${CIRO}">CIRO's transfer page</a> says that in most cases the transfer is almost entirely electronic, usually takes about 10 days, and depends on the investments in the account. You open the matching account type at the new firm, sign its transfer form, and the new firm contacts the old firm. You do not need to cash out, and you do not need to call the old advisor to begin.</p>
    <p>CIRO lists three common reasons to move: the advisor changes firms, the advisor retires, or you want a change because of service, fees or consolidation. If the advisor moves, you can stay, follow the advisor, or choose a new firm. CIRO says you should not simply follow the advisor. Ask what products the new firm offers, whether the shelf is proprietary, and what the short-term and long-term costs are.</p>
    <p>Before you move, check that the new firm and advisor are registered on the <a href="${NRS}">National Registration Search</a>. A lower fee at an unregistered person is not a transfer. It is a different problem. The existing leave-your-advisor guide covers the same CIRO page at a first-read level. This page is the account-by-account tax checklist.</p>

    <h2 id="kinds">Should the transfer be in-kind, cash or partial?</h2>
    <p>In-kind, when the holdings can move. CIRO defines an in-kind transfer as moving investments as they are, without selling them, avoiding tax consequences and market exposure during the transfer. A cash transfer sells the holdings, moves the cash, and leaves you to reinvest. A partial transfer moves named cash or named investments, not the whole account.</p>
    <p>In-kind is the default for a non-registered account, because a sale can trigger a capital gain. It is also the default for registered accounts, because selling is unnecessary if the new firm can hold the same securities. Cash is the fallback when a holding cannot move. Ask the receiving firm, before you sign, which holdings it can accept in kind.</p>
    <p>Market exposure during a cash transfer is a second cost. If the account is sold and the cash sits for days, you can miss a market move in either direction. In-kind avoids that gap. CIRO says a transfer usually takes about 10 days. Plan for that window. Do not also withdraw cash for spending in the same week unless you intend a taxable withdrawal.</p>

    <div class="table-wrapper">
        <table>
            <caption>Transfer types, from CIRO's page read December 24, 2026</caption>
            <thead>
                <tr><th>Type</th><th>What moves</th><th>Tax and market effect</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>In-kind</td><td>Securities as they are</td><td>No sale; avoids capital gains and time out of the market</td></tr>
                <tr><td>Cash</td><td>Sale proceeds</td><td>A sale in a non-registered account can be taxable; cash is out of the market</td></tr>
                <tr><td>Partial</td><td>Named cash or named holdings</td><td>Same tax logic on the piece that moves</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is CIRO's three methods. The receiving firm's form will ask which one you want. Choose in-kind unless a holding cannot move.</p>

    <h2 id="accounts">What changes by account type?</h2>
    <p>The tax rule changes. The transfer mechanic does not: same account type, receiving firm requests the move.</p>
    <p><a href="${TFSA}">The CRA's TFSA transfer page</a> says to ask the receiving institution to do a direct transfer. The funds moved will not affect contribution room, and you avoid tax implications. Most institutions offer in-kind, cash and partial TFSA transfers. Do not withdraw and recontribute yourself. That is a new contribution. If it exceeds unused room, the excess is taxed at 1% a month until removed. The CRA's illustration uses a $50,000 do-it-yourself move and a $500 monthly tax. Those figures are the agency's example, not yours.</p>
    <p><a href="${RRSP}">The CRA's unmatured RRSP page</a> says property can be transferred directly to another RRSP, a RRIF, an RPP, a PRPP, an SPP, an ALDA or an FHSA, within the rules on that page. If you receive the payment in cash or by cheque, you include it in income and cannot later transfer it on a tax-deferred basis. <a href="${T2033}">Form T2033</a> records a direct transfer from an RRSP or RRIF. The institution may use other documents, but it must confirm the transfer details. Amounts cannot be transferred to an RRSP if you were over 71 at the end of the tax year.</p>
    <p>A RRIF transfer follows the same direct-transfer idea: keep it a transfer, not a withdrawal, unless you intend to take taxable income. An FHSA transfer should likewise be a direct transfer between FHSAs, not a withdrawal and recontribution. CIRO says locked-in plans can usually be transferred the same way as a TFSA or RRSP. Non-registered accounts have no contribution room, but a cash sale can create a capital gain. In-kind is how you avoid that sale.</p>
    <p>CIRO says a transfer of the same account type is not a contribution or a withdrawal. RRSP and TFSA room stay the same. That is the sentence to remember when a bank suggests "just withdraw and redeposit."</p>

    <h2 id="proprietary">What if a proprietary bank fund cannot move in kind?</h2>
    <p>The old firm transfers what it can and asks what you want to do with the rest. CIRO lists securities that may be unable to transfer: proprietary products sold exclusively by the old firm, private placements, annuities, and bankrupt securities. You generally have two choices: sell the non-transferable security and transfer the cash, or leave the security with the old firm.</p>
    <p>Selling a proprietary mutual fund in a registered account is usually not a taxable event, but it can still have product costs, including any remaining DSC schedule on a purchase made before June 1, 2022. The <a href="${OSC_DSC}">OSC</a> said old DSC schedules could run their course. Selling the same fund in a non-registered account can trigger a capital gain. Ask for the adjusted cost base before you agree to a cash transfer.</p>
    <p>Leaving the fund behind keeps a stub account at the old firm. That can be rational if the DSC schedule is short and the tax cost of selling is high. It is messy if you wanted a clean break. Ask the new firm to list, in writing, which holdings it will accept in kind before you sign. Bank mutual funds that exist only on that bank's shelf are the usual problem. Open-architecture ETFs and many third-party funds move more easily.</p>

    <h2 id="fees">What do transfer-out fees cost, and who reimburses them?</h2>
    <p>CIRO says firms may charge a transfer-out fee, ranging from $35 to $150 for most Canadian institutions, and that some receiving firms will cover the fee. Ask the new firm, in writing, whether it reimburses transfer-out fees, up to what amount, and what proof it needs. A reimbursement policy can change. Do not rely on a blog summary of a firm's current offer. This page does not list current brokerage promotions, because those pages change and were not the official source for the fee range. CIRO's $35 to $150 range is the official figure used here.</p>
    <p>Account-closure fees and delays are also possible. CIRO says non-transferable securities can make a transfer take longer. A fee of $150 is small next to a taxable RRSP withdrawal. Do not cash out to avoid a transfer fee.</p>

    <h2 id="examples">What do labelled tax examples look like?</h2>
    <p>They show the cost of doing the move yourself. CRA's TFSA figures are the agency's illustration. The RRSP figures below are illustrations.</p>

    <div class="example-box">
        <strong>Example: CRA's TFSA do-it-yourself transfer illustration</strong>
        <div class="example-calculation">
            <div class="line"><span>Amount withdrawn and recontributed, CRA illustration</span><span>$50,000</span></div>
            <div class="line"><span>Monthly tax rate on the excess</span><span>1%</span></div>
            <div class="line total"><span>Monthly tax until the excess is removed</span><span>$500</span></div>
        </div>
        <p>The CRA says Alexis withdrew $50,000 and contributed it to a new TFSA herself, creating a $50,000 excess and a $500 monthly tax. A direct transfer would have avoided that result. Use a direct transfer.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration RRSP cash-out versus direct transfer</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration RRSP balance cashed out</span><span>$80,000</span></div>
            <div class="line"><span>Illustration tax if treated as income</span><span>Taxable withdrawal</span></div>
            <div class="line total"><span>Direct transfer, CRA rule</span><span>Not included in income</span></div>
        </div>
        <p>The $80,000 balance is an illustration. The CRA says a cash or cheque payment from an unmatured RRSP is income, and a direct transfer is how the tax is deferred. Do not cash out to change advisors.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration non-registered sale of a proprietary fund</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration market value</span><span>$40,000</span></div>
            <div class="line"><span>Illustration adjusted cost base</span><span>$28,000</span></div>
            <div class="line total"><span>Illustration capital gain if sold</span><span>$12,000</span></div>
        </div>
        <p>The $40,000 and $28,000 figures are illustrations. If the fund cannot move in kind and you sell it in a non-registered account, the gain is taxable. Leaving the fund at the old firm, or waiting until a lower-gain year, can be cheaper than an automatic cash transfer. Ask for the ACB first.</p>
    </div>

    <h2 id="steps">What is the step-by-step Canadian checklist?</h2>
    <p>Open the same account type at the new firm, ask for an in-kind transfer, and let the receiving firm request the move. Do not withdraw registered money and redeposit it yourself.</p>
    <ol>
        <li>Decide why you are leaving, and check the new firm on the National Registration Search.</li>
        <li>Open the same account types at the new firm: TFSA to TFSA, RRSP to RRSP, RRIF to RRIF, FHSA to FHSA, non-registered to non-registered.</li>
        <li>Ask the new firm which holdings it can accept in kind, including proprietary bank funds.</li>
        <li>Choose in-kind unless a holding cannot move. Do not withdraw and recontribute.</li>
        <li>Sign the receiving firm's transfer form. Let that firm request the transfer.</li>
        <li>Ask the new firm whether it reimburses the old firm's transfer-out fee.</li>
        <li>For any holding that cannot move, get the ACB, any remaining DSC schedule, and a written choice: sell or leave behind.</li>
        <li>Wait for the transfer. CIRO says it usually takes about 10 days. Do not trade the same holdings at both firms in that window without asking.</li>
        <li>Confirm the new statements match the old holdings, and keep the transfer confirmation.</li>
        <li>If the transfer stalls, use the old firm's and new firm's complaint process, then CIRO if needed.</li>
    </ol>

    <div class="example-box">
        <strong>Script: what to tell the receiving firm</strong>
        <p>"Please start a direct, in-kind transfer of my TFSA, RRSP and non-registered account. Which holdings can you not accept in kind? Do you reimburse transfer-out fees, and up to what amount? If a proprietary fund must be sold, what is the adjusted cost base and any remaining deferred sales charge? Please confirm that registered-account room will not be affected." Fill the blanks with written answers.</p>
    </div>

    <h2 id="mistakes">Common mistakes</h2>
    <div class="warning-box">
        <strong>Watch out:</strong>
        <p>The expensive mix-up is withdrawing an RRSP or TFSA and redepositing it yourself. The CRA treats that as a withdrawal and a new contribution. Another mix-up is agreeing to a cash transfer of a non-registered proprietary fund without checking the capital gain. A third is opening the wrong account type, such as moving RRSP money into a TFSA. A fourth is following an advisor to a new firm without checking the product shelf and the fees. A fifth is missing a remaining DSC schedule on an old fund.</p>
    </div>
    <p>A tax professional can price a taxable sale. The receiving firm's transfer desk can list non-transferable holdings. This page is education. The brokerage-transfer guide covers TFSA and RRSP moves between self-directed firms. This page is the advisor-exit checklist.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Do I have to call my old advisor to switch firms?</h3>
    <p>No. CIRO says the receiving firm requests the transfer after you sign its form. You do not need to cash out or call the old advisor to start.</p>
    <h3>How long does an account transfer take in Canada?</h3>
    <p>CIRO says the process usually takes about 10 days, depending on the investments in the account. Non-transferable securities can make it longer.</p>
    <h3>Is an in-kind transfer taxable?</h3>
    <p>Not as a sale, because the securities move as they are. A cash transfer that sells holdings in a non-registered account can trigger a capital gain.</p>
    <h3>Can I withdraw my TFSA and deposit it at the new firm?</h3>
    <p>You can, and it is the expensive path. The CRA says that is not a direct transfer. It is a new contribution and can create a 1% monthly tax on an excess amount.</p>
    <h3>What happens if I cash out my RRSP to move it?</h3>
    <p>The CRA says a cash or cheque payment from an unmatured RRSP is included in income and cannot later be transferred on a tax-deferred basis. Use a direct transfer and Form T2033 or the institution's equivalent.</p>
    <h3>What if my bank mutual fund cannot transfer in kind?</h3>
    <p>CIRO says the old firm transfers what it can and asks whether to sell the rest or leave it behind. Check tax and any remaining DSC schedule before you sell.</p>
    <h3>How much is a transfer-out fee?</h3>
    <p>CIRO says transfer-out fees range from $35 to $150 for most Canadian institutions. Some receiving firms cover the fee. Ask the new firm in writing.</p>
    <h3>Does a transfer use TFSA or RRSP contribution room?</h3>
    <p>No, if it is a direct transfer of the same account type. CIRO says room stays the same. A do-it-yourself TFSA withdrawal and recontribution is not that transfer.</p>

    <p>A clean transfer is paperwork. A cash-out is a tax event. Keep those two paths separate. After the move, compare <a href="/blog/robo-advisor-vs-bank-advisor-canada/">robo-advisor and bank-advisor costs</a>, read <a href="/blog/mutual-fund-mer-and-trailing-commissions-canada/">mutual-fund fees</a>, and use <a href="/blog/crm3-total-cost-reporting-canada/">CRM3 total cost reporting</a> when the 2026 report arrives.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CIRO}">CIRO: Transferring accounts between firms</a>, reviewed December 24, 2026</li>
        <li><a href="${TFSA}">CRA: Requesting a TFSA transfer</a>, reviewed December 24, 2026</li>
        <li><a href="${RRSP}">CRA: Property from an unmatured RRSP</a>, reviewed December 24, 2026</li>
        <li><a href="${T2033}">CRA: Form T2033, Direct Transfer</a>, reviewed December 24, 2026</li>
        <li><a href="${OSC_DSC}">OSC: Ban on the deferred sales charge option</a>, reviewed December 24, 2026</li>
        <li><a href="${NRS}">Canadian Securities Administrators: National Registration Search</a>, reviewed December 24, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/transfer-investment-account-leave-advisor-canada/">How to leave your advisor</a> — the shorter CIRO walkthrough this checklist extends.</li>
        <li><a href="/blog/transfer-tfsa-rrsp-between-brokerages/">Transfer a TFSA or RRSP between brokerages</a> — the self-directed version of the same tax line.</li>
        <li><a href="/blog/mutual-fund-mer-and-trailing-commissions-canada/">Mutual fund fees and the DSC ban</a> — old DSC schedules that can still matter on a sale.</li>
        <li><a href="/blog/robo-advisor-vs-bank-advisor-canada/">Robo-advisor versus bank advisor</a> — a common destination after leaving a bank fund.</li>
        <li><a href="/blog/crm3-total-cost-reporting-canada/">CRM3 total cost reporting</a> — the fee report that often prompts the switch.</li>
        <li><a href="/blog/fee-only-financial-planner-canada/">Fee-only financial planners</a> — advice after the accounts have moved.</li>
    </ul>

    <div class="cta-section">
        <p><strong>A direct transfer is paperwork. A cash-out is a tax return.</strong></p>
        <p>The Canadian Investing Guide covers account types, fees and the cost of switching. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">Get the Investing Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const switchingFinancialAdvisorsCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'hands-off',
  slug: 'switching-financial-advisors-canada',
  title: 'Switching Financial Advisors in Canada Without a Tax Hit',
  excerpt:
    'The receiving firm starts the transfer. CIRO says it usually takes about 10 days. A direct TFSA or RRSP transfer avoids a taxable do-it-yourself cash-out.',
  content,
});
