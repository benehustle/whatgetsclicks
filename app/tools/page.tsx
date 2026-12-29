import {Intro,Callout} from '@/components/Common'
import {meta} from '@/lib/seo'
import {tools} from '@/data/tools'
import Link from 'next/link'
import {ArrowUpRight, Target, Percent, MousePointerClick, Calculator, ChartColumn, Search, CalendarCheck, Users, ListFilter, PenLine,UserPlus} from 'lucide-react'
export const metadata=meta('Free marketing tools and calculators','Calculate return on ad spend, conversion rates, SEO returns, budgets and cost per booking. Generate a negative keyword list for Google Ads.','/tools')
const icons=[Target,MousePointerClick,Percent,Calculator,ChartColumn,Search,Users,CalendarCheck,ListFilter, PenLine,UserPlus]
export default function Tools(){return <>
<Intro title="Free marketing tools" text="Draft ad headlines, build a negative keyword list or compare what you spend with what you get back. No sign-up required." items={[['Free tools','/tools']]}/>
<section className="wrap section cardgrid">{tools.map((t,i)=>{const Icon=icons[i];return <Link className="toolcard" href={'/tools/'+t.slug} key={t.slug}><span><Icon size={34}/><ArrowUpRight size={28}/></span><h3>{t.title}</h3><p>{t.description}</p></Link>})}</section>
<Callout href="/plan" label="Marketing planner" title="Ready for a plan?" text="Get a channel recommendation and a month of tasks based on your budget." action="Make my free plan"/></>}
