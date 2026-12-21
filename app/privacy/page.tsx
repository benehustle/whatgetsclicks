import Link from 'next/link'
import {Intro} from '@/components/Common'
import {meta} from '@/lib/seo'
import {address} from '@/lib/plans'
import s from '@/components/Info.module.css'

export const metadata=meta('Privacy policy','See what stays in your browser, what happens when you send an enquiry or pay for management, and how to contact us about your information.','/privacy')

export default function Privacy(){
 return <>
  <Intro items={[[ 'Privacy','/privacy' ]]} label="Updated 21 December 2026" title="Privacy policy" text="You can read our guides, run calculations and make a marketing plan without creating an account. Here’s what happens to your information as you use What Gets Clicks."/>
  <div className={'wrap '+s.sheet}>
   <aside className={s.aside}>
    <h3>Using a shared device?</h3>
    <p>Choose <strong>Start over</strong> in the planner to remove your saved answers and progress from this browser. Separately delete any PDF copies you downloaded.</p>
    <Link href="/plan">Open the planner</Link>
   </aside>
   <div className={s.copy}>
    <section><h2>Calculators and shared links</h2>
     <p>Calculations run in your browser. If you copy a result link, the URL includes your inputs and selected currency. Opening that link can put those figures in browser history and web server logs. Anyone with the link can read them. Use sample figures when sharing sensitive business scenarios.</p>
    </section>
    <section><h2>Your marketing plan</h2>
     <p>The planner uses your answers in the browser. If you choose <strong>Save on this device</strong>, it stores your answers and checklist progress in local storage. Later changes to the saved plan update that copy. You can remove it with <strong>Start over</strong> or by clearing site data in your browser.</p>
     <p>Printing or saving a PDF creates a separate copy under your control. Sending a service enquiry is a separate step.</p>
    </section>
    <section><h2>Messages and service enquiries</h2>
     <p>We use your name, email and message to reply. A management brief also includes your business name, market, selected services and any website address or business details you supply.</p>
     <p>When a form opens your email app, you review and send the draft through your email provider. Where direct delivery is enabled, our server passes the submitted details to Resend to email us. We receive the message in our inbox. Keep account credentials, payment information and customer records out of your message.</p>
    </section>
    <section><h2>Subscriptions and account access</h2>
     <p>Where online payment is available, we pass your email and selected services to Stripe to start checkout. You enter payment details on Stripe’s page. Our site uses a checkout session cookie for up to 24 hours to check payment status or resume checkout.</p>
     <p>We use subscription information to identify your plan and answer billing questions. Access to advertising, website and analytics accounts requires separate permission. You control those invitations and can review them in the relevant platform.</p>
    </section>
    <section><h2>Hosting and analytics</h2>
     <p>Vercel hosts the site. Serving pages involves technical information such as your IP address, browser, requested URL and time of the request. We also use request information to limit repeated submissions.</p>
     <p>When Google Analytics is enabled, we load it only after you opt in. It can use cookies and collect information about your browser, visits and actions such as using a calculator or submitting an enquiry. You can decline analytics and still use the tools.</p>
     <p>Your choice is stored in this browser. Where analytics is offered, choose <strong>Analytics preferences</strong> to revisit that choice. Select <strong>Decline</strong> to turn off future analytics on this browser.</p>
    </section>
    <section><h2>Questions about your information</h2>
     <p>Emails and subscription records are separate from the information saved on your device. Clearing browser data does not delete an email you sent or cancel a subscription.</p>
     <p>To ask about access, correction or deletion, email <a href={'mailto:'+address}>{address}</a> from the address you used with us. Identify the enquiry or subscription and what you want us to check. We may need to confirm your identity before discussing a record.</p>
    </section>
   </div>
  </div>
 </>
}
