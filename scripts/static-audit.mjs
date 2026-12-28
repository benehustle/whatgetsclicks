// Check emitted static pages and XML, without starting a server.
import fs from 'node:fs'
import assert from 'node:assert/strict'
const dir='.next/server/app'
const read=p=>fs.readFileSync(dir+p,'utf8')
const origin='https://whatgetsclicks.com'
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
  assert(markdown.startsWith('# ')&&markdown.includes('US$299'),p)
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
const generator='/tools/negative-keyword-generator'
const answerHeadings={
 '/industries/electricians':[
  'How do Google Ads work for electricians?',
  'Do Meta ads work for electricians?',
  'How can an electrician improve local SEO?'
 ],
 [generator]:['How do I find negative keywords for a Google Ads campaign?'],
 '/tools/google-ads-budget-calculator':['How do I estimate Google Ads costs with a budget calculator?'],
 '/compare/google-ads-management-cost':['How much does Google Ads management cost per month?']
}
const headlines='/tools/ad-headline-generator'
for(const path of [
 '/industries/real-estate-investors','/industries/pest-control','/industries/photographers',
 '/industries/electricians','/compare/google-ads-management-cost','/tools/google-ads-budget-calculator',
 '/industries/etsy-sellers','/industries/amazon-sellers',headlines,'/compare/meta-ads-pricing',
 '/industries/healthcare','/industries/b2b','/industries/insurance-agents',generator,
 '/guides/how-much-does-google-ads-cost','/guides/how-much-do-facebook-ads-cost',
 '/industries/accountants','/industries/cleaning-companies'
]){
 const group=path.split('/')[1]
 const sitemap=group==='compare'?'guides':group
 assert(locs('/sitemap-'+sitemap+'.xml').includes(path),path)
 assert(llms.includes('('+origin+path+')'),path)
 assert(links.get('/'+group).has(path),path)
 const html=read(path+'.html')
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
