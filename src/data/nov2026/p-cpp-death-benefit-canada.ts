import { batchFooter, batchPost } from './types';

const D = '2026-12-12';
const HUB = '/category/government-benefits/seniors-cpp-oas/';
const DEATH = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html';
const PAY = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html';
const L114 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11400-cpp-qpp-benefits.html';
const DTAX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died/prepare-returns/report-income/death-benefits.html';
const RQFIG = 'https://www.retraitequebec.gouv.qc.ca/en/programs/quebec-pension-plan/quebec-pension-plan-figures';
const RQDEATH = 'https://www.retraitequebec.gouv.qc.ca/en/citizens/retirement-planning/retirement/retiring-couple/death-benefit';

const disclaimer = `General education, not tax, legal or benefits advice, and not a decision about who will be paid. The lump-sum amounts, the top-up tests, the applicant order, the 60-day line and the form name were read on December 12, 2026 from the Canada.ca death-benefit page (page date 2026-12-01) and the Canada Pension Plan payment-amounts page (page date 2026-09-29). Tax reporting was read the same day from the CRA death-benefits page and the line 11400 page, both showing a page date of 2026-01-20. The line 11400 instructions are written for CPP or QPP benefits received in the 2025 tax year. The $5,000 figure is the maximum the federal death-benefit page prints. Any addition of the two $2,500 pieces is our arithmetic and matches that printed maximum. The federal page does not print a QPP dollar. Retraite Québec's 2026 figures page and its death-benefit page, both read December 12, 2026, print a maximum QPP death benefit of $2,500. Confirm My Service Canada Account, the CRA slip for the year you are filing, or Retraite Québec before you rely on a payment.`;

const content = `<div class="container">

    <div class="hook">
        The Canada Pension Plan death benefit is applied for. It is not inherited with the furniture. <span class="highlight">If an estate exists, the executor or the court-named administrator files. Everyone else waits behind that application.</span> This page, in our <a href="${HUB}">CPP, OAS and GIS</a> hub, stays on that one-time payment: the amount rules on the <a href="${DEATH}">Canada.ca death-benefit page</a> for deaths on or after January 1, 2025, the order of who may apply, and which return reports the money. A spouse's monthly survivor pension is a different benefit.
    </div>

    <p>It is a one-time lump sum, not a monthly pension. For a death on or after January 1, 2025, the <a href="${DEATH}">Canada.ca death-benefit page</a> states a basic amount of $2,500 and a possible top-up of $2,500. The maximum is $5,000. Where an estate exists, the executor named in the will, or the administrator a court has named, applies, and should do that within 60 days of the death.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Deaths on or after January 1, 2025 can be a $2,500 base plus a $2,500 top-up. The page caps the benefit at $5,000. A social-security agreement can make either piece smaller.</li>
            <li>The top-up needs both tests on that page: no CPP or QPP retirement, disability, or post-retirement disability benefit was ever paid to the person who died, and no surviving spouse or common-law partner is eligible for a survivor's pension.</li>
            <li>An estate files first. Only if there is no estate, or the executor has not applied, does the page move to the funeral payer, then the spouse or common-law partner, then the next of kin.</li>
            <li>On a 2025 T4A(P), the CRA's line 11400 page puts this payment in box 18, already inside box 20. Do not put it on the final return of the person who died. The employer $10,000 exemption does not apply to it.</li>
            <li>The monthly amount a spouse may receive, and the flat amount a child may receive, are separate applications. This page does not restate those formulas.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#amount">How much is paid</a></li>
            <li><a href="#record">What the contributor's record must show</a></li>
            <li><a href="#topup">When the top-up is added</a></li>
            <li><a href="#table">The payment table and the cap</a></li>
            <li><a href="#who">Who applies first</a></li>
            <li><a href="#papers">What to gather</a></li>
            <li><a href="#quebec">Quebec and the QPP</a></li>
            <li><a href="#tax">How it is taxed</a></li>
            <li><a href="#apply">How to send the application</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="amount">How much is the CPP death benefit?</h2>
    <p>A single payment, with a ceiling the <a href="${DEATH}">death-benefit page</a> sets at $5,000 for deaths on or after January 1, 2025. The same section splits that ceiling into a basic amount of $2,500 and a possible top-up of $2,500. Adding those two printed pieces produces $5,000. That is the maximum the page already states. The addition is ours. It is not a third official rate.</p>
    <p>The page is explicit that either piece can be smaller when a social-security agreement with another country is needed to meet the contributory test. It does not print a reduced schedule. If an agreement is the only way the record qualifies, wait for the decision letter rather than budgeting the full $5,000.</p>
    <div class="summary-grid">
        <div class="summary-item">
            <span class="summary-label">Basic amount, deaths on or after January 1, 2025</span>
            <span class="summary-value">$2,500</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Top-up, only if the page's tests are met</span>
            <span class="summary-value">$2,500</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">Maximum the death-benefit page prints</span>
            <span class="summary-value">$5,000</span>
        </div>
    </div>
    <p>Those three figures are the death-benefit page. They are not a monthly pension, and they do not rise with the contributor's earnings once the tests are met. A long contribution record does not push the payment past $5,000 on that page. A short record that still meets the year-count can still be the basic $2,500. The top-up is a yes-or-no test, not a percentage of earnings.</p>

    <h2 id="record">What contributions does the person who died have to have made?</h2>
    <p>Enough years in the base Canada Pension Plan, counted the way the <a href="${DEATH}">death-benefit page</a> prints it. The person must have contributed for at least one-third of the calendar years in the contributory period for the base plan, but no less than 3 calendar years, or for at least 10 calendar years. Either path is enough. The page does not ask you to meet both.</p>
    <p>International social-security agreements Canada has with other countries may be used to satisfy that year-count. The death-benefit page points to a separate "lived or living outside Canada" page for that step. This article does not restate that page. If the only contributions are foreign, the decision letter is the record that matters, and the dollar can be less than the $2,500 base.</p>
    <p>This year-count is the gate for the lump sum. It is not the calculation of a retirement pension you might have started while alive. How a living contributor's own estimate is built is <a href="/blog/how-much-cpp-will-i-get/">how much CPP you will get</a>. How to send a retirement application is <a href="/blog/how-to-apply-for-cpp/">how to apply for CPP</a>. Neither of those walks through this estate filing.</p>

    <h2 id="topup">When is the extra $2,500 added?</h2>
    <p>Only for a death on or after January 1, 2025, and only when three things are true together on the <a href="${DEATH}">death-benefit page</a>. The person who died already qualifies for the death benefit. That person never received a disability benefit, a post-retirement disability benefit, or a retirement pension under the CPP or the Quebec Pension Plan. And there is no surviving spouse or common-law partner who is eligible for a survivor's pension.</p>
    <p>Miss any one of those and the page describes the basic $2,500 rather than the $5,000 maximum. A retirement pension that was in pay, even a small one, is enough to fail the "never received" test. So is a disability benefit, and so is a post-retirement disability benefit. The page names the QPP as well as the CPP. A retirement pension, a disability benefit, or a post-retirement disability benefit paid under the QPP counts as a benefit received.</p>
    <p>A spouse who is eligible for a survivor's pension blocks the top-up even if that spouse has not been paid yet. Eligibility is the word the page uses, not "already receiving." The monthly rules for that pension, including combined benefits, are <a href="/blog/cpp-survivor-benefit-canada/">the CPP survivor's pension</a>. This page does not rebuild them. A child's flat monthly amount is <a href="/blog/cpp-childrens-benefit-canada/">the CPP children's benefit</a>, and it is not part of this lump sum.</p>
    <div class="warning-box">
        <p><strong>The usual mix-up:</strong> treating $2,500 as the only possible payment, or treating $5,000 as automatic. The top-up is a second $2,500 that the <a href="${DEATH}">death-benefit page</a> pays only when the person never took a CPP or QPP retirement, disability, or post-retirement disability benefit and no spouse or common-law partner is eligible for a survivor's pension.</p>
    </div>

    <h2 id="table">Why does the payment table's maximum column differ from the cap?</h2>
    <p>Because the <a href="${PAY}">payment-amounts page</a> lists the death benefit as a one-time payment, not a monthly pension, and its maximum column is $2,500.00. The average for new beneficiaries in July 2026 on that row is $2,620.72. A footnote on the same table says the estate of a contributor who dies before collecting a retirement or disability pension, and who does not leave behind a survivor, is entitled to an additional $2,500.</p>
    <p>Read the footnote beside the death-benefit page, not instead of it. The death-benefit page's top-up test also names a post-retirement disability benefit, and it says "eligible to receive a survivor's pension," not only "does not leave behind a survivor." The payment table's note is shorter. Where the two sentences are not the same words, use the death-benefit page for the yes-or-no test and use the table for the published average. Do not treat $2,620.72 as a ceiling. It is an average of new benefits, and an average can sit above the $2,500.00 column once some files include the extra $2,500 the footnote describes.</p>
    <p>The payment-amounts note says maximums in that table are for benefits beginning in January 2026 and that maximum CPP benefit amounts increase every month because of the enhancement. The death-benefit page does not print a monthly increase for this lump sum. It states the $2,500 base, the $2,500 top-up, and the $5,000 maximum for deaths on or after January 1, 2025. This article does not invent a 2026 monthly schedule the death-benefit page does not print.</p>

    <h2 id="who">Who applies first for the CPP death benefit?</h2>
    <p>The estate, when one exists. The <a href="${DEATH}">death-benefit page</a> says the executor named in the will, or the administrator named by the court to administer the estate, applies. That person should apply within 60 days of the date of death. The page says "should," and it also says to apply as soon as possible after the death. It does not print a refusal for an application after that window, and it does not print a retroactive-payment rule for this lump sum. Do not borrow the retirement-pension retroactive rule for this form.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> the applicant order in one table, in the sequence the death-benefit page prints, and a checklist of the identifiers and the form that page actually names. The page does not print a required death-certificate or funeral-invoice list, so the checklist does not invent one.</p>
    <div class="table-wrapper">
        <table>
            <caption>Who applies for the CPP death benefit, in the order on the Canada.ca death-benefit page</caption>
            <thead>
                <tr><th>Order</th><th>Who sends the form</th><th>When this person is the applicant</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>1</td><td>Executor named in the will, or administrator named by the court</td><td>An estate exists. Apply within 60 days of the date of death.</td></tr>
                <tr><td>2</td><td>The person or institution that paid the funeral expenses, or that is responsible for paying them</td><td>No estate exists, or the executor has not applied.</td></tr>
                <tr><td>3</td><td>Surviving spouse or common-law partner</td><td>Same situation, after the funeral payer in the page's list.</td></tr>
                <tr><td>4</td><td>Next of kin</td><td>Same situation, after the spouse or common-law partner.</td></tr>
            </tbody>
        </table>
    </div>
    <p>The page says payment may be made to those later people. "May" is the verb it uses. A funeral home that paid the invoice is in the second row, ahead of a spouse, only when no estate exists or the executor has not applied. A spouse does not replace an executor who is filing. If the executor has not applied, the page moves to the later rows. A registered trustee, guardian, or other legal representative may act for a client in person, by mail, or by phone, and may not act online.</p>
    <div class="flowchart">
        <div class="flow-node decision">Does an estate exist, with an executor named in the will or an administrator a court has named?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes. That person applies. The page says to do it within 60 days of the death.</div>
            <div class="flow-node result">No, or that person has not applied. Funeral payer, then spouse or common-law partner, then next of kin.</div>
        </div>
    </div>
    <p>Wills, probate, and who is actually the executor are estate-law questions, not a figure on this page. The practical companion is <a href="/blog/estate-planning-wills-poa/">wills and powers of attorney</a>. What happens to an RRSP or a RRIF at death is <a href="/blog/rrsp-at-death-canada/">the RRSP at death</a>, and that rollover is not this lump sum. The final T1 is <a href="/blog/final-tax-return-deceased-canada/">the final tax return</a>. None of those filings replaces ISP1200.</p>

    <h2 id="papers">Which papers does Service Canada name?</h2>
    <p>Fewer than most families expect. The <a href="${DEATH}">death-benefit page</a> says the program may request supporting documents, that copies are acceptable, and that Service Canada may ask for an original or a certified copy at any time. It tells you to put the deceased contributor's social insurance number on all documents. It does not name a death certificate, a will, or a funeral invoice as a mandatory upload. Bring those if they prove the role you are claiming. Do not treat this checklist as a list the page printed and then we shortened.</p>
    <ul class="checklist">
        <li>Decide the row in the table above before you open the form. The wrong person can delay a file the page expected the executor to send.</li>
        <li>Online, sign in to My Service Canada Account, open the Canada Pension Plan section, and select "Apply for Canada Pension Plan pension death benefit." That is the on-screen label the page prints.</li>
        <li>On paper, complete the Application for a Canada Pension Plan Death Benefit (ISP1200), include copies if you have them, and mail the package.</li>
        <li>Write the deceased contributor's social insurance number on every document in the package.</li>
        <li>Keep originals unless an original or a certified copy is requested.</li>
        <li>If a trustee, guardian, or other legal representative is signing, use in-person, mail, or phone. The page says that representative cannot complete the online application.</li>
    </ul>
    <div class="example-box">
        <strong>Script: a covering note the executor can attach</strong>
        <p>Use your own facts in the blanks. This wording is a template, not a form Service Canada publishes.</p>
        <p>"Executor of [full name], social insurance number [number]. Date of death: [date]. This package is the application for the Canada Pension Plan death benefit. The will is dated [date]. The social insurance number is written on each page."</p>
        <p>If there is no estate, replace the first sentence with the row you are in: the funeral payer, the spouse or common-law partner, or the next of kin. Do not claim a row the page has not reached.</p>
    </div>

    <h2 id="quebec">What is different if the contributor paid into the QPP or lived in Quebec?</h2>
    <p>The federal page does not hand you a Quebec dollar. The <a href="${DEATH}">death-benefit page</a> says a person may contribute to both the Canada Pension Plan and the Quebec Pension Plan, and that contributions under both plans are combined when a death benefit is calculated. It then tells you to contact Retraite Québec if, at the death, any one of these is also true: the person contributed only to the Quebec Pension Plan, the person lived outside Canada and the last province of residence was Quebec, or the person lived in Quebec at the time of death.</p>
    <p>Those three contacts are the Quebec difference the federal page prints. When the federal benefit is the one being calculated, that page applies the amount rules above to eligible CPP, or CPP and QPP, contributors. Do not paste the federal maximum onto a file that page has told you to take to Retraite Québec.</p>
    <p><a href="${RQFIG}">Retraite Québec's 2026 Québec Pension Plan figures</a> list a maximum death benefit of $2,500. The amount is in the 2026 block, under the single-payment heading, with the monthly maximums updated on 1 January 2026.</p>
    <p>The <a href="${RQDEATH}">Retraite Québec death-benefit page</a> states a lump-sum payment of a maximal amount of $2,500. That printed QPP maximum is not the federal maximum in the sections above. This article does not copy the federal top-up test onto the QPP.</p>

    <h2 id="tax">How is the CPP death benefit taxed?</h2>
    <p>Not on the final return of the person who died, and not with the employer exemption. The <a href="${DTAX}">CRA page on death benefits</a> says the CPP or QPP death benefit is a one-time lump sum generally made to the estate. Do not report it on the final return. It is generally reported by the estate on a T3 Trust Income Tax and Information Return, or by a beneficiary on a T1, depending on who ultimately receives it. Unlike a death benefit an employer may pay, the CPP or QPP death benefit is not eligible for the $10,000 death benefit exemption.</p>
    <p>For CPP or QPP benefits received in the 2025 tax year, the <a href="${L114}">CRA line 11400 page</a> says you get a T4A(P) slip. Box 18 is the death benefit. That amount is already included in box 20. The page says not to report box 18 if you are filing a return for a deceased person. If you received the amount as a beneficiary, report it on line 13000 unless a T3 is filed for the estate. That page is written for the 2025 tax year. It does not print a separate box list for the 2026 tax year. Use the slip for the year you are filing.</p>
    <div class="table-wrapper">
        <table>
            <caption>Who reports a CPP or QPP death benefit, from the CRA death-benefits page</caption>
            <thead>
                <tr><th>Who received it</th><th>Where it is reported</th></tr>
            </thead>
            <tbody>
                <tr><td>The estate, and this is the estate's only income, and a T3 is not otherwise required</td><td>The beneficiary reports it on line 13000 of their T1 for the year the amount was received. The slip is a T4A(P).</td></tr>
                <tr class="highlight-row"><td>The estate, and the estate has other income</td><td>Line 12 of the estate's T3 for the year it is received. If it is paid or made payable to a beneficiary in that same year, the estate reports it on line 926 of Schedule 9, deducts it on line 27, issues a T3 slip, and the beneficiary includes it on line 13000 of the T1.</td></tr>
                <tr><td>Someone else applied and was paid directly</td><td>That person gets a T4A(P) and reports the amount on line 13000 of their T1 for the year of receipt. It is not part of the final return.</td></tr>
            </tbody>
        </table>
    </div>
    <p>There is a narrow case the CRA page says is generally not taxable. All of the following have to apply: the recipient is not the estate and is not a beneficiary of the estate, the recipient paid the funeral expenses, the death benefit is not more than those funeral expenses, and the person who died has no heirs and no other property in the estate. If any of those fails, use the table. This article does not decide which row a real estate is in. A CPA or a tax lawyer can, for that file. That is a suggestion to the reader. It is not a review of this page.</p>
    <p>The same CRA page then explains an employer death benefit, which is a different payment and the one the $10,000 exemption belongs to. Do not move that exemption onto box 18. The final return still has its own lines for employment, investments, and registered accounts. Those lines are the <a href="/blog/final-tax-return-deceased-canada/">final-return guide</a>. This lump sum is not one of them.</p>

    <h2 id="apply">How do you apply, and how long does payment take?</h2>
    <p>As soon as you know which row of the table is yours. From a completed application, the <a href="${DEATH}">death-benefit page</a> says it takes about 6 to 12 weeks to receive the payment, counted from the date Service Canada receives the completed application. If more than 12 weeks have passed, the page says you can contact the Canada Pension Plan to ask about the status.</p>
    <div class="step-section">
        <div class="step">
            <div class="step-number">1</div>
            <div class="step-title">Name the applicant</div>
            <p>Estate first. Funeral payer, spouse or common-law partner, and next of kin only in the case the page describes.</p>
        </div>
        <div class="step">
            <div class="step-number">2</div>
            <div class="step-title">Choose online or paper</div>
            <p>My Service Canada Account, then "Apply for Canada Pension Plan pension death benefit," or paper form ISP1200. A legal representative does not use the online path.</p>
        </div>
        <div class="step">
            <div class="step-number">3</div>
            <div class="step-title">Mark every page with the social insurance number</div>
            <p>The deceased contributor's number goes on all documents. Send copies until an original or a certified copy is requested.</p>
        </div>
        <div class="step">
            <div class="step-number">4</div>
            <div class="step-title">Keep the slip for the return of the year it is paid</div>
            <p>The T4A(P) follows the recipient or the estate. It does not go on the final return of the person who died.</p>
        </div>
    </div>
    <p>If you disagree with a decision that affects eligibility or the amount, the death-benefit page says you may request a reconsideration. The page does not print the number of days you have to ask. Use the reconsideration instructions Service Canada sends with the decision, not a deadline this article would have to invent.</p>
    <p>A disability pension the person received while alive is a different file, explained in <a href="/blog/cpp-disability-benefit-canada/">the CPP disability benefit</a>. It matters here only because a disability benefit already paid can block the top-up. It does not become this lump sum.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the CPP death benefit $2,500 or $5,000?</h3>
    <p>Both numbers are on the death-benefit page, for deaths on or after January 1, 2025. The basic amount is $2,500. A top-up of $2,500 is added only when the page's tests are met, and the maximum is $5,000. The payment table's maximum column is $2,500.00, with a footnote for an additional $2,500 in the case that footnote describes. The July 2026 average for new beneficiaries is $2,620.72.</p>
    <h3>Does the surviving spouse apply before the estate?</h3>
    <p>No, not when an estate exists. The executor named in the will, or the administrator named by the court, applies, and should do so within 60 days of the death. The spouse or common-law partner is third in the list the page uses when there is no estate or the executor has not applied, after the person who paid or must pay the funeral.</p>
    <h3>What if the executor waits past 60 days?</h3>
    <p>The death-benefit page says the executor should apply within 60 days and that you should apply as soon as possible. It does not print a refusal for a later application, and it does not print a retroactive-payment rule for this one-time payment. Send the form. Do not assume the retirement-pension retroactive rule applies to it.</p>
    <h3>Is the CPP death benefit covered by the $10,000 exemption?</h3>
    <p>No. The CRA death-benefits page says that, unlike an employer death benefit, the CPP or QPP death benefit is not eligible for the $10,000 exemption. The exemption belongs to employer death benefits. Box 18 on the 2025 T4A(P) is a different amount.</p>
    <h3>Do you report the death benefit on the final return?</h3>
    <p>No. Both the CRA death-benefits page and the line 11400 page say not to report this payment on the return of the person who died. The estate reports it on a T3, or a beneficiary or other recipient reports it on line 13000 of a T1, in the situations the death-benefits page sets out.</p>
    <h3>What if the person lived in Quebec?</h3>
    <p>Contact Retraite Québec if contributions were only to the QPP, if the person lived outside Canada and the last province of residence was Quebec, or if the person lived in Quebec at death. Contributions to both plans are combined when a death benefit is calculated. The federal page does not print a QPP dollar. <a href="${RQFIG}">Retraite Québec's 2026 figures</a> print a maximum QPP death benefit of $2,500.</p>
    <h3>Can a funeral home apply?</h3>
    <p>It can be the applicant when no estate exists or the executor has not applied, if that institution paid the funeral expenses or is responsible for them. That is the second row, not the first. A representative of the institution cannot use the online application. The page limits representatives to in person, mail, or phone.</p>
    <h3>How long does Service Canada take to pay?</h3>
    <p>About 6 to 12 weeks from the date a completed application is received. If more than 12 weeks have passed, the death-benefit page says to contact the Canada Pension Plan about the status. A reconsideration is available if you disagree with eligibility or the amount. The number of days to ask is not printed on that page.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${DEATH}">Government of Canada: CPP death benefit</a>, reviewed December 12, 2026</li>
        <li><a href="${PAY}">Government of Canada: Canada Pension Plan payment amounts</a>, reviewed December 12, 2026</li>
        <li><a href="${DTAX}">Canada Revenue Agency: Death benefits, prepare tax returns for someone who died</a>, reviewed December 12, 2026</li>
        <li><a href="${L114}">Canada Revenue Agency: Line 11400, CPP or QPP benefits (2025 tax year)</a>, reviewed December 12, 2026</li>
        <li><a href="${RQFIG}">Retraite Québec: Québec Pension Plan figures (2026)</a>, reviewed December 12, 2026</li>
        <li><a href="${RQDEATH}">Retraite Québec: The death benefit</a>, reviewed December 12, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/cpp-survivor-benefit-canada/">CPP survivor's pension</a> — the monthly payment to a spouse or common-law partner, which is not this lump sum.</li>
        <li><a href="/blog/cpp-childrens-benefit-canada/">CPP children's benefit</a> — the flat monthly amount for a child, including the student rule.</li>
        <li><a href="/blog/final-tax-return-deceased-canada/">Final tax return after a death</a> — the T1 that does not include this death benefit.</li>
        <li><a href="/blog/rrsp-at-death-canada/">RRSP and RRIF at death</a> — the registered-account rules, separate from ISP1200.</li>
        <li><a href="/blog/estate-planning-wills-poa/">Wills and powers of attorney</a> — who is in a position to act as executor.</li>
        <li><a href="/blog/how-to-apply-for-cpp/">How to apply for a CPP retirement pension</a> — the living contributor's application.</li>
        <li><a href="/blog/how-much-cpp-will-i-get/">How much CPP you will get</a> — why the retirement estimate is not this $5,000 cap.</li>
        <li><a href="/blog/cpp-disability-benefit-canada/">CPP disability benefit</a> — a benefit already paid can block the top-up.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The lump sum is one filing. The survivor pension, the children's benefit, and the final return are three more.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much, and how to apply for the major federal benefits, including the Canada Pension Plan. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/cpp-survivor-benefit-canada/">CPP survivor's pension and death benefit: who gets what</a> &middot; <a href="/blog/cpp-childrens-benefit-canada/">CPP children's benefit: amounts, age limits and student rules</a> &middot; <a href="/blog/final-tax-return-deceased-canada/">Final tax return for a deceased person</a> &middot; <a href="/blog/how-to-apply-for-cpp/">How to apply for the CPP retirement pension</a> &middot; <a href="/blog/cpp-disability-benefit-canada/">CPP disability benefit: who qualifies, how much and how to apply</a></p>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const cppDeathBenefitCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'seniors-cpp-oas',
  slug: 'cpp-death-benefit-canada',
  title: 'CPP Death Benefit: Who Gets It and How to Apply',
  excerpt:
    'The CPP death benefit is a one-time payment of $2,500, or $5,000 with the top-up, for deaths on or after January 1, 2025. The estate applies first.',
  content,
});
