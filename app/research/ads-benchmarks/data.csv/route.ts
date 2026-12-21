import {industries} from '@/data/industries'
import {base} from '@/lib/seo'
import {codes, families, report} from '../../series'

export const dynamic = 'force-static'

export function GET() {
  const header = ['Business category', ...codes.map(c=> c.toUpperCase()+' combined estimate'),
    ...families.map(name => 'US '+name+' for industry'), 'Unit','Period start','Period end','Retrieved','Source','Language','Network','Methodology']
  const rows = industries.map(row=>[
    row.name, ...codes.map(c=>row[c]), ...row.volume,
    'Average monthly searches','2025-12','2026-11','2026-12-21','Google Ads Keyword Planner','English','Google Search',base+report+'#method'
  ])
  const csv = [header,...rows].map(row=>row.map(v=>v == null ? '' : typeof v === 'number' ? v : '"' + v.replace(/"/g,'""') + '"').join(',')).join('\r\n')+'\r\n'
  return new Response(csv,{headers:{
    'Content-Type':'text/csv; charset=utf-8',
    'Content-Disposition':'attachment; filename="what-gets-clicks-search-demand-2026.csv"'
  }})
}
