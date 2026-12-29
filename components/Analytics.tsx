'use client'
import { useEffect,useState } from 'react'
import Script from 'next/script'
const id = process.env.NEXT_PUBLIC_GA_ID
const consentKey = 'wgc:analytics'
type GWindow=Window & {dataLayer?: unknown[];gtag?:(...a:unknown[])=>void}
export default function Analytics(){
 const [choice,setChoice]=useState<string|null>(null)
 useEffect(()=>{
  if(!id||!/^G-[A-Z0-9]+$/.test(id))return
  try{setChoice(localStorage.getItem(consentKey)||'ask')}catch{}
 },[])
 useEffect(()=>{
  if(choice!=='allow'||!id)return
  const browser=window as GWindow
  browser.dataLayer=browser.dataLayer||[]
  browser.gtag=function(){browser.dataLayer!.push(arguments)}
  browser.gtag('js', new Date())
  browser.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname})
  const event=(e:Event)=>{
   const {event,...props}=(e as CustomEvent).detail
   browser.gtag?.('event',event,event==='partner_click'?{...props,transport_type:'beacon'}:props)
  }
  const click=(e:MouseEvent)=>{
   const href=(e.target as Element)?.closest?.('a.btn, a.plainlink')?.getAttribute('href')
   if(href?.startsWith('/'))browser.gtag?.('event','cta_click',{destination:href.split('?')[0],page:location.pathname})
  }
  window.addEventListener('wgc',event);document.addEventListener('click',click)
  return ()=>{window.removeEventListener('wgc',event);document.removeEventListener('click',click)}
 },[choice])
 function save(val:string){
  try{localStorage.setItem(consentKey,val)}catch{}
  if(choice==='allow')location.reload()
  setChoice(val)
 }
 if(!choice)return null
 return <>{choice==='allow'&&<Script src={'https://www.googletagmanager.com/gtag/js?id='+id} strategy="afterInteractive"/>}
 {choice==='ask'?<div className="consent" role="region" aria-label="Analytics preferences"><p>Can we use Google Analytics to see which pages and tools help? <a className="plainlink" href="/privacy">Privacy</a></p><button className="btn small outline" onClick={()=>save('deny')}>Decline</button><button className="btn small dark" onClick={()=>save('allow')}>Allow</button></div>:<button className="prefs" onClick={()=>save('ask')}>Analytics preferences</button>}</>
}
