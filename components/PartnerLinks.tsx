'use client'
import {useEffect,useState} from 'react'
import {countries,metaSites,partners,partnerUrl,type Brand,type Country} from '@/lib/partners'
import s from './PartnerHandoff.module.css'

const storageKey='wgc:partner-country'
function savedCountry(){
 try{
  const value=localStorage.getItem(storageKey)
  if(value==='AU'||value==='NZ'||value==='US')return value
 }catch{}
}

export default function PartnerLinks({brand,placement}:{brand:Brand,placement:string}){
 const [country,setCountry]=useState<Country>('US')
 useEffect(()=>{
  if(brand!=='meta')return
  let active=true
  function update(event:Event){
   active=false
   setCountry((event as CustomEvent<Country>).detail)
  }
  window.addEventListener(storageKey,update)
  const saved=savedCountry()
  if(saved)setCountry(saved)
  else fetch('/api/geo').then(async response=>{
   if(!response.ok)return
   const {country}=await response.json()
   if(active)setCountry(country==='AU'||country==='NZ'?country:'US')
  }).catch(()=>{})
  return ()=>{active=false;window.removeEventListener(storageKey,update)}
 },[brand])
 function choose(value:Country){
  try{localStorage.setItem(storageKey,value)}catch{}
  window.dispatchEvent(new CustomEvent(storageKey,{detail:value}))
 }
 const partner=partners[brand]
 const site=brand==='meta'?metaSites[country]:partner
 function track(){
  window.dispatchEvent(new CustomEvent('wgc',{detail:{
   event:'partner_click',partner:brand,partner_country:brand==='meta'?country:'AU',
   placement,link_url:site.url.split('?')[0],page:location.pathname
  }}))
 }
 return <div className={s.links}>
  <div aria-live="polite"><p>{site.area}</p><strong>{site.price}</strong></div>
  {brand==='meta'&&<div className={s.switcher} role="group" aria-label="Meta Ads Guys site">
   Meta Ads Guys site: {(Object.keys(countries) as Country[]).map(code=>
    <button type="button" key={code} aria-pressed={country===code} onClick={()=>choose(code)}>{countries[code]}</button>)}
  </div>}
  <a className="btn small" data-partner={brand} href={partnerUrl(site.url,placement)} onClick={track}>
   Get {partner.name} to {brand==='web'?'build it':'run this'}
  </a>
 </div>
}
