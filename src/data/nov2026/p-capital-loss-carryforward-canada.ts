import { batchFooter, batchPost } from './types';

const D = '2026-12-02';
const HUB = '/category/taxes/investment-tax/';
const LOSSES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/capital-losses-deductions.html';
const L25300 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25300-net-capital-losses-other-years.html';
const T1A = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1a.html';
const DEFS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/definitions-capital-gains.html';
const ABIL = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-21699-21700-business-investment-loss.html';
const R25 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html';
const R26 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const RALL = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/all-years.html';
const S38 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-38.html';
const S111 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-111.html';
const SCHED = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/completing-schedule-3.html';
const ACCT = 'https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services.html';

const disclaimer = `General education, not tax advice. The 2025 inclusion rate, the carryback on Form T1A, line 25300, the superficial-loss window, and the allowable business investment loss wording come from the Canada Revenue Agency's capital-losses page, its line 25300 page, its definitions page, its lines 21699 and 21700 page, and Form T1A, read on December 2, 2026. Federal rates for 2022, 2023, and 2024 come from the CRA all-years brackets page, the 2025 rates from the last-year page, and the 2026 rates from the current-year page, read the same day. Section 38 and section 111 of the Income Tax Act were read the same day; the Act is current to November 12, 2026. Dollar rows in the illustration tables use an example loss and example gains, not a real return. Provincial tax is not calculated. Confirm the claim with the CRA or a tax professional.`;

const content = `<div class="container">

    <div class="hook">
        A capital loss does not shrink a paycheque. <span class="highlight">It shrinks a capital gain, and only the allowable portion of it does that.</span> This page, in the <a href="${HUB}">investment and capital gains tax</a> hub, is how a net capital loss is carried back, carried forward, and claimed.
    </div>

    <p>A net capital loss is what remains after allowable capital losses have wiped out taxable capital gains for that year. On a 2025 tax year return the inclusion rate is one-half, so only half the loss is allowable. You apply a 2025 net capital loss to 2022, 2023, or 2024 on Form T1A, or you claim older losses on line 25300. It does not reduce salary.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Allowable capital losses cancel taxable capital gains in the same year first. What is left is part of that year's net capital loss.</li>
            <li>A 2025 net capital loss can be applied to taxable capital gains in 2022, 2023, or 2024 on Part 5 of Form T1A. You do not amend those earlier returns.</li>
            <li>Older unused net capital losses are claimed on line 25300, earliest year first. The balance is usually on the notice of assessment or reassessment.</li>
            <li>If the inclusion rate in the loss year differs from the year you claim it, the Income Tax Act restates the claim. The CRA points you to the capital gains worksheet rather than a single printed factor.</li>
            <li>In the year of death, and the year before it, section 111 rewrites the usual limit so unused net capital losses can reduce income other than capital gains, with a reduction for capital gains deductions already claimed.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#same-year">Same-year netting</a></li>
            <li><a href="#half">The one-half rate</a></li>
            <li><a href="#back">Carrying a loss back</a></li>
            <li><a href="#forward">Line 25300</a></li>
            <li><a href="#balance">Where the balance sits</a></li>
            <li><a href="#old-rates">Older inclusion rates</a></li>
            <li><a href="#death">Year of death</a></li>
            <li><a href="#superficial">Superficial losses</a></li>
            <li><a href="#abil">Business investment losses</a></li>
            <li><a href="#three-ways">One loss, three uses</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="same-year">What is left after a capital loss nets against gains in the same year?</h2>
    <p>Whatever allowable capital loss is still unused after it has cancelled that year's taxable capital gains. The CRA's <a href="${LOSSES}">capital losses page</a> says you apply an allowable capital loss against your taxable capital gain for that year first. Only the remainder becomes part of the net capital loss. That remainder reduces taxable capital gains in any of the three previous years, or in any future year. It is not a deduction against employment income, interest, or dividends.</p>
    <p>The same page's worked figures for 2025 make the order concrete. A taxable capital gain of $225, which is 50 percent of a $450 gain, is set against an allowable capital loss of $375, which is 50 percent of a $750 loss. The unapplied allowable loss is $150. That $150 cannot be deducted from other 2025 income. It becomes part of the 2025 net capital loss, and it is the amount that can move to another year. The inclusion rate the page states for 2025 is 50 percent.</p>
    <p>The capital losses page says special rules apply when you dispose of depreciable property or personal-use property, and it does not spell those rules out on that page. This guide does not restate them. Listed personal property, such as art, jewellery, rare books, stamps, and coins, is a separate pool: those losses only reduce listed-personal-property gains, and the carry is three years back and seven years forward, requested on Form T1A when you carry a 2025 loss back. A share or fund loss is not that pool. How a gain itself is computed, proceeds minus adjusted cost base minus selling costs, is the <a href="/blog/capital-gains-tax-canada/">capital gains guide</a>.</p>

    <h2 id="half">How does the one-half inclusion rate turn a capital loss into an allowable loss?</h2>
    <p>You multiply the capital loss by the inclusion rate for the year. For 2025 that rate is one-half. The CRA's <a href="${DEFS}">definitions page</a> says the inclusion rate is the fraction you multiply by a capital gain, a capital loss, or a business investment loss to arrive at the taxable capital gain, the allowable capital loss, or the allowable business investment loss, and that the rate for 2025 is generally one-half. <a href="${S38}">Section 38 of the Income Tax Act</a>, in the consolidation current to November 12, 2026, says an allowable capital loss is one-half of the capital loss from the disposition.</p>
    <p>The capital losses page prints the rate that applied when the net capital loss was incurred. Before May 23, 1985, and from after May 22, 1985 until the end of 1987, the table shows one-half. For 1988 and 1989 it shows two-thirds, printed as 66.6667 percent. From 1990 to 1999 it shows three-quarters, printed as 75 percent. For 2000 it tells you to use the inclusion rate from line 16 in Part 4 of that year's Schedule 3, or from the notice of assessment or latest reassessment for 2000. From 2001 to 2025 the table shows one-half, printed as 50 percent. A loss you are about to carry was already multiplied by the rate for its own year. You do not multiply it by one-half a second time when you claim it. If the inclusion rate in the loss year differs from the rate in the year you claim it, the later section is the adjustment: the Act's ratio of the two fractions, not a second one-half.</p>
    <p>Schedule 3 is where the year of the sale is added up. The CRA's <a href="${SCHED}">Schedule 3 page</a> says Part 5 of that schedule is where you determine the taxable capital gain or the net capital loss. If there is a taxable capital gain, the Schedule 3 page says to report it on line 12700. A net capital loss is carried back on Form T1A or claimed in a later year on line 25300. Crypto that is on capital account uses that same schedule. Whether a sale is capital or business is a facts test, and it is not re-argued here.</p>

    <h2 id="back">How do you carry a 2025 net capital loss back?</h2>
    <p>You apply it to taxable capital gains in 2022, 2023, or 2024, or to more than one of those years, by completing Part 5, Net capital loss for carryback, on Form T1A. The capital losses page says not to file an amended return for the year that receives the loss. <a href="${T1A}">Form T1A</a> is the request to apply a loss from the current year to any of the three previous years. The capital losses page is the page that names Part 5 for a net capital loss.</p>
    <p>The carryback reduces taxable income in the earlier year. It does not change net income for that year. The capital losses page says net income, which is what certain credits and benefits use, stays as it was. A carryback can also reduce a capital gains deduction you claimed in the earlier year or in a later year. If that deduction was claimed, read the note on the capital losses page before you pick the year. Choosing among 2022, 2023, and 2024 is allowed. The page says you can choose the year or years.</p>
    <p>Filing the request is not the same job as correcting a mistake on a return the CRA has already assessed. A wrong gain, a missing slip, or a number you now disagree with is a change request. That path is the <a href="/blog/change-tax-return-refile-t1-adj/">guide to changing a return</a>. Form T1A is the path when the loss is real, the earlier gain was real, and you want the loss applied backwards. The December trade date that makes a sale land in the right year is the <a href="/blog/tax-loss-harvesting-calendar-canada/">tax-loss harvesting calendar</a>, not this page.</p>

    <h2 id="forward">How do you claim a net capital loss from another year on line 25300?</h2>
    <p>You deduct it on line 25300 of the return for the year that has the taxable capital gain, up to that year's taxable capital gains. The CRA's <a href="${L25300}">line 25300 page</a>, written for the 2025 tax year, says you can claim net capital losses from previous years that you have not already claimed. A 2025 net capital loss that you want to send backward is the Form T1A path, not line 25300 of the 2025 return. Line 25300 is for losses of other years coming into 2025.</p>
    <p>The order is fixed. Apply earlier years before later years. The line 25300 page's example is a person with net capital losses from 1994 and 1996 who wants them against 2025 taxable capital gains: the 1994 loss is applied first, then the 1996 loss. Keep a separate balance for each loss year. The line 25300 page limits that deduction to the taxable capital gains of the year, apart from the pre-1986 amount against other income described below. Anything still unused stays available. There is no expiry on that forward carry. The capital losses summary chart says carry forward indefinitely, and the limit in the year of the claim is the taxable capital gains of that year.</p>
    <p>Applying the loss reduces taxable income. It does not reduce net income. The same sentence appears on the line 25300 page and on the capital losses page, because benefits and credits that look at net income do not get a second reduction from a capital-loss carryover. If a large gain in the claim year also raises alternative minimum tax, the loss carryover and the minimum-tax calculation are different lines. The minimum-tax rules are the <a href="/blog/amt-canada/">alternative minimum tax guide</a>.</p>

    <h2 id="balance">Where do you see the unused balance?</h2>
    <p>On the notice of assessment or the notice of reassessment. The line 25300 page says your available losses are usually shown there. The capital losses page says that completing Schedule 3 and attaching it to the 2025 return updates the net capital loss on the CRA's records so it is available later. Form T1A, the capital losses page says, also helps you see what remains to carry forward after a carryback.</p>
    <p>A signed-in CRA account is the agency's sign-in for My Account and the other individual services. The <a href="${ACCT}">CRA account sign-in page</a>, read on December 2, 2026, describes registration and multi-factor authentication. It does not print a loss balance, and this guide did not open a signed-in session, so it does not describe a particular screen. Use the notice. How to register and what the account is for is the <a href="/blog/cra-my-account-guide/">CRA My Account guide</a>. If the notice and your own worksheets disagree, the worksheets by year are what the line 25300 page tells you to keep, and a correction to an assessed return is the change-my-return path, not a new Schedule 3 for a year you already filed.</p>

    <h2 id="old-rates">What if the loss year used a different inclusion rate?</h2>
    <p>You adjust the net capital loss so that it matches the inclusion rate of the year you claim it in. The line 25300 page says to do that when the two years differ, and it points you to the charts on Form 1436, the capital gains worksheet, rather than printing a single factor on the line page. Use the chart for line 25300 that matches whether you have a pre-1986 capital-loss balance. The capital losses page says the same thing: the amount you can claim depends on the inclusion rate in effect when the loss and the gain were incurred.</p>
    <p><a href="${S111}">Section 111 of the Income Tax Act</a> is the formula behind that adjustment. Paragraph 111(1)(b) is the deduction for net capital losses of preceding years and of the three following years. Subsection 111(1.1) then limits what you may deduct. The part that restates an older loss is A times B divided by C. A is the net capital loss you are claiming for the loss year. B is the fraction section 38 would use for you in the year of the claim if you had a capital loss in that year. C is the fraction section 38 required in the loss year. When both fractions are one-half, B divided by C is one, and the claim is not resized. The consolidated Act read on December 2, 2026 does not replace the one-half fraction in section 38 with a two-thirds fraction.</p>
    <p>The CRA table is what supplies C for the older periods. A loss incurred from 1990 to 1999 has an inclusion rate of 75 percent on that table. A 2025 claim uses the one-half fraction in section 38. The worksheet is what you file. The arithmetic in the next paragraph is an illustration of that formula, not a filled-in Form 1436.</p>
    <div class="example-calculation">
        <p>Illustration only. Take an unapplied net capital loss of $6,000 from 1995, a year inside the CRA table's 75 percent period. Claim it in 2025, when section 38 uses one-half. The Act's factor is one-half divided by three-quarters, which is two-thirds. Two-thirds of $6,000 is $4,000. That $4,000 is the amount of this illustration loss that the formula would allow against 2025 taxable capital gains, before any other limit on the return. It is not the $2,000 figure in the pre-1986 rule below, and it is not a balance from a notice of assessment.</p>
    </div>
    <p>Losses from before May 23, 1985 have an extra rule that does reach other income, and it is narrow. After those old losses have been applied against taxable capital gains, the capital losses page says you may use the excess against other income, limited to the least of the excess, $2,000, and your pre-1986 capital loss balance for 2025. The balance starts from unapplied capital losses you had at any time before May 23, 1985, minus capital gains deductions claimed before 2025. This page does not recompute that balance. If your notice shows a pre-1986 balance, the worksheet chart for that balance is the one to use.</p>

    <h2 id="death">What changes for net capital losses in the year of death?</h2>
    <p>The carryover can reduce income other than capital gains, in the year of death and in the year before it. Subsection 111(2) of the Act is titled Year of death. For those two years it rewrites paragraph 111(1)(b) so the claim is the net capital losses of all years that have not already been used, rather than only the ordinary window. It also rewrites paragraph 111(1.1)(b). While a person is alive, that paragraph's extra amount against other income is the least of $2,000, the pre-1986 capital loss balance, and the portion of the claim that is not needed to absorb taxable capital gains. In the year of death and the immediately preceding year, the rewritten paragraph drops the $2,000 cap and the pre-1986 gate. The amount against other income is the net capital losses claimed, minus the portion the formula needs in order to offset taxable capital gains, and minus capital gains deductions under sections 110.6, 110.61, and 110.62, with a further adjustment when the year in question is the year of death.</p>
    <p>That is a statute rule, not a dollar this page can finish. The legal representative still reports the deemed dispositions and the gains on the final return. Which returns are required, and how a deemed sale at death is reported, is the <a href="/blog/final-tax-return-deceased-canada/">final-return guide</a>. A superficial loss is also turned off when the owner is treated as having sold because they died. That exception is on the capital losses page, and it is a different sentence from subsection 111(2).</p>

    <h2 id="superficial">When does a superficial loss stop the claim before any carryover exists?</h2>
    <p>When you, or a person affiliated with you, buy the same or identical property in the window that starts 30 calendar days before the sale and ends 30 calendar days after the sale, and you or that person still owns it, or still has a right to buy it, 30 calendar days after the sale. The capital losses page says a superficial loss cannot be deducted in the year. If you are the person who acquired the substituted property, you can usually add the denied loss to the adjusted cost base of that property, which changes the gain or loss on a later sale. The calendar, the settlement date, and the registered-account version are the <a href="/blog/tax-loss-harvesting-calendar-canada/">tax-loss harvesting calendar</a>.</p>
    <p>The page lists situations that are not superficial losses. Becoming or ceasing to be a resident, a change in use, the owner dying, an option expiring, and a shareholder appropriation on a wind-up are among them. Affiliated persons, on that page, include you and your spouse or common-law partner, and you and a corporation controlled by you or your spouse or common-law partner. The capital losses page says a superficial loss cannot be deducted in the year, so that denied loss is not a net capital loss from that sale to carry back or forward. Replacing the holding with something that is not identical property is an investing decision. Where a taxable account should hold the replacement is the <a href="/blog/tax-efficient-investing/">tax-efficient investing guide</a>.</p>

    <h2 id="abil">How is an allowable business investment loss different?</h2>
    <p>It can be deducted from other income, and the CRA does not treat it as an ordinary net capital loss in the year it arises. The <a href="${ABIL}">lines 21699 and 21700 page</a> says that if you had a business investment loss in 2025 you may be able to deduct a portion of it from income, and that the deductible portion is called the allowable business investment loss. The amount is the business investment loss multiplied by the capital gains inclusion rate for the year. You claim it on line 21700. For 2025 you also enter the gross business investment loss on line 21699. The capital losses page tells you to complete the line 21700 chart on the capital gains worksheet. The lines 21699 and 21700 page tells you to attach a note with the corporation's name, the shares or debt, the insolvency, bankruptcy, or wind-up date, the cost, the proceeds, and the loss.</p>
    <p>What you cannot use becomes a non-capital loss, not a net capital loss, and the ordinary non-capital carry does not apply to it. The capital losses page says an unused allowable business investment loss is carried back three years and forward 10 years. The unused part becomes a net capital loss in the eleventh year, and from then on it only reduces taxable capital gains. An allowable business investment loss you claim in 2025 also reduces the capital gains deduction you can claim in 2025 and later years. The tests for which shares and debts qualify are in Income Tax Folio S4-F8-C1, which the capital losses page cites. This page does not restate those tests.</p>

    <h2 id="three-ways">What does the same illustration loss do in the same year, carried back, and carried forward?</h2>
    <p>The federal tax it removes depends on which year's first-bracket rate the displaced taxable capital gain was sitting in. The loss in this table is an illustration, not a real sale. Provincial and territorial tax is not in the table. The rates are the federal rates on the CRA pages linked in the rows.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> one illustration capital loss of $20,000 in 2025, allowable half $10,000, removes $1,450 of federal tax if it offsets a same-year gain inside the 2025 first bracket, $1,500 if that $10,000 is carried back into a 2022, 2023, or 2024 first-bracket gain, and $1,400 if it is claimed in 2026 against a first-bracket taxable capital gain.</p>
    <div class="example-calculation">
        <div class="table-wrapper">
            <table>
                <caption>Illustration: the same $10,000 allowable loss used three ways. Not a real taxpayer. Other taxable income in the year the gain is removed is treated as zero, so the $10,000 sits inside the first federal bracket of that year.</caption>
                <thead><tr><th>Use of the illustration loss</th><th>What the rules do to it</th><th>Federal tax removed, first bracket only</th></tr></thead>
                <tbody>
                    <tr><td>Same year, 2025</td><td>An illustration capital gain of $20,000 in 2025 produces a taxable capital gain of $10,000 at the 50 percent inclusion rate. The allowable loss of $10,000 nets that taxable gain to zero.</td><td>$1,450. That is $10,000 times 14.5 percent. Without the loss, the $10,000 would have been taxed at the 2025 first-bracket rate.</td></tr>
                    <tr><td>Carried back on Form T1A</td><td>No 2025 gain, so the $10,000 is the net capital loss. Part 5 applies it to taxable capital gains in 2022, 2023, or 2024. The earlier return is not amended. Net income in the earlier year does not change.</td><td>$1,500. The first-bracket federal rate was 15 percent in each of 2022, 2023, and 2024, so $10,000 times 15 percent is the same in whichever of those years you choose, if the gain you remove sat in that year's first bracket.</td></tr>
                    <tr><td>Carried forward and claimed on a 2026 return</td><td>The $10,000 waits. On an illustration 2026 return it is claimed on line 25300 against a taxable capital gain of at least $10,000. Section 38, as consolidated to November 12, 2026, still uses one-half, so this illustration does not resize the loss.</td><td>$1,400. That is $10,000 times 14 percent, the 2026 first-bracket rate, if the taxable capital gain being removed sits in that bracket.</td></tr>
                </tbody>
            </table>
        </div>
    </div>
    <p>The brackets those rates belong to are on the CRA pages, and the illustration only works while the $10,000 of taxable capital gain being removed is inside the first bracket. For 2025 the <a href="${R25}">last-year rates page</a> taxes the portion of taxable income from $0 to $57,375 at 14.5 percent. Its footnote says the federal rate decreased from 15 percent to 14 percent on July 1, 2025, which is why the 2025 rate is 14.5 percent. For 2026 the <a href="${R26}">current-year rates page</a> taxes the portion from $0 to $58,523 at 14 percent. For 2022, 2023, and 2024 the <a href="${RALL}">all-years rates page</a> taxes the first portion at 15 percent, on taxable income from $0 to $50,197 in 2022, from $0 to $53,359 in 2023, and from $0 to $55,867 in 2024. A $10,000 slice of this illustration fits inside each of those ceilings. If your other taxable income already fills the first bracket, the federal tax this illustration removes is $10,000 times whatever higher rate that income was actually in. This table does not compute that case, and it does not compute provincial tax.</p>
    <p>Read the three results as a comparison of rates, not as a ranking of strategies. The carryback shows the largest federal number here only because 15 percent is larger than 14.5 percent and 14 percent. A later year in which the gain would have been taxed in a higher bracket can be worth more than $1,400. A carryback that reduces a capital gains deduction can be worth less than $1,500. The year-end list of other moves is the <a href="/blog/year-end-tax-checklist/">year-end tax checklist</a>. A loss on a house you lived in is not this table. Personal-use property losses are denied, and a principal residence is its own designation. That designation is the <a href="/blog/principal-residence-exemption-canada/">principal residence exemption guide</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can a net capital loss reduce employment income?</h3>
    <p>No, in an ordinary year. Allowable capital losses reduce taxable capital gains. The unused net capital loss reduces taxable capital gains in the three previous years or in a later year. The exception the capital losses page states for other income is the pre-1986 balance, capped at $2,000 after the gain has been absorbed. The year-of-death rewrite in section 111 is the other exception, and it is limited to the year of death and the year before it.</p>
    <h3>Do you amend the earlier return to carry a loss back?</h3>
    <p>No. The capital losses page says to complete Part 5 of Form T1A and not to file an amended return for the year you want the loss applied to. An amended return is for a mistake, which is a different request.</p>
    <h3>Does the carryback change income-tested benefits for the earlier year?</h3>
    <p>Not through net income. The capital losses page says a carryback reduces taxable income in the earlier year and does not change net income, which is the figure used for certain credits and benefits.</p>
    <h3>Which loss year do you use first?</h3>
    <p>The earliest. The line 25300 page says to apply net capital losses of earlier years before net capital losses of later years, and to keep a separate balance for each year.</p>
    <h3>Is a 2026 inclusion rate printed on the capital losses page?</h3>
    <p>No. That page's table runs from 2001 to 2025 at one-half. Section 38 of the Act, current to November 12, 2026, still states the allowable fraction as one-half. This page does not invent a 2026 rate beyond that statute text.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${LOSSES}">Canada Revenue Agency: Capital losses and deductions</a>, reviewed December 2, 2026</li>
        <li><a href="${L25300}">Canada Revenue Agency: Line 25300, net capital losses of other years</a>, reviewed December 2, 2026</li>
        <li><a href="${T1A}">Canada Revenue Agency: Form T1A, Request for Loss Carryback</a>, reviewed December 2, 2026</li>
        <li><a href="${DEFS}">Canada Revenue Agency: Definitions for capital gains</a>, reviewed December 2, 2026</li>
        <li><a href="${SCHED}">Canada Revenue Agency: Completing Schedule 3</a>, reviewed December 2, 2026</li>
        <li><a href="${ABIL}">Canada Revenue Agency: Lines 21699 and 21700, business investment loss</a>, reviewed December 2, 2026</li>
        <li><a href="${R25}">Canada Revenue Agency: 2025 federal income tax rates and brackets</a>, reviewed December 2, 2026</li>
        <li><a href="${R26}">Canada Revenue Agency: 2026 federal income tax rates and brackets</a>, reviewed December 2, 2026</li>
        <li><a href="${RALL}">Canada Revenue Agency: Federal tax rates and brackets for all years, including 2022, 2023, and 2024</a>, reviewed December 2, 2026</li>
        <li><a href="${ACCT}">Canada Revenue Agency: Sign in to your CRA account</a>, reviewed December 2, 2026</li>
        <li><a href="${S38}">Justice Laws: Income Tax Act, section 38</a>, current to 2026-11-12, reviewed December 2, 2026</li>
        <li><a href="${S111}">Justice Laws: Income Tax Act, section 111</a>, current to 2026-11-12, reviewed December 2, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/capital-gains-tax-canada/">Capital gains tax in Canada</a></li>
        <li><a href="/blog/tax-loss-harvesting-calendar-canada/">Tax-loss harvesting calendar</a></li>
        <li><a href="/blog/tax-efficient-investing/">Tax-efficient investing</a></li>
        <li><a href="/blog/principal-residence-exemption-canada/">Principal residence exemption</a></li>
        <li><a href="/blog/final-tax-return-deceased-canada/">Final return after a death</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The loss is a line. The return around it is the rest.</strong></p>
        <p>Brackets, the adjusted cost base, and the credits beside a gain are the filing problem. The 2026 tax guide is that companion, $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/departure-tax-canada/">Departure tax: the deemed sale when you leave Canada</a> &middot; <a href="/blog/lifetime-capital-gains-exemption-canada/">Lifetime capital gains exemption: limits, shares, and farm property</a> &middot; <a href="/blog/capital-gains-tax-canada/">Capital gains tax in Canada</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const capitalLossCarryforwardCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'investment-tax',
  slug: 'capital-loss-carryforward-canada',
  title: 'Net Capital Losses in Canada: Carry Back, Carry Forward and Claim',
  excerpt:
    'How a net capital loss in Canada nets against the same year, carries back three years on Form T1A, or is claimed later on line 25300, with the federal tax on one illustration loss.',
  content,
});
