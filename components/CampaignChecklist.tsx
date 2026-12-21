'use client'
import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import c from '@/app/industries/[slug]/industry.module.css'

export function Exclusions({ terms }: {terms: string[]}) {
  const [state, status] = useState<'ready'|'copied'|'manual'>('ready')
  const phrases = terms.map(term => '"' + term + '"').join('\n')
  async function copy() {
    try {
      await navigator.clipboard.writeText(phrases)
      status('copied')
    } catch {
      status('manual')
    }
  }
  return <details className={c.exclusions}>
    <summary>Review {terms.length} possible negative keywords</summary>
    <p>Check these phrases against the searches you want to keep. Remove anything that could block a good prospect before adding exclusions to a campaign.</p>
    <div className={c.terms}>{terms.map(term => <span key={term}>{term}</span>)}</div>
    <button onClick={copy} className="btn outline small" type="button">
      {state==='copied'? <Check aria-hidden/> : <Copy aria-hidden/>}
      <span aria-live="polite">{state==='copied' ? 'Phrases copied' : 'Copy as phrase match'}</span>
    </button>
    {state==='manual' && <label>Clipboard unavailable. Select and copy the phrases below.
      <textarea rows={7} value={phrases} readOnly onFocus={event=>event.currentTarget.select()}/>
    </label>}
  </details>
}

export function CampaignChecklist({ items }: {items: string[]}) {
  const [checked, setChecked] = useState<string[]>([])
  return <div className={c.checks}>
    <div className={c.progress}>
      <strong aria-live="polite">{checked.length} of {items.length} checked</strong>
      <button type="button" disabled={!checked.length} onClick={()=>setChecked([])}>Reset</button>
    </div>
    <progress value={checked.length} max={items.length} aria-label="Landing page checks complete"/>
    {items.map(item => <label key={item}>
      <input type="checkbox" checked={checked.includes(item)} onChange={e=>{
        const selected=e.currentTarget.checked
        setChecked(prev=>selected ? [...prev,item] : prev.filter(t=>t!==item))
      }}/>
      {item}
    </label>)}
  </div>
}
