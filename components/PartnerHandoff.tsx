import {partners,disclosure,type Brand} from '@/lib/partners'
import PartnerLinks from './PartnerLinks'
import s from './PartnerHandoff.module.css'

type Props = {
 brands:readonly Brand[]
 placement:string
 variant:'cards'|'compact'
 heading?:string
 text?:string
}

export default function PartnerHandoff({brands,placement,variant,heading,text}:Props){
 return <aside className={s[variant]}>
  {heading&&<h2>{heading}</h2>}
  {text&&<p>{text}</p>}
  <div className={s.grid}>
   {brands.map(key=>{
    const partner=partners[key]
    return <div className={s.card} key={key}>
     <div>
      <span className="eyebrow">{partner.service}</span>
      {heading?<h3>{partner.name}</h3>:<h2>{partner.name}</h2>}
      {variant==='cards'&&<p>{partner.description}</p>}
     </div>
     <PartnerLinks brand={key} placement={placement}/>
    </div>
   })}
  </div>
  <small>{disclosure}</small>
 </aside>
}
