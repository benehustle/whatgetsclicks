import {Intro,Rows,Title} from '@/components/Common'
import Services from '@/components/Services'
import PartnerHandoff from '@/components/PartnerHandoff'
import {brandKeys} from '@/lib/partners'
import {meta} from '@/lib/seo'

export const metadata=meta('Where to get help with advertising, SEO and websites','Explore what Google Ads, Meta Ads and SEO management involve and find a connected business for marketing or a new website.','/services')
export default function Page(){return <>
 <Intro title="Where do you need help?" text="Start with the job you want done. Choose a team below or read the channel guides to see what to ask for." items={[['Services','/services']]}/>
 <div className="wrap section"><PartnerHandoff brands={brandKeys} placement="services" variant="cards"/></div>
 <div className="wrap rule"><Title title="What management involves"/></div>
 <Services/>
 <section className="wrap section twocol"><h2>Before you choose</h2>
 <Rows rows={[['/guides/how-much-does-a-website-cost-australia','Compare website costs in Australia'],[ '/how-it-works','How to get help'],['/pricing','Compare partner prices'],['/plan','Build a free plan']]}/></section>
</>}
