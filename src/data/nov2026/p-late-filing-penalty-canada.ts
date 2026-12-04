import { batchFooter, batchPost } from './types';

const D = '2026-11-30';
const HUB = '/category/taxes/filing-cra/';
const PEN = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/interest-penalties/late-filing-penalty.html';
const DATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/important-dates-individuals/filing-dates-tax-return.html';
const FILE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/you-have-file-a-return.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates/2026-q4.html';
const RATES27 = 'https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates/2027-q1.html';
const RATEINDEX = 'https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates.html';
const S162 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-162.html';
const S161 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-161.html';

const disclaimer = `General education, not tax advice. The penalty percentages, the 2025 filing and payment dates, the fourth-quarter 2026 interest rate, and the first-quarter 2027 interest rate come from the Canada Revenue Agency pages and Income Tax Act sections cited below, read on November 30, 2026. Dollar amounts in the penalty table are illustrations on round example balances, not a bill. The prescribed rate changes every quarter. Confirm the rate in force on the day you pay.`;

const content = `<div class="container">

    <div class="hook">
        Filing a day late does not, by itself, tell you the penalty. <span class="highlight">For a 2025 return filed after the due date with tax still unpaid, the CRA's late-filing penalty is 5% of the balance owing plus 1% for each full month, up to 12 months.</span> This guide, in our <a href="${HUB}">filing and CRA hub</a>, shows the repeat version of that formula, the 2025 dates, and the interest rate the CRA has published for the quarter that includes today.
    </div>

    <p>If you file a 2025 return late and still owe tax, the penalty is 5% of the balance owing plus 1% a month, up to 12 months. The repeat penalty is 10% plus 2% a month, up to 20 months, if the CRA penalized you for 2022, 2023 or 2024 and sent a demand to file. Filing on time avoids it even when you cannot pay. Interest is charged separately.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The ordinary penalty uses only full months. A return that is late by less than a full month draws the 5% charge and none of the monthly 1%.</li>
            <li>The repeat penalty is not "a bit higher." On the CRA's 2025 page it is 10% plus 2% a month for up to 20 months, and only if you were penalized in 2022, 2023 or 2024 and the CRA sent a demand to file.</li>
            <li>A zero balance means a zero late-filing penalty. File anyway. Benefits and credits, including the Canada child benefit and the Canada workers benefit, depend on a return being on file.</li>
            <li>For the 2025 return, most people file and pay by April 30, 2026. Self-employed filers, and their spouses, may file by June 15, 2026, but a balance owing is still due April 30, 2026.</li>
            <li>From October 1, 2026 to December 31, 2026, the CRA's rate on overdue taxes is 7%. The first-quarter 2027 page keeps that overdue rate at 7% from January 1, 2027 to March 31, 2027. Interest is compounded daily starting the day after the payment due date.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#ordinary">The ordinary penalty</a></li>
            <li><a href="#repeat">The repeat penalty</a></li>
            <li><a href="#table">A worked illustration</a></li>
            <li><a href="#zero">When the penalty is zero</a></li>
            <li><a href="#dates">2025 due dates</a></li>
            <li><a href="#interest">Interest this quarter</a></li>
            <li><a href="#avoid">How to avoid it</a></li>
            <li><a href="#instalment">Instalments are different</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="ordinary">How is the ordinary late-filing penalty calculated?</h2>
    <p>Five percent of the balance, plus one percent of that same balance for every full month the return is late, stopping at 12 months. The CRA's <a href="${PEN}">Interest and penalties on late taxes</a> page states it for the 2025 return in those words: 5% of your 2025 balance owing, plus 1% of your 2025 balance owing for each full month late, up to 12 months. The page also says the charge applies if you file after the due date and owe tax.</p>
    <p><a href="${S162}">Subsection 162(1) of the Income Tax Act</a> is the section behind that sentence. It uses "tax payable under this Part that was unpaid when the return was required to be filed," not a loose "whatever the notice says you owe years later." The 5% and the 1% both apply to that unpaid amount. The monthly piece is the number of complete months from the required filing date to the day you actually file, and it cannot exceed 12. A partial month does not count as a complete month. Someone who files three weeks late owes the 5% piece only, if tax was unpaid on the filing-due date.</p>
    <p>That base is why paying and filing are different jobs. The penalty looks at what was still unpaid when the return was due. Money you pay after the filing deadline does not shrink a penalty that has already attached to the unpaid balance, though it does stop further interest on the tax you have now paid. The page's practical line is the one to remember: if you cannot pay by the due date, file on time anyway, so the late-filing penalty does not start.</p>

    <h2 id="repeat">When does the repeat penalty replace it?</h2>
    <p>Only when two things are both true. The CRA's 2025 page says the higher penalty is 10% of your 2025 balance owing, plus 2% of that balance for each full month late, up to 20 months, if you were penalized in 2022, 2023 or 2024 and you received a demand to file. A late return in one earlier year, with no demand and no penalty, does not flip the formula.</p>
    <p>Subsection 162(2) says the same percentages and the same 20-month cap, and it states the conditions in statutory form. The person failed to file as required, a demand for the return was sent under subsection 150(2), and a penalty under subsection 162(1) or 162(2) was payable for a return in any of the three preceding taxation years. For a 2025 return, those three preceding years are 2022, 2023 and 2024, which is why the CRA page names those years. The 2% runs for each complete month, not a fraction of a month, and it stops at 20 months. Twenty months at 2% is 40 percentage points, on top of the opening 10%. The cap is those 20 months.</p>
    <p>The page opens with a plain warning of the same test: if the CRA issued a demand to file and charged a late-filing penalty for 2022, 2023 or 2024, the 2025 penalty may be higher. Read your earlier notices before you assume the 5% version applies. A demand is a specific letter. A general reminder to file is not, by itself, the demand the section describes.</p>

    <h2 id="table">What do those percentages look like on an example balance?</h2>
    <p>They scale in a straight line, and the repeat column pulls away fast. The dollars below apply the CRA's own percentages to an illustration balance of $2,000. They are not a quote from a notice of assessment. "Full months late" means complete months after the filing due date, which is the unit both the webpage and section 162 use.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration: late-filing penalty on a $2,000 balance, first-time formula against the repeat formula</caption>
            <thead><tr><th>Illustration</th><th>Full months late</th><th>First-time penalty (5% + 1% a month, max 12)</th><th>Repeat penalty (10% + 2% a month, max 20)</th></tr></thead>
            <tbody>
                <tr><td>Illustration balance of $2,000</td><td>1</td><td>$120</td><td>$240</td></tr>
                <tr><td>Illustration balance of $2,000</td><td>6</td><td>$220</td><td>$440</td></tr>
                <tr><td>Illustration balance of $2,000</td><td>12</td><td>$340</td><td>$680</td></tr>
                <tr><td>Illustration balance of $2,000</td><td>20</td><td>$340</td><td>$1,000</td></tr>
            </tbody>
        </table>
    </div>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration table that applies the CRA's first-time formula (5% plus 1% a month, capped at 12 months) and repeat formula (10% plus 2% a month, capped at 20 months) to the same $2,000 example balance at 1, 6, 12 and 20 full months.</p>
    <p>The first-time column at 20 months stays at $340 because the monthly 1% cannot run past 12 months, so the 20-month row uses the 12-month result. The repeat column keeps going: at 20 full months the illustration is $1,000, which is half of the $2,000 example balance, because 10% plus 2% times 20 is 50%. None of these dollars include interest. Interest is calculated separately, daily, and it is not in the table.</p>
    <p>A second illustration is worth doing in your head before you panic over a small balance. On a $500 example balance, one full month late, the first-time charge is $30 (5% is $25, plus 1% is $5). The same $500 at 12 full months is $85. The arithmetic is the point: the percentage does not change with the size of the bill. What changes the bill is the unpaid balance on the filing-due date, and how many complete months pass before the return is in.</p>

    <h2 id="zero">Is there a penalty if you owe nothing?</h2>
    <p>No late-filing penalty, because both the webpage and the Act apply the percentage to tax that was unpaid. Five percent of zero is zero. The page says you are charged the penalty if you file after the due date and owe tax. A refund return that goes in late does not generate this penalty. A return with the balance already paid by the filing-due date has an unpaid amount of zero at the moment the Act measures, so the percentage has nothing to grip.</p>
    <p>File the return anyway. The CRA's <a href="${FILE}">Who has to file a return</a> page, for the 2025 year, says you file if you or your spouse or common-law partner want to begin or continue credits and benefits. The list there includes the Canada child benefit and related provincial and territorial benefits, the Canada Groceries and Essentials Benefit and related provincial and territorial credits, and the guaranteed income supplement. The same page says a spouse or common-law partner also has to file. It also says you file to claim the Canada workers benefit and to receive advanced payments of that benefit, to split pension income, to report a capital disposition, to keep an RRSP deduction limit up to date, and to keep FHSA participation room up to date. The late-filing page adds that filing late can delay benefit and credit payments even when the penalty itself is zero.</p>
    <p>Leaving income off a return is a different penalty, and this page is not that penalty. The late-filing page lists it separately: failing to report income on the 2025 return when income was also missed in 2022, 2023 or 2024, and making a false statement or omission knowingly or through gross negligence. Those are not the 5% late-filing formula. Do not "fix" a missing slip by staying silent. The route for a slip left off an assessed return is a change request, described in <a href="/blog/change-tax-return-refile-t1-adj/">how to change a return</a>.</p>

    <h2 id="dates">What are the 2025 filing and payment dates?</h2>
    <p>April 30, 2026 for most people, both to file and to pay. The CRA's <a href="${DATES}">filing due dates page</a> says the 2025 return has to be filed on or before April 30, 2026, and payment is due April 30, 2026. If you or your spouse or common-law partner carried on a business in 2025, the filing date splits. Expenditures that relate mostly to a tax shelter investment keep the filing date at April 30, 2026. Other business expenditures move the filing date to June 15, 2026. In either case, a balance owing for 2025 must be paid on or before April 30, 2026. The June date is extra time to prepare the return. It is not extra time to pay.</p>
    <p>That split is how a self-employed person can owe interest without owing a late-filing penalty. The penalty watches the filing due date, which may be June 15, 2026. Interest watches the payment due date. The late-filing page says that if you owe taxes for 2025, the CRA charges compound daily interest starting the day after the due date, on any unpaid amount, including amounts from reassessments. The day after April 30, 2026 is May 1, 2026. A balance still unpaid on that morning starts interest, even when the return itself is not due until June.</p>
    <p>Weekends and holidays move the practical receipt date, not the existence of the debt. The filing-dates page says that when a due date falls on a Saturday, Sunday or a public holiday the CRA recognizes, the return is on time if the CRA receives it, or it is postmarked, on or before the next business day. A payment is on time if it is received on the first business day after the due date. The late-filing page repeats that April 30 rule. The <a href="/blog/cra-deadlines/">deadline guide</a> and the <a href="/blog/tax-planning-calendar/">tax calendar</a> put those days in the rest of the year. This page is only the penalty that follows a missed filing date.</p>

    <h2 id="interest">What interest rate applies right now, including on the penalty?</h2>
    <p>Seven percent, for overdue taxes, from October 1, 2026 to December 31, 2026. That is the fourth calendar quarter of 2026. The CRA's <a href="${RATES}">interest-rate page for that quarter</a> says the prescribed annual interest rates in effect for those dates include a 7% rate charged on overdue taxes, Canada Pension Plan contributions and employment insurance premiums. The same page sets the rate paid on non-corporate overpayments at 5%, and on corporate overpayments at 3%. The <a href="${RATEINDEX}">prescribed-interest-rate index</a> already links the next quarter. The CRA's <a href="${RATES27}">first-quarter 2027 page</a> sets the same 7% on overdue taxes, Canada Pension Plan contributions and employment insurance premiums from January 1, 2027 to March 31, 2027, and the same 5% on non-corporate overpayments and 3% on corporate overpayments. The late-filing page says these rates can change every three months, and that interest is compounded daily.</p>
    <p>The penalty itself also carries interest. <a href="${S161}">Subsection 161(11)</a> says that where a taxpayer has to pay a penalty, interest runs at the prescribed rate. For a penalty under section 162, that interest is computed from the day the return was required to be filed. Subsection 161(1) is the companion rule for unpaid tax: after the balance-due day, interest at the prescribed rate runs on the excess of tax payable over amounts already paid and applied. The quarter page prints 7% as the rate on overdue taxes. It does not print a second percentage labelled "penalty interest." The Act's phrase for the penalty is the prescribed rate, which is the rate regime that quarter page is publishing. This guide does not turn 7% into a daily dollar amount. The CRA compounds daily, and a homemade daily factor would be an estimate the CRA has not printed.</p>
    <p>Paying a disputed or unaffordable balance is still a real choice. Interest in this quarter is 7% on overdue tax, while the rate the CRA pays you later on a non-corporate overpayment is 5%. Those are not the same number. Sending money you may get back is not a free option, and leaving it unpaid is not free either. The <a href="/blog/cra-notice-of-objection/">notice of objection guide</a> explains when collection of disputed income tax waits and when interest does not.</p>

    <h2 id="avoid">How do you avoid the penalty?</h2>
    <p>File by the filing due date that applies to you, even if the payment goes out later. That is the CRA's own instruction on the late-filing page: if you cannot pay the balance by the return due date, file on time to avoid the late-filing penalty. The interest will still run on what remains unpaid. The penalty will not, because the return was not late.</p>
    <p>If the return is already late, file it now rather than waiting for a round month. Each complete month adds another 1%, or another 2% if the repeat formula applies. As an illustration of a partial month, a return filed on the 27th day of lateness is still inside the first month for the monthly piece. Waiting until day 31 of that illustration starts a new complete month. The opening 5% or 10% has already attached once the return is late and tax was unpaid, so speed limits the monthly piece only.</p>
    <p>If a penalty is already on the account, cancelling it is a different request. The late-filing page says you can ask the CRA to cancel or waive penalties or interest if circumstances beyond your control kept you from meeting your obligations, and that the request has to be made within a 10-year period ending in the calendar year the request is made. How that window works for a request filed in 2026, and what to send, is <a href="/blog/cra-taxpayer-relief-penalties-interest/">the taxpayer-relief guide</a>. An objection is the wrong form if you agree with the tax and only want the penalty removed.</p>
    <p>The page also notes that the late-filing penalty still applies even where the archived interest relief on 2020 taxes applied. That relief was about interest, not a standing excuse for a late 2025 return.</p>

    <h2 id="instalment">Is this the same as the instalment penalty?</h2>
    <p>No. Instalments are quarterly prepayments, and they have their own interest and their own penalty. The late-filing page says you may pay a penalty if instalments are late or less than required, and that the CRA applies the instalment penalty only if instalment interest for 2026 is more than $1,000. Missing a quarterly date can produce instalment interest without producing the 5% late-filing penalty, because the late-filing penalty is about the annual return, not about a quarterly instalment. The <a href="/blog/quarterly-tax-instalments/">instalment guide</a> is the calendar for those payments. Do not add the instalment penalty on top of the late-filing illustration in the table above. They are different sections, and the $1,000 test is the CRA's gate for the instalment penalty only.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does one day late mean a full month of penalty?</h3>
    <p>No. The monthly 1% (or 2%, if the repeat formula applies) counts complete months only. One day late still triggers the opening 5%, or 10%, if tax was unpaid when the return was due.</p>
    <h3>Does the repeat penalty stop at 20 months?</h3>
    <p>Yes. The CRA page caps the monthly piece at 20 months, at 2% a month, on top of an opening 10%. On the $2,000 illustration, 20 full months is $1,000, which is half of that example balance.</p>
    <h3>Can a self-employed person wait until June 15, 2026 to pay?</h3>
    <p>No. The filing-dates page allows many self-employed people, and their spouses, to file the 2025 return by June 15, 2026, and still requires a balance owing to be paid by April 30, 2026.</p>
    <h3>Will the CRA charge this penalty on a nil return?</h3>
    <p>Not this penalty. The percentage applies to the unpaid balance. File the nil or refund return anyway so benefits and credits that depend on a filed return are not held up.</p>
    <h3>Where do you see the rate after December 31, 2026?</h3>
    <p>On the CRA's first-quarter 2027 page, which the prescribed-interest-rate index already links. From January 1, 2027 to March 31, 2027, the overdue rate on that page is 7%. The 7% for the quarter that includes today is still the fourth quarter of 2026, October 1 through December 31.</p>
    <h3>Who calculates the penalty, you or the CRA?</h3>
    <p>The CRA assesses it. The table on this page is an illustration so you can see the formula before a notice arrives. The notice is the amount that is payable.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${PEN}">Canada Revenue Agency: Interest and penalties on late taxes</a>, reviewed November 30, 2026</li>
        <li><a href="${DATES}">Canada Revenue Agency: Filing due dates for the 2025 tax return</a>, reviewed November 30, 2026</li>
        <li><a href="${FILE}">Canada Revenue Agency: Who has to file a return</a>, reviewed November 30, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: Interest rates for the fourth calendar quarter of 2026</a>, reviewed November 30, 2026</li>
        <li><a href="${RATES27}">Canada Revenue Agency: Interest rates for the first calendar quarter of 2027</a>, reviewed November 30, 2026</li>
        <li><a href="${RATEINDEX}">Canada Revenue Agency: Prescribed interest rates</a>, reviewed November 30, 2026</li>
        <li><a href="${S162}">Justice Laws: Income Tax Act, section 162</a>, current to 2026-11-12, reviewed November 30, 2026</li>
        <li><a href="${S161}">Justice Laws: Income Tax Act, section 161</a>, current to 2026-11-12, reviewed November 30, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/cra-deadlines/">CRA deadlines for the filing year</a></li>
        <li><a href="/blog/tax-planning-calendar/">Tax calendar: the dates around the return</a></li>
        <li><a href="/blog/quarterly-tax-instalments/">Quarterly tax instalments</a></li>
        <li><a href="/blog/cra-taxpayer-relief-penalties-interest/">How to ask the CRA to cancel penalties and interest</a></li>
        <li><a href="/blog/cra-notice-of-objection/">How to file a notice of objection</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a return the CRA has already assessed</a></li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account: register, sign in and what to check</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A penalty is what you pay for a return that was late. The return itself is still the larger number.</strong></p>
        <p>The Canadian Optimizer Tax Guide covers the deductions and credits that change the balance owing, which is the figure both the 5% and the 1% multiply.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/voluntary-disclosures-program-canada/">CRA Voluntary Disclosures Program: how to fix past tax mistakes</a> &middot; <a href="/blog/cra-payment-arrangement-tax-debt-canada/">CRA payment arrangements when you cannot pay the balance</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const lateFilingPenaltyCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'filing-cra',
  slug: 'late-filing-penalty-canada',
  title: "CRA Late-Filing Penalty: How It's Calculated and How to Avoid It",
  excerpt:
    'How the CRA late-filing penalty works for a 2025 return: 5% plus 1% a month, the repeat 10% plus 2% a month, April 30 and June 15, 2026 dates, and the 7% overdue rate for the fourth quarter of 2026.',
  content,
});
