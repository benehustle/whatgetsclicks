'use client'

import Link from 'next/link'
import {ArrowUpRight, Copy, Mail, Send} from 'lucide-react'
import {useRef,useState,type FormEvent} from 'react'
import {address} from '@/lib/plans'
import {compose,enquirySchema,type Enquiry} from '@/lib/enquiry'
import s from './Enquiry.module.css'

type Props={delivery:boolean}
type Draft=ReturnType<typeof compose>&{link:string}
type Stage='idle'|'busy'|'accepted'|'draft'|'failed'
function track(event:string){
 window.dispatchEvent(new CustomEvent('wgc',{detail:{event,channels:'',form:'contact'}}))
}
function makeDraft(data:Enquiry):Draft{
 const {subject,body}=compose(data)
 return {subject,body,link:'mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)}
}
export default function EnquiryForm({delivery}:Props){
 const [stage,setStage]=useState<Stage>('idle')
 const [error,setError]=useState('')
 const [draft,setDraft]=useState<Draft|null>(null)
 const [copied,setCopied]=useState<'yes'|'manual'|null>(null)
 const result=useRef<HTMLDivElement>(null)
 const copyField=useRef<HTMLTextAreaElement>(null)
 const locked=stage==='busy'
 function clear(){
  setStage('idle');setError('');setCopied(null);setDraft(null)
 }
 function handoff(message:Draft){
  track('email_draft_opened')
  window.location.href=message.link
 }
 async function copy(){
  if(!draft)return
  try{
   await navigator.clipboard.writeText('To: '+address+'\nSubject: '+draft.subject+'\n\n'+draft.body)
   setCopied('yes');track('email_draft_copied')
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
  const parsed=enquirySchema.safeParse({company:'',market:'',website:'',...input,kind:'contact',channels:[]})
  if(!parsed.success){
   const issue=parsed.error.issues[0]
   setError(issue.message)
   const target=form.elements.namedItem(String(issue.path[0]))
   if(target instanceof HTMLElement)target.focus()
   return
  }
  setError('')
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
    setStage('accepted');track('generate_lead')
   }catch{setStage('failed')}
  }
  requestAnimationFrame(()=>result.current?.focus())
 }
 return <div className={s.layout}>
  <aside className={s.panel}>
   <img src="/brand/runner.webp" className={s.runner} width="178" height="178" alt=""/>
   <h1>Get in touch.</h1>
    <p>Suggest a correction, report a problem or share feedback on a guide or tool.</p>
    <a href={'mailto:'+address}>{address} <ArrowUpRight size={17} aria-hidden/></a>
    <div className={s.contactMore}><h3>Need marketing help?</h3>
     <p>Find the connected brand for your ads, SEO or website.</p>
     <Link className="btn dark" href="/get-started">Choose who can help <ArrowUpRight size={18} aria-hidden/></Link>
    </div>
  </aside>
  <form method="post" className={s.form} onSubmit={submit} onChange={clear}>
   <img src="/brand/cursor.svg" alt="" width="38" height="38"/>
   <h2>How can we help?</h2>
   <p>{delivery?'We’ll use these details to reply to your enquiry.':'We’ll open a draft in your email app. Review it and press send when you’re ready.'}</p>
   <fieldset disabled={locked} className={s.fields}>
    <legend className={s.hidden}>Your details</legend>
    <label>Your name<input required name="name" maxLength={120} autoComplete="name" placeholder="Alex Lee"/></label>
    <label>Email address<input required name="email" type="email" maxLength={200} autoComplete="email" placeholder="alex@example.com"/></label>
    <label className={s.full}>Your message
     <textarea name="message" required maxLength={800} rows={6} placeholder="What can we help you with?"/>
    </label>
    <label className={s.hidden} aria-hidden>Fax<input type="text" tabIndex={-1} autoComplete="off" name="fax"/></label>
   </fieldset>
   <p className={s.fine}>Leave out passwords and payment details. Read our <Link href="/privacy">privacy policy</Link>.</p>
   {error&&<p role="alert" className={s.error}>{error}</p>}
   {stage==='idle'||stage==='busy'?<>
    <button type="submit" className="btn" disabled={locked}>{delivery?<Send size={19} aria-hidden/>:<Mail size={20} aria-hidden/>}{stage==='busy'?'Sending…':delivery?'Send message':'Open email draft'}</button>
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
   </div>}
  </form>
 </div>
}
