import Link from 'next/link'
import {ArrowRight} from 'lucide-react'
import {Callout,Intro,Faq} from '@/components/Common'
import {meta} from '@/lib/seo'
import s from '@/components/Info.module.css'

export const metadata=meta('How to get help through our connected brands','Choose a team for ads, SEO or a website, agree on scope and costs, and grant access while keeping control of your accounts.','/how-it-works')

export default function HowItWorks(){
 return <>
  <Intro items={[[ 'How it works','/how-it-works' ]]} label="Getting help" title="From a plan to a brief" text="Use the free guides and tools to work out what matters. When you want someone to do the work, take your questions straight to the relevant team."/>
  <div className="wrap">
   <ol className={s.steps}>
    <li><h2>Pick one goal</h2><p>Write down what you want more of and where you can deliver it. A roofer might want more requests for replacement quotes within driving distance.</p></li>
    <li><h2>Choose a team</h2><p>For Facebook and Instagram ads, visit Meta Ads Guys and choose your country. In Australia, visit Google Ads Guys for paid search, SEO Guys for organic search or Web Guys for a website. Check <Link className="plainlink" href="/pricing">partner prices</Link> before you enquire.</p></li>
    <li><h2>Agree on the work</h2><p>Contact the brand through its website. Agree with that team on deliverables, timing, costs and who approves changes. Ask which costs recur and what you’ll pay separately for advertising, hosting or setup.</p></li>
    <li><h2>Keep control of your accounts</h2><p>Keep ownership and administrator access. Agree on the permissions needed and use individual invitations. Never send passwords or login codes. Remove access when the work ends.</p></li>
    <li><h2>Check the results</h2><p>Test the path from a click to a call, form or order. Match enquiries to paid jobs so you can review what worked with the team and decide what to change.</p></li>
   </ol>
   <section className="twocol section rule">
    <div><span className="eyebrow">Work it out first</span><h2>Still deciding?</h2><p>Get a free plan you can follow yourself.</p><Link href="/plan" className="plainlink">Build my free plan <ArrowRight/></Link></div>
    <Faq faqs={[
     ['What should I have ready?','Your website, target market, main offer, approximate budget and a definition of a valuable enquiry or sale. Keep customer records in your own system.'],
     ['Who confirms the price?','The business you contact confirms its scope, fees and terms with you. What Gets Clicks publishes free guides and tools.']
    ]}/>
   </section>
  </div>
  <Callout/>
 </>
}
