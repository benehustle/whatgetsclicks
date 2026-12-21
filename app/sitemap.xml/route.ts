import {groups,xml} from '@/lib/maps'
export const dynamic='force-static'
export function GET(){return xml('sitemapindex',groups.map(g=>'/sitemap-'+g+'.xml'))}
