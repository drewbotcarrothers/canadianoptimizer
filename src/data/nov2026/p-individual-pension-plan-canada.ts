import { batchFooter, batchPost } from './types';

const D = '2026-12-13';
const HUB = '/category/retirement/pensions-lira/';
const LIMITS = 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html';
const T4099 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4099/registered-pension-plan-guide.html';
const T4084 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4084/pension-adjustment-guide.html';
const T4104 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4104/past-service-pension-adjustment-guide.html';
const REG = 'https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-8503.html';
const N14 = 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/newsletters-technical-manual/no-14-2.html';
const N21 = 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/newsletters-technical-manual/no-21-1.html';

const disclaimer = `General education, not tax, pension or legal advice. The defined benefit, money purchase, RRSP and YMPE figures are the amounts on the CRA limits table read on December 13, 2026, for the year named beside each figure. The pension-credit illustration uses Guide T4084's formula on the 2026 defined benefit limit and is labelled as an illustration. It is not a corporate contribution, not an actuarial valuation, and not a quote of RRSP room for any person. The earnings-test dollars are two and a half times the printed YMPE and are labelled the same way. A prescribed factor for the IPP minimum amount is not printed on the CRA pages cited here. Confirm registration, funding and any minimum payment with the Registered Plans Directorate, the plan actuary, and the pension standards regulator that governs the plan.`;

const content = `<div class="container">

    <div class="hook">
        An incorporated owner can sponsor a pension that is not an RRSP. <span class="highlight">An individual pension plan is a defined-benefit registered pension plan for a very small membership, and the CRA caps the pension, not a published contribution.</span> The workplace-pension rules sit in our <a href="${HUB}">pensions and LIRA hub</a>.
    </div>

    <p>An individual pension plan is a defined-benefit registered pension plan for a small group. On the CRA's pension plan guide, it has fewer than four members and at least one is related to a participating employer. The pension credited for a year of service uses the defined benefit limit, which is a different ceiling from the RRSP dollar limit. The corporate contribution is actuarial, and the CRA does not publish it as one dollar amount.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${T4099}">Guide T4099</a> defines an IPP as a registered pension plan with a defined benefit provision that has fewer than four members, at least one related to a participating employer, or a designated plan whose design exists mainly to avoid that test.</li>
            <li>A connected person, on that same guide, includes someone who owns at least 10% of the issued shares of any class of the employer or of a related corporation. "Connected" is the designated-plan test. "Related" is the IPP membership test. The guide does not treat them as the same word.</li>
            <li>The <a href="${LIMITS}">CRA limits table</a> prints a 2026 defined benefit limit of $3,932.22 and a 2027 defined benefit limit of $4,043.33. The 2026 RRSP dollar limit on that table is $33,810. The 2027 RRSP dollar limit is $35,390.</li>
            <li>A defined-benefit pension credit, in <a href="${T4084}">Guide T4084</a>, is nine times the benefit earned minus $600. That credit is the pension adjustment that reduces next year's RRSP room. How the subtraction works is <a href="/blog/pension-adjustment-canada/">the pension adjustment guide</a>.</li>
            <li>After the year a person turns 71, <a href="${REG}">section 8503</a> can make the plan revocable if the required amount was not paid. The amount is the greater of the year's retirement benefits and the lesser of the IPP minimum amount and the actuarial surplus. <a href="${N14}">The IPP minimum newsletter</a> does not print the age factor.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What an IPP is</a></li>
            <li><a href="#who">Who can have one</a></li>
            <li><a href="#limits">The printed limits</a></li>
            <li><a href="#room">RRSP room</a></li>
            <li><a href="#compare">RRSP, IPP, dividends</a></li>
            <li><a href="#minimum">The minimum payment</a></li>
            <li><a href="#setup">Past service and registration</a></li>
            <li><a href="#when">When the rules point which way</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is an individual pension plan?</h2>
    <p>It is a defined-benefit registered pension plan with a narrow membership test, not a special account at a bank. <a href="${T4099}">Guide T4099</a> says an IPP has a defined benefit provision and either has fewer than four members with at least one of them related to a participating employer, or is a designated plan where it is reasonable to conclude that the rights of one or more members exist mainly to avoid that first condition. A defined benefit provision, on the same guide, is any provision that is not a money purchase provision. The pension is a promise calculated from the plan formula. It is not a balance of whatever was contributed.</p>
    <p>That is a different question from the one in <a href="/blog/db-vs-dc-pensions-canada/">defined benefit versus defined contribution</a>, which compares the two designs for an employee who already has a workplace plan. An IPP is one defined-benefit design, usually for an owner, and it then picks up extra tax rules because of who the member is. The lump-sum choice when someone leaves an employer plan is <a href="/blog/commuted-value-pension-canada/">commuted value</a>. This page does not restate either of those decisions.</p>
    <p>A designated plan is the funding category that often lands on the same small plan. <a href="${T4099}">Guide T4099</a> says a defined benefit plan is a designated plan throughout a calendar year when it is not maintained under a collective bargaining agreement and the pension credits of specified individuals are more than 50% of all defined-benefit pension credits for the year. A specified individual is a member who is connected with a participating employer, or who earns two and a half times the year's maximum pensionable earnings or more from participating employers. Once a plan is designated, it keeps that status in later years unless the Minister waives it in writing. <a href="${N21}">The March 2021 conditions newsletter</a> restates that pension-credit test. It describes a specified individual as someone connected to a participating employer, or someone who earns more than two and a half times that year's YMPE. That earnings line is "more than," which is not the guide's "or more." The newsletter adds conditions under subsection 147.1(5) of the Income Tax Act for plan designs that use a money purchase provision to step around the defined-benefit funding limits. Those conditions are about contribution design. They are not a published dollar contribution.</p>

    <h2 id="who">Who can set an IPP up?</h2>
    <p>The sponsor is an employer, and the member the tax rules care about is related to that employer or connected with it, depending on which test you are in. <a href="${T4099}">Guide T4099</a> uses "related to a participating employer" in the IPP definition. In a different paragraph, about multi-employer plans, the guide says related persons are defined in subsection 251(2) of the Act and points to Income Tax Folio S1-F5-C1. The IPP bullet itself does not reprint section 251. Owning shares is not, on that bullet, the word "related."</p>
    <p>The connected-person test is the one with a share percentage. <a href="${T4099}">Guide T4099</a> says a connected person owns, directly or indirectly, at least 10% of the issued shares of any class of the employer or of a corporation related to the employer, or does not deal with the employer at arm's length, or is a specified shareholder under paragraph (d) of the definition in subsection 248(1). This article uses that guide sentence as the share test a reader can check. It does not restate deeming rules that sit in the Regulations outside the guide's paragraph.</p>
    <p>An owner-manager of a private corporation often meets the 10% connected-person test and still has to meet the "related" test before the plan is an IPP under the first branch. The guide does not say that 10% ownership is enough on its own for that branch. A plan that misses the membership test can still be a designated plan if specified individuals hold more than 50% of the defined-benefit pension credits, and the second branch of the IPP definition catches a designated plan built to dodge the fewer-than-four-members rule. The practical step is the one the guide is written for: the employer applies to register the plan, and the Registered Plans Directorate decides whether the text qualifies.</p>
    <p>The earnings branch of "specified individual" does not require a shareholding. It is remuneration above two and a half times the YMPE. The <a href="${LIMITS}">limits table</a> prints a 2026 YMPE of $74,600 and a 2027 YMPE of $76,700. Labelled illustration of that earnings test only: two and a half times those printed amounts is $186,500 for 2026 and $191,750 for 2027. It is not a minimum salary for opening an IPP. A connected person is a specified individual without crossing that earnings line.</p>

    <h2 id="limits">What limits does the CRA print for 2026 and 2027?</h2>
    <p>The ceilings are on one table, and they are not the contribution. The <a href="${LIMITS}">MP, DB, RRSP, DPSP, ALDA, TFSA, YMPE and YAMPE table</a> prints these amounts for the year in the row.</p>
    <div class="table-wrapper">
        <table>
            <caption>CRA limits table, 2026 and 2027 rows</caption>
            <thead>
                <tr><th>Year</th><th>Money purchase limit</th><th>Defined benefit limit</th><th>RRSP dollar limit</th><th>YMPE</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>2026</td>
                    <td><a href="${LIMITS}">$35,390</a></td>
                    <td><a href="${LIMITS}">$3,932.22</a></td>
                    <td><a href="${LIMITS}">$33,810</a></td>
                    <td><a href="${LIMITS}">$74,600</a></td>
                </tr>
                <tr>
                    <td>2027</td>
                    <td><a href="${LIMITS}">$36,390</a></td>
                    <td><a href="${LIMITS}">$4,043.33</a></td>
                    <td><a href="${LIMITS}">$35,390</a></td>
                    <td><a href="${LIMITS}">$76,700</a></td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>The defined benefit limit is the cap on the lifetime retirement benefit credited for a year of pensionable service. The money purchase limit is the cap that applies to a defined-contribution provision. The RRSP dollar limit is the cap on the RRSP deduction-limit formula for that year. The 2027 RRSP dollar limit of $35,390 happens to equal the 2026 money purchase limit. They are different rows and different roles. The 2028 row on the same table shows a dash for the money purchase limit and describes the defined benefit limit as one-ninth of the money purchase limit, so a 2028 dollar defined benefit limit is not printed there. This page does not invent one.</p>
    <p>Nine times the 2026 defined benefit limit is not the same cents as the 2026 money purchase limit, because the table prints the defined benefit limit to the cent. Nine times $3,932.22 is $35,389.98, which is two cents under the printed money purchase limit of $35,390. That two-cent gap is arithmetic on the printed cent. It is not a second official limit.</p>

    <h2 id="room">How does an IPP change RRSP room?</h2>
    <p>It creates a pension adjustment, and the pension adjustment reduces the RRSP deduction limit for the following year. <a href="${T4099}">Guide T4099</a> says the pension adjustment reflects the benefits a member accumulates in the year, and that it affects how much the member can deduct for RRSP contributions for the next year. For a connected person who joins in a year, the guide says RRSP room may be reduced in the current year. The subtraction on the return, and the pension adjustment reversal, are <a href="/blog/pension-adjustment-canada/">pension adjustment</a>. This page does not rebuild that return.</p>
    <p><a href="${T4084}">Guide T4084</a> gives the defined-benefit pension credit as nine times the benefit earned, minus $600. The guide says the $600 offset, in place since 1997, is there so that defined-benefit members will in most cases have at least $600 of RRSP room for the following year. The benefit earned is the part of the pension that accrued during the year. A plan formula can accrue less than the defined benefit limit. It cannot, under the registration rules the guide describes, promise more than the Regulations allow. Using the printed limit as if it were the benefit earned is an illustration of the ceiling, not a statement that every IPP accrues the ceiling.</p>
    <div class="example-box">
        <p class="did-you-know" data-info-gain>Labelled illustration, not a contribution and not anyone's RRSP room. <a href="${T4084}">Guide T4084</a> computes the defined-benefit pension credit as nine times the benefit earned, minus $600. If the benefit earned for 2026 were the <a href="${LIMITS}">defined benefit limit of $3,932.22</a>, nine times that limit is $35,389.98 and the credit is $34,789.98. The same table's 2026 money purchase limit is $35,390 and its 2026 RRSP dollar limit is $33,810. The credit at the ceiling sits above that RRSP dollar limit. The corporation's actual contribution is whatever an actuary recommends and the CRA approves. That dollar is not on these pages.</p>
    </div>
    <p>A money-purchase provision, if the plan has one, reports a different credit: the contributions, within the money purchase limit. <a href="${N21}">The March 2021 conditions newsletter</a> describes designs that accrue past service as a defined benefit and current service as money purchase, then let the member convert. The CRA treats that pattern as a way around the designated-plan funding restrictions and imposes a deeming condition. The newsletter does not replace the pension-credit formula, and it does not print a sample contribution.</p>

    <h2 id="compare">How does an IPP compare with an RRSP and with dividends?</h2>
    <p>The three are different legal objects. An RRSP is the individual's plan, capped by the deduction limit. An IPP is the company's registered pension plan, capped by the defined benefit rules and by what the actuary and the CRA will accept as a contribution. A dividend is a distribution of after-tax corporate earnings. It is not a contribution to a registered plan, so it does not create a pension adjustment. None of the three is automatically the larger retirement asset. The pages read for this article do not print a salary at which the IPP contribution exceeds the RRSP dollar limit, because that contribution is not a fixed fraction of salary on those pages.</p>
    <div class="table-wrapper">
        <table>
            <caption>Rules compared: RRSP, IPP, and dividends with no pension</caption>
            <thead>
                <tr><th>Question</th><th>RRSP</th><th>IPP</th><th>Dividends, no registered pension</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>What is it?</td>
                    <td>The individual's registered retirement savings plan.</td>
                    <td>A defined-benefit RPP. <a href="${T4099}">Guide T4099</a> requires fewer than four members and a member related to a participating employer, or a designated plan caught by the avoidance branch.</td>
                    <td>A payment of corporate earnings to a shareholder. Not a pension and not an RRSP contribution.</td>
                </tr>
                <tr>
                    <td>What ceiling is printed?</td>
                    <td>The <a href="${LIMITS}">RRSP dollar limit</a> for the year: $33,810 for 2026 and $35,390 for 2027. Earned-income room can be lower.</td>
                    <td>The <a href="${LIMITS}">defined benefit limit</a> per year of service: $3,932.22 for 2026 and $4,043.33 for 2027. Employer money still needs an actuarial recommendation the CRA accepts.</td>
                    <td>No pension credit and no RRSP dollar limit applies to the dividend itself. Tax on the dividend is a separate return.</td>
                </tr>
                <tr>
                    <td>What happens to next year's RRSP room?</td>
                    <td>The RRSP contribution uses room. It does not itself create the pension adjustment <a href="${T4084}">Guide T4084</a> describes for a defined benefit.</td>
                    <td>The pension credit, nine times the benefit earned minus $600, is a pension adjustment. It reduces next year's room. Connected persons can see a current-year effect, on <a href="${T4099}">Guide T4099</a>.</td>
                    <td>A dividend does not create that pension credit. Room is unchanged by the dividend.</td>
                </tr>
                <tr>
                    <td>Who puts the money in?</td>
                    <td>The individual, or a spouse under a spousal plan, within room.</td>
                    <td>The employer contribution to a defined benefit provision needs written CRA approval. <a href="${T4099}">Guide T4099</a> says an actuarial valuation report goes to the CRA at least every four years, and a pension standards law can require one sooner.</td>
                    <td>The corporation declares the dividend. There is no actuarial report for the dividend.</td>
                </tr>
                <tr>
                    <td>What must be paid out later?</td>
                    <td>After conversion, RRIF minimums. Those factors are <a href="/blog/rrif-minimum-withdrawal/">the RRIF table</a>, not this page.</td>
                    <td>After the year the person turns 71, <a href="${REG}">section 8503</a> sets the amount that keeps the plan from becoming revocable. Locked-in pension money follows pension standards legislation. <a href="/blog/lira-unlocking-by-province/">LIRA unlocking</a> is the provincial map for money that has already left a plan.</td>
                    <td>No IPP minimum and no RRIF minimum. The cash is not locked in by those rules.</td>
                </tr>
                <tr>
                    <td>Can past years be credited?</td>
                    <td>Unused RRSP room carries forward. That is not past service in a pension.</td>
                    <td>Past service in a defined benefit provision can create a past service pension adjustment. <a href="${T4104}">Guide T4104</a> is the calculation guide. The employer cost of that past service is actuarial. It is not printed as a flat fee.</td>
                    <td>A dividend does not buy years of pensionable service.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>Read the middle column as a pension promise with a regulator, an actuary, and a pension adjustment. Read the left column as individual room. Read the right column as money that stays flexible and stays taxable when it is paid. A household can use more than one column. The pension adjustment is what stops the defined-benefit column and the RRSP column from both sheltering a full ceiling in the same year.</p>

    <h2 id="minimum">What minimum must an IPP pay?</h2>
    <p>The regulation, not a brochure, sets the amount that keeps the registration from becoming revocable. <a href="${REG}">Section 8503</a> of the Income Tax Regulations, current to November 12, 2026 and last amended on November 4, 2026, says an IPP becomes a revocable plan at the end of a year if three things are all true. A person who is a member, or a beneficiary who was the spouse or common-law partner at the member's death, is receiving retirement benefits under the plan. That person turned 71 before the year. The plan has not paid, in the year, an amount equal to the greater of the retirement benefits payable to the person for the year and the lesser of the IPP minimum amount and the actuarial surplus at the beginning of the year.</p>
    <p><a href="${T4099}">Guide T4099</a> shortens that test. It says an IPP must pay an annual amount, after the year the member turns 71, equal to the retirement benefits under the plan terms or the IPP minimum amount, whichever is greater. <a href="${N14}">The IPP minimum newsletter</a> uses the same shorter sentence and says the plan terms must follow that section beginning in 2012. The regulation's "lesser of" the IPP minimum amount and the actuarial surplus is in the statute text and is not restated in those two shorter sentences. This page uses the regulation as the test and the guide as the CRA's plain-language version of the greater-of comparison.</p>
    <p>The IPP minimum amount itself, as <a href="${N14}">the IPP minimum newsletter</a> describes the definition in section 8500, multiplies the fair market value of the plan assets at the start of the year by a prescribed factor that depends on the member's age. If there is more than one member, the fair market value is pro-rated. The newsletter says the factor rules are similar to registered retirement income fund minimums. It does not print the factor table. Guide T4099 does not print it either. A factor is not published on the pages this article relies on, so this article does not borrow a RRIF percentage and call it the IPP factor. <a href="/blog/rrif-minimum-withdrawal/">RRIF minimums</a> are a different account.</p>
    <p>The newsletter also says a full actuarial valuation report is not required at the start of every year just to do this arithmetic, if a roll-forward from the last report is acceptable and nothing such as a termination, retirement, or death requires a new report. It says a conflict with pension standards legislation is possible, and that a regulator may refuse plan text that contains the minimum. Failure to follow the minimum-payment subsection makes the plan revocable, and the Minister may then give notice of an intent to revoke the registration under section 147.1 of the Act. If the plan cannot pay the minimum because a pension regulator's rules block it, the newsletter says the administrator should tell the Registered Plans Directorate, which handles those cases one plan at a time. A minimum that would be more than the plan's actuarial surplus is the newsletter's example of a conflict it will consider. That is a conversation with the regulator. It is not a number a website can fill in.</p>

    <h2 id="setup">What do past service, a valuation, and registration involve?</h2>
    <p>Registration is an application, not a product you buy off a shelf. <a href="${T4099}">Guide T4099</a> says the administrator applies on Form T510, Application to Register a Pension Plan, and files actuarial valuation reports when a defined benefit provision needs them. The Act, the guide says, requires that report at least every four years. The Pension Benefits Standards Act, 1985, or a similar provincial law, may require one more often. Employer contributions to the defined benefit provision need the CRA's written approval before they are deductible. The guide does not print a registration fee, an actuarial fee, or a typical contribution. Those amounts are not published on the pages read for this article.</p>
    <p>The plan text also has to satisfy the pension standards statute that applies: federal, or the province whose law governs the plan. <a href="${T4099}">Guide T4099</a> says the plan as registered includes terms that are not written in the plan documents but are considered terms of the plan under the Pension Benefits Standards Act, 1985, or a similar provincial law. <a href="${N14}">The IPP minimum newsletter</a> is explicit that a provincial or federal pension regulator can refuse wording the tax rules want. Two regulators can both have a say. This page does not rank provinces and does not quote a provincial fee schedule.</p>
    <p>Past service is the part that looks attractive in sales material and expensive in the Regulations. <a href="${T4099}">Guide T4099</a> says a past service pension adjustment is the total of new pension credits when benefits are improved retroactively or when past service is credited in a defined benefit provision. <a href="${T4104}">Guide T4104</a> is the CRA guide for calculating and reporting that adjustment. Crediting years of service can use RRSP room the member already has, through that past service pension adjustment, and it can require an employer contribution to fund the promised pension. The contribution is the actuary's number for that member's age, salary history, and the plan formula. Substituting the defined benefit limit times a count of years would invent a contribution. This page does not do that.</p>
    <p>The administrator's other jobs, on <a href="${T4099}">Guide T4099</a>, include keeping the plan administered as registered, applying for past service pension adjustment certifications, and telling participating employers what they need in order to report pension adjustments. Lifetime retirement benefits, the guide says, usually have to start by the end of the year the member turns 71 and be paid at least once a year. That start-by-71 rule for lifetime retirement benefits is broader than the IPP minimum amount. The IPP minimum is an extra annual amount once benefits are already in pay and the person turned 71 before the year.</p>

    <h2 id="when">When do these rules favour an IPP over an RRSP?</h2>
    <p>They favour the IPP when the owner wants a defined lifetime pension, the corporation can fund an actuarial contribution the CRA will approve, and the household accepts a pension adjustment, a locked-in promise, and the minimum-payment test after 71. The defined benefit limit is a pension accrual per year of service. It is not a deposit cap equal to the RRSP dollar limit. For a member whose benefit earned is near that limit, the pension credit in the labelled illustration is $34,789.98 for one year at the 2026 ceiling, against an RRSP dollar limit of $33,810. The sheltering comparison that matters is still the contribution the actuary can certify, which is not that credit. The credit is the RRSP-room cost of the accrual. The contribution is the cash the company pays to fund the promise. Both have to be acceptable before anyone can say the IPP "beats" the RRSP in dollars.</p>
    <p>They favour the RRSP, or favour dividends with no pension, when the owner wants the money accessible, does not want an actuary and two regulators, or still wants RRSP room for a spouse or for a year of low corporate profit. A dividend does not create the $600-offset pension credit. It also does not create a lifetime pension, creditor protection under pension standards legislation, or a past-service purchase. <a href="/blog/rrsp-deduction-limit-explained/">How the RRSP deduction limit is built</a> remains the individual-side ceiling. <a href="/blog/lif-withdrawal-limits-canada/">LIF withdrawal limits</a> matter only after locked-in money is paying out under pension standards rules, which is a later decision than whether to register an IPP.</p>
    <p>No CRA page read for this article prints a break-even age, a break-even salary, or a typical IPP contribution as a percentage of pay. Anyone who offers those figures is using an actuarial model this article does not have. The decision that can be made from the published rules is whether the household wants a defined-benefit promise with a pension adjustment and a minimum payment, or individual RRSP room and unrestricted corporate distributions.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is an IPP a kind of RRSP?</h3>
    <p>No. <a href="${T4099}">Guide T4099</a> treats it as a registered pension plan with a defined benefit provision. An RRSP is a separate plan. The link between them is the pension adjustment, which reduces RRSP room because the pension already accrued a benefit.</p>
    <h3>Does the CRA publish how much a corporation can contribute?</h3>
    <p>Not as a single dollar amount. Employer contributions to a defined benefit provision need written approval, backed by an actuarial valuation report at least every four years, on <a href="${T4099}">Guide T4099</a>. The defined benefit limit caps the pension credited for a year of service. It is not the contribution.</p>
    <h3>Can a one-person corporation open one?</h3>
    <p>The membership test is fewer than four members, with at least one related to a participating employer, or the designated-plan avoidance branch. A single member can fit inside "fewer than four." The related-person test still has to be met, and the guide does not say that 10% share ownership replaces it. The connected-person test, including the 10% share rule, is what makes a member a specified individual for designated-plan status.</p>
    <h3>Does the plan force a RRIF-style minimum?</h3>
    <p>Not on the RRIF factors. After the year the person turns 71, <a href="${REG}">section 8503</a> requires a payment equal to the greater of the retirement benefits payable for the year and the lesser of the IPP minimum amount and the actuarial surplus, or the plan becomes revocable. The age factor in the IPP minimum amount is not printed on <a href="${N14}">the IPP minimum newsletter</a>.</p>
    <h3>Will past service wipe out my RRSP room?</h3>
    <p>It can. <a href="${T4099}">Guide T4099</a> says a past service pension adjustment is the new pension credits from retroactive improvements or from granting past service. <a href="${T4104}">Guide T4104</a> is the reporting guide. The room effect is that adjustment, not a percentage guessed from the defined benefit limit.</p>
    <h3>Where does this sit next to a commuted value?</h3>
    <p>A commuted value is the lump sum a defined-benefit plan may pay instead of the pension when membership ends. That choice is <a href="/blog/commuted-value-pension-canada/">commuted value</a>. An IPP is a plan you register while the employment continues. Taking a lump sum later is a separate decision, under the plan text and the pension standards law, and this page does not quote a commuted-value interest rate.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${LIMITS}">Canada Revenue Agency: MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE</a>, reviewed December 13, 2026</li>
        <li><a href="${T4099}">Canada Revenue Agency: Guide T4099, Registered Pension Plans</a>, reviewed December 13, 2026</li>
        <li><a href="${T4084}">Canada Revenue Agency: Guide T4084, Pension Adjustment Guide</a>, reviewed December 13, 2026</li>
        <li><a href="${T4104}">Canada Revenue Agency: Guide T4104, Past Service Pension Adjustment Guide</a>, reviewed December 13, 2026</li>
        <li><a href="${REG}">Justice Laws: Income Tax Regulations, section 8503, including subsection 8503(26)</a>, reviewed December 13, 2026. Regulations current to November 12, 2026, last amended November 4, 2026.</li>
        <li><a href="${N14}">Canada Revenue Agency: Newsletter 14-2, IPP minimum amount</a>, reviewed December 13, 2026</li>
        <li><a href="${N21}">Canada Revenue Agency: Newsletter 21-1, additional conditions for IPPs and designated plans</a>, reviewed December 13, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/pension-adjustment-canada/">Pension adjustment: how a workplace pension cuts RRSP room</a></li>
        <li><a href="/blog/db-vs-dc-pensions-canada/">Defined benefit versus defined contribution</a></li>
        <li><a href="/blog/commuted-value-pension-canada/">Commuted value: the lump sum instead of the pension</a></li>
        <li><a href="/blog/rrsp-deduction-limit-explained/">How the RRSP deduction limit is calculated</a></li>
        <li><a href="/blog/rrif-minimum-withdrawal/">RRIF minimum withdrawals</a></li>
        <li><a href="/blog/lira-unlocking-by-province/">LIRA unlocking by province</a></li>
        <li><a href="/blog/lif-withdrawal-limits-canada/">LIF withdrawal limits</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A pension promise is one piece of the drawdown, not the whole plan.</strong></p>
        <p>The Canadian Retirement Guide covers CPP and OAS timing, the RRSP-to-RRIF conversion, and the order to draw accounts. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">See the Retirement Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/pension-adjustment-canada/">Pension adjustment: how a workplace pension cuts RRSP room</a> &middot; <a href="/blog/db-vs-dc-pensions-canada/">Defined benefit versus defined contribution</a> &middot; <a href="/blog/commuted-value-pension-canada/">Commuted value</a> &middot; <a href="/blog/rrsp-deduction-limit-explained/">RRSP deduction limit</a> &middot; <a href="/blog/lif-withdrawal-limits-canada/">LIF withdrawal limits</a></p>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const individualPensionPlanCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'pensions-lira',
  slug: 'individual-pension-plan-canada',
  title: 'Individual Pension Plans in Canada: When an IPP Beats an RRSP',
  excerpt:
    'An individual pension plan is a defined-benefit pension for a connected owner. The CRA prints the pension cap, not the corporate contribution. The pension adjustment then cuts RRSP room.',
  content,
});
