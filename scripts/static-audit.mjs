// Check emitted static pages and XML, without starting a server.
import fs from 'node:fs'
import assert from 'node:assert/strict'
const dir='.next/server/app'
const read=p=>fs.readFileSync(dir+p,'utf8')
const origin='https://whatgetsclicks.com'
import {disclosure} from '../lib/partners.ts'
const instagram='/guides/how-much-do-instagram-ads-cost'
const consultant='/guides/how-to-hire-an-seo-consultant'
const ecommerce='/guides/ecommerce-seo-services'
const local='/guides/local-seo-services'
const guides31=[instagram,consultant,ecommerce,local]
const redesign='/guides/website-redesign-services'
const roofing='/guides/seo-for-roofers'
const adsConsultant='/guides/how-to-hire-a-google-ads-consultant'
const leadAds='/guides/facebook-lead-ads'
const guidesJan=[redesign,roofing,adsConsultant,leadAds]
const toolsJan=['ad-headline-generator','cost-per-lead-calculator','cpc-calculator'].map(slug=>'/tools/'+slug)
const industriesJan=['/industries/ecommerce','/industries/hotels']
const revisedJan=[...toolsJan,...industriesJan]
const facebookAgency='/guides/how-to-hire-a-facebook-ads-agency'
const smallAds='/guides/google-ads-for-small-business'
const dental='/guides/seo-for-dentists'
const website='/guides/small-business-website-design'
const guidesJan2=[facebookAgency,smallAds,dental,website]
const toolsJan2=['/tools/roas-calculator','/tools/conversion-rate-calculator']
const industriesJan2=['/industries/hvac','/industries/med-spas']
const staffing='/compare/in-house-marketing-vs-agency'
const revisedJan2=[...toolsJan2,...industriesJan2,staffing]
const january2=[...guidesJan2,...revisedJan2]
const generator='/tools/negative-keyword-generator'
const metaPricing='/compare/meta-ads-pricing'
const industries31=['insurance-agents','therapists','plumbers','ecommerce','shopify-stores','local-businesses'].map(s=>'/industries/'+s)
const seoHubs=['/seo','/guides/seo','/compare/seo-pricing']
const metaHubs=['/meta-ads-management','/guides/meta-ads','/guides/how-much-do-facebook-ads-cost',metaPricing]
const originalPublicationDates=new Map([
 [metaPricing,'2026-12-22'],['/industries/insurance-agents','2026-12-23'],
 ['/industries/therapists','2026-12-21'],['/industries/plumbers','2026-12-21'],
 ['/guides/how-much-do-facebook-ads-cost','2026-12-24']
])
const articles31=[...guides31,...industries31,'/guides/seo','/compare/seo-pricing','/guides/meta-ads','/guides/how-much-do-facebook-ads-cost',metaPricing,generator]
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
  [facebookAgency.slice(1)+'.html']:'meta',[smallAds.slice(1)+'.html']:'google',
  [dental.slice(1)+'.html']:'seo',[website.slice(1)+'.html']:'web',
  [redesign.slice(1)+'.html']:'web',[roofing.slice(1)+'.html']:'seo',
  [adsConsultant.slice(1)+'.html']:'google',[leadAds.slice(1)+'.html']:'meta',
  [instagram.slice(1)+'.html']:'meta',[consultant.slice(1)+'.html']:'seo',
  [ecommerce.slice(1)+'.html']:'seo',[local.slice(1)+'.html']:'seo',
  [generator.slice(1)+'.html']:'google',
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
 if(expected[file]){
  assert.deepEqual(keys,[expected[file]],file)
  assert(html.includes('PartnerHandoff_compact'),file)
 }
 if(['plan.html','guides.html'].includes(file)||[...toolsJan,...revisedJan2].includes('/'+file.slice(0,-5)))assert.deepEqual(keys,[],file)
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
assert.equal(paths.length,93)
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
const planning=fs.readFileSync('components/Common.tsx','utf8').split('export function PlanningGuides()')[1]
assert.match(fs.readFileSync('components/PlanBuilder.tsx','utf8'),/<PartnerHandoff brands=\{\[result.channel\]\} placement="plan" variant="compact"/)
for(const guide of guides31){
 assert(planning.includes("'"+guide+"'"),'/get-started -> '+guide)
 for(const page of ['/plan',...(guide===instagram?metaHubs:seoHubs)]){
  assert(links.get(page).has(guide),page+' -> '+guide)
 }
}
for(const [target,from] of inbound){
 for(const source of [...from,'/plan',...(target===vets?[]:newGuides.filter(g=>g!==target))]){
  assert(links.get(source)?.has(target),source+' -> '+target)
 }
}
for(const [page,targets] of [
 [instagram,[...metaHubs,'/tools/facebook-ads-cost-calculator','/industries/ecommerce','/industries/restaurants','/industries/photographers']],
 [consultant,[...seoHubs,seoGuide,'/compare/agency-vs-freelancer','/tools/seo-roi-calculator',ecommerce,local]],
 [ecommerce,[...seoHubs,consultant,'/industries/ecommerce','/industries/shopify-stores','/industries/amazon-sellers','/tools/seo-roi-calculator']],
 [local,[...seoHubs,seoGuide,consultant,'/industries/local-businesses','/industries/plumbers','/industries/dentists']],
 ['/industries/ecommerce',[ecommerce]],['/industries/shopify-stores',[ecommerce]],['/industries/local-businesses',[local]],
 [seoGuide,['/seo','/guides/seo','/compare/seo-pricing','/tools/seo-roi-calculator','/compare/google-ads-vs-seo']],
 [webGuide,['/industries/small-businesses','/industries/local-businesses','/guides/seo','/tools/conversion-rate-calculator']],
 [adsGuide,['/compare/google-ads-management-cost','/google-ads-management','/guides/how-much-does-google-ads-cost','/guides/google-ads','/tools/google-ads-budget-calculator','/tools/cost-per-lead-calculator','/compare/agency-vs-freelancer']]
]){
 for(const target of targets)assert(links.get(page).has(target),page+' -> '+target)
}
for(const page of [vets,...vetSiblings,'/industries/electricians',...industries31]){
 assert(links.get(page).has('/get-started'),page)
}
for(const sibling of vetSiblings)assert(links.get(vets).has(sibling),sibling)
const januaryLinks=new Map([
 [redesign,[webGuide,'/industries/small-businesses']],
 [roofing,['/industries/roofers','/seo',local]],
 [adsConsultant,['/google-ads-management','/guides/google-ads','/compare/google-ads-management-cost']],
 [leadAds,['/guides/meta-ads','/meta-ads-management','/guides/how-much-do-facebook-ads-cost']]
])
for(const [guide,from] of januaryLinks){
 assert(planning.includes("'"+guide+"'"),'/get-started -> '+guide)
 for(const page of ['/guides','/plan',...from])assert(links.get(page).has(guide),page+' -> '+guide)
 for(const page of ['/guides','/plan',...from])assert(links.get(guide).has(page),guide+' -> '+page)
}
for(const [guide,targets] of [
 [redesign,['/tools/conversion-rate-calculator',local,'/pricing']],
 [roofing,['/industries/contractors','/industries/hvac',consultant,seoGuide,'/tools/seo-roi-calculator']],
 [adsConsultant,[adsGuide,'/compare/flat-fee-vs-percentage-of-ad-spend','/tools/google-ads-budget-calculator','/tools/cost-per-lead-calculator']],
 [leadAds,[instagram,metaPricing,'/tools/cost-per-lead-calculator','/tools/facebook-ads-cost-calculator','/industries/local-businesses']]
]){
 for(const target of targets)assert(links.get(guide).has(target),guide+' -> '+target)
}
for(const path of [...guidesJan,...revisedJan]){
 const group=path.split('/')[1]
 assert(locs('/sitemap-'+group+'.xml').includes(path),path)
 assert(links.get('/'+group).has(path),path)
 if(group==='industries')assert(links.get(path).has('/get-started'),path)
}
for(const [guide,from,other] of [
 [facebookAgency,['/meta-ads-management','/guides/meta-ads',leadAds],[metaPricing,'/guides/how-much-do-facebook-ads-cost',instagram,'/tools/facebook-ads-cost-calculator','/tools/customer-acquisition-cost-calculator']],
 [smallAds,['/industries/small-businesses','/google-ads-management','/guides/google-ads'],['/industries/local-businesses','/guides/how-much-does-google-ads-cost',adsGuide,adsConsultant,'/tools/google-ads-budget-calculator',generator]],
 [dental,['/industries/dentists','/industries/healthcare',local],['/industries/chiropractors','/seo','/guides/seo',consultant,seoGuide,'/tools/seo-roi-calculator']],
 [website,[redesign,webGuide,'/industries/contractors'],['/industries/small-businesses','/guides/local-seo-services','/tools/conversion-rate-calculator','/pricing']]
]){
 assert(planning.includes("'"+guide+"'"),'/get-started -> '+guide)
 for(const page of ['/plan',...from])assert(links.get(page).has(guide),page+' -> '+guide)
 for(const target of ['/plan',...from,...other])assert(links.get(guide).has(target),guide+' -> '+target)
}
for(const path of january2){
 const group=path.split('/')[1]
 assert(locs('/sitemap-'+(group==='compare'?'guides':group)+'.xml').includes(path),path)
 assert(links.get('/'+group).has(path),path)
 if(revisedJan2.includes(path)&&!toolsJan2.includes(path))assert(links.get(path).has('/get-started'),path)
}
const updatedPages=new Set([...january2,...guidesJan,...revisedJan,...[...januaryLinks.values()].flat(),...articles31,...seoHubs,...metaHubs,...additions,...refreshed,...[...inbound.values()].flat(),'/plan','/guides','/industries'])
for(const path of updatedPages){
 assert(llms.includes('('+origin+path+')'),path)
 const html=read(path+'.html').replaceAll('<!-- -->','')
 const questions=[...html.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/gs)].filter(m=>m[1].replace(/<[^>]+>/g,'').endsWith('?'))
 const subquestions=january2.includes(path)||articles31.includes(path)||guidesJan.includes(path)||revisedJan.includes(path)?[...html.matchAll(/<h3\b[^>]*>(.*?)<\/h3>/gs)].filter(m=>m[1].replace(/<[^>]+>/g,'').endsWith('?')):[]
 for(const match of [...questions,...subquestions]){
  const answer=html.slice(match.index+match[0].length).match(/^\s*<p>(.*?)<\/p>/s)?.[1]
  const count=answer?.replace(/<[^>]+>/g,'').trim().split(/\s+/).length
  assert(count>=40&&count<=60,path+' '+match[1]+' ('+count+' words)')
 }
 if(newGuides.includes(path)||guides31.includes(path)||guidesJan.includes(path)||guidesJan2.includes(path)){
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
 if(january2.includes(path)||articles31.includes(path)||guidesJan.includes(path)||revisedJan.includes(path)){
  const main=schemas.find(x=>x['@type']===(path.startsWith('/tools/')?'SoftwareApplication':'Article'))
  if(path===staffing)assert.equal(main.datePublished,'2026-12-22')
  if(january2.includes(path))assert(questions.length>0,path)
  if(industriesJan.includes(path)||industriesJan2.includes(path)){
   assert.equal(main.datePublished,'2026-12-21',path)
   assert(questions.length>=2,path)
  }
  if(toolsJan.includes(path)||toolsJan2.includes(path)){
   assert(html.match(/<title>([^<]+)<\/title>/)[1].length<=70,path)
   assert(html.match(/<meta name="description" content="([^"]+)"/)[1].length<=160,path)
   const control=html.indexOf('<input',html.indexOf('<h1'))
   assert(control>0&&control<questions[0].index,path)
  }
  assert.equal(main?.author?.name,'What Gets Clicks editorial team',path)
  assert.equal(main?.publisher?.name,'What Gets Clicks',path)
  const january=guidesJan.includes(path)||revisedJan.includes(path)
  const expectedDate=january2.includes(path)?'2027-01-02':january?'2027-01-01':'2026-12-31'
  const accessed=january2.includes(path)?'2 January 2027':january?'1 January 2027':'31 December 2026'
  assert.equal(main.dateModified,expectedDate,path)
  if(originalPublicationDates.has(path))assert.equal(main.datePublished,originalPublicationDates.get(path),path)
  assert(html.includes('accessed '+accessed),path)
  assert.equal(schemas.filter(x=>x['@type']==='FAQPage').length,1,path)
  assert(faq.mainEntity.length>=3,path)
  if(guides31.includes(path)||guidesJan.includes(path)||guidesJan2.includes(path)){
   assert.equal(main.datePublished,expectedDate,path)
   assert(faq.mainEntity.length>=4,path)
   assert(links.get(path).has('/guides'),path)
   const article=html.match(/<article\b[^>]*>(.*?)<\/article>/s)?.[1].replace(/<script.*?<\/script>/gs,'').replace(/<[^>]*>/g,' ')
   assert(article.trim().split(/\s+/).length>=1000,path)
   const prices=path===redesign||path===website?['Web Guys serves Australian small businesses only.','A$29 to start, A$499 on approval, then A$29/month hosting from month two. GST included.']
    :path===adsConsultant||path===smallAds?['Google Ads Guys serves service businesses across Australia only.','A$299/month inc GST. Landing page, campaign build and keyword research included. No setup fee. Month-to-month. Google ad spend separate.']
    :path===instagram||path===leadAds||path===facebookAgency?['US$299/month','A$299/month inc GST','NZ$299/month incl GST','Ad spend paid separately to Meta. No setup fee.']
    :['SEO Guys serves businesses in Australia only.','Basic SEO from A$299/month inc GST, no setup fee. Advanced Growth A$299/week inc GST. Month-to-month.']
   if(path===leadAds||path===facebookAgency)prices.push('US service businesses and online stores; Australian trades and service businesses; NZ tradies, service businesses and online stores.')
   for(const price of prices)assert(article.includes(price),path+' '+price)
   const sourceList=html.match(/<section id="sources"[^>]*>(.*?)<\/section>/s)?.[1]
   assert.equal(sourceList.split('accessed '+accessed).length-1,main.citation.length,path)
   for(const url of main.citation)assert(!partnerHosts.has(new URL(url).hostname),path)
  }
  if(path===generator){
   const firstControl=html.search(/Business or industry\s*<select/)
   assert(firstControl>html.indexOf('<h1>')&&firstControl<html.indexOf('<h2>'),path+' generator before the guide')
   assert(html.includes('utm_content=negative-keyword-generator"'),path)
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

const answerHeadings={
 [vets]:['How should veterinary groups advertise across multiple clinics?','How can vets measure first appointments without sharing clinical details?'],
 '/industries/nonprofits':['When should nonprofits use Google Ad Grants or paid Google Ads?','How can a nonprofit make online donations easier?'],
 '/industries/apps':['How should app developers measure acquisition beyond installs?','Why separate iOS and Android app campaigns?'],
 '/industries/doctors':['How can doctors advertise new-patient registration responsibly?','What belongs on an individual doctor’s profile?'],
 '/industries/insurance-agents':['Which insurance products should a broker advertise separately?','How should insurance brokers structure Google Ads?','How do you track quote requests from insurance leads?'],
 '/industries/therapists':['When should therapists hire a Google Ads agency?','Does Google Ads work for therapists?','What does managed Google Ads for a therapy practice include?'],
 '/industries/plumbers':['How can plumbers test a Facebook ad for hot water replacements?','Do Meta ads on Facebook work for plumbers?','When should plumbers choose Google Ads instead of Meta Ads?'],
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
 ...december29,...additions,...guides31,...guidesJan,...industriesJan,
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
  assert(html.includes(toolsJan.includes(path)?'accessed 1 January 2027':industries31.includes(path)?'accessed 31 December 2026':'accessed 29 December 2026'),path)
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
