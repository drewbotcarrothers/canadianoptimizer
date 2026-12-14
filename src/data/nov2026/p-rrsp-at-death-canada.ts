import { batchFooter, batchPost } from './types';

const D = '2026-11-30';
const RC4177 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4177/death-rrsp-annuitant-a-prpp-member.html';
const RC4178 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4178/death-a-rrif-annuitant.html';
const T4RSP = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/t4rsp-t4rif-information-returns/death-annuitant/unmatured-rrsps/issue-t4rsp-slips.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const T4032 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/t4032-payroll-deductions-tables/t4032on-jan/t4032on-january-general-information.html';

const disclaimer = `General education, not tax, legal or estate advice. Rules for the 2026 tax year, the 2026 federal and Ontario brackets, the Ontario surtax, the Ontario health premium, and the slip instructions were read on the Canada Revenue Agency pages listed under Sources on November 30, 2026. The $300,000 RRIF is a labelled example: it assumes that amount is the only income, with no deductions and no non-refundable credits, so the Ontario surtax is calculated on the full Ontario bracket tax. The example includes that surtax and the Ontario health premium. It is not a quote of a final return. Confirm the current CRA pages, and use a tax professional or an estate lawyer for a real death.`;

const content = `<div class="container">

    <div class="hook">
        A registered account can be the largest taxable amount on a final return, and the name on the beneficiary form decides whether that amount is taxed all at once. <span class="highlight">The fair market value is usually income of the person who died, unless a spouse or a qualifying survivor uses a rollover the CRA actually describes.</span> This sits in our <a href="/category/retirement/estate-legacy/">estate and legacy hub</a>, next to wills and probate, and it is only about the RRSP and the RRIF.
    </div>

    <p>The fair market value of an RRSP or RRIF is usually income on the deceased person's final return for the year of death. A spouse or common-law partner can keep that amount off the final return with a RRIF successor-annuitant designation or a direct RRSP transfer. An adult child who is not a financially dependent survivor does not get that rollover, so the value stays on the final return.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The CRA treats the annuitant as having received the plan's fair market value immediately before death, and that amount goes on the final return.</li>
            <li>A RRIF can name a spouse or common-law partner as successor annuitant. The plan continues, and the deceased is not treated as receiving the value at death.</li>
            <li>An unmatured RRSP uses a different door: the spouse must be the sole beneficiary, and the property must be transferred directly into the spouse's own plan by the deadline.</li>
            <li>A financially dependent child or grandchild has a narrower rollover. A child who is not financially dependent does not remove the amount from the final return.</li>
            <li>Naming someone at the bank sends them the money. It does not, by itself, move the tax off the final return.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#deemed">What is included at death?</a></li>
            <li><a href="#spouse">How does a spouse keep it off the final return?</a></li>
            <li><a href="#child">What can a child or grandchild roll over?</a></li>
            <li><a href="#rdsp">When can proceeds go to an RDSP?</a></li>
            <li><a href="#slips">What do the slips report?</a></li>
            <li><a href="#who-pays">Who is liable for the tax?</a></li>
            <li><a href="#quebec">What does the CRA say about Quebec?</a></li>
            <li><a href="#example">What is the 2026 tax on an example RRIF?</a></li>
            <li><a href="#mistakes">Where do plans go wrong?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="deemed">What happens to an RRSP or RRIF when the annuitant dies?</h2>
    <p>The CRA includes the fair market value of the plan in the annuitant's income for the year of death, unless a specific exception applies. <a href="${RC4177}">Information sheet RC4177</a> says that when the annuitant of an unmatured RRSP dies, the CRA considers the annuitant to have received, immediately before death, an amount equal to the fair market value of all the property in the RRSP. That amount, plus anything else the annuitant received from the plan in the year, is reported on the final return. <a href="${RC4178}">Information sheet RC4178</a> states the same rule for a RRIF: the fair market value of all property in the fund at death is treated as received immediately before death.</p>
    <p>An unmatured RRSP is one that has not started to pay a retirement income. A matured RRSP is one that is already paying an annuity. A RRIF is a different contract: once it exists, the carrier pays a minimum each year until the plan ends at death. Converting while you are alive is covered in our <a href="/blog/rrsp-to-rrif-conversion/">RRSP to RRIF conversion guide</a>. This page starts at the date of death.</p>
    <p>The inclusion is income, not a capital gain. The whole fair market value is the amount, not half of a gain and not the contributions only. Other assets on a final return, including a deemed sale of a cottage or a non-registered account, are a different calculation. Our <a href="/blog/inheritance-tax-canada/">inheritance tax guide</a> is that wider bill. The filing calendar, optional returns and the clearance certificate are the <a href="/blog/final-tax-return-deceased-canada/">final return guide</a>.</p>
    <p>Income earned inside the plan after the date of death is not part of that fair-market-value amount. RC4177 and RC4178 both say the post-death income is reported by the designated beneficiary, or by the estate if nobody was designated, in the year it is paid. A later drop in value can be carried back to the final return in the circumstances the sheets describe, generally when the plan is distributed by the end of the year after the year of death, using Form RC249. A later rise is income of the person who receives it.</p>

    <h2 id="spouse">How does a spouse or common-law partner keep the plan off the final return?</h2>
    <p>There are two different mechanisms, and they are not interchangeable. On a RRIF, the cleaner one is a successor annuitant. On an unmatured RRSP, the CRA describes a sole-beneficiary transfer, not a successor-annuitant label.</p>
    <p>RC4178's first exception says the CRA does not consider the deceased to have received an amount from the RRIF at death if the contract, or the will, names the spouse or common-law partner as successor annuitant. The RRIF continues. Payments after death are payable to the successor, who reports them in the year they are received. If the contract did not name a successor, the legal representative can still consent to that designation if the carrier agrees.</p>
    <p>The second RRIF exception is a transfer rather than a continuation. The spouse must be named in the contract or the will as the sole beneficiary, and by December 31 of the year following the year of death the eligible property must be transferred directly to an RRSP, a pooled registered pension plan, a specified pension plan or a RRIF of the spouse, or used to buy an eligible annuity for the spouse. When both conditions are met, the deceased is not treated as receiving the fair market value at death. The spouse reports the amount paid and claims a deduction for the part that was transferred.</p>
    <p>RC4177's exception for an unmatured RRSP is the transfer version only. The spouse or common-law partner must be the sole beneficiary named in the contract or the will, and by December 31 of the year after the year of death all of the RRSP property must be transferred directly to a plan of the spouse or used to buy an eligible annuity. There is no "the RRSP just continues in the survivor's name" rule on that page for an unmatured plan. A matured RRSP is closer to the RRIF: if the spouse is entitled to the annuity, RC4177 says they become the annuitant, the annuity continues, and the deceased is not treated as receiving the plan at death.</p>
    <p>A beneficiary designation on the contract and a gift in the will can point at different people. The carrier pays the person its form recognizes, if that designation is valid where you live. The will is still the document that handles everything with no valid designation. Our <a href="/blog/estate-planning-wills-poa/">wills and powers of attorney guide</a> is that layer. A TFSA uses successor-holder language that does not apply here; the comparison is the <a href="/blog/tfsa-successor-holder-vs-beneficiary/">TFSA successor holder guide</a>.</p>
    <p>If the spouse receives the money but the deadline or the direct-transfer condition is missed, the fair market value can still land on the final return. The sheets then allow a partial repair. A qualifying survivor who receives a refund of premiums (RRSP) or a designated benefit (RRIF) can have the legal representative reduce what the deceased was treated as receiving, by the amount the survivor actually takes into income. The survivor can then deduct the eligible part transferred into their own RRSP, RRIF or annuity. The transfer has to be done in the year the amount is received, or within 60 days after the end of that year. A transfer to an RRSP is available only if the survivor is 71 or younger at the end of the year of the transfer, and if they turn 71 in that year the RRSP transfer has to be finished by December 31 of that year.</p>

    <h2 id="child">What can a financially dependent child or grandchild do?</h2>
    <p>Only a qualifying survivor can take a rollover, and a child qualifies only when the CRA's dependency test is met. RC4177 and RC4178 define a qualifying survivor as the spouse or common-law partner, or a financially dependent child or grandchild. Financial dependence generally means the child ordinarily lived with the annuitant and depended on them, and either their net income for the previous year was under the unreduced maximum basic personal amount for that year, or their dependence was because of a mental or physical infirmity and their income was within the basic personal amount plus the disability amount for that year. A child away at school can still be treated as living with the annuitant. Someone who did not live there can ask the tax services office, in writing, to be treated as dependent. The sheets do not publish a dollar income cap on the page itself. The test points at the previous year's return.</p>
    <p>The rollover menu is narrower for a child than for a spouse. Both sheets' transfer tables allow an infirm child or grandchild to move the eligible amount to an RRSP, a pooled plan, a specified pension plan, a RRIF, an RDSP or an annuity. A child who is financially dependent but not because of an impairment cannot use those registered plans. The only option in the table is an annuity, and the annuity period cannot be more than 18 years minus the child's age when the annuity is bought. Payments have to start no later than one year after the purchase.</p>
    <p>An adult child who was not financially dependent is not a qualifying survivor. Naming that child on the contract pays the child. It does not give the child a refund of premiums or a designated benefit, and the legal representative cannot use the reduction to pull the fair market value off the final return. The worked example below uses that adult child on purpose, so the tax result can be compared with the estate.</p>

    <h2 id="rdsp">When can RRSP or RRIF proceeds roll to an RDSP?</h2>
    <p>The rollover is limited to a child or grandchild who was financially dependent because of an impairment in physical or mental functions, and who is the beneficiary of the RDSP that receives the money. RC4177 says the RRSP rollover is reported in box 28 of a T4RSP, reduces the amount on the deceased's final return, and is included and then deducted on the eligible individual's return. RC4178 says the RRIF version is reported in box 22 of a T4RIF and follows the same include-and-deduct pattern. Both sheets require Form RC4625 with both returns, plus the receipt for the transfer. Both also say the amount rolled cannot exceed the RDSP lifetime limit of $200,000.</p>
    <p>A spouse is not in the RDSP column of either transfer table. The RDSP path is not a substitute for a successor annuitant, and it is not available to a child who fails the infirmity test.</p>

    <h2 id="slips">What does the financial institution report, and on which slip?</h2>
    <p>The carrier prepares the slips. You do not invent the fair market value. RC4177 says the fair market value of an unmatured RRSP at death is reported in box 34 of a T4RSP issued in the annuitant's name for the year of death, and that the amount is reported on line 12900. The CRA's <a href="${T4RSP}">instructions for issuing T4RSP slips</a> repeat box 34 for the date-of-death value whenever the spouse exception is not used. When the spouse exception is used, the same instructions say to issue the slip to the spouse, show the payout as a refund of premiums in box 18, and not to issue a slip to the deceased.</p>
    <p>RC4178 says the RRIF fair market value at death is reported in box 18 of a T4RIF in the annuitant's name, and that the amount included in income goes on line 13000. When the spouse is the sole beneficiary and the transfer conditions are met, the sheet says the spouse's slip shows the total paid in box 16 and the transferred part in box 24, reported on line 11500, with a deduction for the transfer. When the spouse is the successor annuitant, the deceased does not get that date-of-death slip for the fund, and later payments are slipped to the successor in the year paid.</p>
    <p>After death, the carrier's job is to pay the right person and to slip the post-death income to that person. If a beneficiary was validly designated, the carrier pays the beneficiary. If there is no designation, or the designation is not valid, the CRA's T4RSP instructions say the payout goes to the estate. The legal representative then decides, with the will, whether any of that estate receipt can be designated to a qualifying survivor on Form T2019 (RRSP) or Form T1090 (RRIF).</p>

    <h2 id="who-pays">Who pays the tax, the named person or the estate?</h2>
    <p>The tax on the date-of-death amount is the tax on the final return. RC4177 and RC4178 both say a beneficiary does not pay tax on an amount paid out of the plan if it can reasonably be regarded as already included in the deceased annuitant's income. The legal representative files that return and pays the balance the assessment shows. Our probate guide is a different statute: a named beneficiary often keeps the account out of the estate that a province taxes for a court certificate, which our <a href="/blog/probate-fees-by-province-canada/">probate fees by province</a> page separates from income tax.</p>
    <p>Those two rules can leave the cash and the tax in different hands. The carrier pays a named adult child. The final return still includes the fair market value, and the estate is the filer of that return. The sheets do not publish a dollar figure for how the estate recovers money from the child. They do say that some income earned in a trusteed plan after the exempt period, and not paid out in the year, is the trust's tax. Read the slip before assuming the child owes the date-of-death bill personally, or that the estate can ignore it.</p>
    <p>A spouse who is the successor annuitant does not create that split on the date-of-death value, because RC4178 does not treat the deceased as receiving the value at death. The spouse pays tax later, on payments they actually receive. That is a deferral, not a forgiveness. Minimum payments still have to come out. The tax and OAS arithmetic of those later payments is the <a href="/blog/rrif-minimum-only-mistake/">RRIF minimum guide</a>.</p>

    <h2 id="quebec">What does an official source say about beneficiary designations in Quebec?</h2>
    <p>Only what the CRA printed on the T4RSP instructions. That page says: in Quebec, a beneficiary designation of RRSP proceeds in the RRSP contract or will is not valid except in limited circumstances. It then says the CRA will accept the short-form method, with no slip issued to the deceased, where all of the RRSP proceeds are payable to the spouse or common-law partner under the terms of the will and the other conditions of that method are met. This article does not add a Civil Code article, a notarial rule, or a dollar exception the page did not print.</p>
    <p>RC4178, read the same day, does not contain that Quebec sentence. Do not copy the RRSP note onto a RRIF and treat it as something the RRIF sheet said. A Quebec plan still needs a Quebec source, and a notary, before anyone relies on a designation made only on a bank form.</p>

    <h2 id="example">What is the 2026 tax on an example $300,000 RRIF?</h2>
    <p>On this labelled example, a spouse successor annuitant puts none of the RRIF on the final return, and both the estate and a non-dependent adult child leave the full $300,000 on it. With no non-refundable credits, that inclusion is $72,976.05 of federal bracket tax, $31,403.99 of Ontario bracket tax, $13,742.08 of Ontario surtax and a $900 Ontario health premium, $119,022.12 combined.</p>
    <p>The brackets are the CRA's <a href="${RATES}">2026 rates page</a>, for income earned in 2026 and the return filed in 2027. Federal tax is 14% up to $58,523, 20.5% on the next slice to $117,045, 26% to $181,440, 29% to $258,482, and 33% above $258,482. Ontario, for a person resident in Ontario on December 31 of the year, is 5.05% up to $53,891, 9.15% to $107,785, 11.16% to $150,000, 12.16% to $220,000, and 13.16% above $220,000. The surtax and the health premium are on the CRA's <a href="${T4032}">T4032-ON payroll tables for 2026</a>. The rates page does not print Quebec brackets. It tells Quebec residents to use Revenu Québec, so this example does not invent a Quebec column.</p>

    <div class="example-box">
        <strong>Labelled example, not a return: one $300,000 RRIF, death in 2026, no other income</strong>
        <p>The annuitant lived in Ontario. The RRIF fair market value is $300,000 and there is no other income and no deduction, so taxable income is $300,000 when the amount is included. Non-refundable credits are left out, including the basic personal amount. T4032-ON prints the 2026 Ontario basic personal amount as $12,989. Its worked steps calculate the surtax on basic provincial tax, which is Ontario tax on income minus provincial tax credits. With those credits at zero, the surtax base is the $31,403.99 of bracket tax. A return that claims the credit for $12,989 would owe less Ontario tax and less surtax than this table. The health premium is $900: taxable income is over $200,000, and T4032 says the premium is then the lesser of $900 and $750 plus 25% of taxable income over $200,000. The Ontario tax reduction does not change the example. T4032 says that reduction is nil when provincial tax before the reduction is more than twice the personal amounts, and the basic amount in that test is $300.</p>
        <div class="table-wrapper">
            <table>
                <caption>Who is named, and the 2026 tax on the final return before non-refundable credits. The Ontario columns include surtax and the health premium. They do not subtract the basic personal amount.</caption>
                <thead>
                    <tr><th>Who receives the RRIF</th><th>Included on the final return</th><th>Federal bracket tax</th><th>Ontario bracket tax</th><th>Ontario surtax</th><th>Ontario health premium</th><th>Combined</th></tr>
                </thead>
                <tbody>
                    <tr><td>Spouse or common-law partner, successor annuitant</td><td>Not included</td><td>None from this RRIF</td><td>None from this RRIF</td><td>None from this RRIF</td><td>None from this RRIF</td><td>None from this RRIF</td></tr>
                    <tr><td>The estate, and no qualifying survivor uses the reduction</td><td>$300,000</td><td>$72,976.05</td><td>$31,403.99</td><td>$13,742.08</td><td>$900</td><td>$119,022.12</td></tr>
                    <tr><td>An adult child who is not a qualifying survivor</td><td>$300,000</td><td>$72,976.05</td><td>$31,403.99</td><td>$13,742.08</td><td>$900</td><td>$119,022.12</td></tr>
                </tbody>
            </table>
        </div>
        <p>Federal slices of $300,000: $58,523 at 14% is $8,193.22; the next $58,522 at 20.5% is $11,997.01; the next $64,395 at 26% is $16,742.70; the next $77,042 at 29% is $22,342.18; the last $41,518 at 33% is $13,700.94. Those five amounts add to $72,976.05.</p>
        <p>Ontario slices of the same $300,000: $53,891 at 5.05% is $2,721.50; the next $53,894 at 9.15% is $4,931.30; the next $42,215 at 11.16% is $4,711.19; the next $70,000 at 12.16% is $8,512.00; the last $80,000 at 13.16% is $10,528.00. Those five amounts add to $31,403.99. Combined bracket tax, before surtax and the health premium, is $104,380.04.</p>
        <p>Ontario surtax on basic provincial tax of $31,403.99: 20% of the amount over $5,818 is $5,117.20, and 36% of the amount over $7,446 is $8,624.88. Each of those two amounts is rounded to the nearest cent, and they add to $13,742.08. The health premium is $900. Bracket tax, surtax and the premium add to $119,022.12.</p>
        <p>On the slice above $258,482, the federal rate is 33% and the Ontario rate is 13.16%. Together that is 46.16% of each extra dollar before the surtax. Once basic Ontario tax is over $7,446, the surtax is 20% of the tax over $5,818 plus 36% of the tax over $7,446, so more Ontario bracket tax also means more surtax. The health premium does not rise again once the T4032 formula has reached $900. A real final return with CPP, OAS or a pension already in income would start partway up these brackets. A return that claims the basic personal amount would be lower than this table.</p>
    </div>

    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> the same example $300,000 RRIF, using the CRA's 2026 federal brackets, Ontario brackets, Ontario surtax and Ontario health premium, and leaving out non-refundable credits, is $119,022.12 on the final return if the estate or a non-dependent adult child is the recipient, and it is not included at all if a spouse is the successor annuitant. The adult-child column matches the estate column because the child is not a qualifying survivor.</p>

    <h2 id="mistakes">Where do these plans go wrong?</h2>
    <p>Most of the damage is a mismatch between what the family thinks the form did and what the sheet actually requires.</p>
    <ul>
        <li><strong>Treating a beneficiary and a successor annuitant as the same word.</strong> On a RRIF they are different. A beneficiary may have to meet the transfer deadline. A successor annuitant continues the fund.</li>
        <li><strong>Assuming any child can roll an RRSP into their own RRSP.</strong> The tables allow that for an infirm financially dependent child or grandchild. A child who is not infirm is pointed at an annuity with an 18-year cap, and only if they are financially dependent.</li>
        <li><strong>Leaving the designation blank and assuming the will fixes the tax.</strong> The will can still name a qualifying survivor, and the legal representative can file the joint designation. That is an extra form and a deadline, not an automatic rollover.</li>
        <li><strong>Spending the payout before the final return is assessed.</strong> The beneficiary can receive cash that the final return has already included. The estate still has to pay that return.</li>
        <li><strong>Using a probate saving as if it erased income tax.</strong> A designation can keep an account out of a provincial estate certificate and still leave the fair market value on the final return. The wealth-transfer overview is <a href="/blog/tax-efficient-wealth-transfer/">tax-efficient wealth transfer</a>.</li>
    </ul>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does Canada tax the heir on the RRSP they inherit?</h3>
    <p>Not on the date-of-death value, when that value was included in the deceased's income. RC4177 says the beneficiary does not pay tax on an amount that was already included. The heir pays tax on income the money earns after they receive it, and on a rollover only if they took the amount into their own income and did not deduct a transfer.</p>
    <h3>Is a RRIF taxed differently from an RRSP at death?</h3>
    <p>The fair-market-value inclusion is the same idea. The spouse's easiest path differs. A RRIF can name a successor annuitant and simply continue. An unmatured RRSP needs the sole-beneficiary direct transfer described in RC4177. The slip boxes differ too: box 34 on a T4RSP, box 18 on a T4RIF, for the amount treated as received at death.</p>
    <h3>Can the estate and a spouse split the income?</h3>
    <p>Yes, when the spouse is a qualifying survivor and the legal representative claims the reduction the sheet describes. The reduction moves income onto the survivor, who can then transfer the eligible part and deduct it. It is a choice about whose return is cheaper, not a second exemption.</p>
    <h3>What if the investments fall after death?</h3>
    <p>The legal representative can ask for the decrease to be deducted on the final return, within the limits RC4177 and RC4178 describe. The carrier issues Form RC249 for the year of the final distribution. The deduction is generally unavailable if the distribution is later than the year after the year of death, unless the CRA waives that on the facts.</p>
    <h3>Do these rules apply in Quebec the same way?</h3>
    <p>The tax inclusion is federal. The designation rule is not something this page will generalize. The only Quebec sentence in the sources read today is the T4RSP note: a designation in the contract or the will is not valid except in limited circumstances, with a will-based path for the spouse when the other conditions are met. RRIF designations need their own Quebec reading.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${RC4177}">Canada Revenue Agency: RC4177, Death of an RRSP Annuitant or a PRPP Member</a>, reviewed November 30, 2026</li>
        <li><a href="${RC4178}">Canada Revenue Agency: RC4178, Death of a RRIF Annuitant, PRPP Member, or ALDA Annuitant</a>, reviewed November 30, 2026</li>
        <li><a href="${T4RSP}">Canada Revenue Agency: How to issue T4RSP slips when the annuitant dies</a>, reviewed November 30, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: 2026 federal and provincial tax rates and income brackets</a>, reviewed November 30, 2026</li>
        <li><a href="${T4032}">Canada Revenue Agency: T4032-ON, Payroll Deductions Tables, Ontario, effective January 1, 2026</a>, reviewed November 30, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/estate-planning-wills-poa/">Wills and powers of attorney</a></li>
        <li><a href="/blog/probate-fees-by-province-canada/">Probate fees by province</a></li>
        <li><a href="/blog/tax-efficient-wealth-transfer/">Tax-efficient wealth transfer</a></li>
        <li><a href="/blog/rrsp-to-rrif-conversion/">Converting an RRSP to a RRIF</a></li>
        <li><a href="/blog/inheritance-tax-canada/">What the final return taxes</a></li>
        <li><a href="/blog/final-tax-return-deceased-canada/">Filing the final return</a></li>
        <li><a href="/blog/tfsa-successor-holder-vs-beneficiary/">TFSA successor holder and beneficiary</a></li>
        <li><a href="/blog/rrif-minimum-only-mistake/">The RRIF minimum after a spouse continues the plan</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The designation is one page. The retirement plan is the rest of the file.</strong></p>
        <p>The Canadian Retirement Guide covers CPP and OAS timing, RRIF withdrawals, and what you leave. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">See the Retirement Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/cottage-tax-succession-canada/">Cottage tax: designation, gifts, and the final return</a> &middot; <a href="/blog/executor-duties-canada/">Executor duties: the filing calendar, the T3 and the clearance certificate</a> &middot; <a href="/blog/final-tax-return-deceased-canada/">Filing the final return</a> &middot; <a href="/blog/probate-fees-by-province-canada/">Probate fees by province</a> &middot; <a href="/blog/joint-vs-individual-life-insurance-canada/">Joint vs individual life insurance: first-to-die or last-to-die</a></p>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const rrspAtDeathCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'estate-legacy',
  slug: 'rrsp-at-death-canada',
  title: 'What Happens to Your RRSP or RRIF When You Die',
  excerpt:
    'The fair market value of an RRSP or RRIF is usually income on the final return. A spouse can keep it off that return. An adult child who is not a qualifying survivor cannot.',
  content,
});
