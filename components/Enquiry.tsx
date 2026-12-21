'use client'

import Link from 'next/link'
import {ArrowUpRight, Check, Copy, CreditCard, Mail, Send} from 'lucide-react'
import {useRef,useState,type FormEvent} from 'react'
import {address,channelNames,channels,price,services,type Channel} from '@/lib/plans'
import {compose,enquirySchema,type Enquiry} from '@/lib/enquiry'
import s from './Enquiry.module.css'

type Props={initial?:Channel[],delivery:boolean,checkout?:boolean}
type Draft=ReturnType<typeof compose>&{link:string}
type Stage='idle'|'busy'|'accepted'|'draft'|'failed'
function track(event:string,selected:Channel[]){
 window.dispatchEvent(new CustomEvent('wgc',{detail:{event,channels:selected.join(','),form:selected.length?'brief':'contact'}}))
}
function makeDraft(data:Enquiry):Draft{
 const {subject,body}=compose(data)
 return {subject,body,link:'mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)}
}
export default function EnquiryForm({initial,delivery,checkout=false}:Props){
 const brief=initial!==undefined
 const [selected,setSelected]=useState<Channel[]>(initial||[])
 const [stage,setStage]=useState<Stage>('idle')
 const [error,setError]=useState('')
 const [draft,setDraft]=useState<Draft|null>(null)
 const [copied,setCopied]=useState<'yes'|'manual'|null>(null)
 const [paying,setPaying]=useState(false)
 const [payError,setPayError]=useState(false)
 const submitted=useRef<Enquiry|null>(null)
 const token=useRef('')
 const result=useRef<HTMLDivElement>(null)
 const copyField=useRef<HTMLTextAreaElement>(null)
 const locked=stage==='busy'||paying
 function clear(){
  setStage('idle');setError('');setCopied(null);setDraft(null);setPayError(false)
  submitted.current=null;token.current=''
 }
 function toggle(id:Channel){
  clear()
  setSelected(prev=>channels.filter(c=>c===id?!prev.includes(c):prev.includes(c)))
 }
 function handoff(message:Draft){
  track('email_draft_opened',selected)
  window.location.href=message.link
 }
 async function copy(){
  if(!draft)return
  try{
   await navigator.clipboard.writeText('To: '+address+'\nSubject: '+draft.subject+'\n\n'+draft.body)
   setCopied('yes');track('email_draft_copied',selected)
  }catch{
   setCopied('manual')
   requestAnimationFrame(()=>{copyField.current?.focus();copyField.current?.select()})
  }
 }
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault()
  if(locked)return
  const form=e.currentTarget
  const input=Object.fromEntries(new FormData(form))
  const parsed=enquirySchema.safeParse({company:'',market:'',website:'',...input,kind:brief?'brief':'contact',channels:selected})
  if(!parsed.success){
   const issue=parsed.error.issues[0]
   setError(issue.message)
   const target=form.elements.namedItem(String(issue.path[0]))
   if(target instanceof HTMLElement)target.focus()
   else document.getElementById('channel-google')?.focus()
   return
  }
  setError('')
  submitted.current=parsed.data
  const message=makeDraft(parsed.data)
  setDraft(message)
  if(!delivery){
   setStage('draft')
   handoff(message)
  }else{
   setStage('busy')
   try{
    const res=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(parsed.data)})
    if(!res.ok||(await res.json()).ok!==true)throw Error()
    setStage('accepted');track('generate_lead',selected)
   }catch{setStage('failed')}
  }
  requestAnimationFrame(()=>result.current?.focus())
 }
 async function pay(){
  if(!submitted.current||paying)return
  setPaying(true);setPayError(false)
  try{
   token.current ||= crypto.randomUUID()
   const res=await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({channels:selected,email:submitted.current.email,requestId:token.current})})
   if(!res.ok)throw Error()
   const {url}=await res.json()
   if(typeof url!=='string'||!url.startsWith('https://checkout.stripe.com/'))throw Error()
   track('begin_checkout',selected)
   window.location.assign(url)
  }catch{setPaying(false);setPayError(true)}
 }
 const monthly=price(selected.length)
 return <div className={s.layout}>
  <aside className={s.panel}>
   <img src="/brand/runner.webp" className={s.runner} width="178" height="178" alt=""/>
   {brief?<><h1>Pick your mix.</h1>
    <p>One service for US$299, any two for US$499 or all three for US$699 per month.</p>
    <div className={s.options} role="group" aria-label="Management services">
     {channels.map(id=><label className={s.option} key={id}>
      <input type="checkbox" id={'channel-'+id} checked={selected.includes(id)} disabled={locked} onChange={()=>toggle(id)}/>
      <span className={s.tick}><Check size={18} strokeWidth={3.5} aria-hidden/></span>
      <span><strong>{channelNames[id]}</strong><small>{services[id].line}</small></span>
     </label>)}
    </div>
    <div className={s.total} aria-live="polite"><span>Monthly management</span>
     {selected.length?<><strong>US&#36;{monthly}</strong><span>Ad spend is separate.</span></>:<span>Choose a service to see your total.</span>}
    </div>
    <Link href="/pricing">Compare plans <ArrowUpRight size={16} aria-hidden/></Link>
   </>:<><h1>Get in touch.</h1>
    <p>Ask about a campaign, suggest a correction or tell us what you’re trying to achieve.</p>
    <a href={'mailto:'+address}>{address} <ArrowUpRight size={17} aria-hidden/></a>
    <div className={s.contactMore}><h3>Ready for a hand?</h3>
     <p>Choose your services and tell us about your business.</p>
     <Link className="btn dark" href="/get-started">Get started <ArrowUpRight size={18} aria-hidden/></Link>
    </div>
   </>}
  </aside>
  <form method="post" className={s.form} onSubmit={submit} onChange={clear}>
   <img src="/brand/cursor.svg" alt="" width="38" height="38"/>
   <h2>{brief?'Tell us about your business.':'How can we help?'}</h2>
   <p>{delivery?'We’ll use these details to reply to your enquiry.':'We’ll open a draft in your email app. Review it and press send when you’re ready.'} {brief?'Your brief starts a conversation. There’s no charge to enquire.':''}</p>
   <fieldset disabled={locked} className={s.fields}>
    <legend className={s.hidden}>Your details</legend>
    <label>Your name<input required name="name" maxLength={120} autoComplete="name" placeholder="Alex Lee"/></label>
    <label>Email address<input required name="email" type="email" maxLength={200} autoComplete="email" placeholder="alex@example.com"/></label>
    {brief&&<>
     <label>Business name<input name="company" required maxLength={120} autoComplete="organization" placeholder="Brightside Electrical"/></label>
     <label>Target market<input name="market" required maxLength={120} placeholder="Sydney homeowners"/></label>
     <label className={s.full}>Website (optional)<input name="website" maxLength={220} autoComplete="url" inputMode="url" placeholder="example.com"/></label>
    </>}
    <label className={s.full}>{brief?'What would you like to achieve?':'Your message'}
     <textarea name="message" required maxLength={800} rows={brief?4:6} placeholder={brief?'Tell us about your goals, any existing campaigns and your monthly budget.':'What can we help you with?'}/>
    </label>
    <label className={s.hidden} aria-hidden>Fax<input type="text" tabIndex={-1} autoComplete="off" name="fax"/></label>
   </fieldset>
   <p className={s.fine}>Leave out passwords and payment details. Read our <Link href="/privacy">privacy policy</Link>.</p>
   {error&&<p role="alert" className={s.error}>{error}</p>}
   {stage==='idle'||stage==='busy'?<>
    <button type="submit" className="btn" disabled={locked||brief&&!selected.length}>{delivery?<Send size={19} aria-hidden/>:<Mail size={20} aria-hidden/>}{stage==='busy'?'Sending…':delivery?brief?'Send my brief':'Send message':'Open email draft'}</button>
    {brief&&!selected.length&&<p role="status">Select at least one service to continue.</p>}
    {!delivery&&<small>Prefer to write directly? <a href={'mailto:'+address}>{address}</a></small>}
   </>:<div ref={result} tabIndex={-1} role="status" className={s.result}>
    {stage==='accepted'?<><h3>Enquiry accepted for delivery.</h3><p>We’ll reply to the email address you supplied.</p></>:<>
     <h3>{stage==='failed'?'We couldn’t confirm delivery.':'One more step. Send your email.'}</h3>
     <p>{stage==='failed'?'You can send this directly instead.':'Check your email app. If no draft appeared, copy the message and send it to'} <a href={'mailto:'+address}>{address}</a>.</p>
     <div className={s.actions}>
      <button type="button" className="btn dark" onClick={()=>draft&&handoff(draft)}><Mail size={17} aria-hidden/>Open draft</button>
      <button type="button" className="btn outline" onClick={copy}><Copy size={17} aria-hidden/>{copied==='yes'?'Copied':'Copy message'}</button>
     </div>
     {copied==='manual'&&<textarea ref={copyField} aria-label="Select and copy your message" value={draft?.body} rows={7} readOnly/>}
    </>}
    {checkout&&brief&&stage!=='failed'&&<div className={s.payment}>
     <h3>Start monthly management</h3>
     <p>{selected.map(c=>channelNames[c]).join(' + ')} for US&#36;{monthly} per month, renewing monthly until cancelled. Ad spend is separate. Review our <Link href="/terms">terms</Link> before subscribing.</p>
     {stage==='draft'&&<p>Send your brief before continuing. Stripe only handles the subscription.</p>}
     <button type="button" className="btn" disabled={paying} onClick={pay}><CreditCard size={18} aria-hidden/>{paying?'Opening Stripe…':'Continue to Stripe'}</button>
     {payError&&<p role="alert">Checkout couldn’t open. Please try again or contact us.</p>}
    </div>}
   </div>}
  </form>
 </div>
}
