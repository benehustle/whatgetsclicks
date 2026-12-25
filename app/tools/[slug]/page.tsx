import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ArrowUpRight,ArrowRight,Plus} from 'lucide-react'
import {tools} from '@/data/tools'
import AdHeadlines from '@/components/AdHeadlines'
import HeadlineGuide from './HeadlineGuide'
import NegativeKeywords from '@/components/NegativeKeywords'
import NegativeGuide from './NegativeGuide'
import Calculator from '@/components/Calculator'
import {Crumbs} from '@/components/Common'
import {meta,base,brand} from '@/lib/seo'
import s from './tools.module.css'

type Props={params:Promise<{slug:string}>}
export const dynamicParams=false
export function generateStaticParams(){return tools.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props){
  const {slug}=await params
  const tool=tools.find(t=>t.slug===slug)
  if(!tool)notFound()
  return meta('Free '+tool.title,tool.description,'/tools/'+slug)
}
export default async function ToolPage({params}:Props){
  const {slug}=await params
  const tool=tools.find(t=>t.slug===slug)
  if(!tool)notFound()
  const path='/tools/'+slug
  const schema={
    '@context':'https://schema.org','@type':'SoftwareApplication',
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
      <p>{tool.description}</p>
    </header>
    {slug==='ad-headline-generator'?<>
      <AdHeadlines/>
      <HeadlineGuide tool={tool}/>
    </>:slug==='negative-keyword-generator'?<>
      <NegativeKeywords/>
      <NegativeGuide tool={tool}/>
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
        <div className={s.prompt}><h3>Ready to put it to work?</h3>
          <Link className="btn dark" href="/plan">Get my free plan <ArrowRight size={18}/></Link>
        </div>
      </div>
    </div>
    </>}
    <section className={s.more}>
      <h2>Related tools</h2>
      <div>{tool.related.map(key=>{
        const related=tools.find(t=>t.slug===key)!
        return <Link key={key} href={'/tools/'+key}>{related.title}<ArrowUpRight aria-hidden/></Link>
      })}</div>
    </section>
  </article>
}
