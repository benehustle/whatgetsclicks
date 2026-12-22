import type {MetadataRoute} from 'next'
import {base} from '@/lib/seo'
export default function robots():MetadataRoute.Robots {
 return {rules:['OAI-SearchBot','PerplexityBot','Claude-SearchBot','Googlebot','Bingbot','*'].map(userAgent=>({userAgent,allow:'/',disallow:'/api/'})),sitemap:base+'/sitemap.xml'}
}
