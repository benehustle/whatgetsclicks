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
export function Callout({label='Get expert help',title='Want us to run it?',text='Choose Google Ads, Meta Ads or SEO. Management starts at US$299 a month. Ad spend is separate.',href='/pricing',action='See pricing'}:{label?:string,title?:string,text?:string,href?:string,action?:string}){
 return <aside className="callout"><div className="wrap"><div><span className="eyebrow">{label}</span><h2>{title}</h2><p>{text}</p></div><Link className="btn dark" href={href}>{action} <ArrowRight/></Link></div></aside>
}
