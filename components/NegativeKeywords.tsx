'use client'

import {useState} from 'react'
import {categories,presets} from '@/data/negative-keywords'
import {formatNegative,keywordCsv,uniqueTerms,type Match} from '@/lib/negative-keywords'
import s from '@/app/tools/[slug]/tools.module.css'

const matches:Match[]=['Phrase','Exact','Broad']

function download(content:string, extension:'txt'|'csv') {
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([content],{type:extension==='txt'?'text/plain;charset=utf-8':'text/csv;charset=utf-8'}))
  link.download='negative-keywords.'+extension
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}

export default function NegativeKeywords(){
  const [industry,setIndustry]=useState(Object.keys(presets)[0])
  const [enabled,setEnabled]=useState([0])
  const [match,setMatch]=useState<Match>('Phrase')
  const [custom,setCustom]=useState('')
  const [removed,setRemoved]=useState<string[]>([])
  const [feedback,setFeedback]=useState('')
  const groups=categories.map(([label,...terms],i)=>({
    label,terms:uniqueTerms([...terms,presets[industry][i]]).filter(term=>!removed.includes(term))
  }))
  const extras=uniqueTerms(custom.split(/\r?\n/))
  const invalid=extras.filter(term=>/^[-+=@]|["“”\[\]]/.test(term))
  const terms=uniqueTerms([...groups.flatMap((g,i)=>enabled.includes(i)?g.terms:[]),...extras.filter(t=>!invalid.includes(t))])
  const lines=terms.map(t=>formatNegative(t,match))
  const output=lines.join('\n')
  async function copy(){
    try {
      await navigator.clipboard.writeText(output)
      setFeedback('Copied')
    } catch {
      setFeedback('Select the preview and copy it manually.')
    }
  }
  return <div className={s.calc} onChange={()=>setFeedback('')}>
    <div className={s.params}>
      <label className={s.label}>Business or industry
        <select className={s.preset} value={industry} onChange={e=>{setIndustry(e.target.value);setRemoved([])}}>
          {Object.keys(presets).map(name=><option key={name}>{name}</option>)}
        </select>
      </label>
      <fieldset className={s.groups}>
        <legend>Searches to exclude</legend>
        {groups.map(({label,terms},i)=><label key={label} className={s.check}>
          <input type="checkbox" checked={enabled.includes(i)} onChange={e=>setEnabled(e.target.checked?[...enabled,i]:enabled.filter(n=>n!==i))}/>
          {label} <span>{terms.length}</span>
        </label>)}
      </fieldset>
      <details className={s.review}>
        <summary>Review individual suggestions</summary>
        {categories.map(([label,...words],i)=>enabled.includes(i)&&<div key={label}>
          <strong>{label}</strong>
          {[...words,presets[industry][i]].map(t=><label key={t} className={s.check}>
            <input type="checkbox" checked={!removed.includes(t)} onChange={e=>setRemoved(e.target.checked?removed.filter(r=>r!==t):[...removed,t])}/>{t}
          </label>)}
        </div>)}
        {!enabled.length&&<p>Select a category to review its terms.</p>}
      </details>
      <label className={s.label}>Custom exclusions (optional)
        <textarea rows={4} value={custom} onChange={e=>setCustom(e.target.value)} placeholder={'One per line, e.g.\ntraining provider\ncompetitor name'}/>
        <small>Custom terms always stay in the list. The selected match type applies to every line.</small>
      </label>
      {!!invalid.length&&<p role="alert">Skipped {invalid.length} entries. Remove stray quotes, brackets or leading −, +, = or @ signs.</p>}
    </div>
    <div className={s.output}>
      <span className={s.caption}>Negative match type</span>
      <div className={s.modes}>{matches.map(m=><button key={m} aria-pressed={match===m} onClick={()=>{setMatch(m);setFeedback('')}}>{m}</button>)}</div>
      <strong className={s.total} aria-live="polite">{lines.length} unique negative keyword{lines.length===1?'':'s'}</strong>
      <textarea aria-label="Negative keyword preview" readOnly rows={10} value={output} placeholder="Select a category or add your own terms."/>
      <p className={s.note}>Check for valuable searches before sharing across campaigns. Reviews and discounts can signal buying intent.</p>
      <div className={s.actions}>
        <button disabled={!lines.length} className={s.copy} onClick={copy}>{feedback==='Copied'?'Copied':'Copy list'}</button>
        <button disabled={!lines.length} className={s.copy} onClick={()=>download(output,'txt')}>Download .txt</button>
        <button disabled={!lines.length} className={s.copy} onClick={()=>download(keywordCsv(lines),'csv')}>Download .csv</button>
        <small role="status">{feedback}</small>
      </div>
    </div>
  </div>
}
