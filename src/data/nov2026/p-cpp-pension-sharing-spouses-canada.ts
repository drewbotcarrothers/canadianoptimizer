import { batchFooter, batchPost } from './types';

const D = '2026-12-02';
const HUB = '/category/retirement/cpp-oas-timing/';
const SHARE = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/share-cpp.html';
const AMOUNT = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html';
const ACT = 'https://laws-lois.justice.gc.ca/eng/acts/C-8/section-65.1.html';
const SPLIT = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-split-credits.html';
const CRA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/pension-income-splitting.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11400-cpp-qpp-benefits.html';
const WHEN = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/when-start.html';

const disclaimer = `General education, not tax, legal or benefits advice. Rules and dollar limits come from the Service Canada pension-sharing page, the Canada Pension Plan statute (section 65.1, current to November 12, 2026), the credit-splitting page, and Canada Revenue Agency pages, read on December 2, 2026. Alex, Blake, the pensions of $1,200 and $400, the month counts of 360 and 480, the taxable incomes of $80,000 and $30,000, and the federal tax difference of $234 are a labelled example. The two additional pension portions in subsection 65.1(9) are set to zero in that example. Provincial and territorial tax, credits, and income-tested benefits are not calculated. Quebec Pension Plan sharing rules are not stated. Confirm the assignment with Service Canada and the return with the CRA.`;

const content = `<div class="container">

    <div class="hook">
        CPP pension sharing assigns part of a retirement pension to a spouse or common-law partner. When both of you contributed, <span class="highlight">the two pensions added together do not grow</span>. The tax on them can. The rules live in our <a href="${HUB}">CPP and OAS timing hub</a>.
    </div>

    <p>You qualify if both of you are at least 60, you live together, and a CPP retirement pension has been applied for, on the <a href="${SHARE}">pension-sharing page</a>. If you both contributed, Service Canada shares a portion of both pensions and the combined amount does not change. That portion follows the months you lived together during the joint contributory period. It is not Form T1032, and it is not a credit split after a separation.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Both people must be at least 60 and living together. A couple that is voluntarily separated is not approved. A common-law partner, on the <a href="${SHARE}">pension-sharing page</a>, is a person of either sex who has lived with you in a conjugal relationship for at least one year.</li>
            <li>If only one of you contributed to the CPP or the QPP, that one pension is shared. If both contributed, each pension is shared and the combined total stays the same.</li>
            <li><a href="${ACT}">Section 65.1</a> assigns 50% of a ratio: months of cohabitation divided by the months in the matching joint period. The base-style period, the first additional period and the second additional period start on different dates. The public page does not print that ratio.</li>
            <li>Sharing cannot be backdated. The public page says it starts as soon as the application is approved. The statute says the assignment starts the month after approval. Both sentences are on the record below.</li>
            <li>The <a href="${CRA}">CRA</a> lists the Canada Pension Plan and the Quebec Pension Plan as income that cannot be split on Form T1032. Credit splitting after a divorce or separation is a third, permanent change to the earnings record.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#qualify">Who qualifies</a></li>
            <li><a href="#portion">The shared portion</a></li>
            <li><a href="#ends">When it starts and ends</a></li>
            <li><a href="#t1032">Pension income splitting</a></li>
            <li><a href="#credits">Credit splitting</a></li>
            <li><a href="#apply">How to apply</a></li>
            <li><a href="#tax">A labelled tax example</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="qualify">Who qualifies for CPP pension sharing?</h2>
    <p>Three conditions, all of them, on <a href="${SHARE}">Service Canada's pension-sharing page</a>. You and your spouse or common-law partner are at least 60. You are living together. You have applied for a CPP retirement pension. If both of you are eligible for that pension, both of you must have applied. If your spouse or common-law partner is not eligible for one, they still have to be at least 60 before sharing can be approved. The same page says a couple cannot be approved if they are voluntarily separated at the time of the application.</p>
    <p>The page's definition of a common-law partner is the one it attributes to the CPP legislation: a person of either sex who has lived with you in a conjugal relationship for at least one year. The <a href="${WHEN}">when-to-start page</a> allows a start from 60 through 70, with a 0.6% monthly reduction before 65 and a 0.7% monthly increase after 65, up to 36% and 42%. Sharing does not change that start-age choice. The longer timing decision is <a href="/blog/cpp-when-to-take-canada/">when to take CPP</a>. This page starts after a pension is being paid or has been applied for.</p>
    <p><a href="${ACT}">Section 65.1 of the Canada Pension Plan</a> splits the same idea into two cases. A double assignment is used when a retirement pension is payable to both of you under the Act, or when one pension is payable under the Act and the other under a provincial pension plan and an agreement under section 80 of the Act provides for an assignment in that case. A single assignment is used when one of you is a contributor under the Act, the other is not a contributor under the Act or a provincial pension plan, a retirement pension is payable to the contributor, and the non-contributor has reached sixty years of age. In the single case the assignment is made only in respect of the contributor's pension. The Minister has to notify the other person after an application arrives from one of you.</p>
    <p>A written agreement or a court order made on or after June 4, 1986 is not binding on the Minister for this assignment, except in one narrow case. The exception needs all four of the following. The agreement contains a provision that expressly mentions the Act and says the people intend that there be no assignment. That provision is expressly permitted under the provincial law that governs the agreement. The agreement was entered into before the day of the application. A court order has not invalidated the provision. If those four are met, the Minister shall not approve the assignment. Any other agreement, on the words of subsection 65.1(3), does not block it.</p>
    <p>A retirement pension paid by the Quebec Pension Plan is outside this page. The pension-sharing page tells a person who is receiving a QPP retirement pension to use the Retraite Québec site for that plan's sharing rules. This article does not state them. The dollar on a CPP record, before any assignment, is <a href="/blog/how-much-cpp-will-i-get/">how much CPP you will get</a>.</p>

    <h2 id="portion">How is the shared portion calculated?</h2>
    <p>There are two shapes, on the <a href="${SHARE}">pension-sharing page</a>. If only one of you contributed to the CPP or the QPP, you can share that one pension. If both of you contributed, each of you may receive a share of both pensions, and the combined total of the two pensions stays the same whether you share or not. The portion that can be shared is based on the number of months you lived together during the joint contributory period. The page defines that period as the time when either of you could have contributed to the CPP or the QPP. It says the statement of contributions has the contribution detail. It does not print a fraction.</p>
    <p>The fraction is in <a href="${ACT}">subsection 65.1(9)</a>. The portion assigned is the sum of three multiplications. Each one takes a portion of the contributor's retirement pension and multiplies it by 50% of a ratio. The ratio is the number of months in the period of cohabitation divided by the number of months in a joint period. The three joint periods are not the same length.</p>
    <ul>
        <li>The joint contributory period, in <a href="${ACT}">section 65.1</a>, starts on January 1, 1966, or in the month the elder of the two reaches 18, whichever is later. If both of you are contributors, it ends with the month in which the later of your contributory periods ends. If only one of you is a contributor, it ends with the later of the contributor's contributory-period end and the earlier of the month the non-contributor reaches 70, which <a href="${ACT}">section 65.1</a> states, and the month the assignment application is approved. Where the double-assignment case applies, any month excluded from both contributory periods under <a href="${ACT}">paragraph 49(c) or (d)</a> is left out. This article does not restate those two paragraphs.</li>
        <li>The first additional joint contributory period, also in <a href="${ACT}">section 65.1</a>, uses the same shape of start and end, except that it starts on January 1, 2019, or in the month the elder reaches 18, whichever is later, and it follows the first additional contributory periods.</li>
        <li>The second additional joint contributory period, in <a href="${ACT}">section 65.1</a>, starts on January 1, 2024, or in the month the elder reaches 18, whichever is later, and it follows the second additional contributory periods.</li>
    </ul>
    <p>The period of cohabitation has the prescribed meaning, and in all cases it is deemed to end with the month in which the joint contributory period ends. Subsection 65.1(8) does not print the regulation that supplies that meaning. The three pension portions being multiplied are the amounts calculated as provided in paragraphs 46(1)(a), 46(1)(b) and 46(1)(c), each adjusted in accordance with section 45. The section does not rename those paragraphs in plain words. The <a href="${AMOUNT}">amount page</a> uses different words for a related split of the pension: a base component tied to a 9.9% contribution rate, and an enhanced component tied to an 11.9% contribution rate introduced on January 1, 2019. This article does not treat those two public-page components as a reprint of the three statutory paragraphs.</p>
    <p>Two payments are outside the assignment. The pension-sharing page says the CPP post-retirement benefit is not eligible for pension sharing. That benefit is what you can build by working while a retirement pension is already in pay, which is <a href="/blog/working-while-collecting-cpp/">working while collecting CPP</a>. The amount page also says pension sharing can lower taxes by decreasing taxable income, and that it is not the same thing as the CRA's pension income splitting.</p>
    <p>When the assignment ends, the pension-sharing page says Service Canada adjusts your pension to the amount you were to receive before the arrangement. If you contributed less than your spouse or common-law partner, or you never worked, your retirement pension could decrease when sharing ends. If you contributed more, it could increase. The household does not receive a new pension from the assignment itself. In the both-contributed case the page already said the combined total stays the same.</p>

    <h2 id="ends">When does pension sharing start, and when does it end?</h2>
    <p>You can apply at the same time as the CPP retirement application, or later. If your spouse or common-law partner is eligible for a CPP retirement pension, they must also have applied. If they are not eligible, they must be at least 60. The <a href="${SHARE}">pension-sharing page</a> says sharing starts as soon as the application is approved, and that a pension-sharing arrangement cannot be backdated. <a href="${ACT}">Subsection 65.1(10)</a> says an assignment commences with the month following the month in which the application is approved. Those two sentences are not the same. This article does not collapse them. The practical reading is that nothing is paid for months before approval, and the statute's first month of the assignment is the month after the approval month.</p>
    <p>The assignment ceases with the earliest of the events in <a href="${ACT}">subsection 65.1(11)</a>. The month in which either of you dies. The twelfth month following the month in which you commence to live separate and apart, using the meaning in <a href="${ACT}">paragraphs 55.1(2)(a) and (b)</a>, with the statutory note that "persons subject to a division" in those paragraphs is read as "spouses or common-law partners." Where the single-assignment case applies, the month in which the non-contributor becomes a contributor. The month in which a decree absolute of divorce, a judgment granting a divorce under the Divorce Act, or a judgment of nullity of a marriage is issued. The month following the month in which the Minister approves a written cancellation request from both of you.</p>
    <p>The public page states the same family of events in its own words, and it adds a branch this subsection does not print as a separate bullet. When the sharing involves only CPP retirement pensions, it ceases the twelfth month following the month you start to live separate and apart. When the sharing involves both CPP and QPP retirement pensions, it ceases on the earliest of the twelfth month after you separated, or the month in which a legal separation took place. The page also says sharing stops in the month you divorce, in the month one of you dies, in the month the person who has never paid into the CPP or the QPP begins contributing, and in the month following the month Service Canada approves a cancellation request submitted by both of you. Where the public page and the statute use different words for the same event, the statute is the cessation rule for a CPP assignment and the public page is the instruction Service Canada is giving readers, including the CPP-and-QPP legal-separation branch.</p>
    <p>Cancellation uses the Cancellation of Pension Sharing form, ISP1014. The page says to complete it, print and sign it, and mail it. Both of you have to request the cancellation before it is approved. After a cancellation under <a href="${ACT}">paragraph 65.1(11)(e)</a>, either of you may ask in writing to have the assignment reinstated. <a href="${ACT}">Subsection 65.1(11.2)</a> says the reinstatement is effective on the first day of the month following the month the Minister approves that request. Tell Service Canada when a person who is being paid dies. The page asks for the date of death as soon as possible.</p>

    <h2 id="t1032">How is pension sharing different from pension income splitting?</h2>
    <p>They move different income, on different forms, at different times. Pension sharing is an assignment of a CPP retirement pension, done with Service Canada, and it changes who is paid. Pension income splitting is a joint election on the tax return. The <a href="${CRA}">CRA's pension income splitting page</a> says you and your spouse or common-law partner may jointly elect to split eligible pension income if you meet every requirement, and that only one joint election can be made for a tax year. You can allocate up to 50% of eligible pension income, on that <a href="${CRA}">CRA page</a>. The election is Form T1032, Joint Election to Split Pension Income, completed and signed, attached to both paper returns, and filed by the filing due date. The information on the two forms must be the same. The step-by-step on that form is <a href="/blog/pension-income-splitting-canada/">pension income splitting</a>.</p>
    <p>The same CRA page lists income that is not eligible. Old age security payments are not eligible. Canada Pension Plan and Quebec Pension Plan payments are not eligible. A foreign pension that is tax-free in Canada because of a tax treaty, income from a United States individual retirement account, and certain RRIF amounts that were transferred to an RRSP, another RRIF or an annuity are not eligible either. Putting a CPP amount on Form T1032 contradicts that list. The pension-sharing page says the same thing from the other direction: pension sharing is not the CRA's pension income splitting.</p>
    <p>The couple tests differ too. For the tax election, the <a href="${CRA}">CRA page</a> says you must not have been living separate and apart because of a breakdown in the relationship for a continuous period of 90 days or more that includes December 31 of the tax year. Living apart at year-end for medical, educational or business reasons does not, on that page, block the election. Both of you must have been residents of Canada on December 31, the same <a href="${CRA}">CRA page</a> says, or on the date of death. You can split eligible pension income regardless of the receiving person's age if the other conditions are met. If you elected in 2024 you do not have to use the same percentage in 2025. Pension sharing, by contrast, requires you to be living together when you apply, and a voluntary separation blocks approval. It is not an annual percentage you pick on the return. It stays in place until one of the cessation events.</p>
    <p>Wider couple choices that are neither of these two, including a spousal RRSP, are <a href="/blog/income-splitting-strategies-couples/">income splitting for couples</a>. What a larger or smaller CPP amount does inside the OAS recovery tax and the GIS is <a href="/blog/oas-gis-clawback-canada/">OAS clawback and the GIS</a>. This page does not restate those thresholds. Sharing changes which person is paid the CPP. Any test that uses one person's income can see a different figure after that. The labelled example further down prices only the federal brackets.</p>

    <h2 id="credits">How is pension sharing different from credit splitting?</h2>
    <p>Credit splitting divides the contributions you and your spouse or common-law partner made during the time you lived together, after a divorce or a separation. <a href="${SPLIT}">Service Canada's credit-splitting page</a> says the credits can be divided even if one of you did not contribute, that the division may help you qualify for benefits, that it can change the amount of current or future CPP benefits for both of you, and that the division is permanent. Pension sharing does none of that. It does not rewrite the record of pensionable earnings. It assigns part of a pension that is already payable, and it ends when the statute says it ends.</p>
    <p>The tests point the opposite way. Pension sharing requires you to be living together, and a voluntary separation blocks it. Credit splitting is for after the relationship has ended, and the rules depend on when it ended and whether you were married or common-law. For a marriage that ended in divorce or annulment on or after January 1, 1987, the page says you may qualify if you lived with your former spouse for at least 12 consecutive months and you or your former spouse notifies Service Canada. There is no time limit on that notice. For a couple that is still married and separated on or after January 1, 1987, you may qualify if you lived together for at least 12 consecutive months, you have been living apart for at least 12 consecutive months, and one of you applies in writing. If the spouse dies, that application has to be within 36 months of the death. For a common-law union that ended on or after January 1, 1987, the page requires at least 12 consecutive months together, at least 12 consecutive months apart, and a written application within 48 months of the date you began living apart, unless the former partner is alive and agrees in writing to waive that limit. Marriages that ended before January 1, 1987, and common-law unions before that date, follow different rules on the same page. This article does not restate those earlier branches.</p>
    <p>The page also says the impact can be small when the years you lived together overlap the general drop-out provision or the child-rearing provision, because those provisions already protect a benefit from some low-earning years. How the child-rearing rules work on their own is <a href="/blog/cpp-child-rearing-provision-canada/">the child-rearing provision</a>. The case study on the credit-splitting page says the last calendar year a couple is together is always excluded from the division. Pension sharing has no equivalent "drop the last year" sentence. Its ratio uses months of cohabitation inside the joint contributory period, and the period of cohabitation is deemed to end when that joint period ends.</p>

    <div class="table-wrapper">
        <table>
            <caption>Three different ways a couple's CPP or pension income can move</caption>
            <thead>
                <tr><th>Tool</th><th>What moves</th><th>When it is available</th><th>What happens to the total</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>CPP pension sharing</td>
                    <td>Part of a CPP retirement pension that is payable. Not the post-retirement benefit.</td>
                    <td>Both at least <a href="${SHARE}">60</a>, living together, pension applied for. Not if voluntarily separated.</td>
                    <td>If both contributed, the combined pensions stay the same. The assignment ends on death, divorce, separation timelines, or a joint cancellation.</td>
                </tr>
                <tr>
                    <td>Pension income splitting, Form T1032</td>
                    <td>Up to <a href="${CRA}">50%</a> of eligible pension income. CPP, QPP and OAS are on the CRA's non-eligible list.</td>
                    <td>A joint election for one tax year. Residents on <a href="${CRA}">December 31</a>. Not separated for <a href="${CRA}">90</a> days or more including December 31 because of a breakdown.</td>
                    <td>The election does not change what Service Canada pays. It changes which return reports eligible pension income.</td>
                </tr>
                <tr>
                    <td>CPP credit splitting</td>
                    <td>Contributions from the years you lived together, divided equally, including a year one of you contributed nothing.</td>
                    <td>After divorce, annulment or separation, on the tests for that date. A divorce on or after <a href="${SPLIT}">January 1, 1987</a> needs 12 consecutive months together.</td>
                    <td>The division is permanent and can change current and future benefits for both people.</td>
                </tr>
            </tbody>
        </table>
    </div>

    <h2 id="apply">How do you apply for pension sharing?</h2>
    <p>Either of you can apply, once the eligibility conditions are met. The <a href="${SHARE}">pension-sharing page</a> says to apply online in My Service Canada Account. Sign in or create an account, open the Canada Pension Plan section, and select "Apply for Canada Pension Plan pension sharing." Upload supporting documents if you have any. The program may ask for documents. Copies are acceptable, and Service Canada may ask for an original or a certified copy. Put both social insurance numbers on every document.</p>
    <p>The mail instructions on that same page name the Canada Pension Plan survivor's pension and children's benefits application, ISP1300, and they tell you to indicate the deceased contributor's social insurance number. Those words describe a survivor application, not an application by two living spouses. This article does not tell you to file ISP1300 to share a retirement pension. Use the online pension-sharing application the page names. If you need paper, ask Service Canada which form it wants, because the mail block does not name a pension-sharing application other than that ISP1300 line. The cancellation form the page does name, for an assignment that already exists, is ISP1014. Applying for the retirement pension itself, which sharing depends on, is <a href="/blog/how-to-apply-for-cpp/">how to apply for CPP</a>.</p>
    <p>After the application and any documents are in, Service Canada contacts you if it needs more, then sends a letter with the decision. If you have not heard by the time you expect the first payment, the page says to contact the Canada Pension Plan and ask for the status. You have 90 days from the date you receive the decision letter to ask for a reconsideration. A person who only needs to speak to Service Canada for you can be given consent in My Service Canada Account. That consent does not let them apply, change the payment address, or change tax withholding.</p>

    <h2 id="tax">What does sharing do to tax, on a labelled example?</h2>
    <p>The pension-sharing page says sharing may result in tax savings. The amount page says it can lower taxes by decreasing taxable income. The savings, when they exist, come from the two pensions being taxed on two returns instead of stacked on one. For benefits received in 2025, the CRA's <a href="${LINE}">line 11400 page</a> says you get a T4A(P), and box 20, total CPP or QPP benefits, goes on line 11400. That page prints the instruction for 2025 benefits. It does not print a 2026 slip layout. The federal rates used below are the rates for the 2026 tax return.</p>
    <p>On the <a href="${RATES}">2026 tax rates page</a>, each rate applies only to the portion of taxable income inside its bracket. Provincial or territorial rates apply on top of the federal rates, and this example does not use them. The federal column for 2026 taxes the portion up to $58,523 at 14%, and the portion from $58,523.01 to $117,045 at 20.5%. Further bands, from $117,045.01 upward, are printed on that page and are not used here.</p>
    <p class="did-you-know" data-info-gain>Labelled example, not a statement of contributions. Alex's pension is $1,200 a month and Blake's is $400. They lived together for 360 months inside a joint contributory period of 480 months, and the other two portions in <a href="${ACT}">subsection 65.1(9)</a> are set to zero. Each assigns 50% of 360/480, the ratio in that subsection, of that one pension: Alex assigns $450 and Blake assigns $150. Alex is then paid $900 and Blake $700, still $1,600 combined. Moving $3,600 a year from the 20.5% federal band to the 14% band on the <a href="${RATES}">2026 federal table</a>, on example taxable incomes of $80,000 and $30,000, cuts federal tax by $234.</p>
    <div class="example-box">
        <p><strong>Example only.</strong> The month counts, the two pensions and the two taxable incomes are chosen so the arithmetic stays inside one statutory ratio and inside two published federal bands. They are not a Service Canada award. A real assignment multiplies each of the three portions by its own ratio. If the first additional period or the second additional period has a different number of cohabitation months, this single ratio is the wrong number. The estimate before any assignment remains the one in My Service Canada Account.</p>
        <div class="table-wrapper">
            <table>
                <caption>Labelled example: one ratio applied to one pension portion</caption>
                <thead>
                    <tr><th></th><th>Alex</th><th>Blake</th><th>Combined</th></tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Pension before sharing</td>
                        <td>$1,200 a month</td>
                        <td>$400 a month</td>
                        <td>$1,600 a month</td>
                    </tr>
                    <tr>
                        <td>Assigned away, 50% of 360/480 (<a href="${ACT}">statute</a>)</td>
                        <td>$450</td>
                        <td>$150</td>
                        <td>$600</td>
                    </tr>
                    <tr>
                        <td>Pension after sharing</td>
                        <td>$900 a month</td>
                        <td>$700 a month</td>
                        <td>$1,600 a month</td>
                    </tr>
                    <tr>
                        <td>Example taxable income before, then after</td>
                        <td>$80,000, then $76,400</td>
                        <td>$30,000, then $33,600</td>
                        <td>The $3,600 moved is the only change</td>
                    </tr>
                    <tr>
                        <td>Federal tax on the $3,600 that moved</td>
                        <td>$738 less, at 20.5%</td>
                        <td>$504 more, at 14%</td>
                        <td>$234 less federal tax</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <p>The annual move is $300 a month times 12, which is $3,600. Alex's example taxable income of $80,000 includes the pension before sharing and falls to $76,400. Both of those figures sit in the portion from $58,523.01 to $117,045, taxed at 20.5% on the <a href="${RATES}">2026 federal table</a>. Blake's example taxable income of $30,000 rises to $33,600. Both sit in the portion up to $58,523, taxed at 14%. Federal tax on $3,600 at 20.5% is $738. Federal tax on $3,600 at 14% is $504. The difference is $234 of federal tax. That is our multiplication. It is not a refund the CRA has calculated, and it ignores provincial tax, the basic personal amount, the pension income amount, and any benefit that uses net income.</p>
    </div>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does pension sharing increase the household's CPP?</h3>
    <p>No, not when both of you contributed. The pension-sharing page says the combined total of the two pensions stays the same. In the one-contributor case you share that one pension. The assignment does not create a second pension on top of it.</p>
    <h3>Can the post-retirement benefit be shared?</h3>
    <p>No. The pension-sharing page says the CPP post-retirement benefit is not eligible for pension sharing. Contributions you make while a retirement pension is already in pay build that separate benefit.</p>
    <h3>Can sharing be backdated to the month we both turned 60?</h3>
    <p>No. The pension-sharing page says a pension-sharing arrangement cannot be backdated, and that it starts once the application is approved. The statute says the assignment commences the month following the month of approval.</p>
    <h3>What if we later live apart?</h3>
    <p>A CPP assignment ceases in the twelfth month following the month you commence to live separate and apart, unless an earlier event on the cessation list arrives first. The public page adds a legal-separation month when the sharing involves both a CPP and a QPP retirement pension. Credit splitting, which is permanent and is applied for after a separation, is the other program. It is not an automatic substitute.</p>
    <h3>Will a separation agreement stop the assignment?</h3>
    <p>Only if it meets all four conditions in subsection 65.1(4): it expressly mentions the Act and says you intend no assignment, provincial law expressly permits that provision, the agreement predates the application, and a court has not invalidated the provision. Other agreements and court orders made on or after June 4, 1986 are not binding on the Minister for this purpose.</p>
    <h3>Do we each report the CPP we are paid?</h3>
    <p>The line 11400 page, for benefits received in 2025, puts total CPP or QPP benefits from box 20 of the T4A(P) on line 11400. Sharing changes who is paid. Each person reports the benefits that person received. The page does not print a 2026 slip instruction, and it does not print a separate box titled retirement pension in the list read for this article.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${SHARE}">Service Canada: CPP pension sharing</a>, reviewed December 2, 2026</li>
        <li><a href="${ACT}">Justice Laws: Canada Pension Plan, section 65.1, assignment of a retirement pension</a>, reviewed December 2, 2026. Act current to November 12, 2026, last amended October 31, 2026.</li>
        <li><a href="${AMOUNT}">Service Canada: CPP retirement pension, how much you could receive</a>, reviewed December 2, 2026</li>
        <li><a href="${WHEN}">Service Canada: when to start your CPP retirement pension</a>, reviewed December 2, 2026</li>
        <li><a href="${SPLIT}">Service Canada: credit splitting after a divorce or separation</a>, reviewed December 2, 2026</li>
        <li><a href="${CRA}">Canada Revenue Agency: pension income splitting</a>, reviewed December 2, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: 2026 federal tax rates and income brackets</a>, reviewed December 2, 2026</li>
        <li><a href="${LINE}">Canada Revenue Agency: line 11400, CPP or QPP benefits, for benefits received in 2025</a>, reviewed December 2, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/pension-income-splitting-canada/">Pension income splitting on Form T1032</a></li>
        <li><a href="/blog/how-much-cpp-will-i-get/">How much CPP you will get</a></li>
        <li><a href="/blog/how-to-apply-for-cpp/">How to apply for CPP</a></li>
        <li><a href="/blog/cpp-when-to-take-canada/">When to take CPP</a></li>
        <li><a href="/blog/cpp-child-rearing-provision-canada/">The CPP child-rearing provision</a></li>
        <li><a href="/blog/working-while-collecting-cpp/">Working while collecting CPP</a></li>
        <li><a href="/blog/oas-gis-clawback-canada/">OAS clawback and the GIS</a></li>
        <li><a href="/blog/income-splitting-strategies-couples/">Income splitting for couples</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Sharing moves a pension. The start date decides how large that pension is.</strong></p>
        <p>The Canadian Retirement Guide covers when to start CPP and OAS, RRIF withdrawals, and the order to draw accounts. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">See the Retirement Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/cpp-credit-splitting-canada/">CPP credit splitting after divorce or separation</a> &middot; <a href="/blog/cpp-when-to-take-canada/">When to take CPP</a> &middot; <a href="/blog/how-much-cpp-will-i-get/">How much CPP you will get</a> &middot; <a href="/blog/pension-income-splitting-canada/">Pension income splitting on Form T1032</a> &middot; <a href="/blog/t4a-p-t4a-oas-slip-explained-canada/">T4A(P) and T4A(OAS) slips</a></p>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const cppPensionSharingSpousesCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'cpp-oas-timing',
  slug: 'cpp-pension-sharing-spouses-canada',
  title: 'CPP Pension Sharing: How Spouses Can Split Their Retirement Pensions',
  excerpt:
    'CPP pension sharing assigns part of a retirement pension to a spouse or common-law partner. Both must be at least 60. The combined pensions do not increase. It is not Form T1032.',
  content,
});
