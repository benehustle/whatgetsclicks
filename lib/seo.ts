import type { Metadata } from "next"
export const base="https://whatgetsclicks.com"
export const brand="What Gets Clicks"
export const published="2026-12-21"
export function meta(title:string,description:string,path:string):Metadata {
 const full=title.includes(brand)?title:title+' | '+brand
 return {title:full,description,alternates:{canonical:base+path},openGraph:{url:base+path,title:full,description,siteName:brand,type:'website',images:[{url:base+'/brand/social.jpg',width:1200,height:630,alt:brand}]},twitter:{card:'summary_large_image',title:full,description,images:[base+'/brand/social.jpg']}}
}
