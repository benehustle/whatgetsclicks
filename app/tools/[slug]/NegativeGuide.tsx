import Link from 'next/link'
import {Faq} from '@/components/Common'
import type {Tool} from '@/data/tools'
import {brand} from '@/lib/seo'
import s from './tools.module.css'

export default function NegativeGuide({tool}:{tool:Tool}){
  return <div className={s.reading}>
    <p>By the <strong>{brand} editorial team</strong> · Updated 31 December 2026</p>
    <h2>What is a Google Ads negative keyword list?</h2>
    <p>{tool.formula}</p>
    <h2>How do I find negative keywords for a Google Ads campaign?</h2>
    <p>Find negative keywords by comparing the searches that triggered your ads with the work you actually sell. Use the generator as a negative keyword finder for your industry, then check each suggestion against customer enquiries before deciding which searches to block.</p>
    <ol>
      <li>Choose your industry and list services you cannot supply, such as tool hire for a plumbing business.</li>
      <li>Open the Search terms report and pick out queries such as “drain snake hire” that match those gaps.</li>
      <li>Compare each phrase with a booking you want to keep, such as “hire a plumber to clear a drain”.</li>
      <li>Choose a match type that preserves that booking and export the reviewed list.</li>
    </ol>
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
    <p>“Still allows” means this exclusion alone would leave the search eligible. Use a separate export for each match type because the generator applies your choice to the entire preview.</p>
    <h2>How do you apply a negative keyword list without blocking good clicks?</h2>
    <p>{tool.tip}</p>
    <ol>
      <li><strong>Review weekly.</strong> Open the Google Ads Search terms report for the last seven days. Sort by cost and check lead quality, allowing time for recent clicks to convert.</li>
      <li><strong>Separate recurring waste from one-offs.</strong> Flag irrelevant queries and compare them with profitable searches. Check each proposed match type against both groups.</li>
      <li><strong>Apply narrowly.</strong> Paste one formatted term per line into a shared list for campaigns with the same exclusions. Keep exceptions at campaign or ad group level. Record the date and save the previous list.</li>
      <li><strong>Audit next week.</strong> Compare the report with the previous week. Check whether unwanted variants still cost money and whether valuable searches disappeared. Investigate conflicts and remove overly broad exclusions.</li>
    </ol>
    <p>Use the <Link href="/guides/google-ads">Google Ads guide</Link> to plan your campaign or <Link href="/plan">build a free 30-day plan</Link>. For outside help, check <Link href="/pricing">partner pricing</Link>. Ad spend is separate.</p>
    <p>Google Ads Guys serves Australian service businesses only.</p>
    <Faq faqs={tool.faq}/>
    <h2>Sources</h2>
    <p><a href="https://support.google.com/google-ads/answer/2453972?hl=en">Google Ads · Negative keyword matching rules</a> · accessed 31 December 2026</p>
    <p><a href="https://support.google.com/google-ads/answer/7102466?hl=en">Google Ads · Find exclusions in the search terms report</a> · accessed 31 December 2026</p>
    <Link href="/tools">Browse all free tools</Link>
  </div>
}
