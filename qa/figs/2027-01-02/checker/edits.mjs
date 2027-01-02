import fs from 'node:fs';
const base='https://www.canada.ca/en/financial-consumer-agency/services/';
const a=p=>` (<a href="${base}${p}.html">FCAC</a>)`;
const edits={
'pre-authorized-debits-canada':[
 ['incorrect debit.</p>', 'incorrect debit'+a('banking/preauthorized-debit')+'.</p>', true]
],
'bank-overdraft-canada':[
 ['when the overdraft is less than $10.', 'when the overdraft is less than $10'+a('banking/bank-accounts/chequing-accounts')+'.']
],
'payday-loans-canada':[
 ['the maximum cost is $14 per $100 borrowed.', 'the maximum cost is $14 per $100 borrowed'+a('loans/payday-loans')+'.'],
 ['FCAC compares a $300 loan over 14 days under specific illustrative assumptions.', 'FCAC compares a $300 loan over 14 days under specific illustrative assumptions'+a('loans/payday-loans')+'.']
],
'rent-to-own-canada':[
 ['FCAC illustrates this with a sofa that costs $800 at a retail store.', 'FCAC illustrates this with a sofa that costs $800 at a retail store'+a('loans/rent-to-own')+'.'],
 ['A payment of $30 every week is $1,560', 'For example, an illustrated payment of $30 every week is $1,560'],
 ['Suppose a same-as-cash price is $1,200', 'For example, suppose an illustrated same-as-cash price is $1,200']
]
};
// Only the introductory occurrence should receive the PAD citation.
edits['pre-authorized-debits-canada']=[[
 'You usually have 90 calendar days from the withdrawal to ask your financial institution for a refund of an unauthorized or incorrect debit.',
 'You usually have 90 calendar days from the withdrawal to ask your financial institution for a refund of an unauthorized or incorrect debit'+a('banking/preauthorized-debit')+'.'
]];
for(const [s,list] of Object.entries(edits)){
 const p=`src/data/nov2026/p-${s}.ts`;
 let t=fs.readFileSync(p,'utf8');
 for(const [oldText,newText] of list){
   if(t.split(oldText).length!==2) throw new Error('Unexpected matches '+s+' '+oldText);
   t=t.replace(oldText,()=>newText);
 }
 fs.writeFileSync(p,t);
}
