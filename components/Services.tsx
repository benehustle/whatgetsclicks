import Link from 'next/link'
import {ArrowUpRight,Check} from 'lucide-react'
import {channels,channelNames,services} from '@/lib/plans'
export default function Services(){
 return <section className="wrap section servicecards">{channels.map(key=><div key={key}>
 <Link className={'channelart '+key} href={services[key].path}><span>{channelNames[key]}</span><img alt="" width="260" height="260" src={'/brand/'+key+'.webp'}/></Link>
 <p>{services[key].line}</p>
 <ul>{services[key].items.map(i=><li key={i}><Check size={19}/>{i}</li>)}</ul>
 <Link className="plainlink" href={services[key].path}>{channelNames[key]} management <ArrowUpRight/></Link></div>)}</section>
}
