'use client'
import {industries} from '@/data/industries'
import Link from 'next/link'
import {useState} from 'react'
import {ArrowUpRight,Search} from 'lucide-react'
const tags:Record<string,string>={veterinarians:'vet veterinary clinic animal hospital pets',healthcare:'medical doctor GP patient',b2b:'business to business enterprise','insurance-agents':'brokers policies cover','law-firms':'attorneys lawyers legal','real-estate':'realtor property','med-spas':'aesthetic beauty medical',ecommerce:'online store e-commerce',hvac:'air conditioning heating cooling','moving-companies':'movers removals',contractors:'construction building renovations',therapists:'counselor psychology',restaurants:'cafes food',saas:'software b2b','car-dealerships':'auto vehicles','local-businesses':'bike repairs','small-businesses':'print design',electricians:'electrical',roofers:'roofing',plumbers:'plumbing',dentists:'dental'}
const sorted=industries.slice().sort((a,b)=>a.name.localeCompare(b.name,'en'))
export default function Directory(){
 const [q,set]=useState('')
 const rows=sorted.filter(row=>(row.name+' '+row.slug+' '+(tags[row.slug]||'')).toLowerCase().includes(q.toLowerCase().trim()))
 return <section className="wrap section"><div className="finder"><label><Search/><input type="search" aria-label="Find your industry" placeholder="Find your industry" value={q} onChange={e=>set(e.target.value)}/></label><span aria-live="polite">{rows.length} {rows.length===1?'playbook':'playbooks'}</span></div><div className="industrygrid">{rows.map(i=><Link key={i.slug} href={'/industries/'+i.slug}>{i.name}<ArrowUpRight/></Link>)}</div>{!rows.length&&<button className="plainlink" onClick={()=>set('')}>Show all industries</button>}</section>
}
