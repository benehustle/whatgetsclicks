'use client'
import {useEffect,useRef,useState} from 'react'
import {ArrowDownRight,Check,Link2,RotateCcw} from 'lucide-react'
import {tools,type Tool,type ToolField} from '@/data/tools'
import {calculate,type ToolOptions,type Metric} from '@/lib/calculations'
import s from '@/app/tools/[slug]/tools.module.css'

const currencies=['USD','AUD','CAD','NZD','GBP']
const flags:(keyof ToolOptions)[]=['marginMode','projectMode','fees','sales']
const format=(metric:Metric,currency:string)=>{
  if(metric.value===null)return '—'
  const v=Math.abs(metric.value)<1e-10?0:metric.value
  const precision=(v!==0 && Math.abs(v)<0.01)?6:2
  const options:Intl.NumberFormatOptions={maximumFractionDigits:precision}
  if(metric.format==='cash')Object.assign(options,{style:'currency',currency,currencyDisplay:'narrowSymbol'})
  const suffix={cash:'',ratio:'×',pct:'%',months:' mo',count:'',whole:''}
  return new Intl.NumberFormat('en-US',options).format(v)+suffix[metric.format]
}
function visible(f:ToolField,slug:string,options:ToolOptions){
  if(slug==='roas-calculator')return f.key!==(options.marginMode?'cost':'margin')
  if(slug==='cpc-calculator')return ['budget','cpc','target'].includes(f.key)===Boolean(options.projectMode)
  if(f.key.endsWith('Fee'))return !!options.fees
  return true
}
function defaults(tool:Tool):Record<string,string>{
  return Object.fromEntries(tool.fields.map(f=>[f.key,String(f.initial)]))
}
export default function Calculator({slug}:{slug:string}){
  const tool=tools.find(t=>t.slug===slug)
  return tool?<Interactive key={tool.slug} tool={tool}/>:null
}
function Interactive({tool}:{tool:Tool}){
  const {slug}=tool
  const [values,setValues]=useState(()=>defaults(tool))
  const [options,setOptions]=useState<ToolOptions>({fees:true})
  const [currency,setCurrency]=useState('USD')
  const [share,setShare]=useState('')
  const [state,setState]=useState<'example'|'user'|'shared'>('example')
  const [revision,setRevision]=useState(0)
  const used=useRef(false),completed=useRef(false)
  const booked=slug==='booked-job-calculator'
  useEffect(()=>{
    if(!location.pathname.endsWith('/tools/'+slug))return
    const params=new URLSearchParams(location.search)
    if(!tool.fields.some(f=>params.has(f.key)))return
    const restored=defaults(tool),modes:ToolOptions={fees:true}
    for(const k of flags)if(params.has(k))modes[k]=params.get(k)==='1'
    for(const {key} of tool.fields){
      const value=params.get(key)
      if(value!==null)restored[key]=/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(value)&&value.length<40?value:''
    }
    const unit=params.get('currency')
    if(unit&&currencies.includes(unit))setCurrency(unit)
    setOptions(modes);setValues(restored);setState('shared')
  },[slug,tool])

  const fields=tool.fields.filter(f=>visible(f,slug,options))
  const numbers=Object.fromEntries(fields.map(({key})=>[key,values[key].trim()===''?NaN:Number(values[key])]))
  const {error,results,note}=calculate(slug,numbers,options)
  function edited(){
    setState('user');setShare('');setRevision(i=>i+1)
    if(!used.current){
      window.dispatchEvent(new CustomEvent('wgc',{detail:{event:'tool_used',tool:slug}}))
      used.current=true
    }
  }
  useEffect(()=>{
    if(error||state!=='user'||completed.current||!revision)return
    const id=window.setTimeout(()=>{
      window.dispatchEvent(new CustomEvent('wgc',{detail:{event:'tool_completed',tool:slug}}))
      completed.current=true
    },650)
    return ()=>window.clearTimeout(id)
  },[revision,error,slug,state])
  const reset=()=>{
    setState('example');setShare('');setValues(defaults(tool));setOptions({fees:true});setCurrency('USD')
    if(location.pathname.endsWith('/tools/'+slug)&&location.search){
      const u=new URL(location.href)
      for(const key of [...tool.fields.map(f=>f.key),...flags,'currency'])u.searchParams.delete(key)
      history.replaceState(history.state,'',u)
    }
  }
  const copy=async()=>{
    if(error)return
    const url=new URL('/tools/'+slug,window.location.origin)
    url.searchParams.set('currency',currency)
    for(const {key} of fields)url.searchParams.set(key,String(numbers[key]))
    if(booked)url.searchParams.set('fees',options.fees?'1':'0')
    for(const k of ['marginMode','projectMode','sales'] as const)if(options[k])url.searchParams.set(k,'1')
    try{await navigator.clipboard.writeText(url.href);setShare('copied')}catch{setShare(url.href)}
  }
  const modes=(k:keyof ToolOptions,first:string,second:string)=><div className={s.modes}>
    {[first,second].map((label,i)=><button type="button" key={label} aria-pressed={!!options[k]===!!i}
      onClick={()=>{if(!!options[k]!==!!i){setOptions({...options,[k]:!!i});edited()}}}>{label}</button>)}
  </div>
  function renderField(f:ToolField){
    const {kind,key}=f
    const unit=kind==='cash'?currency==='GBP'?'£':'$':kind==='pct'?'%':null
    const label=slug==='google-ads-budget-calculator'&&options.sales?f.label.replace('lead','sale'):f.label
    return <label className={s.label} key={key}>
      <span>{label}</span>
      <span className={s.entry}>
        {kind==='cash'&&<span aria-hidden>{unit}</span>}
        <input type="number" min={0} max={kind==='pct'?100:1e10} step={kind==='count'?1:'any'}
          inputMode={kind==='count'?'numeric':'decimal'} required value={values[key]}
          onChange={e=>{setValues({...values,[key]:e.target.value});edited()}} />
        {kind==='pct'&&<span aria-hidden>{unit}</span>}
      </span>
      {f.hint&&<small>{f.hint}</small>}
    </label>
  }
  return <div className={s.calc}>
    <div className={s.params}>
      <div className={s.top}>
        <h2>{state==='example'?'Try an example':state==='shared'?'Shared inputs':'Your inputs'}</h2>
        <select aria-label="Currency" value={currency} onChange={e=>{setCurrency(e.target.value);setShare('')}}>
          {currencies.map(c=><option key={c}>{c}</option>)}
        </select>
      </div>
      <p className={s.micro}>Sample figures are illustrative. Changing currency keeps the same amounts.</p>
      {slug==='customer-acquisition-cost-calculator'&&<p className={s.micro}>Use one period for costs and new customers. Enter margins as money per customer. Use zero for unknown margins.</p>}
      {slug==='roas-calculator'&&modes('marginMode','Product costs','Gross margin')}
      {slug==='cpc-calculator'&&modes('projectMode','Find CPC','Plan clicks')}
      {slug==='google-ads-budget-calculator'&&modes('sales','Leads','Sales')}
      {booked?<><label className={s.check}><input type="checkbox" checked={!!options.fees} onChange={e=>{setOptions({fees:e.target.checked});edited()}}/> Include estimated management fees</label>
        <div className={s.compare}>{['Google Ads','Meta Ads'].map((name,i)=><fieldset key={name}>
          <legend>{name}</legend>
          {fields.filter(f=>f.key.startsWith(i?'m':'g')).map(renderField)}
        </fieldset>)}</div></>:fields.map(renderField)}
      <button type="button" className={s.reset} onClick={reset}><RotateCcw size={15}/>Reset example</button>
    </div>
    <div className={s.output}>
      <div className={s.caption}><span>{state==='example'?'Example':state==='shared'?'Shared':'Your'} results · {currency}</span><ArrowDownRight size={27}/></div>
      <div aria-live="polite" aria-atomic="true">
        {error?<div className={s.alert} role="alert">{error}</div>:<>
          <dl className={s.results}>
            {results.map((r,i)=><div key={r.label} className={i===0||(booked&&i===1)?s.heroMetric:s.metric}>
              <dt>{r.label}</dt><dd>{format(r,currency)}</dd>
            </div>)}
          </dl>
          <p className={s.note}>{note}</p>
        </>}
      </div>
      <div className={s.actions}>
        <button className={s.copy} disabled={!!error} type="button" onClick={copy}>
          {share==='copied'?<><Check size={18}/>Link copied</>:<><Link2 size={18}/>Copy result link</>}
        </button>
        <small>Anyone with the link can see the inputs.</small>
        {share&&share!=='copied'&&<label>Copy this link<input readOnly value={share} onFocus={e=>e.target.select()} /></label>}
      </div>
    </div>
  </div>
}
