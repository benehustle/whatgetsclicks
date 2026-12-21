'use client'
import {useState} from 'react'
import {type Channel,channels,channelNames,price,services} from '@/lib/plans'
import {ArrowRight,ArrowUpRight,Check} from 'lucide-react'
import Link from 'next/link'
export default function Bundle(){
 const [picks,set]=useState<Channel[]>(['google'])
 const cost=price(picks.length),saved=picks.length*price(1)-cost
 return <section className="wrap section bundle" id="choose">
 <div><h2>Choose your channels</h2>
 <div className="choices">{channels.map(ch=><label key={ch}>
 <input type="checkbox" checked={picks.includes(ch)} onChange={()=>set(picks.includes(ch)?picks.filter(v=>v!==ch):[...picks,ch])}/>
 <span className="pick"><Check/></span><span><b>{channelNames[ch]}</b>{services[ch].line}</span>
 </label>)}</div>
 </div>
 <aside><div aria-live="polite"><div className="eyebrow">{picks.length===0?'Your monthly fee':picks.length===3?'All three channels':picks.length===2?'Two channels':'One channel'}</div>
 <h2>{cost?'$'+cost:'—'} <span>USD / month</span></h2>
 <strong>{picks.length?picks.map(p=>channelNames[p]).join(' + '):'Select at least one channel'}</strong>
 <p>{saved?'Save US$'+saved+' a month versus separate plans.':'One channel costs US$299 a month.'} Ad spend is separate.</p></div>
 {picks.length?<Link href={'/get-started?channels='+picks.join(',')} className="btn dark">Get started <ArrowRight/></Link>:<button disabled className="btn outline">Choose a channel</button>}
 <Link href="/how-it-works" className="plainlink">How it works <ArrowUpRight/></Link></aside>
 </section>
}
