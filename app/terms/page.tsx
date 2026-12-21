import Link from 'next/link'
import {Intro} from '@/components/Common'
import {meta} from '@/lib/seo'
import {address,price} from '@/lib/plans'
import s from '@/components/Info.module.css'

export const metadata=meta('Terms of use','Read how our free marketing tools, service enquiries, monthly management subscriptions, account access and advertising costs work.','/terms')

export default function Terms(){
 return <>
  <Intro items={[[ 'Terms','/terms' ]]} label="Updated 21 December 2026" title="Terms of use" text="Use the guides, calculators and marketing planner for free. If you choose paid management, check the services, monthly fee and setup details before subscribing."/>
  <div className={'wrap '+s.sheet}>
   <aside className={s.aside}>
    <h3>Billing question?</h3>
    <p>Use the email address linked to your subscription and tell us which service you’re asking about. Leave out card details.</p>
    <a href={'mailto:'+address}>{address}</a>
   </aside>
   <div className={s.copy}>
    <section><h2>Guides and tools</h2>
     <p>What Gets Clicks publishes general marketing guidance. Calculators use the numbers you enter. The free planner suggests steps based on your answers. Check these assumptions against your own costs and account data before committing a budget.</p>
     <p>Platform features and costs change. We cannot guarantee a specific number of leads, a search position, an ad approval or a financial return.</p>
    </section>
    <section><h2>Using the website</h2>
     <p>Use the tools for your own planning and share links to useful pages. Please keep private customer information, passwords and payment details out of forms and calculator links. Use information and creative assets you have permission to share.</p>
     <p>Leave the site available for others. Avoid automated form submissions, attempts to bypass access controls and requests that disrupt the service.</p>
    </section>
    <section><h2>Enquiries and setup</h2>
     <p>Sending a brief is free. If the site opens an email draft, you need to send it from your email app for us to receive it. An enquiry alone creates no subscription.</p>
     <p>We discuss the scope, setup requirements, responsibilities and timing for your business. Confirm any extra costs before authorising additional work. See <Link href="/how-it-works">how management works</Link>.</p>
    </section>
    <section><h2>Monthly billing</h2>
     <p>Google Ads, Meta Ads and SEO management are priced in US dollars. Monthly fees are US&#36;{price(1)} for one service, US&#36;{price(2)} for any two, or US&#36;{price(3)} for all three. Advertising spend is separate and paid directly to the ad platform.</p>
     <p>Where online checkout is available, completing Stripe Checkout starts a recurring monthly subscription for your selected services. Review the amount and billing details before you confirm. See <Link href="/pricing">plans and pricing</Link>.</p>
    </section>
    <section><h2>Account ownership and spending</h2>
     <p>You own your accounts and control permissions. Signing up does not grant us access or launch a campaign. Use the platform’s invitation process to provide agreed access. Keep administrator access and your own billing details current.</p>
    </section>
    <section><h2>Changes and cancellations</h2>
     <p>To request a change, cancellation or billing review, email <a href={'mailto:'+address}>{address}</a>. Include your business name, the services affected and the change you want. Ask for confirmation of the effective date and any remaining charges.</p>
     <p>Review campaigns separately when management ends. Removing access or stopping a subscription can leave live ads running and accruing platform charges.</p>
    </section>
    <section><h2>Questions and corrections</h2>
     <p><Link href="/contact">Contact us</Link> about a page or service. Our <Link href="/privacy">privacy policy</Link> explains how the website handles your information.</p>
    </section>
   </div>
  </div>
 </>
}
