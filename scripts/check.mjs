import assert from 'node:assert/strict'
import fs from 'node:fs'
import {first} from '../data/industries-a.ts'
import {second} from '../data/industries-b.ts'
import {industries} from '../data/industries.ts'
import {articles} from '../data/articles.ts'
import {tools} from '../data/tools.ts'
import {partnerUrl,brandKeys,partners} from '../lib/partners.ts'
import {parseChannels} from '../lib/plans.ts'
for(const asset of ['cursor.svg','wordmark.svg','google.webp','meta.webp','seo.webp','runner.webp','avatar.png','social.jpg','reverse.svg'])assert(fs.existsSync('public/brand/'+asset))
assert.deepEqual(brandKeys,['meta','google','seo','web'])
for(const key of brandKeys){
 const url=new URL(partnerUrl(partners[key].url+'?existing=yes','test'))
 assert.deepEqual(Object.fromEntries(url.searchParams),{
  existing:'yes',utm_source:'whatgetsclicks',utm_medium:'referral',utm_campaign:'partner-handoff',utm_content:'test'
 })
}
assert.deepEqual(parseChannels('google,seo,seo,invalid'),['google','seo'])
const seen=new Map()
const records={...first,...second}
assert.equal(Object.keys(first).length+Object.keys(second).length,industries.length)
assert.deepEqual(Object.keys(records).sort(),industries.map(i=>i.slug).sort())
for(const {slug,volume,us} of industries){
 const p=records[slug]
 assert.equal(volume.reduce((n,v)=>n+(v??0),0),us,slug)
 for(const field of ['intro','google','meta','seo','test'])assert(p[field]?.trim().length>80,slug+' '+field)
 for(const field of ['keywords','negatives','ads','checklist','faqs'])assert(p[field]?.length>=3,slug+' '+field)
 assert(p.scenario.length===3 && p.scenario.every(n=>n>0),slug)
 const terms=JSON.stringify(p).toLowerCase().match(/[a-z0-9]+/g)
 const phrases=new Set(terms.slice(4).map((_,i)=>terms.slice(i,i+5).join(' ')))
 for(const [other,prev] of seen){
   const shared=[...phrases].filter(word=>prev.has(word)).length
   assert(shared/(prev.size+phrases.size-shared)<0.25,slug+' too similar to '+other)
 }
 seen.set(slug,phrases)
}
for(const group of [articles,tools,industries])assert.equal(new Set(group.map(t=>t.slug)).size,group.length)
const slugs=new Set(tools.map(t=>t.slug))
for(const article of articles){
 assert(slugs.has(article.tool),article.slug)
 assert(article.sources.length&&article.sources.every(([,link])=>new URL(link).protocol==='https:'))
}
for(const t of tools)assert(t.related.every(other=>slugs.has(other)),t.slug)
console.log('Validated partner links, assets, '+industries.length+' playbooks, '+articles.length+' articles and '+tools.length+' tools.')
