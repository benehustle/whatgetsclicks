import {directory} from './directory'
import {base} from './seo'
export const groups=['core','industries','tools','guides','research']
export function partition(url:string) {
 const first=url.split('/')[1]
 if(first==='compare')return 'guides'
 return groups.includes(first)?first:'core'
}
export const listed=directory.filter(item=>item.url!=='/get-started')
export function xml(type:'sitemapindex'|'urlset',paths:string[]){
 const el=type==='urlset'?'url':'sitemap'
 const list=paths.map(path=>'<'+el+'><loc>'+(base+path).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</loc></'+el+'>')
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<'+type+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+list.join('\n')+'\n</'+type+'>\n',{headers:{'Content-Type':'application/xml; charset=utf-8'}})
}
export function segment(group:string){return xml('urlset',listed.filter(item=>partition(item.url)===group).map(item=>item.url))}
