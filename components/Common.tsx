import Link from 'next/link'
import {ArrowRight, ArrowUpRight, ChevronRight, Plus} from 'lucide-react'
import {base} from '@/lib/seo'
import {channelNames,channels,type Channel} from '@/lib/plans'
export function Schema({data}:{data:object}) {
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org',...data}).replace(/</g,'\\u003c')}}/>
}
export function Crumbs({items}:{items:[string,string][]}) {
 const parts = [['Home','/'],...items]
 return <><nav aria-label="Breadcrumb" className="crumbs">{parts.map(([name,url],i)=><span key={url}>{i>0&&<ChevronRight size={15} aria-hidden/>}{i===items.length?<span aria-current="page">{name}</span>:<Link href={url}>{name}</Link>}</span>)}</nav>
 <Schema data={{'@type':'BreadcrumbList',itemListElement:parts.map(([name,url],i)=>({'@type':'ListItem',name,item:base+url,position:i+1}))}}/></>
}
export function Intro({title,text,label,items,art}:{title:string,text:string,label?:string,items:[string,string][],art?:string}){
 return <section className="wrap"><Crumbs items={items}/><div className={'intro '+(art?'hasart':'')}><div>{label&&<span className="eyebrow">{label}</span>}<h1>{title}</h1><p>{text}</p></div>{art&&<div className={'introart '+art}><img src={'/brand/'+art+'.webp'} alt="" width="360" height="360"/></div>}</div></section>
}
export function Title({title,href,action}:{title:string,href?:string,action?:string}){
 return <div className="titleline"><h2>{title}</h2>{href&&<Link className="jump" href={href}>{action}<ArrowUpRight aria-hidden/></Link>}</div>
}
export function Covers(){
 return <div className="covers">{channels.map((id:Channel)=><Link key={id} href={'/guides/'+(id==='seo'?id:id+'-ads')} className={'cover '+id} aria-label={channelNames[id]+' guide'}><span>{channelNames[id]}</span><img src={'/brand/'+id+'.webp'} alt="" width="640" height="640"/><ArrowUpRight className="up" aria-hidden/></Link>)}</div>
}
export function Rows({rows}:{rows:string[][]}){
 return <div className="rows">{rows.map(([href,title,description])=><Link href={href} key={href}><div><h3>{title}</h3>{description&&<p>{description}</p>}</div><ArrowUpRight aria-hidden/></Link>)}</div>
}
export function Faq({faqs}:{faqs:[string,string][]}){
 if(!faqs.length)return null
 return <div className="faq">
 <Schema data={{'@type':'FAQPage',mainEntity:faqs.map(([name,text])=>({
  '@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}
 }))}}/><h2>Common questions</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}<Plus aria-hidden/></summary><p>{a}</p></details>)}</div>
}
export function Callout({label='Get expert help',title='Need a hand?',text='Find a connected business for Google Ads, Facebook and Instagram ads, SEO or a website.',href='/get-started',action='Choose who can help'}:{label?:string,title?:string,text?:string,href?:string,action?:string}){
 return <aside className="callout"><div className="wrap"><div><span className="eyebrow">{label}</span><h2>{title}</h2><p>{text}</p></div><Link className="btn dark" href={href}>{action} <ArrowRight/></Link></div></aside>
}

export function PlanningGuides(){
 return <section className="wrap section rule twocol">
  <h2>Plan your budget and first campaign</h2>
  <Rows rows={[
   ['/guides/how-much-do-instagram-ads-cost','Set an Instagram budget for boosts or a campaign'],
   ['/guides/how-to-hire-an-seo-consultant','Prepare a brief for an SEO consultant'],
   ['/guides/ecommerce-seo-services','Check an ecommerce SEO proposal'],
   ['/guides/local-seo-services','Decide which local SEO tasks to outsource'],
   ['/guides/how-much-does-seo-cost-australia','Compare Australian SEO quotes'],
   ['/guides/how-much-does-a-website-cost-australia','Budget for a website in Australia'],
   ['/guides/google-ads-agency-cost-australia','Check Australian Google Ads agency fees'],
   ['/guides/website-redesign-services','Decide whether to fix or redesign your website'],
   ['/guides/seo-for-roofers','Turn local roofing searches into inspections'],
   ['/guides/how-to-hire-a-google-ads-consultant','Interview a Google Ads specialist'],
   ['/guides/facebook-lead-ads','Compare instant forms with calls and messages'],
   ['/guides/how-to-hire-a-facebook-ads-agency','Choose a Facebook ads agency and check access'],
   ['/guides/google-ads-for-small-business','Plan a first Google Ads campaign for a small business'],
   ['/guides/seo-for-dentists','Plan dental service pages and measure first visits'],
   ['/guides/small-business-website-design','Write a brief for your first small business website'],
   ['/industries/veterinarians','Plan a veterinary clinic campaign']
  ]}/>
 </section>
}
