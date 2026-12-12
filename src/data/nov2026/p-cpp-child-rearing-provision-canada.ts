import { batchFooter, batchPost } from './types';

const D = '2026-12-02';
const HUB = '/category/retirement/cpp-oas-timing/';
const CRP = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/child-rearing.html';
const AMOUNT = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html';
const APPLY = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/apply.html';
const PAY = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html';
const ELIG = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/eligibility.html';
const SPLIT = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-split-credits.html';

const disclaimer = `General education, not tax, legal or benefits advice. The child-rearing rules, the general drop-out wording, and the 2026 payment amounts come from Service Canada pages read on December 2, 2026. The earnings of $50,000, the counts of 32 years and 39 years, the sum of $1,600,000, and the averages of $41,025.64 and $50,000 are a labelled example of removing zero years from an average. They are not a Canada Pension Plan formula and not a pension. The real retirement figure is the estimate on your statement of contributions. Quebec uses the Quebec Pension Plan. Confirm the provision with Service Canada before you choose a start month.`;

const content = `<div class="container">

    <div class="hook">
        Years at home with a young child can be kept from dragging a CPP pension down. One rule drops low months out of the base calculation. Another can add credits to the enhanced part. Both are explained in our <a href="${HUB}">CPP and OAS timing hub</a>.
    </div>

    <p>You can use them if you were the primary caregiver of a child under 7, with low earnings from that care, the child was born after <a href="${CRP}">December 31, 1958</a>, and Family Allowance was received or the Canada Child Benefit was qualified for. Low months drop out of the base only when that raises the benefit. The enhanced part can add credits from the five years before the caregiving. The pension is the statement of contributions.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>A primary caregiver, on the <a href="${CRP}">child-rearing page</a>, is the person most responsible for the day-to-day needs of the child for the periods you name. The child must have been under 7, and born after <a href="${CRP}">December 31, 1958</a>.</li>
            <li>The drop-out applies to the base component. Low or zero months are left out only when that increases the benefit. The drop-in applies to the enhanced component and uses enhanced contributions from the five years before you became the primary caregiver, when those credits are higher than the year's actual earnings.</li>
            <li>The <a href="${AMOUNT}">amount page</a> separately says the base calculation can exclude up to 8 years of your lowest earnings, and the enhanced calculation uses your best 40 years. The child-rearing page does not say whether caregiving months sit inside those rules or on top of them. This article does not guess.</li>
            <li>Ask for the provision on the retirement application (ISP-1000), the disability application (ISP-1151), or form ISP-1640 if you are applying for another CPP benefit or you are already being paid. You can also request it in My Service Canada Account.</li>
            <li>No pension is calculated below. A labelled average of example earnings shows what removing seven zero years does to an average. Your award is the statement of contributions.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#qualify">Who qualifies</a></li>
            <li><a href="#dropout">The base drop-out</a></li>
            <li><a href="#dropin">The enhanced drop-in</a></li>
            <li><a href="#general">The general low-earnings rules</a></li>
            <li><a href="#apply">How to apply</a></li>
            <li><a href="#example">A labelled average</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="qualify">Who qualifies for the child-rearing provisions?</h2>
    <p>Four conditions, on <a href="${CRP}">Service Canada's child-rearing page</a>. You or your spouse or common-law partner received Family Allowance payments, or you or your spouse or common-law partner qualified for the Canada Child Benefit, even if the benefit was not paid. You had children born after <a href="${CRP}">December 31, 1958</a>. You had low or no earnings because you were the primary caregiver of a dependent child under 7. The page defines a primary caregiver as the person who was most responsible for the day-to-day needs of a child or children for the specified periods.</p>
    <p>The page does not say that two parents can both be the primary caregiver for the same months. The test it prints is who was most responsible. The <a href="${CRP}">child-rearing page</a> also does not print a rule for a child born on or before December 31, 1958. A child born after that date is the group the sentence covers. Family Allowance is described as payments received. The Canada Child Benefit branch is qualification, and the page says that qualification counts even when the benefit itself was not received.</p>
    <p>The provisions may increase the CPP retirement pension and other CPP benefits. The page says they protect the value of CPP benefits during periods of low or no earnings. They are not a separate monthly cheque. A retirement pension still requires you to be at least 60 and to have made at least one valid contribution, on the <a href="${ELIG}">eligibility page</a>. A valid contribution can be from work in Canada or from credits received from a spouse or common-law partner after a divorce or separation. The child-rearing rules can also help you meet a contribution test for other benefits. They do not replace that test.</p>

    <h2 id="dropout">What does the drop-out do to the base component?</h2>
    <p>The drop-out is only for the base component. <a href="${CRP}">The child-rearing page</a> says that if you were the primary caregiver of a child under 7, Service Canada will drop out, meaning not include, the months during that period when you had low or no earnings. It will do that only if it increases your benefit. The same paragraph says the drop-out could help you qualify for a CPP disability benefit. In the event of your death, it could help you meet the contributory requirements for benefits to your estate and survivors. Who is paid a survivor pension is a different page, <a href="/blog/cpp-survivor-benefit-canada/">the CPP survivor benefit</a>. Who qualifies for the disability benefit is <a href="/blog/cpp-disability-benefit-canada/">the CPP disability benefit</a>. This article does not restate either payment.</p>
    <p>The <a href="${AMOUNT}">amount page</a> is where the words "base component" and "enhanced component" are given dollar machinery. The base component, on the <a href="${AMOUNT}">amount page</a>, is based on a 9.9% contribution rate, shared equally by you and your employer. The enhanced component, on the same <a href="${AMOUNT}">amount page</a>, is based on an 11.9% contribution rate, also shared equally, introduced on January 1, 2019, and that page says the increase in contributions will result in a larger retirement pension. The child-rearing drop-out is tied to the base component. It is not described as a credit that fills a zero month with someone else's average wage. The page's verb is "drop out" or "not include."</p>
    <p>Months are the unit. A year in which you worked for part of the year and provided care for part of it is not, on these pages, automatically a full year removed. The application asks for the dates you were not the primary caregiver. The labelled average further down uses whole years on purpose, and it says so, because the pages do not publish a worked month-by-month pension.</p>

    <h2 id="dropin">What does the drop-in do to the enhanced component?</h2>
    <p>The drop-in is the other provision, and it applies when the enhanced component is calculated. If you were the primary caregiver of a child under 7, <a href="${CRP}">Service Canada</a> will drop in, meaning provide, pension credits for any year during that period when you had low or no earnings. The credits are based on your enhanced contributions in the five years before you became the primary caregiver. You receive those credits if they are higher than your actual earnings. The <a href="${CRP}">child-rearing page</a> says the credits help increase the value of your benefits for the months in which you had low or no earnings after January 1, 2019.</p>
    <p>That is as far as the published formula goes. The page does not print a sample credit, a percentage of the prior five years, or a dollar you can multiply by a year at home. A credit that is not higher than the year's actual earnings is not paid, on the sentence above. Earnings before January 1, 2019 are outside the sentence on the <a href="${CRP}">child-rearing page</a> that limits the help to months after that date. This article does not invent a drop-in dollar. If the five earlier years have no enhanced contributions, the page does not describe a substitute base of earnings to drop in.</p>
    <p>The amount page describes a different credit for a different reason, and it should not be pasted onto child-rearing years. For months you received a CPP disability pension, the <a href="${AMOUNT}">amount page</a> says the enhanced calculation can include credits worth 70% of your average earnings from the six years before the disability. That protection is applied from information Service Canada already has, and the amount page says you do not apply for it. The child-rearing drop-in is a separate paragraph, it uses five years rather than that disability average, and the child-rearing page tells you to apply. The 70% figure on that <a href="${AMOUNT}">amount page</a> is not a child-rearing rate.</p>

    <h2 id="general">How do these provisions sit beside the general low-earnings rules?</h2>
    <p>They are different headings on the <a href="${AMOUNT}">amount page</a>. Under periods of low or no earnings, the <a href="${AMOUNT}">amount page</a> says Service Canada can maximize the pension by excluding up to 8 years of your lowest earnings when it calculates the base component, and by using your best 40 years of earnings when it calculates the enhanced component. Under periods of raising children, the same page says the child-rearing provisions may increase the pension, and may help you qualify for other CPP benefits, if you had low or no earnings while looking after young children. The child-rearing page then gives the drop-out and the drop-in. Neither page says that caregiving months are counted inside the 8 years, or that they are available in addition to those 8 years. A blog that adds them together is adding a rule the pages do not print. The labelled example further down removes only the caregiving years. It does not also delete a further 8 years.</p>
    <p>Two other earnings rules can touch the same low years, and they are not the child-rearing provisions. If you work after 65 and you have not started the retirement pension, the <a href="${AMOUNT}">amount page</a> says those later earnings may replace low-earning periods before 65, and only if including them increases the pension. Contributions stop at 70, on that <a href="${AMOUNT}">amount page</a>, even if you are still working. That replacement is a reason to read the statement before you lock a start month. The start-month choice itself is <a href="/blog/cpp-when-to-take-canada/">when to take CPP</a>. Working after the pension has already started builds a post-retirement benefit instead, which is <a href="/blog/working-while-collecting-cpp/">working while collecting CPP</a>.</p>
    <p>Credit splitting after a separation can also land on the same years. <a href="${SPLIT}">The credit-splitting page</a> says the general drop-out and the child-rearing provision can leave little impact from a credit split when the years you lived together overlap time those provisions already cover. Pension sharing, which assigns part of a pension in pay and does not rewrite the earnings record, is <a href="/blog/cpp-pension-sharing-spouses-canada/">CPP pension sharing</a>. Putting the child-rearing provision on the file, or leaving it off, changes the pension that sharing would later assign. It does not change the sharing ratio.</p>

    <h2 id="apply">How do you apply, and which documents are asked for?</h2>
    <p>Apply with the benefit you are claiming, or later if a benefit is already in pay. <a href="${CRP}">The child-rearing page</a> says you can apply when you apply for a CPP retirement pension or a CPP disability benefit. In My Service Canada Account, open the Canada Pension Plan section and select "View or request my child-rearing provision." On paper, the retirement application is ISP-1000 and the disability application is ISP-1151, and the provision is requested on those forms. If you are applying for other CPP benefits, or you are already receiving a CPP benefit, the page names the Request for a Child Rearing Provision, ISP-1640, mailed to the Service Canada address on the form. The same page says you can still request the provisions after payments have started, either in the account or on ISP-1640.</p>
    <p>The <a href="${APPLY}">retirement apply page</a> lists what to have ready when the child-rearing provision is part of that application. The child's full name, social insurance number and date of birth. If the child was born outside Canada, documentation of the date of entry: an immigration record, a passport, a customs declaration, or a ticket for a flight, a bus or a ship. The dates you did not receive Family Allowance or were not eligible for the Canada Child Benefit. The dates you were not the primary caregiver. The child-rearing page's own list is shorter: the child's name, date of birth and social insurance number if you have it, and the date of entry for a child born outside Canada. Bring the longer list. The apply page is the one that itemizes it.</p>
    <p>The child-rearing page does not print a processing time of its own. The <a href="${APPLY}">retirement apply page</a> says to expect a decision by mail within 28 days of receiving an online application, and within 120 days of receiving a paper application. Those clocks are stated for the retirement application, not as a separate promise for a child-rearing request filed on its own. Someone who only needs to speak to Service Canada for you uses the consent form ISP-1603, which does not authorize them to apply, change the payment address, or change tax withholding. Someone who must administer the benefit uses the certificate of incapability, ISP-3505, and then ISP-3506 or ISP-3507. The steps for the retirement application as a whole are <a href="/blog/how-to-apply-for-cpp/">how to apply for CPP</a>.</p>
    <p>The amount page says other factors that affect the pension are considered automatically if you provided the required information in the application. That sentence is why a missing child, a missing date, or a missing entry-to-Canada document can leave the estimate looking like the years were simply low earnings. The estimate that already reflects whatever is on the file is in My Service Canada Account. How to read that estimate, and why the national maximum is not your pension, is <a href="/blog/how-much-cpp-will-i-get/">how much CPP you will get</a>.</p>

    <h2 id="example">How does dropping years at home change an average?</h2>
    <p>Service Canada does not publish a pension formula that turns dropped months into a dollar you can copy. The <a href="${PAY}">payment-amounts table</a> does publish the scale of the program: for a retirement pension at 65, the maximum monthly amount for 2026 is $1,507.65, and the average for new beneficiaries in July 2026 is $858.34. The note on that table says the maximums are for benefits beginning in January 2026, and that maximums increase every month because of the enhancement. Neither figure is the result of the average below. A pension that begins in a later month is not locked to the January maximum.</p>
    <p class="did-you-know" data-info-gain>Labelled example, not a statement of contributions and not a pension. Thirty-two years of example pensionable earnings at $50,000, plus seven years at zero while the person was the primary caregiver of a child under 7, sum to $1,600,000. Leaving all 39 years in the average produces $41,025.64, which is $1,600,000 divided by 39, rounded to the cent. Dropping the seven zero years, which is the idea of the base drop-out and not the statutory pension math, leaves an average of $50,000. The gap in that average is $8,974.36. Your CPP figure is the estimate on the statement of contributions.</p>
    <div class="example-box">
        <p><strong>Example only.</strong> The years and the $50,000 are chosen so the arithmetic is visible. They are not a contributor's record. The child-rearing page drops months, not a block of years, and only when the drop-out increases the benefit. This example removes seven whole years of zeros and does not also apply the exclusion of up to 8 years of lowest earnings, because the pages do not say those two exclusions stack. It also does not compute a drop-in credit, because no sample credit is published.</p>
        <div class="table-wrapper">
            <table>
                <caption>Labelled example: an average of earnings with and without the zero years</caption>
                <thead>
                    <tr><th></th><th>Years in the average</th><th>Sum of example earnings</th><th>Average of those earnings</th></tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Zero years kept in</td>
                        <td>39</td>
                        <td>$1,600,000</td>
                        <td>$41,025.64</td>
                    </tr>
                    <tr>
                        <td>Seven zero years removed</td>
                        <td>32</td>
                        <td>$1,600,000</td>
                        <td>$50,000</td>
                    </tr>
                    <tr>
                        <td>Change in the average</td>
                        <td>7 years of zeros leave the average</td>
                        <td>The sum does not change</td>
                        <td>$8,974.36 higher</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <p>Thirty-two times $50,000 is $1,600,000. Divided by 39, the unrounded average is $1,600,000 ÷ 39. Rounded to the nearest cent, that is $41,025.64. Divided by 32, the average is $50,000 exactly. The difference between those two averages is $8,974.36. All three results are our arithmetic on the example earnings. None of them is a monthly CPP payment, a percentage of the <a href="${PAY}">$1,507.65</a> maximum, or a forecast of what the drop-in would add for years after <a href="${CRP}">January 1, 2019</a>. Open the statement of contributions for the figure Service Canada will actually use, then decide the start month.</p>
    </div>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the provision applied if the children are never mentioned?</h3>
    <p>The amount page says affecting factors are considered automatically if you provided the required information in the application. The child-rearing page still tells you to apply, including a later request on ISP-1640 if you are already being paid. A missing child on the application is a missing instruction. Check the estimate after you send the dates.</p>
    <h3>Can both parents drop out the same months?</h3>
    <p>The page defines one primary caregiver: the person most responsible for the day-to-day needs for the periods specified. It does not say that both parents can drop out the same months. Name the person who meets that test, and name the dates the other person was the caregiver if the role changed.</p>
    <h3>Does time at home raise the enhanced pension the same way it raises the base?</h3>
    <p>No. The base component uses a drop-out of low or zero months, and only when that increases the benefit. The enhanced component uses a drop-in of credits based on enhanced contributions from the five years before the caregiving, and only when those credits are higher than actual earnings, for low or zero months after <a href="${CRP}">January 1, 2019</a>.</p>
    <h3>What if my child was born in 1958 or earlier?</h3>
    <p>The <a href="${CRP}">qualification list</a> says you had children born after December 31, 1958. This article does not extend the provision to a child born on or before that date. The page does not print a second rule for earlier births.</p>
    <h3>Will the average in the example be my pension?</h3>
    <p>No. The example averages made-up earnings. The pension also depends on the earnings ceiling for each year, the general low-earnings rules, the enhanced component, and the age you start. The <a href="${PAY}">payment-amounts table</a> puts the January 2026 age-65 maximum at $1,507.65 a month and the July 2026 average for new beneficiaries at $858.34. Your number is the estimate in My Service Canada Account.</p>
    <h3>Does a later credit split undo the provision?</h3>
    <p>The credit-splitting page says a credit split can have little effect when the years together overlap the general drop-out or the child-rearing provision. It does not say the provision is cancelled. The division of credits is permanent and can still change benefits. Read that page for the separation test that applies to your dates.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CRP}">Service Canada: CPP child-rearing provisions</a>, reviewed December 2, 2026</li>
        <li><a href="${AMOUNT}">Service Canada: CPP retirement pension, how much you could receive</a>, reviewed December 2, 2026</li>
        <li><a href="${APPLY}">Service Canada: apply for a CPP retirement pension, including child-rearing documents</a>, reviewed December 2, 2026</li>
        <li><a href="${PAY}">Service Canada: CPP monthly payment amounts</a>, reviewed December 2, 2026</li>
        <li><a href="${ELIG}">Service Canada: CPP retirement pension, do you qualify</a>, reviewed December 2, 2026</li>
        <li><a href="${SPLIT}">Service Canada: credit splitting after a divorce or separation</a>, reviewed December 2, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/how-much-cpp-will-i-get/">How much CPP you will get</a></li>
        <li><a href="/blog/cpp-when-to-take-canada/">When to take CPP</a></li>
        <li><a href="/blog/how-to-apply-for-cpp/">How to apply for CPP</a></li>
        <li><a href="/blog/cpp-disability-benefit-canada/">CPP disability benefit</a></li>
        <li><a href="/blog/cpp-survivor-benefit-canada/">CPP survivor benefit</a></li>
        <li><a href="/blog/cpp-pension-sharing-spouses-canada/">CPP pension sharing</a></li>
        <li><a href="/blog/working-while-collecting-cpp/">Working while collecting CPP</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The record comes first. The start month comes after it.</strong></p>
        <p>The Canadian Retirement Guide covers when to start CPP and OAS, RRIF withdrawals, and the order to draw accounts. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">See the Retirement Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/cpp-credit-splitting-canada/">CPP credit splitting after divorce or separation</a> &middot; <a href="/blog/cpp-enhancement-explained-canada/">The CPP enhancement: how the bigger pension is phasing in</a> &middot; <a href="/blog/how-much-cpp-will-i-get/">How much CPP you will get</a> &middot; <a href="/blog/cpp-childrens-benefit-canada/">CPP children's benefit: amounts, age limits and student rules</a> &middot; <a href="/blog/cpp-death-benefit-canada/">CPP death benefit: who gets it and how to apply</a></p>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const cppChildRearingProvisionCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'cpp-oas-timing',
  slug: 'cpp-child-rearing-provision-canada',
  title: 'CPP Child-Rearing Provision: Protecting Your Pension for Years at Home',
  excerpt:
    'The CPP child-rearing drop-out removes low months while you cared for a child under 7 from the base pension. The drop-in can add enhanced credits. Your figure is the statement of contributions.',
  content,
});
