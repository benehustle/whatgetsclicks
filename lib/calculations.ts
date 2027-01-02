export type ToolOptions = {marginMode?:boolean,projectMode?:boolean,fees?:boolean,sales?:boolean}
export type Metric = {label:string,value:number|null,format:"cash"|"pct"|"count"|"ratio"|"months"|"whole"}
export type Outcome = {error?:string,results:Metric[],note?:string}
type Numbers = Record<string, number>
const metric=(label:string,value:number|null,format:Metric["format"]="cash"):Metric=>({label,value,format})
const invalid=(error:string):Outcome=>({error,results:[]})
const divide=(n:number,d:number)=>d>0?n/d:null
// Avoid rounding 7.000000000000001 up to eight clicks.
const ceil=(x:number)=>Math.ceil(Number(x.toPrecision(14)))
const floor=(x:number)=>Math.floor(Number(x.toPrecision(14)))

export function calculate(slug:string,n:Numbers,o:ToolOptions={}):Outcome {
  const keys:Record<string,string[]>={
    'customer-acquisition-cost-calculator':['spend','salesCosts','customers','lifetime','monthly'],
    'roas-calculator':['spend','revenue',o.marginMode?'margin':'cost'],
    'cpc-calculator':o.projectMode?['budget','cpc','target']:['spend','clicks'],
    'conversion-rate-calculator':['visitors','conversions','target'],
    'google-ads-budget-calculator':['goal','rate','cpc'],
    'facebook-ads-cost-calculator':['budget','cpm','ctr','rate'],
    'seo-roi-calculator':['investment','traffic','rate','value'],
    'cost-per-lead-calculator':['spend','leads','qualified'],
    'booked-job-calculator':['gSpend','gLeads','gJobs','mSpend','mLeads','mJobs',...(o.fees?['gFee','mFee']:[])]
  }
  if(!Object.hasOwn(keys,slug))return invalid('Choose an available calculator.')
  const required=keys[slug]
  if(required.some(k=>!Number.isFinite(n[k])))return invalid('Fill in each field to see your result.')
  if(required.some(k=>n[k]<0))return invalid('Use zero or a positive number in each field.')
  if(required.some(k=>n[k]>1e10))return invalid('Enter values up to 10 billion.')
  const percents=['margin','rate','ctr',...(slug==='conversion-rate-calculator'?['target']:[])]
  if(required.some(k=>percents.includes(k)&&n[k]>100))return invalid('Percentages must be between 0 and 100.')
  const counts=['customers','visitors','conversions','goal','traffic','leads','qualified','clicks','gLeads','gJobs','mLeads','mJobs',...(slug==='cpc-calculator'?['target']:[])]
  if(required.some(k=>counts.includes(k)&&!Number.isInteger(n[k])))return invalid('Use whole numbers for counts.')
  if(required.some(k=>n[k]>0&&n[k]<0.000001))return invalid('Use at least 0.000001 for positive values.')
  switch(slug){
    case 'customer-acquisition-cost-calculator':{
      if(!n.customers)return invalid('Enter at least one new customer to calculate CAC.')
      const total=n.spend+n.salesCosts
      const cac=total/n.customers
      return {results:[
        metric('Customer acquisition cost',cac),
        metric('Total acquisition costs',total),
        metric('Advertising per new customer',n.spend/n.customers),
        metric('LTV:CAC',n.lifetime>0?divide(n.lifetime,cac):null,'ratio'),
        metric('CAC payback',divide(cac,n.monthly),'months')
      ],note:'A dash means the relevant margin is unavailable or CAC is zero for the ratio. Payback assumes a steady monthly gross margin.'}
    }
    case 'roas-calculator':{
      if(!n.spend)return invalid('Enter ad spend above zero to calculate ROAS.')
      const gross=o.marginMode?n.revenue*n.margin/100:n.revenue-n.cost
      const margin=o.marginMode?n.margin/100:divide(gross,n.revenue)
      const profit=gross-n.spend
      return {results:[metric('Return on ad spend',n.revenue/n.spend,'ratio'),metric('Break-even ROAS',margin&&margin>0?1/margin:null,'ratio'),metric('Profit after ads',profit),metric('Advertising cost of sales (ACOS)',divide(n.spend*100,n.revenue),'pct')],note:margin===null?'Enter revenue to estimate your gross margin.':margin<=0?'With no positive gross margin, there is no break-even ROAS.':profit<0?'Gross profit falls short of ad spend. Check pricing, direct costs and traffic quality.':'Profit after ads excludes overheads, tax and any other costs you have left out.'}
    }
    case 'cpc-calculator':{
      if(o.projectMode){
        if(!n.cpc)return invalid('Enter an expected cost per click above zero.')
        return {results:[metric('Clicks within budget',floor(n.budget/n.cpc),'whole'),metric('Cost of target clicks',n.target*n.cpc),metric('Budget left after target',n.budget-n.target*n.cpc)],note:'Click volume rounds down to a whole click. The projection assumes a constant average CPC.'}
      }
      if(!n.clicks)return invalid('Enter at least one click to calculate CPC.')
      return {results:[metric('Cost per click',n.spend/n.clicks),metric('Cost of 100 clicks',100*n.spend/n.clicks),metric('Cost of 1,000 clicks',1000*n.spend/n.clicks)],note:'The projections use your average price. Actual auction prices can change as you scale.'}
    }
    case 'conversion-rate-calculator':{
      if(!n.visitors)return invalid('Enter at least one visitor.')
      if(n.conversions>n.visitors)return invalid('Converted visitors cannot exceed total visitors. Count each visitor once.')
      const needed=ceil(n.visitors*n.target/100)
      return {results:[metric('Conversion rate',100*n.conversions/n.visitors,'pct'),metric('Extra conversions needed',Math.max(0,needed-n.conversions),'whole'),metric('Conversions at target',needed,'whole')],note:needed<=n.conversions?'You have already reached your target rate.':'This assumes the same number of visitors. Required conversions round up to a whole person.'}
    }
    case 'google-ads-budget-calculator':{
      if(!n.rate||!n.cpc||!n.goal)return invalid('Target, click cost and conversion rate must all be above zero.')
      const clicks=ceil(n.goal*100/n.rate)
      return {results:[metric('Monthly ad budget',clicks*n.cpc),metric('Clicks needed',clicks,'whole'),metric(o.sales?'Expected cost per sale':'Expected cost per lead',n.cpc*100/n.rate)],note:'This is media spend only. We round clicks up before calculating the budget. Results depend on available traffic and your actual conversion rate.'}
    }
    case 'facebook-ads-cost-calculator':{
      if(!n.cpm)return invalid('Enter a cost per 1,000 impressions above zero.')
      const views=1000*n.budget/n.cpm, clicks=views*n.ctr/100, leads=clicks*n.rate/100
      return {results:[metric('Estimated leads',leads,'count'),metric('Impressions',views,'count'),metric('Link clicks',clicks,'count'),metric('Cost per acquisition',divide(n.budget,leads))],note:leads?'Each lead counts as one acquisition here. The model uses link clicks and keeps fractional estimates until display.':'There are no projected leads, so cost per acquisition is undefined.'}
    }
    case 'seo-roi-calculator':{
      if(!n.investment)return invalid('Enter a monthly SEO investment above zero.')
      const leads=n.traffic*n.rate/100, value=leads*n.value
      return {results:[metric('Estimated monthly ROI',100*(value-n.investment)/n.investment,'pct'),metric('Payback for one month’s fee',divide(n.investment,value),'months'),metric('Leads to break even',n.value?ceil(n.investment/n.value):null,'whole'),metric('Extra leads per month',leads,'count'),metric('Estimated monthly value',value)],note:value?'Payback covers a single fee at the estimated monthly value. It excludes ramp-up time and future fees.':'There is no payback at zero monthly value. ROI includes the full monthly fee.'}
    }
    case 'cost-per-lead-calculator':{
      if(!n.leads)return invalid('Enter at least one lead to calculate CPL.')
      if(n.qualified>n.leads)return invalid('Qualified leads cannot exceed total leads.')
      return {results:[metric('Cost per lead',n.spend/n.leads),metric('Cost per qualified lead',divide(n.spend,n.qualified)),metric('Qualification rate',100*n.qualified/n.leads,'pct')],note:n.qualified?'Use the same qualification criteria when comparing campaigns.':'With no qualified leads, cost per qualified lead is undefined.'}
    }
    case 'booked-job-calculator':{
      if(n.gJobs>n.gLeads||n.mJobs>n.mLeads)return invalid('Bookings cannot exceed leads in either channel. Count one first booking per lead.')
      const g=n.gSpend+(o.fees?n.gFee:0),m=n.mSpend+(o.fees?n.mFee:0)
      const a=divide(g,n.gJobs),b=divide(m,n.mJobs)
      const note=a===null||b===null?'A channel needs at least one booking for a cost comparison.':Math.abs(a-b)<0.000001?'Both channels have the same cost per booking.':(a<b?'Google Ads':'Meta Ads')+' costs less per booking. Check job values and cancellations before moving budget.'
      return {results:[metric('Google cost per job',a),metric('Meta cost per job',b),metric('Google booking rate',divide(n.gJobs*100,n.gLeads),'pct'),metric('Meta booking rate',divide(n.mJobs*100,n.mLeads),'pct'),metric('Cost difference per job',a===null||b===null?null:Math.abs(a-b))],note}
    }
    default:return invalid('Choose an available calculator.')
  }
}
