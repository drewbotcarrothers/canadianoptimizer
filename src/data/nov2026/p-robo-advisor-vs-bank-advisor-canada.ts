import { batchFooter, batchPost } from './types';

const D = '2026-12-24';
const HUB = '/category/investing/hands-off/';
const CFR = 'https://www.osc.ca/en/securities-law/instruments-rules-policies/3/31-103/csa-notice-amendments-ni-31-103-and-31-103cp-reforms-enhance-client-registrant-relationship-client';
const CFR_NOTICE = 'https://www.osc.ca/en/securities-law/instruments-rules-policies/3/31-368/joint-csaciro-staff-notice-31-368-client-focused-reforms-review-registrants-know-your-client-know';
const CFR_PDF = 'https://www.asc.ca/-/media/ASC-Documents-part-1/Regulatory-Instruments/2019/10/5483781-_-CSA-Notice-Amendments-to-NI-31-103.ashx';
const GSAM = 'https://www.getsmarteraboutmoney.ca/learning-path/working-with-an-advisor/8-questions-to-ask-an-advisor/';
const CIRO_TCR = 'https://www.ciro.ca/office-investor/investing-basics/total-cost-reporting-what-investors-need-know-2027';
const CIRO_XFER = 'https://www.ciro.ca/office-investor/investing-basics/transferring-accounts-between-firms';
const NRS = 'https://www.aretheyregistered.ca/';
const FSRA = 'https://www.fsrao.ca/industry/financial-planners-and-financial-advisors/approved-credentialing-bodies-and-credentials';

const disclaimer = `General education, not investment or tax advice. Registration and suitability language is from CSA Client Focused Reforms materials and GetSmarterAboutMoney. Cost-reporting dates are from CIRO. Transfer timing is from CIRO. Dollar results in the labelled 20-year examples are illustrations, including the fee rates, which are not a quote from any named robo-advisor or bank. Confirm the current fee page, Fund Facts, and registration record before you open or move an account.`;

const content = `<div class="container">

    <div class="hook">
        A bank advisor and a robo-advisor can both put you in a balanced portfolio. They do not have the same fee stack, the same product shelf, or the same legal duty. <span class="highlight">A mutual-fund dealing representative works under a suitability standard. A portfolio manager with discretion is the category that carries a fiduciary duty at common law.</span> The advice map sits in the <a href="${HUB}">hands-off investing hub</a>.
    </div>

    <p>A robo-advisor in Canada is usually a registered portfolio manager that builds an ETF portfolio from a questionnaire. A bank advisor is often a mutual-fund dealing representative selling the bank's funds. Client Focused Reforms require registrants to put the client's interest first when determining suitability. CIRO says Total Cost Reporting will show fund costs in dollars on the 2026 annual report, delivered in 2027.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Check registration on the National Registration Search. The category matters: dealing representative, advising representative, or portfolio manager.</li>
            <li>CSA Client Focused Reforms require a suitability determination that puts the client's interest first. The CSA has said those reforms do not themselves impose a fiduciary duty as the regulatory standard. Common-law fiduciary duty can still apply, especially to discretionary portfolio managers.</li>
            <li>All-in cost is the advice or management fee plus the product cost. A robo-advisor's fee sits on top of ETF MERs. A bank mutual fund's MER often includes a trailing commission.</li>
            <li>A proprietary shelf sells the firm's own funds. An open-architecture shelf can use third-party funds and ETFs. CIRO tells transferring clients to ask which shelf the firm uses.</li>
            <li>Ontario title rules are separate from securities registration. FSRA lists CIRO registration categories that can permit the Financial Advisor title.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: the registration-category split between a bank dealing representative and a robo portfolio manager, a proprietary-versus-open shelf test, and labelled 20-year wealth comparisons that add management fees to ETF MERs instead of quoting a single headline rate.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#roles">What is the difference in registration?</a></li>
            <li><a href="#duty">Suitability versus fiduciary duty</a></li>
            <li><a href="#fees">How do all-in fees compare?</a></li>
            <li><a href="#shelf">Proprietary versus open-architecture shelves</a></li>
            <li><a href="#examples">Worked 20-year examples</a></li>
            <li><a href="#switch">What if you want to switch?</a></li>
            <li><a href="#decide">Decision framework</a></li>
            <li><a href="#mistakes">Common mistakes</a></li>
            <li><a href="#checklist">Checklist</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="roles">What is the difference between a robo-advisor and a bank advisor?</h2>
    <p>The legal category and the product shelf. A robo-advisor in Canada is typically registered as a portfolio manager, or operates under a portfolio manager, and uses discretion to buy and rebalance a model portfolio after a know-your-client questionnaire. A bank branch advisor is often a mutual-fund dealing representative who recommends funds and must determine suitability, without taking discretion over the account. Some bank channels also offer discretionary managed accounts. Ask which service you are being offered.</p>
    <p><a href="${GSAM}">GetSmarterAboutMoney</a> tells clients to ask whether the person is registered, what products they offer, whether they offer only the firm's products, and how they are paid. Those four questions separate a bank mutual-fund conversation from a robo-advisor conversation. A robo-advisor usually offers a short menu of ETF portfolios. A bank advisor may offer the bank's mutual funds, GICs, and sometimes third-party funds. The shelf is a fact you can check.</p>
    <p>The existing robo-versus-financial-advisor guide on this site compares robos, advisors and planners in general. This page is narrower: robo-advisor versus bank advisor, with the registration category, the duty, and the proprietary shelf as the three tests.</p>

    <h2 id="duty">Is a bank advisor a fiduciary?</h2>
    <p>Not by title. Suitability is the regulatory standard for recommendations. The CSA's Client Focused Reforms enhanced that standard. Registrants must determine, on a reasonable basis, that an action is suitable and that it puts the client's interest first. Factors include know-your-client information, the product, concentration and liquidity, the impact of costs on returns, and a reasonable range of alternatives available through the firm.</p>
    <p>The CSA has also said the Client Focused Reforms do not impose a fiduciary duty on registrants as a regulatory standard of conduct. Courts can still find a common-law fiduciary duty on the facts. Discretionary portfolio managers have long been treated as fiduciaries at common law because the client has handed over investment decisions. A bank dealing representative who recommends a fund is usually in a suitability relationship, not a discretionary one. Ask, in writing, whether the account is discretionary.</p>
    <p>Client Focused Reforms also require firms to address conflicts of interest in the client's best interest. A proprietary shelf is a conflict if the firm's own fund pays the firm more than a third-party alternative. The suitability analysis has to consider costs and alternatives available through the firm. If the firm only offers its own high-cost funds, the "range of alternatives" is narrow. That is a reason to ask about the shelf, not a finding that every bank fund is unsuitable.</p>
    <p>In Ontario, <a href="${FSRA}">FSRA</a> lists Mutual Fund Dealing Representative, Registered Representative, Portfolio Manager and Associate Portfolio Manager as CIRO credentials that can permit the Financial Advisor title. Title permission is not the same as a fiduciary duty. Check both the title and the registration category.</p>

    <div class="table-wrapper">
        <table>
            <caption>Registration, duty and shelf, from CSA, CIRO and FSRA materials read December 24, 2026</caption>
            <thead>
                <tr><th>Channel</th><th>Typical registration</th><th>Typical duty</th><th>Typical shelf</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Robo-advisor</td><td>Portfolio manager, discretionary</td><td>Suitability under CFRs; fiduciary duty often applies at common law because of discretion</td><td>Usually a short ETF menu</td></tr>
                <tr><td>Bank mutual-fund advisor</td><td>Mutual-fund dealing representative</td><td>Suitability; put the client's interest first</td><td>Often proprietary bank funds</td></tr>
                <tr><td>Bank discretionary managed account</td><td>Portfolio manager or equivalent managed service</td><td>Discretion, with CFR suitability still applying</td><td>Depends on the mandate</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is a typical pattern, not a finding about a named firm. Confirm the registration category on the National Registration Search and the account agreement.</p>

    <h2 id="fees">How do all-in fees compare?</h2>
    <p>Add every layer. A robo-advisor charges a management fee, and the ETFs inside the portfolio have their own MERs. A bank mutual fund's MER often includes the trailing commission that pays for advice. Comparing a robo management fee with a bank fund MER is incomplete. Compare robo fee plus ETF MER with bank fund FER, and include any account fee.</p>
    <p><a href="${CIRO_TCR}">CIRO</a> says that beginning January 1, 2027, annual reports will show fund expenses in dollars and as a percentage. That report is the cleanest comparison tool once it arrives for 2026. Until then, Fund Facts and the robo-advisor's fee page are the documents. This page does not reprint named robo-advisor fee schedules, because those pages change and the existing robo-fee guides already track them. Use the live fee page on the day you decide.</p>
    <p>Sales tax can apply to some advice fees. Ask whether the quoted fee includes tax. A 0.50% fee plus tax is not a 0.50% fee. ETF MERs are inside the fund and are not a separate invoice. Both still reduce the return.</p>

    <h2 id="shelf">What is a proprietary shelf versus an open-architecture shelf?</h2>
    <p>A proprietary shelf is the firm's own products, or those of an affiliate. An open-architecture shelf includes third-party funds and ETFs. CIRO's transfer page tells clients to ask whether a firm offers only its own products or those of affiliates, and whether the approved list is proprietary, unaffiliated, or everything. That question belongs at the start of a bank relationship, not only at the exit.</p>
    <p>Proprietary funds can be perfectly suitable. They can also be expensive, and they can be hard to transfer in kind. CIRO lists proprietary products among securities that may be unable to transfer to another firm. A household that later wants a robo-advisor or a discount brokerage may have to sell the bank fund. In a non-registered account, that sale can be taxable. An open-architecture ETF portfolio usually moves more easily.</p>
    <p>Ask for the approved product list. If the list is only the bank's funds, ask why a lower-cost third-party fund or ETF is not available through that channel. The Client Focused Reforms require consideration of alternatives available through the firm. They do not require the firm to offer every product in Canada.</p>

    <h2 id="examples">What do labelled 20-year wealth comparisons look like?</h2>
    <p>They compound an illustration balance at an illustration return, then apply illustration all-in fees. The rates are illustrations, not a named firm's current schedule.</p>

    <div class="example-box">
        <strong>Example: illustration $150,000, 20 years, 5% return before fees</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration starting balance</span><span>$150,000</span></div>
            <div class="line"><span>Illustration bank-fund all-in cost</span><span>2.00%</span></div>
            <div class="line"><span>Illustration robo fee plus ETF MER</span><span>0.70%</span></div>
            <div class="line"><span>Illustration first-year bank-fund cost</span><span>$3,000</span></div>
            <div class="line"><span>Illustration first-year robo all-in cost</span><span>$1,050</span></div>
            <div class="line total"><span>Illustration first-year gap</span><span>$1,950</span></div>
        </div>
        <p>The 2.00% and 0.70% rates are illustrations. First-year cost is the rate times $150,000. Over 20 years the gap compounds. A flat 20-year sum of $1,950 is $39,000 if the balance never grew. Real drag is larger. Replace the illustration rates with the live fee page and Fund Facts.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration robo fee stack</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration robo management fee</span><span>0.50%</span></div>
            <div class="line"><span>Illustration ETF MER</span><span>0.20%</span></div>
            <div class="line total"><span>Illustration all-in robo cost</span><span>0.70%</span></div>
        </div>
        <p>The 0.50% and 0.20% figures are illustrations. A headline management fee is not the all-in cost. Add the ETF MER. Then compare with the bank fund's FER, not with the bank advisor's salary, which you do not see.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration 20-year first-year-gap floor</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration annual gap on $150,000</span><span>$1,950</span></div>
            <div class="line"><span>Years</span><span>20</span></div>
            <div class="line total"><span>Illustration 20-year floor, no compounding of the gap</span><span>$39,000</span></div>
        </div>
        <p>This floor understates compounding. It is a prompt to price both channels, not a forecast of your wealth. Service differences, tax, and behaviour also matter. A cheaper portfolio that you abandon in a crash is not cheaper in practice.</p>
    </div>

    <div class="chart-container">
        <h3>Illustration: first-year all-in cost on $150,000</h3>
        <div class="bar-chart">
            <div class="bar-item">
                <div class="bar-label">Robo</div>
                <div class="bar-wrapper"><div class="bar" style="width: 35%;"><span>$1,050</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">Bank</div>
                <div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>$3,000</span></div></div>
            </div>
        </div>
        <p>The bars use the illustration rates above. They are not a ranking of named firms. A bank discretionary account with a lower all-in fee would change the picture. Get the live numbers.</p>
    </div>

    <h2 id="switch">What if you want to move from a bank advisor to a robo-advisor?</h2>
    <p>Use a direct transfer. <a href="${CIRO_XFER}">CIRO</a> says the receiving firm starts the transfer, that it usually takes about 10 days, and that proprietary products may not move in kind. Ask the robo-advisor which bank funds it cannot accept. If a fund must be sold, check the tax in a non-registered account and any remaining DSC schedule on an old holding. Do not withdraw an RRSP or TFSA and redeposit it yourself. The switching guide is the full checklist.</p>
    <p>A robo-advisor will not replace a full financial plan. If you need tax, estate or insurance planning, a fee-only planner can write the plan and the robo-advisor can implement the portfolio. That split is often cheaper than a 2% mutual-fund MER, and it is a different service from a bank advisor who combines product sales with limited planning.</p>

    <h2 id="decide">Which channel fits?</h2>
    <p>The channel that fits is the one whose registration category, duty, shelf and all-in fee match the job. A managed ETF portfolio and a full financial plan are different jobs, and they can sit with different providers.</p>
    <div class="table-wrapper">
        <table>
            <caption>Choose the channel from the job, the duty and the all-in fee</caption>
            <thead>
                <tr><th>Situation</th><th>Likely fit</th><th>What you give up</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Want a low-cost managed ETF portfolio</td><td>Robo-advisor, after checking the all-in fee</td><td>A branch conversation and a proprietary fund menu</td></tr>
                <tr><td>Want a person at the bank and accept the fund shelf</td><td>Bank advisor, after reading Fund Facts</td><td>Often a higher all-in cost</td></tr>
                <tr><td>Need a written plan, will not pay an asset fee</td><td>Fee-only planner plus a robo or self-directed account</td><td>Ongoing bank-advisor contact</td></tr>
                <tr><td>Need discretion and a fiduciary relationship</td><td>Ask whether the account is a portfolio-manager mandate</td><td>A dealing-representative recommendation model</td></tr>
                <tr><td>Already hold proprietary bank funds</td><td>Price a transfer, including tax and transferability</td><td>A clean in-kind move, if the funds cannot transfer</td></tr>
            </tbody>
        </table>
    </div>

    <div class="flowchart">
        <div class="flow-node decision">Do you need a person to build a full financial plan, or a managed portfolio?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Plan: price a fee-only planner, then choose the implementation account.</div>
            <div class="flow-node result">Portfolio: compare robo all-in cost with the bank fund FER, and ask whether the account is discretionary.</div>
        </div>
    </div>
    <p>The flowchart splits planning from portfolio management. Many households need both, from two different providers.</p>

    <h2 id="mistakes">Common mistakes</h2>
    <div class="warning-box">
        <strong>Watch out:</strong>
        <p>The expensive mix-up is comparing a robo-advisor's management fee with a bank fund's MER and stopping there. Add the ETF MER to the robo fee. Another mix-up is assuming every advisor is a fiduciary. Suitability is the regulatory standard; discretion is the usual fiduciary fact. A third is ignoring a proprietary shelf until a transfer fails. A fourth is cashing out a registered account to move it. A fifth is treating Ontario's Financial Advisor title as proof of portfolio-manager registration.</p>
    </div>
    <p>Check <a href="${NRS}">National Registration Search</a> before you sign. A registered firm can still sell an expensive fund. Registration is the first check, not the last. This page is education.</p>

    <h2 id="checklist">Checklist</h2>
    <ul class="checklist">
        <li>Check registration and the category: dealing representative or portfolio manager.</li>
        <li>Ask whether the account is discretionary.</li>
        <li>Ask whether the shelf is proprietary, open, or mixed.</li>
        <li>Add every fee layer: advice or management fee, MER, TER, account fee, tax on the fee.</li>
        <li>Read Fund Facts for any mutual fund you are offered.</li>
        <li>Ask how conflicts, including proprietary pay, are handled.</li>
        <li>If you switch, use a direct transfer and ask which holdings cannot move in kind.</li>
        <li>When the 2026 total-cost report arrives, compare the dollar totals.</li>
    </ul>

    <div class="example-box">
        <strong>Script: what to ask a bank advisor and a robo-advisor</strong>
        <p>"What is your registration category? Is this account discretionary? Is the product shelf proprietary? What is the all-in annual cost in dollars and as a percentage, including fund MERs? How are you paid? What happens if I later transfer out: can these holdings move in kind?" Fill the blanks with written answers from each channel.</p>
    </div>

    <p>Cost, duty and shelf are the three tests. A channel that wins on one and loses on the other two is not automatically the right fit. Write the three answers down before you sign. Fund costs are in the <a href="/blog/mutual-fund-mer-and-trailing-commissions-canada/">mutual-fund fee guide</a>, the dollar report is <a href="/blog/crm3-total-cost-reporting-canada/">CRM3 total cost reporting</a>, and the exit path is <a href="/blog/switching-financial-advisors-canada/">switching financial advisors</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is a robo-advisor cheaper than a bank advisor in Canada?</h3>
    <p>Often, when the bank alternative is a high-MER mutual fund. Compare all-in cost: robo fee plus ETF MER, versus the bank fund's FER. Use live fee pages, not a remembered rate.</p>
    <h3>Is a bank advisor a fiduciary?</h3>
    <p>Not by title. A dealing representative works under suitability, including the Client Focused Reforms duty to put the client's interest first. A discretionary portfolio manager is the category where common-law fiduciary duty usually applies. Ask whether the account is discretionary.</p>
    <h3>What are Client Focused Reforms?</h3>
    <p>CSA reforms that enhanced know-your-client, know-your-product, suitability and conflict rules. Suitability determinations must put the client's interest first. The CSA has said the reforms do not themselves impose a fiduciary duty as the regulatory standard.</p>
    <h3>What is a proprietary product shelf?</h3>
    <p>A menu limited to the firm's own funds or an affiliate's funds. CIRO tells clients to ask whether a firm offers only proprietary products. Proprietary funds may also be hard to transfer in kind.</p>
    <h3>Do robo-advisors have to follow suitability rules?</h3>
    <p>Yes. Registered portfolio managers are subject to the Client Focused Reforms, including suitability and putting the client's interest first. Discretion does not remove those rules.</p>
    <h3>How do I check registration?</h3>
    <p>Use the National Registration Search. Confirm the firm and the individual, and the category of registration.</p>
    <h3>Will the 2026 fee report help me compare?</h3>
    <p>Yes. CIRO says that beginning January 1, 2027, annual reports will show fund costs in dollars and as a percentage. That is the first year many bank-fund investors will see the embedded cost beside the dealer fee.</p>
    <h3>Can I move from a bank fund to a robo-advisor without tax?</h3>
    <p>A direct transfer of a registered account does not use contribution room. A non-registered sale can trigger a capital gain, especially if a proprietary fund cannot move in kind. Ask before you sell.</p>

    <p>The comparison is a written one: registration, duty, shelf, and all-in cost. Keep those four answers with the account agreement.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${GSAM}">GetSmarterAboutMoney: 8 questions to ask an advisor</a>, reviewed December 24, 2026</li>
        <li><a href="${NRS}">Canadian Securities Administrators: National Registration Search</a>, reviewed December 24, 2026</li>
        <li><a href="${FSRA}">FSRA: Approved credentialing bodies and credentials</a>, CIRO registration titles, reviewed December 24, 2026</li>
        <li><a href="${CIRO_TCR}">CIRO: Total Cost Reporting, what investors need to know for 2027</a>, reviewed December 24, 2026</li>
        <li><a href="${CIRO_XFER}">CIRO: Transferring accounts between firms</a>, reviewed December 24, 2026</li>
        <li><a href="${CFR}">OSC: CSA Notice of Amendments, Client Focused Reforms</a>, October 3, 2019, reviewed December 24, 2026</li>
        <li><a href="${CFR_PDF}">CSA Notice of Amendments to NI 31-103, Client Focused Reforms (PDF)</a>, including the statement that the reforms do not impose a fiduciary duty as a regulatory standard, reviewed December 24, 2026</li>
        <li><a href="${CFR_NOTICE}">Joint CSA/CIRO Staff Notice 31-368, Client Focused Reforms</a>, December 10, 2025, reviewed December 24, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/robo-advisor-vs-financial-advisor-canada/">Robo-advisor versus financial advisor</a> — the broader comparison this bank-advisor page narrows.</li>
        <li><a href="/blog/best-robo-advisors-canada/">Best robo-advisors in Canada</a> — named fee pages, which this comparison does not reprint.</li>
        <li><a href="/blog/mutual-fund-mer-and-trailing-commissions-canada/">Mutual fund MER and trailing commissions</a> — what sits inside a bank fund's cost.</li>
        <li><a href="/blog/crm3-total-cost-reporting-canada/">CRM3 total cost reporting</a> — the dollar report that makes the comparison easier.</li>
        <li><a href="/blog/switching-financial-advisors-canada/">Switching financial advisors</a> — the transfer checklist.</li>
        <li><a href="/blog/fee-only-financial-planner-canada/">Fee-only financial planners</a> — planning without a product shelf.</li>
    </ul>

    <div class="cta-section">
        <p><strong>All-in cost, registration category, and the product shelf decide this comparison.</strong></p>
        <p>The Canadian Investing Guide covers robos, advisors, fees and account types. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">Get the Investing Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const roboAdvisorVsBankAdvisorCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'hands-off',
  slug: 'robo-advisor-vs-bank-advisor-canada',
  title: 'Robo-Advisor vs Bank Advisor in Canada: Fees and Duty',
  excerpt:
    'A robo-advisor is usually a discretionary portfolio manager. A bank advisor is often a dealing representative. Compare all-in fees, duty and the product shelf.',
  content,
});
