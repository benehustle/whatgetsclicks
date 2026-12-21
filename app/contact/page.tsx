import {Crumbs} from '@/components/Common'
import EnquiryForm from '@/components/Enquiry'
import {canDeliver} from '@/lib/enquiry-server'
import {meta} from '@/lib/seo'

export const dynamic='force-dynamic'
export const metadata=meta('Contact us','Ask about Google Ads, Meta Ads or SEO management, share feedback or suggest a correction.','/contact')
export default function Contact(){
 return <section className="wrap"><Crumbs items={[['Contact','/contact']]}/><EnquiryForm delivery={canDeliver()}/></section>
}
