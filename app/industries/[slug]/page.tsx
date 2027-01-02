import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight, Calculator } from 'lucide-react'
import { industries } from '@/data/industries'
import { sections, comparisons } from '@/data/industry-sections'
import { first } from '@/data/industries-a'
import { second } from '@/data/industries-b'
import { Callout, Faq, Intro, Schema } from '@/components/Common'
import { CampaignChecklist, Exclusions } from '@/components/CampaignChecklist'
import { base, brand, meta, published } from '@/lib/seo'
import s from '@/components/Article.module.css'
import c from './industry.module.css'

const marketplaces=['etsy-sellers','amazon-sellers']
const december28=['real-estate-investors','pest-control','photographers']
const december29=['nonprofits','apps','doctors']
const updates:Record<string,[string,string]>={
  hvac:['HVAC marketing for repairs, seasonal service and replacements','Plan heating and cooling ads around local seasons. Route urgent repairs to dispatch, fill maintenance slots and track replacement quotes through installation.'],
  'med-spas':['Med spa marketing and lead generation for consultations','Check advertising policies, improve consultation bookings and follow up privately. Measure med spa lead quality by attended first visits and booking gaps.'],
  ecommerce:['Paid ads for ecommerce — Google Shopping, Search and Meta','Compare Google Shopping, paid search and Meta ads for ecommerce. Work out what you can pay per order after product costs, delivery and returns.'],
  hotels:['Paid search for hotels — direct bookings and commission','Separate hotel brand searches from destination campaigns. Compare the cost of direct bookings with travel agency commission after cancellations and completed stays.'],
  'insurance-agents':['Google Ads for insurance brokers and agents by policy type','Split Google Ads by the cover your brokerage can arrange. See sample searches and ads, separate claims from new quotes and track the cost of a bound policy.'],
  therapists:['Google Ads for therapists and counsellors — DIY or agency?','Decide when to hire a Google Ads agency for therapists. Match AdWords searches to available sessions, check tracking and compare fees with attended appointments.'],
  plumbers:['Meta ads for plumbers — Facebook, Instagram or Google Search?','Test Facebook and Instagram ads for hot water replacements, use Google Ads for urgent plumbing calls and track accepted quotes. Includes local SEO and a worked budget.']
}
const displayDate=new Intl.DateTimeFormat('en-AU',{dateStyle:'long',timeZone:'UTC'})
const publicationDate=(slug:string)=>
  slug==='veterinarians'?'2026-12-30':
  december29.includes(slug)?'2026-12-29':
  december28.includes(slug)?'2026-12-28':
  marketplaces.includes(slug)?'2026-12-25':
  ['accountants','cleaning-companies'].includes(slug)?'2026-12-24':
  ['healthcare','b2b','insurance-agents'].includes(slug)?'2026-12-23':published
const siblings:Record<string,string[]>={
  nonprofits:['small-businesses', 'local-businesses', 'b2b'],
  veterinarians:['doctors','healthcare','local-businesses','small-businesses'],
  doctors:['veterinarians','healthcare', 'dentists', 'therapists'],
  apps:['saas', 'b2b', 'ecommerce'],
  accountants:['law-firms','b2b'], 'cleaning-companies':['local-businesses','moving-companies','pest-control'],
  healthcare:['dentists','veterinarians','therapists','doctors'], b2b:['saas','small-businesses','apps','nonprofits'],
  'insurance-agents':['real-estate','law-firms'], dentists:['healthcare','med-spas','doctors'],
  saas:['b2b','ecommerce','apps'], 'real-estate':['insurance-agents','contractors','real-estate-investors','photographers'],
  'law-firms':['insurance-agents','b2b','accountants'], 'med-spas':['healthcare','chiropractors'],
  therapists:['healthcare','local-businesses','doctors'], chiropractors:['healthcare','therapists'],
  contractors:['roofers','electricians','real-estate-investors'], roofers:['contractors','hvac'],
  plumbers:['hvac','electricians','pest-control'], electricians:['plumbers','contractors'],
  hvac:['plumbers','roofers'], 'moving-companies':['real-estate','local-businesses','cleaning-companies'],
  'car-dealerships':['insurance-agents','local-businesses'],
  restaurants:['hotels','local-businesses'], hotels:['restaurants','real-estate'],
  'real-estate-investors':['real-estate','contractors'],
  'pest-control':['cleaning-companies','plumbers'],
  photographers:['real-estate','local-businesses'],
  'etsy-sellers':['amazon-sellers','ecommerce','shopify-stores'],
  'amazon-sellers':['etsy-sellers','ecommerce','shopify-stores'],
  ecommerce:['shopify-stores','saas',...marketplaces,'apps'], 'shopify-stores':['ecommerce','small-businesses',...marketplaces],
  'local-businesses':['small-businesses','veterinarians','restaurants','photographers','nonprofits'], 'small-businesses':['local-businesses','veterinarians','b2b','nonprofits']
}
const playbooks = {...first, ...second}
type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() { return industries.map(({slug})=>({slug})) }

const contents = [
  ['start','Where to start'], ['google-ads','Google Ads'], ['meta-ads','Meta Ads'],
  ['seo','SEO'], ['budget','Worked budget'], ['checklist','Landing page checklist'],
  ['test','First experiment'], ['demand','Marketing search data']
]
const revised=['electricians','healthcare','small-businesses','local-businesses']
const december30=['veterinarians',...revised]
const january2=['hvac','med-spas']
const january1=['ecommerce','hotels']
const december31=['insurance-agents','therapists','plumbers','ecommerce','shopify-stores','local-businesses']
const editorial=(slug:string)=>january2.includes(slug)||january1.includes(slug)||december31.includes(slug)||december30.includes(slug)
const modifiedDate=(slug:string)=>january2.includes(slug)?'2027-01-02':january1.includes(slug)?'2027-01-01':december31.includes(slug)?'2026-12-31':revised.includes(slug)?'2026-12-30':undefined
const electricianSections = [
  {
    id:'electrician-test', label:'Split a test',
    heading:'How should electricians split a test between Google Ads and Meta Ads?',
    answer:'Give Google Ads and Meta Ads equal spending limits for the same planned installation in the same suburbs. Use search ads to reach people requesting quotes and Facebook or Instagram to show the finished work. Compare accepted quotes after both groups have had time to decide.',
    steps:[
      'Choose a job such as ceiling fan installation and reserve enough estimator time for both channels.',
      'Send both campaigns to the same quote form. Record the source and remove duplicate requests.',
      'Use the same callback window and pricing process. Keep urgent repairs outside the test.',
      'Divide each channel’s spend by accepted quotes and check travel and labour margins before moving budget.'
    ]
  },
  {
    id:'electrician-search', label:'Search campaigns',
    heading:'How do Google Ads work for electricians?',
    answer:'Google Search ads let electricians bid to appear when someone searches for a service in their area. A repair ad can lead straight to a phone call, while an installation ad can collect quote requests. Track each enquiry through to a completed job to judge the cost.',
    steps:[
      'Group “electrician available today” separately from “ceiling fan installation quote”.',
      'Show the call option during staffed hours and send quote requests to the estimator.',
      'Divide spend for each group by the new jobs its customers paid for.'
    ]
  },
  {
    id:'electrician-social', label:'Facebook and Instagram',
    heading:'Do Meta ads work for electricians?',
    answer:'Meta ads can help electrical contractors win planned work on Facebook and Instagram. A short video showing how new lighting changes a shop gives owners a reason to request a quote. For an urgent fault, prioritise search ads that reach people already looking for help.',
    steps:[
      'Film the same display before and after installation with the shop owner’s permission.',
      'Ask which rooms need lighting and when the premises can close for work.',
      'Compare the cost per accepted quote across the two platforms, including follow-up time.'
    ]
  },
  {
    id:'electrician-local', label:'Local visibility',
    heading:'How can an electrician improve local SEO?',
    answer:'An electrician can improve local SEO by keeping the Google Business Profile accurate and publishing service pages that explain where the team works. Use completed projects to answer local questions about access, scheduling and equipment, then link each example to the relevant booking option.',
    steps:[
      'Check the phone number, service areas and holiday hours against the duty roster.',
      'Describe how the crew arranged building access for a recent apartment lighting job.',
      'Invite customers to review completed work and log which suburbs generate bookings.'
    ]
  }
]
const research='/research/ads-benchmarks'
const commonReferences = [
  ['Google Ads · Keyword Planner metrics','https://support.google.com/google-ads/answer/3022575?hl=en'],
  ['Google Ads · Negative keywords','https://support.google.com/google-ads/answer/2453972?hl=en'],
  ['Google Search Central · SEO starter guide','https://developers.google.com/search/docs/fundamentals/seo-starter-guide']
]
function lookup(slug:string) {
  const item=industries.find(i=>i.slug===slug)
  const book=playbooks[slug]
  if (!item || !book) notFound()
  const name = [...marketplaces,'b2b','saas','shopify-stores','hvac','accountants'].includes(slug) ? item.name : item.name.toLowerCase()
  const title = slug==='electricians' ? 'Google Ads for electricians vs Facebook and Instagram ads' : 'Google Ads, Meta Ads and SEO for '+name
  const path = '/industries/'+slug
  const description = slug==='electricians'
    ? 'Compare Google Ads and Meta Ads for electricians. Test Facebook and Instagram against Search for installations, route urgent calls and measure cost per accepted quote.'
    : 'A marketing playbook for '+name+' with search terms, sample ads, a worked budget, a landing page checklist and a first campaign experiment.'
  return {item, book, title:updates[slug]?.[0]??title, description:updates[slug]?.[1]??description, path}
}

export async function generateMetadata({params}:Props) {
  const {slug}=await params
  const {title, description, path} = lookup(slug)
  const m=meta(title,description,path)
  return {...m,openGraph:{...m.openGraph,type:'article' as const,publishedTime:publicationDate(slug),modifiedTime:modifiedDate(slug),authors:[editorial(slug)?brand+' editorial team':brand]}}
}

function CopyBlock({text}:{text:string}) {
  const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z])/)
  const at = sentences.length>=4 ? Math.ceil(sentences.length/2) : sentences.length
  return <><p>{sentences.slice(0,at).join(' ')}</p>{sentences.length>at&&<p>{sentences.slice(at).join(' ')}</p>}</>
}

function Example({text,label}:{text:string,label:string}) {
  const [head,body] = text.split(' — ')
  return <figure className={c.sample}><figcaption>{label}</figcaption>
    <blockquote>{body?<><strong>{head}</strong>{body}</>:text}</blockquote></figure>
}

const format=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:2})
const usd=(n:number)=>'US$'+format(n)
function Budget({scenario,slug}:{scenario:number[],slug:string}) {
  const [spend,cpc,rate]=scenario
  const clicks=spend/cpc
  const outcomes=clicks*rate/100
  const action=slug==='veterinarians'?'first appointment':slug==='nonprofits'?'donation':slug==='apps'?'install':[...marketplaces,'ecommerce','shopify-stores'].includes(slug)?'order':
    ['restaurants','hotels'].includes(slug)?'reservation':slug==='saas'?'trial signup':'enquiry'
  const plural=action==='enquiry'?'enquiries':action+'s'
  return <section id="budget">
    <h2>What could {usd(spend)} buy?</h2>
    {slug==='roofers'||sections[slug]||december31.includes(slug)||(revised.includes(slug)&&slug!=='electricians')?
      <p>In this illustrative monthly budget, {usd(spend)} in advertising spend buys {format(clicks)} clicks at {usd(cpc)} each. If {rate}% of those clicks turn into {plural}, the campaign generates {format(outcomes)} {plural} at {usd(spend/outcomes)} per {action}. Use your own campaign figures to check how the result changes.</p>:
      december28.includes(slug)||slug==='electricians'?
      <p>In this illustrative scenario, {usd(spend)} in monthly ad spend could generate {format(outcomes)} enquiries at {usd(spend/outcomes)} each. That assumes {format(clicks)} clicks at {usd(cpc)} per click and a {rate}% enquiry rate. Actual costs and conversion rates depend on your market and offer.</p>:
      <p>Suppose you spend {usd(spend)} on ads in a month, pay {usd(cpc)} per click and turn {rate}% of clicks into {plural}. These inputs are illustrative. Actual costs and conversion rates depend on your market and offer.</p>}
    <div className={c.math}>
      <strong>{usd(spend/outcomes)} per {action}</strong>
      <p>{usd(spend)} ÷ {usd(cpc)} = {format(clicks)} clicks<br/>
      {format(clicks)} clicks × {rate}% = {format(outcomes)} {plural}<br/>
      {usd(spend)} ÷ {format(outcomes)} = {usd(spend/outcomes)} per {action}</p>
    </div>
    <p className={c.fineprint}>This example covers media spend only. Include fees and production costs when assessing profitability. At half the assumed conversion rate, the media cost per {action} rises to {usd(2*spend/outcomes)}.</p>
    <Link href="/tools/google-ads-budget-calculator" className="plainlink" style={{marginTop:18}}>Try your own budget <ArrowUpRight aria-hidden/></Link>
  </section>
}

export default async function Industry({params}:Props) {
  const {slug}=await params
  const {book:b,item,title,path,description}=lookup(slug)
  const references=[...commonReferences]
  if(slug==='med-spas') references.push(['Google Ads · Healthcare and medicines','https://support.google.com/adspolicy/answer/176031?hl=en'])
  if(slug==='ecommerce') references.push(['Google Ads · Shopping ads','https://support.google.com/google-ads/answer/2454022?hl=en'])
  if(slug==='real-estate-investors') references.push(
    ['Meta · Special Ad Category (housing ads)','https://www.facebook.com/business/help/298000447747885'])
  if(slug==='etsy-sellers') references.push(
    ['Etsy · Listing titles and search relevance','https://www.etsy.com/seller-handbook/article/1399426136697'],
    ['Etsy · Offsite Ads','https://help.etsy.com/hc/en-us/articles/360000338367-How-Etsy-s-Offsite-Ads-Work'])
  if(slug==='amazon-sellers') references.push(
    ['Amazon · Listing SEO','https://sell.amazon.com/blog/amazon-seo'],
    ['Amazon Ads · Amazon Attribution','https://advertising.amazon.com/solutions/products/amazon-attribution'])
  if(slug==='healthcare'||slug==='insurance-agents'){
    references.push(['Meta · Advertising standards','https://eventsmanager.facebook.com/business/learn/lessons/advertising-standards-best-practices'])
  }
  if(slug==='b2b') references.push(['Google Ads · Enhanced conversions for leads','https://support.google.com/google-ads/answer/11021502?hl=en'])
  if(slug==='nonprofits') references.push(
    ['Google Ad Grants','https://support.google.com/nonprofits/answer/18865830?hl=en'],
    ['Ad Grants policy compliance','https://support.google.com/nonprofits/answer/9314402'])
  if(slug==='apps') references.push(['Google Ads · About App campaigns','https://support.google.com/google-ads/answer/6247380?hl=en'])
  if(slug==='doctors') references.push(
    ['Google Ads · Healthcare and Medicines policy update, October 2025','https://support.google.com/adspolicy/answer/16606361?hl=en'],
    ['HHS · HIPAA','https://www.hhs.gov/hipaa/index.html'])
  if(slug==='veterinarians'||slug==='electricians') references.push(
    ['Google Business Profile · Local ranking','https://support.google.com/business/answer/7091?hl=en'],
    ['Google Business Profile · Representation guidelines','https://support.google.com/business/answer/3038177?hl=en'],
    ['Google Ads · Geographic targeting','https://support.google.com/google-ads/answer/2453995?hl=en-AU'])
  if(slug==='therapists') references.push(['Google Ads · Google AdWords is now Google Ads','https://support.google.com/google-ads/answer/9028765?hl=en'])
  if(slug==='insurance-agents') references.push(['Google Ads · Qualified and converted leads','https://support.google.com/google-ads/answer/11459091?hl=en'])
  if(slug==='plumbers') references.push(['Meta Blueprint · Lead ads with forms, calls and messages','https://www.facebookblueprint.com/student/path/253057'])
  const updated=modifiedDate(slug)
  const extra=slug==='electricians'?electricianSections:sections[slug]??[]
  const comparison=comparisons[slug]
  const navigation=contents.flatMap(entry=>entry[0]==='budget'?[...extra.map(({id,label})=>[id,label]),...(comparison?[[ 'channels','Channel comparison' ]]:[]),entry]:[entry])
  const related=siblings[slug] ?? ['local-businesses','small-businesses']
  const date=publicationDate(slug)
  const plan='/plan?industry='+slug
  const words=Object.values(b).flat(2).join(' ').split(/\s+/).length
  const org={'@type':'Organization','@id':base+'/#org',name:brand,url:base}
  const lead=b.intro.split(/(?<=[.?!][’”]?)\s+/)[0]
  const families=['Google Ads','SEO','Facebook Ads','Meta Ads']
  return <>
    <article className={s.story}>
      <Schema data={{'@type':'Article',headline:title,description,url:base+path,mainEntityOfPage:base+path,
        datePublished:date,dateModified:updated,author:editorial(slug)?{'@type':'Organization',name:brand+' editorial team',url:base+'/about#editorial-policy'}:org,publisher:org,image:base+'/brand/social.jpg',articleSection:'Industry playbooks',
        citation:[base+research,...references.map(([,url])=>url)]}}/>
      <Intro title={title} text={lead} label={'Industry playbook  /  '+Math.ceil((words+300)/210)+' min read'}
        items={[[ 'Industry playbooks','/industries' ],[item.name,path]]}/>
      <div className="wrap">
        <div className={s.byline}><strong>{brand} editorial team</strong><time dateTime={date}>{displayDate.format(new Date(date))}</time>{updated&&<time dateTime={updated}>Updated {displayDate.format(new Date(updated))}</time>}</div>
        <div className={s.reader}>
          <aside className={s.aside}>
            <nav aria-label="In this playbook">
              <span className="eyebrow">In this playbook</span>
              <ol>{navigation.map(([id,label])=><li key={id}><a href={'#'+id}>{label}</a></li>)}</ol>
              <div className={s.shortcuts}><a href="#questions">Common questions</a><a href="#sources">Sources</a></div>
            </nav>
            <Link href={plan} className={s.tool}><span className="eyebrow"><Calculator size={17} aria-hidden/> Free 30-day plan</span>
              <strong>Build my plan <ArrowUpRight aria-hidden/></strong></Link>
          </aside>
          <div className={s.copy+' '+c.body}>
            <section id="start"><h2>Where to start</h2><div className={c.introText}><CopyBlock text={b.intro.slice(lead.length).trim()}/></div></section>
            <section id="google-ads">
              <h2>Google Ads</h2><CopyBlock text={b.google}/>
              {['small-businesses','hvac'].includes(slug)&&<p><Link href="/guides/google-ads-for-small-business">Match your first Search campaign to staffed hours and job margins</Link>.</p>}
              <h3>Search terms to explore</h3>
              <div className={c.terms}>{b.keywords.map(term=><span key={term}>{term}</span>)}</div>
              <Exclusions terms={b.negatives}/>
              <Link href="/tools/negative-keyword-generator">Build a negative keyword list for your campaign</Link>
              <h3>Example search ads</h3>
              <Example text={b.ads[0]} label="Search ad 01"/><Example text={b.ads[1]} label="Search ad 02"/>
            </section>
            <section id="meta-ads"><h2>Meta Ads</h2><CopyBlock text={b.meta}/>
              <Example text={b.ads[2]} label="Example opening for Facebook or Instagram"/>
            </section>
            <section id="seo"><h2>Search engine optimisation</h2><CopyBlock text={b.seo}/>
              {['dentists','healthcare'].includes(slug)&&<p><Link href="/guides/seo-for-dentists">Check dental clinic listings and measure attended first visits privately</Link>.</p>}
              {['contractors','med-spas'].includes(slug)&&<p><Link href="/guides/small-business-website-design">Plan service pages and test the mobile enquiry form</Link>.</p>}
              {slug==='roofers'&&<p><Link href="/guides/seo-for-roofers">Build roofing service pages and measure booked inspections from search</Link>.</p>}
              {slug==='small-businesses'&&<p><Link href="/guides/website-redesign-services">Decide whether your existing website needs a fix, refresh or redesign</Link>.</p>}
              {['ecommerce','shopify-stores'].includes(slug)&&<p><Link href="/guides/ecommerce-seo-services">Compare ecommerce SEO services for collections, product feeds and store migrations</Link>.</p>}
              {slug==='local-businesses'&&<p><Link href="/guides/local-seo-services">Check what a local SEO package should cover for each location</Link>.</p>}
            </section>
            {extra.map(({id,heading,answer,steps})=><section key={id} id={id}>
              <h2>{heading}</h2>
              <p>{answer}</p>
              <ol>{steps.map(step=><li key={step}>{step}</li>)}</ol>
            </section>)}
            {comparison&&<section id="channels">
              <h2>Choosing a channel</h2>
              <table className={c.channels}><thead><tr><th scope="col">Channel</th><th scope="col">When to use it</th></tr></thead>
                <tbody>{['Google Ads','Meta Ads','SEO'].map((channel,i)=><tr key={channel}><th scope="row">{channel}</th><td>{comparison[i]}</td></tr>)}</tbody>
              </table>
            </section>}
            <Budget slug={slug} scenario={b.scenario}/>
            <section id="checklist"><h2>Landing page checklist</h2><CampaignChecklist key={slug} items={b.checklist}/></section>
            <section id="test"><h2>Your first experiment</h2><CopyBlock text={b.test}/></section>
            <section id="demand">
              <h2>US searches for marketing help</h2>
              <p>These US searches pair a marketing channel with this industry. They measure interest in marketing for the sector. They cannot tell you how many customers are searching for your products or services.</p>
              <table aria-label="US marketing searches by keyword family">
                <thead><tr><th scope="col">Keyword family</th><th scope="col">Average monthly US searches</th></tr></thead>
                <tbody>{item.volume.map((n,i)=><tr key={families[i]}><td>{families[i]}</td><td>{n===null?'No data':format(n)}</td></tr>)}</tbody>
              </table>
              <p className={c.fineprint}>Google Ads Keyword Planner, English, Google Search, United States. Monthly averages from December 2025 to November 2026, retrieved 21 December 2026. Each row uses the highest reported estimate among its wording variants. Groups can overlap. “No data” means the estimate was unavailable. <Link href={research}>See all industries and the research method</Link>.</p>
            </section>
            <div id="questions"><Faq faqs={b.faqs}/></div>
            <section id="sources" className={s.sources}>
              <h2>Sources and method</h2>
              <p>{brand} wrote the example campaigns and exercises. The research report documents the keyword data. Review all suggested ad copy against your own offer and applicable advertising requirements.</p>
              <Link href={research}>Marketing search demand by industry<ArrowUpRight size={18} aria-hidden/></Link>
              {references.map(([label,href])=><a key={href} href={href}>{label}{january2.includes(slug)?' · accessed 2 January 2027':january1.includes(slug)?' · accessed 1 January 2027':december31.includes(slug)?' · accessed 31 December 2026':december30.includes(slug)?' · accessed 30 December 2026':sections[slug]&&' · accessed 29 December 2026'}<ArrowUpRight size={18} aria-hidden/></a>)}
            </section>
            <Link className="btn" href={plan}>Get my free 30-day plan <ArrowRight aria-hidden/></Link>
          </div>
        </div>
      </div>
    </article>
    <section className={'wrap rule section '+s.more+' '+c.links}>
      <div><h2>Channel guides</h2>{[['google-ads','Google Ads'],['meta-ads','Meta Ads'],['seo','SEO']].map(([id,label])=><Link key={id} href={'/guides/'+id}>{label}<ArrowUpRight aria-hidden/></Link>)}</div>
      <div><h2>Useful next steps</h2>
        <Link href="/compare/google-ads-vs-meta-ads">Compare Google Ads and Meta Ads<ArrowUpRight aria-hidden/></Link>
        <Link href="/tools/conversion-rate-calculator">Calculate your conversion rate<ArrowUpRight aria-hidden/></Link>
        <Link href="/pricing">Compare management fees<ArrowUpRight aria-hidden/></Link>
      </div>
      <div><h2>Related playbooks</h2>
        {related.map(key=><Link key={key} href={'/industries/'+key}>{industries.find(i=>i.slug===key)!.name}<ArrowUpRight aria-hidden/></Link>)}
        <Link href="/industries">All industry playbooks<ArrowUpRight aria-hidden/></Link>
      </div>
    </section>
    <Callout title={slug==='roofers'||sections[slug]||revised.includes(slug)||december31.includes(slug)?'Compare management options':undefined}
      text={slug==='nonprofits'?'If your organisation can manage an eligible Ad Grants account itself, paid management is optional. Compare outside help with the staff time you would save.':undefined}/>
  </>
}
