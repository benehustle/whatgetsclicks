import {industries} from '@/data/industries'
import {Intro,Covers,Callout,Title,Rows} from '@/components/Common'
import {meta} from '@/lib/seo'
import {articles} from '@/data/articles'
export const metadata=meta('Free marketing guides','Learn Google Ads, Meta Ads and SEO through practical guides, worked examples and checklists for business owners.','/guides')
export default function Guides(){return <>
 <Intro title="Free marketing guides" text="Choose a channel for a step-by-step introduction. Each guide walks through setup, common mistakes and how to tell if your work is paying off." items={[['Guides','/guides']]}/>
 <div className="wrap"><section className="section"><Covers/></section>
 <section className="section rule"><Title title="Costs, budgets and hiring help"/><Rows rows={articles.filter(a=>a.category==='guides'&&!['google-ads','meta-ads','seo'].includes(a.slug)).map(a=>['/guides/'+a.slug,a.hubTitle??a.title,a.description])}/></section>
 <section className="section rule"><Title title="Compare your options" href="/compare" action="All comparisons"/><Rows rows={articles.filter(a=>a.category==='compare').slice(0,3).map(a=>['/compare/'+a.slug,a.title,a.description])}/></section>
 <section className="section"><Title title="Put it to work"/><Rows rows={[[ '/industries','Explore '+industries.length+' industry playbooks','See sample ads, search terms and landing page checks for your business.'],['/tools','Explore free tools','Build a negative keyword list or calculate budgets and break-even returns.'],['/research','See the research','Explore demand for marketing services in four countries.']]}/></section></div>
 <Callout title="Choose a starting point" label="Free plan" text="Pick a goal and build your next four weeks of marketing." href="/plan" action="Build my plan"/></>}
