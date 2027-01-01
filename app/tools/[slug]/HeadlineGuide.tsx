import Link from 'next/link'
import {Faq} from '@/components/Common'
import type {Tool} from '@/data/tools'
import {brand} from '@/lib/seo'
import s from './tools.module.css'

export default function HeadlineGuide({tool}:{tool:Tool}){
  return <div className={s.reading}>
    <p>By the <strong>{brand} editorial team</strong> · <time dateTime="2026-12-25">25 December 2026</time> · Updated 1 January 2027</p>
    <h2>What makes a good Google Ads headline?</h2>
    <p>{tool.formula}</p>
    <div className={s.scroll} tabIndex={0} role="region" aria-label="Headline angles">
      <table>
        <caption>Ways to describe the same service</caption>
        <thead><tr><th scope="col">Angle</th><th scope="col">Example</th><th scope="col">When to use it</th><th scope="col">Watch out for</th></tr></thead>
        <tbody>
          <tr><th scope="row">Location</th><td>Roof Repairs in Sydney</td><td>Travel limits affect bookings</td><td>Suburbs outside your patch</td></tr>
          <tr><th scope="row">Audience</th><td>Roof Repairs for Homeowners</td><td>You specialise in residential work</td><td>Excluding landlords who can authorise repairs</td></tr>
          <tr><th scope="row">Offer</th><td>Photo Quotes</td><td>Photos can establish the scope</td><td>Jobs that need a site visit</td></tr>
        </tbody>
      </table>
    </div>
    <h2>How long can a Google Ads headline be?</h2>
    <p>{tool.example}</p>
    <p>Google can combine assets in different orders. Read each line on its own and beside the others. Check the preview and <a href="https://support.google.com/google-ads/answer/7684791?hl=en">Google Ads Help on responsive search ads</a> before publishing. Source accessed 1 January 2027.</p>
    <h2>How do you write responsive search ad headlines that get qualified clicks?</h2>
    <p>{tool.tip}</p>
    <ol>
      <li>Pick one buying task from your search terms. Separate repair enquiries from people shopping for materials.</li>
      <li>Write a service headline and a second line explaining a genuine benefit.</li>
      <li>Use a description to explain the next step and any conditions on the offer.</li>
      <li>Remove repeated phrases and check that every combination still makes sense. Review irrelevant searches in the <Link href="/tools/negative-keyword-generator">negative keyword generator</Link>.</li>
    </ol>
    <h3>Worked example for a Sydney roofer</h3>
    <p>Suppose a roofer can quote minor repairs from photos. Pair “Roof Repairs in Sydney” with “Photo Quotes”. Try the description “Send a photo of the damage. We’ll tell you if a site visit is needed.” Link to the page with the upload field. If every job requires an inspection, change the offer to “Request a Site Visit”. These are illustrative drafts.</p>
    <h2>How do you test ad headlines?</h2>
    <p>Choose one question to test, such as whether mentioning the service area reduces enquiries from outside it. Run a campaign experiment with the same targeting, offer and landing page in each version. Compare cost per qualified enquiry after allowing enough time for leads to become bookings.</p>
    <p>Record the postcode and outcome of each call. A higher click-through rate can still leave you paying more per local job. Use the <Link href="/tools/cpc-calculator">CPC calculator</Link> and <Link href="/tools/google-ads-budget-calculator">Google Ads budget calculator</Link> to set a spend limit before the test.</p>
    <p>Read the <Link href="/guides/google-ads">Google Ads guide</Link> or adapt a hook with the <Link href="/guides/meta-ads">Meta Ads guide</Link>. You can also <Link href="/plan">build a free plan</Link> or <Link href="/pricing">compare management fees</Link>.</p>
    <Faq faqs={tool.faq}/>
    <Link href="/tools">Browse all free tools</Link>
  </div>
}
