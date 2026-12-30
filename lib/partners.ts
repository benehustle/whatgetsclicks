export const brandKeys = ['meta','google','seo','web'] as const
export type Brand = typeof brandKeys[number]
export const countries = {US:'United States', AU:'Australia', NZ:'New Zealand'}
export type Country = keyof typeof countries
export const disclosure = 'Disclosure: What Gets Clicks, Meta Ads Guys, Google Ads Guys, SEO Guys and Web Guys are connected businesses under common ownership. What Gets Clicks publishes free guides and tools and does not sell marketing management itself.'

type Site = {url:string, price:string, area:string}
export const metaSites:Record<Country,Site> = {
 US:{url:'https://metaadsguys.com/',price:'US$299/month',area:'For US service businesses and online stores.'},
 AU:{url:'https://metaadsguys.com.au/',price:'A$299/month inc GST',area:'For trades and service businesses across Australia.'},
 NZ:{url:'https://metaadsguys.co.nz/',price:'NZ$299/month incl GST',area:'For Kiwi tradies, service businesses and online stores.'}
}
export const partners = {
 meta:{
  name:'Meta Ads Guys',service:'Facebook and Instagram ads',...metaSites.US,
  description:'No setup fee. Pay ad spend separately to Meta.'
 },
 google:{
  name:'Google Ads Guys',service:'Google Ads',url:'https://thegaguys.com.au/',
  price:'A$299/month inc GST',area:'For service businesses across Australia.',
  description:'Includes a landing page, campaign build and keyword research. No setup fee. Google ad spend is separate.'
 },
 seo:{
  name:'SEO Guys',service:'Search engine optimisation',url:'https://seoguys.au/',
  price:'Basic SEO from A$299/month inc GST, no setup fee',area:'For businesses across Australia.',
  description:'Advanced Growth costs A$299/week inc GST. Both plans are month to month with no long-term lock-in.'
 },
 web:{
  name:'Web Guys',service:'Websites',url:'https://webguys.com.au/',
  price:'A$29 to start, A$499 on approval, then A$29/month from month two. GST included.',
  area:'For Australian small businesses.',
  description:'The deposit secures the build and covers the first month of hosting. Review a live five-page preview before approving the build.'
 }
} satisfies Record<Brand,Site & {name:string,service:string,description:string}>

export function partnerUrl(destination:string,placement:string){
 const url=new URL(destination)
 url.searchParams.set('utm_source','whatgetsclicks')
 url.searchParams.set('utm_medium','referral')
 url.searchParams.set('utm_campaign','partner-handoff')
 url.searchParams.set('utm_content',placement)
 return url.href
}

export function partnerMarkdown(placement:string){
 return ['## Where to get help','',...brandKeys.flatMap(key=>{
  const partner=partners[key]
  const sites=key==='meta'?Object.values(metaSites):[partner]
  return ['### '+partner.name+' — '+partner.service,'',partner.description,'',
   ...sites.map(site=>`- [${partner.name}](${partnerUrl(site.url,placement)}) — ${site.area} ${site.price}`),'']
 }),disclosure,'']
}
