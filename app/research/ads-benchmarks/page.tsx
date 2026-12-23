import {industries} from '@/data/industries'
import Link from 'next/link'
import {ArrowDown} from 'lucide-react'
import {Crumbs, Schema} from '@/components/Common'
import {base, brand, meta} from '@/lib/seo'
import {csv, report} from '../series'
import Explorer from './Explorer'
import s from '../research.module.css'

const title = 'Search demand for ads and SEO by industry'
const summary = 'Compare average monthly searches for marketing services across '+industries.length+' business categories in the United States, United Kingdom, Canada and Australia.'
export const metadata = meta(title,summary,report)

export default function Study(){
  return <>
    <Schema data={{
      '@type':'Dataset',name:title,description:summary,url:base+report,
      creator:{'@type':'Organization',name:brand,url:base},datePublished:'2026-12-21',
      temporalCoverage:'2025-12-01/2026-11-30',spatialCoverage:['United States','United Kingdom','Canada','Australia'],
      variableMeasured:'Average monthly searches for marketing services',
      distribution:{'@type':'DataDownload',encodingFormat:'text/csv',contentUrl:base+csv}
    }}/>
    <div className="wrap">
      <Crumbs items={[[ 'Research','/research' ],[ 'Search demand',report ]]}/>
      <div className={'intro '+s.hero}>
        <span className="eyebrow">Industry study · 21 December 2026</span>
        <h1>{title}</h1>
        <p>{summary}</p>
        <div className="actions"><a className="btn" href="#explore">Explore the data <ArrowDown/></a><a className="plainlink" href="#method">How we measured it</a></div>
      </div>
      <div className={'section '+s.example}>
        <div><span className="eyebrow">US monthly average</span><strong>1,900</strong></div>
        <div><h2>“SEO for roofers”</h2>
          <p>That’s the monthly estimate for the leading phrase in this group of roofing SEO searches. To estimate demand for roofing jobs, you’d need a different set of queries such as “roof repair near me”.</p>
        </div>
      </div>
    </div>
    <Explorer/>
    <section className={'wrap section rule '+s.notes}>
      <h2>What stood out</h2>
      <div>
        <h3>Even the words for the same platform matter</h3>
        <p>For <Link href="/industries/real-estate">US real estate agents</Link>, the “Facebook Ads for…” group averaged 1,000 searches a month. The “Meta Ads for…” group averaged 20. When writing a guide, it makes sense to explain that connection and use both terms where they help readers.</p>
        <h3>The leading industries vary by market</h3>
        <p>In the UK, roofing queries led the combined figures at 900. In Canada, law firms led at 530. In Australia, dentists reached 570, ahead of law firms at 380. A team deciding which local guide to write should check the audience in that market first.</p>
        <h3>A large audience can be broad</h3>
        <p>Small businesses led the US results at 5,130. Some of those searches could come from the same people researching marketing for electricians, dentists or stores. Adding these categories together would overstate what we know about audience size.</p>
      </div>
    </section>
    <section id="method" className={'wrap section rule '+s.notes}>
      <h2>How we measured it</h2>
      <div>
        <h3>Source and scope</h3>
        <p>What Gets Clicks collected estimates from <a href="https://ads.google.com/home/tools/keyword-planner/">Google Ads Keyword Planner</a> on 21 December 2026. We used English and Google Search for each country. Each figure is an average monthly estimate for December 2025 through November 2026.</p>
        <h3>Choosing and combining phrases</h3>
        <p>We paired each category with four phrases, “Google Ads for”, “SEO for”, “Facebook Ads for” and “Meta Ads for”. Where a group had several wording variants we used the highest reported volume in that group. We then added the available group values. For example, the US estimate for law firms is 260 + 2,900 + 260 = 3,420. The Meta Ads group had no reported figure.</p>
        <h3>Gaps and overlaps</h3>
        <p>Missing values appear as dashes in the table and empty cells in the CSV. They do not establish zero searches. Google can group close variants, and search groups can overlap. The CSV includes group estimates for the US and combined estimates for all four markets.</p>
        <h3>What these figures can tell you</h3>
        <p>These estimates describe interest in specific marketing topics. Searchers might be owners, agencies or students. The figures cannot establish how many people want to hire an agency, what an ad costs, or how many customers a campaign will win. For planning, pair local customer keyword research with <Link href="/tools/booked-job-calculator">your own cost per booked job</Link>.</p>
        <a className="btn dark" href={csv} download>Download all {industries.length} rows</a>
      </div>
    </section>
  </>
}
