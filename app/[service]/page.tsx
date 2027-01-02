import {notFound} from 'next/navigation'
import {channels,channelNames,services,type Channel} from '@/lib/plans'
import {Check} from 'lucide-react'
import PartnerHandoff from '@/components/PartnerHandoff'
import {Intro,Rows,Title} from '@/components/Common'
import {meta} from '@/lib/seo'
const details: Record<Channel,{heading:string,copy:string[],guide:string,tool:string,toolName:string}> = {
 google:{heading:'Which searches actually lead to a sale?',copy:['Start by naming the job, product or service you want more of. Then separate high-intent searches from broad research, set a daily budget and check the path from a search to a call or purchase.','A plumber may want hot water replacements, yet pay for people looking for spare parts. Ask your manager to review search terms against actual enquiries and use exclusions, copy and landing page changes to tighten that match.','Look at spend, conversions and cost per qualified enquiry. Match enquiries to sales to compare cost per booked job across campaigns.'],guide:'google-ads',tool:'google-ads-budget-calculator',toolName:'Google Ads budget calculator'},
 meta:{heading:'Which offer gets a useful response?',copy:['Choose the action you need on Facebook and Instagram and build creative tests from your existing assets. Check where responses go and how your team follows up.','An enquiry form can collect lots of names from outside your service area. Try a clearer offer, a location cue or a qualifying question, then compare the proportion of people you can actually serve.','Monitor creative performance and acquisition costs. Record which leads became real conversations, appointments or paid orders to decide where to put the next dollar.'],guide:'meta-ads',tool:'facebook-ads-cost-calculator',toolName:'Facebook Ads cost calculator'},
 seo:{heading:'Which pages deserve your attention?',copy:['Check how people find your website, whether search engines can reach the right pages and how a visitor gets from an answer to an enquiry. Agree on a manageable set of priorities for the month.','A category page might already show up for a valuable search but fail to explain product compatibility. Ask your manager to review the query, make the page more useful and strengthen the links into it.','Track changes in organic visibility, relevant visits and enquiries. Ask for a list of pages changed and the next priorities. Check whether the quote covers development and new content.'],guide:'seo',tool:'seo-roi-calculator',toolName:'SEO ROI calculator'}
}
type Props={params:Promise<{service:string}>}
export const dynamicParams=false
export function generateStaticParams(){return channels.map(key=>({service:services[key].path.slice(1)}))}
async function lookup(params:Props['params']){
 const {service}=await params
 return channels.find(key=>services[key].path==='/'+service)??notFound()
}
export async function generateMetadata({params}:Props){
 const k=await lookup(params), s=services[k]
 return meta(channelNames[k]+' management explained',s.line+' Learn what to ask '+channelNames[k]+' specialists about setup, priorities and measuring results.',s.path)
}
export default async function Service({params}:Props){
 const k=await lookup(params),s=services[k],name=channelNames[k],d=details[k]
 return <>
 <Intro items={[[ 'Services','/services' ],[name,s.path]]} title={name+' management'} text={s.line+' Here’s what to look for in a management proposal.'+(k==='seo'?'':' Advertising spend is separate.')} art={k}/>
 <section className="wrap section rule twocol"><div><h2>{d.heading}</h2>
 {k==='meta'&&<p>Choose an offer that helps someone decide whether to enquire. For a kitchen resurfacing job, invite the homeowner to send a photo and suburb for an initial assessment. Compare the cost of suitable requests with the jobs you can actually book before increasing spend.</p>}
 {k==='seo'&&<p>Start with pages that attract relevant searches but leave visitors unsure how to enquire. Check the search terms, read the page on a phone and try the next step. Fix missing service details, unclear coverage and broken forms before commissioning more content.</p>}
 {k==='google'&&<p>Match the searches in your Google Ads report with the jobs your team accepts. Review calls and quote requests by service and area, then check which enquiries became paid work. Use those patterns to decide which searches deserve more budget and which to exclude.</p>}
 <ul className="scope">{s.items.map(it=><li key={it}><Check/>{it}</li>)}</ul></div>
 <div className="process">{d.copy.map((body,i)=><section key={i}><h3>{['Where to start','What to test','What to measure'][i]}</h3><p>{body}</p></section>)}</div></section>
 <div className="wrap section"><Title title="Do your own research"/><Rows rows={[[ '/guides/'+d.guide,'The '+name+' guide'],...(k==='seo'?[
   ['/guides/how-much-does-seo-cost-australia','Compare Australian SEO quotes'],
   ['/guides/how-to-hire-an-seo-consultant','Choose and brief an SEO consultant'],
   ['/guides/ecommerce-seo-services','Scope SEO work for an online store'],
   ['/guides/seo-for-roofers','Plan search pages for roofing services'],
   ['/guides/local-seo-services','Compare local SEO services by location']
 ]:k==='google'?[['/guides/google-ads-for-small-business','Plan a first Google Ads campaign for a small business'],['/guides/how-to-hire-a-google-ads-consultant','Choose and onboard a Google Ads consultant'],['/guides/google-ads-agency-cost-australia','Compare Australian Google Ads agency fees']]:[
   ['/guides/how-to-hire-a-facebook-ads-agency','Choose a Facebook ads agency and check access'],['/guides/facebook-lead-ads','Compare instant forms and website leads'],
   ['/guides/how-much-do-instagram-ads-cost','Budget for Instagram placements and creative']
 ]),['/tools/'+d.tool,d.toolName],['/how-it-works','How to get help']]}/></div>
 <div className="wrap"><PartnerHandoff brands={[k]} placement={s.path.slice(1)} variant="compact"/></div>
 </>
}
