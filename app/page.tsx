import Link from 'next/link'
import {ArrowRight,ArrowUpRight} from 'lucide-react'
import {Callout,Covers,Rows,Schema,Title} from '@/components/Common'
import {meta,base,brand} from '@/lib/seo'
import {tools} from '@/data/tools'
import {industries} from '@/data/industries'
import {articles} from '@/data/articles'
export const metadata=meta("What Gets Clicks | Google Ads, Meta Ads & SEO","Free tools, guides and industry playbooks to help you win more customers. Get Google Ads, Meta Ads or SEO managed from US$299 a month.",'/')
export default function Home(){
 return <>
 <Schema data={{'@type':'WebSite',name:brand,url:base,publisher:{'@id':base+'/#org'}}}/>
 <div className="wrap">
 <section className="hero"><div>
 <h1>What turns clicks <br/>into <em>customers?</em></h1>
 <p>Practical guides and free tools for Google Ads, Meta Ads and SEO.</p>
 <div className="actions"><Link className="btn" href="/guides">Explore free guides <ArrowRight/></Link>
 <Link className="plainlink" href="/pricing">Management from US$299/mo</Link></div>
 </div><img className="mascot" src="/brand/runner.webp" width="1060" height="1060" fetchPriority="high" alt=""/></section>
 <section className="section rule"><Title title="Start here" href="/guides" action="All guides"/><Covers/></section>
 <section className="planstrip section">
 <img src="/brand/cursor.svg" width="236" height="236" alt="" loading="lazy"/>
 <div><span className="eyebrow">Free marketing plan</span><h2>What should I try first?</h2>
 <p>Tell us what you sell, who you want to reach and what you can spend. Get a channel recommendation and four weeks of practical steps.</p>
 <Link className="btn dark" href="/plan">Build my 30-day plan <ArrowRight/></Link></div></section>
 <section className="section twocol">
 <div><span className="eyebrow">Free calculators</span><h2>What’s a lead worth?</h2><p>Work out what you can spend to win a customer. Use your own numbers and see the maths behind every result.</p><Link className="plainlink" href="/tools">All eight calculators <ArrowUpRight/></Link></div>
 <Rows rows={[7,0,3,5].map(i=>['/tools/'+tools[i].slug,tools[i].title])}/>
 </section>
 <section className="section rule"><Title title="Find your industry" href="/industries" action="All playbooks"/>
 <div className="industrygrid">{[2,1,6,4,11,3,0,9].map(i=><Link key={i} href={'/industries/'+industries[i].slug}>{industries[i].name}<ArrowUpRight/></Link>)}</div></section>
 <section className="section twocol"><div><span className="eyebrow">Compare your options</span><h2>Where should your next dollar go?</h2><p>See how management fees work and which channels suit your goals.</p><Link className="plainlink" href="/compare">All comparisons <ArrowUpRight/></Link></div>
 <Rows rows={articles.filter(a=>a.category==='compare').slice(0,4).map(a=>['/compare/'+a.slug,a.title])}/>
 </section>
 </div><Callout/>
 </>
}
