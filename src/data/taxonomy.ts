/**
 * Subcategory taxonomy (content strategy §3c): 57 subcategories across the 9 categories.
 *
 * - SUBCATEGORIES feeds CATEGORIES in src/lib/site.ts (hub pages, breadcrumbs, sitemap, llms.txt).
 * - HUB_CONTENT is the answer-first intro and "start here" path on each hub page.
 * - PILLAR_SLUGS are the one pillar guide per category that sits at the category root (no subcategory).
 * - SUBCATEGORY_ASSIGNMENTS sets the subcategory of live posts whose record has none.
 *   New posts set `subcategory` on the record instead.
 *
 * Subcategory is metadata only: post URLs stay /blog/<slug>/. Renaming a hub slug changes its URL
 * and needs a 301 and Andrew's OK.
 */
export type SubcategoryRecord = {
  slug: string;
  name: string;
  pageTitle: string;
  metaDescription: string;
  description: string;
};

export const SUBCATEGORIES: Record<string, SubcategoryRecord[]> = {
  "investing": [
    {
      slug: "passive-etf",
      name: "Passive ETF Investing",
      pageTitle: "Passive ETF Investing in Canada",
      metaDescription:
        "Couch Potato-style investing for Canadians: all-in-one ETFs, model portfolios by risk level, asset location, rebalancing, and staying invested in a crash.",
      description: "All-in-one ETFs, model portfolios, asset location, and holding on in a crash.",
    },
    {
      slug: "dividend-investing",
      name: "Dividend Investing",
      pageTitle: "Dividend Investing in Canada",
      metaDescription:
        "Dividend income for Canadians: the dividend tax credit by province, banks, utilities, pipelines and telcos, DRIPs, yield traps, and covered-call ETFs.",
      description: "Dividend tax credit, banks, utilities, pipelines, and income that lasts.",
    },
    {
      slug: "stock-picking",
      name: "Stock Picking",
      pageTitle: "DIY Stock Picking in Canada",
      metaDescription:
        "Picking stocks for total return in Canada: reading filings, valuation basics, Canadian vs US stocks, position sizing, when to sell, and ACB records.",
      description: "Analyzing a business, valuation, sizing, selling, and ACB records.",
    },
    {
      slug: "hands-off",
      name: "Hands-Off Investing",
      pageTitle: "Hands-Off Investing in Canada",
      metaDescription:
        "Robo-advisors, bank advisors, mutual funds, and fee-only planners in Canada: what you really pay, questions to ask, red flags, and how to switch.",
      description: "Robo-advisors, advisors, and planners: what you pay and how to choose.",
    },
    {
      slug: "brokerages-platforms",
      name: "Brokerages & Platforms",
      pageTitle: "Canadian Online Brokerages and Investing Platforms",
      metaDescription:
        "Choosing a Canadian online brokerage: fees, USD accounts, FX conversion, Norbert's Gambit, account protection and switching platforms.",
      description: "Choosing and using an online brokerage: fees, FX, protection and transfers.",
    },
    {
      slug: "accounts-asset-location",
      name: "Accounts & Asset Location",
      pageTitle: "Investing Accounts and Asset Location in Canada",
      metaDescription:
        "Which investing account to open and fund first in Canada: TFSA, RRSP, FHSA, RESP, corporate and taxable accounts, and which investments go where.",
      description: "Which account first, how to fund it, and which investment goes in which account.",
    },
    {
      slug: "fixed-income-cash",
      name: "Bonds, GICs & Cash in a Portfolio",
      pageTitle: "Bonds, GICs and Cash in a Canadian Portfolio",
      metaDescription:
        "The safe side of a Canadian portfolio: bond ETFs, GICs, high-interest savings ETFs and cash, how each is taxed and where each belongs.",
      description: "Bond ETFs, GICs and cash as part of an investment portfolio.",
    },
    {
      slug: "us-global",
      name: "US & Global Investing",
      pageTitle: "US and Global Investing for Canadians",
      metaDescription:
        "Investing outside Canada: US-listed vs Canadian-listed ETFs, foreign withholding tax by account, Norbert's Gambit, currency and estate considerations.",
      description: "US and international holdings: withholding tax, currency and listing choices.",
    },
  ],
  "taxes": [
    {
      slug: "brackets-basics",
      name: "Tax Brackets & How Tax Works",
      pageTitle: "Canadian Tax Brackets and How Income Tax Works",
      metaDescription:
        "How Canadian income tax works: federal and provincial brackets, marginal vs average rates, take-home pay, bonus and severance withholding, and AMT.",
      description: "Brackets, marginal rates, take-home pay and why withholding differs from what you owe.",
    },
    {
      slug: "credits-deductions",
      name: "Credits & Deductions",
      pageTitle: "Canadian Tax Credits and Deductions",
      metaDescription:
        "Canadian tax credits and deductions explained: what qualifies, refundable vs non-refundable, medical, donations, family credits and income splitting.",
      description: "What you can claim, what each claim is worth, and the ones people miss.",
    },
    {
      slug: "registered-accounts-tax",
      name: "TFSA, RRSP & FHSA Tax Rules",
      pageTitle: "TFSA, RRSP and FHSA Tax Rules in Canada",
      metaDescription:
        "Tax rules for the TFSA, RRSP, spousal RRSP and FHSA: contribution room, deductions, withdrawals, over-contribution penalties and which account comes first.",
      description: "Contribution room, deductions, withdrawals and penalties for the registered accounts.",
    },
    {
      slug: "investment-tax",
      name: "Investment & Capital Gains Tax",
      pageTitle: "Investment and Capital Gains Tax in Canada",
      metaDescription:
        "How investment income is taxed in Canada: capital gains, dividends, interest, crypto and employee equity, with worked examples and planning moves.",
      description: "Capital gains, dividends, interest, crypto and equity compensation.",
    },
    {
      slug: "self-employed-business-tax",
      name: "Self-Employed & Small Business Tax",
      pageTitle: "Self-Employed and Small Business Tax in Canada",
      metaDescription:
        "Tax for freelancers, side hustlers and small business owners in Canada: T2125, instalments, GST/HST, incorporating, salary vs dividends and holdcos.",
      description: "T2125, instalments, GST/HST, incorporation and paying yourself.",
    },
    {
      slug: "life-events-estates",
      name: "Life Events & Estates",
      pageTitle: "Tax for Life Events and Estates in Canada",
      metaDescription:
        "Tax when life changes in Canada: marriage and common-law status, children, retirement, inheritance, gifts to family and the final return after a death.",
      description: "Marriage, kids, retirement, gifts, inheritance and the final return.",
    },
    {
      slug: "filing-cra",
      name: "Filing, CRA & Disputes",
      pageTitle: "Filing Your Return and Dealing With the CRA",
      metaDescription:
        "Filing your Canadian tax return: deadlines, tax software, records, CRA My Account, audits, changing a return and working with a tax professional.",
      description: "Deadlines, software, records, audits and changing a return.",
    },
    {
      slug: "forms-slips",
      name: "CRA Forms, Lines & Slips",
      pageTitle: "CRA Forms, Lines and Slips Explained",
      metaDescription:
        "Line-by-line guides to CRA forms, return lines and tax slips, with filled-in illustrative examples, common errors and links to the official form.",
      description: "Field-by-field walkthroughs of CRA forms, lines and slips.",
    },
  ],
  "real-estate": [
    {
      slug: "first-time-buyers",
      name: "First-Time Buyers",
      pageTitle: "First-Time Home Buyers in Canada",
      metaDescription:
        "First-time home buyer guides for Canada: FHSA, Home Buyers' Plan, GST/HST rebates, rent vs buy, and the order of operations from saving to closing.",
      description: "FHSA, HBP, rebates, rent vs buy and the order of operations.",
    },
    {
      slug: "mortgages-renewal",
      name: "Mortgages & Renewal",
      pageTitle: "Mortgages and Mortgage Renewal in Canada",
      metaDescription:
        "Canadian mortgage guides: fixed vs variable, the stress test, CMHC insurance, prepayment and penalties, renewal and switching lenders.",
      description: "Choosing, prepaying and renewing a Canadian mortgage.",
    },
    {
      slug: "heloc-smith-manoeuvre",
      name: "HELOC & Smith Manoeuvre",
      pageTitle: "HELOCs and the Smith Manoeuvre in Canada",
      metaDescription:
        "Home equity lines of credit and the Smith Manoeuvre in Canada: readvanceable mortgages, interest deductibility, cash damming and the risks.",
      description: "HELOCs, readvanceable mortgages and making interest deductible.",
    },
    {
      slug: "closing-costs-transfer-tax",
      name: "Closing Costs & Land Transfer Tax",
      pageTitle: "Closing Costs and Land Transfer Tax in Canada",
      metaDescription:
        "Closing costs when buying a home in Canada: land transfer tax by province, municipal taxes, first-time buyer rebates, legal fees and other costs.",
      description: "Land transfer tax by province and the other costs due on closing.",
    },
    {
      slug: "landlords-rental",
      name: "Landlords & Rental Property",
      pageTitle: "Landlords and Rental Property in Canada",
      metaDescription:
        "Rental property in Canada: deductions and CCA, principal residence vs rental, REITs vs direct ownership, multi-property math and incorporating.",
      description: "Rental property tax, cash flow, and when to own more than one.",
    },
    {
      slug: "selling-downsizing",
      name: "Selling, Moving & Downsizing",
      pageTitle: "Selling, Moving and Downsizing in Canada",
      metaDescription:
        "Selling a home in Canada: the principal residence exemption, selling costs, moving, and downsizing in retirement.",
      description: "Selling a home, moving, and downsizing.",
    },
  ],
  "credit-cards": [
    {
      slug: "cash-back",
      name: "Cash Back Cards",
      pageTitle: "Best Cash Back Credit Cards in Canada 2026: Top Picks & Rates",
      metaDescription:
        "Compare the best cash back credit cards in Canada for 2026: grocery, gas, no-fee and everyday rates. Issuer fees checked December 22, 2026.",
      description: "Best cash back cards in Canada for 2026, ranked by groceries, gas, no annual fee and everyday spend.",
    },
    {
      slug: "travel-points",
      name: "Travel Rewards & Points",
      pageTitle: "Best Travel, Airline and Air Miles Cards in Canada",
      metaDescription:
        "Best travel, airline and Air Miles cards in Canada for 2026. Aeroplan, WestJet and Blue Rewards picks, with issuer fees checked December 22, 2026.",
      description: "Best travel, airline and Air Miles cards, with the guide that owns each pick.",
    },
    {
      slug: "no-fee-student-newcomer",
      name: "No-Fee, Student & Newcomer Cards",
      pageTitle: "No-Fee, Student and Newcomer Credit Cards in Canada",
      metaDescription:
        "No annual fee credit cards, student cards and cards for newcomers to Canada: what you can qualify for, what each earns and how to build credit.",
      description: "Cards with no annual fee, and cards you can get as a student or newcomer.",
    },
    {
      slug: "credit-score-building",
      name: "Credit Scores & Rebuilding",
      pageTitle: "Credit Scores and Rebuilding Credit in Canada",
      metaDescription:
        "How credit scores work in Canada: Equifax and TransUnion, utilization, applications, secured cards and the steps that rebuild a credit file.",
      description: "How Canadian credit scores work and how to raise or rebuild one.",
    },
    {
      slug: "premium-travel-perks",
      name: "Premium Cards & Travel Perks",
      pageTitle: "Premium Credit Cards and Travel Perks in Canada",
      metaDescription:
        "Premium credit cards in Canada: lounge access, travel insurance, travel credits and portals, and when an annual fee actually pays for itself.",
      description: "Premium cards, lounges, travel insurance and whether the fee pays off.",
    },
    {
      slug: "balance-transfer-low-interest",
      name: "Balance Transfer & Low-Interest Cards",
      pageTitle: "Balance Transfer and Low-Interest Credit Cards in Canada",
      metaDescription:
        "Balance transfer and low-interest credit cards in Canada: promo rates, transfer fees, what happens after the promo ends, and when a loan is cheaper.",
      description: "Moving card debt to a lower rate, and what it really costs.",
    },
    {
      slug: "card-strategy",
      name: "Card Strategy & Business Cards",
      pageTitle: "Credit Card Strategy and Business Cards in Canada",
      metaDescription:
        "Credit card strategy in Canada: welcome bonuses, minimum spend, card stacks by persona, business cards for sole props and corporations, and rewards math.",
      description: "Welcome bonuses, card stacks, business cards and the rewards math.",
    },
  ],
  "retirement": [
    {
      slug: "retirement-planning",
      name: "Retirement Planning",
      pageTitle: "Retirement Planning in Canada",
      metaDescription:
        "Retirement planning in Canada: how much you need, planning by age, TFSA vs RRSP for retirement, healthcare and long-term care costs, and mistakes to avoid.",
      description: "How much you need, planning by age, and the costs people underestimate.",
    },
    {
      slug: "decumulation-rrif",
      name: "Withdrawals & RRIFs",
      pageTitle: "Retirement Withdrawals and RRIFs in Canada",
      metaDescription:
        "Turning savings into retirement income in Canada: RRSP to RRIF conversion, RRIF minimums, withdrawal order, meltdown strategies, annuities and pension splitting.",
      description: "Withdrawal order, RRIF rules, annuities and pension income splitting.",
    },
    {
      slug: "pensions-lira",
      name: "Pensions & LIRAs",
      pageTitle: "Workplace Pensions and LIRAs in Canada",
      metaDescription:
        "Workplace pensions in Canada: defined benefit vs defined contribution, commuted value decisions, LIRAs and LIFs, and unlocking rules by province.",
      description: "DB vs DC pensions, commuted values, LIRAs and unlocking.",
    },
    {
      slug: "cpp-oas-timing",
      name: "CPP & OAS Timing",
      pageTitle: "CPP and OAS Timing Decisions",
      metaDescription:
        "When to take CPP and OAS: the cost of starting early, the reward for waiting, the OAS clawback, GIS, and how timing fits your withdrawal plan.",
      description: "When to start CPP and OAS, and the clawback.",
    },
    {
      slug: "estate-legacy",
      name: "Estate & Legacy",
      pageTitle: "Estate Planning and Legacy in Canada",
      metaDescription:
        "Estate planning in Canada: wills and powers of attorney, beneficiaries, probate fees by province, tax-efficient wealth transfer and digital assets.",
      description: "Wills, beneficiaries, probate and passing on wealth tax-efficiently.",
    },
    {
      slug: "early-retirement",
      name: "Early Retirement & Lifestyle",
      pageTitle: "Early Retirement and Retirement Lifestyle in Canada",
      metaDescription:
        "Early retirement in Canada: FIRE bridge years, CPP impact, retiring at 55, and building a retirement you actually enjoy.",
      description: "Retiring early, the bridge years, and a retirement worth having.",
    },
  ],
  "budgeting-saving": [
    {
      slug: "savings-gics-cash",
      name: "Savings Accounts, GICs & Cash",
      pageTitle: "Savings Accounts, GICs and Cash in Canada",
      metaDescription:
        "Where to keep cash in Canada: high-interest savings accounts, GICs and GIC ladders, cash ETFs and T-bills, with rates dated and CDIC rules explained.",
      description: "High-interest savings, GICs, cash ETFs and where short-term money belongs.",
    },
    {
      slug: "banking",
      name: "Banking & Accounts",
      pageTitle: "Banking and Chequing Accounts in Canada",
      metaDescription:
        "Everyday banking in Canada: no-fee chequing accounts, deposit insurance (CDIC) coverage, and choosing between big banks, online banks and fintechs.",
      description: "Chequing accounts, fees and deposit insurance.",
    },
    {
      slug: "debt-payoff",
      name: "Debt Payoff & Credit Repair",
      pageTitle: "Paying Off Debt in Canada",
      metaDescription:
        "Paying off debt in Canada: whether to pay debt or invest, payoff order, consolidation, consumer proposals vs bankruptcy, and rebuilding afterwards.",
      description: "Payoff order, debt vs investing, and options when debt is unmanageable.",
    },
    {
      slug: "budgeting-systems",
      name: "Budgeting Systems & Apps",
      pageTitle: "Budgeting Systems and Apps for Canadians",
      metaDescription:
        "Budgeting systems for Canadian households: cash flow systems, fixed-cost audits, couples' money systems, automation and budgeting apps.",
      description: "Cash-flow systems, automation, couples' money and budgeting apps.",
    },
    {
      slug: "saving-goals",
      name: "Saving Goals & Emergency Funds",
      pageTitle: "Saving Goals and Emergency Funds in Canada",
      metaDescription:
        "Saving goals for Canadians: how big an emergency fund should be, where to keep it, saving-rate targets that work with Canadian housing and tax.",
      description: "Emergency funds and saving-rate targets that work in Canada.",
    },
  ],
  "earning-more": [
    {
      slug: "employee",
      name: "Employee",
      pageTitle: "Earning More as an Employee in Canada",
      metaDescription:
        "Raises, job offers, severance, overtime, and remote pay for Canadians who earn a salary.",
      description: "Raises, offers, severance, and the pay stub.",
    },
    {
      slug: "entrepreneur",
      name: "Entrepreneur",
      pageTitle: "Earning More as an Entrepreneur in Canada",
      metaDescription:
        "Freelance rates, business registration, first clients, self-employed EI, and raising prices in Canada.",
      description: "Rates, registration, clients, and getting paid.",
    },
    {
      slug: "side-hustles",
      name: "Side Hustles",
      pageTitle: "Side Hustles in Canada",
      metaDescription:
        "Side hustles with published earnings, Marketplace sales, platform reporting, reselling, and creator income.",
      description: "Extra income, and whether it still pays.",
    },
    {
      slug: "career-employment-rights",
      name: "Employment Standards & Rights",
      pageTitle: "Employment Standards and Workers' Rights in Canada",
      metaDescription:
        "Employment standards in Canada: overtime, statutory holiday pay, termination and severance minimums, pay transparency and workplace rights by province.",
      description: "Overtime, stat pay, termination rules and pay transparency by province.",
    },
    {
      slug: "creator-online-income",
      name: "Creator & Online Income",
      pageTitle: "Creator and Online Income in Canada",
      metaDescription:
        "Earning online in Canada: creator income from YouTube and other platforms, digital products, affiliate income and what the CRA expects.",
      description: "Creator platforms, digital products and other online income.",
    },
  ],
  "insurance": [
    {
      slug: "life-insurance",
      name: "Life Insurance",
      pageTitle: "Life Insurance in Canada",
      metaDescription:
        "Life insurance in Canada: how much you need, term vs whole life, cost by age, group vs personal coverage, buying online or through a broker.",
      description: "How much life insurance you need, which kind, and where to buy it.",
    },
    {
      slug: "income-protection",
      name: "Disability & Critical Illness",
      pageTitle: "Disability and Critical Illness Insurance in Canada",
      metaDescription:
        "Protecting your income in Canada: disability insurance, critical illness insurance, group plan gaps and coverage for the self-employed.",
      description: "Disability and critical illness insurance, and the gaps in group plans.",
    },
    {
      slug: "health-dental",
      name: "Health & Dental Insurance",
      pageTitle: "Health and Dental Insurance in Canada",
      metaDescription:
        "Private health and dental insurance in Canada: what provincial plans don't cover, coverage for the self-employed and early retirees.",
      description: "Private health and dental coverage beyond the provincial plan.",
    },
    {
      slug: "travel-insurance",
      name: "Travel Insurance",
      pageTitle: "Travel Insurance for Canadians",
      metaDescription:
        "Travel medical insurance for Canadians: what provincial plans cover abroad, stability clauses, snowbird coverage and credit card travel insurance.",
      description: "Travel medical coverage, stability clauses and snowbird policies.",
    },
    {
      slug: "auto-insurance",
      name: "Auto Insurance",
      pageTitle: "Car Insurance in Canada",
      metaDescription:
        "Car insurance in Canada: public vs private systems by province, how to lower premiums, discounts, deductibles and optional coverages.",
      description: "Public and private car insurance by province, and how to pay less.",
    },
    {
      slug: "home-tenant",
      name: "Home & Tenant Insurance",
      pageTitle: "Home and Tenant Insurance in Canada",
      metaDescription:
        "Home, condo and tenant insurance in Canada: coverage gaps, water damage, liability, rentals and how to avoid paying for the same risk twice.",
      description: "Home, condo and tenant coverage and the gaps that cause denied claims.",
    },
  ],
  "government-benefits": [
    {
      slug: "family-child",
      name: "Family & Child Benefits",
      pageTitle: "Family and Child Benefits in Canada",
      metaDescription:
        "Canada Child Benefit and family benefits: who qualifies, how adjusted family net income and the July reset change payments, and what to file.",
      description: "The Canada Child Benefit and other benefits for families.",
    },
    {
      slug: "seniors-cpp-oas",
      name: "Seniors: CPP, OAS & GIS",
      pageTitle: "Seniors' Benefits: CPP, OAS and GIS",
      metaDescription:
        "Seniors' benefits in Canada: how much CPP you'll get, OAS eligibility and deferral, GIS, how they stack with other income, and how to apply.",
      description: "How CPP, OAS and GIS work, how much they pay and how to apply.",
    },
    {
      slug: "disability",
      name: "Disability Benefits",
      pageTitle: "Disability Benefits and Credits in Canada",
      metaDescription:
        "Disability benefits in Canada: the disability tax credit (T2201), the Canada Disability Benefit, the RDSP, and how the programs connect.",
      description: "The disability tax credit, the Canada Disability Benefit and the RDSP.",
    },
    {
      slug: "employment-insurance",
      name: "Employment Insurance",
      pageTitle: "Employment Insurance in Canada",
      metaDescription:
        "Employment Insurance in Canada: regular and special benefits, how much EI pays, how other income affects it, and how to apply.",
      description: "EI regular and special benefits, amounts and earnings while on claim.",
    },
    {
      slug: "credits-low-income",
      name: "Credits & Low-Income Benefits",
      pageTitle: "Tax-Delivered Credits and Low-Income Benefits in Canada",
      metaDescription:
        "Benefits paid through your tax return: the GST/HST and groceries benefit, the Canada Workers Benefit, dental care, payment dates and how benefits stack.",
      description: "Benefits and credits delivered through the tax return, and when they pay.",
    },
    {
      slug: "provincial-programs",
      name: "Provincial Programs",
      pageTitle: "Provincial Benefit Programs in Canada",
      metaDescription:
        "Provincial and territorial benefits in Canada: how provincial programs test income and residency, and first-home programs beyond the FHSA.",
      description: "Provincial and territorial programs and how their tests work.",
    },
  ],
};

export type HubQuickPick = {
  job: string;
  pick: string;
  href: string;
  fee: string;
  note: string;
};

export type HubContent = {
  /** 150–300 words, answer first: who the hub is for and how to use it. */
  intro: string[];
  /** The questions this hub helps the reader decide (shown as a list under the intro). */
  decisions: string[];
  /** 3–5 post slugs in reading order (fewer while the hub is small). */
  startHere: string[];
  /** Optional as-of date for this hub, YYYY-MM-DD. */
  updated?: string;
  /** Optional short comparison that points at the spoke that owns the pick. */
  quickPicks?: {
    caption: string;
    rows: HubQuickPick[];
  };
  /** Optional extra links under the intro, used when a spoke does not exist yet. */
  related?: { href: string; label: string }[];
};

export const HUB_CONTENT: Record<string, HubContent> = {
  "investing/passive-etf": {
    intro: [
      "Passive ETF investing means owning the whole market at low cost and letting time do the work. This hub is for Canadians who want a written stock-and-bond mix, one or a few low-fee ETFs, and a plan they can follow in a bad year.",
      "Start with the DIY ETF portfolio guide, then compare all-in-one ETFs against building your own. The guides cover asset location across the TFSA, RRSP, FHSA and taxable accounts, rebalancing, and how to stay invested when markets fall. Fund facts come from the providers' own pages with the date they were checked.",
      "Choosing a brokerage and the accounts themselves are covered in their own hubs; read them alongside this one.",
    ],
    decisions: ["Which all-in-one ETF matches my risk level?", "VGRO or XGRO for an 80/20 mix?", "Should I hold one fund or build my own mix?", "Which ETF goes in which account?", "How and when should I rebalance?"],
    startHere: ["best-all-in-one-etfs-canada", "vgro-vs-xgro-canada"],
  },
  "investing/dividend-investing": {
    intro: [
      "Dividend investing is about building income you can live on, and in Canada it comes with a tax advantage: eligible dividends from Canadian companies get the dividend tax credit in a taxable account. This hub is for investors who want that income to last.",
      "The guides explain the dividend tax credit by province, how to judge a payout before trusting it, DRIPs, yield traps, sector concentration in banks, utilities, pipelines and telcos, and where covered-call ETFs fit. Rules are linked to the CRA and company figures to the issuer's own filings.",
      "If you are unsure whether income or total return suits you, the passive ETF hub is the comparison point.",
    ],
    decisions: ["How much does the dividend tax credit save me in my province?", "Is this dividend safe, or a yield trap?", "Should I use a DRIP?", "Where do covered-call ETFs fit, if anywhere?"],
    startHere: [],
  },
  "investing/stock-picking": {
    intro: [
      "Stock picking is buying individual businesses for total return. This hub is for DIY investors who want to analyze a company properly, size positions so one mistake doesn't sink the portfolio, and keep the records the CRA expects.",
      "The guides cover reading filings on SEDAR+ and EDGAR, valuation basics, Canadian versus US stocks, position sizing, when to sell, and tracking adjusted cost base. They show methods, not tips: no guide here tells you what to buy.",
      "If most of your money should be in index funds with a smaller picking sleeve, read the passive ETF hub first.",
    ],
    decisions: ["How do I read a company's filings?", "How big should one position be?", "When should I sell?", "How do I track adjusted cost base for the CRA?"],
    startHere: [],
  },
  "investing/hands-off": {
    intro: [
      "Hands-off investing means paying someone else to build and manage the portfolio: a robo-advisor, a bank advisor, a mutual fund or a fee-only planner. This hub is for Canadians who want that help and want to know exactly what it costs.",
      "The guides compare what each option really charges, the questions to ask before you sign, red flags, how complaints work, and how to switch without triggering tax in a taxable account. Fees come from the providers' own disclosure pages with the date checked.",
      "If you are weighing doing it yourself instead, the passive ETF hub shows the low-maintenance DIY path.",
    ],
    decisions: ["What does a robo-advisor or advisor really cost me?", "Which questions should I ask before signing?", "What are the red flags?", "How do I switch without triggering tax?", "How does a fee-only planner charge, and is the fee deductible?", "How do I read a CRM3 total-cost report?", "What do mutual-fund MER, trailers and the DSC ban mean?", "How do I switch advisors without a tax hit?", "How does a robo-advisor compare with a bank advisor?"],
    startHere: ["fee-only-financial-planner-canada", "crm3-total-cost-reporting-canada", "mutual-fund-mer-and-trailing-commissions-canada", "switching-financial-advisors-canada", "robo-advisor-vs-bank-advisor-canada", "robo-advisor-vs-financial-advisor-canada", "best-robo-advisors-canada"],
  },
  "investing/brokerages-platforms": {
    intro: [
      "Your brokerage decides what you pay to buy, hold and convert currency, and how easy your accounts are to manage. This hub is for Canadians choosing a first online brokerage or deciding whether to switch.",
      "Start with the best-brokerages guide, then the head-to-head comparisons. The guides explain trading and account fees, USD accounts and conversion costs, what CIPF protection covers, and how a transfer between institutions works. Every fee comes from the brokerage's own fee page with the date it was checked, and the pages say plainly that a commission to this site never changes a ranking.",
      "Once you've picked a platform, the accounts hub covers which account to open first.",
    ],
    decisions: ["Which brokerage is cheapest for how I invest?", "Do I need a USD account?", "What does CIPF protection cover?", "How do I transfer accounts between brokerages?", "When is interest on a margin debit deductible?"],
    startHere: ["best-online-brokerages-canada", "margin-investing-canada", "wealthsimple-vs-questrade", "questrade-vs-interactive-brokers-canada", "cipf-vs-cdic-online-broker-canada"],
  },
  "investing/accounts-asset-location": {
    intro: [
      "This hub is about the containers: which account to open, which to fund first, and which investment belongs in which account. Getting the order right can matter as much as the investments themselves, because each account is taxed differently on the way in, while you hold, and on the way out.",
      "The guides cover TFSA contribution timing, corporate versus personal investing, and how to place investments across accounts so tax and foreign withholding land where they cost least. The tax rules for each account live in the Taxes hub for TFSA, RRSP and FHSA rules; these guides focus on opening, funding and investing.",
      "If you haven't chosen a brokerage yet, start with the brokerages hub.",
    ],
    decisions: ["Which account should I open first?", "RRSP or TFSA at my income?", "When in the year should I contribute to my TFSA?", "Should I invest personally or through my corporation?", "Which investment belongs in which account?", "How do I move a TFSA or RRSP to another brokerage without using contribution room?", "Can a crypto ETF go in a TFSA or RRSP?"],
    startHere: ["transfer-tfsa-rrsp-between-brokerages", "crypto-etfs-tfsa-canada", "tfsa-contribution-optimization", "rrsp-or-tfsa-by-income", "how-to-open-tfsa", "tfsa-withdrawal-rules", "investing-when-leaving-canada-tfsa-rrsp", "corporate-vs-personal-investing-canada"],
  },
  "investing/fixed-income-cash": {
    intro: [
      "Every portfolio has a safe side, and this hub is about choosing it: bond ETFs, GICs, high-interest savings ETFs and plain cash. Each one behaves differently when rates move, and interest is fully taxable in a taxable account, so where you hold it matters.",
      "Guides in this hub compare the options by what they do in a portfolio, not by headline yield. Rates and fund facts come from the issuer's own page with the date checked, because they change often. Start with how a bond's coupon differs from its yield, then the choice between a bond ETF and a single maturity, a GIC and a bond ETF, a bond ladder, and how a preferred-share dividend is taxed. For cash you will spend soon, the Budgeting & Saving hub for savings accounts and GICs is the better starting point.",
      "New guides are being added to this hub.",
    ],
    decisions: ["How much of my portfolio should be bonds or cash?", "Bond ETF or GIC ladder?", "How is interest taxed in each account?", "Where does a high-interest savings ETF fit?", "How does a treasury bill differ from a GIC or a savings account?", "What happened when Canada stopped issuing real return bonds?", "How is a strip bond taxed in a year when it pays no cash?", "What is the difference between a bond's coupon and its yield?", "Does a bond ETF mature?", "Is a GIC or a bond ETF CDIC-insured?", "How do I build a bond ladder?", "How is a preferred-share dividend taxed?"],
    startHere: ["how-bonds-work-canada", "bond-etfs-vs-individual-bonds-canada", "gic-vs-bond-etf-canada", "preferred-shares-canada", "bond-ladder-canada", "strip-bonds-canada", "treasury-bills-canada", "real-return-bonds-canada"],
  },
  "investing/us-global": {
    intro: [
      "Most of the world's stock market is outside Canada, so most portfolios hold US and international investments. This hub covers the costs that come with that: foreign withholding tax that depends on the account, currency conversion, and the choice between US-listed and Canadian-listed funds.",
      "Start with the withholding tax guide, which shows what is lost in each account type, then the Norbert's Gambit walkthrough for converting currency cheaply. Tax rules link to the CRA and treaty sources, and conversion costs come from the brokerages' own pages.",
      "Account choice and brokerage choice are covered in their own hubs; this hub assumes you've made those decisions.",
    ],
    decisions: ["How much foreign withholding tax do I lose in each account?", "US-listed or Canadian-listed ETF?", "How do I convert currency cheaply?", "Do US holdings create estate issues?", "Who files a US estate tax return on US stocks or US real estate?", "How does the CRA's $200 rule apply to foreign currency gains?", "Which exchange rates do I use for foreign investments?", "What is an ADR and what fees does it carry?", "What risks come with investing internationally?", "What does a \".U\" symbol mean on a Canadian exchange?"],
    startHere: ["us-withholding-tax-by-account-canada", "norberts-gambit-canada-guide", "foreign-currency-gains-losses-canada", "exchange-rates-for-foreign-investments-tax-canada", "american-depositary-receipts-canada", "international-investing-risks-canadians", "usd-traded-securities-canadian-exchanges", "us-estate-tax-canadians"],
  },
  "taxes/brackets-basics": {
    intro: [
      "Start here if you want to know what a raise, a bonus or an RRSP contribution actually does to your tax bill. Canada taxes income in layers: a federal set of brackets plus your province's own brackets, and the rate that matters for most decisions is the marginal rate on the next dollar, not the average rate on all of them.",
      "The guides in this hub explain how the layers stack, how to read take-home pay by province, why a bonus or severance cheque looks over-taxed at source and then settles on the return, and when the alternative minimum tax applies. Every rate is tied to the CRA or the province's own page for the tax year named, and the income tax calculator lets you run your own numbers.",
      "Read this hub before the account and credit hubs: once you know your marginal rate, the RRSP-versus-TFSA question and the value of each credit become arithmetic instead of opinion.",
    ],
    decisions: ["Will a raise that crosses a bracket cut my take-home pay?", "What is my marginal tax rate in my province?", "How much of a raise or bonus do I actually keep?", "Why was so much withheld from my bonus or severance?", "Could the alternative minimum tax apply to me?", "What is the basic personal amount worth on my return?", "Does the Quebec abatement reduce my federal tax?"],
    startHere: ["raise-higher-tax-bracket-myth-canada", "basic-personal-amount-canada", "quebec-abatement-canada", "federal-tax-brackets", "provincial-tax-rates", "canada-income-tax-calculator", "salary-after-tax-by-province-canada"],
  },
  "taxes/credits-deductions": {
    intro: [
      "This hub is for the line-by-line question: what can I claim, and what is it worth? A deduction lowers taxable income, so it is worth your marginal rate. Most federal credits are non-refundable and are worth the lowest federal rate on the amount, so the same dollar of expense can be worth very different amounts depending on which kind of claim it is.",
      "The guides cover employee deductions, the credits people most often miss, medical expenses, charitable donations (including donating securities), family credits, and the income-splitting tools that are still allowed between spouses. Each one names the tax year, links the CRA page that sets the rule, and shows a worked example so you can see the dollar effect before you file.",
      "If you are filing for a family or a retiree, read the credits guides together: several claims can be transferred or pooled, and the order you claim them in changes the total.",
    ],
    decisions: ["Which deductions and credits can I claim this year?", "Is a deduction or a credit worth more to me?", "Can I deduct a move, or a required home office, and what is the claim limited to?", "Should my spouse or I claim medical expenses and donations?", "Which income-splitting moves are still allowed?", "Who can I claim the Canada caregiver credit for, and which line is it?", "Who has to claim the child care expense deduction?", "Should I claim, transfer, or carry forward a tuition credit?", "Who can claim the home buyers' amount, and what is a full claim worth?", "What home renovations qualify for the home accessibility tax credit, and what is the claim worth?", "How do northern residents residency amounts differ in zone A and zone B?"],
    startHere: ["home-accessibility-tax-credit-canada", "northern-residents-deductions-canada", "first-time-home-buyers-tax-credit-canada", "canada-caregiver-credit-canada", "child-care-expense-deduction-canada", "moving-expenses-deduction-canada", "home-office-expenses-employees-canada", "tuition-tax-credit-canada", "missed-tax-credits", "tax-deductions-employees", "tax-deduction-checklist", "medical-expense-tax-credit-canada", "charitable-donation-tax-credit-canada", "seniors-tax-credits-canada"],
  },
  "taxes/registered-accounts-tax": {
    intro: [
      "This hub covers the tax rules of Canada's registered accounts: how contribution room is created, what a deduction is worth, what happens when you withdraw, and what the CRA charges when you put in too much. It is the rules side; opening an account and choosing investments live in the Investing hub for accounts and asset location.",
      "Use the comparison guide first if you are deciding where the next dollar goes. Then read the account you picked: the RRSP playbook, TFSA strategies, the FHSA guide, spousal RRSPs and the withdrawal-tax guide each explain one account in depth, with the limits for the year named and linked to the CRA.",
      "Over-contributions are the most expensive mistake in this hub, so the penalty guide shows how the monthly tax is calculated and how to fix it before it compounds.",
    ],
    decisions: ["Should my next dollar go to an RRSP, TFSA or FHSA?", "How much contribution room do I have, and where do I find it?", "How does a pension adjustment change RRSP room?", "Can a January or February contribution count for last year?", "What tax do I pay when I withdraw?", "How is an RESP educational assistance payment taxed, and when can an accumulated income payment be rolled to an RRSP?", "How do I fix an over-contribution before the penalty grows?", "Can I withdraw RRSP money for school under the Lifelong Learning Plan, and when do repayments start?", "What happens to an FHSA if I never buy a home?", "What tax applies if I contribute shares or ETFs in kind to a TFSA or RRSP?"],
    startHere: ["resp-withdrawals-eap-canada", "resp-accumulated-income-payment-canada", "pension-adjustment-canada", "fhsa-transfer-to-rrsp-canada", "in-kind-contributions-tfsa-rrsp-canada", "rrsp-overcontribution-penalty-canada", "lifelong-learning-plan-llp-canada", "rrsp-vs-tfsa-vs-fhsa", "contribution-limits", "rrsp-deduction-limit-explained", "rrsp-deadline-first-60-days", "rrsp-playbook", "tfsa-strategies", "fhsa-guide"],
  },
  "taxes/investment-tax": {
    intro: [
      "Investment income is not taxed one way in Canada. Interest is fully taxable, eligible Canadian dividends get the dividend tax credit, and only part of a capital gain is included in income. That difference is why where you hold an investment, and when you sell it, can matter as much as what you buy.",
      "The guides in this hub walk through capital gains and how to calculate them, tax-efficient investing in taxable accounts, crypto (capital versus business income), and RSUs and stock options from an employer. Each rule is tied to the CRA page for the tax year named, with worked numbers so you can check your own situation.",
      "Reporting a sale on the return is covered in the CRA forms hub; account choice and asset location are covered in the Investing hub.",
    ],
    decisions: ["How is a capital gain calculated and reported?", "How do I claim a foreign tax credit for tax paid abroad?", "How do I carry a net capital loss back or forward?", "Do I have to file Form T1135 for foreign property?", "How is interest on a GIC or savings account taxed, and when is a compound GIC reported?", "Does giving listed shares or fund units to charity zero the capital gain?", "Does selling a home within 365 days make the profit business income?", "How does the principal residence exemption work when I sell a home or a cottage?", "Does the lifetime capital gains exemption apply to this sale of shares or farm property?", "Which investments belong in a taxable account?", "How is an employee stock purchase plan discount taxed?", "How are my RSUs or stock options taxed?", "Is my crypto activity capital or business income?"],
    startHere: ["espp-canada-tax", "foreign-tax-credit-canada", "lifetime-capital-gains-exemption-canada", "foreign-property-t1135-canada", "interest-income-tax-canada", "donating-securities-capital-gains-canada", "property-flipping-rule-canada", "capital-loss-carryforward-canada", "principal-residence-exemption-canada", "capital-gains-tax-canada", "tax-efficient-investing", "rsu-stock-options-tax-canada", "crypto-tax-canada"],
  },
  "taxes/self-employed-business-tax": {
    intro: [
      "This hub is for anyone with income that doesn't come on a T4: freelancers, consultants, side hustlers, gig drivers and incorporated owners. Self-employment changes three things at once: you report business income and expenses yourself, you pay both halves of CPP contributions, and the CRA may expect instalments instead of waiting for the return.",
      "Start with the self-employed tax guide, then the side-hustle guide if the business is small. The incorporation guides cover when a corporation pays off, salary versus dividends, and when a holding company earns its keep. Instalment and GST/HST rules are explained with the thresholds for the year named and linked to the CRA.",
      "Earning the income — rates, clients, registration — lives in the Earning More hubs; this hub prices that income after it exists.",
    ],
    decisions: ["What can I deduct against business income?", "How is income from Etsy, eBay, Shopify, or Amazon taxed?", "Do I have to register for GST/HST, and when?", "Do I owe quarterly instalments?", "Would incorporating, salary or dividends lower my tax?"],
    startHere: ["online-seller-taxes-canada", "gst-hst-registration-small-supplier-canada", "self-employed-tax-guide", "side-hustle-taxes-canada", "quarterly-tax-instalments", "should-you-incorporate", "salary-vs-dividends-incorporated-canada"],
  },
  "taxes/life-events-estates": {
    intro: [
      "Life events change your tax picture faster than any raise. Becoming common-law changes your benefits, a new child adds credits and benefits, retiring changes which income splitting is allowed, and a death triggers a final return and often a large deemed sale of assets.",
      "This hub collects the guides that walk through each event in the order the CRA sees it: what changes, what to file, and what deadlines apply. Every rule links to the CRA page that sets it, and worked examples use clearly labelled illustration amounts so you can see the effect before it happens.",
      "If you are handling an estate, the CRA forms hub has the line-by-line guides for the returns; the Retirement estate hub covers wills, beneficiaries and probate.",
    ],
    decisions: ["What changes on my return when I marry or become common-law?", "What changes when I separate or divorce, and which form do I use?", "How is income taxed when I retire?", "What tax is due when someone dies, and who files?", "Are gifts to family taxed or attributed back to me?", "What is departure tax when I stop being a resident of Canada, and which forms report the deemed sale?", "What does a U.S. citizen living in Canada file with the CRA and the IRS?", "How is a cottage taxed when you designate it, give it away, or die owning it?"],
    startHere: ["us-citizen-living-in-canada-taxes", "cottage-tax-succession-canada", "departure-tax-canada", "separation-divorce-taxes-canada", "life-events-tax-implications", "retirement-income-planning", "common-law-taxes-benefits-canada"],
  },
  "taxes/filing-cra": {
    intro: [
      "This hub is about the mechanics of filing and the relationship with the Canada Revenue Agency: when things are due, how to file, what to keep, and what to do when the CRA writes back. Most penalties come from missed dates and missing records, not from the tax itself.",
      "Start with the deadlines and the tax calendar, then pick filing software. The record-keeping and audit guides explain what the CRA can ask for and how long to keep it, and the year-end checklist lists the moves that must happen by December 31. Each date is tied to the CRA page for the year named.",
      "If something on a filed return was wrong, the guides on changing a return and working with a tax professional explain your options before interest builds.",
    ],
    decisions: ["When is my return due, and when is the balance due?", "What if I cannot pay the balance by the due date?", "Which tax software fits my return?", "What records do I keep, and for how long?", "What should I do if the CRA reviews or audits me?", "How do I register for and use my CRA account?", "How do I fix a return the CRA has already assessed?", "How do I object to an assessment, and how is a late-filing penalty calculated?", "Can the Voluntary Disclosures Program fix a past mistake the CRA has not assessed?"],
    startHere: ["voluntary-disclosures-program-canada", "cra-payment-arrangement-tax-debt-canada", "cra-notice-of-objection", "late-filing-penalty-canada", "cra-taxpayer-relief-penalties-interest", "cra-deadlines", "tax-planning-calendar", "best-tax-software", "cra-my-account-guide", "change-tax-return-refile-t1-adj", "tax-record-keeping", "cra-audit-guide"],
  },
  "taxes/forms-slips": {
    intro: [
      "This hub holds the line-by-line guides: one CRA form, line or slip per page, explained field by field. Each guide links the official form on Canada.ca, shows a filled-in illustrative example with clearly labelled example amounts, and lists the errors that most often trigger a CRA letter.",
      "These pages are reference material for filing season. If you need the strategy behind a form — whether to claim, when to file, what it costs you — follow the link at the top of each guide to the hub where that decision lives.",
      "New form guides are added a few at a time, so check back during filing season.",
    ],
    decisions: ["What does each box on the T2202 mean?", "Where do T5007 box 10 and box 11 go?", "Which lines does an RRSP contribution receipt go on?", "Where does partnership income on a T5013 go?", "What does box 22 of a T5018 include?", "Which line or form does this amount go on?", "What does each box on this slip mean?", "Which T5 box is the cash dividend, and which box is the taxable amount?", "Which T4E box is EI income, and which box is a repayment?", "Which T4 box is income, and which box is already inside it?", "Which T4A code is a pension, a fee for services, or a scholarship?", "Where is the official form on Canada.ca?"],
    startHere: ["t2202-tuition-enrolment-certificate-canada", "t5007-statement-of-benefits-canada", "rrsp-contribution-receipt-explained-canada", "t5013-partnership-income-slip-canada", "t5018-contract-payments-slip-canada", "t5-slip-explained-canada", "t4e-slip-explained-canada", "t4-slip-explained-canada", "t4a-slip-explained-canada", "t3-slip-explained-canada", "t4fhsa-slip-explained-canada", "t4rsp-t4rif-slip-explained-canada", "t4a-p-t4a-oas-slip-explained-canada", "t2200-declaration-conditions-employment-canada"],
  },
  "real-estate/first-time-buyers": {
    intro: [
      "Buying a first home in Canada involves more programs than most people realize: the First Home Savings Account (FHSA), the Home Buyers' Plan (HBP), first-time buyer rebates and credits, and provincial programs. This hub is for anyone planning a first purchase who wants them in the right order.",
      "Start with the first-time buyer guide, then the FHSA sequencing and HBP guides. The rent versus buy calculator and decision guide help you test whether buying makes sense at all at today's prices. Each program is linked to the CRA, CMHC or provincial page that sets it, with the year named.",
      "Closing costs and land transfer tax have their own hub, and mortgages have theirs.",
    ],
    decisions: ["Should I use the FHSA, the HBP or both?", "What order do I save, qualify and buy in?", "Which first-time buyer rebates apply to me?", "Does buying beat renting for me?", "How much house can I afford on my income?", "Can a relative gift the down payment, and what letter does the lender need?", "What is the minimum down payment at this price, and what does a pre-approval actually lock?"],
    startHere: ["minimum-down-payment-canada", "mortgage-pre-approval-canada", "gifted-down-payment-canada", "first-time-home-buyer-guide-canada", "how-much-house-can-i-afford-canada", "fhsa-home-purchase-sequencing-canada", "home-buyers-plan-hbp-guide", "rent-vs-buy-decision-canada", "first-time-home-buyers-gst-rebate"],
  },
  "real-estate/mortgages-renewal": {
    intro: [
      "Your mortgage is likely the largest debt you'll carry, and small decisions — fixed or variable, how much to prepay, whether to switch at renewal — move a lot of money. This hub is for Canadian homeowners and buyers making those decisions.",
      "Start with the mortgage guide, then the decision you face now: the stress test if you're qualifying, fixed versus variable if you're choosing, the renewal guide if your term is ending, or prepayment versus investing if you have extra cash. Rules come from OSFI, CMHC and the Financial Consumer Agency of Canada, and calculators show the math on your own numbers.",
      "Mortgage rates change constantly, so guides show the method and label any rate used as a scenario, not an offer.",
    ],
    decisions: ["Fixed or variable?", "Is a 30-year amortization worth it?", "How much do I qualify for under the stress test?", "Should I prepay or invest extra cash?", "Should I renew or switch lenders?", "Should I refinance the mortgage to consolidate other debt?", "Should I use a mortgage broker or the bank?", "Can I port my mortgage when I move?"],
    startHere: ["mortgage-broker-vs-bank-canada", "mortgage-porting-canada", "refinance-mortgage-debt-consolidation-canada", "mortgage-stress-test-canada", "fixed-vs-variable-mortgage-canada", "mortgage-renewal-strategy-canada", "mortgage-prepayment-calculator", "30-year-amortization-canada"],
  },
  "real-estate/heloc-smith-manoeuvre": {
    intro: [
      "A home equity line of credit can be cheap, flexible borrowing — or a way to turn mortgage interest into tax-deductible investment interest through the Smith Manoeuvre. This hub is for homeowners who want to understand both the strategy and its risks.",
      "Start with the Smith Manoeuvre guide, then HELOC strategies that keep the CRA's tracing rules satisfied, readvanceable mortgages, and cash damming for landlords and the self-employed. Deductibility rules link to the CRA's own guidance, and every guide spells out what happens when markets or rates move against you.",
      "These strategies involve leverage. Each guide says when to get advice from a tax professional for your own file.",
    ],
    decisions: ["Is the Smith Manoeuvre right for me?", "How do I keep HELOC interest deductible?", "Which readvanceable mortgage features matter?", "What could go wrong?", "How much can I borrow on a HELOC?", "How is a HELOC interest rate set?", "HELOC or second mortgage?", "What does an interest-only HELOC payment cost over time?", "What fees come with a HELOC?"],
    startHere: ["smith-maneuver-canada-steps-risks", "heloc-strategies-cra-clean-canada", "readvanceable-mortgage-canada", "cash-damming-canada", "heloc-borrowing-limit-canada", "heloc-interest-rate-canada", "heloc-vs-second-mortgage-canada", "interest-only-heloc-payments-canada", "heloc-fees-canada"],
  },
  "real-estate/closing-costs-transfer-tax": {
    intro: [
      "Closing costs catch many buyers off guard because they have to be paid in cash on top of the down payment. The largest is usually land transfer tax, and it works differently in every province: some charge a percentage, some a flat fee, some add a municipal tax, and several offer first-time buyer relief.",
      "Start with the national guide to land transfer tax and closing costs, which compares the provinces. Province pages are added where each province's own rules and numbers justify a separate page, each with a worked example from the province's own rates.",
      "Budget closing costs before you make an offer; the first-time buyers hub shows where they fit in the order of operations.",
    ],
    decisions: ["How much land transfer tax will I pay?", "How much is Ontario and Toronto land transfer tax?", "What does BC's property transfer tax cost, and what exemptions apply?", "How is the welcome tax in Quebec calculated?", "Do I qualify for a first-time buyer rebate?", "Does my city add its own tax?", "What other closing costs should I budget?", "What Land Titles fees do home buyers pay in Alberta?", "How is Manitoba Land Transfer Tax calculated?", "What are Nova Scotia's municipal and 10% non-resident Deed Transfer Tax rates?", "How much are Saskatchewan ISC title transfer and mortgage fees?", "How does New Brunswick's 1% Real Property Transfer Tax work?"],
    startHere: ["land-transfer-tax-closing-costs-canada", "land-transfer-tax-ontario", "property-transfer-tax-bc", "welcome-tax-quebec", "alberta-land-title-registration-fees-canada", "manitoba-land-transfer-tax-canada", "nova-scotia-deed-transfer-tax-canada", "saskatchewan-land-titles-transfer-fees-canada", "new-brunswick-real-property-transfer-tax-canada"],
  },
  "real-estate/landlords-rental": {
    intro: [
      "Owning a rental property is a business, and the tax rules treat it that way. This hub is for current and would-be landlords who want the real return after expenses, tax and the risks of leverage.",
      "Start with rental property deductions, then the decision guides: principal residence versus rental, REITs versus owning directly, multi-property math and where it breaks, and when incorporating a rental actually pays. Tax rules link to the CRA, and examples use labelled illustration rents and prices.",
      "Reporting rental income line by line is covered in the CRA forms hub.",
    ],
    decisions: ["What can I deduct against rental income?", "How is rent from one room in my home taxed?", "What expenses are denied on a non-compliant short-term rental?", "What tax does selling a rental trigger?", "What changes when I rent a suite in my home?", "Should I claim capital cost allowance?", "Is a rental better than a REIT for me?", "When does incorporating a rental pay?"],
    startHere: ["rental-property-tax-deductions-canada", "renting-a-room-tax-canada", "short-term-rental-income-tax-canada", "selling-rental-property-tax-canada", "secondary-suite-house-hacking-canada", "primary-residence-vs-rental-property-canada", "reit-vs-direct-rental-ownership-canada", "multi-property-real-estate-math-canada", "landlord-incorporation-when-it-pays-canada"],
  },
  "real-estate/selling-downsizing": {
    intro: [
      "Selling a home raises its own questions: what the principal residence exemption covers, what selling costs to expect, and how to time a move or a downsize. This hub is for Canadians on the selling side of a transaction.",
      "Start with the seller's bill, line by line, then the downsizing page if the next question is tax, Old Age Security, and the cash left after buying a smaller home. The principal residence formula, a rental sale, and buyer land transfer tax live in their own guides and are linked rather than repeated.",
      "New guides are being added to this hub.",
    ],
    decisions: ["What does selling a house cost, line by line?", "Does the principal residence exemption cover my sale?", "What happens to OAS and the next home's land transfer tax if I downsize?", "What happens when I sell a former rental?", "What does a mortgage discharge cost when I sell?", "Can I sell my home myself?", "How do competing offers work for Ontario sellers?", "What defects must an Ontario seller disclose?", "How does bridge financing work between buying and selling?"],
    startHere: ["cost-of-selling-a-house-canada", "mortgage-discharge-when-selling-home-canada", "selling-your-home-yourself-canada", "competing-offers-home-sellers-ontario", "seller-disclosure-defects-home-sale-ontario", "bridge-financing-canada", "downsizing-home-retirement-canada"],
  },
  "credit-cards/cash-back": {
    intro: [
      "The best cash back credit card in Canada is the one that pays the most on the way you actually spend, after the annual fee, the cap and whether the store takes the card. This hub compares Canadian cash back cards for groceries and recurring bills, no-fee cards, gas and transit, and flat-rate everyday spend.",
      "Use the table on this page for the December 22, 2026 issuer rates. Then open the spending-category guide for the worked budget, or the grocery, Costco, Tangerine, Amex and Neo guides when one of those is the next question. Earn rates, caps and fees come from the issuer's own page, because card terms change often.",
      "If you travel more than a couple of times a year, compare against the travel rewards hub before you apply.",
    ],
    decisions: ["Which cash back card pays most on my budget?", "Is an annual fee worth it at my spending?", "Which card works at Costco and grocery stores?", "Should I use one card or two?"],
    startHere: ["best-cash-back-credit-cards-canada", "best-grocery-credit-cards-canada", "best-credit-card-for-costco-canada", "cash-back-vs-travel-rewards-credit-card-canada", "amex-simplycash-preferred-review", "neo-credit-card-review", "tangerine-money-back-credit-card-review"],
  },
  "credit-cards/travel-points": {
    intro: [
      "The best travel card in Canada depends on the program you will actually redeem. This hub maps travel cards, airline cards for Aeroplan and WestJet, and Air Miles cards, which now earn Blue Points after AIR MILES became Blue Rewards in 2026.",
      "Use the quick picks below to choose a job, then open the guide that owns that job. The full fee, earn-rate, FX and lounge comparison lives on the best travel credit card guide. Aeroplan cards have their own lineup. WestJet and Blue Rewards figures on this hub were checked on issuer pages on December 22, 2026.",
      "Points valuation, Cobalt and Scotiabank Gold reviews, and cash back versus travel sit beside those spokes. Lounge access and card insurance stay in the premium cards hub so this page does not repeat those certificates. If you want one dated comparison of annual fees, earn rates, FX fees and lounge or insurance highlights, open the best travel credit card guide rather than treating this hub as a second ranking.",
    ],
    decisions: ["Which travel card fits how I fly?", "Is an Aeroplan or WestJet airline card the right program?", "Which Air Miles or Blue Rewards card fits?", "When do points beat cash back?"],
    startHere: ["best-travel-rewards-cards-canada", "best-aeroplan-credit-cards-canada", "aeroplan-points-guide-canada", "credit-card-points-valuations-aeroplan-avion-amex-canada", "amex-cobalt-review-canada", "scotiabank-gold-american-express-review"],
    updated: "2026-12-22",
    quickPicks: {
      caption: "Quick picks for travel, airline and Air Miles cards, issuer pages reviewed December 22, 2026",
      rows: [
        {
          job: "Best travel credit card comparison",
          pick: "Best travel rewards cards",
          href: "/blog/best-travel-rewards-cards-canada/",
          fee: "See the dated table",
          note: "Aeroplan, WestJet, flexible points, no-FX and lounge picks in one comparison.",
        },
        {
          job: "Air Canada and Aeroplan",
          pick: "Best Aeroplan credit cards",
          href: "/blog/best-aeroplan-credit-cards-canada/",
          fee: "TD and CIBC Visa Infinite $139",
          note: "CIBC lists $159 from January 12, 2027. Confirm the fee the day you apply.",
        },
        {
          job: "WestJet",
          pick: "WestJet RBC World Elite Mastercard",
          href: "https://www.rbcroyalbank.com/credit-cards/travel/westjet-rbc-world-elite-mastercard.html",
          fee: "$139",
          note: "2 WestJet points per $1 on WestJet travel, grocery and transportation. 1.5 elsewhere.",
        },
        {
          job: "Air Miles, now Blue Rewards",
          pick: "BMO Blue Rewards World Elite Mastercard",
          href: "https://www.bmo.com/en-ca/main/personal/credit-cards/bmo-blue-rewards-world-elite-mastercard/",
          fee: "$150",
          note: "Formerly AIR MILES. 2 points per $1 on groceries and gas. 10 points at participating partners.",
        },
        {
          job: "No foreign-transaction fee",
          pick: "No-FX fee cards",
          href: "/blog/best-no-foreign-transaction-fee-credit-cards-canada/",
          fee: "Passport $150",
          note: "Scotiabank Passport Visa Infinite+ lists no foreign-transaction fee and six lounge visits.",
        },
      ],
    },
    related: [
      { href: "/blog/best-travel-rewards-cards-canada/", label: "Best travel credit card in Canada: fees, earn rates and FX" },
      { href: "/blog/best-aeroplan-credit-cards-canada/", label: "Best Aeroplan credit cards for Air Canada flyers" },
      { href: "/blog/aeroplan-points-guide-canada/", label: "Aeroplan points guide" },
      { href: "/blog/best-no-foreign-transaction-fee-credit-cards-canada/", label: "No foreign transaction fee cards" },
      { href: "/category/credit-cards/premium-travel-perks/", label: "Premium cards, lounges and travel insurance" },
    ],
  },
  "credit-cards/no-fee-student-newcomer": {
    intro: [
      "Not everyone wants, or can get, a premium card. This hub is for Canadians who want no annual fee, students with little or no income, and newcomers without a Canadian credit history.",
      "The guides compare what each card earns, what the issuer asks for to approve you, and how the card helps build a credit file. Income requirements, fees and earn rates come from the issuer's own page with the date checked. Where a no-fee card beats a fee card for a given budget, the guide shows the math.",
      "If you're rebuilding after missed payments, the credit scores hub covers secured cards and the steps that move a score.",
    ],
    decisions: ["Which no-fee card earns the most for me?", "What can I get with no income or credit history?", "Which card avoids foreign transaction fees?", "How does a first card build my credit file?"],
    startHere: ["best-no-annual-fee-credit-cards-canada", "best-no-foreign-transaction-fee-credit-cards-canada", "best-credit-cards-newcomers-canada", "best-student-credit-cards-canada"],
  },
  "credit-cards/credit-score-building": {
    intro: [
      "Your credit score decides which cards, loans and mortgage rates you can get. In Canada two bureaus, Equifax and TransUnion, keep separate files, and lenders may check either. This hub is for anyone who wants to understand the score, protect it, or rebuild it.",
      "The guides explain what moves a score — utilization, payment history, new applications — and what doesn't. Rules come from the bureaus' own pages and the Financial Consumer Agency of Canada, and worked examples use labelled illustration balances.",
      "Additional guides cover cancelling a card, co-signing or guaranteeing credit, rebuilding after insolvency, evaluating credit repair companies and using buy now, pay later.",
      "If you're choosing a first card, the no-fee, student and newcomer hub shows what you can qualify for.",
    ],
    decisions: ["What actually moves my credit score?", "How do I get my free credit report from both bureaus?", "How do I dispute an error on my credit report?", "How much of my limit should I use?", "How do I rebuild after missed payments?", "How do I cancel a credit card without hurting my credit?", "What are the risks of co-signing or guaranteeing credit?", "How do I rebuild credit after bankruptcy or a consumer proposal?", "Can a credit repair company remove accurate information?", "Does buy now, pay later affect my credit?"],
    startHere: ["free-credit-report-canada", "credit-report-error-dispute-canada", "credit-score-canada-guide", "credit-card-utilization-applications-credit-score-canada", "best-secured-credit-cards-canada", "cancelling-credit-card-canada", "co-signing-guaranteeing-credit-canada", "rebuilding-credit-after-bankruptcy-canada", "credit-repair-companies-canada", "buy-now-pay-later-canada"],
  },
  "credit-cards/premium-travel-perks": {
    intro: [
      "Premium cards charge a large annual fee and promise lounges, travel insurance, credits and better earn rates. This hub is for Canadians deciding whether those perks are worth more than the fee for the way they travel.",
      "Start with the annual fee versus no-fee break-even, then the premium card comparison. The guides on lounges and portals and on card travel insurance explain what the benefits actually cover, with terms taken from the issuer's certificates and pages and the date checked.",
      "If the fee doesn't pay off for you, the cash back and no-fee hubs are the alternatives.",
    ],
    decisions: ["Does this annual fee pay for itself?", "What does card travel insurance actually cover?", "Are lounge access and travel credits worth it to me?", "Which premium card fits how I travel?"],
    startHere: ["credit-card-annual-fee-vs-no-fee-canada", "premium-credit-cards-canada-comparison", "credit-card-airport-lounge-travel-portal-canada", "credit-card-travel-insurance-canada"],
  },
  "credit-cards/balance-transfer-low-interest": {
    intro: [
      "If you carry a balance, interest costs more than any reward earns. This hub is for Canadians paying down card debt who want to know whether a balance transfer or a low-interest card will actually lower the cost.",
      "The guides show the total cost of a transfer, including the fee, the promotional rate, the rate after the promotion ends, and what happens to new purchases. Terms come from the issuer's own page with the date checked, and examples use labelled balances.",
      "Other guides explain the costs of cash advances, what to do after a missed payment, optional balance insurance, changes to credit limits and how to compare low-interest cards with rewards cards.",
      "For a full payoff plan, including consolidation loans and consumer proposals, see the debt payoff hub in Budgeting & Saving.",
    ],
    decisions: ["Will a balance transfer actually save me money?", "What does the transfer fee cost?", "What happens when the promotional rate ends?", "Is a low-interest card or a loan cheaper?", "How does the 21-day grace period work if I do not pay in full?", "How long does paying only the minimum actually take?", "How much does a credit card cash advance cost?", "What should I do after missing a credit card payment?", "Is credit card balance insurance worth it?", "What happens if my credit limit increases or decreases?", "Should I choose a low-interest card or a rewards card?"],
    startHere: ["credit-card-grace-period-canada", "credit-card-minimum-payment-canada", "best-balance-transfer-credit-cards-canada", "balance-transfer-vs-consolidation-loan-canada", "credit-card-cash-advances-canada", "missed-credit-card-payment-canada", "credit-card-balance-insurance-canada", "credit-card-limit-increase-decrease-canada", "low-interest-vs-rewards-credit-cards-canada"],
  },
  "credit-cards/card-strategy": {
    intro: [
      "Once you have more than one card, strategy matters: which card for which purchase, when a welcome bonus is worth an application, and how a business card fits. This hub is for Canadians who want to run their cards as a system.",
      "The guides cover welcome bonus math, meeting a minimum spend without buying things you don't need, card stack templates for common households, and business cards for sole proprietors and corporations. The rewards calculator lets you test a stack on your own spending.",
      "Each strategy guide links to the card hubs where the individual picks are compared.",
    ],
    decisions: ["Is this welcome bonus worth an application?", "How do I meet a minimum spend safely?", "Which cards should I combine?", "Do I need a business card?"],
    startHere: ["credit-card-welcome-bonus-math-canada", "canadian-credit-card-stack-templates", "card-churning-minimum-spend", "credit-card-rewards-calculator", "business-credit-cards-sole-prop-corporation-canada"],
  },
  "retirement/retirement-planning": {
    intro: [
      "Retirement planning starts with one question: how much will you spend, and where will that money come from? This hub is for Canadians at any age who want a plan built on government benefits, workplace pensions and their own savings.",
      "Start with the seven-step plan and the how-much-do-you-need guide, then planning by age. The guides on healthcare and long-term care costs cover the expenses most plans underestimate, and the retirement calculator lets you test your own numbers. Benefit amounts link to Canada.ca for the year named.",
      "Once you're close to retiring, the withdrawals hub covers turning savings into income.",
    ],
    decisions: ["How much do I need to retire?", "What should I be doing at my age?", "Should I save in a TFSA or RRSP for retirement?", "What do I file and notify before I retire outside Canada?", "What will healthcare and long-term care cost?", "How does a reverse mortgage compare with a HELOC or with selling?"],
    startHere: ["retiring-abroad-canadian", "how-much-money-retire-canada", "reverse-mortgage-canada", "retirement-planning-by-age", "canadian-retirement-calculator", "biggest-retirement-mistakes", "tfsa-retirement-strategy"],
  },
  "retirement/decumulation-rrif": {
    intro: [
      "Saving is half of retirement; spending it in a tax-smart order is the other half. This hub is for Canadians who are retired or close to it and want to draw income from RRSPs, RRIFs, TFSAs and taxable accounts without paying more tax or losing more benefits than necessary.",
      "Start with the withdrawal strategy guide, then the RRSP-to-RRIF conversion and RRIF minimum guides. The meltdown, bucket and annuity guides cover the main strategies, and pension income splitting shows how couples can share income on the return. Rules link to the CRA for the year named.",
      "CPP and OAS timing has its own hub, because the start date interacts with every withdrawal decision here.",
    ],
    decisions: ["Which account should I draw from first?", "When should I convert my RRSP to a RRIF?", "Should I take only the RRIF minimum?", "How much tax is withheld on a RRIF payment above the minimum?", "Can my spouse and I split pension income?"],
    startHere: ["rrif-withdrawal-withholding-tax-canada", "retirement-withdrawal-strategy", "rrsp-to-rrif-conversion", "rrif-minimum-withdrawal", "rrsp-meltdown-strategy", "pension-income-splitting-canada", "rrif-minimum-only-mistake"],
  },
  "retirement/pensions-lira": {
    intro: [
      "If you have a workplace pension, some of your biggest retirement decisions are about it: what kind of plan it is, whether to take a lump sum when you leave, and what you can do with locked-in money. This hub is for Canadians with a pension or a locked-in account.",
      "Start with the defined benefit versus defined contribution guide, then the commuted value decision if you're leaving an employer. The LIRA unlocking guide explains the rules by province, linked to each pension regulator, because unlocking is set provincially or federally depending on the plan.",
      "Ask the plan administrator for your own figures before acting; these guides explain how to read them.",
    ],
    decisions: ["What kind of pension do I have?", "When does an individual pension plan beat an RRSP for an incorporated owner?", "Should I take the commuted value?", "Can I unlock my LIRA?", "How much can a LIF pay this year?", "How does my pension fit with CPP and OAS?"],
    startHere: ["individual-pension-plan-canada", "lif-withdrawal-limits-canada", "db-vs-dc-pensions-canada", "commuted-value-pension-canada", "lira-unlocking-by-province"],
  },
  "retirement/cpp-oas-timing": {
    intro: [
      "When you start the Canada Pension Plan and Old Age Security is one of the few retirement decisions you can't easily undo. Starting early means smaller payments for life; waiting means larger ones. This hub is for Canadians weighing that trade-off.",
      "Start with the CPP timing guide, then the OAS clawback and GIS guide. The guides show how timing interacts with your RRSP and RRIF withdrawals and with income-tested benefits, using the adjustment rules and thresholds published on Canada.ca for the year named.",
      "Applying for CPP, OAS and GIS step by step is covered in the Government Benefits hub for seniors.",
    ],
    decisions: ["When should I start CPP?", "Should I defer OAS?", "Will the OAS clawback affect me?", "What if I work while collecting CPP?", "Can spouses share CPP retirement pensions?", "What happens to CPP credits after a divorce or separation?", "Do years at home with a child change the CPP average?"],
    startHere: ["cpp-when-to-take-canada", "oas-gis-clawback-canada", "working-while-collecting-cpp", "cpp-pension-sharing-spouses-canada", "cpp-credit-splitting-canada", "cpp-child-rearing-provision-canada"],
  },
  "retirement/estate-legacy": {
    intro: [
      "Estate planning decides who gets what, who makes decisions if you can't, and how much goes to tax and probate along the way. This hub is for Canadians who want those decisions made on purpose.",
      "Start with wills and powers of attorney, then probate fees by province and tax-efficient wealth transfer. The guides explain beneficiary and successor designations, what happens to registered accounts at death, and the digital assets people forget. Probate rules link to each province's own page.",
      "Estate law is provincial and personal, so each guide says when to see a lawyer or notary for your own will.",
    ],
    decisions: ["Do I have the right will and powers of attorney?", "What is a power of attorney called in my province?", "What does an executor have to file, and by when?", "How much probate will my estate pay?", "What happens to my RRSP or RRIF when I die?", "How do I pass on wealth tax-efficiently?"],
    startHere: ["power-of-attorney-canada-guide", "executor-duties-canada", "estate-planning-wills-poa", "rrsp-at-death-canada", "probate-fees-by-province-canada", "tax-efficient-wealth-transfer", "retirement-legacy-digital-assets"],
  },
  "retirement/early-retirement": {
    intro: [
      "Retiring before the usual age means funding the years before workplace pensions, CPP and OAS start. This hub is for Canadians aiming to retire early, and for anyone thinking about what retirement will actually look like day to day.",
      "Start with the early retirement guide, which covers bridge years, the effect on CPP and withdrawal order. The retire-at-55 guide tests a specific case with labelled spending scenarios, and the lifestyle guide covers purpose, health and staying connected.",
      "The retirement planning hub has the calculator to test your own numbers.",
    ],
    decisions: ["How do I fund the years before pensions start?", "How does retiring early change my CPP?", "Can I retire at 55 on what I have?", "What will I do with my time?", "How do zero-income years affect CPP?", "How do I manage sequence-of-returns risk?", "How do I bridge income before CPP and OAS?", "What health coverage replaces a group plan?", "How do Coast FIRE and Barista FIRE work in Canada?"],
    startHere: ["early-retirement-fire-canada", "retire-at-55-one-million-canada", "cpp-dropout-years-early-retirement-canada", "bridging-early-retirement-before-cpp-oas-canada", "sequence-of-returns-risk-early-retirement-canada", "health-insurance-early-retirement-canada", "coast-fire-and-barista-fire-canada", "how-to-enjoy-retirement"],
  },
  "budgeting-saving/savings-gics-cash": {
    intro: [
      "Money you'll need within a few years doesn't belong in the stock market, but it shouldn't sit in a chequing account earning almost nothing either. This hub is for Canadians choosing where to keep an emergency fund, a down payment or other short-term savings.",
      "Start with the cash management guide, then the comparisons: high-interest savings accounts, GIC ladders, and cash ETFs versus savings accounts. Rates change often, so every rate is shown with the date it was checked on the bank's own page, and promotional rates are separated from ongoing ones.",
      "Deposit insurance rules are covered in the banking hub.",
    ],
    decisions: ["Where should my emergency fund sit?", "High-interest savings account or GIC?", "How do I build a GIC ladder?", "Cash ETF or savings account?"],
    startHere: ["canadian-cash-management-guide", "best-high-interest-savings-accounts-canada", "gic-ladder-canada", "hisa-vs-cash-etf-canada", "cash-vs-psa-vs-cbil-hisa-etf", "gic-vs-hisa-canada", "eq-bank-review"],
  },
  "budgeting-saving/banking": {
    intro: [
      "Everyday banking is where small fees add up quietly. This hub is for Canadians choosing a chequing account, comparing big banks with online banks and fintechs, or checking whether their deposits are protected.",
      "Start with the no-fee chequing guide, then the CDIC coverage guide, which explains how deposit insurance works and how to protect more than the per-category limit. Fees and features come from the bank's own pages with the date checked, and CDIC rules link to CDIC.",
      "Further guides explain joint bank accounts, switching banks, pre-authorized debits, overdraft protection and prepaid cards.",
      "For savings rather than spending money, see the savings accounts and GICs hub.",
    ],
    decisions: ["Which chequing account has no fees for me?", "Who qualifies for a no-cost bank account?", "How long can a bank hold a cheque?", "Is my money covered by CDIC?", "Online bank or big bank?", "How do I protect more than the coverage limit?", "Where do I look for a forgotten bank balance?", "How do I complain about my bank?", "How does a joint bank account work, and what are the risks?", "How do I switch banks without missing payments?", "How do I cancel a pre-authorized debit?", "Is overdraft protection worth the cost?", "Do prepaid cards expire?"],
    startHere: ["low-cost-bank-account-canada", "cheque-hold-periods-canada", "best-no-fee-chequing-account-canada", "cdic-coverage-explained-canada", "koho-review", "unclaimed-bank-balances-canada", "bank-complaint-process-canada", "joint-bank-accounts-canada", "switching-banks-canada", "pre-authorized-debits-canada", "bank-overdraft-canada", "prepaid-cards-canada"],
  },
  "budgeting-saving/debt-payoff": {
    intro: [
      "Debt payoff is a math problem with a human side. This hub is for Canadians who want a plan: which debt to pay first, whether to invest instead, and what the options are when debt has become unmanageable.",
      "Start with debt payoff versus investing, which makes the comparison fair, then the consumer proposal versus bankruptcy guide if you need formal relief. Rules for insolvency link to the Office of the Superintendent of Bankruptcy, and examples use labelled illustration balances.",
      "Additional guides compare debt snowball and avalanche repayment, explain payday loans and rent-to-own costs, and cover negotiating with creditors and using debt settlement companies.",
      "Balance transfer cards are compared in the Credit Cards hub; credit scores are covered there too.",
    ],
    decisions: ["Should I pay off debt or invest?", "Which debt should I pay first?", "How does a personal line of credit charge interest?", "Loan or lease: which car total is lower once tax and the buyout are in?", "Does my Canada Student Loan still charge interest?", "Would consolidation help?", "Is a debt management plan a consumer proposal?", "What can a collection agency do?", "Consumer proposal or bankruptcy?", "Should I use the debt snowball or avalanche method?", "How much can a payday loan cost?", "Are debt settlement companies worth using?", "How much does rent-to-own cost in total?", "How do I negotiate with creditors if I can't pay?"],
    startHere: ["personal-line-of-credit-canada", "car-loan-vs-lease-canada", "debt-management-plan-canada", "debt-collection-rules-canada", "debt-payoff-vs-investing-canada", "canada-student-loan-repayment", "consumer-proposal-vs-bankruptcy-canada", "debt-snowball-vs-avalanche-canada", "payday-loans-canada", "debt-settlement-companies-canada", "rent-to-own-canada", "negotiating-with-creditors-canada"],
  },
  "budgeting-saving/budgeting-systems": {
    intro: [
      "A budget only works if it runs with little effort. This hub is for Canadian households that want a cash-flow system — not coupon clipping — that pays the bills, saves automatically and survives real life.",
      "Start with the money automation stack and the fixed-cost audit, then the couples' money system if you share finances. The budgeting apps guide compares tools by what you give up, with features and prices from each app's own page and the date checked.",
      "Savings targets and emergency funds have their own hub.",
    ],
    decisions: ["How do I automate my money?", "Which fixed costs can I cut?", "How should my partner and I share money?", "Which budgeting app fits me?", "How do I save for irregular yearly bills?", "How does a zero-based budget work?", "How does the 50/30/20 budget work?", "How do I budget with irregular income?", "How do I track net worth?"],
    startHere: ["money-automation-stack-canada", "fixed-cost-audit-canada", "couples-money-system-canada", "best-budgeting-apps-canada", "sinking-funds-canada", "zero-based-budget-canada", "fifty-thirty-twenty-budget-canada", "irregular-income-budget-canada", "net-worth-tracker-canada"],
  },
  "budgeting-saving/saving-goals": {
    intro: [
      "How much should you save, and how much should sit in an emergency fund? This hub is for Canadians setting saving targets that work with real housing costs and the tax rules on each account.",
      "Start with the emergency fund guide, which compares cash, a HELOC and investments as backstops, then the saving-rate targets guide. Examples use labelled illustration incomes and costs.",
      "Where to hold the emergency fund itself is covered in the savings accounts and GICs hub.",
    ],
    decisions: ["How big should my emergency fund be?", "Cash, HELOC or investments as a backstop?", "What saving rate should I aim for?", "RESP, TFSA, or an informal trust for a child?", "How do I save for a goal and still invest?"],
    startHere: ["emergency-fund-heloc-investments-canada", "saving-rate-targets-canada", "resp-vs-tfsa-vs-in-trust-account", "emergency-fund-calculator-canada"],
  },
  "earning-more/employee": {
    intro: [
      "This hub is for Canadians who earn a salary or wage and want more of it. The biggest lever for most people is the pay itself: the raise, the job offer, the promotion or the switch. Tax prices that income after it exists; the Taxes hubs cover that side.",
      "The guides cover asking for a raise with real benchmarks, negotiating a job offer, pay transparency, severance, overtime and statutory holiday pay, remote work for employers outside Canada, and career switches. Survey figures are quoted with the publisher, sample and date, and employment standards link to the province's own pages.",
      "Read the Earning More pillar guide first if you're still choosing between a raise, a business and a side hustle.",
    ],
    decisions: ["How much of a raise should I ask for?", "How do I negotiate a job offer?", "Is my severance offer fair?", "Should I switch jobs or stay?", "Can the Canada training credit lower the cost of a course that supports a raise?"],
    startHere: ["canada-training-credit-canada"],
  },
  "earning-more/entrepreneur": {
    intro: [
      "This hub is for Canadians building a business or freelancing full time. The guides focus on earning the money: setting a rate that covers what an employer would have paid, registering the business, finding the first clients, raising prices and paying yourself.",
      "Each guide links to the official source for registration and benefit rules, and the rate guides show the math with labelled illustration numbers. EI for the self-employed and selling a business are covered too.",
      "The tax mechanics of business income — T2125, instalments, GST/HST, incorporating — live in the Taxes hub for self-employed and small business tax.",
    ],
    decisions: ["What rate should I charge?", "Sole proprietor or corporation?", "How do I find first clients?", "How should I pay myself?"],
    startHere: [],
  },
  "earning-more/side-hustles": {
    intro: [
      "This hub is for Canadians earning on the side of a job: reselling, gig work, short-term rentals, selling personal items and other extra income. The question every guide answers is whether it still pays after costs, time and tax.",
      "The guides use published earnings data with the source named, explain the CRA's platform reporting rules, and show how side income interacts with income-tested benefits. Where a figure isn't published, the guide says so.",
      "Reporting the income is covered in the Taxes hub for self-employed and small business tax.",
    ],
    decisions: ["Which side hustle pays after costs and time?", "Do platforms report my sales to the CRA?", "Will side income reduce my benefits?", "When does a hobby become a business?"],
    startHere: [],
  },
  "earning-more/career-employment-rights": {
    intro: [
      "Employment standards set the minimums every employer must meet: vacation pay, overtime, statutory holiday pay, notice of termination and, where the statute has one, a separate severance amount. They are set by each province, or federally for federally regulated workplaces, so the rules depend on where and for whom you work.",
      "Start with vacation pay, which is a percentage of wages with different steps federally and in the provinces whose pages are cited, then termination notice and pay, which compares the federal, Ontario, British Columbia and Alberta week counts. Bereavement leave, constructive dismissal, probation notice and Ontario's non-compete ban are in this hub too. Overtime, stat holiday pay and how to negotiate above the statutory floor stay in the Employee hub.",
      "A contract or collective agreement can require more than the statute. The guides do not fill a province whose own page was not read.",
    ],
    decisions: ["How many hours can I be required to work, and what breaks and rest am I owed?", "How many family responsibility days do I get?", "How long is long-term illness leave?", "How much domestic or sexual violence leave is paid?", "Can I take job seeking leave after a mass termination?", "How much vacation pay am I owed?", "Am I owed overtime?", "What is statutory holiday pay?", "How much notice or termination pay am I owed?", "What is the minimum wage where I work?", "Which days are statutory holidays and what do they pay?", "How long can a temporary layoff last?", "What must a job posting disclose?", "What is constructive dismissal federally?", "Does probation remove termination notice?", "How many bereavement days are paid?", "Does Ontario ban a non-compete?"],
    startHere: ["hours-of-work-and-breaks-canada", "family-responsibility-leave-canada", "long-term-illness-leave-canada", "domestic-or-sexual-violence-leave-canada", "job-seeking-leave-canada", "paid-sick-days-canada", "overtime-pay-rules-canada", "final-paycheque-rules-canada", "wrongful-dismissal-vs-termination-without-cause-canada", "maternity-parental-job-protected-leave-canada", "bereavement-leave-canada", "constructive-dismissal-canada", "probation-period-rights-canada", "non-compete-clause-canada", "vacation-pay-canada", "termination-pay-notice-canada", "temporary-layoff-rules-canada", "statutory-holidays-canada-by-province", "minimum-wage-by-province-canada"],
  },
  "earning-more/creator-online-income": {
    intro: [
      "Creator and online income — ad revenue, sponsorships, digital products, memberships — is real income with its own costs and rules. This hub is for Canadians earning, or planning to earn, online.",
      "Start with the W-8BEN page if a US platform is asking for a tax certificate, and with the free-products page if a brand sent goods or a trip instead of a cheque. Platform terms are linked to the platform's own pages. The Side Hustles hub still covers creator income alongside other extra income.",
      "New guides are being added to this hub.",
    ],
    decisions: ["How do I disclose a sponsored post?", "Do affiliate links need disclosure?", "What are the rules for reviews and testimonials?", "What are the YouTube Partner Program requirements?", "Can creators get Canada Media Fund funding?", "How do creators actually earn?", "Which treaty line goes on a W-8BEN?", "When is a free product income?", "Which platform terms affect my income?", "What does the CRA expect from online income?"],
    startHere: ["influencer-disclosure-rules-canada", "w-8ben-form-canadians", "affiliate-link-disclosure-creators-canada", "online-reviews-testimonials-rules-creators-canada", "youtube-partner-program-requirements-canada", "digital-creator-funding-canada-media-fund", "influencer-gifts-free-products-tax-canada"],
  },
  "insurance/life-insurance": {
    intro: [
      "Life insurance replaces income or pays debts when someone who depends on you dies. This hub is for Canadians deciding whether they need it, how much, what kind, and where to buy it without paying for coverage they won't use.",
      "Start with the needs analysis, then term versus whole life and the cost-by-age guide. The comparison guides cover mortgage insurance versus term, group versus personal coverage, and buying online versus through a broker. Product facts come from insurers' own pages with the date checked.",
      "Insurance needs change with your life; each guide says when to review coverage.",
    ],
    decisions: ["Do I need life insurance, and how much?", "Term or permanent?", "Joint first-to-die, last-to-die, or two policies?", "Does universal life fit, or is term plus investing enough?", "Does a segregated fund belong beside my mutual funds?", "Group coverage or my own policy?", "Online insurer or broker?"],
    startHere: ["life-insurance-need-analysis-canada", "term-vs-whole-life-insurance-canada", "joint-vs-individual-life-insurance-canada", "universal-life-insurance-canada", "segregated-funds-canada", "term-life-insurance-cost-by-age-canada", "best-term-life-insurance-canada", "insurance-shopping-without-over-insuring-canada"],
  },
  "insurance/income-protection": {
    intro: [
      "For most working Canadians, the ability to earn is the biggest asset they own. This hub is for anyone who wants to know what happens to their income if illness or injury stops them working.",
      "Start with the disability insurance guide, which explains own-occupation definitions, waiting periods and group plan traps, then whether a long-term disability payment is taxable and how employer short-term disability lines up with EI sickness. Policy terms come from insurers' own documents with the date checked.",
      "Government disability programs are covered in the Government Benefits disability hub.",
    ],
    decisions: ["How would I pay the bills if I couldn't work?", "Are long-term disability benefits taxable?", "Does short-term disability or EI sickness pay first?", "Is my group disability plan enough?", "Do I need critical illness insurance?", "Which is the bigger gap, lost income or a lump-sum need?", "What can I get if I'm self-employed?"],
    startHere: ["long-term-disability-benefits-taxable-canada", "short-term-disability-vs-ei-sickness-canada", "disability-insurance-canada-guide", "critical-illness-insurance-canada", "critical-illness-vs-disability-insurance-canada", "disability-insurance-self-employed-canada"],
  },
  "insurance/health-dental": {
    intro: [
      "Provincial health plans cover doctors and hospitals, but not most prescriptions, dental care, vision or paramedical services for adults. This hub is for Canadians who don't have a workplace plan, or are losing one, and want to fill the gap.",
      "Start with the provincial drug-plan comparison and the pharmacare page, then the private health and dental guide for the self-employed and early retirees. Plan details come from governments' and insurers' own pages with the date checked.",
      "The Canadian Dental Care Plan is covered in the Government Benefits hub for credits and low-income benefits.",
    ],
    decisions: ["Which public drug plan applies in my province?", "Does national pharmacare cover my prescription?", "What doesn't my provincial plan cover?", "How long is the health-card wait if I move?", "Do I need private health and dental insurance?", "What happens when I leave my workplace plan?", "How do I compare plans?", "Does public or private insurance cover glasses and eye exams?", "Who pays for hearing aids?", "How much does an ambulance cost?", "Is physiotherapy or massage covered?", "How does a health spending account work?"],
    startHere: ["provincial-drug-plans-canada", "national-pharmacare-canada", "provincial-health-coverage-waiting-period-canada", "private-health-dental-insurance-canada", "vision-care-coverage-canada", "hearing-aid-coverage-canada", "ambulance-fees-canada", "physiotherapy-massage-coverage-canada", "health-spending-account-canada"],
  },
  "insurance/travel-insurance": {
    intro: [
      "Provincial health plans cover very little outside Canada, so a hospital stay abroad can cost far more than the trip. This hub is for Canadians travelling outside their province or country, including snowbirds.",
      "Start with the travel medical guide, which explains provincial gaps, pre-existing condition stability clauses and long-stay coverage. Credit card travel insurance is compared in the premium cards hub. Policy terms come from insurers' own wording with the date checked.",
      "Read the stability clause before you buy; it is the most common reason claims are denied.",
    ],
    decisions: ["What is the difference between trip cancellation and trip interruption?", "What insurance does a super visa require?", "Can a travel advisory affect my insurance?", "What does the airline owe for lost or delayed baggage?", "How much compensation can I get for a flight delay?", "What does my provincial plan cover outside Canada?", "How long can I be away and keep my health card?", "What is a stability clause?", "Is my credit card coverage enough?", "What do snowbirds need?"],
    startHere: ["travel-medical-insurance-canada", "trip-cancellation-vs-trip-interruption-insurance-canada", "super-visa-health-insurance-parents-grandparents-canada", "travel-advisories-and-travel-insurance-canada", "lost-delayed-baggage-compensation-canada", "flight-delay-cancellation-compensation-canada", "snowbird-health-coverage-absence-rules-canada"],
  },
  "insurance/auto-insurance": {
    intro: [
      "Car insurance works differently depending on where you live: some provinces run public insurers, others use private insurers under a provincial regulator. This hub is for drivers who want to understand their system and pay less without cutting coverage they need.",
      "Start with the province-by-province guide, then how to lower your premium. Rules link to each province's insurer or regulator, and discount ranges come from the regulator's or insurer's own pages with the date checked.",
      "Province pages are added where each province's own rules and numbers justify a separate page.",
    ],
    decisions: ["Is my province's system public or private?", "How can I lower my premium?", "Which Ontario accident benefits are still mandatory?", "How does direct compensation pay for car damage?", "Which discounts apply to me?", "Which deductible makes sense?", "Does a winter-tire discount apply?", "How is fault decided after a crash?", "When should I drop collision or comprehensive?", "Do I need gap insurance or a depreciation waiver?", "How should a new driver be listed?"],
    startHere: ["car-insurance-by-province-canada", "lower-car-insurance-canada", "winter-tire-discount-car-insurance-canada", "at-fault-accident-car-insurance-canada", "comprehensive-vs-collision-car-insurance-canada", "gap-insurance-and-depreciation-waiver-canada", "young-and-new-driver-car-insurance-canada", "ontario-auto-insurance-accident-benefits-changes", "direct-compensation-property-damage-ontario"],
  },
  "insurance/home-tenant": {
    intro: [
      "Home and tenant insurance protect your belongings, your building and your liability, but the gaps — especially around water damage and rentals — are where claims get denied. This hub is for homeowners, condo owners and renters.",
      "Start with overland flood if the question is which water event a policy or a disaster program pays, then condo insurance if the question is the corporation's policy versus yours. The coverage gaps guide is the wider map of dwelling, contents, liability, and rental exclusions. Rules below are from statutes and government pages with the date checked.",
      "Landlords should also read the landlords hub in Real Estate for the tax side of a rental.",
    ],
    decisions: ["What does my home or tenant policy not cover?", "Does a homeowner policy cover a rental, or do I need landlord insurance?", "Does my policy cover overland flood, or only a burst pipe?", "Who pays the condo corporation's deductible?", "What changes if I rent out my place?", "Is sewer backup covered, and what does a municipal subsidy pay?", "Can a landlord require tenant insurance?", "When is earthquake insurance worth the percentage deductible?", "How do I choose a home-insurance deductible?", "What changes if the house is vacant or I am away for the winter?"],
    startHere: ["rental-property-insurance-canada", "overland-flood-insurance-canada", "sewer-backup-insurance-canada", "tenant-insurance-canada-guide", "earthquake-insurance-canada", "home-insurance-deductible-canada", "vacant-home-and-snowbird-home-insurance-canada", "condo-insurance-canada", "home-tenant-insurance-coverage-gaps-canada"],
  },
  "government-benefits/family-child": {
    intro: [
      "Family benefits are paid on last year's income, which is why a payment can change in July even when nothing changed at home. This hub is for parents and caregivers who want to know what they're entitled to and why the amount moves.",
      "Start with the Canada Child Benefit guide, which explains adjusted family net income and the July payment-period reset. Every amount and threshold links to the CRA page for the benefit year named, and examples use labelled illustration incomes.",
      "Both parents need to file a return every year to keep benefits flowing, even with little or no income.",
    ],
    decisions: ["How much Canada Child Benefit will I get?", "Why did my payment change in July?", "Why did my payment go down or stop?", "How does the CRA split the Canada child benefit when parents share custody?", "How does a newcomer apply for the Canada child benefit?", "How much is the child disability benefit?", "How much CESG and Canada Learning Bond can a family collect?", "What income counts toward the test?", "What do I need to file to keep it?", "How much is the Ontario Child Benefit per child in 2026–27?", "What are Retraite Québec's 2026 Family Allowance maximums and universal floors?", "How does the Nova Scotia Child Benefit $26,000–$34,000 phase-out work?", "How do the New Brunswick Child Tax Benefit and Working Income Supplement work?", "How do the Newfoundland and Labrador Child Benefit and $150 nutrition supplement work?"],
    startHere: ["canada-child-benefit-optimization-canada", "ccb-shared-custody-canada", "ccb-for-newcomers-canada", "child-disability-benefit-canada", "why-did-my-ccb-change", "resp-grants-cesg-clb-canada", "ontario-child-benefit-guide", "quebec-family-allowance-guide", "nova-scotia-child-benefit-guide", "new-brunswick-child-tax-benefit-guide", "newfoundland-labrador-child-benefit-guide"],
  },
  "government-benefits/seniors-cpp-oas": {
    intro: [
      "The Canada Pension Plan, Old Age Security and the Guaranteed Income Supplement are the foundation of most Canadian retirements. This hub is for seniors and near-seniors who want to know what they'll get, when, and how to apply.",
      "Start with how much CPP you'll get and OAS eligibility and deferral, then the stacking guides that show how other income affects OAS and GIS. Amounts and thresholds link to Canada.ca for the period named, because OAS and GIS amounts are adjusted during the year.",
      "When to start CPP and OAS is a retirement strategy question; see the CPP and OAS timing hub in Retirement.",
    ],
    decisions: ["How much CPP will I get?", "How much CPP will I contribute in 2026 and 2027?", "What does the CPP enhancement change, and who gets the higher pension?", "How and when do I apply for CPP, OAS and GIS?", "Who gets the CPP survivor's pension and the death benefit?", "Who applies for the CPP death benefit, and in what order?", "How much is the CPP children's benefit, and can a child receive two?", "Am I eligible for OAS, and should I defer it?", "Can I keep OAS or CPP if I live outside Canada?", "Does OAS rise at 75, and do I apply for that increase?", "Do I qualify for GIS?", "What is the Allowance for the Survivor at 60 to 64?", "How does my other income affect these benefits?"],
    startHere: ["cpp-contributions-employees-self-employed-canada", "cpp-enhancement-explained-canada", "oas-living-outside-canada", "oas-increase-age-75-canada", "oas-allowance-60-64-canada", "how-much-cpp-will-i-get", "how-to-apply-for-cpp", "cpp-survivor-benefit-canada", "cpp-death-benefit-canada", "cpp-childrens-benefit-canada", "oas-eligibility-deferral-canada", "how-to-apply-for-oas", "how-to-apply-for-gis", "cpp-timing-benefits-stacking-canada", "oas-gis-income-stacking-canada"],
  },
  "government-benefits/disability": {
    intro: [
      "Disability programs in Canada are linked: approval for the disability tax credit is the gate to the Registered Disability Savings Plan and to the Canada Disability Benefit. This hub is for people with a disability and the family members who help them apply.",
      "Start with the disability tax credit guide, which explains Form T2201 and transfers, then the Canada Disability Benefit guide. Eligibility rules and amounts link to Canada.ca for the period named.",
      "Disability insurance through work or privately is covered in the Insurance hub for disability and critical illness.",
    ],
    decisions: ["How do CPP disability, the disability tax credit and long-term disability differ?", "Do I qualify for the disability tax credit?", "How do I complete Form T2201?", "Am I eligible for the Canada Disability Benefit?", "Who qualifies for the CPP disability benefit, and how much is it?", "How much RDSP grant and bond can I get?", "How do RDSP withdrawals and the 10-year rule work?", "How far back can I claim the Disability Tax Credit retroactively?", "What is the CPP Post-Retirement Disability Benefit?", "How much does ODSP pay and how does the $1,000 earnings exemption work?", "What are BC Disability Assistance (PWD) rates and annual earnings exemptions?"],
    startHere: ["cpp-disability-vs-dtc-vs-ltd", "cpp-disability-benefit-canada", "disability-tax-credit-canada-guide", "canada-disability-benefit-guide", "rdsp-grants-bonds-canada", "rdsp-withdrawals-10-year-rule-canada", "dtc-retroactive-adjustment-canada", "cpp-post-retirement-disability-benefit-canada", "odsp-ontario-disability-support-program-canada", "bc-disability-assistance-pwd-guide"],
  },
  "government-benefits/employment-insurance": {
    intro: [
      "Employment Insurance replaces part of your income if you lose your job or take leave for a new child, an illness or caregiving. This hub is for workers who want to know what EI pays, how long it lasts, and what happens if they earn money while on claim.",
      "Start with the EI benefits guide, which covers regular and special benefits and how other income is treated. Maximum insurable earnings, benefit rates and waiting periods link to Canada.ca for the year named.",
      "Self-employed Canadians can opt in to EI special benefits; the Earning More entrepreneur hub covers that choice.",
    ],
    decisions: ["Do I qualify for EI?", "How much will EI pay, and for how long?", "What EI premium will I pay in 2026 and 2027?", "Should I take standard or extended parental benefits?", "How many weeks of EI sickness benefits can I get, and who pays first?", "Which EI caregiving benefit applies, and can weeks be shared?", "What happens if I work while on claim?", "What does an ROE reason code mean for an EI claim?", "Can I get EI if I quit my job?", "What is the difference between an EI overpayment and the benefit repayment?", "How do EI biweekly reports work?", "Can I collect EI while going to school?", "Can I travel outside Canada while on EI?", "Can I combine different types of EI?", "Can apprentices get EI during technical training?"],
    startHere: ["ei-working-while-on-claim-canada", "record-of-employment-roe-canada", "ei-quit-job-just-cause-canada", "ei-overpayment-benefit-repayment-canada", "ei-premiums-maximum-insurable-earnings-canada", "employment-insurance-benefits-canada", "maternity-parental-benefits-standard-vs-extended", "ei-sickness-benefits-canada", "ei-caregiving-benefits-canada", "ei-biweekly-reports-canada", "ei-while-taking-training-canada", "ei-outside-canada-travel", "combining-ei-benefits-canada", "ei-for-apprentices-canada"],
  },
  "government-benefits/credits-low-income": {
    intro: [
      "Many federal benefits are delivered through the tax system: file a return and the CRA works out what you're owed. This hub is for Canadians on lower or moderate incomes who want to make sure they're receiving everything they qualify for.",
      "Start with the benefits stacking map, then the guides to individual programs and the benefit payment dates. Amounts, income thresholds and dates link to the CRA or Canada.ca for the benefit year named, and the stacking map shows the order in which household income affects each program.",
      "Filing on time every year, even with no income, is the step that unlocks most of these benefits.",
    ],
    decisions: ["Which benefits do I qualify for?", "Which benefits can a newcomer apply for in the first year?", "Do I qualify for the Canada Workers Benefit, and how much is it?", "When are payments made?", "How does my income change each benefit?", "Do I qualify for the dental care plan?"],
    startHere: ["government-benefits-stacking-map-canada", "benefits-for-newcomers-canada", "canada-workers-benefit-guide", "canada-benefit-payment-dates", "gst-hst-credit-groceries-essentials-benefit", "canadian-dental-care-plan-eligibility"],
  },
  "government-benefits/provincial-programs": {
    intro: [
      "Each province and territory runs its own benefits on top of the federal ones, with its own income tests and rules. This hub is for Canadians who want to find the provincial programs that apply to them.",
      "Start with the provincial benefits map, which explains how the tests work rather than listing every program. Province pages are added where each province's own programs and amounts justify a separate page, each linked to the province's own site.",
      "First-home programs beyond the FHSA are covered here because most of them are provincial.",
    ],
    decisions: ["Which provincial programs apply to me?", "How much is the Quebec solidarity tax credit for July 2026 to June 2027?", "How much is the Ontario Trillium Benefit?", "How much is the B.C. family benefit for July 2026 to June 2027?", "How much is the Alberta child and family benefit, and when is it paid?", "How do provincial income tests work?", "Are there first-home programs in my province?", "How do provincial and federal benefits stack?", "How much does Ontario GAINS pay in 2026–27 and what is the private income limit?", "What are the October 2026 BC Senior's Supplement monthly rates?", "What are the 2026–27 Saskatchewan Low-Income Tax Credit amounts and phase-out?", "How much does the Nova Scotia Affordable Living Tax Credit pay in 2026–27?"],
    startHere: ["provincial-benefits-programs-canada", "quebec-solidarity-tax-credit", "ontario-trillium-benefit-guide", "bc-family-benefit-guide", "alberta-child-and-family-benefit-guide", "first-home-buyer-grants-beyond-fhsa-canada", "ontario-guaranteed-annual-income-system-gains", "bc-senior-supplement-guide", "saskatchewan-low-income-tax-credit-guide", "nova-scotia-affordable-living-tax-credit-guide"],
  },
};

/** Date the hub intros were last reviewed. */
export const HUB_INTROS_UPDATED = '2026-11-12';

/** One pillar guide per category, linked from the top of its category page. */
export const PILLAR_SLUGS: Record<string, string> = {
  "taxes": "how-canadian-taxes-work",
  "investing": "how-to-invest-canada-guide",
  "credit-cards": "best-credit-cards-canada",
  "real-estate": "canadian-mortgage-guide",
  "retirement": "build-retirement-plan-7-steps",
  "government-benefits": "canada-government-benefits-guide",
  "earning-more": "how-to-earn-more-money-canada",
  "insurance": "canadian-insurance-planning-guide",
  "budgeting-saving": "cash-flow-system-canada"
};

/** Subcategory for live posts whose record has no `subcategory` (176 posts, Nov 12, 2026). */
export const SUBCATEGORY_ASSIGNMENTS: Record<string, string> = {
  // investing
  "corporate-vs-personal-investing-canada": "accounts-asset-location",
  "tfsa-contribution-optimization": "accounts-asset-location",
  "best-online-brokerages-canada": "brokerages-platforms",
  "cipf-vs-cdic-online-broker-canada": "brokerages-platforms",
  "questrade-vs-interactive-brokers-canada": "brokerages-platforms",
  "wealthsimple-vs-questrade": "brokerages-platforms",
  "norberts-gambit-canada-guide": "us-global",
  "us-withholding-tax-by-account-canada": "us-global",
  // taxes
  "amt-canada": "brackets-basics",
  "biggest-tax-mistake-canadians": "brackets-basics",
  "bonus-tax-canada": "brackets-basics",
  "canada-income-tax-calculator": "brackets-basics",
  "federal-tax-brackets": "brackets-basics",
  "provincial-tax-rates": "brackets-basics",
  "salary-after-tax-by-province-canada": "brackets-basics",
  "severance-pay-tax-canada": "brackets-basics",
  "tax-aware-income-guide": "brackets-basics",
  "tax-glossary": "brackets-basics",
  "charitable-donation-tax-credit-canada": "credits-deductions",
  "income-splitting-strategies-couples": "credits-deductions",
  "medical-expense-tax-credit-canada": "credits-deductions",
  "missed-tax-credits": "credits-deductions",
  "prescribed-rate-spousal-loans": "credits-deductions",
  "tax-deduction-checklist": "credits-deductions",
  "tax-deductions-employees": "credits-deductions",
  "tax-tips-families": "credits-deductions",
  "best-tax-software": "filing-cra",
  "canada-tax-money-changes": "filing-cra",
  "cra-audit-guide": "filing-cra",
  "cra-deadlines": "filing-cra",
  "tax-planning-calendar": "filing-cra",
  "tax-record-keeping": "filing-cra",
  "working-with-tax-professional": "filing-cra",
  "year-end-tax-checklist": "filing-cra",
  "capital-gains-tax-canada": "investment-tax",
  "crypto-tax-canada": "investment-tax",
  "rsu-stock-options-tax-canada": "investment-tax",
  "tax-efficient-investing": "investment-tax",
  "life-events-tax-implications": "life-events-estates",
  "retirement-income-planning": "life-events-estates",
  "contribution-limits": "registered-accounts-tax",
  "fhsa-guide": "registered-accounts-tax",
  "rrsp-playbook": "registered-accounts-tax",
  "rrsp-vs-tfsa-vs-fhsa": "registered-accounts-tax",
  "rrsp-withdrawal-tax-by-province": "registered-accounts-tax",
  "spousal-rrsp-canada": "registered-accounts-tax",
  "tfsa-overcontribution-penalty": "registered-accounts-tax",
  "tfsa-strategies": "registered-accounts-tax",
  "holding-company-income-streams-canada": "self-employed-business-tax",
  "quarterly-tax-instalments": "self-employed-business-tax",
  "rideshare-delivery-driver-taxes-canada": "self-employed-business-tax",
  "salary-vs-dividends-incorporated-canada": "self-employed-business-tax",
  "self-employed-tax-guide": "self-employed-business-tax",
  "should-you-incorporate": "self-employed-business-tax",
  "side-hustle-taxes-canada": "self-employed-business-tax",
  // real-estate
  "land-transfer-tax-closing-costs-canada": "closing-costs-transfer-tax",
  "fhsa-home-purchase-sequencing-canada": "first-time-buyers",
  "first-time-home-buyer-guide-canada": "first-time-buyers",
  "first-time-home-buyers-gst-rebate": "first-time-buyers",
  "home-buyers-plan-hbp-guide": "first-time-buyers",
  "rent-vs-buy-canada": "first-time-buyers",
  "rent-vs-buy-decision-canada": "first-time-buyers",
  "cash-damming-canada": "heloc-smith-manoeuvre",
  "heloc-strategies-cra-clean-canada": "heloc-smith-manoeuvre",
  "readvanceable-mortgage-canada": "heloc-smith-manoeuvre",
  "smith-maneuver-canada-steps-risks": "heloc-smith-manoeuvre",
  "landlord-incorporation-when-it-pays-canada": "landlords-rental",
  "multi-property-real-estate-math-canada": "landlords-rental",
  "primary-residence-vs-rental-property-canada": "landlords-rental",
  "reit-vs-direct-rental-ownership-canada": "landlords-rental",
  "rental-property-tax-deductions-canada": "landlords-rental",
  "cmhc-mortgage-insurance-canada": "mortgages-renewal",
  "fixed-vs-variable-mortgage-canada": "mortgages-renewal",
  "mortgage-prepayment-calculator": "mortgages-renewal",
  "mortgage-prepayment-penalty-ird-canada": "mortgages-renewal",
  "mortgage-prepayment-vs-investing-canada": "mortgages-renewal",
  "mortgage-prepayment-vs-tfsa-rrsp-canada": "mortgages-renewal",
  "mortgage-renewal-strategy-canada": "mortgages-renewal",
  "mortgage-stress-test-canada": "mortgages-renewal",
  // credit-cards
  "best-balance-transfer-credit-cards-canada": "balance-transfer-low-interest",
  "business-credit-cards-sole-prop-corporation-canada": "card-strategy",
  "canadian-credit-card-stack-templates": "card-strategy",
  "card-churning-minimum-spend": "card-strategy",
  "credit-card-rewards-calculator": "card-strategy",
  "credit-card-welcome-bonus-math-canada": "card-strategy",
  "best-cash-back-credit-cards-canada": "cash-back",
  "best-credit-card-for-costco-canada": "cash-back",
  "best-grocery-credit-cards-canada": "cash-back",
  "credit-card-utilization-applications-credit-score-canada": "credit-score-building",
  "best-no-annual-fee-credit-cards-canada": "no-fee-student-newcomer",
  "best-no-foreign-transaction-fee-credit-cards-canada": "no-fee-student-newcomer",
  "credit-card-airport-lounge-travel-portal-canada": "premium-travel-perks",
  "credit-card-annual-fee-vs-no-fee-canada": "premium-travel-perks",
  "credit-card-travel-insurance-canada": "premium-travel-perks",
  "premium-credit-cards-canada-comparison": "premium-travel-perks",
  "aeroplan-points-guide-canada": "travel-points",
  "amex-cobalt-review-canada": "travel-points",
  "amex-cobalt-vs-td-aeroplan-visa-infinite": "travel-points",
  "best-aeroplan-credit-cards-canada": "travel-points",
  "best-travel-rewards-cards-canada": "travel-points",
  "credit-card-points-valuations-aeroplan-avion-amex-canada": "travel-points",
  // retirement
  "cpp-when-to-take-canada": "cpp-oas-timing",
  "oas-gis-clawback-canada": "cpp-oas-timing",
  "annuities-canada-guide": "decumulation-rrif",
  "investing-bucket-strategy": "decumulation-rrif",
  "pension-income-splitting-canada": "decumulation-rrif",
  "retirement-withdrawal-strategy": "decumulation-rrif",
  "rrif-minimum-withdrawal": "decumulation-rrif",
  "rrsp-meltdown-strategy": "decumulation-rrif",
  "rrsp-to-rrif-conversion": "decumulation-rrif",
  "early-retirement-fire-canada": "early-retirement",
  "how-to-enjoy-retirement": "early-retirement",
  "retire-at-55-one-million-canada": "early-retirement",
  "estate-planning-wills-poa": "estate-legacy",
  "probate-fees-by-province-canada": "estate-legacy",
  "retirement-legacy-digital-assets": "estate-legacy",
  "tax-efficient-wealth-transfer": "estate-legacy",
  "commuted-value-pension-canada": "pensions-lira",
  "db-vs-dc-pensions-canada": "pensions-lira",
  "lira-unlocking-by-province": "pensions-lira",
  "biggest-retirement-mistakes": "retirement-planning",
  "canadian-retirement-calculator": "retirement-planning",
  "healthcare-costs-retirement": "retirement-planning",
  "housing-decisions-retirement": "retirement-planning",
  "how-much-money-retire-canada": "retirement-planning",
  "long-term-care-costs": "retirement-planning",
  "retirement-planning-by-age": "retirement-planning",
  "tfsa-retirement-strategy": "retirement-planning",
  // budgeting-saving
  "best-no-fee-chequing-account-canada": "banking",
  "cdic-coverage-explained-canada": "banking",
  "best-budgeting-apps-canada": "budgeting-systems",
  "couples-money-system-canada": "budgeting-systems",
  "fixed-cost-audit-canada": "budgeting-systems",
  "money-automation-stack-canada": "budgeting-systems",
  "consumer-proposal-vs-bankruptcy-canada": "debt-payoff",
  "debt-payoff-vs-investing-canada": "debt-payoff",
  "emergency-fund-heloc-investments-canada": "saving-goals",
  "saving-rate-targets-canada": "saving-goals",
  "best-high-interest-savings-accounts-canada": "savings-gics-cash",
  "canadian-cash-management-guide": "savings-gics-cash",
  "cash-vs-psa-vs-cbil-hisa-etf": "savings-gics-cash",
  "gic-ladder-canada": "savings-gics-cash",
  "hisa-vs-cash-etf-canada": "savings-gics-cash",
  // insurance
  "car-insurance-by-province-canada": "auto-insurance",
  "lower-car-insurance-canada": "auto-insurance",
  "ontario-auto-insurance-accident-benefits-changes": "auto-insurance",
  "direct-compensation-property-damage-ontario": "auto-insurance",
  "private-health-dental-insurance-canada": "health-dental",
  "provincial-drug-plans-canada": "health-dental",
  "national-pharmacare-canada": "health-dental",
  "home-tenant-insurance-coverage-gaps-canada": "home-tenant",
  "critical-illness-insurance-canada": "income-protection",
  "disability-insurance-canada-guide": "income-protection",
  "disability-insurance-self-employed-canada": "income-protection",
  "best-term-life-insurance-canada": "life-insurance",
  "corporate-owned-life-insurance-canada": "life-insurance",
  "group-life-insurance-vs-personal-canada": "life-insurance",
  "infinite-banking-canada": "life-insurance",
  "insurance-shopping-without-over-insuring-canada": "life-insurance",
  "life-insurance-need-analysis-canada": "life-insurance",
  "mortgage-life-insurance-vs-term-life-canada": "life-insurance",
  "online-vs-broker-life-insurance-canada": "life-insurance",
  "term-life-insurance-cost-by-age-canada": "life-insurance",
  "term-vs-whole-life-insurance-canada": "life-insurance",
  "travel-medical-insurance-canada": "travel-insurance",
  // government-benefits
  "canada-benefit-payment-dates": "credits-low-income",
  "canada-carbon-rebate-ended": "credits-low-income",
  "canadian-dental-care-plan-eligibility": "credits-low-income",
  "government-benefits-stacking-map-canada": "credits-low-income",
  "gst-hst-credit-groceries-essentials-benefit": "credits-low-income",
  "canada-disability-benefit-guide": "disability",
  "disability-tax-credit-canada-guide": "disability",
  "employment-insurance-benefits-canada": "employment-insurance",
  "canada-child-benefit-optimization-canada": "family-child",
  "first-home-buyer-grants-beyond-fhsa-canada": "provincial-programs",
  "provincial-benefits-programs-canada": "provincial-programs",
  "cpp-timing-benefits-stacking-canada": "seniors-cpp-oas",
  "how-much-cpp-will-i-get": "seniors-cpp-oas",
  "oas-eligibility-deferral-canada": "seniors-cpp-oas",
  "oas-gis-income-stacking-canada": "seniors-cpp-oas",
};
