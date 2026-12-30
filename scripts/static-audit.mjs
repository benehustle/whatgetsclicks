// Check emitted static pages and XML, without starting a server.
import fs from 'node:fs'
import assert from 'node:assert/strict'
const dir='.next/server/app'
const read=p=>fs.readFileSync(dir+p,'utf8')
const origin='https://whatgetsclicks.com'
import {disclosure} from '../lib/partners.ts'
const partnerHosts=new Map([
 ['metaadsguys.com','meta'],['metaadsguys.com.au','meta'],['metaadsguys.co.nz','meta'],
 ['thegaguys.com.au','google'],['seoguys.au','seo'],['webguys.com.au','web']
])
function checkPricing(content,path){
 let text=content.replaceAll('<!-- -->','').replace(/&#36;|&dollar;/g,'$')
 // The existing terms must retain their original billing paragraph.
 if(path==='/terms.html')text=text.replace('Monthly fees are US$299 for one service, US$499 for any two, or US$699 for all three.','')
 assert(!/US\$(499|699)|(?<!A)\$499|\bany (two|2)\b/i.test(text),'Old bundle pricing on '+path)
}
function checkPartner(href,path,tag){
 const url=new URL(href.replaceAll('&amp;','&'),origin)
 const key=partnerHosts.get(url.hostname.replace(/^www\./,''))
 if(!key)return
 assert.equal(url.searchParams.get('utm_source'),'whatgetsclicks',path)
 assert.equal(url.searchParams.get('utm_medium'),'referral',path)
 assert.equal(url.searchParams.get('utm_campaign'),'partner-handoff',path)
 assert.match(url.searchParams.get('utm_content')??'',/^[a-z0-9-]+$/,path)
 if(tag){
  assert(tag.includes('data-partner="'+key+'"'),path)
  if(key==='meta')assert.equal(url.origin+url.pathname,'https://metaadsguys.com/',path)
 }
 return key
}
for(const file of fs.readdirSync(dir,{recursive:true}).filter(f=>f.endsWith('.html'))){
 const html=read('/'+file).replace(/<script>self\.__next_f[\s\S]*?<\/script>/g,'')
 checkPricing(html,'/'+file)
 const keys=[]
 for(const [tag,href] of html.matchAll(/<a\b[^>]*?href="([^"]+)"[^>]*>/g)){
  const key=checkPartner(href,file,tag)
  if(key)keys.push(key)
 }
 if(['pricing.html','services.html'].includes(file))assert.deepEqual(keys,['meta','google','seo','web'],file)
 const expected={
  'guides/how-much-does-seo-cost-australia.html':'seo',
  'guides/how-much-does-a-website-cost-australia.html':'web',
  'guides/google-ads-agency-cost-australia.html':'google',
  'guides/how-much-does-google-ads-cost.html':'google',
  'compare/google-ads-management-cost.html':'google','compare/seo-pricing.html':'seo',
  'meta-ads-management.html':'meta','google-ads-management.html':'google','seo.html':'seo',
  'guides/meta-ads.html':'meta','guides/google-ads.html':'google','guides/seo.html':'seo',
  'guides/how-much-do-facebook-ads-cost.html':'meta','compare/meta-ads-pricing.html':'meta',
  'tools/facebook-ads-cost-calculator.html':'meta','tools/google-ads-budget-calculator.html':'google',
  'tools/seo-roi-calculator.html':'seo'
 }
 if(expected[file])assert.deepEqual(keys,[expected[file]],file)
 if(file.startsWith('industries/'))assert.equal(keys.length,0,file)
 if(keys.length)assert.equal(html.split(disclosure).length,2,file)
}
for(const path of ['/pricing.md','/llms.txt']){
 const body=read(path+'.body')
 checkPricing(body,path)
 assert.equal(body.split(disclosure).length,2,path)
 for(const name of ['Meta Ads Guys','Google Ads Guys','SEO Guys','Web Guys'])assert(body.includes(name),path)
 const hosts=new Set()
 for(const [,href] of body.matchAll(/\]\((https?:\/\/[^)]+)\)/g)){
  if(checkPartner(href,path))hosts.add(new URL(href).hostname)
 }
 assert.deepEqual(hosts,new Set(partnerHosts.keys()),path)
}
const locs=path=>[...read(path+'.body').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>{
 const u=new URL(m[1])
 assert.equal(u.origin,origin)
 return u.pathname
})
const paths=locs('/sitemap.xml').flatMap(locs)
assert.equal(new Set(paths).size,paths.length)
assert(!paths.includes('/get-started'))
assert(paths.includes('/pricing.md'))
const valid=new Set([...paths,'/get-started','/research/ads-benchmarks/data.csv'])
const titles=new Set(),descriptions=new Set(),links=new Map()
for(const p of paths){
 if(p==='/contact')continue // dynamic
 if(p.endsWith('.md')){
  const markdown=read(p+'.body').trim()
  assert(markdown.startsWith('# '),p)
  continue
 }
 const html=read(p==='/'?'/index.html':p+'.html')
 const title=html.match(/<title>([^<]+)<\/title>/)?.[1]
 const desc=html.match(/<meta name="description" content="([^"]+)"/)?.[1]
 assert(title&&title.length<=110&&!titles.has(title),'Title on '+p+' '+title)
 assert(desc&&desc.length<=210&&!descriptions.has(desc),'Description on '+p+' '+desc)
 titles.add(title)
 descriptions.add(desc)
 const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
 assert.equal(new URL(canonical).href,origin+p,p)
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1,p)
 const structured=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
 assert(structured.length,p)
 for(const [,json] of structured)assert(JSON.parse(json)['@type'],p)
 const out=new Set()
 for(const [,href] of html.matchAll(/<a\b[^>]*?href="([^"]+)"/g)){
  const u=new URL(href,origin+p)
  if(u.origin!==origin)continue
  assert(valid.has(u.pathname)||fs.existsSync('public'+u.pathname),p+' -> '+href)
  if(u.hash&&u.pathname===p)assert(html.includes('id="'+u.hash.slice(1)+'"'),p+' -> '+u.hash)
  out.add(u.pathname)
 }
 for(const [,src] of html.matchAll(/<img[^>]*?src="(\/brand\/[^"]+)"/g))assert(fs.existsSync('public'+src),src)
 links.set(p,out)
}
const reachable=new Set(['/'])
for(let depth=0;depth<3;depth++)for(const path of [...reachable])for(const target of links.get(path)??[])reachable.add(target)
for(const path of paths)assert(reachable.has(path),'Missing within three clicks of home: '+path)

const llms=read('/llms.txt.body')
const seoGuide='/guides/how-much-does-seo-cost-australia'
const webGuide='/guides/how-much-does-a-website-cost-australia'
const adsGuide='/guides/google-ads-agency-cost-australia'
const vets='/industries/veterinarians'
const newGuides=[seoGuide,webGuide,adsGuide]
const additions=[...newGuides,vets]
const refreshed=['/tools/google-ads-budget-calculator','/compare/google-ads-management-cost','/industries/electricians']
const vetSiblings=['doctors','healthcare','local-businesses','small-businesses'].map(s=>'/industries/'+s)
const inbound=new Map([
 [seoGuide,['/seo','/guides/seo','/compare/seo-pricing']],
 [webGuide,['/services']],
 [adsGuide,['/google-ads-management','/guides/google-ads','/guides/how-much-does-google-ads-cost','/compare/google-ads-management-cost']],
 [vets,vetSiblings]
])
assert.equal(paths.length,81)
assert(!llms.includes(origin+'/get-started'))
const robots=read('/robots.txt.body')
for(const bot of ['OAI-SearchBot','PerplexityBot','Claude-SearchBot','Googlebot','Bingbot']){
 assert(robots.includes('User-Agent: '+bot+'\nAllow: /\nDisallow: /api/'),bot)
}
// The choice page is dynamic because it sorts cards from the query string.
const choice=fs.readFileSync('app/get-started/page.tsx','utf8')
assert.match(choice,/robots:\s*\{\s*index:\s*false/)
assert.match(choice,/<PlanningGuides\s*\/>/)
assert.match(choice,/<PartnerHandoff brands=\{brands\} placement="get-started" variant="cards"/)
for(const [target,from] of inbound){
 for(const source of [...from,'/plan',...(target===vets?[]:newGuides.filter(g=>g!==target))]){
  assert(links.get(source)?.has(target),source+' -> '+target)
 }
}
for(const [page,targets] of [
 [seoGuide,['/seo','/guides/seo','/compare/seo-pricing','/tools/seo-roi-calculator','/compare/google-ads-vs-seo']],
 [webGuide,['/industries/small-businesses','/industries/local-businesses','/guides/seo','/tools/conversion-rate-calculator']],
 [adsGuide,['/compare/google-ads-management-cost','/google-ads-management','/guides/how-much-does-google-ads-cost','/guides/google-ads','/tools/google-ads-budget-calculator','/tools/cost-per-lead-calculator','/compare/agency-vs-freelancer']]
]){
 for(const target of targets)assert(links.get(page).has(target),page+' -> '+target)
}
for(const page of [vets,...vetSiblings,'/industries/electricians']){
 assert(links.get(page).has('/get-started'),page)
}
for(const sibling of vetSiblings)assert(links.get(vets).has(sibling),sibling)
const updatedPages=new Set([...additions,...refreshed,...[...inbound.values()].flat(),'/plan','/guides','/industries'])
for(const path of updatedPages){
 assert(llms.includes('('+origin+path+')'),path)
 const html=read(path+'.html').replaceAll('<!-- -->','')
 const questions=[...html.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/gs)].filter(m=>m[1].replace(/<[^>]+>/g,'').endsWith('?'))
 for(const match of questions){
  const answer=html.slice(match.index+match[0].length).match(/^\s*<p>(.*?)<\/p>/s)?.[1]
  const count=answer?.replace(/<[^>]+>/g,'').trim().split(/\s+/).length
  assert(count>=40&&count<=60,path+' '+match[1]+' ('+count+' words)')
 }
 if(newGuides.includes(path)){
  assert(questions.length>=5,path)
  assert((html.match(/<table\b/g)??[]).length>=2,path)
  assert.match(html,/<section id="[^"]+">(?:(?!<\/section>).)*<ol>/s,path)
  assert(html.includes('utm_content=guide-'+path.split('/').pop()+'"'),path)
  assert(html.includes('PartnerHandoff_compact'),path)
 }
 const schemas=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]))
 const faq=schemas.find(x=>x['@type']==='FAQPage')
 if(faq){
  const entries=faq.mainEntity
  assert.equal(new Set(entries.map(q=>q.name)).size,entries.length,path)
  for(const q of entries){
   const count=q.acceptedAnswer.text.trim().split(/\s+/).length
   assert(count>=40&&count<=60,path+' '+q.name)
  }
 }
 if(additions.includes(path)||refreshed.includes(path)){
  const main=schemas.find(x=>x['@type']===(path.startsWith('/tools/')?'SoftwareApplication':'Article'))
  assert.equal(main?.author?.name,'What Gets Clicks editorial team',path)
  assert(html.includes('accessed 30 December 2026'),path)
  if(additions.includes(path)){
   assert.equal(main.datePublished,'2026-12-30',path)
   assert(faq?.mainEntity.length>=4,path)
  }else assert.equal(main.dateModified,'2026-12-30',path)
 }
}

const generator='/tools/negative-keyword-generator'
const answerHeadings={
 [vets]:['How should veterinary groups advertise across multiple clinics?','How can vets measure first appointments without sharing clinical details?'],
 '/industries/nonprofits':['When should nonprofits use Google Ad Grants or paid Google Ads?','How can a nonprofit make online donations easier?'],
 '/industries/apps':['How should app developers measure acquisition beyond installs?','Why separate iOS and Android app campaigns?'],
 '/industries/doctors':['How can doctors advertise new-patient registration responsibly?','What belongs on an individual doctor’s profile?'],
 '/industries/insurance-agents':['How should insurance brokers structure Google Ads?','How do you track quote requests from insurance leads?'],
 '/industries/therapists':['Does Google Ads work for therapists?','What does managed Google Ads for a therapy practice include?'],
 '/industries/plumbers':['Do Meta ads on Facebook work for plumbers?','When should plumbers choose Google Ads instead of Meta Ads?'],
 '/tools/customer-acquisition-cost-calculator':['What is customer acquisition cost?','How do you calculate customer acquisition cost?'],
 '/tools/cpc-calculator':['How do you calculate CPC in Google Ads?'],
 '/tools/cost-per-lead-calculator':['How do you calculate cost per lead?'],
 '/industries/electricians':[
  'How should electricians split a test between Google Ads and Meta Ads?',
  'How do Google Ads work for electricians?',
  'Do Meta ads work for electricians?',
  'How can an electrician improve local SEO?'
 ],
 [generator]:['How do I find negative keywords for a Google Ads campaign?'],
 '/tools/google-ads-budget-calculator':['How do I estimate Google Ads costs with a budget calculator?'],
 '/compare/google-ads-management-cost':['How much does Google Ads management cost per month?','How can an Australian business calculate total Google Ads management fees per month?']
}
const headlines='/tools/ad-headline-generator'
const december29=[
 '/industries/nonprofits',
 '/industries/apps',
 '/industries/doctors',
 '/industries/therapists',
 '/industries/plumbers',
 '/tools/customer-acquisition-cost-calculator',
 '/tools/cpc-calculator',
 '/tools/cost-per-lead-calculator',
 '/industries/insurance-agents'
]
for(const path of [
 ...december29,...additions,
 '/industries/real-estate-investors','/industries/pest-control','/industries/photographers',
 '/industries/electricians','/compare/google-ads-management-cost','/tools/google-ads-budget-calculator',
 '/industries/etsy-sellers','/industries/amazon-sellers',headlines,'/compare/meta-ads-pricing',
 '/industries/healthcare','/industries/b2b',generator,
 '/guides/how-much-does-google-ads-cost','/guides/how-much-do-facebook-ads-cost',
 '/industries/accountants','/industries/cleaning-companies'
]){
 const group=path.split('/')[1]
 const sitemap=group==='compare'?'guides':group
 assert(locs('/sitemap-'+sitemap+'.xml').includes(path),path)
 assert(llms.includes('('+origin+path+')'),path)
 assert(links.get('/'+group).has(path),path)
 const html=read(path+'.html')
 if(december29.includes(path)){
  assert(html.replace(/<!-- -->/g,'').includes('What Gets Clicks editorial team'),path)
  assert(html.includes('accessed 29 December 2026'),path)
  if(group==='industries'){
   const budget=html.match(/<section id="budget"><h2>.*?<\/h2><p>(.*?)<\/p>/)?.[1]
   const words=budget?.replace(/<!-- -->/g,'').trim().split(/\s+/).length
   assert(words>=40&&words<=60,path+' budget answer')
  }
 }
 for(const heading of answerHeadings[path]??[]){
  const answer=html.split('<h2>'+heading+'</h2>')[1]?.match(/^\s*<p>([^<]+)<\/p>/)?.[1]
  assert(answer,path+' missing opening answer for '+heading)
  const words=answer.trim().split(/\s+/).length
  assert(words>=40&&words<=60,path+' '+heading+' ('+words+' words)')
 }
 const schemas=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]))
 const faq=schemas.find(s=>s['@type']==='FAQPage')
 assert(faq?.mainEntity.length>=3,path)
 for(const question of faq.mainEntity){
  const count=question.acceptedAnswer.text.trim().split(/\s+/).length
  assert(count>=40&&count<=60,path+' '+question.name)
 }
 const main=schemas.find(s=>s['@type']===(group==='tools'?'SoftwareApplication':'Article'))
 assert.equal(main?.publisher?.name,'What Gets Clicks',path)
 for(const link of ['/plan','/pricing'])assert(links.get(path).has(link),path+' -> '+link)
 if(path===headlines)assert(links.get(path).has(generator),path)
 if(group==='tools'){
  assert(html.match(/<title>([^<]+)<\/title>/)[1].length<=70)
  assert(html.match(/<meta name="description" content="([^"]+)"/)[1].length<=160)
  for(const link of ['/guides/google-ads','/tools','/tools/cpc-calculator','/tools/google-ads-budget-calculator']){
   assert(links.get(path).has(link),link)
  }
 }
}
console.log(paths.length+' sitemap entries. Verified metadata, schema JSON, links and page depth for '+titles.size+' static pages.')
