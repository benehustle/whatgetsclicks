import {groups,listed,partition} from '@/lib/maps'
import {base} from '@/lib/seo'
export const dynamic='force-static'
export function GET(){
 const lines=['# What Gets Clicks','','> Free Google Ads, Meta Ads and SEO guides, practical industry playbooks, calculators and a personalised marketing planner. Monthly management is US$299 for one channel, US$499 for any two or US$699 for three. Ad spend is separate. Worked examples are illustrative.','']
 for(const g of groups){
 lines.push('## '+g[0].toUpperCase()+g.slice(1),'')
 for(const p of listed.filter(e=>partition(e.url)===g))lines.push('- ['+p.name+']('+base+p.url+')')
 lines.push('')
 }
 return new Response(lines.join('\n'),{headers:{'Content-Type':'text/plain; charset=utf-8'}})
}
