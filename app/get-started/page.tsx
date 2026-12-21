import {cookies} from 'next/headers'
import Link from 'next/link'
import {Crumbs} from '@/components/Common'
import EnquiryForm from '@/components/Enquiry'
import {canDeliver,canCheckout,sessionKey,paymentState} from '@/lib/enquiry-server'
import {address,parseChannels} from '@/lib/plans'
import {meta} from '@/lib/seo'
import s from '@/components/Enquiry.module.css'

export const metadata={...meta('Get started with marketing management','Choose Google Ads, Meta Ads or SEO management from US$299 per month. See your monthly fee and prepare a brief for the team.','/get-started'),robots:{index:false,follow:true}}
type Props={searchParams:Promise<Record<string,string|string[]|undefined>>}
export default async function GetStarted({searchParams}:Props){
 const query=await searchParams
 const picked=parseChannels(typeof query.channels==='string'?query.channels:'')
 const back=query.checkout==='success'||query.checkout==='cancel'
 const status=back?await paymentState((await cookies()).get(sessionKey)?.value):null
 return <section className="wrap"><Crumbs items={[[ 'Get started','/get-started' ]]}/>
 {back?<div className={s.return}>
  <img src="/brand/runner.webp" alt="" width="180" height="180"/>
  <div>
   <span className="eyebrow">Monthly management</span>
   <h1>{status?.paid?'Your subscription is confirmed.':query.checkout==='cancel'?'You left checkout.':'Checking your payment?'}</h1>
   <p>{status?.paid?'Keep your Stripe receipt. If you haven’t sent your brief yet, email us with the address used at checkout. Our team will arrange account access with you.':status?.retry?'Your checkout is still open. You can return to Stripe or contact us before subscribing.':'We couldn’t confirm your subscription in this browser. Please check your email for a Stripe receipt and contact us before trying another payment.'}</p>
   <div className={s.actions}>
    {status?.retry&&<a href={status.retry} className="btn">Return to Stripe</a>}
    <a className="btn dark" href={'mailto:'+address}>Email the team</a>
    <Link href={status?.paid?'/guides':'/pricing'}>{status?.paid?'Explore the guides':'See plans'}</Link>
   </div>
  </div>
 </div>:<EnquiryForm key={picked.join(',')} initial={picked.length?picked:['google']} delivery={canDeliver()} checkout={canCheckout()}/>}
 </section>
}
