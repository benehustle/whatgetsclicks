import {industries} from '@/data/industries'
import Link from 'next/link'
import {ArrowRight, Download} from 'lucide-react'
import {Intro, Rows} from '@/components/Common'
import {meta} from '@/lib/seo'
import {codes, csv, format, leader, markets, report} from './series'
import s from './research.module.css'

export const metadata = meta('Marketing research and search trends', 'Explore the terms people use to research SEO and paid advertising across '+industries.length+' business categories in four countries. Download the source figures.', '/research')

export default function Research() {
  return <>
    <Intro items={[[ 'Research','/research' ]]} label="What Gets Clicks research" title="What are people searching for?" text="We study how people look for marketing help. Explore the results, see how we calculated them and download the numbers for your own analysis."/>
    <section className={'wrap section ' + s.feature}>
      <div>
        <span className="eyebrow">Industry study · 21 December 2026</span>
        <h2>Search demand for ads and SEO</h2>
        <p>Across {industries.length} business categories, the leading search topic changes by country. Compare four groups of marketing queries in Google Keyword Planner.</p>
        <div className="actions">
          <Link className="btn dark" href={report}>Read the study <ArrowRight /></Link>
          <a className="plainlink" href={csv} download>Download CSV <Download size={17}/></a>
        </div>
      </div>
      <div className={s.leaders}>
        <h3>Top category by market</h3>
        <p>Average monthly searches · Dec 2025 – Nov 2026</p>
        {codes.map(code => {
          const row = leader(code)
          return <div key={code}><div><span className="eyebrow">{markets[code]}</span>{row.name}</div><strong>{format(row[code])}</strong></div>
        })}
      </div>
    </section>
    <section className="wrap twocol section rule">
      <div><span className="eyebrow">Reading the numbers</span><h2>From research to action</h2>
        <p>Search volume tells you how often people look for a topic. Your own enquiries, sales and costs tell you whether a channel works for your business.</p>
      </div>
      <Rows rows={[
        [report + '#method','How we measured demand','Read the source, date range, search terms and limitations.'],
        ['/industries','Industry playbooks','See how to apply Google Ads, Meta Ads and SEO in your sector.'],
        ['/tools/booked-job-calculator','Cost per booked job','Compare channels using what you spent and the work you won.']
      ]}/>
    </section>
  </>
}
