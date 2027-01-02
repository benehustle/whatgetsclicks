import PartnerHandoff from '@/components/PartnerHandoff'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ArrowUpRight,ArrowRight,Plus} from 'lucide-react'
import {tools} from '@/data/tools'
import AdHeadlines from '@/components/AdHeadlines'
import HeadlineGuide from './HeadlineGuide'
import NegativeKeywords from '@/components/NegativeKeywords'
import NegativeGuide from './NegativeGuide'
import {AcquisitionGuide} from './AcquisitionGuide'
import Calculator from '@/components/Calculator'
import {Crumbs,Faq} from '@/components/Common'
import {meta,base,brand} from '@/lib/seo'
import s from './tools.module.css'

type Props={params:Promise<{slug:string}>}
export const dynamicParams=false
export function generateStaticParams(){return tools.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props){
  const {slug}=await params
  const tool=tools.find(t=>t.slug===slug)
  if(!tool)notFound()
  return meta('Free '+(tool.seoTitle??tool.title),tool.description,'/tools/'+slug)
}
function PlanPrompt({heading='Ready to put it to work?'}:{heading?:string}){
  return <div className={s.prompt}>
    <h3>{heading}</h3>
    <Link className="btn dark" href="/plan">Get my free plan <ArrowRight size={18}/></Link>
  </div>
}

export default async function ToolPage({params}:Props){
  const {slug}=await params
  const tool=tools.find(t=>t.slug===slug)
  if(!tool)notFound()
  const negative=slug==='negative-keyword-generator'
  const january2=['roas-calculator','conversion-rate-calculator'].includes(slug)
  const refreshed=['ad-headline-generator','cpc-calculator','cost-per-lead-calculator'].includes(slug)
  const partner=slug==='facebook-ads-cost-calculator'?'meta'
    :(negative||slug==='google-ads-budget-calculator')?'google'
    :slug==='seo-roi-calculator'?'seo':null
  const path='/tools/'+slug
  const schema={
    '@context':'https://schema.org','@type':'SoftwareApplication',
    ...(january2||refreshed||negative||slug==='google-ads-budget-calculator'?{dateModified:january2?'2027-01-02':refreshed?'2027-01-01':negative?'2026-12-31':'2026-12-30',author:{'@type':'Organization',name:brand+' editorial team'}}:{}),
    name:tool.title,url:base+path,description:tool.description,
    applicationCategory:'BusinessApplication',operatingSystem:'Any',
    offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},
    publisher:{'@type':'Organization',name:brand,url:base}
  }
  return <article className={'wrap '+s.article}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <Crumbs items={[[ 'Tools','/tools' ],[tool.title,path]]}/>
    <header className={s.title}>
      <span className="eyebrow">Free tool · No sign-up</span>
      <h1>{tool.title}<span>.</span></h1>
      <p>{negative?'Choose your industry and the searches to block. This free negative keyword tool builds a Google Ads list you can review, copy or download as CSV or TXT.':tool.description}</p>
    </header>
    {slug==='ad-headline-generator'?<>
      <AdHeadlines/>
      <HeadlineGuide tool={tool}/>
    </>:slug==='negative-keyword-generator'?<>
      <NegativeKeywords/>
      <NegativeGuide tool={tool}/>
    </>:['customer-acquisition-cost-calculator','cpc-calculator','cost-per-lead-calculator'].includes(slug)?<>
      <div id="calculator"><Calculator slug={slug}/></div>
      <AcquisitionGuide tool={tool}/>
      <PlanPrompt heading="Plan your next campaign"/>
    </>:slug==='google-ads-budget-calculator'?<>
      <div id="calculator"><Calculator slug={slug}/></div>
      <div className={s.reading}>
        <p>By the <strong>{brand} editorial team</strong></p>
        <h2>How do I estimate Google Ads costs with a budget calculator?</h2>
        <p>Enter your monthly lead or sales target, expected conversion rate and average cost per click. The calculator divides your target by the conversion rate to estimate the clicks you need, rounds up to a whole click and multiplies by the cost per click to estimate monthly ad spend.</p>
        <h3>How it works</h3>
        <p>{tool.formula}</p>
        <h3>Illustrative worked example in USD</h3>
        <p>{tool.example}</p>
        <h3>How to use this number</h3>
        <p>{tool.tip}</p>
        <p><Link href={path+'#calculator'}>Try another budget</Link> or read the <Link href="/guides/google-ads">Google Ads guide</Link>. Add <Link href="/pricing">management fees</Link> separately to estimate your total outlay.</p>
        <Faq faqs={tool.faq}/>
        <h2>Sources</h2>
        <p><a href="https://support.google.com/google-ads/answer/6385083?hl=en">Google Ads · Average daily budgets</a> · accessed 30 December 2026</p>
        <PlanPrompt heading="Plan your next campaign"/>
      </div>
    </>:january2?<>
      <Calculator slug={slug}/>
      <div className={s.reading}>
        <p>By the <strong>{brand} editorial team</strong></p>
        {slug==='roas-calculator'?<>
          <h2>How do you convert ROAS to ACOS and back?</h2>
          <p>Return on ad spend (ROAS) divides attributed sales by ad spend. Advertising cost of sales (ACOS) expresses ad spend as a percentage of those sales. For positive amounts, ACOS % = 100 / ROAS. To reverse the calculation, divide 100 by the ACOS percentage number.</p>
          <p>Illustrative example. ROAS of 4× means ACOS of 100 ÷ 4 = 25%. Starting with 25% ACOS gives 100 ÷ 25 = 4× ROAS. Use the multiple for ROAS, so a return shown as 400% becomes 4 before dividing.</p>
          <h2>What happens with zero sales or zero spend?</h2>
          <p>With positive spend and zero sales, ROAS is zero and ACOS is undefined. With zero spend and positive sales, ACOS is zero and ROAS is undefined. If both are zero, neither ratio is defined. The calculator requires positive spend and shows a dash for undefined ACOS.</p>
          <p>Use the <Link href="/guides/how-to-hire-a-facebook-ads-agency">agency reporting checklist</Link> to include production and management when assessing profitability.</p>
        </>:<>
          <h2>How do you set a target conversion rate?</h2>
          <p>Divide average cost per click by the allowable advertising cost per acquisition and multiply by 100 to set a minimum click conversion rate. Work out that allowance from the margin left after delivery costs, overheads, other acquisition costs and the profit you want to keep.</p>
          <p>Illustrative example. A sale worth A$300 costs A$180 to deliver. Reserve A$70 for overheads, other costs and profit. That leaves A$50 for ads. At A$2 per click, the minimum purchase rate is 2 ÷ 50 × 100 = 4%.</p>
          <p>If one in four leads buys in this illustrative example, the allowance per lead is A$12.50. The required click-to-lead rate is 16%. The calculator counts unique visitors. If clicks and visitors differ, substitute spend per unique visitor for CPC before entering your target.</p>
          <p>Use the <Link href="/guides/google-ads-for-small-business">first campaign plan</Link> to check job margins and the <Link href="/guides/small-business-website-design">website launch checklist</Link> to test the form.</p>
        </>}
        <h3>How it works</h3><p>{tool.formula}</p>
        <h3>Illustrative worked example in USD</h3><p>{tool.example}</p><p>{tool.tip}</p>
        <Faq faqs={tool.faq}/>
        <h2>Sources</h2>
        {slug==='roas-calculator'?<p><a href="https://advertising.amazon.com/library/guides/acos-advertising-cost-of-sales">Amazon Ads · Advertising cost of sales</a> · accessed 2 January 2027</p>:<>
          <p><a href="https://support.google.com/google-ads/answer/2684489?hl=en">Google Ads · Conversion rate</a> · accessed 2 January 2027</p>
          <p><a href="https://support.google.com/google-ads/answer/14074?hl=en">Google Ads · Average CPC</a> · accessed 2 January 2027</p>
        </>}
        <PlanPrompt heading="Plan your next campaign"/>
      </div>
    </>:<>
    <Calculator slug={slug}/>
    <div className={s.guide}>
      <div>
        <h2>How it works</h2>
        <p className={s.formula}>{tool.formula}</p>
        <h3>Worked example in USD</h3>
        <p>{tool.example}</p>
        <h3>How to use this number</h3>
        <p>{tool.tip}</p>
      </div>
      <div>
        <h2>Common questions</h2>
        {tool.faq.map(([q,a])=><details key={q}>
          <summary>{q}<Plus size={21} aria-hidden/></summary>
          <p>{a}</p>
        </details>)}
        <PlanPrompt/>
      </div>
    </div>
    </>}
    {partner&&<PartnerHandoff brands={[partner]} placement={slug} variant="compact"/>}
    <section className={s.more}>
      <h2>Related tools</h2>
      <div>{tool.related.map(key=>{
        const related=tools.find(t=>t.slug===key)!
        return <Link key={key} href={'/tools/'+key}>{related.title}<ArrowUpRight aria-hidden/></Link>
      })}</div>
    </section>
  </article>
}
