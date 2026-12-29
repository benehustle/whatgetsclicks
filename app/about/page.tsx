import {disclosure} from '@/lib/partners'
import Link from 'next/link'
import {ArrowRight} from 'lucide-react'
import {Callout,Crumbs,Rows,Schema} from '@/components/Common'
import {base,brand,meta,published} from '@/lib/seo'
import {address} from '@/lib/plans'
import s from '@/components/Info.module.css'

export const metadata=meta('About & editorial policy','Meet What Gets Clicks, learn how we explain marketing decisions and see how to check a calculation or suggest a correction.','/about')

export default function About(){
 return <>
  <Schema data={{'@type':'AboutPage',name:'About '+brand,url:base+'/about',dateModified:published,about:{'@id':base+'/#org'}}}/>
  <div className="wrap">
   <Crumbs items={[[ 'About','/about' ]]}/>
   <header className={s.lead}>
    <div>
     <span className="eyebrow">About What Gets Clicks</span>
     <h1>Which clicks are worth paying for?</h1>
     <p>That’s the question behind our guides and tools. We help business owners compare Google Ads, Meta Ads and SEO by following the money from the first visit to a sale or booking.</p>
     <Link href="/tools/booked-job-calculator" className="btn">Compare booked jobs <ArrowRight/></Link>
    </div>
    <img src="/brand/runner.webp" width="480" height="480" alt=""/>
   </header>
   <section className="twocol section rule">
    <div><span className="eyebrow">Our business model</span><h2>Learn for free.</h2>
     <p>Use our guides, calculators and planner to do the work yourself. If you want help, we point you to the connected business that handles that work.</p>
     <p>{disclosure}</p>
     <Link className="plainlink" href="/pricing">Compare partner prices <ArrowRight/></Link>
    </div>
    <Rows rows={[
     ['/guides','Learn the basics','Understand how each channel works and when it makes sense.'],
     ['/industries','Find your industry','Look at sample offers, search terms and ways to test demand.'],
     ['/research','Check the evidence','See the sources, dates and limitations behind our research.']
    ]}/>
   </section>
   <section className={s.sheet} id="editorial-policy">
    <div><span className="eyebrow">21 December 2026</span><h2>Editorial policy</h2></div>
    <div className={s.copy}>
     <section><h3>Check the source</h3><p>Our guides link to platform documentation so you can check the details. Google and Meta change their interfaces and policies. If a step looks different in your account, check the linked guidance before changing a live campaign.</p></section>
     <section><h3>Separate examples from evidence</h3><p>Calculator defaults and playbook scenarios illustrate the maths. They are hypothetical and carry no promise of results. When reading research, check the market, period and measure. Search volume alone cannot tell you how many customers you’ll win.</p></section>
     <section><h3>Show the assumptions</h3><p>Each calculator includes its formula and a worked example. The <Link href="/plan">free plan</Link> uses your answers and a set of decision rules to suggest a starting point. It has no access to your account history.</p></section>
     <section><h3>Suggest a correction</h3><p>Email <a href={'mailto:'+address}>{address}</a> with the page link, the detail you think needs changing and a source if you have one. For a calculation, include sample inputs that reproduce the issue. Leave out private client information.</p></section>
    </div>
   </section>
  </div>
  <Callout label="Next step" title="Choose your first move." text="Get a free 30-day plan based on your goals, market and budget." href="/plan" action="Build my plan"/>
 </>
}
