import { batchFooter, batchPost } from './types';

const D = '2026-12-06';
const HUB = '/category/investing/us-global/';
const NR = 'https://www.irs.gov/businesses/small-businesses-self-employed/estate-tax-for-nonresidents-not-citizens-of-the-united-states';
const I706NA = 'https://www.irs.gov/instructions/i706na';
const WHATS = 'https://www.irs.gov/businesses/small-businesses-self-employed/whats-new-estate-and-gift-tax';
const I706 = 'https://www.irs.gov/instructions/i706';
const TREATY = 'https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html';
const S70 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-70.html';

const disclaimer = `General education, not tax, legal, or investment advice. The $15,000,000 basic exclusion, the $5,945,800 basic credit, the $13,990,000 and $5,541,800 figures for 2025, Table A, the $60,000 filing threshold, the $13,000 nonresident credit, and the nine-month deadline come from IRS pages read on December 6, 2026. The treaty fractions, the $1.2 million small-estate rule, and the Canadian deduction from tax come from Article XXIX B of the Canada-US convention on Finance Canada's consolidated text, read the same day. Subsection 70(5) and subsection 70(6) come from the Income Tax Act consolidation current to November 12, 2026. The $20,000,000 worldwide estate and the $5,000,000 of US-corporation stock are illustrations, not a real estate and not a filed Form 706-NA. A US citizen, a person domiciled in the United States, and an estate with prior gifts or a surviving spouse need the return prepared for that file.`;

const content = `<div class="container">

    <div class="hook">
        A US share or a Florida condo can be in a Canadian estate even when the will is Canadian. <span class="highlight">The United States taxes a nonresident's estate only on property situated in the United States, and the Canada-US treaty can enlarge a very small credit.</span> This page, in the <a href="${HUB}">US and global investing</a> hub, is who files, which assets count, and how Article XXIX B does the arithmetic.
    </div>

    <p>A Canadian resident who is not a US citizen is taxed by the United States only on property situated there. For a death in 2026 the IRS prints a $15,000,000 basic exclusion and a $5,945,800 basic credit for a citizen's estate, but the nonresident credit is $13,000. The Canada-US treaty can replace that $13,000 with a fraction of the citizen credit. Form 706-NA is required when US-situated assets, together with certain gifts, exceed $60,000.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>For a death in 2026, the Instructions for Form 706 print a basic exclusion of $15,000,000 and a basic credit of $5,945,800. The same table prints $13,990,000 and $5,541,800 for a death in 2025. The 2027 amounts are not published on that page.</li>
            <li>A nonresident who is not a US citizen does not receive the citizen exclusion outright. The Instructions for Form 706-NA say the maximum unified credit is generally $13,000. The nonresident page says the filing threshold of $60,000 is not indexed for inflation.</li>
            <li>Article XXIX B gives the estate of a Canadian resident who was not a US citizen the greater of a pro-rata share of the citizen credit and that $13,000 credit, if the information the treaty requires is provided.</li>
            <li>Stock of a corporation organized under US law is situated in the United States wherever the certificate sits. All other corporate stock is situated outside the United States. The instructions do not publish a separate ETF rule.</li>
            <li>If the worldwide gross estate is not more than $1.2 million, the treaty and the instructions describe relief from US estate tax on US securities and on certain other US-situs property. US real property is a different Article XIII asset.</li>
            <li>Canada's bill is the deemed disposition under subsection 70(5) of the Income Tax Act, unless subsection 70(6) defers it to a spouse. The treaty allows US estate tax as a deduction from Canadian tax. That is not Form T2209.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who owes it</a></li>
            <li><a href="#situs">What is situated in the US</a></li>
            <li><a href="#file">The filing threshold</a></li>
            <li><a href="#treaty">The prorated credit</a></li>
            <li><a href="#example">A worked illustration</a></li>
            <li><a href="#spouse">The marital credit</a></li>
            <li><a href="#small">The $1.2 million rule</a></li>
            <li><a href="#canada">The Canadian side</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who owes US estate tax on a death in 2026?</h2>
    <p>A person who was neither domiciled in the United States nor a citizen of the United States, on US-situated property only. The IRS page on <a href="${NR}">estate tax for nonresidents not citizens of the United States</a> says the tax is on the transfer of US-situated property, tangible and intangible, owned at death. The <a href="${I706NA}">Instructions for Form 706-NA</a> define that person as a nonresident not a citizen when the decedent is neither domiciled in nor a citizen of the United States at death. A decedent who acquired US citizenship only by being a citizen of a US territory, or by birth or residence in a US territory, is not treated as a US citizen for this purpose. The instructions define the United States as the states and the District of Columbia.</p>
    <p>A US citizen living in Canada is outside that definition. Article XXIX B, paragraph 2, of the <a href="${TREATY}">Canada-US Tax Convention</a> allows the prorated unified credit to the estate of an individual other than a citizen of the United States who was a resident of Canada at death. A US citizen's estate is in the US citizen system. For a death in 2026, the <a href="${I706}">Instructions for Form 706</a> say the basic exclusion amount is $15,000,000 and the basic credit amount is $5,945,800. The same instructions say the basic exclusion for a death in 2025 was $13,990,000 and the basic credit was $5,541,800. Those are the citizen figures. They are not the nonresident credit.</p>
    <p>The <a href="${WHATS}">What's new estate and gift tax page</a> ties the 2026 basic exclusion of $15,000,000 to the Working Families Tax Cuts Bill, signed into law on July 4, 2025, which amended section 2010(c)(3). The Form 706 instructions say the IRS will publish amounts for future years in annual revenue procedures. The basic-exclusion table on that page and on the What's new page runs through 2026. The 2027 basic exclusion amount is not published on either page.</p>
    <p>This page is the death tax. Dividend withholding while the person is alive is a different statute and a different form. That account matrix is <a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account</a>. Whether to hold the shares at all is <a href="/blog/should-canadians-sell-us-stocks/">selling US stocks from Canada</a>, and the currency and account choice when buying is <a href="/blog/buying-us-stocks-from-canada/">buying US stocks from Canada</a>. A Canadian will does not replace Form 706-NA. The document layer is <a href="/blog/estate-planning-wills-poa/">wills and powers of attorney</a>.</p>

    <h2 id="situs">Which assets are situated in the United States?</h2>
    <p>The ones the Instructions for Form 706-NA place there, unless a treaty says otherwise. Real estate and tangible personal property are located in the United States if they are physically located there. Stock of corporations organized in or under US law is property located in the United States no matter where the certificate is kept, and all other corporate stock is property located outside the United States. Proceeds of life insurance on the decedent's own life are property located outside the United States. A deposit with a US bank, or with a US branch of a foreign corporation, is treated as located outside the United States if it is not effectively connected with a US trade or business. The same rule covers a deposit in a foreign branch of a US bank.</p>
    <p>The instructions also describe a look-through for stock in a regulated investment company, and they limit it to a nonresident decedent who died after 2004 and before 2012. That look-through does not apply to a death in 2026. For a 2026 death, stock of a corporation organized under US law stays inside the United States under the general stock rule, including where that corporation is a regulated investment company. The instructions do not use the word ETF. If a US-listed fund is a corporation organized under US law, the stock rule is the rule that applies. If it is not that kind of corporation, the stock sentence does not classify it.</p>
    <p>A Canadian-listed fund that is itself a corporation organized outside the United States is "all other corporate stock" under that sentence, so the instructions place the shares outside the United States. Under that stock rule, the instructions do not look through those shares to US stocks the corporation holds. A separate rule on the same page, section 2107(b), can treat an expatriate subject to section 877(b) as owning a share of US property inside a foreign corporation. That rule is not the stock rule, and it does not apply to every nonresident. The expired regulated-investment-company look-through was a look-through, and it was limited to the years the instructions name. Units of a Canadian mutual fund trust are not corporate stock. The instructions do not publish a separate sentence for them, and they do not say the units become US property because the trust holds stock of US corporations. Debt obligations have their own location rules on the same page, including debts of US persons and a set of obligations the instructions treat as outside the United States. This table does not restate the debt list.</p>
    <div class="table-wrapper">
        <table>
            <caption>Situated in the United States or not, as the Instructions for Form 706-NA state the location rules. Not a filled-in Part V.</caption>
            <thead><tr><th>Asset</th><th>Where the instructions place it</th></tr></thead>
            <tbody>
                <tr><td>Real estate physically in the United States</td><td>In the United States.</td></tr>
                <tr><td>Real estate physically outside the United States</td><td>Outside the United States. Location follows the land.</td></tr>
                <tr><td>Tangible personal property physically in the United States, other than the art-on-loan exception the instructions describe</td><td>In the United States.</td></tr>
                <tr><td>Stock of a corporation organized in or under US law, including a 2026 holding of stock in a US regulated investment company</td><td>In the United States, wherever the certificate is kept. The partial look-through for regulated investment companies applies only to deaths after 2004 and before 2012.</td></tr>
                <tr><td>All other corporate stock, including shares of a corporation organized in Canada</td><td>Outside the United States under the general stock rule. Section 2107(b) is a separate expatriate rule on the same page, not this stock rule.</td></tr>
                <tr><td>Units of a Canadian mutual fund trust that holds US stocks</td><td>Not stated. The stock rule is about corporations. The instructions do not say the units are US property because of the stocks inside the trust.</td></tr>
                <tr><td>Life insurance proceeds on the decedent's life</td><td>Outside the United States.</td></tr>
                <tr><td>A deposit with a US bank that is not effectively connected with a US trade or business</td><td>Outside the United States.</td></tr>
            </tbody>
        </table>
    </div>
    <p>Fair market value at death is the value the nonresident page requires, not what was paid. The Form 706-NA instructions allow an alternate valuation date only if the election decreases both the gross estate and the net estate tax, and property sold within six months of death is then valued on the sale date. The same instructions tell you to describe stock with the corporation's name, the number of shares, and the exchange. A Canadian broker's country does not move stock of a US corporation outside the United States. Reporting those shares on Form T1135 while the owner is alive is a different return. That cost test is <a href="/blog/foreign-property-t1135-canada/">Form T1135</a>.</p>

    <h2 id="file">When is Form 706-NA required, and what is the $60,000 figure?</h2>
    <p>The executor files Form 706-NA when the date-of-death value of the decedent's US-situated assets, together with the gift tax specific exemption and the amount of adjusted taxable gifts, exceeds $60,000. Both the nonresident page and the Instructions for Form 706-NA print that threshold, and the nonresident page says it is not indexed for inflation. The gift tax specific exemption, on the instructions, is the amount allowed for gifts made from September 9, 1976, through December 31, 1976. Adjusted taxable gifts are gifts made after December 31, 1976. An estate with no such gifts still measures the US-situated assets against $60,000.</p>
    <p>The return is due nine months after the date of death unless an extension is granted. The nonresident page names Form 4768 as the extension request. The instructions say the tax is paid within nine months of death unless an extension of time to pay was granted. If no executor is appointed, qualified, and acting in the United States, every person in actual or constructive possession of any of the decedent's property is an executor and must file. The instructions prefer one joint return.</p>
    <p>Table A in the Instructions for Form 706 prints a tax of $13,000 on a taxable amount of $60,000. On the unified-credit line, the Instructions for Form 706-NA say the credit allowed is the smaller of the line 6 amount or the maximum unified credit, and that the maximum unified credit is generally $13,000. A treaty can change that credit. The instructions say that if the unified credit is affected by a treaty, see section 2102(b)(3)(A), and they note that the treaty with Canada is one of the treaties to which that section applies. The $13,000 credit is the floor in the treaty formula below. It is not the citizen basic credit of $5,945,800.</p>

    <h2 id="treaty">How does the Canada-US treaty change the unified credit?</h2>
    <p>For a Canadian resident who was not a US citizen, Article XXIX B, paragraph 2, allows a unified credit equal to the greater of two amounts. The first is the amount that bears the same ratio to the credit allowed to the estate of a US citizen as the value of the gross estate situated in the United States bears to the entire gross estate wherever situated. The second is the unified credit allowed to the estate of a nonresident not a citizen under US law, which the Form 706-NA instructions print as generally $13,000. For a death in 2026, the citizen credit in that ratio is the $5,945,800 basic credit in the Instructions for Form 706, before any adjustment for a deceased spousal unused exclusion or for gifts. The treaty credit is then reduced by any credit previously allowed for a gift the individual made. The pro-rata amount is allowed only if all information necessary to verify and compute it is provided.</p>
    <p>The Form 706-NA instructions apply the credit as the smaller of the line 6 amount and the maximum unified credit. A pro-rata credit larger than that line 6 amount does not reduce the amount below zero. The instructions also say to enter the total value of assets outside the United States on line 2 of Part IV, the taxable-estate section, and to support that total with a certified copy of the foreign death-tax return or, if none was filed, a certified copy of the estate inventory and the schedule of debts filed in the foreign proceeding. The worldwide figure is not optional if you want the fraction. Without it, the treaty's own sentence withholds the pro-rata credit, and the credit left is the $13,000 nonresident credit.</p>
    <p>The fraction uses gross estate, not the taxable estate after debts. The numerator is the part situated in the United States at death. The denominator is the entire gross estate wherever situated. A mortgage, a funeral bill, or a Canadian tax bill can be a deduction under the Form 706-NA rules, and those deductions change the tax. They do not, on the treaty's wording, change the ratio. The illustration further down assumes no deductions and no adjusted taxable gifts so the ratio and the tax can be read off Table A. A real file will not look that clean.</p>

    <h2 id="example">What does the prorated credit equal on a stated illustration?</h2>
    <p>On the illustration below, one quarter of the 2026 citizen credit, which is larger than $13,000. The US tax after that credit is $459,350. The inputs are made up. The citizen credit and Table A are the IRS figures for a death in 2026.</p>
    <div class="example-box">
        <p class="did-you-know" data-info-gain>Illustration, not a real estate: a 2026 death, no adjusted taxable gifts, no spouse, and no deductions, with $5,000,000 of stock in corporations organized under US law inside a $20,000,000 worldwide gross estate. One quarter of the $5,945,800 citizen credit is $1,486,450. Table A tax on $5,000,000 is $1,945,800. The treaty credit cuts the US estate tax to $459,350 rather than the $1,932,800 left by the $13,000 nonresident credit alone.</p>
        <p>The worldwide estate is above $1.2 million, so the small-estate exemption discussed below does not remove the US securities. Article XXIX B, paragraph 2(a), is $5,000,000 divided by $20,000,000 times $5,945,800. That product is $1,486,450. Paragraph 2(b) is $13,000. The greater is $1,486,450. Table A in the Instructions for Form 706, on the row for a taxable amount over $1,000,000 prints tax of $345,800 and a rate of 40% on the excess. The excess over $1,000,000 is $4,000,000. Forty percent of $4,000,000 is $1,600,000. The tentative tax is $345,800 plus $1,600,000. That sum is $1,945,800. The instructions allow a unified credit only up to that tax, so the credit used is $1,486,450. The tax after the credit is $459,350. Using only the $13,000 nonresident credit, the tax would be $1,932,800. The difference is the treaty.</p>
        <p>Nothing in that box is a filed return. A deductible mortgage, a marital credit, a prior taxable gift, or a different worldwide value changes the result. The arithmetic is re-checked in the figures log for this page.</p>
    </div>

    <h2 id="spouse">What does the marital credit add, and what does it require you to waive?</h2>
    <p>An extra non-refundable credit, and only if the executor elects it and irrevocably waives any US estate-tax marital deduction. Article XXIX B, paragraphs 3 and 4, allow the credit for property that passes to the surviving spouse and that would have qualified for the US marital deduction if the spouse were a US citizen and the elections were made. The individual must have been, at death, a US citizen or a resident of either country. The spouse must have been a resident of either country. If both were US residents, one or both must have been a Canadian citizen. The Form 706-NA instructions put this on the Canadian marital-credit line and describe the same waiver.</p>
    <p>The credit equals the lesser of two amounts. The first is the unified credit allowed under paragraph 2, or under US law, figured without reducing it for a credit previously allowed on a gift. The second is the US estate tax that would otherwise be imposed on the qualifying property, which the treaty defines as the difference in tax, before credits, from including that property in the taxable estate versus leaving it out. In the illustration above there is no spouse, so this credit is zero. Where it applies, it can shelter a further slice, and it cannot exceed the paragraph 2 credit. A qualified domestic trust is the US-law marital deduction the instructions still describe if you do not elect the treaty credit. Electing both is what the waiver forbids.</p>

    <h2 id="small">When does the $1.2 million rule remove US securities from the tax?</h2>
    <p>When the entire gross estate, wherever situated, of a Canadian resident who was not a US citizen is not more than $1.2 million at death. Article XXIX B, paragraph 8, says the United States may then impose estate tax only on property forming part of the estate if a gain on selling that property would have been taxable by the United States under Article XIII. The Instructions for Form 706-NA describe the same relief as a small-estate exemption, for a worldwide estate of a Canadian resident decedent of not more than $1.2 million, from tax on US securities or certain other US-situs property under the 1995 protocol. They tell you not to list the exempt assets on the US-assets schedule. List them, and their values, in a statement that says you are relying on the treaty, and still include them in the worldwide gross estate.</p>
    <p>Article XIII is what decides which property survives that sentence. Gains on real property situated in the other country may be taxed there. For US real property, the article includes a US real property interest, and it says that definition does not include a share of a company that is not a resident of the United States. Gains on other property are taxable only in the seller's country of residence, with the exceptions the article states for a permanent establishment and for certain former residents. A portfolio share of a US corporation that is not a US real property interest is in that residual category: the gain is taxable only in Canada, so paragraph 8 does not let the United States impose estate tax on it when the estate is at or under $1.2 million. A house or a condo physically in the United States is real property under Article XIII, so the small-estate sentence does not remove the estate tax from it.</p>
    <p>The $1.2 million test is worldwide gross estate, not the US slice, and it is not indexed on the pages read for this article. An estate over that line uses the prorated credit instead. Crossing it by a small amount does not forfeit the credit. It forfeits that securities relief and puts you into the fraction.</p>

    <h2 id="canada">How does Canada tax the same death, and where does the US estate tax go?</h2>
    <p>Canada deems the person to have disposed of each capital property immediately before death for proceeds equal to fair market value, and deems the person who acquires it to have acquired it at that value. That is <a href="${S70}">subsection 70(5) of the Income Tax Act</a>, in the consolidation current to November 12, 2026. <a href="${S70}">Subsection 70(6)</a> changes the proceeds to the adjusted cost base or, for depreciable property of a prescribed class, the lesser of the capital cost and the cost amount, when the property is transferred as a consequence of the death to a spouse or common-law partner who was resident in Canada immediately before the death, or to a trust that meets the conditions in that subsection, and the vesting conditions in that subsection are met. Those paragraphs of subsection 70(5) then do not apply to that property. The return that reports the deemed disposition is the <a href="/blog/final-tax-return-deceased-canada/">final return</a>. This page does not restate its deadlines.</p>
    <p>The US estate tax is not claimed on Form T2209. Article XXIX B, paragraph 6, allows US federal or state estate or inheritance tax as a deduction from the Canadian tax otherwise payable by the individual for the year of death, or by a subsection 70(6) trust when the tax is imposed on the spouse's later death. The Canadian tax it can offset is the tax on income arising in the United States and, where the worldwide gross estate exceeded $1.2 million, income from property situated in the United States. For a US citizen or a former citizen described in the treaty, the US tax Canada will recognize is capped at the estate and inheritance tax that would have been payable if the person had not been a citizen or former citizen. The treaty says this deduction takes into account the deduction for US income tax under Article XXIV. Property is situated in the United States for this paragraph if US estate-tax law treated it that way on March 17, 1995, subject to later changes the competent authorities have agreed to apply.</p>
    <p>A foreign tax credit for income or profits tax paid to another country, on a living person's return, is a different form and a different section of the Act. That calculation is <a href="/blog/foreign-tax-credit-canada/">the foreign tax credit on Form T2209</a>. The two reliefs answer different taxes. Estate tax is paragraph 6. Income tax withheld on a dividend is the credit.</p>
    <p>What you gather follows the instructions, not a broker's estate letter. The worldwide assets have to be valued, because the fraction and the $1.2 million test both use them. The US-situated assets have to be listed with the description the stock and real-estate rules require. Deductions need an itemized schedule. A treaty position needs a statement. If you want the marital credit, the waiver has to be in that file before the qualified-domestic-trust election date the treaty names. None of that is in the Canadian will. The will still matters for who receives the property, which is what makes property "qualifying property" for the marital credit and what makes subsection 70(6) available. Probate and the will are <a href="/blog/estate-planning-wills-poa/">estate planning</a>. The Canadian tax on the transfer of wealth is <a href="/blog/tax-efficient-wealth-transfer/">tax-efficient wealth transfer</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does a Canadian ETF that holds US stocks face US estate tax?</h3>
    <p>The instructions do not say "ETF." Under the general stock rule, shares of a corporation organized outside the United States are situated outside the United States, and that rule does not look through them. Section 2107(b) is a separate rule for an expatriate subject to section 877(b). Units of a Canadian mutual fund trust are not covered by the stock sentence. A US-listed fund that is a corporation organized under US law is stock situated in the United States. The regulated-investment-company look-through does not apply to a death in 2026.</p>
    <h3>Does the $15,000,000 exclusion apply to a Canadian who is not a US citizen?</h3>
    <p>Not as a lump sum. For a death in 2026 it is the citizen basic exclusion that produces the $5,945,800 credit. Article XXIX B multiplies that credit by the US share of the worldwide gross estate, and the estate also keeps the $13,000 credit if that is larger. The result cannot exceed the US estate tax.</p>
    <h3>Is the 2027 exclusion published?</h3>
    <p>Not on the Instructions for Form 706 or the What's new page read for this article. Both print 2026. The instructions say later years will be in annual revenue procedures. Until that procedure exists, the 2027 basic exclusion is not published.</p>
    <h3>Is a return still required if US securities are under the $1.2 million exemption?</h3>
    <p>The instructions tell you how to claim the exemption on Form 706-NA: keep the exempt securities off the US-assets schedule, attach a treaty statement, and include them in the worldwide gross estate. The nonresident page still states a filing threshold of $60,000 of US-situated assets plus the gift items. Read both before deciding the return is unnecessary. US real property is not in the securities exemption.</p>
    <h3>Can the US estate tax be claimed as a Canadian foreign tax credit?</h3>
    <p>Not on the treaty's wording. Paragraph 6 allows it as a deduction from Canadian tax otherwise payable, on the slice of Canadian tax the paragraph describes, for the year of death. Form T2209 is the credit for foreign income or profits tax. The final return is where the deemed disposition is reported.</p>
    <h3>What if the deceased was a US citizen living in Canada?</h3>
    <p>Paragraph 2's prorated credit is for someone other than a US citizen. A citizen's estate uses the citizen exclusion for the year of death. Paragraph 6 then caps the US estate tax that Canada will allow at the tax that would have been payable if the person had not been a US citizen. That cap is a computation, not a reason to skip the US return.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${NR}">IRS: Estate tax for nonresidents not citizens of the United States</a>, reviewed December 6, 2026</li>
        <li><a href="${I706NA}">IRS: Instructions for Form 706-NA</a>, reviewed December 6, 2026</li>
        <li><a href="${I706}">IRS: Instructions for Form 706, including the 2026 basic exclusion, the basic credit, and Table A</a>, reviewed December 6, 2026</li>
        <li><a href="${WHATS}">IRS: What's new, estate and gift tax</a>, reviewed December 6, 2026</li>
        <li><a href="${TREATY}">Finance Canada: Convention between Canada and the United States, consolidated, Article XIII and Article XXIX B</a>, reviewed December 6, 2026</li>
        <li><a href="${S70}">Justice Laws: Income Tax Act, section 70</a>, current to 2026-11-12, reviewed December 6, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account</a></li>
        <li><a href="/blog/buying-us-stocks-from-canada/">Buying US stocks from Canada</a></li>
        <li><a href="/blog/should-canadians-sell-us-stocks/">Should Canadians sell US stocks?</a></li>
        <li><a href="/blog/vfv-vs-voo-canadians/">VFV versus VOO</a></li>
        <li><a href="/blog/foreign-property-t1135-canada/">Form T1135 and foreign property</a></li>
        <li><a href="/blog/foreign-tax-credit-canada/">The foreign tax credit on Form T2209</a></li>
        <li><a href="/blog/final-tax-return-deceased-canada/">The final return when someone dies</a></li>
        <li><a href="/blog/estate-planning-wills-poa/">Wills and powers of attorney</a></li>
        <li><a href="/blog/tax-efficient-wealth-transfer/">Tax-efficient wealth transfer</a></li>
        <li><a href="/blog/american-depositary-receipts-canada/">American depositary receipts for Canadians</a></li>
        <li><a href="/blog/international-investing-risks-canadians/">International investing risks for Canadians</a></li>
        <li><a href="/blog/usd-traded-securities-canadian-exchanges/">USD-traded securities on Canadian exchanges</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The account you hold a US fund in is decided while you are alive.</strong></p>
        <p>The Canadian Investing Guide covers every registered account, the order to fill them, and what to hold in each. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/us-citizen-living-in-canada-taxes/">U.S. citizens living in Canada: what to file on both sides</a> &middot; <a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account</a> &middot; <a href="/blog/buying-us-stocks-from-canada/">Buying US stocks from Canada</a> &middot; <a href="/blog/final-tax-return-deceased-canada/">The final return when someone dies</a> &middot; <a href="/blog/foreign-tax-credit-canada/">Foreign tax credit on Form T2209</a></p>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const usEstateTaxCanadiansPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'us-global',
  slug: 'us-estate-tax-canadians',
  title: 'US Estate Tax for Canadians: Who Owes It and How the Treaty Helps',
  excerpt:
    'Who files US Form 706-NA, which assets are US-situated, the 2026 exclusion and the $60,000 nonresident threshold, and how the Canada-US treaty prorates the credit.',
  content,
});
