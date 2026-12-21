import Link from 'next/link'
import {ArrowRight} from 'lucide-react'
import {Callout,Intro,Faq} from '@/components/Common'
import {meta} from '@/lib/seo'
import {price} from '@/lib/plans'
import s from '@/components/Info.module.css'

export const metadata=meta('How marketing management works','See how to choose services, agree a budget, invite us to your accounts and measure progress across Google Ads, Meta Ads and SEO.','/how-it-works')

export default function HowItWorks(){
 return <>
  <Intro items={[[ 'How it works','/how-it-works' ]]} label="Marketing management" title="Your accounts. Our help." text="You own your accounts and decide what to spend. Here’s what happens between your first enquiry and the first review of your numbers."/>
  <div className="wrap">
   <ol className={s.steps}>
    <li><h2>Pick your goal</h2><p>Tell us what you sell, where your customers are and what a good result looks like. For example, a roofing business might want ten more on-site estimates each month within its service area.</p></li>
    <li><h2>Choose the work</h2><p>Choose Google Ads, Meta Ads or SEO. Management costs US&#36;{price(1)} a month for one service, US&#36;{price(2)} for two or US&#36;{price(3)} for all three. You pay any advertising spend separately to the platform.</p></li>
    <li><h2>Agree on setup</h2><p>We discuss your existing campaigns, budget, tracking, creative assets and any website work needed. Agree on the first priorities, responsibilities, costs and timing before work starts. An enquiry gives us no account access.</p></li>
    <li><h2>Invite us in</h2><p>You keep ownership and administrator access. Use the access settings in your own accounts to approve an invitation or grant the permissions needed for the agreed work. Keep your passwords and login codes private.</p></li>
    <li><h2>Review the results</h2><p>We agree on the action to measure and check that it records correctly. Share which enquiries became customers so we can compare the cost of real outcomes and decide what to change next.</p></li>
   </ol>
   <section className="twocol section rule">
    <div><span className="eyebrow">Work it out first</span><h2>Still deciding?</h2><p>Get a free plan you can follow yourself. You can come back to management at any time.</p><Link href="/plan" className="plainlink">Build my free plan <ArrowRight/></Link></div>
    <Faq faqs={[
     ['What should I have ready?','Your website, target market, main offer, approximate budget and a definition of a valuable enquiry or sale. Keep any customer records in your own system.'],
     ['Do I need all three services?','You can start with one. A business with a clear source of demand might begin with search ads. A product that benefits from a demonstration might start with Meta Ads.'],
     ['Does signing up launch ads?','No. A subscription handles billing. Access, campaign setup and the media budget are separate decisions.'],
     ['What if I need to make a change?','Contact us from your billing email to discuss a change or cancellation. Ask us to confirm the effective date and review any live campaigns separately.']
    ]}/>
   </section>
  </div>
  <Callout title="Tell us what you want to grow." text="Choose your services and share a short brief. Keep passwords and payment details out of your message." href="/get-started" action="Get started"/>
 </>
}
