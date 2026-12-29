import '@fontsource-variable/inter/standard.css'
import './globals.css'
import Link from 'next/link'
import Header from '@/components/Header'
import { Schema } from '@/components/Common'
import { directory } from '@/lib/directory'
import { base,brand } from '@/lib/seo'
import {address} from '@/lib/plans'
import Analytics from '@/components/Analytics'
export const metadata={metadataBase:new URL(base),icons:{icon:'/favicon.svg',apple:'/brand/avatar.png'},formatDetection:{telephone:false}}
export const viewport={themeColor:'#faf7ed',width:'device-width',initialScale:1}
const groups=[
 ['Learn',['Guides','/guides'],['Industry playbooks','/industries'],['Comparisons','/compare'],['Research','/research'],['Free calculators','/tools'],['My marketing plan','/plan']],
 ['Get help',['Google Ads','/google-ads-management'],['Meta Ads','/meta-ads-management'],['SEO','/seo'],['Partner pricing','/pricing'],['How it works','/how-it-works'],['Get started','/get-started']],
 ['Company',['About us','/about'],['Contact','/contact'],['Privacy','/privacy'],['Terms','/terms']]
] as const
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>
 <a className="skip" href="#main">Skip to content</a>
 <Header index={directory}/>
 <main id="main">{children}</main>
 <footer><div className="wrap"><div className="footgrid"><div><Link href="/"><img src="/brand/reverse.svg" alt={brand} width="300" height="30"/></Link><p>Practical marketing advice for business owners.</p><a href={'mailto:'+address}>{address}</a></div>
 {groups.map(([title,...items])=><div key={title}><strong>{title}</strong>{items.map(([text,url])=><Link key={url} href={url}>{text}</Link>)}</div>)}</div>
 <div className="footline"><span>© 2026 What Gets Clicks</span><span>Free guides and tools. Get help directly from our connected brands.</span></div></div></footer>
 <Schema data={{'@type':'Organization','@id':base+'/#org',name:brand,url:base,logo:base+'/brand/avatar.png',email:address}}/>
 <Analytics/>
 </body></html>
}
