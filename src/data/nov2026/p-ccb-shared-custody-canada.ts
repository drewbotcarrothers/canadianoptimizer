import { batchFooter, batchPost } from './types';

const D = '2026-12-17';
const HUB = '/category/government-benefits/family-child/';
const HOW = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-much.html';
const WHO = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/who-apply.html';
const KEEP = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/get-payments.html';
const APPLY = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-apply.html';
const T4114 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4114/canada-child-benefit.html';
const CGEB = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit/who-eligible.html';
const MARITAL = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/update-your-marital-status-canada-revenue-agency.html';
const RC65 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc65.html';
const RC66 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc66.html';

const disclaimer = `General education, not tax, family-law or benefits advice. The shared-custody test, the 50% rule, the July 2026 to June 2027 maximums and the one-child formula are taken from Canada Revenue Agency pages and guide T4114 read on December 17, 2026. Rowan and Priya are a labelled illustration. Their full-custody figure at $45,000 is the CRA's published result for that income, one child under 6 and that benefit period. The shared-custody halves are this page's arithmetic, rounded to the nearest cent. A separation agreement, a court order and the notice in your CRA account control your own file.`;

const content = `<div class="container">

    <div class="hook">
        Two households can both be raising the same child and still receive very different Canada child benefit deposits. <span class="highlight">The CRA does not average the two homes, and it does not honour a custom percentage written into a separation agreement.</span> The rule that decides who is paid, and how much, sits in our <a href="${HUB}">family and child benefits hub</a>.
    </div>

    <p>Shared custody for the Canada child benefit means the child lives with each parent between 40% and 60% of the time. Each eligible parent then receives 50% of the amount that parent would have received if the child lived with them all of the time, using that parent's own adjusted family net income. The CRA will not use any other split.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Time in the home is the test. Between 40% and 60% is shared custody. More than 60% is full custody for the parent who has the child. Less than 40%, such as every second weekend, is not eligibility.</li>
            <li>Each half is calculated on that parent's own adjusted family net income for the benefit year, including a new spouse or common-law partner. The two halves are not required to add up to either parent's full-custody amount.</li>
            <li>For July 2026 to June 2027, a child under 6 has a maximum of $8,157. The reduction for one child starts above $38,237 of 2025 adjusted family net income, at 7% of the excess.</li>
            <li>Tell the CRA when the arrangement starts, ends or becomes a temporary stretch such as a summer. My Account, Form RC66, a letter, or the phone line on the CRA's keep-getting-your-payments page are the routes that page names.</li>
            <li>The same shared-custody flag cuts the provincial and territorial child benefits the CRA administers to 50% of the full-time amount, and it can cut the Canada Groceries and Essentials Benefit child portion in half.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#test">The 40% to 60% test</a></li>
            <li><a href="#half">The 50% calculation</a></li>
            <li><a href="#example">A labelled full-time versus shared example</a></li>
            <li><a href="#formula">Where the full-time amount comes from</a></li>
            <li><a href="#tell">How to tell the CRA</a></li>
            <li><a href="#changes">When the arrangement changes</a></li>
            <li><a href="#other">Groceries benefit and provincial amounts</a></li>
            <li><a href="#repay">Overpayments</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="test">When does the CRA call it shared custody?</h2>
    <p>When the child lives with you between 40% and 60% of the time, generally at a different address from the other parent, on a more or less equal basis. <a href="${WHO}">The who-can-apply page</a> puts the equal case at "between 40% and 60%" and says both individuals should apply. It treats more than 60% of the time as full custody for the parent who has the child, and less than 40% as a reason not to apply. <a href="${T4114}">Guide T4114</a> uses the same band, "40% to 60% of the time," and gives two pictures: one week with each person, or four days with one person and three days with the other.</p>
    <p>A weekend-only pattern is the case the guide excludes. If the child lives with you every second weekend, T4114 calls that less than 40% of the time and says you are not eligible for the child and family benefits for that child. The who-can-apply page says the same thing in its own words: you should not apply, and the other person is the one who applies. A separation agreement that still says "joint custody" does not override that count. The pages ask where the child actually lives.</p>
    <p>One month can fall a little outside the band without ending the arrangement. T4114 notes that illness or a summer vacation schedule can push a particular month to 38% to 62%. That note is about a month inside an arrangement the CRA already treats as shared. It is not a new band you can elect. The <a href="${HOW}">how-much page</a> is blunt about the payment once the CRA has called the arrangement shared: it will not split the amount using other percentages, and it will not give the full amount to one parent.</p>
    <p>The child still has to be under 18, living with you at least part of the time, and you still have to be a resident of Canada for tax purposes. The who-can-apply page also requires that you, or your spouse or common-law partner, be a Canadian citizen, a permanent resident, a protected person, a temporary resident who meets the residency-and-permit test, or a person registered or entitled to be registered under the Indian Act. A newcomer parent's status test is the subject of <a href="/blog/ccb-for-newcomers-canada/">Canada child benefit for newcomers</a>. This page starts after both adults are eligible individuals and the only open question is how the time is split.</p>

    <h2 id="half">How much does each parent get?</h2>
    <p>Each parent gets 50% of the payment they would have received if the child lived with them all of the time, and that full-time figure is worked out on that parent's own adjusted family net income. The how-much page states the 50% rule and adds that the CRA calculates it from each parent's own income. Guide T4114 says the same thing as "50% of the payment they would have received if the child lived with them 100% of the time," and that all payments are calculated on each parent's respective adjusted family net income.</p>
    <p>Adjusted family net income is not "my salary." The how-much page defines it as line 23600 of your return plus line 23600 of your spouse's or common-law partner's return, minus universal child care benefit and registered disability savings plan income, plus any of those amounts you repaid. A new partner's income is inside your half. The other parent's new partner is inside their half. The two households are not averaged, and the higher earner's income does not reduce the lower earner's half.</p>
    <p>That is why the two deposits often look unfair and are still the formula. A parent whose 2025 income sits under the threshold can receive a large half. A parent whose household income is high can receive a small half, or none, for the same child in the same month. Our <a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit guide</a> is about how family income and the July reset move a single household's payment. This page is the two-household version of that arithmetic. A payment that changed for a birthday, a raise or a missing return, rather than for custody, is <a href="/blog/why-did-my-ccb-change/">why a Canada child benefit payment changes</a>.</p>
    <p>Only one payment is made for a child who lives in one home. The who-can-apply page says that when two spouses or common-law partners live with the child, the female parent is presumed to be primarily responsible, only one payment per household is issued, and the amount does not depend on which parent is the payee. If the other parent is the one primarily responsible, that parent applies and attaches a signed letter from the female parent. Same-sex parents choose one applicant for all the children in the home. Shared custody is the exception that allows two payments, because the child is living in two homes.</p>

    <h2 id="example">What does full custody pay compared with shared custody?</h2>
    <p>For one child under 6 in July 2026 to June 2027, the full-custody amounts below are the CRA's own figures, and the shared-custody column is half of each parent's own full-custody amount. Rowan and Priya are a labelled illustration. They are not a CRA file. Rowan is single, with 2025 adjusted family net income of $45,000. Priya is single, with 2025 adjusted family net income under $38,237. The child is under 6 for the whole benefit period. Neither has a new partner, so each parent's adjusted family net income is their own line 23600.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a labelled July 2026 to June 2027 comparison for one child under 6. Rowan, at the CRA's published $45,000 result of $7,683.59 if the child lived there full time, would receive $3,841.80 under shared custody. Priya, under the $38,237 threshold, would receive the $8,157 maximum full time and $4,078.50 under shared custody. The two shared deposits add to $7,920.30, which is neither half of one household nor the sum of the two full-time amounts.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration only. July 2026 to June 2027, one child under 6, 2025 adjusted family net income. Full-custody dollars are the CRA's published figures. Shared-custody dollars are half of that parent's own full-custody amount, rounded to the nearest cent.</caption>
            <thead>
                <tr><th>Arrangement</th><th>Rowan (example, $45,000)</th><th>Priya (example, under $38,237)</th><th>Both deposits together</th></tr>
            </thead>
            <tbody>
                <tr><td>Child lives with that parent all of the time</td><td>$7,683.59</td><td>$8,157</td><td>Only one parent is paid</td></tr>
                <tr class="highlight-row"><td>Shared custody, 50% of each parent's own full-time amount</td><td>$3,841.80</td><td>$4,078.50</td><td>$7,920.30</td></tr>
            </tbody>
        </table>
    </div>
    <div class="example-box">
        <div class="example-title">Illustration: Rowan and Priya, not a real file</div>
        <p>If the child lives with Rowan all of the time, the how-much page's own one-child example at $45,000 produces $7,683.59 for July 2026 to June 2027. Priya is not paid. If the child lives with Priya all of the time and Priya's income stays under $38,237 then Priya receives the maximum of $8,157 and Rowan is not paid. If the CRA treats the year as shared custody, Rowan receives half of $7,683.59. Rounded to the nearest cent, that half is $3,841.80. Priya receives half of $8,157. That half is $4,078.50. Nobody receives $7,683.59, and nobody receives $8,157. The two cheques together are $7,920.30.</p>
    </div>
    <p>Move a new partner into one home and that row changes, because the partner's line 23600 joins that parent's income. The other parent's half does not move. A court order that awards "primary residence" to Rowan does not, by itself, turn Rowan's half into the full $7,683.59 while the child is still in the 40% to 60% band. The how-much page says the CRA will not give the full amount to one parent when it considers the custody shared.</p>

    <h2 id="formula">Where do the July 2026 full-custody numbers come from?</h2>
    <p>They come from the how-much page for the payment period July 2026 to June 2027, which uses 2025 adjusted family net income. If that income is under $38,237 the page says there is no reduction. For each child under 6 the maximum is $8,157 per year ($679.75 per month). For each child aged 6 to 17 the maximum is $6,883 per year ($573.58 per month). A shared-custody half uses whichever of those maximums matches the child's age, then the income reduction, then 50%.</p>
    <p>With one child, income over $38,237 and up to $82,847 reduces the payment by 7% of the excess over $38,237. The page's own example is a parent named Martha with one child under 6 and income of $45,000. It subtracts $38,237 from $45,000 to get $6,763. It multiplies by 7% to get a reduction of $473.41. It subtracts that from $8,157 to get $7,683.59 for the year. Rowan's full-custody cell is that published result, reused for a labelled household with the same income and the same child. It is not a second official file.</p>
    <p>The page prints higher reduction rates when there are two, three, or four or more children, and a different formula above $82,847. This page does not rebuild those tables. If your household has more than one child, run each parent's full-time amount on the how-much page, or in the child and family benefits calculator the page links, and then take 50% of each result. The age step still matters inside a shared arrangement: the page's own birthday examples move a child from the under-6 rate to the 6-to-17 rate in the month after the birthday. Each parent's half follows that step.</p>
    <p>A month under $20 is not paid monthly. Guide T4114 says you are eligible in the month after you become an eligible individual, that the CRA generally pays on the 20th, and that a monthly amount less than $20 is paid as one lump sum on July 20, 2026, or later, for the whole July 2026 to June 2027 period. A shared-custody half can fall under that $20 line even when the full-time amount would not. The notice in your CRA account is the figure to budget from. Our <a href="/blog/cra-my-account-guide/">CRA My Account guide</a> is the sign-in path. It does not calculate a custody split.</p>

    <h2 id="tell">How do you tell the CRA you have shared custody?</h2>
    <p>Each parent tells the CRA immediately, and both should apply. Guide T4114 lists "Apply for child benefits" in My Account, and a completed <a href="${RC66}">Form RC66, Canada Child Benefits Application</a>, mailed to the CRA. If you already receive the full benefit for the child, the guide also allows My Account, a phone call, or a letter that explains the shared custody situation. The <a href="${KEEP}">keep-getting-your-payments page</a> adds a "Modify shared custody" action in your CRA account for a parent who already gets the full benefit, and it repeats the letter and the phone option.</p>
    <p>The form page says not to send RC66 if you already applied in My Account or consented to the Automated Benefits Application on a provincial or territorial birth registration. Sending a second application can delay processing. RC66 is also the form that registers the child for the goods and services tax credit language still printed on that form page. The current benefit that replaced that credit is covered below. A parent who is a newcomer, a new citizen, a permanent resident, a protected person, or a temporary resident also attaches Schedule RC66SCH. That schedule, and the 18-month temporary-resident test, are on the newcomers page linked above, not in this split.</p>
    <p>An application that reaches back more than 11 months needs documents for the whole period, not just the current month. The <a href="${APPLY}">how-to-apply page</a> asks for proof of citizenship or immigration status for you and your spouse or common-law partner, at least three documents showing you lived in Canada, proof of birth for each child, and at least three documents showing you were primarily responsible. One of the documents it names is a complete signed court order, decree or separation agreement that states the custody type, including shared custody, and shows the living arrangements. Guide T4114 repeats that list. Documents that are not in English or French need a copy of the original and an acceptable translation.</p>

    <h2 id="changes">What happens when custody changes?</h2>
    <p>The parent who no longer has the child, and the parent who now does, both have to update the file. The keep-getting-your-payments page splits the update into starting shared custody, ending it, and a temporary change. Starting shared custody uses the apply or modify routes above. Ending it depends on where the child went. If the child is no longer in your care, use "End care of child" in your CRA account or contact the CRA. If the child now lives with you full time, use "Modify shared custody" or send Form RC66. Entitlement stops the month after the child is no longer in your care. Waiting until the next tax return leaves an overpayment in your name.</p>
    <p>A summer, or another short stretch, is its own case. The who-can-apply page says a child who usually lives with one person can go to the other for the summer. The person who has the child for that stretch can apply for payments for that period. When the child goes back, the original caregiver has to re-apply to start payments again. T4114 also says you can apply when a child lives with you for a temporary period of at least one month, and the keep-getting-your-payments page uses the summer as the example. A month with a grandparent, if you are still the person primarily responsible and the child has not moved, is not automatically this rule. The test is who the child is living with.</p>
    <p>Marital status is a separate update, and it changes the income inside a half even when the nights do not change. The <a href="${MARITAL}">marital-status page</a> says you must tell the CRA by the end of the month after the status changed, and that you do not report a separation until you have been separated for more than 90 days because of a breakdown. The adjustment, if any, starts the month after the status changed. Online and phone updates are marked immediate on that page. Mail or fax, including <a href="${RC65}">Form RC65, Marital Status Change</a>, is marked 4 to 6 weeks after the CRA receives the documents. A separation that also changes where the child sleeps needs both updates: marital status, and the custody action. The tax side of the separation, including support and the year the relationship status flips, is <a href="/blog/separation-divorce-taxes-canada/">separation and divorce taxes</a>. When a relationship becomes common-law in the CRA's eyes is <a href="/blog/common-law-taxes-benefits-canada/">common-law for taxes and benefits</a>.</p>
    <p>Guide T4114's own marital examples are worth reading on that page because they show the female-parent presumption moving the payee when two households become one. This page does not reprint those dollar examples. The point for a shared-custody parent is narrower: if you and the other parent start living together, the two shared payments become one household payment, and continuing to collect a separate payment after the status change is an amount the guide says one of you may have to repay.</p>

    <h2 id="other">What happens to the groceries benefit and provincial child benefits?</h2>
    <p>The child portion of the Canada Groceries and Essentials Benefit can be cut in half, and the provincial and territorial child benefits the CRA pays are cut to 50% of the full-time amount. The groceries benefit replaced the GST/HST credit in July 2026. <a href="${CGEB}">The CGEB who-is-eligible page</a> says parents in a shared custody situation may be eligible for half of the CGEB for that child, and that the same treatment applies to related provincial and territorial benefit programs. It also says a child for whom you already receive the Canada child benefit is included in the groceries calculation automatically. The form page for RC66 still describes the form as registering children for the GST/HST credit. The eligibility page is the one that uses the current name and the word "half."</p>
    <p>Guide T4114 lists the provincial and territorial child benefits the CRA administers and says you do not apply to the province or territory separately. The CRA uses the Canada child benefit application. If you share custody, you get 50% of the provincial or territorial payment you would have received if the child lived with you all of the time. The programs named on that list are the Alberta child and family benefit, the BC family benefit, the New Brunswick child tax benefit, the Newfoundland and Labrador child benefit, the Northwest Territories child benefit, the Nova Scotia child benefit, the Nunavut child benefit, the Ontario child benefit, the Prince Edward Island child benefit and the Yukon child benefit. Direct deposit for the Canada child benefit is also where those provincial and territorial payments are deposited.</p>
    <p>Quebec, Manitoba and Saskatchewan do not appear on that T4114 list. Do not assume a provincial family allowance follows the 50% sentence if the program is not one of the ten named. Amounts and thresholds for two of the programs the CRA does pay are in the <a href="/blog/bc-family-benefit-guide/">B.C. family benefit guide</a> and the <a href="/blog/alberta-child-and-family-benefit-guide/">Alberta child and family benefit guide</a>. This page does not reprint those tables. The phase-out of the federal groceries benefit is the <a href="/blog/gst-hst-credit-groceries-essentials-benefit/">Canada Groceries and Essentials Benefit guide</a>. The child disability benefit, which is added to the Canada child benefit and follows the same shared-custody percentage in guide T4114, is <a href="/blog/child-disability-benefit-canada/">the child disability benefit page</a>.</p>

    <h2 id="repay">What if one parent was paid the full amount and the other later applies?</h2>
    <p>You may have to repay half of what you received for the shared period. Guide T4114 says that if you received 100% of the payment because the other shared-custody parent chose not to apply, you may have to repay 50% of the child benefit payments you received, retroactively, once the other parent applies. The how-much page's refusal to leave the full amount with one parent is the same rule from the other direction. An arrangement you both live, and only one of you reports, is not a way to keep the larger cheque.</p>
    <p>A balance the CRA decides you owe is collected the same way as other Canada child benefit overpayments. The keep-getting-your-payments page says the CRA sends a notice with a remittance voucher and may keep future Canada child benefit payments, income tax refunds, or Canada Groceries and Essentials Benefit payments until the balance is repaid. That recovery can also reach other federal, provincial and territorial programs the CRA administers. Telling the CRA when the child stops living with you is how that notice is avoided. If the income figure on the notice is wrong because a return was wrong, <a href="/blog/change-tax-return-refile-t1-adj/">changing a tax return</a> is the correction path. Custody itself is updated on the benefit file, not by amending a line on the return.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does the CRA use the percentage written in a separation order?</h3>
    <p>No. Once the CRA treats the arrangement as shared custody, each parent receives 50% of what they would have received with the child all of the time. The how-much page says the CRA will not split the amount using other percentages.</p>
    <h3>Is every second weekend shared custody?</h3>
    <p>No. Guide T4114 calls every second weekend less than 40% of the time and says you are not eligible for the child and family benefits for that child. The parent with whom the child lives the rest of the time is the one who applies.</p>
    <h3>Do both parents have to apply?</h3>
    <p>Yes, if both want to be paid. The who-can-apply page says both individuals should apply for a child in shared custody. If only one applies, that parent may be paid the full amount until the other applies, and guide T4114 says the full amount may then have to be repaid in half.</p>
    <h3>Whose income is used for my half?</h3>
    <p>Yours. The half is 50% of the full-time amount calculated on your own adjusted family net income, including your spouse or common-law partner. The other parent's income is used only for the other parent's half.</p>
    <h3>When should you report a separation?</h3>
    <p>After more than 90 days of living apart because of a breakdown in the relationship. The marital-status page says not to report the separation before that, and to tell the CRA by the end of the month after the status changed. The benefit adjustment starts the month after the change.</p>
    <h3>Does shared custody change provincial child benefits the CRA pays?</h3>
    <p>Yes. Guide T4114 says you receive 50% of the provincial or territorial payment you would have received if the child lived with you all of the time, for the programs on its administered list. The groceries benefit page says shared-custody parents may receive half of the CGEB for that child.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${HOW}">Canada Revenue Agency: Canada child benefit, how much you can get</a>, reviewed December 17, 2026</li>
        <li><a href="${WHO}">Canada Revenue Agency: Canada child benefit, who can apply</a>, reviewed December 17, 2026</li>
        <li><a href="${KEEP}">Canada Revenue Agency: Canada child benefit, keep getting your payments</a>, reviewed December 17, 2026</li>
        <li><a href="${APPLY}">Canada Revenue Agency: Canada child benefit, how to apply</a>, reviewed December 17, 2026</li>
        <li><a href="${T4114}">Canada Revenue Agency: guide T4114, Canada child benefit and related provincial and territorial programs</a>, reviewed December 17, 2026</li>
        <li><a href="${CGEB}">Canada Revenue Agency: Canada Groceries and Essentials Benefit, who is eligible</a>, reviewed December 17, 2026</li>
        <li><a href="${MARITAL}">Canada Revenue Agency: change your marital status</a>, reviewed December 17, 2026</li>
        <li><a href="${RC65}">Canada Revenue Agency: Form RC65, Marital Status Change</a>, reviewed December 17, 2026</li>
        <li><a href="${RC66}">Canada Revenue Agency: Form RC66, Canada Child Benefit Application</a>, reviewed December 17, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit and the July reset</a></li>
        <li><a href="/blog/why-did-my-ccb-change/">Why a Canada child benefit payment changes</a></li>
        <li><a href="/blog/ccb-for-newcomers-canada/">Canada child benefit for newcomers</a></li>
        <li><a href="/blog/separation-divorce-taxes-canada/">Separation and divorce taxes</a></li>
        <li><a href="/blog/child-disability-benefit-canada/">Child disability benefit</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Shared custody is one rule inside a larger benefits file.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, including the child benefit and the groceries benefit that move with the same family income. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit: the July reset</a> &middot; <a href="/blog/why-did-my-ccb-change/">Why did my CCB change?</a> &middot; <a href="/blog/separation-divorce-taxes-canada/">Separation and divorce taxes</a> &middot; <a href="/blog/common-law-taxes-benefits-canada/">Common-law status for taxes and benefits</a> &middot; <a href="/blog/child-disability-benefit-canada/">Child disability benefit</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/ontario-child-benefit-guide/">Ontario Child Benefit: 2026–27 amounts and threshold</a></li>
        <li><a href="/blog/quebec-family-allowance-guide/">Quebec Family Allowance (Allocation famille)</a></li>
        <li><a href="/blog/nova-scotia-child-benefit-guide/">Nova Scotia Child Benefit: 2026–27 rates</a></li>
        <li><a href="/blog/new-brunswick-child-tax-benefit-guide/">New Brunswick Child Tax Benefit & NBWIS</a></li>
        <li><a href="/blog/newfoundland-labrador-child-benefit-guide/">Newfoundland & Labrador Child Benefit & ECNS</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const ccbSharedCustodyCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'family-child',
  slug: 'ccb-shared-custody-canada',
  title: 'Canada Child Benefit and Shared Custody: How the CRA Splits It',
  excerpt:
    'How the CRA splits the Canada child benefit in shared custody: the 40% to 60% test, a 50% payment on each parent\'s own income, and a labelled July 2026 to June 2027 example.',
  content,
});
