import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight, Calculator } from 'lucide-react'
import { industries } from '@/data/industries'
import { first } from '@/data/industries-a'
import { second } from '@/data/industries-b'
import { Callout, Faq, Intro, Schema } from '@/components/Common'
import { CampaignChecklist, Exclusions } from '@/components/CampaignChecklist'
import { base, brand, meta, published } from '@/lib/seo'
import s from '@/components/Article.module.css'
import c from './industry.module.css'

const playbooks = {...first, ...second}
type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() { return industries.map(({slug})=>({slug})) }

const contents = [
  ['start','Where to start'], ['google-ads','Google Ads'], ['meta-ads','Meta Ads'],
  ['seo','SEO'], ['budget','Worked budget'], ['checklist','Landing page checklist'],
  ['test','First experiment'], ['demand','Marketing search data']
]
const research='/research/ads-benchmarks'
const references = [
  ['Google Ads · Keyword Planner metrics','https://support.google.com/google-ads/answer/3022575?hl=en'],
  ['Google Ads · Negative keywords','https://support.google.com/google-ads/answer/2453972?hl=en'],
  ['Google Search Central · SEO starter guide','https://developers.google.com/search/docs/fundamentals/seo-starter-guide']
]
function lookup(slug:string) {
  const item=industries.find(i=>i.slug===slug)
  const book=playbooks[slug]
  if (!item || !book) notFound()
  const name = ['saas','shopify-stores','hvac'].includes(slug) ? item.name : item.name.toLowerCase()
  const title = 'Google Ads, Meta Ads and SEO for '+name
  const path = '/industries/'+slug
  const description = 'A marketing playbook for '+name+' with search terms, sample ads, a worked budget, a landing page checklist and a first campaign experiment.'
  return {item, book, title, description, path}
}

export async function generateMetadata({params}:Props) {
  const {title, description, path} = lookup((await params).slug)
  const m=meta(title,description,path)
  return {...m,openGraph:{...m.openGraph,type:'article' as const,publishedTime:published,authors:[brand]}}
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
  const action=['ecommerce','shopify-stores'].includes(slug)?'order':
    ['restaurants','hotels'].includes(slug)?'reservation':slug==='saas'?'trial signup':'inquiry'
  const plural=action==='inquiry'?'inquiries':action+'s'
  return <section id="budget">
    <h2>What could {usd(spend)} buy?</h2>
    <p>Suppose you spend {usd(spend)} on ads in a month, pay {usd(cpc)} per click and turn {rate}% of clicks into {plural}. These are hypothetical inputs. Actual costs and conversion rates depend on your market and offer.</p>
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
  const plan='/plan?industry='+slug
  const words=Object.values(b).flat(2).join(' ').split(/\s+/).length
  const org={'@type':'Organization','@id':base+'/#org',name:brand,url:base}
  const lead=b.intro.split(/(?<=[.?!][’”]?)\s+/)[0]
  const families=['Google Ads','SEO','Facebook Ads','Meta Ads']
  return <>
    <article className={s.story}>
      <Schema data={{'@type':'Article',headline:title,description,url:base+path,mainEntityOfPage:base+path,
        datePublished:published,author:org,publisher:org,image:base+'/brand/social.jpg',articleSection:'Industry playbooks',
        citation:[base+research,...references.map(([,url])=>url)]}}/>
      <Intro title={title} text={lead} label={'Industry playbook  /  '+Math.ceil((words+300)/210)+' min read'}
        items={[[ 'Industry playbooks','/industries' ],[item.name,path]]}/>
      <div className="wrap">
        <div className={s.byline}><strong>{brand} editorial team</strong><time dateTime={published}>21 December 2026</time></div>
        <div className={s.reader}>
          <aside className={s.aside}>
            <nav aria-label="In this playbook">
              <span className="eyebrow">In this playbook</span>
              <ol>{contents.map(([id,label])=><li key={id}><a href={'#'+id}>{label}</a></li>)}</ol>
              <div className={s.shortcuts}><a href="#questions">Common questions</a><a href="#sources">Sources</a></div>
            </nav>
            <Link href={plan} className={s.tool}><span className="eyebrow"><Calculator size={17} aria-hidden/> Free 30-day plan</span>
              <strong>Build my plan <ArrowUpRight aria-hidden/></strong></Link>
          </aside>
          <div className={s.copy+' '+c.body}>
            <section id="start"><h2>Where to start</h2><div className={c.introText}><CopyBlock text={b.intro.slice(lead.length).trim()}/></div></section>
            <section id="google-ads">
              <h2>Google Ads</h2><CopyBlock text={b.google}/>
              <h3>Search terms to explore</h3>
              <div className={c.terms}>{b.keywords.map(term=><span key={term}>{term}</span>)}</div>
              <Exclusions terms={b.negatives}/>
              <h3>Example search ads</h3>
              <Example text={b.ads[0]} label="Search ad 01"/><Example text={b.ads[1]} label="Search ad 02"/>
            </section>
            <section id="meta-ads"><h2>Meta Ads</h2><CopyBlock text={b.meta}/>
              <Example text={b.ads[2]} label="Example opening for Facebook or Instagram"/>
            </section>
            <section id="seo"><h2>Search engine optimization</h2><CopyBlock text={b.seo}/></section>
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
              {references.map(([label,href])=><a key={href} href={href}>{label}<ArrowUpRight size={18} aria-hidden/></a>)}
            </section>
            <Link className="btn" href={plan}>Get my free 30-day plan <ArrowRight aria-hidden/></Link>
          </div>
        </div>
      </div>
    </article>
    <section className={'wrap rule section '+s.more}>
      <div><h2>Channel guides</h2>{[['google-ads','Google Ads'],['meta-ads','Meta Ads'],['seo','SEO']].map(([id,label])=><Link key={id} href={'/guides/'+id}>{label}<ArrowUpRight aria-hidden/></Link>)}</div>
      <div><h2>Useful next steps</h2>
        <Link href="/compare/google-ads-vs-meta-ads">Compare Google Ads and Meta Ads<ArrowUpRight aria-hidden/></Link>
        <Link href="/tools/conversion-rate-calculator">Calculate your conversion rate<ArrowUpRight aria-hidden/></Link>
        <Link href="/industries">All industry playbooks<ArrowUpRight aria-hidden/></Link>
      </div>
    </section>
    <Callout/>
  </>
}
