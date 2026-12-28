import { batchFooter, batchPost } from './types';

const D = '2026-12-28';
const HUB = '/category/real-estate/heloc-smith-manoeuvre/';
const FCAC_HELOC = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html';
const FCAC_EQUITY = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/borrow-home-equity.html';
const OSFI_NEWS = 'https://www.osfi-bsif.gc.ca/en/news/osfi-takes-focused-action-reduce-systemic-banking-system-risk';
const OSFI_ADV = 'https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/clarification-treatment-innovative-real-estate-secured-lending-products-under-guideline-b-20';

const disclaimer = 'General education, not mortgage, tax or legal advice. Borrowing limits, equity minimums and product descriptions come from the Financial Consumer Agency of Canada and the Office of the Superintendent of Financial Institutions, read December 28, 2026. Home values, mortgage balances and dollar amounts in the examples are illustrations, not an appraisal or a lender quote. Your lender sets its own limit within these rules, and a federally regulated lender may apply a stricter limit than the maximum. Confirm the limit, the appraisal and the registration with your lender before you borrow.';

const content = `<div class="container">

    <div class="hook">
        A home equity line of credit can reach 65% of your home's value, but only the equity you actually have decides how much of that you can use. <span class="highlight">The rest of the home-equity borrowing picture, including the Smith Manoeuvre, sits in the <a href="${HUB}">HELOC and Smith Manoeuvre hub</a>.</span>
    </div>

    <p>In Canada, a HELOC can let you borrow up to 65% of your home's value, according to the Financial Consumer Agency of Canada. Your real limit is the smaller of that 65% cap and the equity rules for your product: you need more than 35% equity for a standalone HELOC, or 20% equity for a HELOC combined with a mortgage. Lending above 65%, up to the 80% legal maximum, has to be amortizing.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${FCAC_HELOC}">FCAC</a> says you may borrow up to 65% of the value of your home with a HELOC.</li>
            <li>FCAC says you need a minimum equity of more than 35% for a standalone HELOC and 20% for a HELOC combined with a mortgage.</li>
            <li><a href="${OSFI_ADV}">OSFI</a> says the legal maximum loan-to-value limit for uninsured mortgages is currently 80%, and that lending above 65% should be amortizing and non-readvanceable.</li>
            <li><a href="${FCAC_EQUITY}">FCAC's home equity page</a> says you may usually borrow up to 80% of your home's value across home equity products.</li>
            <li>A lender can approve a lower limit than the maximum, and FCAC notes you can ask for a lower credit limit than you are offered.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: the FCAC 65% HELOC cap, the FCAC equity minimums and the OSFI 65%/80% split placed side by side, with a labelled table that works out the revolving room and the amortizing room for four illustration homes.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#cap">What is the maximum HELOC limit in Canada?</a></li>
            <li><a href="#equity">How much equity do you need to qualify?</a></li>
            <li><a href="#above">What can you borrow above 65%?</a></li>
            <li><a href="#table">Worked illustration: four homes</a></li>
            <li><a href="#value">How does the lender decide your home's value?</a></li>
            <li><a href="#changes">What can change your available credit later?</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="cap">What is the maximum HELOC limit in Canada?</h2>
    <p>The maximum is 65% of your home's value for the revolving HELOC itself. <a href="${FCAC_HELOC}">FCAC's HELOC page</a> says that with a HELOC, you may borrow up to 65% of the value of your home, and that the maximum depends on your home's value and your home equity.</p>
    <p>That 65% is a ceiling on the credit line, not an amount you are entitled to. The same page says you may negotiate your HELOC's credit limit with your lender, and that lenders may approve you for a higher limit than you need. FCAC suggests considering asking for a lower credit limit, which may help you stay within your budget and prevent unnecessary borrowing.</p>
    <p>The 65% figure also lines up with the federal regulator's expectation. <a href="${OSFI_ADV}">OSFI's advisory on innovative real estate secured lending</a> says the expectation that federally regulated lenders impose a maximum loan-to-value ratio less than or equal to 65% for HELOCs is foundational.</p>

    <h2 id="equity">How much equity do you need to qualify for a HELOC?</h2>
    <p>You need more than 35% equity for a standalone HELOC, and 20% equity for a HELOC combined with a mortgage, according to <a href="${FCAC_HELOC}">FCAC</a>. Equity is the home's value minus the debt secured on it, including the mortgage.</p>
    <p>FCAC gives its own example: a home valued at $500,000 with $200,000 left on the mortgage has $300,000 of equity, which equals 60% of the home's value. That household clears both equity minimums. A household with only 15% equity would not meet either one.</p>
    <p>FCAC also says you must pass a stress test to qualify for a HELOC at a bank, which means proving you can afford payments at a qualifying interest rate. The stress test is about affordability; the equity minimum is about collateral. Passing one does not replace the other. The qualifying-rate mechanics are covered in the <a href="/blog/mortgage-stress-test-canada/">mortgage stress test guide</a>.</p>

    <div class="table-wrapper">
        <table>
            <caption>Equity minimums and borrowing caps from FCAC and OSFI, reviewed December 28, 2026</caption>
            <thead>
                <tr><th>Rule</th><th>Figure</th><th>Source</th></tr>
            </thead>
            <tbody>
                <tr><td>Maximum HELOC borrowing</td><td>Up to 65% of the home's value</td><td>FCAC, HELOC page</td></tr>
                <tr><td>Minimum equity, standalone HELOC</td><td>More than 35%</td><td>FCAC, HELOC page</td></tr>
                <tr><td>Minimum equity, HELOC combined with a mortgage</td><td>20%</td><td>FCAC, HELOC page</td></tr>
                <tr><td>Home equity borrowing overall</td><td>Usually up to 80% of the home's value</td><td>FCAC, borrowing against home equity</td></tr>
                <tr class="highlight-row"><td>Legal maximum LTV for uninsured mortgages</td><td>Currently 80%</td><td>OSFI advisory</td></tr>
                <tr><td>Lending above 65% LTV</td><td>Should be amortizing and non-readvanceable</td><td>OSFI advisory</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="above">What can you borrow above 65% of the home's value?</h2>
    <p>You may be able to borrow above 65%, up to 80%, but OSFI expects that extra slice to be an amortizing loan rather than a revolving line. <a href="${OSFI_ADV}">OSFI</a> says additional credit beyond the 65% limit can be extended, but such lending should be amortizing, and it should be non-readvanceable.</p>
    <p>For combined loan plans, which OSFI describes as typically a traditional amortizing mortgage blended with a revolving line of credit, the advisory says principal payments applied to the segment above 65% should be matched by a reduction in the overall authorized limit, until the overall limit reduces to 65% loan-to-value for all segments combined.</p>
    <p><a href="${OSFI_NEWS}">OSFI's June 28, 2022 news release</a> explains the practical effect: for borrowers who owe more than 65% loan-to-value, a portion of their principal payments goes towards reducing the overall mortgage amount until it is below 65%, and is not re-advanceable. OSFI said consumers would not see an increase to their monthly payment requirements as a result of the change. How that plays out inside one product is the subject of the <a href="/blog/readvanceable-mortgage-canada/">readvanceable mortgage guide</a>.</p>

    <div class="diagram">
        <div class="diagram-step">0% to 65% of home value: revolving HELOC room is possible</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step light">Above 65% up to 80%: extra borrowing should be amortizing and not re-borrowable</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step">Above 80%: beyond the legal maximum for uninsured mortgage lending</div>
    </div>
    <p>The diagram shows the regulatory bands, not a promise that a lender will lend to either line. Your income, credit and the lender's own policies can set a lower limit.</p>

    <h2 id="table">What does the limit look like for four illustration homes?</h2>
    <p>The table below is an illustration. It applies the 65% revolving cap and the 80% overall cap to four made-up homes, and it assumes the mortgage is the only debt secured on the home. It is not an appraisal or a lender decision.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration only: revolving room to 65% and amortizing room from 65% to 80%, before lender policies</caption>
            <thead>
                <tr><th>Illustration home value</th><th>Illustration mortgage balance</th><th>Equity</th><th>65% of value</th><th>Room to the 65% line</th><th>80% of value</th><th>Room from 65% to 80%</th></tr>
            </thead>
            <tbody>
                <tr><td>$500,000</td><td>$200,000</td><td>$300,000 (60%)</td><td>$325,000</td><td>$125,000</td><td>$400,000</td><td>$75,000</td></tr>
                <tr><td>$750,000</td><td>$450,000</td><td>$300,000 (40%)</td><td>$487,500</td><td>$37,500</td><td>$600,000</td><td>$112,500</td></tr>
                <tr><td>$600,000</td><td>$150,000</td><td>$450,000 (75%)</td><td>$390,000</td><td>$240,000</td><td>$480,000</td><td>$90,000</td></tr>
                <tr class="highlight-row"><td>$800,000</td><td>$0 (mortgage paid off)</td><td>$800,000 (100%)</td><td>$520,000</td><td>$520,000</td><td>$640,000</td><td>$120,000</td></tr>
            </tbody>
        </table>
    </div>

    <div class="example-box">
        <strong>Example: illustration arithmetic for the first row</strong>
        <div class="example-calculation">
            <div class="line"><span>Equity: $500,000 − $200,000</span><span>$300,000</span></div>
            <div class="line"><span>65% line: $500,000 × 0.65</span><span>$325,000</span></div>
            <div class="line"><span>Room to the 65% line: $325,000 − $200,000</span><span>$125,000</span></div>
            <div class="line"><span>80% line: $500,000 × 0.80</span><span>$400,000</span></div>
            <div class="line total"><span>Room from 65% to 80%: $400,000 − $325,000</span><span>$75,000</span></div>
        </div>
        <p>In this illustration, the revolving HELOC could reach $125,000 before hitting the 65% line, and up to $75,000 more could be borrowed only as an amortizing loan before the 80% line. The equity of 60% is the same figure FCAC uses in its own example. A lender may approve less.</p>
    </div>
    <p>The second row shows why equity percentage and room are different questions. That illustration household has 40% equity, which clears the 20% minimum for a combined HELOC and the more-than-35% minimum for a standalone one, but its room to the 65% line is only $37,500 because the mortgage already uses most of the 65% band.</p>
    <p>The third row is the reverse case. With 75% equity, the illustration household has $240,000 of room to the 65% line, and the 65% cap, not the mortgage balance, is what limits the revolving line. The fourth row shows a paid-off home: the whole 65% band, $520,000 in the illustration, is potentially available as revolving credit, and the band from 65% to 80% is another $120,000 that would have to amortize.</p>

    <h2 id="value">How does the lender decide your home's value?</h2>
    <p>The lender may use a home appraisal to determine market value, or it may use your home's purchase price, according to <a href="${FCAC_HELOC}">FCAC</a>. It uses that amount, along with your equity, to calculate your loan-to-value ratio.</p>
    <p>FCAC says that before a lender approves your HELOC, you may need to provide proof of home ownership, provide your mortgage details including the current balance, term length and amortization period, get a home appraisal, and use a lawyer, or a notary in Quebec, to register your home as collateral. Those steps can carry fees, such as appraisal, legal and title search fees.</p>
    <p>If the lender uses the purchase price and prices have moved since you bought, the value used for the limit may differ from what the home would sell for today. Ask which value the lender is using before you plan around a number.</p>

    <h2 id="changes">What can change your available credit later?</h2>
    <p>Your available credit can rise as you pay down principal on a combined HELOC, and it can be constrained when your borrowing sits above 65%. <a href="${FCAC_HELOC}">FCAC</a> says that with a HELOC combined with a mortgage, your available credit increases as you pay down your mortgage principal, while a standalone HELOC's available credit won't increase when you pay down your mortgage principal.</p>
    <p>Above 65%, OSFI expects principal payments to reduce the overall authorized limit rather than free up revolving room. So a borrower above that line may see principal paid down without the credit line growing back.</p>
    <p>The limit also matters for risk. FCAC lists the easy access to funds as a risk because it may tempt you to take on more debt than you can pay back, and it notes that a HELOC reduces the equity in your home. If you plan to use the line for investing, the deductibility rules are in <a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies that stay CRA-clean</a> and <a href="/blog/smith-maneuver-canada-steps-risks/">the Smith Manoeuvre guide</a>. If you are weighing a refinance instead, see <a href="/blog/refinance-mortgage-debt-consolidation-canada/">refinancing to consolidate debt</a>.</p>

    <div class="flowchart">
        <div class="flow-node decision">Is your equity at least the minimum for the HELOC type you want?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">No: a HELOC may not be available yet. Keep paying down the mortgage and revisit.</div>
            <div class="flow-node result">Yes: work out 65% of the lender's value, subtract the mortgage balance, and treat anything above 65% as amortizing.</div>
        </div>
    </div>

    <h2>When should you get professional help?</h2>
    <p>Talk to your lender, a mortgage professional or a lawyer when the registration type, the appraisal or the limit is unclear, or when you plan to borrow for investing and need to know whether interest is deductible. A HELOC is secured by your home, and FCAC notes that if you don't pay back what you owe, your lender may take possession of your home.</p>

    <h2>Frequently asked questions</h2>
    <h3>Can a HELOC go up to 80% of my home's value?</h3>
    <p>Not as a revolving line. FCAC puts the HELOC maximum at 65% of the home's value. OSFI says lending above 65%, up to the 80% legal maximum for uninsured mortgages, should be amortizing and non-readvanceable.</p>
    <h3>How much equity do I need for a standalone HELOC?</h3>
    <p>More than 35%, according to FCAC. A HELOC combined with a mortgage needs a minimum equity of 20%.</p>
    <h3>Does paying down my mortgage increase my HELOC limit?</h3>
    <p>For a HELOC combined with a mortgage, FCAC says available credit increases as you pay down mortgage principal. For a standalone HELOC, it won't. Above 65% loan-to-value, OSFI expects principal payments to reduce the overall authorized limit.</p>
    <h3>Do I have to take the full limit the lender offers?</h3>
    <p>No. FCAC says you may negotiate your credit limit and suggests considering a lower limit to help avoid unnecessary borrowing.</p>
    <h3>Is a home equity loan limited the same way as a HELOC?</h3>
    <p>No. FCAC's comparison table lists a home equity loan at up to 80% of the appraised value, paid as one lump sum and repaid in fixed amounts, while a HELOC is listed at 65%.</p>
    <h3>Do I need an appraisal?</h3>
    <p>You may. FCAC says the lender may determine your home's value using a home appraisal or your home's purchase price, and that you may need to get a home appraisal before approval.</p>
    <h3>Does the stress test affect how much I can borrow?</h3>
    <p>It can affect whether you qualify. FCAC says you must pass a stress test to qualify for a HELOC at a bank by proving you can afford payments at a qualifying interest rate.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC_HELOC}">Financial Consumer Agency of Canada: Home equity lines of credit</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_EQUITY}">Financial Consumer Agency of Canada: Borrowing against home equity</a>, reviewed December 28, 2026</li>
        <li><a href="${OSFI_ADV}">OSFI: Clarification on the treatment of innovative real estate secured lending products under Guideline B-20</a>, reviewed December 28, 2026</li>
        <li><a href="${OSFI_NEWS}">OSFI: OSFI takes focused action to reduce systemic banking system risk, June 28, 2022</a>, reviewed December 28, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/readvanceable-mortgage-canada/">Readvanceable mortgages and the 65% line</a></li>
        <li><a href="/blog/smith-maneuver-canada-steps-risks/">The Smith Manoeuvre: steps, deductibility and risks</a></li>
        <li><a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies that stay CRA-clean</a></li>
        <li><a href="/blog/cash-damming-canada/">Cash damming</a></li>
        <li><a href="/blog/reverse-mortgage-canada/">Reverse mortgages in Canada</a></li>
        <li><a href="/blog/personal-line-of-credit-canada/">Personal lines of credit</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The limit decides how much you can borrow. The use of the money decides whether any interest is deductible.</strong></p>
        <p>The Canadian Tax Guide covers interest deductibility and the records behind it. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const helocBorrowingLimitCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'heloc-smith-manoeuvre',
  slug: 'heloc-borrowing-limit-canada',
  title: 'HELOC Borrowing Limits in Canada: The 65% Cap and Equity Rules',
  excerpt:
    'A HELOC can reach 65% of your home value. FCAC sets equity minimums of more than 35% standalone and 20% combined, and borrowing above 65% must amortize.',
  content,
});
