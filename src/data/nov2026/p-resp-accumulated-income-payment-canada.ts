import { batchFooter, batchPost } from './types';

const D = '2026-12-12';
const HUB = '/category/taxes/registered-accounts-tax/';
const PAY = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/payments-resp.html';
const T1171 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1171.html';
const T1172 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1172.html';
const T1172PDF = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t1172/t1172-26e.pdf';
const ESDC = 'https://www.canada.ca/en/services/benefits/education/education-savings/paying-education.html';
const MANAGE = 'https://www.canada.ca/en/services/benefits/education/education-savings/managing-plan.html';
const R26 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';

const disclaimer = `General education, not tax or financial advice. AIP conditions, the 20% and 12% additional tax, the $50,000 lifetime RRSP reduction, Form T1171, Form T1172 and the CRA's own 2026 illustration are from the Canada Revenue Agency's RESP payments page, read on December 12, 2026. The 20.5% federal bracket is from the CRA's 2026 rates page, read the same day. Grant repayment when a plan is not used for school is from Employment and Social Development Canada, read the same day. The $10,000 comparison is a labelled example, not a real subscriber's return, and it is federal tax only. Provincial and territorial tax is not calculated. Confirm the promoter's AIP offer and your RRSP room before you sign a transfer.`;

const content = `<div class="container">

    <div class="hook">
        Earnings left in an RESP after school is off the table do not come out as a second grant. <span class="highlight">An accumulated income payment is the subscriber's income, plus an additional tax, unless an RRSP rollover reduces it.</span> The conditions, the forms and a worked comparison are in our <a href="${HUB}">registered-account tax rules</a>.
    </div>

    <p>An accumulated income payment is RESP investment earnings paid to one subscriber, included in that subscriber's income. An additional tax of 20% applies, or 12% for a Quebec resident, on the amount that is not reduced by an RRSP contribution. The <a href="${PAY}">Canada Revenue Agency</a> caps that reduction at a lifetime $50,000, and only when there is room to deduct it.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>An AIP is earnings paid to one Canadian-resident subscriber. It is not an educational assistance payment, not a refund of contributions, and not a joint cheque to two subscribers.</li>
            <li>The plan has to meet one of three gates on the <a href="${PAY}">CRA page</a>: the 9th-anniversary test with every living beneficiary at 21 and unable to receive an EAP; the 35th anniversary, or the 40th for a specified plan; or every beneficiary has died.</li>
            <li>Regular income tax and an additional tax both apply. The additional rate on the <a href="${PAY}">CRA payments page</a> is 20%, or 12% for a resident of Quebec. <a href="${T1172}">Form T1172</a> calculates the additional tax. It is due with the regular balance, usually by April 30 of the next year, which is the balance-due date the <a href="${PAY}">CRA payments page</a> names.</li>
            <li>An original subscriber can reduce the taxable AIP by up to $50,000 over a lifetime, on the <a href="${PAY}">CRA payments page</a>, by contributing to an RRSP, a PRPP or an SPP, or to a spouse's RRSP or SPP, in the year of the AIP or the first 60 days of the next year, and deducting that contribution for the year of the AIP.</li>
            <li>This page is the exit when school does not use the earnings. How an EAP is taxed to the student is a separate guide. How the grant was earned is a third.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#when">When an AIP is allowed</a></li>
            <li><a href="#tax">How the two taxes work</a></li>
            <li><a href="#rrsp">How the RRSP rollover and the forms work</a></li>
            <li><a href="#example">Cash versus an RRSP rollover</a></li>
            <li><a href="#grant">What happens to the grant</a></li>
            <li><a href="#not">How an AIP differs from an EAP</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="when">When can a subscriber take an accumulated income payment?</h2>
    <p>Both of the conditions the page requires together, and then one of three gates. On the <a href="${PAY}">CRA payments page</a>, the payment has to be made to, or for, a subscriber who is resident in Canada, and it has to be made to, or for, only one subscriber. A joint payment to two subscribers is not allowed. When more than one person is entitled, the page says the payments are made separately. An AIP is earnings. The page says it does not include an educational assistance payment, a payment to a designated educational institution in Canada, a refund of contributions, a transfer to another RESP, or a repayment under the Canada Education Savings Act or a designated provincial program.</p>
    <p>Any one of three further gates also has to be true. The payment is made after the year that includes the 9th anniversary of the RESP, and each individual, other than a person who has died, who is or was a beneficiary has reached 21 years of age and is not currently eligible to receive an EAP. Or the payment is made in the year that includes the 35th anniversary of the RESP, unless the RESP is a specified plan, in which case the payment is made in the year that includes the 40th anniversary. Or every beneficiary under the RESP has died when the payment is made. The 21-year age test and the 9th-anniversary test travel together. Meeting the anniversary without the age test, or the age test without the anniversary, does not open that first gate.</p>
    <p>The CRA may waive the first gate, the anniversary-and-age test, when it is reasonable to expect that a beneficiary will not be able to pursue post-secondary education because of a severe and prolonged mental impairment. The promoter makes that request in writing to the Registered Plans Directorate. The page gives the address. It does not say a subscriber's letter replaces the promoter's request. The other two gates, the anniversary-of-the-plan gate and the death gate, are not described as waiver cases on that page.</p>
    <p>Once the first AIP is paid, the RESP must be terminated by the end of February of the year after the year of that first payment. The page also says you do not have to close the plan on the day of the payment. The February deadline is the end date, not the payment date. Contributions can still be refunded under the refund rule, which is tax-free, and that refund is not itself an AIP. What an educational assistance payment looks like while a student is still in school is <a href="/blog/resp-withdrawals-eap-canada/">RESP withdrawals: EAPs and PSE payments</a>.</p>

    <h2 id="tax">How is an accumulated income payment taxed?</h2>
    <p>Two taxes, on the <a href="${PAY}">CRA payments page</a>. Regular income tax is the tax on the return, based on total taxable income. The additional tax is calculated on Form T1172, Additional Tax on Accumulated Income Payments from RESPs. The additional rate is 20%. For a resident of Quebec the additional rate on that page is 12%. The page does not print a separate Quebec percentage on top of the 12%. <a href="${T1172PDF}">Form T1172 for 2026</a> reaches that 12% in two steps: it multiplies the amount still subject to the additional tax by 20%, then, for a person who was a Quebec resident on December 31, multiplies that tax by 60%. The 60% line is the adjustment that produces the 12%. It is not a third tax. A Quebec subscriber should read Revenu Québec for the provincial piece. This guide does not state a provincial Quebec rate.</p>
    <p>The <a href="${PAY}">CRA payments page</a> says the promoter reports the AIP in box 040 of a T4A slip. The recipient includes it on line 13000 of the return for the year it is received. The additional tax goes on line 41800. A filled-out copy of Form T1172 goes with the return. The additional tax is due by the balance-due date for the regular tax, which the <a href="${PAY}">CRA payments page</a> says is usually April 30 of the year after the year the AIP was received. The form pages for <a href="${T1172}">T1172</a> and <a href="${T1171}">T1171</a> are the CRA's form entries. The dollar rules used below are the ones the payments page states in full.</p>
    <p>Promoters usually have to withhold both the regular tax and the additional tax. They do not have to withhold when two things are both true: the AIP is transferred directly to the subscriber's RRSP, PRPP or SPP, or to the RRSP or SPP of a spouse or common-law partner, and the subscriber's RRSP deduction limit allows the contribution to be deducted in the year it is made. The waiver of that withholding is Form T1171, Tax Withholding Waiver on Accumulated Income Payments from RESPs. Withholding is a prepayment. The return still reports the AIP and still computes the additional tax on whatever portion was not deducted.</p>

    <h2 id="rrsp">How does the RRSP rollover work, and what do T1171 and T1172 do?</h2>
    <p>The taxable AIP can be reduced, up to a lifetime maximum of $50,000 on the <a href="${PAY}">CRA payments page</a>, when the person receiving it is the original subscriber, or acquired the former subscriber's rights because of a marriage breakdown, or, where the plan has no subscriber, is or was the spouse or common-law partner of a deceased subscriber. That list is the <a href="${PAY}">CRA payments page</a>. <a href="${T1172PDF}">Form T1172</a> also names a subscriber who acquired a public primary caregiver's rights under a written agreement. The payments page does not print that case. The same page says you cannot reduce the AIP if you became a subscriber after the death of the original subscriber. The spouse case the page allows is the case where there is no subscriber of the plan. Becoming the subscriber after the death is the case the page refuses. Those are two different sentences, and a family that inherited the contract should read both before assuming the rollover is open.</p>
    <p>Both of the following also have to be true. The person contributes the amount to their own RRSP, PRPP or SPP, or to the RRSP or SPP of a spouse or common-law partner, in the year the AIP is received or in the first 60 days of the following year, which is the window on the <a href="${PAY}">CRA payments page</a>. And the RRSP deduction limit allows a deduction of that contribution on line 20800 for the year the AIP is received, and the person claims that deduction for that year. How deduction room is built is <a href="/blog/rrsp-deduction-limit-explained/">the RRSP deduction limit</a>. A contribution that is larger than the room cannot be deducted, and an undeducted contribution does not reduce the additional tax. The lifetime $50,000 on the <a href="${PAY}">CRA payments page</a> is a cap on AIPs that can be removed from the additional-tax base this way. It is not the $50,000 lifetime limit on contributions into an RESP, which is a different rule on the <a href="${MANAGE}">ESDC managing page</a> and in <a href="/blog/contribution-limits/">contribution limits</a>.</p>
    <p>The deduction does two jobs. It reduces taxable income, which reduces regular tax. It also reduces the AIP subject to the additional tax on Form T1172. The CRA says that if the deduction equals the AIP, the taxes on the AIP are zero. The money is then inside the RRSP. Tax on a later withdrawal from that RRSP or from a RRIF is a different year, at that year's rates, and it is not computed on this page. The withdrawal rules are <a href="/blog/rrsp-withdrawal-tax-by-province/">RRSP withdrawal tax by province</a>.</p>
    <p>The year of the deduction is the trap the <a href="${PAY}">CRA payments page</a> prints with its own 2026 figures. In that CRA example an original subscriber receives an AIP of $16,000 in July 2026, transfers $14,000 directly to her RRSP using Form T1171, and has an RRSP deduction limit of $14,000 with no other RRSP contributions. Additional tax is calculated on $2,000, which is $16,000 minus $14,000, at 20%, which is $400. She reports $16,000 on line 13000, the additional tax on line 41800, and the $14,000 deduction on line 20800. The page then changes one fact. If she had received the AIP in January 2026, transferred it in the first 60 days of 2026, and deducted it on her 2025 return, she would not be allowed to reduce the additional tax, because the deduction that reduces the additional tax has to be on the return for the year the AIP is received. Additional tax in that version is $3,200, which the page calculates as $16,000 times 20%. Those figures are the CRA's. The comparison further down uses different figures on purpose.</p>

    <h2 id="example">What does cash versus an RRSP rollover cost in federal tax?</h2>
    <p>Regular federal tax depends on the bracket the AIP lands in. For the 2026 tax year, the <a href="${R26}">CRA rates page</a> taxes the portion of taxable income from $58,523.01 to $117,045 at 20.5%. An AIP that sits entirely inside that band is taxed at 20.5% for the regular federal piece, and then the additional tax is 20% of the amount that was not deducted, for a subscriber who is not a Quebec resident. The additional tax does not replace the 20.5%. It stacks on top.</p>
    <p class="did-you-know" data-info-gain>In this labelled 2026 example, a subscriber already inside the 20.5% federal bracket who takes a $10,000 AIP in cash pays $2,050 of regular federal tax plus $2,000 of additional tax, $4,050 in total. Rolling $6,000 to an RRSP and keeping $4,000 in cash costs $1,620 of federal tax. Rolling all $10,000, with room to deduct it for 2026, costs $0 of federal tax on the AIP in that year.</p>
    <div class="example-box">
        <p><strong>Example only.</strong> The subscriber is the original subscriber, lives outside Quebec, and already has example taxable income of $70,000 before the AIP, which is inside the 20.5% band that the <a href="${R26}">2026 rates page</a> runs up to $117,045. The AIP is an example $10,000. Adding it still lands at $80,000, inside that band, so the whole example AIP is taxed at 20.5% if nothing is deducted. No other deduction is in the example. Provincial tax is not calculated. The lifetime room used in the rollover columns is under the <a href="${PAY}">CRA's</a> $50,000 lifetime cap.</p>
        <p>Cash, with no RRSP contribution. Regular federal tax on the example AIP is $10,000 times 20.5%, which is $2,050. Additional tax is $10,000 times 20%, which is $2,000. Federal tax on this example AIP is $4,050. The subscriber still reports the $10,000 as income.</p>
        <p>Partial rollover. The example subscriber has $6,000 of RRSP deduction room and contributes that $6,000 in 2026, deducted on the 2026 return. The amount left for the additional tax is $4,000. Regular federal tax on that $4,000 is $4,000 times 20.5%, which is $820. Additional tax is $4,000 times 20%, which is $800. Federal tax on this example AIP is $1,620. The $6,000 is in the RRSP.</p>
        <p>Full rollover. The example subscriber has at least $10,000 of RRSP deduction room, contributes the whole example AIP in 2026, and deducts it for 2026. The deduction equals the AIP. The CRA's rule, quoted above, is that the taxes on the AIP are then zero. Federal tax on this example AIP in 2026 is $0. The $10,000 will be taxed in the year it comes out of the RRSP or a RRIF. That later rate is not in this table.</p>
    </div>
    <div class="table-wrapper">
        <table>
            <caption>Labelled 2026 example: federal tax on a $10,000 accumulated income payment for a subscriber already in the 20.5% bracket, outside Quebec. Provincial tax is not included.</caption>
            <thead>
                <tr><th>Choice</th><th>Deducted for 2026</th><th>Regular federal tax</th><th>Additional tax</th><th>Federal total</th></tr>
            </thead>
            <tbody>
                <tr><td>Cash</td><td>$0</td><td>$2,050</td><td>$2,000</td><td>$4,050</td></tr>
                <tr><td>Roll $6,000, keep $4,000 in cash</td><td>$6,000</td><td>$820</td><td>$800</td><td>$1,620</td></tr>
                <tr><td>Roll all $10,000</td><td>$10,000</td><td>$0</td><td>$0</td><td>$0</td></tr>
            </tbody>
        </table>
    </div>
    <p>The cash column is the expensive one in the year of the payment because 20.5% and 20% both apply to the full example AIP. The full rollover column is not a forgiveness of tax. It moves the income into a plan that taxes it on the way out. A subscriber with no RRSP room cannot use the middle or the right column. A subscriber who deducts the contribution on the prior year's return, the way the CRA's January example warns, keeps the additional tax on the full AIP even though the regular deduction was used a year earlier.</p>

    <h2 id="grant">What happens to the grant when the earnings come out as an AIP?</h2>
    <p>An AIP does not include a repayment of the grant. The repayment is a separate movement. On the <a href="${MANAGE}">ESDC managing page</a>, if the RESP is not used for education, the Canada Education Savings Grant can be shared with a sibling who still has grant room, and otherwise must be returned to the Government of Canada. The Canada Learning Bond on that page can only be used by an eligible beneficiary for education, so an unused bond is returned to the Government of Canada. When the plan is closed, benefit money is returned to the government, or to a province for a provincial benefit, and personal contributions are returned to the subscriber untaxed. The earnings can be paid to the subscriber and taxed as an AIP, transferred to an RRSP of the subscriber or the subscriber's spouse, transferred to the child's RDSP, or gifted to a designated educational institution. The page says you do not need to close the RESP in order to receive an AIP. The CRA's February termination rule, above, still applies after the first AIP.</p>
    <p><a href="${MANAGE}">ESDC</a> also says a subscriber may be able to transfer up to $50,000 of earnings from the RESP to an RRSP as an accumulated income payment, and it points to the CRA for the conditions. That $50,000 is the same lifetime reduction the <a href="${PAY}">CRA</a> prints, not a second, extra $50,000. A rollover of earnings to an RDSP is a different exit. The <a href="${PAY}">CRA payments page</a> says that rollover is not subject to regular income tax or the additional 20% tax when the conditions on that page are met, and that remaining grants and the Canada Learning Bond are repaid. This guide does not restate the RDSP age and lifetime tests. They live on that CRA page.</p>
    <p><a href="/blog/resp-grants-cesg-clb-canada/">RESP grants</a> is where the grant and the bond are earned. <a href="/blog/resp-vs-tfsa-vs-in-trust-account/">RESP versus a TFSA versus an in-trust account</a> is the decision to open the plan. Neither of those pages is the tax on the way out. <a href="${ESDC}">ESDC's paying-for-education page</a> is the path that avoids an AIP entirely, by paying earnings to the student as an educational assistance payment while a qualifying or specified program is underway.</p>

    <h2 id="not">How is an accumulated income payment different from an EAP?</h2>
    <p>The recipient is different, and so is the tax. An educational assistance payment is paid to or for the student and is the student's income, with no additional 20% tax described on the <a href="${PAY}">CRA payments page</a>. An accumulated income payment is paid to one subscriber and carries both regular tax and the additional tax, unless the RRSP reduction brings both to zero. Contributions are in neither payment. They are a refund, and the CRA says they are not income. A family that still has a student who can qualify for an EAP is in the withdrawal guide, not in this one. Taking an AIP ends the plan by the following February, which is a poor fit for a beneficiary who might still study.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can two subscribers split one AIP cheque?</h3>
    <p>No. The CRA says an AIP cannot be made as a single joint payment to separate subscribers. If more than one person is entitled, each payment is made separately.</p>
    <h3>Which anniversary opens the first gate?</h3>
    <p>The <a href="${PAY}">CRA's</a> first gate is a payment after the year that includes the 9th anniversary of the plan, and only if every living beneficiary is at least 21 and not eligible for an EAP. The 35th-anniversary gate and the death gate on that page do not use that 9th-anniversary test.</p>
    <h3>Is the additional tax 20% instead of regular tax?</h3>
    <p>No. Regular tax and the additional tax both apply. The additional rate is 20%, or 12% for a resident of Quebec. A deduction that equals the AIP brings both taxes on that AIP to zero for the year, if the person is allowed to use the reduction and has the RRSP room.</p>
    <h3>Which form stops the withholding, and which form computes the tax?</h3>
    <p>Form T1171 is the withholding waiver, given to the promoter so a direct transfer to an RRSP, PRPP or SPP can move without withholding when the deduction room is there. Form T1172 computes the additional tax and is filed with the return. The AIP is still reported on the T4A even when part of it is transferred.</p>
    <h3>Can the RRSP contribution be deducted on last year's return and still cut the additional tax?</h3>
    <p>Only if the deduction is claimed for the year the AIP is received. The CRA's 2026 example shows a January payment that is deducted on the prior return: the additional tax is then calculated on the full AIP. A transfer in the first 60 days, which is the window on the <a href="${PAY}">CRA payments page</a>, can be deducted for either year for regular RRSP purposes, and the additional-tax reduction follows only the year of the AIP.</p>
    <h3>Does the grant come out with the AIP?</h3>
    <p>The AIP itself is earnings. If the plan is not used for education, ESDC says the Canada Education Savings Grant is shared with a sibling who has room or returned to the Government of Canada, and an unused Canada Learning Bond is returned. Closing the plan returns the benefit money to the government.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${PAY}">Canada Revenue Agency: RESP payments, transfers and rollovers, including accumulated income payments, the additional tax, the $50,000 reduction and the 2026 illustration</a>, reviewed December 12, 2026</li>
        <li><a href="${T1171}">Canada Revenue Agency: Form T1171, Tax Withholding Waiver on Accumulated Income Payments from RESPs</a>, reviewed December 12, 2026</li>
        <li><a href="${T1172}">Canada Revenue Agency: Form T1172, Additional Tax on Accumulated Income Payments from RESPs</a>, reviewed December 12, 2026</li>
        <li><a href="${T1172PDF}">Canada Revenue Agency: Form T1172 (2026), the 20% additional-tax lines and the 60% Quebec adjustment</a>, reviewed December 12, 2026</li>
        <li><a href="${R26}">Canada Revenue Agency: 2026 federal income tax rates and brackets, including the 20.5% band</a>, reviewed December 12, 2026</li>
        <li><a href="${MANAGE}">Employment and Social Development Canada: managing an RESP, including grant repayment when the plan is not used for education and the $50,000 RRSP transfer</a>, reviewed December 12, 2026</li>
        <li><a href="${ESDC}">Employment and Social Development Canada: paying for education from an RESP</a>, reviewed December 12, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/resp-withdrawals-eap-canada/">RESP withdrawals: EAPs and PSE payments</a> — the student's payment while school is still possible.</li>
        <li><a href="/blog/rrsp-deduction-limit-explained/">RRSP deduction limit</a> — the room an AIP rollover has to fit inside.</li>
        <li><a href="/blog/rrsp-withdrawal-tax-by-province/">RRSP withdrawal tax</a> — the tax in the year the rolled amount comes out.</li>
        <li><a href="/blog/resp-grants-cesg-clb-canada/">RESP grants</a> — the grant that is repaid or shared if school never happens.</li>
        <li><a href="/blog/t4a-slip-explained-canada/">T4A slip</a> — where box 040 is reported.</li>
        <li><a href="/blog/contribution-limits/">Contribution limits</a> — the other $50,000, the lifetime cap on putting money in.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The additional tax is a line of its own.</strong></p>
        <p>The 2026 tax guide covers the return around an RESP wind-up: line 13000, the RRSP deduction, and the difference between a deduction and a credit. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/resp-withdrawals-eap-canada/">RESP withdrawals: how EAPs and PSE payments work</a> &middot; <a href="/blog/rrsp-deduction-limit-explained/">RRSP deduction limit: what the number on your notice means</a> &middot; <a href="/blog/resp-grants-cesg-clb-canada/">RESP grants explained: CESG, the Canada Learning Bond and provincial grants</a> &middot; <a href="/blog/resp-vs-tfsa-vs-in-trust-account/">Saving for kids: RESP vs TFSA vs an in-trust account</a> &middot; <a href="/blog/rrsp-withdrawal-tax-by-province/">RRSP withdrawal tax by province</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const respAccumulatedIncomePaymentCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'registered-accounts-tax',
  slug: 'resp-accumulated-income-payment-canada',
  title: 'RESP Accumulated Income Payments (AIP): Tax, Rules and RRSP Rollover',
  excerpt:
    'An RESP accumulated income payment is the subscriber\u2019s income plus an additional tax of 20%, or 12% in Quebec. A lifetime $50,000 can be reduced with an RRSP contribution and Form T1171.',
  content,
});
