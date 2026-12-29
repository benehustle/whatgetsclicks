export const channelNames = { google:'Google Ads',meta:'Meta Ads',seo:'SEO' } as const
export type Channel = keyof typeof channelNames
export const channels = Object.keys(channelNames) as Channel[]
// Retained solely for the existing legal terms.
export function price(count:number){return [0,299,499,699][count]??0}
export function parseChannels(v:string){
 return channels.filter(c=>v.split(',').includes(c))
}
export const address="hello@whatgetsclicks.com"
export const services = {
 google:{path:'/google-ads-management',line:'Reach people searching for what you sell.',items:['Campaign structure and keyword selection','Search term reviews and exclusions','Ad copy, conversion checks and budget adjustments']},
 meta:{path:'/meta-ads-management',line:'Show the right offer on Facebook and Instagram.',items:['Campaign and audience setup','Ad copy and creative tests using your assets','Lead quality reviews and budget adjustments']},
 seo:{path:'/seo',line:'Help customers find you through search.',items:['Technical and indexing checks','Keyword mapping and page priorities','On-page improvements and search performance reviews']}
}
