import { batchFooter, batchPost } from './types';

const D = '2026-12-23';
const HUB = '/category/retirement/early-retirement/';
const CDIC = 'https://www.cdic.ca/depositors/whats-covered/deposits-held-in-one-name/';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/banking/deposit-insurance.html';
const CPP = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html';
const OAS = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html';
const START = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/when-start.html';

const disclaimer = `General education, not investment advice. CDIC's $100,000 per category coverage is from CDIC and FCAC pages read December 23, 2026. CPP maximum and average amounts, and OAS October to December 2026 maximums, are from Canada.ca pages read the same day. Portfolio paths, cash-buffer sizes, and guardrail percentages in the examples are labelled illustrations. They are not a forecast and not a recommended withdrawal rate. Credit union deposits are covered by provincial insurers, not CDIC. Confirm current program amounts and your own spending before you change a withdrawal.`;

const content = `<div class="container">

    <div class="hook">
        A 40-year retirement can survive a poor average return and still fail if the poor years arrive first. <span class="highlight">Sequence-of-returns risk is the damage from withdrawing while the portfolio is down, especially in the first 5 to 10 years.</span> The early-retirement decisions sit in the <a href="${HUB}">early retirement hub</a>.
    </div>

    <p>Canada Pension Plan and Old Age Security create an inflation-indexed floor later, not at age 50. For October to December 2026, full OAS is up to $762.50 a month from 65 to 74. CDIC covers eligible deposits up to $100,000 per category at a member institution. A cash buffer is how some early retirees avoid selling investments in a down year. The buffer size is a household choice, not a published Canadian rule.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Sequence risk is about order. The same average return can produce different endings if withdrawals continue through an early decline.</li>
            <li>A 35-to-45-year horizon makes the first decade more important, because a depleted portfolio has less time and less capital to recover.</li>
            <li>CPP can start at 60 with a permanent reduction. OAS starts at 65. Those cheques can reduce later withdrawals. They do not fund age 52.</li>
            <li>CDIC's $100,000 limit is per category, per member institution. Cash ETFs and mutual funds are not CDIC deposits.</li>
            <li>A fixed withdrawal rate is simple. Guardrails cut or raise spending when the portfolio crosses a band. Neither is a Canada.ca formula.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: A labelled Canadian portfolio path that shows why the first decade of withdrawals matters, plus CDIC's $100,000 cash-bucket limit and the CPP and OAS floor that starts later, not at the retirement date.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#why">Why is sequence risk worse for early retirees?</a></li>
            <li><a href="#floor">How do CPP and OAS change the later years?</a></li>
            <li><a href="#buffer">How does a cash buffer work?</a></li>
            <li><a href="#cdic">What does CDIC cover?</a></li>
            <li><a href="#guard">Guardrails versus a fixed withdrawal rate</a></li>
            <li><a href="#examples">Worked portfolio math</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="why">Why do early retirees face more sequence risk?</h2>
    <p>Because they withdraw for longer, and the first withdrawals come out of a portfolio that has not yet been helped by CPP or OAS. A person who retires at 50 and lives to 95 has a 45-year horizon. A person who retires at 65 has a shorter withdrawal window before the same public pensions start, because those pensions can start around the retirement date.</p>
    <p>If markets fall 20 percent in year two and the retiree still sells units to fund spending, those units are gone. A later recovery grows a smaller base. The same 20 percent fall in year 25 hurts less if CPP and OAS already pay part of the spending, and if the portfolio is larger or smaller for other reasons. Order matters more than the average.</p>
    <p>This page does not publish a safe withdrawal rate. No Canada.ca page reviewed today prints one. Foreign studies are not Canadian rules. The useful Canadian facts are the pension start ages, the current pension amounts, and the deposit-insurance limit on the cash you hold back.</p>

    <h2 id="floor">When do CPP and OAS start to reduce withdrawals?</h2>
    <p>CPP can start at 60. OAS can start at 65. <a href="${START}">Canada.ca</a> says CPP before 65 is reduced by 0.6 percent a month, 36 percent at 60, and after 65 it increases by 0.7 percent a month, 42 percent at 70. <a href="${CPP}">The CPP amount page</a> lists a January 2026 maximum of $1,507.65 at 65 and a July 2026 average of $858.34. <a href="${OAS}">The OAS payments page</a> lists up to $762.50 a month from 65 to 74, and up to $838.75 from 75, for October to December 2026.</p>
    <p>Those pensions are indexed. OAS is reviewed quarterly against the Consumer Price Index. That indexation is why they are a floor later. They are taxable, except that OAS can be recovered if income is high. They are not a reason to ignore sequence risk in the bridge years.</p>
    <p>An early retiree who starts CPP at 60 reduces portfolio withdrawals from 60 onward, at the cost of a permanently smaller CPP cheque. That trade belongs in the CPP dropout guide. Sequence planning should model both start ages.</p>

    <h2 id="buffer">How does a cash buffer or bucket work in Canada?</h2>
    <p>You hold near-term spending in cash, a high-interest savings account, or a GIC ladder, and you refill that bucket from the portfolio in stronger years. The point is to avoid selling equities after a drop. The cost is lower expected return on the cash. The size is a choice: one year of spending, two years, or a ladder that matures as bills arrive.</p>
    <p>A GIC ladder splits the cash into terms that mature on a schedule. When a rung matures, you spend it or renew it. A HISA keeps the money available without a term. Neither product is an investment strategy for the whole portfolio. They are the spending sleeve.</p>
    <p>Refill rules matter. If you refill the cash bucket by selling equities every January regardless of markets, you have not avoided sequence risk. A common illustration rule is to refill after a year when the portfolio is above its starting value, and to spend cash after a down year. That rule is an illustration, not a regulation.</p>

    <h2 id="cdic">What cash is protected by CDIC?</h2>
    <p>Eligible deposits at member institutions, up to $100,000 per category. <a href="${CDIC}">CDIC</a> says savings accounts, chequing accounts, and term deposits including GICs held in one name are combined for a $100,000 limit. Coverage at two member institutions is separate. <a href="${FCAC}">FCAC</a> says CDIC covers savings, chequing, GICs, and foreign-currency deposits, and does not cover mutual funds, stocks, bonds, ETFs, or crypto.</p>
    <p>A cash buffer larger than $100,000 in one name at one bank is partly uninsured if that bank fails. Spreading across categories, such as a TFSA deposit versus a non-registered deposit, or across member institutions, is how people raise coverage. Credit unions use provincial deposit insurance. Check the provincial insurer, not CDIC, for those deposits.</p>
    <p>A cash ETF can be convenient and still sit outside CDIC. If the job of the buffer is sleep-at-night spending money, know which dollars are deposits and which are securities.</p>

    <div class="table-wrapper">
        <table>
            <caption>Cash-bucket tools and the protection that applies, December 23, 2026</caption>
            <thead>
                <tr><th>Tool</th><th>Job</th><th>Protection note</th></tr>
            </thead>
            <tbody>
                <tr><td>HISA at a CDIC member</td><td>Spending cash, refillable</td><td>Counts toward the $100,000 one-name limit with other deposits</td></tr>
                <tr><td>GIC ladder</td><td>Maturities matched to spending</td><td>GICs are eligible deposits, same category rules</td></tr>
                <tr><td>Cash ETF</td><td>Brokerage cash-like holding</td><td>FCAC: ETFs are not CDIC-covered</td></tr>
                <tr><td>Credit union deposit</td><td>Same spending job</td><td>Provincial deposit insurance, not CDIC</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="guard">Are guardrails better than a fixed withdrawal rate?</h2>
    <p>They are more flexible, and they require a spending cut. A fixed rate withdraws the same inflation-adjusted dollar amount unless the plan fails. Guardrails set a band: if the withdrawal rate rises above a ceiling because the portfolio fell, spending is cut; if it falls below a floor because the portfolio rose, spending can rise. The percentages are plan choices. This page does not publish a recommended band.</p>
    <p>Early retirees often need flexibility anyway, because health costs, a roof, or a return to part-time work can change spending. A rigid inflation-adjusted raise every year is what makes sequence risk bite. Cutting travel in a down year is a guardrail in plain language.</p>
    <p>CPP and OAS later make guardrails easier, because a slice of spending is no longer coming from the portfolio. Model the spending the portfolio must fund, not the household's total spending, once those pensions start.</p>

    <h2 id="examples">What does a labelled sequence example show?</h2>
    <p>It shows two paths with the same average ingredients and different order. The dollars are illustrations. The return path is invented for teaching. It is not a market forecast.</p>

    <div class="example-box">
        <strong>Example: illustration $1,000,000 portfolio, $40,000 first-year spending, two orders of returns</strong>
        <div class="example-calculation">
            <div class="line"><span>Start</span><span>$1,000,000</span></div>
            <div class="line"><span>Path A, year 1 return -20%, then withdraw $40,000</span><span>$760,000</span></div>
            <div class="line"><span>Path A, year 2 return +20%</span><span>$912,000 before spending</span></div>
            <div class="line"><span>Path B, year 1 return +20%, then withdraw $40,000</span><span>$1,160,000</span></div>
            <div class="line"><span>Path B, year 2 return -20%</span><span>$928,000 before spending</span></div>
            <div class="line total"><span>Same two returns, different order, different balance</span><span>Order changed the path</span></div>
        </div>
        <p>Path A: 1,000,000 times 0.80 is 800,000, minus 40,000 is 760,000. Path B: 1,000,000 times 1.20 is 1,200,000, minus 40,000 is 1,160,000. The second year then applies the other return. This two-year sketch is not a retirement plan. It shows why a loss plus a withdrawal is not the same as a gain plus a withdrawal, even when the two returns are the same pair.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration two-year cash buffer of $80,000 inside CDIC limits</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration annual spending from the portfolio</span><span>$40,000</span></div>
            <div class="line"><span>Two-year cash buffer</span><span>$80,000</span></div>
            <div class="line"><span>CDIC one-name limit at one member</span><span>$100,000</span></div>
            <div class="line total"><span>Buffer fits inside one-name coverage</span><span>$80,000</span></div>
        </div>
        <p>The $40,000 and $80,000 figures are illustrations. The $100,000 limit is CDIC's. If the household also holds an emergency fund and a tax instalment reserve at the same bank in the same name, those deposits combine. Count every eligible deposit, not only the retirement buffer.</p>
    </div>

    <div class="example-box">
        <strong>Example: OAS floor from 65, illustration spending $48,000</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration household spending</span><span>$48,000</span></div>
            <div class="line"><span>Full OAS at 65, Oct-Dec 2026 maximum, times 12</span><span>$9,150</span></div>
            <div class="line total"><span>Illustration spending left for CPP, pensions, and portfolio</span><span>$38,850</span></div>
        </div>
        <p>$9,150 is 762.50 times 12, using the October to December 2026 maximum for a full pension. A partial pension is smaller. CPP is extra, and it depends on the record. The portfolio withdrawal falls only after these pensions start. Sequence risk before 65 is still a portfolio problem.</p>
    </div>

    <h2 id="decide">A decision framework for the first decade</h2>
    <div class="table-wrapper">
        <table>
            <caption>Choose a spending rule from the risk you can actually live with</caption>
            <thead>
                <tr><th>Situation</th><th>Tool that fits</th><th>What you give up</th></tr>
            </thead>
            <tbody>
                <tr><td>Spending is tight and cannot be cut</td><td>Larger cash buffer, later CPP start only if cash allows</td><td>Return on the cash sleeve</td></tr>
                <tr><td>Spending can fall 10 percent in a bad year</td><td>Guardrails plus a smaller buffer</td><td>Lifestyle in the down year</td></tr>
                <tr><td>Part-time work is acceptable</td><td>Barista-style earnings as a shock absorber</td><td>Time, and possibly benefits tests</td></tr>
                <tr><td>Portfolio is small relative to spending</td><td>Delay retirement or cut spending first</td><td>The retirement date</td></tr>
            </tbody>
        </table>
    </div>

    <div class="warning-box">
        <strong>Watch out:</strong>
        <ul>
            <li>Using a 4 percent rule from a foreign paper as if it were a Canadian statute.</li>
            <li>Holding a $250,000 cash buffer in one name at one CDIC member and calling it all insured.</li>
            <li>Counting CPP at 50. It cannot start before 60.</li>
            <li>Refilling the cash bucket by selling stocks every year after a crash.</li>
            <li>Ignoring tax. An RRSP withdrawal to refill cash is taxable income.</li>
        </ul>
    </div>

    <ul class="checklist">
        <li>Write spending the portfolio must fund, year by year, until CPP and OAS start.</li>
        <li>Choose a cash-buffer size you can explain.</li>
        <li>Count CDIC categories and institutions.</li>
        <li>Pick a refill rule that does not force equity sales in a down year.</li>
        <li>Write the spending cut you would accept if the portfolio falls.</li>
        <li>Model CPP at 60, 65, and 70 separately.</li>
        <li>Revisit after a large market move, not only on January 1.</li>
    </ul>

    <p>The retire-at-55 guide already notes that a weak first five years breaks a calm-path table. The bridging guide sequences accounts. Sequence risk is the reason those bridge withdrawals should not all come from equities in a falling market. An investment professional can test a plan. This page does not.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>What is sequence of returns risk?</h3>
    <p>It is the risk that poor returns arrive while you are withdrawing, so you sell more units at low prices. The same average return in a different order can leave a different balance.</p>
    <h3>Why is it worse if I retire at 50?</h3>
    <p>You may withdraw for 35 to 45 years, and CPP and OAS do not start at 50. The first decade has no public-pension floor.</p>
    <h3>How much cash should an early retiree hold?</h3>
    <p>No Canadian regulator prints a required buffer. Illustrations on this page use one or two years of portfolio-funded spending. The right size depends on spending flexibility and sleep.</p>
    <h3>Are GICs covered by CDIC?</h3>
    <p>Yes, if they are eligible deposits at a member institution. CDIC combines one-name deposits, including GICs, up to $100,000 per category.</p>
    <h3>Are cash ETFs covered by CDIC?</h3>
    <p>No. FCAC lists ETFs among products CDIC does not cover.</p>
    <h3>Do CPP and OAS remove sequence risk?</h3>
    <p>They reduce later portfolio withdrawals and are indexed. They do not fund the years before they start, and they do not repair a portfolio that was depleted in the first decade.</p>
    <h3>What is a guardrail?</h3>
    <p>A rule that changes spending when the portfolio crosses a chosen band. It is a planning tool, not a government formula.</p>
    <h3>Is a fixed withdrawal rate unsafe?</h3>
    <p>It is rigid. Rigidity plus early losses is the sequence problem. A fixed rate can still work if spending is low relative to the portfolio and cash covers bad years. This page does not certify a rate.</p>
    <p>The cash years before public pensions are <a href="/blog/bridging-early-retirement-before-cpp-oas-canada/">bridging income before CPP and OAS</a>. Deposit insurance for the cash bucket is <a href="/blog/cdic-coverage-explained-canada/">CDIC coverage explained</a>. A GIC ladder is <a href="/blog/gic-ladder-canada/">GIC ladders in Canada</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CDIC}">CDIC: Deposits held in one name</a>, $100,000 coverage, reviewed December 23, 2026</li>
        <li><a href="${FCAC}">FCAC: Deposit insurance in Canada</a>, what CDIC covers and does not cover, reviewed December 23, 2026</li>
        <li><a href="${CPP}">Canada.ca: CPP amount</a>, January 2026 maximum $1,507.65, July 2026 average $858.34, reviewed December 23, 2026</li>
        <li><a href="${OAS}">Canada.ca: OAS payment amounts</a>, October to December 2026, reviewed December 23, 2026</li>
        <li><a href="${START}">Canada.ca: When to start CPP</a>, reviewed December 23, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/retire-at-55-one-million-canada/">Retiring at 55 with $1 million</a></li>
        <li><a href="/blog/early-retirement-fire-canada/">Early retirement in Canada</a></li>
        <li><a href="/blog/bridging-early-retirement-before-cpp-oas-canada/">Bridging income before CPP and OAS</a></li>
        <li><a href="/blog/gic-ladder-canada/">GIC ladders in Canada</a></li>
        <li><a href="/blog/cdic-coverage-explained-canada/">CDIC coverage explained</a></li>
        <li><a href="/blog/cpp-dropout-years-early-retirement-canada/">CPP dropout years and early retirement</a></li>
        <li><a href="/blog/coast-fire-and-barista-fire-canada/">Coast FIRE and Barista FIRE</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The first decade of withdrawals is a cash-flow design, not a slogan.</strong></p>
        <p>The Canadian Retirement Guide covers withdrawal order, CPP and OAS timing, and how long savings have to last. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">Get the Retirement Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const sequenceOfReturnsRiskEarlyRetirementCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'early-retirement',
  slug: 'sequence-of-returns-risk-early-retirement-canada',
  title: 'Sequence of Returns Risk for Early Retirees in Canada',
  excerpt:
    'Early retirees can be hurt if markets fall while they withdraw. CPP and OAS start later. CDIC covers eligible deposits up to $100,000 per category.',
  content,
});
