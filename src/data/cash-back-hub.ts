/** Dated cash-back hub figures. Every number was read from the issuer page on 2026-12-22. */

export const CASH_BACK_HUB_CHECKED = '2026-12-22';

export type CashBackHubCard = {
  name: string;
  href: string;
  fee: string;
  grocery: string;
  gasTransit: string;
  everyday: string;
  income: string;
  catch: string;
};

export const CASH_BACK_HUB_CARDS: CashBackHubCard[] = [
  {
    name: 'Amex SimplyCash Preferred',
    href: 'https://www.americanexpress.com/en-ca/credit-cards/simply-cash-preferred/',
    fee: '$9.99 a month ($119.88 a year); $119 a year in Quebec',
    grocery: '4% eligible grocery in Canada, grocery cash back up to $1,200 a year',
    gasTransit: '4% eligible gas in Canada',
    everyday: '2%, no stated limit',
    income: 'No dollar minimum printed. Canadian resident, age of majority, Canadian credit file.',
    catch: 'The merchant has to take American Express. Costco warehouses do not.',
  },
  {
    name: 'CIBC Dividend Visa Infinite',
    href: 'https://www.cibc.com/en/personal-banking/credit-cards/all-credit-cards/dividend-visa-infinite-card.html',
    fee: '$120; $50 for each of up to 3 additional cards',
    grocery: '4% eligible groceries',
    gasTransit: '4% eligible gas and EV charging; 2% transportation',
    everyday: '1%',
    income: '$60,000 individual or $100,000 household',
    catch:
      '4% and 2% apply to the first $50,000 of net annual purchases or $20,000 in those categories, whichever comes first, then 1%. Redeem from $10.',
  },
  {
    name: 'Scotia Momentum Visa Infinite+',
    href: 'https://www.scotiabank.com/ca/en/personal/credit-cards/visa/momentum-infinite-card.html',
    fee: '$120; $50 a year for a supplementary card',
    grocery: '4% groceries (Visa MCC 5411) and eligible recurring bill payments',
    gasTransit: '2% gas, EV charging, transit, rideshare and food delivery',
    everyday: '1%',
    income:
      'Scotiabank lists $60,000–$80,000 personal, $100,000–$150,000 household, or $250,000–$300,000 assets under management',
    catch:
      '4% and 2% each have a $25,000 annual spend limit, then 1%. Redeem from $25. Terms effective October 22, 2026.',
  },
  {
    name: 'Rogers Red World Elite Mastercard',
    href: 'https://www.rogersbank.com/en/rogers_red_worldelite_mastercard_details',
    fee: '$0',
    grocery: '2% with an eligible Rogers, Fido, Shaw or Comwave service; otherwise 1.5%',
    gasTransit: 'Same 2% or 1.5% everyday rate',
    everyday: '2% with an eligible service; otherwise 1.5%. 5% on eligible Rogers purchases. 3% on U.S.-dollar purchases.',
    income: '$80,000 personal or $150,000 household',
    catch:
      'Accelerated rates apply to the first $61,000 a year, then 1.5%. Foreign conversion 2.5%. Redeem from $10. Mastercard, so it can pay at Costco warehouses.',
  },
  {
    name: 'Amex SimplyCash',
    href: 'https://www.americanexpress.com/en-ca/credit-cards/simply-cash/',
    fee: '$0',
    grocery: '2% eligible grocery in Canada, grocery cash back up to $300 a year',
    gasTransit: '2% eligible gas in Canada',
    everyday: '1.25%',
    income: 'No dollar minimum printed. Canadian resident, age of majority, Canadian credit file.',
    catch: 'The merchant has to take American Express.',
  },
  {
    name: 'Tangerine Money-Back',
    href: 'https://www.tangerine.ca/en/personal/spend/credit-cards/money-back-credit-card',
    fee: '$0',
    grocery: '2% if Grocery is one of your chosen categories',
    gasTransit: '2% if Gas or Public Transportation and Parking is chosen',
    everyday: '0.5%',
    income: '$12,000 gross annual income',
    catch:
      'Two 2% categories, or three if rewards go to a Tangerine Savings Account. Change every 90 days. Paid monthly. Foreign conversion 2.50%.',
  },
  {
    name: 'Simplii Cash Back Visa',
    href: 'https://www.simplii.com/en/credit-cards/cash-back-visa.html',
    fee: '$0, including up to 3 additional cards',
    grocery: '1.5% groceries, shared with gas, drugstore and pre-authorized payments, up to $15,000 a year',
    gasTransit: '1.5% gas, inside that same $15,000 cap',
    everyday: '0.5% above the category limits. 4% restaurants, bars and coffee shops, up to $5,000 a year.',
    income: '$15,000 household',
    catch: 'Categories are fixed. Paid once a year on the January statement. Not offered in Quebec.',
  },
  {
    name: 'BMO CashBack Mastercard',
    href: 'https://www.bmo.com/main/personal/credit-cards/bmo-cashback-mastercard/',
    fee: 'No annual fee, on BMO pages reviewed December 22, 2026',
    grocery: '3% grocery, up to $500 spent in a statement period, then 0.5%',
    gasTransit: '0.5%',
    everyday: '0.5%. 1% on eligible recurring bills, up to $500 a statement.',
    income: 'BMO says applicants must meet minimum income requirements. The product page did not print a dollar figure.',
    catch: 'Convenience stores and specialty shops earn 0.5%. Redeem from $1.',
  },
];

export const CASH_BACK_HUB_PICKS = [
  {
    job: 'Groceries and recurring bills',
    pick: 'Scotia Momentum Visa Infinite+ for 4% on both, if the store codes as Visa grocery (MCC 5411). CIBC Dividend Visa Infinite pays 4% grocery and 2% recurring. Amex SimplyCash Preferred pays 4% grocery if the store takes Amex.',
    spoke: { href: '/blog/best-grocery-credit-cards-canada/', label: 'Grocery card guide' },
  },
  {
    job: 'No annual fee',
    pick: 'Rogers Red World Elite at 2% if you have an eligible service and meet the income test. Tangerine if you will pick two or three 2% categories. Amex SimplyCash, Simplii or BMO CashBack when those category rules fit.',
    spoke: { href: '/blog/best-no-annual-fee-credit-cards-canada/', label: 'No-annual-fee cards' },
  },
  {
    job: 'Gas and transit',
    pick: 'CIBC Dividend Visa Infinite and Amex SimplyCash Preferred both list 4% on eligible gas. Scotia Momentum Visa Infinite+ lists 2% on gas, transit, rideshare and food delivery.',
    spoke: { href: '/blog/best-cash-back-credit-cards-canada/', label: 'Cash-back category guide' },
  },
  {
    job: 'Flat-rate everyday spend',
    pick: 'Rogers Red World Elite at 2% with an eligible service, on the first $61,000. Amex SimplyCash Preferred pays 2% on everything else after its fee. Costco warehouse spend needs a Mastercard.',
    spoke: { href: '/blog/best-credit-card-for-costco-canada/', label: 'Costco card guide' },
  },
] as const;

export const CASH_BACK_HUB_SPOKES = [
  {
    href: '/blog/best-cash-back-credit-cards-canada/',
    title: 'Best cash-back credit cards by spending category',
    blurb: 'The worked $30,000 example, Costco and Rogers catches, and how many cards to hold.',
  },
  {
    href: '/blog/best-grocery-credit-cards-canada/',
    title: 'Best credit cards for groceries in Canada',
    blurb: 'Caps, merchant codes, and Loblaw versus stand-alone grocers.',
  },
  {
    href: '/blog/best-credit-card-for-costco-canada/',
    title: 'Best credit card for Costco in Canada',
    blurb: 'Warehouses take Mastercard. Visa and American Express credit are not on that list.',
  },
  {
    href: '/blog/cash-back-vs-travel-rewards-credit-card-canada/',
    title: 'Cash back vs travel rewards',
    blurb: 'When a point is worth more than a cent, and when cash back is the simpler result.',
  },
  {
    href: '/blog/amex-simplycash-preferred-review/',
    title: 'Amex SimplyCash Preferred review',
    blurb: 'When the $119.88 fee pays for itself against the no-fee SimplyCash card.',
  },
  {
    href: '/blog/tangerine-money-back-credit-card-review/',
    title: 'Tangerine Money-Back review',
    blurb: 'Which 2% category pairs pay most on three sample budgets.',
  },
  {
    href: '/blog/neo-credit-card-review/',
    title: 'Neo credit card review',
    blurb: 'Neo’s cash-back flavours, monthly caps, and the $149 World Elite fee.',
  },
] as const;

export const CASH_BACK_HUB_SOURCES = [
  {
    href: 'https://www.americanexpress.com/en-ca/credit-cards/simply-cash-preferred/',
    label: 'American Express SimplyCash Preferred',
  },
  {
    href: 'https://www.americanexpress.com/en-ca/credit-cards/simply-cash/',
    label: 'American Express SimplyCash',
  },
  {
    href: 'https://www.cibc.com/en/personal-banking/credit-cards/all-credit-cards/dividend-visa-infinite-card.html',
    label: 'CIBC Dividend Visa Infinite',
  },
  {
    href: 'https://www.cibc.com/content/dam/personal_banking/credit_cards/agreements_and_insurance/dividend-infinite-bengd-en.pdf',
    label: 'CIBC Dividend Visa Infinite cash-back notes',
  },
  {
    href: 'https://www.scotiabank.com/ca/en/personal/credit-cards/visa/momentum-infinite-card.html',
    label: 'Scotia Momentum Visa Infinite+',
  },
  {
    href: 'https://www.scotiabank.com/ca/en/personal/credit-cards/visa/momentum-infinite-card/welcome-kit/terms-conditions-momentum-infinite.html',
    label: 'Scotia Momentum cash-back terms, effective October 22, 2026',
  },
  {
    href: 'https://www.rogersbank.com/en/rogers_red_worldelite_mastercard_details',
    label: 'Rogers Red World Elite Mastercard',
  },
  {
    href: 'https://www.tangerine.ca/en/personal/spend/credit-cards/money-back-credit-card',
    label: 'Tangerine Money-Back Credit Card',
  },
  {
    href: 'https://www.simplii.com/en/credit-cards/cash-back-visa.html',
    label: 'Simplii Financial Cash Back Visa',
  },
  {
    href: 'https://www.bmo.com/main/personal/credit-cards/bmo-cashback-mastercard/',
    label: 'BMO CashBack Mastercard',
  },
  {
    href: 'https://www.bmo.com/en-ca/main/personal/indigenous-banking/',
    label: 'BMO Indigenous banking, no annual fee on CashBack Mastercard',
  },
  {
    href: 'https://www.bmo.com/pdf/cost-of-borrowing-en.pdf',
    label: 'BMO credit card fees, valid as of November 2, 2026',
  },
  {
    href: 'https://customerservice.costco.ca/app/answers/detail/a_id/1017193',
    label: 'Costco Canada payment methods',
  },
] as const;
