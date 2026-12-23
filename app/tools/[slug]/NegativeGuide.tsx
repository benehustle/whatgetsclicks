import Link from 'next/link'
import {Faq} from '@/components/Common'
import type {Tool} from '@/data/tools'
import {brand} from '@/lib/seo'
import s from './tools.module.css'

export default function NegativeGuide({tool}:{tool:Tool}){
  return <div className={s.reading}>
    <p>By the <strong>{brand} editorial team</strong></p>
    <h2>What is a Google Ads negative keyword list?</h2>
    <p>{tool.formula}</p>
    <h2>How do negative keyword match types work in Google Ads?</h2>
    <p>{tool.example}</p>
    <div className={s.scroll} tabIndex={0} role="region" aria-label="Negative match comparison">
      <table>
        <caption>Google Search examples for the negative keyword “plumbing jobs”</caption>
        <thead><tr><th scope="col">Match type</th><th scope="col">Blocks</th><th scope="col">Still allows</th><th scope="col">Best use</th></tr></thead>
        <tbody>
          <tr><th scope="row">Broad<br/>plumbing jobs</th><td>jobs in plumbing</td><td>plumbing vacancies</td><td>Both words together always signal unwanted intent, in any order.</td></tr>
          <tr><th scope="row">Phrase<br/>&quot;plumbing jobs&quot;</th><td>local plumbing jobs</td><td>jobs in plumbing</td><td>A specific word sequence signals recruitment.</td></tr>
          <tr><th scope="row">Exact<br/>[plumbing jobs]</th><td>plumbing jobs</td><td>small plumbing jobs near me</td><td>Extra words can change the search into a request for service.</td></tr>
        </tbody>
      </table>
    </div>
    <p>“Still allows” means this exclusion alone would leave the search eligible. See <a href="https://support.google.com/google-ads/answer/2453972?hl=en">Google’s negative keyword matching rules</a>.</p>
    <h2>How do you apply a negative keyword list without blocking good clicks?</h2>
    <p>{tool.tip}</p>
    <ol>
      <li><strong>Review weekly.</strong> Open the Google Ads Search terms report for the last seven days. Sort by cost and check lead quality, allowing time for recent clicks to convert.</li>
      <li><strong>Separate recurring waste from one-offs.</strong> Flag irrelevant queries and compare them with profitable searches. Check each proposed match type against both groups.</li>
      <li><strong>Apply narrowly.</strong> Paste one formatted term per line into a shared list for campaigns with the same exclusions. Keep exceptions at campaign or ad group level. Record the date and save the previous list.</li>
      <li><strong>Audit next week.</strong> Compare the report with the previous week. Check whether unwanted variants still cost money and whether valuable searches disappeared. Investigate conflicts and remove overly broad exclusions.</li>
    </ol>
    <p>Use the <Link href="/guides/google-ads">Google Ads guide</Link> to plan your campaign or <Link href="/plan">build a free 30-day plan</Link>. What Gets Clicks offers <Link href="/pricing">single-channel Google Ads management for US$299/month</Link>. Ad spend is separate.</p>
    <Faq faqs={tool.faq}/>
    <Link href="/tools">Browse all free tools</Link>
  </div>
}
