'use client'

import {useState} from 'react'
import {angles,generateDrafts,exportDrafts,type Brief} from '@/lib/headlines'
import s from '@/app/tools/[slug]/tools.module.css'

const presets:Brief[]=[
  {service:'Roof Repairs',location:'Sydney',offer:'Photo Quotes',audience:'Homeowners'},
  {service:'Ceramic Gifts',location:'Melbourne',offer:'Custom Lettering',audience:'Pet Owners'},
  {service:'Bookkeeping',location:'Perth',offer:'Monthly Reports',audience:'Sole Traders'}
]
const fields:Record<keyof Brief,string>={service:'Business or service',location:'Location',offer:'Main offer or benefit',audience:'Audience'}

export default function AdHeadlines(){
  const [brief,setBrief]=useState(presets[0])
  const [angle,setAngle]=useState<typeof angles[number]>('Direct')
  const [status,setStatus]=useState('')
  const drafts=generateDrafts(brief,angle)
  const sections=['Google headlines','Google descriptions','Meta hooks','Over limit · shorten inputs']
  async function copy(text:string){
    try{
      await navigator.clipboard.writeText(text)
      setStatus('Copied')
    }catch{
      setStatus('Select the text to copy it manually or download a file.')
    }
  }
  function download(format:'txt'|'csv'){
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([exportDrafts(drafts,format)],{type:format==='csv'?'text/csv;charset=utf-8':'text/plain;charset=utf-8'}))
    link.download='ad-drafts.'+format
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),1000)
  }
  return <div className={s.calc} onChange={()=>setStatus('')}>
    <div className={s.params}>
      <div className={s.top}><h2>Describe your offer</h2></div>
      <label className={s.label}>Try an example
        <select className={s.preset} value={presets.indexOf(brief)} onChange={e=>setBrief(presets[Number(e.target.value)]??{service:'',location:'',offer:'',audience:''})}>
          <option disabled value="-1">Custom</option>
          {presets.map((p,i)=><option key={i} value={i}>{p.service}</option>)}
          <option value="clear">Start blank</option>
        </select>
      </label>
      {(Object.keys(fields) as (keyof Brief)[]).map(key=><label className={s.label} key={key}>
        {fields[key]}{key!=='service'&&' (optional)'}
        <span className={s.entry}><input required={key==='service'} maxLength={150} value={brief[key]} onChange={e=>setBrief({...brief,[key]:e.target.value})}/></span>
      </label>)}
      <label className={s.label}>Angle
        <select className={s.preset} value={angle} onChange={e=>setAngle(angles[e.target.selectedIndex])}>
          {angles.map(a=><option key={a}>{a}</option>)}
        </select>
      </label>
      <p className={s.micro}>Use short phrases. Templates update in your browser as you type. Review every claim and combination before publishing. Counts estimate double-width characters. Confirm final copy in Google Ads.</p>
    </div>
    <div className={s.output}>
      <div className={s.caption}>Drafts to review</div>
      {!drafts.length?<p>Enter your business or service to generate ideas.</p>:<>
        <div className={s.actions}>
          <button className={s.copy} onClick={()=>copy(exportDrafts(drafts,'txt'))}>Copy all</button>
          {(['txt','csv'] as const).map(f=><button key={f} className={s.copy} onClick={()=>download(f)}>Download {f.toUpperCase()}</button>)}
          <small>Copy all and downloads skip over-limit drafts. Shorten your inputs to make them fit.</small>
        </div>
        <span role="status">{status}</span>
        {sections.map((kind,i)=>{
          const lines=drafts.filter(d=>i===3?d.over:!d.over&&d.kind===kind)
          return lines.length>0&&<section key={kind}>
          <h3 className={s.total}>{kind}</h3>
          {lines.map(d=><div key={d.kind+d.text} className={s.metric}>
            <div className={s.draft}>{d.text}<small>{d.over&&d.kind+' · '}{d.count}{d.limit?' / '+d.limit:' characters'}{d.over&&<strong> · Over limit by {d.count-d.limit!}</strong>}</small></div>
            {!d.over&&<button className={s.copyDraft} onClick={()=>copy(d.text)} aria-label={'Copy '+d.text}>Copy</button>}
          </div>)}
        </section>})}
      </>}
    </div>
  </div>
}
