'use client'
import Link from 'next/link'
import {useEffect,useRef,useState} from 'react'
import {usePathname} from 'next/navigation'
import {Search,Menu,X,ArrowUpRight,ArrowRight} from 'lucide-react'
import type {Entry} from '@/lib/directory'
const links=[['Guides','/guides'],['Free tools','/tools'],['Industries','/industries'],['Services','/services'],['Pricing','/pricing']]
export default function Header({index}:{index:Entry[]}) {
 const path=usePathname()
 const [menu,setMenu]=useState(false), [term,setTerm]=useState('')
 const modal=useRef<HTMLDialogElement>(null)
 function close(){setMenu(false);modal.current?.close();setTerm('')}
 function open(){setMenu(false);modal.current?.showModal();modal.current?.querySelector('input')?.focus()}
 useEffect(()=>{close()},[path])
 useEffect(()=>{function onKey(e:KeyboardEvent){if(e.key==='Escape')close();if(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey)){e.preventDefault();open()}} window.addEventListener('keydown',onKey);return ()=>window.removeEventListener('keydown',onKey)},[])
 const search = term.trim().toLowerCase()
 const results=search ? index.filter(e=>search.split(/\s+/).every(w=>(e.name+' '+e.group+' '+(e.keywords||'')+' '+e.url).toLowerCase().includes(w))).sort((a,b)=>Number(b.name.toLowerCase().includes(search))-Number(a.name.toLowerCase().includes(search))) : ['/tools/booked-job-calculator','/guides/google-ads','/compare/google-ads-vs-meta-ads','/plan','/pricing'].map(url=>index.find(x=>x.url===url)!).filter(Boolean)
 return <header className="top"><div className="wrap topbar">
 <Link className="logo" href="/" onClick={close} aria-label="What Gets Clicks home"><img src="/brand/wordmark.svg" width="286" height="29" alt="What Gets Clicks"/></Link>
 <nav className={'mainlinks '+(menu?'expanded':'')} id="primary-menu" aria-label="Main">{[...links,['Comparisons','/compare'],['Research','/research'],['Free marketing plan','/plan'],['Contact','/contact'],['Get expert help','/get-started']].map(([text,url],i)=><Link href={url} className={i>4?'compact-only':''} key={url} onClick={close} aria-current={path===url?'page':undefined}>{text}</Link>)}</nav>
 <div className="topact"><button type="button" className="iconbtn" aria-label="Search the site" onClick={open}><Search/></button><Link className="btn dark small" href="/get-started" onClick={close}>Get expert help <ArrowUpRight/></Link><button type="button" aria-expanded={menu} aria-controls="primary-menu" aria-label={menu?'Close menu':'Open menu'} className="iconbtn burger" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
 </div>
 <dialog className="searchbox" ref={modal} onClick={e=>{if(e.target===modal.current)close()}} aria-label="Search What Gets Clicks" onClose={()=>setTerm('')}>
 <div><form action="/" onSubmit={e=>{e.preventDefault();if(results.length){window.location.assign(results[0].url);close()}}}><Search/><input type="search" placeholder="Search guides, tools and more" aria-label="Search guides, tools and more" value={term} onChange={e=>setTerm(e.target.value)}/><button type="button" aria-label="Close search" onClick={close} className="iconbtn"><X/></button></form>
 <div className="searchresults"><span aria-live="polite" className="eyebrow">{search?results.length+' results':'Popular pages'}</span>
 {results.map(e=><Link key={e.url} onClick={close} href={e.url}><span>{e.name}<small>{e.group}</small></span><ArrowRight/></Link>)}
 {!results.length&&<p>Try a channel, a trade or a metric like ROAS.</p>}</div></div></dialog>
 </header>
}
