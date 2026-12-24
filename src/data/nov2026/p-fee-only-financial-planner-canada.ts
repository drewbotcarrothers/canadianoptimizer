import { batchFooter, batchPost } from './types';

const D = '2026-12-24';
const HUB = '/category/investing/hands-off/';
const CFP = 'https://www.fpcanada.ca/about-our-certifications/paths-to-certification/cfp-certification';
const QAFP = 'https://www.fpcanada.ca/about-our-certifications/paths-to-certification/qafp-certification';
const DIR = 'https://www.fpcanada.ca/planner-directory';
const FSRA = 'https://www.fsrao.ca/industry/financial-planners-and-financial-advisors/approved-credentialing-bodies-and-credentials';
const GSAM = 'https://www.getsmarteraboutmoney.ca/learning-path/working-with-an-advisor/8-questions-to-ask-an-advisor/';
const IT238 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it238r2/archived-fees-paid-investment-counsel.html';
const L22100 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22100-carrying-charges-interest-expenses.html';
const NRS = 'https://www.aretheyregistered.ca/';

const disclaimer = `General education, not financial, tax or investment advice. Certification rules are from FP Canada pages read December 24, 2026. Ontario title rules are from FSRA's approved-credential list. Tax treatment is from CRA line 22100 and archived Interpretation Bulletin IT-238R2. Dollar results in the labelled examples are illustrations, including the hourly, flat and 1% figures, which are not a published national fee schedule. Confirm the planner's current certification, the engagement letter, and the current CRA pages before you rely on a fee or a deduction.`;

const content = `<div class="container">

    <div class="hook">
        A planner who is paid only by you still has to be checked, scoped and priced. <span class="highlight">Fee-only means the client pays the fee. It does not, by itself, mean the fee is tax-deductible, or that the person is registered to manage investments.</span> The advice map sits in the <a href="${HUB}">hands-off investing hub</a>.
    </div>

    <p>A fee-only financial planner in Canada is paid by the client, by the hour, by the plan, or by retainer, rather than by product commission. FP Canada says CFP certification requires a national exam, three years of qualifying work, and a postsecondary degree. CRA line 22100 allows certain investment-counsel fees. IT-238R2 says general financial planning fees are not deductible under paragraph 20(1)(bb).</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Fee-only is a compensation model. CFP and QAFP are certifications. Registration is a third check, on the National Registration Search, if the person also advises on or trades securities.</li>
            <li>FP Canada: CFP certification needs Technical Education, the CFP Professional Education Program, a six-hour exam, three years of qualifying work, and a postsecondary degree, with listed exemptions.</li>
            <li>QAFP certification needs Fundamentals education, the QAFP program, a three-hour exam, one year of qualifying work, and a two-year diploma, with a five-year experience exemption.</li>
            <li>In Ontario, FSRA lists both CFP and QAFP as credentials that permit the Financial Planner title.</li>
            <li>CRA: fees for general financial counselling or planning are not deductible under 20(1)(bb). Eligible investment-counsel fees on non-registered accounts can be claimed on line 22100. Fees for RRSP, RRIF, TFSA and FHSA services cannot.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FP Canada's CFP and QAFP paths, Ontario title protection, and CRA's split between non-deductible planning fees and eligible investment-counsel fees, beside labelled break-even math against a 1% asset fee.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#define">What does fee-only mean?</a></li>
            <li><a href="#creds">What do CFP and QAFP certification require?</a></li>
            <li><a href="#title">Who can use the Financial Planner title in Ontario?</a></li>
            <li><a href="#tax">Are planning fees tax-deductible?</a></li>
            <li><a href="#fees">Hourly, flat and retainer fees</a></li>
            <li><a href="#examples">Worked break-even examples</a></li>
            <li><a href="#decide">Decision framework</a></li>
            <li><a href="#mistakes">Common mistakes</a></li>
            <li><a href="#checklist">Checklist</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="define">What does fee-only mean?</h2>
    <p>It means the client pays the planner, and the planner does not take product commissions. Fee-based often means a percentage of assets, sometimes with commissions still in the mix. Commission means the product pays the seller. Those labels are industry usage. The reliable test is the engagement letter: who pays, how much, and whether any product manufacturer pays anything on your file.</p>
    <p><a href="${GSAM}">GetSmarterAboutMoney</a>, the OSC's investor site, tells clients to ask how the advisor is paid: salary, commission, fee, or a combination, and whether the fee is hourly, annual, or a percentage of assets. That question belongs in the first meeting. A planner who will not put the compensation in writing is not ready to be hired.</p>
    <p>Fee-only planning is usually a written plan you implement yourself, at a discount brokerage or a robo-advisor. Ongoing discretionary management is a different service, usually from a registered portfolio manager. A planner who also sells funds is not fee-only, even if a planning fee appears on the invoice. Ask whether any trailing commission, referral fee or product payment exists. The existing fee-only planners guide covers the model at a high level. This page goes into credentials, tax and break-even math.</p>

    <h2 id="creds">What do CFP and QAFP certification require?</h2>
    <p>They are FP Canada certifications with education, exam, experience and ethics gates. <a href="${CFP}">FP Canada's CFP path</a> says candidates complete Technical Education, Fundamentals and Advanced, then the CFP Professional Education Program, then a six-hour exam. The exam is 20% to 30% stand-alone multiple-choice and 70% to 80% case-based constructed response. Candidates need three years of qualifying work experience and a postsecondary degree. People with ten years of qualifying experience, or who have held QAFP certification for at least five years, may be exempt from the degree requirement. All candidates must follow the Standards of Professional Responsibility, including a Code of Ethics that requires putting the client's interests first.</p>
    <p><a href="${QAFP}">FP Canada's QAFP path</a> is the foundational certification. Candidates complete Fundamentals education, the QAFP Professional Education Program, a three-hour exam of 100 multiple-choice questions, one year of qualifying work, and a minimum two-year diploma. Five years of qualifying experience can replace the diploma. QAFP professionals can later bridge to CFP certification.</p>
    <p><a href="${DIR}">FP Canada's planner directory</a> confirms current CFP or QAFP certification, shows people who previously held the certification, and notes disciplinary history with FP Canada. The directory does not filter for fee-only pay. You still have to ask how the person is paid. If the person also advises on securities, check registration on the <a href="${NRS}">National Registration Search</a>.</p>
    <p>Certification is not a guarantee of planning quality, and it is not a securities licence. A CFP professional who is not registered cannot open a discretionary account. A registered dealing representative who is not a CFP professional may still sell mutual funds. Match the credential to the job you are hiring for.</p>

    <div class="table-wrapper">
        <table>
            <caption>CFP and QAFP gates, from FP Canada pages read December 24, 2026</caption>
            <thead>
                <tr><th>Gate</th><th>CFP certification</th><th>QAFP certification</th></tr>
            </thead>
            <tbody>
                <tr><td>Education</td><td>Fundamentals and Advanced, then CFP Professional Education</td><td>Fundamentals, then QAFP Professional Education</td></tr>
                <tr><td>Exam</td><td>Six hours; mixed multiple-choice and constructed response</td><td>Three hours; 100 multiple-choice questions</td></tr>
                <tr><td>Experience</td><td>Three years of qualifying work</td><td>One year of qualifying work</td></tr>
                <tr><td>Education credential</td><td>Postsecondary degree, or listed exemptions</td><td>Two-year diploma, or five years of experience</td></tr>
                <tr class="highlight-row"><td>Ontario title</td><td>FSRA: Financial Planner</td><td>FSRA: Financial Planner</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is the certification path, not a ranking. A QAFP professional can be the right hire for a core plan. A CFP professional is the path FP Canada describes for comprehensive planning at the highest complexity.</p>

    <h2 id="title">Who can use the Financial Planner title in Ontario?</h2>
    <p>Only a person who holds a credential FSRA has approved for that title. <a href="${FSRA}">FSRA's approved-credential list</a> includes FP Canada's CFP and QAFP credentials, both permitting the Financial Planner title. Other bodies also hold approved planner or advisor credentials, including CSI's PFP, Advocis's CLU, and CIRO registration categories that permit the Financial Advisor title. Title protection is an Ontario rule. Other provinces have their own regimes. Quebec uses the financial planner title under its own framework, and FP Canada offers an F.Pl. path to CFP certification for licensed Quebec planners.</p>
    <p>Ask to see the credential, then confirm it on the issuer's directory and, in Ontario, on FSRA's Check Credentials tool. A business card that says "advisor" is not a credential. GetSmarterAboutMoney's first two questions are qualifications and registration. Do both checks before you send documents.</p>

    <h2 id="tax">Are fee-only planning fees tax-deductible?</h2>
    <p>Usually not, if the fee is for general financial planning. <a href="${IT238}">CRA Interpretation Bulletin IT-238R2</a>, archived and dated October 6, 1983, says paragraph 20(1)(bb) allows a deduction for fees, other than commissions, paid for advice on buying or selling a specific share or security, or for administration or management of the taxpayer's shares or securities. The fees must be paid to a person whose principal business is that advice or that administration. Paragraph 3 of the bulletin says fees for other advice, such as general financial counselling or planning, are not within 20(1)(bb), even if the advisor's principal business otherwise qualifies.</p>
    <p><a href="${L22100}">CRA line 22100</a> lets you claim fees to manage or take care of investments, and fees for certain investment advice, pointing to IT-238R2. The same page excludes fees for services in connection with a PRPP, RRIF, RRSP, SPP, TFSA and FHSA. Brokerage commissions are not claimed on line 22100; they adjust the capital gain or loss. IT-238R2 paragraph 7 says RRSP trustee fees charged to the annuitant are not deductible under 20(1)(bb), because the securities belong to the trust.</p>
    <p>The practical split is therefore: a comprehensive plan covering budget, insurance, tax and estate is generally a non-deductible planning fee. A separate fee for managing a non-registered portfolio, paid to a qualifying manager, may be deductible. A fee for managing only registered accounts is not. Ask the planner to split the invoice if both services are provided. Confirm the split with the person who prepares the return. This page is not a tax opinion on your file.</p>

    <h2 id="fees">How do hourly, flat and retainer fees work?</h2>
    <p>They are three ways to price the same planning work. An hourly fee fits a short question or a second opinion. A flat project fee fits a written plan with a defined scope. A retainer fits ongoing access, usually with a set number of meetings. None of those structures is published as a national average on the FP Canada or CRA pages opened here. Any dollar range you see in a blog is an illustration unless it is tied to a specific firm's published fee.</p>
    <p>Ask for the all-in cost in dollars before work starts: planning fee, tax on the fee if charged, implementation costs, and any product costs if the planner also places investments. Ask what is out of scope. A cheap plan that excludes tax, insurance or estate work can cost more later. A written scope is the comparison tool.</p>
    <p>Implementation is a separate bill. A fee-only plan that you implement in low-cost funds can still be cheaper than a 1% asset fee, or it can be more expensive if the plan is costly and the portfolio is small. The break-even math is the next section. The robo-versus-bank-advisor guide compares ongoing management fees. This page stays on the planning engagement.</p>

    <h2 id="examples">What does labelled break-even math look like?</h2>
    <p>It compares an illustration planning fee with an illustration 1% asset fee. The 1% figure is a common industry shorthand, not a published CSA rate. The planning fees below are illustrations, not a survey of Canadian planners.</p>

    <div class="example-box">
        <strong>Example: illustration flat plan versus 1% on a $200,000 portfolio</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration flat planning fee</span><span>$3,500</span></div>
            <div class="line"><span>Illustration 1% asset fee on $200,000</span><span>$2,000 a year</span></div>
            <div class="line total"><span>Illustration years for 1% fees to exceed the plan</span><span>Under 2 years</span></div>
        </div>
        <p>The $3,500 and 1% figures are illustrations. On this illustration, two years of a 1% fee is $4,000, which exceeds the $3,500 plan. That comparison ignores fund MERs, tax, and the value of ongoing management. It only shows why a one-time plan can cost less than an ongoing asset fee on a mid-size portfolio.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration hourly second opinion</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration hourly rate</span><span>$250</span></div>
            <div class="line"><span>Illustration hours</span><span>6 hours</span></div>
            <div class="line total"><span>Illustration second-opinion cost</span><span>$1,500</span></div>
        </div>
        <p>The $250 rate and six hours are illustrations. A second opinion can be enough when the question is narrow, such as a pension option or a withdrawal order. It is not a full plan.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration tax treatment of two invoices</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration comprehensive planning fee</span><span>$3,500</span></div>
            <div class="line"><span>Deductible under IT-238R2 paragraph 3</span><span>$0</span></div>
            <div class="line"><span>Illustration separate non-registered management fee</span><span>$1,200</span></div>
            <div class="line total"><span>Illustration amount that may be eligible on line 22100</span><span>$1,200</span></div>
        </div>
        <p>The dollars are illustrations. IT-238R2 says general planning fees are not within 20(1)(bb). A qualifying management fee on a non-registered account may be claimed on line 22100. Registered-account fees are excluded. Confirm with the tax preparer.</p>
    </div>

    <p>A 1% fee also compounds. On a growing portfolio the dollar fee rises. A flat plan does not. That is the usual case for fee-only planning when the household will implement the plan. It is not a case for skipping advice when the file is complex. The break-even is a cost comparison, not a quality ranking.</p>

    <h2 id="decide">When does a fee-only planner fit?</h2>
    <p>A fee-only planner fits when the household wants a written plan and will implement it, or wants a second opinion, without paying an ongoing asset fee for portfolio management. Discretionary management is a different hire.</p>
    <div class="table-wrapper">
        <table>
            <caption>Match the engagement to the job</caption>
            <thead>
                <tr><th>Situation</th><th>Likely fit</th><th>What you give up</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Need a written plan, will invest yourself</td><td>Fee-only project or hourly engagement</td><td>Ongoing discretionary management</td></tr>
                <tr><td>Want someone to manage the portfolio</td><td>Registered portfolio manager or robo-advisor</td><td>A planning-only fee</td></tr>
                <tr><td>Need a second opinion on one decision</td><td>Hourly fee-only review</td><td>A full written plan</td></tr>
                <tr><td>Ontario client hiring a "Financial Planner"</td><td>Confirm an FSRA-approved credential</td><td>Nothing; the check is required</td></tr>
                <tr><td>Hoping to deduct the planning fee</td><td>Read IT-238R2 before you assume a deduction</td><td>A deduction the bulletin does not allow</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="mistakes">Common mistakes</h2>
    <div class="warning-box">
        <strong>Watch out:</strong>
        <p>The expensive mix-up is treating "fee-only" as a credential. It is a pay model. Another mix-up is treating CFP certification as securities registration. A third is deducting a comprehensive planning fee because a friend deducted a portfolio-management fee. IT-238R2 draws that line. A fourth is hiring a planner who will not disclose product compensation. A fifth is comparing a planning fee with a 1% fee without adding the cost of the funds you will actually hold.</p>
    </div>
    <p>A tax professional can confirm whether a specific invoice is deductible. A securities lawyer is rarely needed for a planning engagement. Checking registration and credentials is something you can do yourself on the official directories. This page is education.</p>

    <h2 id="checklist">Checklist</h2>
    <ul class="checklist">
        <li>Ask how the planner is paid, and get the answer in the engagement letter.</li>
        <li>Confirm CFP or QAFP status on FP Canada's directory.</li>
        <li>In Ontario, confirm the Financial Planner title on FSRA's credential list.</li>
        <li>If investments will be managed, check National Registration Search.</li>
        <li>Get the all-in dollar cost and the scope in writing.</li>
        <li>Ask for a split invoice if planning and portfolio management are both provided.</li>
        <li>Do not assume a planning fee is deductible.</li>
        <li>Compare the planning fee with the ongoing asset fee you would otherwise pay.</li>
    </ul>

    <div class="example-box">
        <strong>Script: what to ask a prospective planner</strong>
        <p>"Are you fee-only, fee-based, or commission? Do you receive any trailing commission, referral fee or product payment on my file? Are you currently certified by FP Canada, and under which credential? Are you registered to advise on securities? What is the all-in dollar cost of this engagement, and what is out of scope? Will you split planning fees from any investment-counsel fees?" Fill the blanks with written answers.</p>
    </div>

    <p>After the plan exists, the next decision is usually who implements it: a <a href="/blog/robo-advisor-vs-bank-advisor-canada/">robo-advisor or a bank advisor</a>, or a self-directed account. Fee reports arriving under <a href="/blog/crm3-total-cost-reporting-canada/">CRM3 total cost reporting</a> will show the ongoing cost of that choice in dollars. Fund costs themselves are in the <a href="/blog/mutual-fund-mer-and-trailing-commissions-canada/">mutual-fund fee guide</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>What is a fee-only financial planner in Canada?</h3>
    <p>A planner paid by the client, not by product commission. Confirm the pay model in writing. FP Canada's directory confirms certification. It does not confirm fee-only compensation.</p>
    <h3>What is the difference between CFP and QAFP certification?</h3>
    <p>FP Canada describes CFP certification as the comprehensive path, with a six-hour exam and three years of qualifying work. QAFP certification is the foundational path, with a three-hour exam and one year of qualifying work.</p>
    <h3>Can anyone call themselves a Financial Planner in Ontario?</h3>
    <p>No. FSRA's title-protection list requires an approved credential. CFP and QAFP are both approved Financial Planner credentials.</p>
    <h3>Are fee-only planning fees tax-deductible?</h3>
    <p>Generally no, if they are for general financial planning. IT-238R2 says those fees are not within paragraph 20(1)(bb). Eligible investment-counsel fees are a different category.</p>
    <h3>Can I deduct fees for managing my RRSP or TFSA?</h3>
    <p>No. CRA line 22100 excludes fees for services in connection with an RRSP, RRIF, TFSA, FHSA and certain other registered plans.</p>
    <h3>Is a 1% advisor fee cheaper than a flat plan?</h3>
    <p>Not on the illustration in this article. A $3,500 illustration plan is less than two years of a 1% fee on $200,000. Use your own quotes. The 1% figure is a comparison shorthand, not a regulated rate.</p>
    <h3>Does fee-only mean fiduciary?</h3>
    <p>Not automatically. FP Canada's Code of Ethics requires certified planners to put the client's interests first. Securities registrants have their own duties. Ask which regime applies to the person you hire.</p>
    <h3>Where do I check a planner's certification?</h3>
    <p>FP Canada's planner directory. For securities registration, use the National Registration Search. In Ontario, FSRA's Check Credentials tool confirms title credentials.</p>

    <p>Credentials and tax treatment are the two checks that most hiring conversations skip. Do them before you pay a retainer.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CFP}">FP Canada: Direct path to CFP certification</a>, reviewed December 24, 2026</li>
        <li><a href="${QAFP}">FP Canada: Direct path to QAFP certification</a>, reviewed December 24, 2026</li>
        <li><a href="${DIR}">FP Canada: Planner Directory</a>, reviewed December 24, 2026</li>
        <li><a href="${FSRA}">FSRA: Approved credentialing bodies and credentials</a>, reviewed December 24, 2026</li>
        <li><a href="${GSAM}">GetSmarterAboutMoney: 8 questions to ask an advisor</a>, reviewed December 24, 2026</li>
        <li><a href="${IT238}">CRA: IT-238R2, Fees Paid to Investment Counsel (archived)</a>, reviewed December 24, 2026</li>
        <li><a href="${L22100}">CRA: Line 22100, carrying charges and other expenses</a>, reviewed December 24, 2026</li>
        <li><a href="${NRS}">Canadian Securities Administrators: National Registration Search</a>, reviewed December 24, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/fee-only-advice-only-planners-canada/">Fee-only and advice-only planners</a> — the shorter model overview this page extends.</li>
        <li><a href="/blog/is-a-financial-advisor-worth-it-canada/">Is a 1% advisor worth it?</a> — the ongoing asset-fee comparison.</li>
        <li><a href="/blog/robo-advisor-vs-bank-advisor-canada/">Robo-advisor versus bank advisor</a> — implementation after the plan.</li>
        <li><a href="/blog/crm3-total-cost-reporting-canada/">CRM3 total cost reporting</a> — the 2026 fee report.</li>
        <li><a href="/blog/questions-to-ask-financial-advisor-canada/">Questions to ask a financial advisor</a> — the meeting list.</li>
        <li><a href="/blog/check-financial-advisor-registration-canada/">Check advisor registration</a> — the National Registration Search walkthrough.</li>
    </ul>

    <div class="cta-section">
        <p><strong>A planning fee is only useful if the plan can be implemented at a known cost.</strong></p>
        <p>The Canadian Investing Guide covers accounts, fees and the questions to ask before you hire help. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">Get the Investing Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const feeOnlyFinancialPlannerCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'hands-off',
  slug: 'fee-only-financial-planner-canada',
  title: 'Fee-Only Financial Planners in Canada: Fees and Credentials',
  excerpt:
    'Fee-only planners are paid by the client. FP Canada sets CFP and QAFP gates. CRA says general planning fees are not deductible under IT-238R2.',
  content,
});
