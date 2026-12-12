import { batchFooter, batchPost } from './types';

const D = '2026-11-30';
const HUB = '/category/government-benefits/seniors-cpp-oas/';
const SURV = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html';
const PAY = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html';
const DEATH = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html';
const CHILD = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html';
const ACT = 'https://laws-lois.justice.gc.ca/eng/acts/C-8/section-44.html';

const disclaimer = `General education, not tax, legal or benefits advice, and not a determination of what a survivor will be paid. Eligibility, the 2026 maximums and averages, the death-benefit top-up, children's flat rates, combined-benefit rules and the application forms were read on November 30, 2026 from Canada.ca and from section 44 of the Canada Pension Plan, which that consolidation says is current to November 12, 2026. Monthly maximums in the payment table are for benefits beginning in January 2026 and the page says those maximums rise through the year. Annual figures and the 60% check are our arithmetic on the published monthly amounts. Illustration pensions are labelled examples. Quebec records are QPP. Confirm My Service Canada Account or Retraite Québec before you rely on a payment.`;

const content = `<div class="container">

    <div class="hook">
        After a death, the household does not keep the contributor's Canada Pension Plan cheque and add a second one on top. <span class="highlight">A spouse may get a survivor's pension, the estate may get a one-time death benefit, and a child may get a flat monthly amount. Those are three different payments.</span> This page, in our <a href="${HUB}">CPP, OAS and GIS</a> hub, is who qualifies and what the published 2026 amounts are. It is not the article about when a living person should start their own retirement pension.
    </div>

    <p>A CPP survivor's pension is a monthly payment to the spouse or common-law partner of a contributor who met the minimum qualifying period. For benefits beginning in January 2026, the maximum is $803.54 a month under age 65 and $904.59 a month at 65 and older. The death benefit is $2,500, or $5,000 with the top-up. A child's benefit is a flat $307.81 a month in 2026.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The spouse or common-law partner applies for the monthly pension. A separated legal spouse can qualify only in the cases the survivor page describes.</li>
            <li>The contributor must have met the minimum qualifying period: one third of the years in the contributory period, and at least 3 years, or 10 years. The death benefit and the child's benefit use that same period.</li>
            <li>Under 65, the pension is a flat rate plus 37.5% of the contributor's retirement pension, if no other CPP benefit is in pay. At 65 or older, with no other CPP benefit, it is 60%.</li>
            <li>A survivor who already receives a retirement or disability pension does not get both in full. The enhancement sits outside that cap. The published combined maximum at 65, for a January 2026 start, is $1,531.56.</li>
            <li>Apply quickly. Back pay is limited to 12 months, counted as 11 months plus the month of application. The pension starts no earlier than the month after the death.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who can receive it</a></li>
            <li><a href="#record">The contributor's record</a></li>
            <li><a href="#amount">2026 amounts by age</a></li>
            <li><a href="#combined">When the survivor already has CPP</a></li>
            <li><a href="#table">What each situation pays</a></li>
            <li><a href="#death">The death benefit and the top-up</a></li>
            <li><a href="#children">Children's benefits</a></li>
            <li><a href="#apply">How to apply and how far back pay goes</a></li>
            <li><a href="#papers">Documents to gather</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who can receive the CPP survivor's pension?</h2>
    <p>The legal spouse, or the common-law partner, of the person who died. The <a href="${SURV}">Canada.ca survivor's pension page</a> says you must have been legally married to the contributor at the time of death, or have been the common-law partner at that time. A separated legal spouse may qualify if the deceased had no common-law partner.</p>
    <p>Common-law, in the Canada Pension Plan legislation as that page quotes it, is a person of either sex who lived with the contributor in a conjugal relationship for at least 1 year. A later marriage does not turn the pension off. The page says the payment continues if you remarry. If you were widowed more than once, only one survivor's pension is paid, and it is the larger one.</p>
    <p>A credit split can block a separated spouse. The page says you are not eligible if you are a separated legal spouse whose CPP credit-split request was received and approved in January 2025 or later, for the same contributor. You may still be eligible if you reunited and lived together for 12 months or more immediately before the death. The rule that used to end a survivor's benefit on remarriage changed in 1987. The page tells anyone who lost a benefit under the old rule to contact the Canada Pension Plan and ask whether it can be restored. This article does not guess the result of that call.</p>

    <h2 id="record">What does the contributor's record have to show?</h2>
    <p>Enough years of contributions to meet the minimum qualifying period. The monthly amount then depends on how much was paid in, and for how long. <a href="${ACT}">Section 44 of the Canada Pension Plan</a> says that, for deaths after 2018, a survivor's pension is paid to the survivor of a contributor who made base contributions for at least that period. The consolidation states it is current to November 12, 2026 and was last amended on October 31, 2026.</p>
    <p>Subsection 44(3) sets the period for the survivor's pension, the death benefit and the orphan's benefit together. The contributor meets it by having made base contributions for at least one third of the years in the contributory period, and in no case for less than 3 years, or by having made them for at least 10 years. When that one-third fraction is counted, the subsection leaves out some months after the year the contributor turns 65 if earnings were at or under that year's basic exemption. The <a href="${DEATH}">death-benefit page</a> states the test in plain language, without that month-by-month exclusion: at least one third of the calendar years in the contributory period for the base CPP, but no less than 3 calendar years, or 10 calendar years. A social-security agreement with another country can be used to meet the death-benefit test. The death-benefit page says the dollar amounts can be smaller when an agreement is needed.</p>
    <p>Your own retirement estimate is a different number. How that estimate is built, and why the national maximum is not your pension, is <a href="/blog/how-much-cpp-will-i-get/">how much CPP you will get</a>. When to start a pension you are still alive to claim is <a href="/blog/cpp-when-to-take-canada/">when to take CPP</a>. What a larger pension does to GIS or OAS recovery is <a href="/blog/cpp-timing-benefits-stacking-canada/">CPP timing and the rest of the benefits</a>. None of those pages replaces the survivor calculation.</p>

    <h2 id="amount">How much is the survivor's pension in 2026?</h2>
    <p>It depends on the survivor's age and on the contributor's record, and the published maximums are not what most new survivors receive. The <a href="${PAY}">CPP payment-amounts page</a> lists, for new beneficiaries in July 2026, an average of $555.70 a month for a survivor younger than 65 and $336.91 for a survivor 65 and older. The maximum monthly amounts, for benefits beginning in January 2026, are $803.54 under 65 and $904.59 at 65 and older. The page says those maximums reflect the CPP enhancement and increase every month. A survivor's pension that starts later in 2026 can have a higher maximum than the January figure. The later monthly maximum is not published in that table. Use the decision letter, not a homemade increase.</p>
    <p>The survivor page describes the formula for someone who is not already receiving another CPP benefit. Service Canada first works out the retirement pension the contributor was receiving, or would have received if the contributor had been 65 at death. It then adjusts for the survivor's age at the contributor's death. At 65 or older, the survivor receives 60% of that retirement pension. Under 65, the survivor receives a flat-rate portion plus 37.5% of that retirement pension. The page does not print the flat-rate portion as its own dollar. The $803.54 maximum is the published ceiling on the whole under-65 benefit, not a number you should split by guesswork.</p>
    <p>The 60% rule lines up with the retirement maximum. The <a href="${PAY}">payment-amounts page</a> lists the age-65 retirement maximum, for a pension beginning in January 2026, at $1,507.65. Sixty percent of $1,507.65 is $904.59, which is exactly the published survivor maximum at 65 and older. That check is our multiplication. It means the January 2026 ceiling for a survivor 65 or older, with no other CPP benefit, is 60% of the January 2026 retirement ceiling, not a second copy of the retirement ceiling.</p>
    <p>Turned into a year, those monthly maximums are $9,642.48 under 65 and $10,855.08 at 65 and older. The July 2026 averages, annualized the same way, are $6,668.40 and $4,042.92. Those four products are our arithmetic so a household can compare the pension with a monthly bill. They are not a second set of figures published by Service Canada. The under-65 average is higher than the 65-and-older average because the formulas differ: under 65 includes a flat rate, and at 65 or older the payment is 60% with no flat rate. A small contributor record can therefore produce a larger survivor payment before 65 than after.</p>

    <h2 id="combined">What happens if the survivor already receives a retirement or disability pension?</h2>
    <p>The two benefits are combined into one monthly payment. The survivor page says the combined benefit is not necessarily the sum of the two separate benefits. You cannot receive a full survivor's pension while also receiving a full retirement pension or a full disability pension. The most that can be paid to someone eligible for both the disability pension and the survivor's pension is the maximum disability pension. The most that can be paid to someone eligible for both the retirement pension and the survivor's pension is the maximum retirement pension. When more than one benefit has a flat-rate piece, only the largest flat rate is paid.</p>
    <p>The enhancement is the exception the page states in the next paragraph. The enhanced component of the survivor's, retirement and disability pensions is added to the base combined benefit, and it is not subject to those maximums. That is why the payment table can show a combined survivor's and retirement pension at 65 with a maximum of $1,531.56, above the $1,507.65 retirement maximum. The July 2026 average for new beneficiaries of that combined pension is $1,086.16. The combined survivor's pension and disability benefit is listed at an average of $1,372.71 and a maximum of $1,756.14. Those maximums are for benefits beginning in January 2026. Those averages are for new beneficiaries in July 2026. Neither figure is a promise that a file will land on the maximum.</p>
    <p>An example makes the cap concrete without pretending it is your file. Suppose the contributor's age-65 retirement pension would have been $1,000, which is an illustration, not a published pension. In this illustration, a survivor aged 65 or older who is not receiving another CPP benefit would be at 60% of that amount, $600 a month, under the formula on the survivor page. In this illustration, a survivor who is already receiving their own retirement pension does not add that $600 to that pension. The combined payment is recalculated, and the base portion cannot exceed the maximum retirement pension, with the enhancement added on top. The decision letter is the only place that arithmetic is done for a real record.</p>

    <h2 id="table">What can a surviving spouse receive, by age and situation?</h2>
    <p>Use the published maximum for the situation you are actually in, and treat the average as a reality check rather than a target. The table copies the July 2026 averages for new beneficiaries and the January 2026 maximums from the payment-amounts page. The yearly column is our multiplication by 12. Children's amounts are in the next section because they are paid to the child, not folded into the spouse's pension.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> one table of the published 2026 survivor amounts by age and by whether a retirement or disability pension is already in pay, our check that $904.59 is 60% of the $1,507.65 retirement maximum, and a document list for the spouse, the estate and the child. The yearly column is 12 times the monthly figure, not a separate official rate.</p>
    <div class="table-wrapper">
        <table>
            <caption>CPP survivor situations from the 2026 payment table, reviewed November 30, 2026 (averages are for new beneficiaries, July 2026; maximums are for benefits beginning in January 2026)</caption>
            <thead>
                <tr><th>Situation</th><th>Average monthly</th><th>Maximum monthly</th><th>Year at the monthly maximum, our multiplication</th></tr>
            </thead>
            <tbody>
                <tr><td>Survivor younger than 65, the survivor pension on its own</td><td>$555.70</td><td>$803.54</td><td>$9,642.48</td></tr>
                <tr class="highlight-row"><td>Survivor 65 and older, the survivor pension on its own</td><td>$336.91</td><td>$904.59</td><td>$10,855.08</td></tr>
                <tr><td>Combined survivor's and retirement pension at age 65</td><td>$1,086.16</td><td>$1,531.56</td><td>$18,378.72</td></tr>
                <tr><td>Combined survivor's pension and disability benefit</td><td>$1,372.71</td><td>$1,756.14</td><td>$21,073.68</td></tr>
            </tbody>
        </table>
    </div>
    <p>A household total is a different addition, because the child's benefit is paid to the child. Two children under 18, each at the 2026 flat rate of $307.81, are $615.62 a month between them. That is our multiplication, and it respects the children's page, which says a child can be paid a maximum of 2 children's benefits. Adding one child's $307.81 to a surviving spouse's under-65 maximum of $803.54 produces $1,111.35 a month moving into that example household. The spouse and the child are different payees. That sum is not a combined-benefit maximum, and it is not what a spouse who already has a retirement pension will see on one deposit.</p>

    <h2 id="death">Who gets the death benefit, and when is it more than $2,500?</h2>
    <p>The estate gets it first, and some estates get a second $2,500. For deaths on or after January 1, 2025, the death-benefit page says the payment is a basic amount of $2,500 plus a possible top-up of $2,500, and that the maximum benefit is $5,000. The top-up requires three things together: the deceased qualifies for the death benefit, the deceased never received a disability benefit, a post-retirement disability benefit or a retirement pension under the CPP or the QPP, and there is no surviving spouse or common-law partner who is eligible for a survivor's pension. Amounts can be less if a social-security agreement is needed to qualify.</p>
    <p>The payment-amounts table lists the death benefit as a one-time payment, with an average of $2,620.72 and a maximum column of $2,500. A footnote says the estate of a contributor who dies before collecting a retirement or disability pension, and who does not leave a survivor, is entitled to an additional $2,500. Read the average beside that footnote and beside the $5,000 maximum on the death-benefit page. Do not treat $2,500 as the only figure, and do not treat $2,620.72 as a cap.</p>
    <p>If an estate exists, the executor named in the will, or the administrator named by a court, applies. The page says the executor should apply within 60 days of the date of death. If no estate exists, or the executor has not applied, payment may go to other people in this order: the person or institution that has paid the funeral expenses or is responsible for them, then the surviving spouse or common-law partner, then the next of kin. A trustee or other legal representative can act in person, by mail or by phone, but not online.</p>
    <p>Quebec is a different program when the death-benefit page's conditions are met. Contact Retraite Québec if the contributor only paid into the QPP, if they lived outside Canada and the last province of residence was Quebec, or if they lived in Quebec at death. Contributions to both plans are combined when a death benefit is calculated. Do not paste a CPP maximum onto a record that belongs entirely to Retraite Québec. The final return for the person who died is a tax filing, covered in <a href="/blog/final-tax-return-deceased-canada/">the final tax return</a>, and it does not replace these applications.</p>

    <h2 id="children">What do children of the contributor receive?</h2>
    <p>A flat monthly amount, not a percentage of the parent's pension. The <a href="${CHILD}">children's benefits page</a> describes two payments: one for a child of a person receiving a CPP disability benefit or a post-retirement disability benefit, and one for a child of a deceased contributor. For 2026 the maximum is $307.81 a month for a child under 18, $307.81 for a student aged 18 to 25 in school full time, and $153.91 for a student in that age range attending part time. The payment-amounts page shows the same three figures as both the average and the maximum, which fits a flat rate. Over a year, the full flat rate is $3,693.72 and the part-time rate is $1,846.92, our multiplication.</p>
    <p>A surviving child's benefit is paid only if the contributor died after meeting the contributory requirements for a death benefit. The child must be under 18, or a student from 18 through 25 attending a recognized school, college or university full time or part time. Students in that range have to stay in school to keep the payment. The child must be the contributor's natural child, a child the contributor adopted legally or in fact before age 21, or a child who lived with the contributor and was under the contributor's decision-making responsibility before age 21. A child can be paid at most 2 children's benefits.</p>
    <p>The disabled-contributor version continues only while the rules on that page are met. If the disabled contributor is 65 or older and the child stops attending school, eligibility for that child's benefit ends. A disability benefit that converted to a retirement pension at 65 can still support the child's benefit under the third branch the page lists. This is not the Disability Tax Credit, and approval for one is not approval for the other.</p>

    <h2 id="apply">How do you apply, and how many months can be paid retroactively?</h2>
    <p>The survivor applies, and waiting costs months that are not repaid. The survivor page says to apply as soon as possible after the death. The Canada Pension Plan can make back payments for up to 12 months, which the page counts as 11 months plus the month you apply. The pension starts at the earliest in the month after the contributor's death. From a complete application, the page says the first payment takes about 6 to 12 weeks. If you cannot apply yourself, a representative such as a trustee may apply. A legal representative can act in person, by mail or by phone, but not online.</p>
    <p>Online, sign in to My Service Canada Account, open the Canada Pension Plan section, and select "Apply for Canada Pension Plan survivor's pension and children's benefits." The paper form is ISP1300, Canada Pension Plan survivor's pension and children's benefits. Put the deceased contributor's social insurance number and your own on every document. Copies are acceptable unless Service Canada asks for an original or a certified copy. The same form covers a child of the deceased who is under 18. A student aged 18 to 25 uses ISP-1402, including to show enrolment, or uploads proof of enrolment in the account. The click-path for that student application is "Apply for CPP child(ren)'s benefit aged 18 to 25."</p>
    <p>The death benefit has its own form. The death-benefit page's online steps say to sign in to My Service Canada Account, go to the Canada Pension Plan section, and select "Apply for Canada Pension Plan pension sharing." The paper form on that same page is the Application for a Canada Pension Plan Death Benefit (ISP1200). The on-screen label and the form name are the words the page prints. Children's benefits for a child of a disabled contributor, under 18, use ISP-1152, or section F of the disability application ISP-1151. The parent or guardian does not have to wait for the disability benefit to be approved before applying for the child. A child under 18 who lives independently and can handle their own benefits may apply without a parent.</p>
    <p>The children's page uses the same 12-month back-pay limit, again counted as 11 months plus the month of application. A retirement pension you forgot to start has its own retroactive rule, described on the payment-amounts page and in <a href="/blog/how-to-apply-for-cpp/">how to apply for CPP</a>. Do not borrow that rule for a survivor application. OAS is a different program: <a href="/blog/how-to-apply-for-oas/">how OAS enrolment works</a>.</p>

    <h2 id="papers">Which documents should you gather before you apply?</h2>
    <p>Service Canada can ask for them, and the pages say copies are enough until an original or a certified copy is requested. Build one envelope, or one upload set, so the 12-month clock is not spent hunting for a number.</p>
    <ul class="checklist">
        <li>The deceased contributor's social insurance number, and the applicant's.</li>
        <li>Proof of the death, if the page or the application asks for it. Do not send an original unless Service Canada requests one.</li>
        <li>For a spouse: the marriage details. For a common-law partner: enough to show at least 1 year of a conjugal relationship at the time of death.</li>
        <li>For a separated legal spouse: whether a credit split was approved in January 2025 or later, and whether you had reunited for 12 months or more immediately before the death.</li>
        <li>For the death benefit: the will naming the executor, or the court document naming the administrator. If there is no estate, the funeral invoice or a statement that you are responsible for those costs.</li>
        <li>For a child under 18: the relationship to the contributor, and the name of the person with decision-making responsibility, unless the child lives independently and is applying alone.</li>
        <li>For a student 18 to 25: proof of enrolment, or the signed ISP-1402 declaration.</li>
        <li>The form that matches the payment: ISP1300 for the survivor pension and for a child of the deceased under 18, ISP1200 for the death benefit, ISP-1402 for a student, ISP-1152 or ISP-1151 section F for a child of a disabled contributor.</li>
    </ul>
    <p>The children's page says direct deposit is how the payment is sent, and that Service Canada has to be told if the address or the bank account changes. Students aged 18 to 25 have to stay in school. The page says the benefit stops if a completed school attendance form is not sent when the student returns to school. The renewal path is in My Service Canada Account.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does a separated spouse get the CPP survivor's pension?</h3>
    <p>Sometimes. The survivor page says a separated legal spouse may qualify if the deceased had no common-law partner. A credit split received and approved in January 2025 or later, for that same contributor, makes a separated legal spouse ineligible, unless you had reunited and lived together for 12 months or more immediately before the death.</p>
    <h3>What is the maximum CPP survivor's pension in 2026?</h3>
    <p>For a benefit beginning in January 2026, $803.54 a month under age 65 and $904.59 a month at 65 and older. New beneficiaries in July 2026 averaged $555.70 and $336.91. Maximums for later start months in 2026 are not in that table. Combined benefits have their own rows.</p>
    <h3>Can a survivor receive their own CPP retirement pension as well?</h3>
    <p>Yes, but not both in full. The payments are combined. The base amount cannot exceed the maximum retirement pension, and the enhancement is added on top of that cap. The published combined maximum at 65, for a January 2026 start, is $1,531.56 a month.</p>
    <h3>How much is the CPP death benefit?</h3>
    <p>A basic $2,500. Deaths on or after January 1, 2025 can add a top-up of $2,500, for a maximum of $5,000, if the deceased never received a CPP or QPP disability benefit, post-retirement disability benefit or retirement pension, and no survivor is eligible for a survivor's pension. The estate applies, and the executor should do it within 60 days.</p>
    <h3>How much is the children's benefit?</h3>
    <p>$307.81 a month in 2026 for a child under 18 or a full-time student aged 18 to 25, and $153.91 a month for a part-time student in that age range. A child can receive at most two children's benefits. Back pay is limited to 12 months.</p>
    <h3>How far back will Service Canada pay a late survivor application?</h3>
    <p>Up to 12 months, counted as 11 months plus the month you apply, and no earlier than the month after the death. Months older than that window are not paid. The first payment after a complete application takes about 6 to 12 weeks.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${SURV}">Government of Canada: CPP survivor's pension</a>, reviewed November 30, 2026</li>
        <li><a href="${PAY}">Government of Canada: Canada Pension Plan monthly payment amounts</a>, reviewed November 30, 2026</li>
        <li><a href="${DEATH}">Government of Canada: CPP death benefit</a>, reviewed November 30, 2026</li>
        <li><a href="${CHILD}">Government of Canada: CPP benefits for children under 25</a>, reviewed November 30, 2026</li>
        <li><a href="${ACT}">Justice Laws: Canada Pension Plan, section 44</a>, reviewed November 30, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/how-much-cpp-will-i-get/">How much CPP will I get</a></li>
        <li><a href="/blog/how-to-apply-for-cpp/">How to apply for the CPP retirement pension</a></li>
        <li><a href="/blog/cpp-when-to-take-canada/">When to take CPP</a></li>
        <li><a href="/blog/cpp-timing-benefits-stacking-canada/">CPP timing and other benefits</a></li>
        <li><a href="/blog/how-to-apply-for-oas/">How to apply for OAS</a></li>
        <li><a href="/blog/final-tax-return-deceased-canada/">The final tax return after a death</a></li>
        <li><a href="/blog/oas-gis-clawback-canada/">OAS clawback and GIS</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The survivor payment sits beside OAS, the GIS and the pension you start yourself.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies and how to apply for the major federal benefits, including CPP and OAS. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/cpp-credit-splitting-canada/">CPP credit splitting after divorce or separation</a> &middot; <a href="/blog/cpp-enhancement-explained-canada/">The CPP enhancement: how the bigger pension is phasing in</a> &middot; <a href="/blog/oas-allowance-60-64-canada/">The Allowance and the Allowance for the Survivor at 60 to 64</a> &middot; <a href="/blog/cpp-disability-benefit-canada/">CPP disability benefit: who qualifies, how much and how to apply</a> &middot; <a href="/blog/cpp-child-rearing-provision-canada/">CPP child-rearing provision: years at home</a> &middot; <a href="/blog/cpp-death-benefit-canada/">CPP death benefit: who gets it and how to apply</a> &middot; <a href="/blog/cpp-childrens-benefit-canada/">CPP children's benefit: amounts, age limits and student rules</a></p>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const cppSurvivorBenefitCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'seniors-cpp-oas',
  slug: 'cpp-survivor-benefit-canada',
  title: "CPP Survivor's Pension and Death Benefit: Who Gets What",
  excerpt:
    'Who can receive a CPP survivor\'s pension, the 2026 maximums under 65 and at 65, the $2,500 death benefit and its top-up, the children\'s flat rate, and how combined benefits are capped.',
  content,
});
