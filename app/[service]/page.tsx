import {notFound} from 'next/navigation'
import {channels,channelNames,services,type Channel} from '@/lib/plans'
import {ArrowRight,Check} from 'lucide-react'
import Link from 'next/link'
import {Intro,Schema,Callout,Rows,Title} from '@/components/Common'
import {meta,base} from '@/lib/seo'
const details: Record<Channel,{heading:string,copy:string[],guide:string,tool:string,toolName:string}> = {
 google:{heading:'Which searches actually lead to a sale?',copy:['We agree on the job, product or service you want more of. Then we separate high-intent searches from broad research, set a daily budget and check the path from a search to a call or purchase.','A plumber may want hot water replacements, yet pay for people looking for spare parts. We review search terms against actual enquiries and use exclusions, copy and landing page changes to tighten that match.','We look at spend, conversions and cost per qualified enquiry. If you can share outcomes, we can also compare cost per booked job across campaigns.'],guide:'google-ads',tool:'google-ads-budget-calculator',toolName:'Google Ads budget calculator'},
 meta:{heading:'Which offer gets a useful response?',copy:['We choose the action you need on Facebook and Instagram and build creative tests from your existing assets. We check where responses go and how your team follows up.','An enquiry form can collect lots of names from outside your service area. We test a clearer offer, a location cue or a qualifying question, then compare the proportion of people you can actually serve.','We monitor creative performance and acquisition costs. You tell us which leads became real conversations, appointments or paid orders so we can decide where to put the next dollar.'],guide:'meta-ads',tool:'facebook-ads-cost-calculator',toolName:'Facebook Ads cost calculator'},
 seo:{heading:'Which pages deserve your attention?',copy:['We check how people find your website, whether search engines can reach the right pages and how a visitor gets from an answer to an enquiry. We agree on a manageable set of priorities for the month.','A category page might already show up for a valuable search but fail to explain product compatibility. We review the query, make the page more useful and strengthen the links into it.','We track changes in organic visibility, relevant visits and enquiries. You see the pages worked on and what comes next. Larger development jobs and new content projects are scoped separately.'],guide:'seo',tool:'seo-roi-calculator',toolName:'SEO ROI calculator'}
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
 return meta(channelNames[k]+' management from US$299/month',s.line+' See the monthly scope, reporting and bundle prices for '+channelNames[k]+' management.',s.path)
}
export default async function Service({params}:Props){
 const k=await lookup(params),s=services[k],name=channelNames[k],d=details[k]
 return <>
 <Schema data={{'@type':'Service',name:name+' management',serviceType:name+' management',url:base+s.path,provider:{'@id':base+'/#org'},offers:{'@type':'Offer',price:299,priceCurrency:'USD',url:base+'/pricing',priceSpecification:{'@type':'UnitPriceSpecification',price:299,priceCurrency:'USD',billingDuration:'P1M'}}}}/>
 <Intro items={[[ 'Services','/services' ],[name,s.path]]} title={name+' management'} text={s.line+' US$299 a month for this channel.'+(k==='seo'?'':' Advertising spend is separate.')} art={k}/>
 <div className="wrap section actions"><Link href={'/get-started?channels='+k} className="btn">Get started <ArrowRight/></Link><Link href="/pricing" className="plainlink">Compare bundles</Link></div>
 <section className="wrap section rule twocol"><div><h2>{d.heading}</h2><ul className="scope">{s.items.map(it=><li key={it}><Check/>{it}</li>)}</ul></div>
 <div className="process">{d.copy.map((body,i)=><section key={i}><h3>{['Where we start','What we test','What we report'][i]}</h3><p>{body}</p></section>)}</div></section>
 <div className="wrap section"><Title title="Do your own research"/><Rows rows={[[ '/guides/'+d.guide,'The '+name+' guide'],['/tools/'+d.tool,d.toolName],['/how-it-works','How we work together']]}/></div>
 <Callout href="/contact" label="Talk to the team" title="Have a specific question?" text="Tell us about your business, what you’ve tried and where you’re stuck." action="Get in touch"/></>
}
