import Link from 'next/link'
import type {Tool} from '@/data/tools'
import {Faq} from '@/components/Common'
import {brand} from '@/lib/seo'
import s from './tools.module.css'

export function AcquisitionGuide({tool}:{tool:Tool}){
  const cac=tool.slug==='customer-acquisition-cost-calculator'
  const cpc=tool.slug==='cpc-calculator'
  return <div className={s.reading}>
    <p>By the <strong>{brand} editorial team</strong></p>
    {cac?<>
      <h2>What is customer acquisition cost?</h2>
      <p>Customer acquisition cost (CAC) is the average amount a business spends on marketing and sales to win one new paying customer. It includes advertising and the people, tools and commissions involved in securing a first sale. Compare it with gross margin to estimate when that investment pays back.</p>
      <h2>How do you calculate customer acquisition cost?</h2>
      <p>Add advertising spend to the other marketing and sales costs of winning customers over a defined period. Divide the total by the number of new paying customers acquired during that period. Count a buyer once even if they place several orders or renew a subscription.</p>
      <ol>
        <li>Choose a month or quarter and reconcile ad invoices with the accounts.</li>
        <li>Add acquisition costs from payroll, software, management and commissions once.</li>
        <li>Remove returning buyers and free trials from the customer count.</li>
        <li>Enter lifetime and monthly gross margin for the same customer group.</li>
      </ol>
    </>:cpc?<>
      <h2>How do you calculate CPC in Google Ads?</h2>
      <p>Calculate average cost per click by dividing Google Ads spend by the number of clicks for the same campaigns and dates. When combining campaigns, add their costs and clicks before dividing. This gives busy campaigns the right weight even when individual click prices vary widely.</p>
      <ol>
        <li>Select a reporting period and copy the Cost and Clicks columns.</li>
        <li>Enter both totals in Find CPC to calculate the average.</li>
        <li>Switch to Plan clicks to test a different budget or traffic target.</li>
      </ol>
    </>:<>
      <h2>How do you calculate cost per lead?</h2>
      <p>Divide campaign spend by the number of unique enquiries generated during the same period to calculate cost per lead. For cost per qualified lead, divide that spend by the smaller group meeting your sales criteria. Check service area, job type and contactability before counting an enquiry as qualified.</p>
      <ol>
        <li>Match spend to enquiries from the same channels and dates.</li>
        <li>Merge repeat calls and form submissions about the same job.</li>
        <li>Apply one qualification rule and compare both costs after follow-up.</li>
      </ol>
    </>}
    <h2>How it works</h2>
    <p>{tool.formula}</p>
    <h3>Illustrative worked example in USD</h3>
    <p>{tool.example}</p>
    {cpc&&<p>For an illustrative budget test, keep the budget at $750 and raise estimated CPC from $1.50 to $2. The forecast falls from 500 clicks to 375. Your recorded average stays at $1.50 until you enter different historical figures.</p>}
    {!cac&&!cpc&&<p>Illustrative fee comparison using the same 60 enquiries. Add $300 in management costs to $1,800 in media spend and enter $2,100. CPL rises from $30 to $35. Keep the media-only figure for checking the platform report.</p>}
    <h3>How to use this number</h3>
    <p>{tool.tip}</p>
    {cac&&<>
      <h2>Comparing acquisition metrics</h2>
      <div className={s.scroll}><table>
        <thead><tr><th scope="col">Metric</th><th scope="col">Calculation</th><th scope="col">What it tells you</th></tr></thead>
        <tbody>
          <tr><th scope="row">CAC</th><td>Total acquisition costs ÷ new customers</td><td>Cost of winning a first sale</td></tr>
          <tr><th scope="row">Cost per lead</th><td>Campaign spend ÷ enquiries</td><td>Cost of starting a sales conversation</td></tr>
          <tr><th scope="row">Cost per acquisition (CPA)</th><td>Ad spend ÷ selected conversions</td><td>Cost of a chosen action, such as a trial</td></tr>
          <tr><th scope="row">ROAS</th><td>Attributed revenue ÷ ad spend</td><td>Revenue per advertising dollar before costs</td></tr>
        </tbody>
      </table></div>
      <p>For <Link href="/industries/saas">SaaS</Link>, separate trials from paying accounts. For <Link href="/industries/ecommerce">ecommerce</Link>, isolate first orders. For <Link href="/industries/apps">apps</Link>, distinguish installs from paying subscribers.</p>
    </>}
    <p>Use the <Link href="/guides/google-ads">Google Ads guide</Link> to plan a campaign and check <Link href="/pricing">management fees</Link> before setting a budget.
      {cpc&&<> <Link href="#calculator">Return to the CPC calculator</Link> to test another click price.</>}
      {!cac&&<> Once sales close, use the <Link href="/tools/customer-acquisition-cost-calculator">customer acquisition cost calculator</Link> to include sales costs.</>}
    </p>
    <Faq faqs={tool.faq}/>
    <h2>Sources and method</h2>
    <p>Google Ads Help, <a href="https://support.google.com/google-ads/answer/14074?hl=en">average CPC</a> and <a href="https://support.google.com/google-ads/answer/6396841?hl=en">average CPA</a>, {cac?'accessed 29 December 2026':'accessed 1 January 2027'}. The editorial team supplied the illustrative figures and calculations.</p>
  </div>
}
