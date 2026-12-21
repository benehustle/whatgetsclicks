'use client'

import {useState} from 'react'
import Link from 'next/link'
import {ArrowUpRight, Download} from 'lucide-react'
import {industries} from '@/data/industries'
import {codes, csv, families, format, markets, type Market} from '../series'
import s from '../research.module.css'

export default function Explorer(){
  const [market,setMarket] = useState<Market>('us')
  const [group,setGroup] = useState(-1)
  const [sort,setSort] = useState('high')
  const rows = industries.map(row=>({
    ...row, value: group===-1 ? row[market] : row.volume[group]
  })).sort((a,b)=>{
    const byName = a.name.localeCompare(b.name,'en')
    if(sort==='name') return byName
    if(a.value === null || b.value === null) return Number(a.value===null) - Number(b.value===null) || byName
    return (a.value - b.value) * (sort==='high' ? -1 : 1) || byName
  })
  const max = Math.max(1,...rows.map(row=>row.value??0))
  const topic = group===-1 ? 'Combined estimate' : '“'+families[group]+' for…”'
  return <section className={'wrap section rule '+s.data} id="explore">
    <div className="titleline">
      <h2>Compare industries</h2>
      <a className="btn outline small" href={csv} download><Download/> Download CSV</a>
    </div>
    <div className={s.pickers}>
      <label>Market
        <select value={market} onChange={e=>{setMarket(e.target.value as Market);setGroup(-1)}}>
          {codes.map(k=><option value={k} key={k}>{markets[k]}</option>)}
        </select>
      </label>
      <label>Search terms
        <select value={group} disabled={market!=='us'} onChange={e=>setGroup(Number(e.target.value))}>
          <option value={-1}>All four groups</option>
          {families.map((name,i)=><option key={name} value={i}>{name} for…</option>)}
        </select>
      </label>
      <label>Sort by
        <select value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="high">Highest first</option>
          <option value="low">Lowest first</option>
          <option value="name">Industry A–Z</option>
        </select>
      </label>
    </div>
    <p className={s.hint}>Individual search groups are available for the US only. A dash means we have no reported figure. Open an industry to read its playbook.</p>
    <table className={s.chart}>
      <caption aria-live="polite">{markets[market]} · {topic} · Dec 2025 – Nov 2026</caption>
      <thead><tr><th scope="col">Industry</th><th scope="col">Avg. monthly searches</th></tr></thead>
      <tbody>{rows.map(row=><tr key={row.slug}>
        <th scope="row"><Link href={'/industries/'+row.slug}>{row.name} <ArrowUpRight size={16} aria-hidden/></Link></th>
        <td><div className={s.bar}>
          <div aria-hidden="true">{row.value!==null && <span style={{width:(100*row.value/max)+'%'}}/>}</div>
          <strong>{row.value===null ? <span aria-label="No reported figure">—</span> : format(row.value)}</strong>
        </div></td>
      </tr>)}</tbody>
    </table>
    <p className={s.hint}>Bars scale to the largest value in this view. Totals include available figures only. Related searches may overlap. <a href="#method">See the method</a>.</p>
  </section>
}
