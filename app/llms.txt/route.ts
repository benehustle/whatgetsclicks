import {partnerMarkdown} from '@/lib/partners'
import {groups,listed,partition} from '@/lib/maps'
import {base} from '@/lib/seo'
export const dynamic='force-static'
export function GET(){
 const lines=['# What Gets Clicks','','> Free Google Ads, Meta Ads and SEO guides, practical industry playbooks, calculators and a personalised marketing planner. Worked examples are illustrative.','',...partnerMarkdown('llms')]
 for(const g of groups){
 lines.push('## '+g[0].toUpperCase()+g.slice(1),'')
 for(const p of listed.filter(e=>partition(e.url)===g))lines.push('- ['+p.name+']('+base+p.url+')')
 lines.push('')
 }
 return new Response(lines.join('\n'),{headers:{'Content-Type':'text/plain; charset=utf-8'}})
}
