import { batchFooter, batchPost } from './types';

const D = '2026-12-05';
const HUB = '/category/taxes/investment-tax/';
const LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25400-capital-gains-deduction.html';
const T4037 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4037/capital-gains.html';
const T4002 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4002/t4002-9.html';
const S1106 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-110.6.html';
const S38 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-38.html';
const AMT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/deductions-credits-expenses/line-41700-minimum-tax.html';
const FIN = 'https://www.canada.ca/en/department-finance/services/publications/federal-tax-expenditures/2026/part-6.html';

const disclaimer = `General education, not tax advice. The $1,250,000 exemption and the $625,000 deduction for the 2025 tax year, the phrase "under proposed changes," the 2024 table that prints $508,418 (50% of $1,016,813) before June 25 and $625,000 (50% of $1,250,000) after June 24, the residency test, and the instruction to file Form T657 and Form T936 are from the Canada Revenue Agency's line 25400 page and Guide T4037, read on December 5, 2026. Guide T4002, chapter 6, read the same day, states the same 2025 figures and says indexation resumes in 2026. A 2026 indexed dollar amount is not published on those pages. The $625,000 formula, the additional $116,582 for the year that includes June 25, 2024, the 24-month and more-than-50% tests, the cumulative net investment loss, and allowable business investment losses are from section 110.6 of the Income Tax Act, current to 2026-11-12 and last amended on 2026-06-18, read on December 5, 2026. The one-half inclusion is from section 38, current to the same date. The $177,882 minimum-tax screen is from the CRA's line 41700 page for the 2025 return, read on December 5, 2026. Finance Canada's 2026 tax-expenditure report says that as of December 31, 2025 the Budget 2024 increase had not been legislated and that Budget 2025 reconfirmed it. The share prices, the $800,000 gain, the $400,000 taxable capital gain, the $50,000 cumulative net investment loss, and the deductions in the illustration are an example sale, not a claim. Confirm a sale with the CRA or a tax professional.`;

const content = `<div class="container">

    <div class="hook">
        A lifetime exemption for capital gains exists in Canada, and it is narrow. <span class="highlight">It is a deduction on line 25400, and it applies to specific shares and to farm or fishing property, not to a typical stock portfolio.</span> This page, in the <a href="${HUB}">investment and capital gains tax</a> hub, is that deduction: the limit as it is printed today, the tests, and the forms.
    </div>

    <p>The lifetime capital gains exemption is a deduction on line 25400 against taxable capital gains from qualified small business corporation shares and qualified farm or fishing property. For the 2025 return, the CRA says that under proposed changes the exemption is $1,250,000 and the maximum deduction is $625,000. A 2026 indexed dollar is not published on the CRA pages this article uses.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The claim is a deduction against taxable capital gains, not a second, lower tax rate on every gain. Public shares, a cottage, and a typical rental do not qualify.</li>
            <li>The CRA's line 25400 page for the 2025 tax year says that, under proposed changes, the lifetime capital gains exemption is $1,250,000 and the maximum deduction is $625,000, which the page describes as 50% of $1,250,000. Guide T4002, chapter 6, says the same and says indexation resumes in 2026. Neither page prints a 2026 dollar amount.</li>
            <li>The consolidated Act, current to 2026-11-12, puts $625,000 in the formula that caps the deduction, and it adds up to $116,582 for the taxation year that includes June 25, 2024 on dispositions on or after that date. Finance Canada's 2026 tax-expenditure report says that as of December 31, 2025 the increase had not been legislated, and that Budget 2025 reconfirmed the measure.</li>
            <li>A qualified small business corporation share has to be a share of a small business corporation at the time of sale, held through a 24-month period by you or a related person, and backed by a more-than-50% active-business asset test during that period. The CRA describes a small business corporation as a Canadian-controlled private corporation with 90% or more of the fair market value of its assets in an active business carried on primarily in Canada, or in certain connected-company shares and debts.</li>
            <li>The deduction cannot exceed your cumulative gains limit or your annual gains limit. Cumulative net investment loss reduces the cumulative limit. Allowable business investment losses reduce the annual limit. The form is T657. If you have investment income or investment expenses from 1988 through 2025, you also file Form T936.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#limit">The limit, as printed</a></li>
            <li><a href="#who">Who can claim</a></li>
            <li><a href="#which">Which gains qualify</a></li>
            <li><a href="#qsbc">Qualified small business shares</a></li>
            <li><a href="#farm">Farm and fishing property</a></li>
            <li><a href="#cnil">CNIL and investment losses</a></li>
            <li><a href="#file">How to file</a></li>
            <li><a href="#example">An illustration claim</a></li>
            <li><a href="#check">Does the sale qualify</a></li>
            <li><a href="#amt">Minimum tax</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="limit">What is the lifetime capital gains exemption, and what is the limit?</h2>
    <p>It is a deduction you subtract in computing taxable income, against taxable capital gains from a short list of properties, up to a lifetime ceiling. The CRA's <a href="${LINE}">line 25400 page</a>, which is written for the 2025 tax year, says you may be eligible for the lifetime capital gains deduction, which it describes as half of the lifetime capital gains exemption. The same page says that under proposed changes, for 2025, the exemption is $1,250,000 for dispositions of qualifying property, and that the maximum deduction is $625,000, described as 50% of $1,250,000. <a href="${T4002}">Guide T4002, chapter 6</a>, uses the same two figures for 2025 and the same "under proposed changes" label, and it says indexation of the exemption will resume in 2026. The line 25400 page says the limit is indexed to inflation using the Consumer Price Index as reported by Statistics Canada. Neither of those CRA pages prints a dollar amount for 2026. On the pages read for this article, the 2026 indexed amount is not published.</p>
    <p>The line 25400 page also prints a table for 2015 through 2024. For 2024 after June 24 it prints $625,000, described as 50% of $1,250,000, for Period 2. For 2024 before June 25 it prints $508,418, described as 50% of $1,016,813, for Period 1. This article quotes that parenthetical as the page prints it and does not recompute it. <a href="${S1106}">Section 110.6</a> of the Income Tax Act, current to 2026-11-12 and last amended on 2026-06-18, opens the deduction formula with $625,000, minus amounts already deducted in earlier years, and then multiplied by a fraction that is 1 except in a taxation year that includes February 28, 2000 or October 17, 2000. The same section adds a further deduction of up to $116,582 for the taxation year that includes June 25, 2024, and only for a qualified share or qualified farm or fishing property disposed of on or after June 25, 2024. That additional amount is available only if you have already claimed the maximum the main subsections allow for the year. Adding the CRA's Period 1 figure of $508,418 to the Act's $116,582 produces $625,000, which is the figure in the formula and the figure the CRA prints for the later part of 2024.</p>
    <p><a href="${FIN}">Finance Canada's report on federal tax expenditures for 2026</a>, part 6, describes a lifetime limit of $1.25 million in 2025, indexed to inflation, and its history note says Budget 2024 announced the increase to $1.25 million of eligible capital gains for dispositions on or after June 25, 2024, with indexing resuming in 2026. The same note says that as of December 31, 2025 this change had not been legislated, and that Budget 2025 reconfirmed the measure. Read the CRA pages, the consolidated section, and that report together: the filing pages still say "under proposed changes," the consolidated section contains the $625,000 formula and the $116,582 addition, and the Department of Finance report records the increase as unlegislated at the end of 2025. This article does not treat a briefing note, or a figure that is not on these pages, as the number to enter on Form T657. The ordinary inclusion of a capital gain, one-half under <a href="${S38}">section 38</a>, is the <a href="/blog/capital-gains-tax-canada/">capital gains guide</a>. A loss on other property is the <a href="/blog/capital-loss-carryforward-canada/">net capital loss guide</a>.</p>

    <h2 id="who">Who can claim the deduction?</h2>
    <p>An individual, other than a trust, who was resident in Canada throughout the year and who has a taxable capital gain from property that qualified. The line 25400 page, for the 2025 tax year, says you generally have to be a resident of Canada throughout 2025, have an eligible capital gain, and still have deduction room. For this deduction the page also treats you as resident throughout 2025 if you were resident for at least part of 2025 and you were resident throughout 2024 or throughout 2026. Section 110.6 says the same structure without naming a calendar year: you are deemed resident throughout a particular year if you were resident at any time in that year and you were resident throughout the preceding year or throughout the following year. A person who leaves in 2025 after being resident throughout 2024 can still meet that test for 2025. The deemed sale on emigration is a different return, the <a href="/blog/departure-tax-canada/">departure tax guide</a>. Capital gains realized while you were a non-resident are not eligible unless you meet the residency test the CRA page explains.</p>
    <p>The Act lets you claim an amount up to the least of four ceilings, and the CRA page says you can claim any amount you want in the year up to the maximum you calculated. Claiming less than the maximum leaves room for a later year. The deduction is denied, under the Act, for a gain you knowingly or through gross negligence failed to report, or where you failed to file the return within one year after the filing-due date, if the Minister establishes the facts. That denial is in the section. It is separate from the ordinary late-filing penalty on the return.</p>

    <h2 id="which">Which gains qualify?</h2>
    <p>Taxable capital gains in the year from a disposition of qualified small business corporation shares, from a disposition of qualified farm or fishing property, from a reserve brought into income from an earlier disposition of either, and from a trust's allocation and designation of those gains, including a reserve the trust brings in. The line 25400 page lists those five. A reserve means the year of the original disposition still controls how much deduction is available, which is why the page sends some partnership and trust gains to a particular chart on Form T657 depending on whether the property was disposed of before June 25, 2024 or after June 24, 2024. A capital gain you elected to defer on an investment in a small business is not this deduction. Guide T4037 says deferred capital gains do not qualify, and it tells you not to put them on the qualified-share lines of Schedule 3.</p>
    <p>The property has to qualify at the time it is disposed of. A publicly traded share, a share of a foreign corporation, and a share that is not a share of a small business corporation fail the definition before any dollar of exemption is considered. A housing unit is the <a href="/blog/property-flipping-rule-canada/">flipping rule</a> or the <a href="/blog/principal-residence-exemption-canada/">principal residence exemption</a>, not this deduction. Whether the company should have existed in the first place is <a href="/blog/should-you-incorporate/">whether to incorporate</a>. How money comes out as salary or dividends before a sale is <a href="/blog/salary-vs-dividends-incorporated-canada/">salary versus dividends</a>.</p>

    <h2 id="qsbc">When is a share a qualified small business corporation share?</h2>
    <p>When three conditions on the CRA's list in <a href="${T4037}">Guide T4037</a> are all met, which track the definition in section 110.6. At the time of sale it was a share of the capital stock of a small business corporation, and it was owned by you, your spouse or common-law partner, or a partnership of which you were a member. Throughout the 24 months immediately before the disposition, no one owned the share other than you, a partnership of which you were a member, or a person related to you. Throughout that part of those 24 months while the share was owned by you, by that partnership, or by a person related to you, it was a share of a Canadian-controlled private corporation, and more than 50% of the fair market value of the corporation's assets was attributable to assets used mainly in an active business carried on primarily in Canada by that corporation or by a related corporation, to certain shares or debts of connected corporations, or to a combination of those two. The Act states the connected-corporation branch with its own 24-month and more-than-50% conditions. Guide T4037 states the holding period and the more-than-50% asset test in the same terms.</p>
    <p>A small business corporation, in Guide T4037, is a Canadian-controlled private corporation in which all or most, which the guide puts at 90% or more, of the fair market value of its assets is used mainly in an active business carried on primarily in Canada by the corporation or by a related corporation, or is shares or debts of connected corporations that were small business corporations, or is a combination of those assets. That 90% test is the test at the time of sale. The more-than-50% test is the test through the 24 months. A company that is full of cash or of investments on the day of sale can fail the 90% test even after years of active business. A company that was passive for part of the 24 months can fail the 50% test even if it is active on the day you sign.</p>
    <p>Shares issued after June 13, 1988 have an extra holding trap, which Guide T4037 states directly. The CRA considers that, immediately before those shares were issued, an unrelated person owned them. To meet the 24-month holding period, the shares then have to be owned only by you, by a partnership of which you are a member, or by a person related to you for a 24-month period that begins after the shares were issued and that ends when you sell. The guide says that rule does not apply to shares issued as payment for other shares, to a stock dividend for dispositions of shares after June 17, 1987, or to shares issued for a property that you, your partnership, or a related person disposed of to the corporation, where that property was all or most, 90% or more, of the assets used in an active business, or a partnership interest where 90% or more of the partnership's assets were used in an active business. A brand-new freeze or a brand-new subscription can start the 24-month clock on the day the shares are issued. Selling eleven months later fails the holding period even when the business underneath is old.</p>

    <h2 id="farm">What is qualified farm or fishing property?</h2>
    <p>Certain property you or your spouse or common-law partner owns, and certain property owned by a family farm or fishing partnership in which one of you holds an interest. Guide T4037 lists a share of the capital stock of a family farm or fishing corporation, an interest in a family farm or fishing partnership, real property such as land, buildings, and fishing vessels, and property in capital cost allowance Class 14.1 such as milk and egg quotas or fishing licences. The Act's definition of a share of a family farm or fishing corporation requires a 24-month period in which more than 50% of the fair market value of the property was attributable to property used principally in a farming or fishing business in Canada in which the individual or a listed family member was actively engaged on a regular and continuous basis, or to shares, debts, or partnership interests that themselves rest on that property, and it requires that at the time of the disposition all or substantially all of the fair market value be attributable to that property.</p>
    <p>Land and buildings have a use test on top of ownership. For property last acquired after June 17, 1987, section 110.6 requires ownership throughout at least 24 months by the individual or a listed family member, partnership, or personal trust, and then one of two use tests. In at least two years while that ownership lasted, a person's gross revenue from the farming or fishing business exceeded that person's income from all other sources, and the property was used principally in a farming or fishing business in Canada in which the individual was actively engaged on a regular and continuous basis. Or, throughout a period of at least 24 months, the property was used by a family farm or fishing corporation or partnership in a farming or fishing business in Canada in which the individual was actively engaged on a regular and continuous basis. Property last acquired before June 18, 1987, or after that date under a written agreement made before it, uses the older pattern in the section, including use in the year of disposition or in at least five of the years the property was owned. Guide T4002 adds that where you farm and fish in combination, property used mainly in that combination can still be eligible. The guides T4002 points to, RC4060 and RC4408, are the place for the program detail. This page does not restate AgriStability.</p>

    <h2 id="cnil">How do CNIL and an allowable business investment loss reduce the claim?</h2>
    <p>They reduce the ceilings the deduction cannot exceed, which are the cumulative gains limit and the annual gains limit. Section 110.6 defines the annual gains limit as A minus B. A is the lesser of your net taxable capital gains for the year and the taxable capital gains from qualified farm or fishing property and qualified small business corporation shares. B includes allowable business investment losses for the year. An allowable business investment loss in the same year therefore reduces the annual ceiling dollar for dollar against the taxable capital gain the definition uses. The cumulative gains limit is the sum of those A amounts for the year and for preceding years ending after 1984, minus the B amounts for those years, minus deductions already taken under the section, minus your cumulative net investment loss at the end of the year. Cumulative net investment loss is the amount by which investment expenses for the year and for preceding years ending after 1987 exceed investment income for those years. Interest, carrying charges, and other investment expenses that have outrun investment income over that stretch reduce the room, even when the share itself qualifies.</p>
    <p>The line 25400 page says that if you have investment income or investment expenses in any years from 1988 to 2025, you complete Form T936, Calculation of Cumulative Net Investment Loss, to December 31, 2025, and you complete Form T657 either way. The deduction you claim on a qualified share is then the least of the formula amount, the cumulative gains limit after any farm or fishing claim, the annual gains limit after that claim, and the taxable capital gain from the qualified shares themselves. A large cumulative net investment loss can leave a qualified gain only partly sheltered. An allowable business investment loss can do the same through the annual limit. <a href="${S38}">Section 38</a> makes an allowable business investment loss one-half of the business investment loss, the same one-half fraction it uses for a taxable capital gain.</p>

    <h2 id="file">How do you calculate and file the deduction?</h2>
    <p>Complete Form T657, then claim the result, up to the maximum allowable, on line 25400. The line 25400 page is explicit about that order. Report the disposition of qualified small business corporation shares on Schedule 3, which Guide T4037 puts on line 10700 for the gain, and report qualified farm or fishing property on the farm or fishing line of that schedule, which the guide puts on line 11000. A loss on a sale of qualified shares to a person you do not deal with at arm's length is not reported as an ordinary capital loss on that line. The guide points that loss to the allowable business investment loss rules. A reserve you included this year from an earlier qualified disposition uses the limit for the year of the original sale, which is why Form T657 has separate charts for dispositions before June 25, 2024 and after June 24, 2024 when a partnership or a trust straddles those dates. The page tells you which chart to use. Follow the form for the year you file rather than a chart from an older guide.</p>

    <h2 id="example">What does a claim look like on an illustration sale?</h2>
    <p>The deduction is the least of the lifetime room still in the formula, the cumulative gains limit, the annual gains limit, and the taxable capital gain from the qualifying property. The numbers below are an illustration sale in the 2025 tax year, not a corporation, not a valuation, and not a completed T657. The seller is an individual, resident in Canada throughout 2025, with no prior deduction under section 110.6, no other capital gain or capital loss, and no allowable business investment loss. The shares meet the qualified small business corporation tests. Outlays are zero. The one-half inclusion is the fraction in section 38. The $625,000 ceiling is the amount in the Act's formula for a year in which the fraction E is 1, which is this illustration year. The 2024 additional $116,582 is not in this illustration, because the sale is not in the taxation year that includes June 25, 2024.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration 2025 sale of qualified shares with a capital gain of $800,000, no cumulative net investment loss, produces a taxable capital gain of $400,000 and a deduction of $400,000, leaving $225,000 of deduction room, while a $50,000 cumulative net investment loss cuts the deduction to $350,000.</p>
    <div class="example-calculation">
        <p>Illustration assumptions, stated so the arithmetic can be checked. Proceeds of disposition $1,000,000. Adjusted cost base $200,000. Outlays zero. Capital gain $800,000, which is $1,000,000 minus $200,000. Taxable capital gain $400,000, which is one-half of $800,000. No 1994 election, no reserve, no trust allocation. Two rows differ only in the cumulative net investment loss. These dollars are an example.</p>
        <div class="table-wrapper">
            <table>
                <caption>Illustration: capital gains deduction on one sale of qualified shares. Example amounts, not a real company.</caption>
                <thead><tr><th>Ceiling</th><th>No cumulative net investment loss</th><th>Cumulative net investment loss of $50,000</th></tr></thead>
                <tbody>
                    <tr><td>Formula room. $625,000 minus prior deductions of zero.</td><td>$625,000</td><td>$625,000</td></tr>
                    <tr><td>Annual gains limit. Taxable capital gain of $400,000, minus allowable business investment losses of zero.</td><td>$400,000</td><td>$400,000</td></tr>
                    <tr><td>Cumulative gains limit. The same $400,000, minus the cumulative net investment loss.</td><td>$400,000</td><td>$350,000. That is $400,000 minus $50,000.</td></tr>
                    <tr><td>Taxable capital gain from the qualified shares.</td><td>$400,000</td><td>$400,000</td></tr>
                    <tr><td>Deduction, the least of the four ceilings.</td><td>$400,000</td><td>$350,000</td></tr>
                    <tr><td>Taxable capital gain left in income.</td><td>$0. The deduction equals the taxable capital gain.</td><td>$50,000. That is $400,000 minus $350,000.</td></tr>
                    <tr><td>Deduction room left in the $625,000 formula.</td><td>$225,000. That is $625,000 minus $400,000.</td><td>$275,000. That is $625,000 minus $350,000.</td></tr>
                </tbody>
            </table>
        </div>
        <p>At the one-half inclusion, the $225,000 of deduction room left in the first row corresponds to $450,000 of further capital gains, because $225,000 is one-half of $450,000. The $800,000 gain in the first row used $800,000 of a $1,250,000 exemption of gains, which is the CRA's description of the $625,000 deduction as 50% of $1,250,000. The second row shelters less of this year's taxable capital gain and leaves more of the formula unused. Form T936 is what would establish the $50,000 cumulative net investment loss. This illustration assumes that balance. It does not compute it from a list of expenses, and it does not compute alternative minimum tax.</p>
    </div>

    <h2 id="check">Does this sale qualify?</h2>
    <p>It qualifies when every row below is met for the property you actually sold. A single failed row keeps the gain on Schedule 3 as an ordinary capital gain. The rows restate Guide T4037 and section 110.6. They are a reading aid, not a determination.</p>
    <div class="table-wrapper">
        <table>
            <caption>Checklist for one disposition. Tests as Guide T4037 and section 110.6 state them.</caption>
            <thead><tr><th>Question</th><th>What has to be true</th></tr></thead>
            <tbody>
                <tr><td>What did you sell?</td><td>A share that can be a qualified small business corporation share, or qualified farm or fishing property. A public share, a foreign share, a cottage, or a rental you hold personally fails here.</td></tr>
                <tr><td>Were you resident?</td><td>Resident throughout the year, or resident for part of the year and throughout the year before or the year after, which is the test section 110.6 and the line 25400 page both use.</td></tr>
                <tr><td>Who owned the share for the 24 months before the sale?</td><td>Only you, a partnership of which you were a member, or a person related to you. Shares issued after June 13, 1988 may need that 24-month period to start after the issue date.</td></tr>
                <tr><td>What was the company during those 24 months?</td><td>A Canadian-controlled private corporation with more than 50% of the fair market value of its assets in an active business carried on primarily in Canada, or in the connected-company assets the definition allows.</td></tr>
                <tr><td>What was the company on the day of sale?</td><td>A small business corporation. Guide T4037 puts that at 90% or more of the fair market value of the assets in the active Canadian business, or in qualifying connected assets.</td></tr>
                <tr><td>If it is land, a building, or a quota, was it used in the farm or the fishery?</td><td>The 24-month ownership test and the gross-revenue test, or the 24-month use by the family corporation or partnership, in section 110.6. A rental of the same land to a stranger fails the use test.</td></tr>
                <tr><td>Is there room left?</td><td>The least of the formula, the cumulative gains limit, and the annual gains limit is still above zero after prior claims, cumulative net investment loss, and allowable business investment losses.</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="amt">How does alternative minimum tax interact with the deduction?</h2>
    <p>Claiming the capital gains deduction is one of the situations in which you may have to pay minimum tax. The CRA's <a href="${AMT}">line 41700 page</a> for the 2025 return says to add the amounts on its list B, which includes the capital gains deduction on line 25400, to the amount from line 19700 of Schedule 3 if you have an amount on line 12700. If that total is $177,882 or less, the page says you probably do not have to pay minimum tax. If it is more than $177,882, the page says you may have to pay it, and you complete Form T691 and enter the result on line 41700. The page also says you may have to complete Form 428 or Form T2203 for additional provincial or territorial minimum tax. This article does not restate the inclusion percentages inside Form T691. Those percentages are the <a href="/blog/amt-canada/">alternative minimum tax guide</a>. A deduction that removes a gain from regular taxable income can still leave an amount on Form T691. Do the form for the year you file.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can you claim the exemption on publicly traded shares?</h3>
    <p>No. Guide T4037 tells you not to report a sale of publicly traded shares, or shares of a foreign corporation, as a disposition of qualified small business corporation shares. Those gains stay on the ordinary lines of Schedule 3. The one-half inclusion still applies. The lifetime deduction does not.</p>
    <h3>What is the limit for a sale in 2025?</h3>
    <p>Under proposed changes, the CRA's line 25400 page and Guide T4002 put the lifetime capital gains exemption at $1,250,000 and the maximum deduction at $625,000 for qualifying dispositions. Section 110.6 prints $625,000 in the deduction formula. The pages read for this article do not print a 2026 indexed dollar. They say indexation resumes in 2026.</p>
    <h3>Does a spouse's claim use your room?</h3>
    <p>Each individual has their own deduction under section 110.6. A spouse or common-law partner who owns the share, and who meets the residency test and the asset tests, claims on their own return. Putting a spouse on the cap table does not by itself move your used room onto their return. The share still has to meet the 24-month holding test in that spouse's hands or in the hands of a related person.</p>
    <h3>Do you have to claim the whole amount?</h3>
    <p>No. The line 25400 page says you can claim any amount you want in the year, up to the maximum you calculated on Form T657. Claiming less leaves formula room for a later qualifying disposition.</p>
    <h3>What if investment expenses have exceeded investment income for years?</h3>
    <p>That excess is your cumulative net investment loss, and it reduces the cumulative gains limit. File Form T936 for years from 1988 through 2025 in which you had investment income or investment expenses. A qualifying share can still produce a taxable capital gain that the deduction does not fully absorb.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${LINE}">Canada Revenue Agency: Line 25400, Capital gains deduction</a>, tax year 2025, reviewed December 5, 2026</li>
        <li><a href="${T4037}">Canada Revenue Agency: Guide T4037, Capital Gains, 2025</a>, reviewed December 5, 2026</li>
        <li><a href="${T4002}">Canada Revenue Agency: Guide T4002, chapter 6, Capital gains</a>, reviewed December 5, 2026</li>
        <li><a href="${S1106}">Justice Laws: Income Tax Act, section 110.6</a>, current to 2026-11-12, last amended on 2026-06-18, reviewed December 5, 2026</li>
        <li><a href="${S38}">Justice Laws: Income Tax Act, section 38</a>, current to 2026-11-12, reviewed December 5, 2026</li>
        <li><a href="${AMT}">Canada Revenue Agency: Line 41700, Minimum tax</a>, 2025 return, reviewed December 5, 2026</li>
        <li><a href="${FIN}">Department of Finance Canada: Report on Federal Tax Expenditures, 2026, part 6, Lifetime Capital Gains Exemption</a>, reviewed December 5, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/capital-gains-tax-canada/">Capital gains tax in Canada</a></li>
        <li><a href="/blog/capital-loss-carryforward-canada/">Net capital losses</a></li>
        <li><a href="/blog/departure-tax-canada/">Departure tax</a></li>
        <li><a href="/blog/should-you-incorporate/">Should you incorporate</a></li>
        <li><a href="/blog/salary-vs-dividends-incorporated-canada/">Salary versus dividends</a></li>
        <li><a href="/blog/amt-canada/">Alternative minimum tax</a></li>
        <li><a href="/blog/principal-residence-exemption-canada/">Principal residence exemption</a></li>
        <li><a href="/blog/property-flipping-rule-canada/">Residential property flipping rule</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The exemption is a line on a return.</strong></p>
        <p>The tests, the adjusted cost base, and the other income on that return are the filing problem. The 2026 tax guide is that companion, $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/capital-gains-tax-canada/">Capital gains tax in Canada: the one-half inclusion</a> &middot; <a href="/blog/capital-loss-carryforward-canada/">Net capital losses: carry back, carry forward, and claim</a> &middot; <a href="/blog/departure-tax-canada/">Departure tax: the deemed sale when you leave Canada</a> &middot; <a href="/blog/should-you-incorporate/">Should you incorporate</a> &middot; <a href="/blog/amt-canada/">Alternative minimum tax after the 2024 changes</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const lifetimeCapitalGainsExemptionCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'investment-tax',
  slug: 'lifetime-capital-gains-exemption-canada',
  title: 'Lifetime Capital Gains Exemption: Limits, Shares and Farm Property',
  excerpt:
    'The lifetime capital gains exemption on qualified small business shares and farm or fishing property: the limit the CRA and the Act print, the 24-month tests, CNIL, and Form T657.',
  content,
});
