import json, sys
R='/workspace/co-plan/content/figures'
CRA='https://www.canada.ca/en/revenue-agency/services/tax/individuals'
DIED=CRA+'/life-events/doing-taxes-someone-died'; PR=DIED+'/prepare-returns'
TF=CRA+'/topics/tax-free-savings-account'
S={ # key: (url, name, asOf)
 'caploss':(CRA+'/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/capital-losses-deductions.html','CRA: Capital losses','2026-02-05'),
 'pmo':('https://www.pm.gc.ca/en/news/news-releases/2025/03/21/prime-minister-mark-carney-cancels-proposed-capital-gains-tax-increase','Prime Minister of Canada news release','2025-03-21'),
 'rates':(CRA+'/tax-rates-brackets/current-year.html','CRA: Current year tax rates and income brackets (2026)','2026-06-25'),
 'ita74':('https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.1.html','Justice Laws: Income Tax Act s. 74.1','2026-10-19'),
 'ita56':('https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-56.html','Justice Laws: Income Tax Act s. 56','2026-10-19'),
 'tfsaopen':(TF+'/opening.html','CRA: Opening a TFSA','2025-10-10'),
 'tfsaroom':(TF+'/contributing/calculate-room.html','CRA: Calculate your TFSA contribution room','2026-02-20'),
 'fhsa':(CRA+'/topics/first-home-savings-account/contributing-your-fhsa.html','CRA: Contributing to your FHSA','2026-09-17'),
 'fhsadefs':(CRA+'/topics/first-home-savings-account/definitions.html','CRA: Definitions for FHSAs','2026-02-05'),
 'cesg':('https://www.canada.ca/en/services/benefits/education/education-savings/savings-grant.html','Government of Canada: Canada Education Savings Grant','2026-08-10'),
 'deadlines':(PR+'/filing-deadlines.html','CRA: Filing and payment due dates (deceased persons)','2026-01-20'),
 'whatfile':(PR+'/what-to-file.html','CRA: What returns you need to file','2026-01-20'),
 'cg':(PR+'/report-income/capital-gains.html','CRA: Taxable capital gains (deceased persons)','2026-01-20'),
 'died':(DIED+'.html','CRA: Doing taxes for someone who died','2026-10-19'),
 'donations':(PR+'/credits-deductions/donations-gifts.html','CRA: Donations and gifts (deceased persons)','2026-01-20'),
 'tsucc':(TF+'/death-of-holder/successor-holder.html','CRA: If you are a successor holder of a TFSA','2026-02-20'),
 'tbenef':(TF+'/death-of-holder/beneficiary.html','CRA: If you are a designated beneficiary of a TFSA','2026-08-12'),
 'twhat':(TF+'/death-of-holder/what-happens.html','CRA: What happens when a TFSA holder is deceased','2026-10-06'),
}
# rules: slug -> list of (value, ctx_substr, kind, srcKey_or_None, needle_or_formula, note)
RULES={
'inheritance-tax-canada':[
 ('50%','inclusion rate for 2025','sourced','caploss','inclusion rate for 2025 is 50%',''),
 ('March 21, 2025','','sourced','pmo','March 21, 2025',''),
 ('$30,000','','example',None,'','illustration: pension, CPP and OAS received before death'),
 ('$300,000','','example',None,'','illustration: RRIF value at death'),
 ('$200,000,','','example',None,'','illustration'),
 ('$120,000,','','example',None,'','illustration'),
 ('$750,000,','','example',None,'','illustration'),
 ('$95,000','','example',None,'','illustration'),
 ('$80,000','','derived',None,'200000-120000','gain = value 200,000 - cost 120,000'),
 ('$40,000','','derived',None,'(200000-120000)*0.5','taxable half at the 50% inclusion rate (caploss)'),
 ('$40,000,','','derived',None,'(200000-120000)*0.5','taxable half'),
 ('$0','Home worth','derived',None,'0','principal residence designated every year: gain exempt (CRA capital gains at death page)'),
 ('$0','TFSA worth','derived',None,'0','TFSA adds nothing to the final return (CRA TFSA deceased page)'),
 ('$0','','derived',None,'0','home contributes $0 (exempt principal residence)'),
 ('$370,000','','derived',None,'30000+300000+(200000-120000)*0.5','income on final return'),
 ('$96,076','','derived',None,'FED(370000)','2026 federal brackets from CRA rates page applied to 370,000'),
 ('$40,616','','derived',None,'ON(370000)','2026 Ontario brackets from CRA rates page applied to 370,000'),
 ('$136,692','','derived',None,'FED(370000)+ON(370000)','sum of federal and Ontario bracket tax'),
 ('$1,345,000','','derived',None,'750000+300000+200000+95000','sum of example assets'),
],
'gifting-money-to-children-canada':[
 ('18','TFSA','sourced','tfsaopen','18 years of age',''),
 ('18','Holders must be at least 18','sourced','tfsaopen','18 years of age',''),
 ('19','','sourced','tfsaopen','19 years of age',''),
 ('18','','sourced','ita74','18 years','s. 74.1(2): minor = under 18; attribution ends in the year the person turns 18'),
 ('4.1','','sourced','ita56','(4.1)','section reference'),
 ('$10,000','15-year-old','example',None,'','illustration gift'),
 ('15','','example',None,'','illustration age'),
 ('16','','example',None,'','illustration age'),
 ('3%','','example',None,'','illustrative rate, labelled'),
 ('$300','GIC','derived',None,'10000*0.03','illustration: 3% of 10,000'),
 ('$300','','derived',None,'10000*0.03','illustration: 3% of 10,000'),
 ('$14,000','','example',None,'','illustration'),
 ('$4,000','','derived',None,'14000-10000','illustration gain'),
 ('$30,000','','example',None,'','illustration share value'),
 ('$30,000,','','example',None,'','illustration share value'),
 ('$10,000','Taxable half','derived',None,'(30000-10000)*0.5','taxable half at one-half inclusion (T4037)'),
 ('$10,000','','example',None,'','illustration cost base'),
 ('$20,000','','derived',None,'30000-10000','gain'),
 ('$1','','example',None,'','illustration of a nominal sale price'),
 ('20%','','sourced','cesg','20% of the first $2,500',''),
 ('$2,500','','sourced','cesg','20% of the first $2,500',''),
 ('$500','','sourced','cesg','$500 each year',''),
 ('$7,200','','sourced','cesg','$7,200 maximum per eligible child',''),
 ('$7,000','','sourced','tfsaroom','The TFSA dollar limit for 2026 is $7,000',''),
 ('$8,000','','sourced','fhsa','first FHSA is $8,000',''),
 ('$40,000','','sourced','fhsadefs','The lifetime FHSA limit = $40,000',''),
],
'final-tax-return-deceased-canada':[
 ('January 1','reports a deceased','sourced','cg','January 1 to the date of death',''),
 ('January 1','All income from','sourced','cg','January 1 to the date of death',''),
 ('January 1','operated a business','sourced','deadlines','between January 1 and December 15',''),
 ('January 1','','sourced','deadlines','between January 1 and October 31',''),
 ('October 31, 2026','','derived',None,'RULE','Jan 1-Oct 31 rule applied to 2026 deaths (deadlines page)'),
 ('October 31','','sourced','deadlines','between January 1 and October 31',''),
 ('April 30, 2027','','derived',None,'RULE','April 30 of the year following a Jan 1-Oct 31, 2026 death (deadlines page)'),
 ('April 30','','sourced','deadlines','April 30 of the year following the death',''),
 ('November 1','','sourced','deadlines','between November 1 and December 31',''),
 ('December 31','fiscal year-end','sourced','whatfile','not December 31',''),
 ('December 31','','sourced','deadlines','December 31',''),
 ('June 15, 2027','','derived',None,'RULE','June 15 of the year following, business rule (deadlines page)'),
 ('June 15','','sourced','deadlines','June 15 of the year following the death',''),
 ('December 15','','sourced','deadlines','between January 1 and December 15',''),
 ('December 16','','sourced','deadlines','between December 16 and December 31',''),
 ('March 10, 2026','','example',None,'','example date of death'),
 ('November 30, 2026','','example',None,'','example date of death'),
 ('May 20, 2027','','derived',None,'RULE','six months after a November 30, 2026 death, same calendar day (deadlines page)'),
 ('December 18, 2026','','example',None,'','example date of death'),
 ('June 18, 2027','','derived',None,'RULE','six months after a December 18, 2026 death (Dec 16-31 business rule and Nov-Dec rule)'),
 ('February 5, 2026','','example',None,'','example date of death'),
 ('August 5, 2026','','derived',None,'RULE','six months after a February 5, 2026 death for the unfiled 2025 return (deadlines page)'),
 ('5%','','sourced','deadlines','penalty is 5%',''),
 ('1%','','sourced','deadlines','plus 1%',''),
 ('12','','sourced','deadlines','maximum of 12 months',''),
 ('90','rights or things','sourced','deadlines','90 days after the Notice of Assessment',''),
 ('90','','sourced','deadlines',"90 days after the trust's tax year-end",''),
 ('36','','sourced','whatfile','36 months',''),
 ('$2,500','','sourced','died','up to $2,500',''),
 ('100%','','sourced','donations',"100% of the deceased's net income",''),
],
'tfsa-successor-holder-vs-beneficiary':[
 ('$120,000','Example (illustration)','example',None,'','illustration account value'),
 ('$3,000','Example (illustration)','example',None,'','illustration growth'),
 ('$120,000','','example',None,'','illustration account value (same example)'),
 ('$3,000','','example',None,'','illustration growth (same example)'),
 ('$0','','derived',None,'0','value at death and successor-holder growth are not taxed (CRA successor holder page)'),
 ('$0,','','derived',None,'0','successor-holder growth not taxed (CRA successor holder page)'),
 ('December 31, 2027','','derived',None,'RULE','rollover period ends at end of the calendar year after a March 2026 death (CRA definitions)'),
 ('$7,000','','sourced','tfsaroom','The TFSA dollar limit for 2026 is $7,000',''),
 ('1%','','sourced','tsucc','1% per month',''),
 ('134','','sourced','tbenef','box 134',''),
 ('December 31','','sourced','twhat','no later than December 31 of the year following the year of death',''),
 ('30','','sourced','tbenef','within 30 days',''),
 ('January 1, 2026','','sourced','tbenef','Starting on January 1, 2026',''),
 ('36','','sourced','tbenef','within 36 months',''),
],
}
bad=0
for slug,rules in RULES.items():
    p=f'{R}/{slug}.json'; d=json.load(open(p))
    for f in d['figures']:
        r=next((r for r in rules if r[0]==f['value'] and r[1] in f['context']),None)
        if not r: print('NO RULE',slug,repr(f['value']),f['context'][:90]); bad+=1; continue
        _,_,kind,src,needle,note=r
        f['kind']=kind
        if kind=='sourced':
            f['sourceUrl'],f['sourceName'],f['asOf']=S[src]; f['needle']=needle
        else:
            f['sourceUrl']='';f['sourceName']='';f['asOf']=''
        if kind=='derived': f['formula']=needle
        f['verify']={'status':'unverified','checkedOn':'','verifier':'','note':note}
    json.dump(d,open(p,'w'),indent=2); open(p,'a').write('\n')
print('unmatched',bad)
