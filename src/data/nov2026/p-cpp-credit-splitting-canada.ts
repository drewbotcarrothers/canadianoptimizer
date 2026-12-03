import { batchFooter, batchPost } from './types';

const D = '2026-12-03';
const HUB = '/category/retirement/cpp-oas-timing/';
const SPLIT = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-split-credits.html';
const S551 = 'https://laws-lois.justice.gc.ca/eng/acts/C-8/section-55.1.html';
const S552 = 'https://laws-lois.justice.gc.ca/eng/acts/C-8/section-55.2.html';
const SHARE = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/share-cpp.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html';

const disclaimer = `General education, not tax, legal or benefits advice. Eligibility, the form, and the case-study method come from the Service Canada credit-splitting page, read on December 3, 2026. The division rules come from the Canada Pension Plan, sections 55.1 and 55.2, current to November 12, 2026 and last amended on October 31, 2026. The Year's Basic Exemption of $3,500 for 2014 to 2017 is from the Canada Revenue Agency payroll table, read the same day. Pat, Quinn, the earnings of $40,000, $20,000, $10,000, $2,000, $60,000, $50,000, $70,000 and $40,000, and the results $30,000, $5,000, $4,000 and $55,000 are a labelled example. Twice $3,500 is $7,000, our multiplication. Section 78's determination of pensionable earnings is not restated. Quebec Pension Plan division rules are not stated. Confirm the periods with Service Canada before you rely on a split.`;

const content = `<div class="container">

    <div class="hook">
        CPP credit splitting rewrites the earnings record for the years a couple lived together, after the relationship ends. The division is permanent. The rules are in our <a href="${HUB}">CPP and OAS timing hub</a>.
    </div>

    <p>The credits earned while you lived together can be divided equally after a divorce, an annulment or a separation, even if one of you contributed nothing, on the <a href="${SPLIT}">Service Canada credit-splitting page</a>. The division is permanent and can change current and future benefits for both of you. It is not pension sharing, which applies while you are living together. Apply with form ISP1901 or in My Service Canada Account.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>A divorce or annulment on or after <a href="${SPLIT}">January 1, 1987</a> needs <a href="${SPLIT}">12 consecutive months</a> of living together, and there is no time limit to notify Service Canada. A separation while still married, from that same date, also needs <a href="${SPLIT}">12 consecutive months</a> apart.</li>
            <li>A common-law union that ended on or after that date needs the same <a href="${SPLIT}">12 consecutive months</a> together and apart, plus a written application within <a href="${SPLIT}">48 months</a> of the day you began living apart, unless the former partner waives that limit in writing.</li>
            <li>The <a href="${S552}">statute</a> adds each person's base unadjusted pensionable earnings for the cohabitation and divides the total equally, then does the same for the first additional stream and, separately, the second additional stream.</li>
            <li>The public case study says the last calendar year a couple is together is always left out. Years in which combined pensionable earnings are not more than twice the Year's Basic Exemption are left out of the lists on the <a href="${SPLIT}">credit-splitting page</a>.</li>
            <li>Pension sharing, while you live together and are both at least <a href="${SHARE}">60</a>, does not rewrite that record. A separation agreement does not block a credit split unless it meets the statutory conditions.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#qualify">Who can apply</a></li>
            <li><a href="#left-out">Months left out</a></li>
            <li><a href="#math">How the earnings are divided</a></li>
            <li><a href="#example">A labelled split</a></li>
            <li><a href="#effect">What changes on the pension</a></li>
            <li><a href="#sharing">Pension sharing</a></li>
            <li><a href="#survivor">The survivor's pension</a></li>
            <li><a href="#agreement">Agreements</a></li>
            <li><a href="#apply">How to apply</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="qualify">Who can apply for a CPP credit split?</h2>
    <p>It depends on the date the marriage or the common-law union ended, and on whether you were married. The <a href="${SPLIT}">credit-splitting page</a> splits the tests. If the marriage ended in divorce or annulment on or after January 1, 1987, you may qualify when you lived with your former spouse for at least 12 consecutive months, and you or your former spouse notifies Service Canada and provides the necessary information. That notice has no time limit. <a href="${S551}">Section 55.1</a> puts the same divorce case in statutory words: a division of unadjusted pensionable earnings shall take place, subject to that section, to section 55.2 and to section 55.3, following a judgment of divorce or of nullity, once the Minister is informed of the judgment and receives the prescribed information. The people must have cohabited for a continuous period of at least one year. The regulation that measures that year is not printed in the section.</p>
    <p>A couple that is still married, and whose separation occurred on or after January 1, 1987, may qualify when they lived together for at least 12 consecutive months, they have been living apart for at least 12 consecutive months, and one of them applies in writing with the documents. There is no time limit on that application unless the spouse dies, in which case the page requires the application within <a href="${SPLIT}">36 months</a> of the death. The statute says the spouses must have been living separate and apart for a period of one year or more, and that if one dies after that year the application has to be made within three years after the death. "One year" on the statute and "12 consecutive months" on the public page are the two wordings of that test. This article does not treat them as a licence to apply a few days early.</p>
    <p>A common-law union that ended on or after <a href="${SPLIT}">January 1, 1987</a> may qualify when you lived together for at least <a href="${SPLIT}">12 consecutive months</a>, you have been living apart for at least 12 consecutive months, and one of you applies in writing within <a href="${SPLIT}">48 months</a> of the date you began living apart. If the former partner died during that period apart, you may still qualify. The 48-month limit can be waived in writing if the former common-law partner is still alive. The statute says the application is made within four years after the day the partners commenced to live separate and apart, or at any time after those four years if both agree in writing. Common-law unions were not recognized for credit splitting before <a href="${SPLIT}">January 1, 1987</a>. When the CRA starts to treat two people as common-law for tax purposes is a different clock, in <a href="/blog/common-law-taxes-benefits-canada/">common-law for taxes and benefits</a>.</p>
    <p>Older divorces use a stricter test, and the oldest ones are closed. A divorce or annulment between January 1, 1978 and December 31, 1986 may qualify if you lived together for at least <a href="${SPLIT}">36 consecutive months</a>, the divorce or annulment was recognized by Canadian law, and one of you applied in writing within 36 months after the marriage ended. If that 36-month window was missed, a split is available only when the former spouse is still alive and agrees in writing to waive the limit. A divorce or annulment before January 1, 1978 does not qualify. The page says the credit split did not exist before that date. The tax consequences of the separation itself, which are not this division, are <a href="/blog/separation-divorce-taxes-canada/">separation and divorce taxes</a>.</p>
    <p>Either former spouse or former common-law partner can request the split. A representative, such as a lawyer, may act in person, by mail or by phone, but not online. You can ask even if you have remarried or you are in a new common-law relationship. The information you give, including how long you lived together, is given to the other person. Both of you can challenge that information and appeal a decision about the division. If you and your spouse contributed only to the Quebec Pension Plan, the page tells you to contact Retraite Québec. If the two of you paid into both the CPP and the QPP, both laws are checked to see whether a split is possible and for which period. This article does not state the Quebec rules.</p>

    <h2 id="left-out">Which months are left out of the split?</h2>
    <p>Not every month you shared an address is divided. The <a href="${SPLIT}">credit-splitting page</a> lists time that is not included, where it applies. A year in which the total pensionable earnings of both people was not more than twice the Year's Basic Exemption. Time before either person reached age <a href="${SPLIT}">18</a>. Time after either person reached age <a href="${SPLIT}">70</a>. Time while either person was a beneficiary of a CPP or QPP retirement pension. Time while either person was considered disabled for the CPP or QPP disability benefit. The case study adds one more rule in its own words: the last calendar year a couple is together is always excluded from the division.</p>
    <p><a href="${S552}">Section 55.2</a> does not use one exclusion list for every stream of earnings. For base unadjusted pensionable earnings, no division is made for a year in which the two people's total base unadjusted pensionable earnings do not exceed twice the Year's Basic Exemption, for the period before one of them reached eighteen or after one of them reached seventy, for a period in which one of them was receiving a retirement pension under the Act or a provincial pension plan, or for a month excluded from a contributory period because of disability. For first additional unadjusted pensionable earnings, the twice-the-exemption test, the ages <a href="${S552}">18</a> and <a href="${S552}">70</a>, and the retirement-pension period apply. The disability-month exclusion is not repeated in that subsection. For second additional unadjusted pensionable earnings, the subsection names the ages 18 and 70 and the retirement-pension period. It does not repeat the twice-the-exemption test. A year of earnings above the second ceiling, from 2024 on, is not the same arithmetic as a year in the labelled example below, which stays inside the base stream.</p>
    <p>The period that is divided is the months of cohabitation, determined in the prescribed manner. <a href="${S551}">Section 55.1</a> says only those months are considered. It also says a separation is not interrupted only because the two people resumed cohabitation for not more than <a href="${S551}">ninety days</a>, or for periods totalling not more than ninety days, with reconciliation as the primary purpose. The public page does not print that ninety-day sentence. The statute's rule is limited to a resumption of not more than ninety days with reconciliation as the primary purpose. It does not say that a longer reconciliation leaves the year apart intact.</p>

    <h2 id="math">How are the pensionable earnings divided?</h2>
    <p>They are added, then split in half, and the half is written onto each record. The <a href="${SPLIT}">case study</a> says Maria and John's earnings from 1985 to 1996 were added together and divided equally, and that the last calendar year together is always excluded. For 1985 the before-split table shows <a href="${SPLIT}">$23,400</a> and <a href="${SPLIT}">$14,200</a>, and the after-split table shows <a href="${SPLIT}">$18,800</a> for each of them. Adding $23,400 and $14,200 produces $37,600, and half of $37,600 is $18,800. That half matches the figure the page already prints. The rest of their historical table is on that page. This article does not reprint it. The asterisk on $23,400 means maximum earnings for the year, on the page's own note. It is not a 2026 ceiling.</p>
    <p>The statute divides three streams, not one blended column, once those streams exist. <a href="${S552}">Section 55.2</a> adds the base unadjusted pensionable earnings of each person for the cohabitation, attributable to base contributions, and divides that total equally. The next rule in that section does the same with first additional unadjusted pensionable earnings. The rule after that does the same with second additional unadjusted pensionable earnings. Each stream is determined in the same manner as the contributor's pensionable earnings of that type under the Act's determination sections for the base, the first additional contributions and the second additional contributions. Those determination sections are not copied here. The case study's single column is the public illustration of an equal split. It is not a statement that the determination sections can be skipped. First additional contributions began in 2019. Second additional contributions began in 2024. A cohabitation that is entirely before 2019 has only the base stream to divide.</p>
    <p>Where a provincial pension plan also divides earnings for the same month, the CPP total for that year is the CPP attribution plus the provincial attribution, under the effect-of-division rules in <a href="${S552}">section 55.2</a>, one rule per stream. No CPP division is made for a month of cohabitation in which either person contributed to a provincial pension plan, unless that plan divides the earnings for the month in a substantially similar way. That is why a couple who moved between Quebec and another province is told, on the public page, that both laws have to be checked.</p>

    <h2 id="example">What does an equal split look like on a labelled example?</h2>
    <p>The example uses the case study's steps on invented earnings, for years in which the <a href="${RATES}">CRA payroll table</a> shows a Year's Basic Exemption of <a href="${RATES}">$3,500</a>. Twice that exemption is $7,000. That product is ours. The statute drops a base year when the two people's base unadjusted pensionable earnings do not exceed twice the exemption. The example earnings are not unadjusted pensionable earnings, and they are not a statement of contributions. Pat and Quinn lived together from 2014 through 2018 and separated in 2018, so 2018 is the last calendar year together and, on the case-study rule, it is excluded. The years that can be divided are 2014 through 2017. All of them are before 2019, so the first additional stream and the second additional stream are not in this example.</p>
    <p class="did-you-know" data-info-gain>Labelled example, not a statement of contributions. For 2014, $40,000 and $20,000 add to $60,000 and half is $30,000 each. For 2015, $10,000 and zero add to $10,000 and half is $5,000 each. For 2016, $2,000 and $2,000 add to $4,000, which does not exceed twice the <a href="${RATES}">$3,500</a> Year's Basic Exemption, $7,000, so that year is not divided. For 2017, $60,000 and $50,000 add to $110,000 and half is $55,000 each. 2018 stays $70,000 and $40,000 because the case study excludes the last calendar year together.</p>
    <div class="example-box">
        <p><strong>Example only.</strong> The dollar columns were chosen so one year falls under twice the exemption, one year has a zero, and the last calendar year is visibly left untouched. Service Canada would use the unadjusted pensionable earnings it calculates, including the section 78 determination this page does not restate. A year from 2019 onward would also split the first additional stream. A year from 2024 onward would also split the second additional stream, and that stream does not use the twice-the-exemption test.</p>
        <div class="table-wrapper">
            <table>
                <caption>Labelled example: equal split of base earnings, 2014 to 2017</caption>
                <thead>
                    <tr><th>Year</th><th>Pat before</th><th>Quinn before</th><th>What happens</th><th>Each after</th></tr>
                </thead>
                <tbody>
                    <tr><td>2014</td><td>$40,000</td><td>$20,000</td><td>Added, then halved. Combined $60,000 is above $7,000.</td><td>$30,000</td></tr>
                    <tr><td>2015</td><td>$10,000</td><td>$0</td><td>A zero still goes into the sum. Half of $10,000 is $5,000.</td><td>$5,000</td></tr>
                    <tr><td>2016</td><td>$2,000</td><td>$2,000</td><td>Combined $4,000 does not exceed twice the <a href="${RATES}">$3,500</a> exemption.</td><td>Unchanged, $2,000</td></tr>
                    <tr><td>2017</td><td>$60,000</td><td>$50,000</td><td>Added, then halved. Combined $110,000.</td><td>$55,000</td></tr>
                    <tr><td>2018</td><td>$70,000</td><td>$40,000</td><td>Last calendar year together. Excluded, on the case-study rule.</td><td>Unchanged</td></tr>
                </tbody>
            </table>
        </div>
        <p>Pat's example record loses $10,000 in 2014, $5,000 in 2015 and $5,000 in 2017, and gains nothing in 2016. Quinn's record gains those same amounts. The household total of the five years does not grow. What changes is which person the years are attached to, and therefore which future CPP benefit each record can support. The child-rearing provision and the general drop-out can make that change small when the years being split were already low-earning years the formula would have set aside. That warning is on the <a href="${SPLIT}">credit-splitting page</a>. How the child-rearing rules work on their own is <a href="/blog/cpp-child-rearing-provision-canada/">the child-rearing provision</a>.</p>
    </div>

    <h2 id="effect">What happens to a pension that is already being paid?</h2>
    <p>The split can change a benefit in pay, and it does not pay a brand-new benefit for months that have already passed. <a href="${S552}">Subsection 55.2(9)</a> says that where a benefit is payable, or becomes payable, for a month not later than the month following the month of the division, the basic amount is calculated and adjusted as the statute describes, subject to the division, and the adjusted benefit is paid effective the month following the month in which the division takes place. A benefit that was not payable without the division is not paid for the month of the division or any earlier month. The public page says the division may help you qualify for benefits, and that it can affect current or future CPP benefits for both people. It does not print a dollar "before and after" for a pension already in pay. The estimate after the decision letter is the number.</p>
    <p>The Minister can refuse the division, or cancel it inside a prescribed period, when benefits are payable to or in respect of both people and the amount of both benefits decreased, or would decrease, because of the division. That is <a href="${S551}">subsection 55.1(5)</a>. It is not a general power to refuse a split that helps one person and reduces the other. Both benefits have to go down. The page also says the impact can be small when the years you lived together overlap the general drop-out or the child-rearing provision, because those provisions already protect a benefit from some low-earning years. How the pension is estimated from the record, before any split, is <a href="/blog/how-much-cpp-will-i-get/">how much CPP you will get</a>. The enhancement that sits on contributions from 2019 onward is <a href="/blog/cpp-enhancement-explained-canada/">the CPP enhancement</a>. A split of those later years divides the additional streams as well as the base.</p>

    <h2 id="sharing">How is credit splitting different from CPP pension sharing?</h2>
    <p>Credit splitting rewrites the past record after you have come apart. Pension sharing assigns part of a retirement pension that is payable, and only while you are still a couple. The <a href="${SHARE}">pension-sharing page</a> requires that you and your spouse or common-law partner are at least 60, and it says a couple cannot be approved if they are voluntarily separated when they apply. If both of you contributed, each may receive a share of both pensions, and the combined total of the two pensions stays the same whether you share or not. Sharing does not divide unadjusted pensionable earnings. It ends on the events that page and the statute list. The assignment rules are <a href="/blog/cpp-pension-sharing-spouses-canada/">CPP pension sharing</a>. Do not file a credit-split application to accomplish sharing, and do not expect sharing to survive a divorce that a credit split is built for.</p>
    <p>The tests point in opposite directions. Sharing is blocked by a voluntary separation. Credit splitting, for a marriage that is still legally intact, requires at least <a href="${SPLIT}">12 consecutive months</a> apart before an application. A couple who have just separated, and who are both at least <a href="${SHARE}">60</a> with pensions in pay, is in neither program on day one: sharing will not be approved while they are voluntarily separated, and the credit split waits until the months apart meet the test. The public pages do not describe a bridge between those two dates.</p>

    <h2 id="survivor">Can a credit split remove a survivor's pension?</h2>
    <p>It can, for a separated legal spouse, when the split was received and approved in January 2025 or later and the deceased is the same contributor. The <a href="${SPLIT}">credit-splitting page</a> says you are not eligible for a survivor's pension in that case. You may still be eligible if you reunited and lived together for <a href="${SPLIT}">12 months</a> or more immediately before the death. The page does not extend that bar, in the text read today, to a divorced spouse, to a common-law partner, or to a split approved before January 2025. This article does not widen it. The rest of the survivor payment, including the death benefit, is <a href="/blog/cpp-survivor-benefit-canada/">the CPP survivor's pension</a>. A credit split is not a substitute for applying for that pension if you are still eligible.</p>

    <h2 id="agreement">Can a separation agreement stop the split?</h2>
    <p>Usually no. The <a href="${SPLIT}">credit-splitting page</a> says a spousal agreement generally does not prevent a credit split. It names two groups that can. Agreements entered into before June 4, 1986. And agreements in Quebec, Saskatchewan, British Columbia and Alberta, where a provincial law lets couples agree not to split CPP pension credits. <a href="${S552}">Subsection 55.2(2)</a> says an agreement or court order made on or after June 4, 1986 is not binding on the Minister, except as subsection 55.2(3) provides. That exception needs all of the following. The agreement expressly mentions the Act and says the people intend no division. That provision is expressly permitted under the provincial law that governs the agreement. The agreement was entered into before the application, or, for a divorce or nullity, before the judgment. A court has not invalidated the provision. The statute does not, in that subsection, name the four provinces. The public page does. Where a province is not on that list, this article does not invent an opt-out.</p>

    <h2 id="apply">How do you apply for the credit split?</h2>
    <p>Online in My Service Canada Account, or on paper with form ISP1901. The <a href="${SPLIT}">credit-splitting page</a> says to sign in, open the Canada Pension Plan section, and select "Apply for Canada Pension Plan credit split." Upload supporting documents if you have them. Copies are acceptable when documents are requested. Service Canada may ask for an original or a certified copy. Put both social insurance numbers on every document. The paper path is the CPP Credit Split form, ISP1901, mailed with the copies. The division can take place only after a divorce, a legal annulment, a separation from a legal marriage, or the end of a common-law union. The page says to apply and send the documents as soon as possible. There is still no time limit on a post-1986 divorce notice, and there is still a 48-month clock on a common-law separation. "As soon as possible" does not erase the clock that does exist.</p>
    <p>After the application and the documents are in, Service Canada reviews them, asks for more if it needs it, and sends a decision letter to you and to your spouse, former spouse or former common-law partner. You may request a reconsideration of any decision that affects your eligibility or the amount of a CPP benefit. The page, as read today, does not print the number of days you have to ask. Do not borrow a deadline from a different CPP page. <a href="${S552}">Section 55.2</a> requires the Minister to notify each person, after learning of the divorce or nullity judgment or after receiving the application, of the periods to be divided, and to notify both people, or their estates, once a division has been made. Applying for the retirement pension itself, which is a different form, is <a href="/blog/how-to-apply-for-cpp/">how to apply for CPP</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does a credit split increase the household's CPP?</h3>
    <p>No. The earnings for the years you lived together are added and divided equally. The case study's after-split table gives each person the same half. The household total of those years does not rise. One person's future benefit can rise and the other's can fall. In the narrow case where both benefits would decrease, the Minister may refuse or cancel the division.</p>
    <h3>Can we split credits if one of us never worked?</h3>
    <p>Yes. The <a href="${SPLIT}">credit-splitting page</a> says credits can be divided even if one spouse or common-law partner did not contribute. A zero year is still part of the sum, unless the year is excluded because the combined earnings are not more than twice the Year's Basic Exemption, or because another exclusion applies. The labelled example puts a zero in 2015 and still divides that year, because $10,000 exceeds $7,000.</p>
    <h3>Is there a deadline after a divorce?</h3>
    <p>Not for a divorce or annulment on or after <a href="${SPLIT}">January 1, 1987</a>. The page says there is no time limit to notify Service Canada. A divorce between <a href="${SPLIT}">January 1, 1978</a> and <a href="${SPLIT}">December 31, 1986</a> had a <a href="${SPLIT}">36-month</a> application window, which the former spouse can waive in writing if they are alive. A common-law separation has a <a href="${SPLIT}">48-month</a> window unless it is waived in writing. A divorce before <a href="${SPLIT}">January 1, 1978</a> cannot be split.</p>
    <h3>Will our separation agreement be enough to block it?</h3>
    <p>Only if it meets the conditions. The <a href="${SPLIT}">credit-splitting page</a> says an agreement generally does not prevent a split, and it points to agreements from before June 4, 1986 and to agreements in Quebec, Saskatchewan, British Columbia and Alberta where provincial law allows couples to opt out. The statute requires an express mention of the Act, an intent that there be no division, provincial permission, the right timing, and no court invalidation. A clause that only talks about "property" does not, on those words, bind the Minister.</p>
    <h3>Does the last year we lived together get split?</h3>
    <p>The case study says the last calendar year a couple is together is always excluded. In the labelled example, 2018 is left unchanged for that reason. The statute's cohabitation test is in months, determined in the prescribed manner, and this page does not restate the regulation. Use the decision letter for the months Service Canada actually divides.</p>
    <h3>Can someone apply after remarrying?</h3>
    <p>Yes. The credit-splitting page says you can still ask for a split with a former spouse or former common-law partner after you remarry or start a new common-law relationship. The new relationship does not erase the old period. It also does not, by itself, split the new period. A later separation would be its own application.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${SPLIT}">Service Canada: credit splitting after a divorce or separation</a>, reviewed December 3, 2026</li>
        <li><a href="${S551}">Justice Laws: Canada Pension Plan, section 55.1, when a division takes place</a>, reviewed December 3, 2026. Act current to November 12, 2026, last amended October 31, 2026.</li>
        <li><a href="${S552}">Justice Laws: Canada Pension Plan, section 55.2, how unadjusted pensionable earnings are divided</a>, reviewed December 3, 2026. Act current to November 12, 2026, last amended October 31, 2026.</li>
        <li><a href="${SHARE}">Service Canada: CPP pension sharing</a>, reviewed December 3, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: CPP contribution rates, maximums and exemptions, Year's Basic Exemption</a>, reviewed December 3, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/cpp-pension-sharing-spouses-canada/">CPP pension sharing for spouses</a></li>
        <li><a href="/blog/separation-divorce-taxes-canada/">Separation and divorce taxes</a></li>
        <li><a href="/blog/common-law-taxes-benefits-canada/">Common-law status for taxes and benefits</a></li>
        <li><a href="/blog/cpp-survivor-benefit-canada/">CPP survivor's pension and death benefit</a></li>
        <li><a href="/blog/cpp-child-rearing-provision-canada/">The CPP child-rearing provision</a></li>
        <li><a href="/blog/how-much-cpp-will-i-get/">How much CPP you will get</a></li>
        <li><a href="/blog/cpp-enhancement-explained-canada/">The CPP enhancement</a></li>
        <li><a href="/blog/cpp-contributions-employees-self-employed-canada/">CPP contributions for employees and the self-employed</a></li>
        <li><a href="/blog/how-to-apply-for-cpp/">How to apply for CPP</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The split rewrites the record. The start date still decides when the pension begins.</strong></p>
        <p>The Canadian Retirement Guide covers when to start CPP and OAS, RRIF withdrawals, and the order to draw accounts. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">See the Retirement Guide</a>
    </div>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const cppCreditSplittingCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'cpp-oas-timing',
  slug: 'cpp-credit-splitting-canada',
  title: 'CPP Credit Splitting After Divorce or Separation: How It Works',
  excerpt:
    'After divorce or separation, CPP credits from the years you lived together can be split equally. The division is permanent, and it is not pension sharing.',
  content,
});
