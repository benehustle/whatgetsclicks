import {articles} from '@/data/articles'
import {tools} from '@/data/tools'
import {industries} from '@/data/industries'
import {services,channels,channelNames} from './plans'
export type Entry = {url:string,name:string,group:string,keywords?:string}
export const directory: Entry[]=[
 {url:'/',name:'Home',group:'Site'},
 {url:'/plan',name:'Free 30-day marketing plan',group:'Plan',keywords:'personalised dashboard checklist'},
 {url:'/pricing',name:'Pricing & bundles',group:'Management',keywords:'cost fees prices'},
 {url:'/pricing.md',name:'Pricing in Markdown (AI agents)',group:'Management',keywords:'pricing markdown llms ai'},
 {url:'/get-started',name:'Get started',group:'Management'},
 {url:'/contact',name:'Contact',group:'Site'},
 {url:'/guides',name:'All guides',group:'Learn'},
 {url:'/tools',name:'Free marketing tools',group:'Learn'},
 {url:'/compare',name:'Compare channels & costs',group:'Learn'},
 {url:'/industries',name:'Industry playbooks',group:'Learn'},
 {url:'/services',name:'Services',group:'Management'},
 ...channels.map(ch=>({url:services[ch].path,name:channelNames[ch]+' management',group:'Management',keywords:ch==='meta'?'facebook instagram':ch==='google'?'ppc':''})),
 {url:'/how-it-works',name:'How it works',group:'Management'},
 {url:'/about',name:'About & editorial policy',group:'Site'},
 {url:'/research',name:'Research',group:'Learn'},
 {url:'/research/ads-benchmarks',name:'Marketing search demand by industry',group:'Research',keywords:'international data benchmarks report'},
 ...tools.map(t=>({url:'/tools/'+t.slug,name:t.title,group:'Free tool',keywords:t.description})),
 ...articles.map(a=>({url:'/'+a.category+'/'+a.slug,name:a.title,group:a.category==='guides'?'Guide':'Comparison',keywords:a.description})),
 ...industries.map(i=>({url:'/industries/'+i.slug,name:i.name,group:'Industry',keywords:i.slug})),
 {url:'/terms',name:'Terms of use',group:'Site'},
 {url:'/privacy',name:'Privacy',group:'Site'},
]
