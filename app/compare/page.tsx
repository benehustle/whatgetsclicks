import {Intro,Rows,Callout} from '@/components/Common'
import {meta} from '@/lib/seo'
import {articles} from '@/data/articles'
export const metadata=meta('Compare marketing channels and costs','Compare Google Ads, Meta Ads and SEO, management fees and pricing models. See worked examples for small businesses.','/compare')
export default function Compare(){return <><Intro title="Side by side" text="See how channels, fees and ways of working stack up. Each comparison includes a practical example and the questions to ask before you spend." items={[['Comparisons','/compare']]}/>
<section className="wrap section"><Rows rows={articles.filter(a=>a.category==='compare').map(a=>['/compare/'+a.slug,a.title,a.description])}/></section><Callout/></>}
